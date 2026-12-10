import type { ReactNode } from "react";

export type StoryTopic = "home" | "platform" | "ai" | "automation" | "integrations" | "validation" | "enterprise" | "readiness" | "industries" | "benefits" | "compare" | "evidence";

function Label({x,y,children,small=false,anchor="start"}: {x:number;y:number;children:ReactNode;small?:boolean;anchor?:"start"|"middle"|"end"}) {
  return <text x={x} y={y} textAnchor={anchor} className={small?"art-small":"art-label"}>{children}</text>;
}
function Panel({x,y,w,h,title,active=false,children}: {x:number;y:number;w:number;h:number;title?:string;active?:boolean;children?:ReactNode}) {
  return <g transform={`translate(${x} ${y})`} className={active?"art-panel art-active":"art-panel"}>
    <rect width={w} height={h} rx="9" className="art-shadow" transform="translate(0 7)"/>
    <rect width={w} height={h} rx="9" className="art-surface"/>
    <path d={`M10 1H${w-10}`} className="art-edge"/>
    {title&&<><Label x={17} y={29}>{title}</Label><path d={`M0 43H${w}`} className="art-divider"/></>}
    {children}
  </g>;
}
function Trace({d,active=true}: {d:string;active?:boolean}) {
  return <g fill="none"><path d={d} className="art-wire"/>{active&&<path d={d} className="art-packet"/>}</g>;
}
function Check({x,y,on=true}: {x:number;y:number;on?:boolean}) {
  return <g transform={`translate(${x} ${y})`}><circle r="11" className={on?"art-check":"art-pending"}/>{on&&<path d="m-5 0 3 3 7-7" fill="none" stroke="#fff" strokeWidth="2"/>}</g>;
}
function Deck({x,y,label,active=false}: {x:number;y:number;label:string;active?:boolean}) {
  return <g transform={`translate(${x} ${y})`} className={active?"art-deck art-active":"art-deck"}>
    <path d="M-124 0 0 58 124 0v20L0 80l-124-60Z" className="art-deck-side"/>
    <path d="M-124 0 0-58 124 0 0 58Z" className="art-deck-top"/>
    <path d="M-105 0 0-49 105 0 0 49Z" className="art-deck-inset"/>
    <Label x={0} y={7} anchor="middle">{label}</Label>
    <path d="M-106 28 0 78 105 28" className="art-deck-light"/>
  </g>;
}

function PlatformArt({phase}: {phase:number}) {
  const labels=["Inventory","Findings","Remediation","Evidence"];
  return <>
    <g className="art-perspective-grid">{[0,1,2,3,4,5].map(i=><path key={i} d={`M${80+i*65} 350 450 ${170+i*22}M${80+i*65} 90 570 ${230+i*22}`}/>)}</g>
    {[2,1,0].map(i=><Deck key={i} x={300} y={190+i*60} label="" active={phase===i}/>)}
    {["Asset context","Risk intelligence","Shared finding"].map((label,i)=><g key={label}><Label x={32} y={197+i*60} small>{label}</Label><path d={`M150 ${190+i*60}H176`} className="art-wire"/></g>)}
    <Trace d="M65 107H145L220 152" active={phase===0}/><Trace d="M370 160 455 110H550" active={phase===1}/>
    <Trace d="M418 265H500V300" active={phase>=2}/>
    <Panel x={32} y={56} w={160} h={76} title="Sources" active={phase===0}><Label x={16} y={64} small>2 observations</Label></Panel>
    <Panel x={445} y={55} w={160} h={90} title="Priority" active={phase===1}><Label x={16} y={70}>Critical / 96</Label></Panel>
    <Panel x={425} y={298} w={180} h={70} active={phase>=2}><Check x={23} y={33} on={phase===3}/><Label x={45} y={39}>{phase===3?"Retest passed":"Owner assigned"}</Label></Panel>
    <Label x={32} y={395} small>WEB-014 / {labels[phase].toUpperCase()}</Label>
  </>;
}

function AIArt({phase}: {phase:number}) {
  return <>
    <Panel x={30} y={48} w={177} h={132} title="Scanner report" active={phase===0}>
      <Label x={16} y={70} small>SOURCE A / WEB-014</Label>
      {[86,101,116].map((y,i)=><rect key={y} x="16" y={y} width={125-i*15} height="3" className="art-code-line"/>)}
    </Panel>
    <Panel x={46} y={216} w={177} h={124} title="Asset inventory" active={phase===1}>
      <Label x={16} y={69} small>SOURCE B / PRODUCTION</Label><Label x={16} y={96}>Public gateway</Label>
    </Panel>
    <Trace d="M207 115H270Q293 115 293 160V203H356" active={phase<3}/>
    <Trace d="M223 276H270Q293 276 293 250V203" active={phase>=1}/>
    <g transform="translate(293 203)" className="art-reasoning-core"><circle r="33" className="art-core"/><path d="m-12-8 12-9 12 9v16l-12 9-12-9Zm0 0L0 0l12-8M0 0v17" className="art-white-line"/></g>
    <Panel x={357} y={96} w={250} h={245} title="Recommendation" active={phase>=2}>
      <Label x={18} y={72}>Review gateway update</Label>
      <Label x={18} y={103} small>Public exposure [A]</Label><Label x={18} y={127} small>Customer service [B]</Label>
      <path d="M18 147H231" className="art-divider"/>
      <Label x={18} y={174} small>{phase<3?"RATIONALE LINKED TO SOURCES":"HUMAN APPROVAL REQUIRED"}</Label>
      <rect x="17" y="190" width="215" height="36" rx="4" className={phase===3?"art-red-fill":"art-inset"}/>
      <text x="124" y="214" textAnchor="middle" className={phase===3?"art-label art-on-red":"art-label"}>{phase===3?"Ready for review":"Evidence matched"}</text>
    </Panel>
  </>;
}

function AutomationArt({phase}: {phase:number}) {
  return <>
    <g className="art-blueprint">{[80,150,220,290,360].map(y=><path key={y} d={`M20 ${y}H620`}/>)}</g>
    <Trace d="M158 201H202" active/><Trace d="M274 157V90H431" active={phase>=1}/><Trace d="M274 245V294" active={phase===1}/>
    <Trace d="M510 140V188" active={phase>=2}/><Trace d="M510 250V287" active={phase===3}/>
    <Panel x={26} y={163} w={132} h={78} active={phase===0}><Label x={66} y={31} anchor="middle">New finding</Label><Label x={66} y={56} small anchor="middle">TRIGGER</Label></Panel>
    <g className={phase===1?"art-active":""}><path d="m274 157 72 44-72 44-72-44Z" className="art-decision"/><Label x={274} y={199} anchor="middle">Rule</Label><Label x={274} y={218} small anchor="middle">match?</Label></g>
    <Label x={325} y={78} small>YES / ESCALATE</Label><Label x={287} y={276} small>NO</Label>
    <Panel x={211} y={294} w={126} h={60}><Label x={63} y={34} small anchor="middle">Review queue</Label></Panel>
    <Panel x={431} y={53} w={181} h={86} title="Approval" active={phase===1}><Label x={15} y={67} small>Policy checked</Label></Panel>
    <Panel x={431} y={188} w={181} h={64} active={phase===2}><Check x={23} y={32} on={phase>=2}/><Label x={44} y={39}>Platform team</Label></Panel>
    <Panel x={431} y={287} w={181} h={75} title="Retest" active={phase===3}><Label x={16} y={63} small>Attach the result</Label></Panel>
    <Label x={29} y={390} small>POLICY / PUBLIC EXPOSURE + CRITICAL PRIORITY</Label>
  </>;
}

function IntegrationsArt({phase}: {phase:number}) {
  const tools=[{x:28,y:65,name:"GitHub",tag:"Repository"},{x:28,y:177,name:"GitLab",tag:"CI/CD"},{x:28,y:289,name:"AWS",tag:"Cloud"},{x:496,y:108,name:"Jira",tag:"Tickets"},{x:496,y:264,name:"Slack",tag:"Notifications"}];
  return <>
    <Trace d="M144 100H203V203H230" active={phase===0}/><Trace d="M144 212H230" active={phase===1}/><Trace d="M144 324H203V203" active={phase===2}/>
    <Trace d="M414 203H455V143H496" active={phase===3}/><Trace d="M455 203V299H496" active={phase===3}/>
    {tools.map((tool,i)=><Panel key={tool.name} x={tool.x} y={tool.y} w={116} h={70} title={tool.name} active={phase===0&&i===0}><Label x={16} y={59} small>{tool.tag}</Label></Panel>)}
    <g transform="translate(322 203)" className="art-connector-core"><path d="m0-106 92 53v106L0 106l-92-53V-53Z" className="art-core"/><image href="/site/assets/nexra-mark.svg" x="-45" y="-71" width="90" height="105"/><text y="62" textAnchor="middle" className="art-label" style={{fontSize:23,fontWeight:700,letterSpacing:2}}>NEXRA</text><text y="81" textAnchor="middle" className="art-small" style={{letterSpacing:3}}>SECURITY</text></g>
    <Label x={322} y={343} anchor="middle">{["Connect through Nexra","Nexra unifies findings","Nexra governs access","Nexra coordinates action"][phase]}</Label>
    <Label x={322} y={394} anchor="middle" small>38 INTEGRATION TYPES / OPERATIONS VARY</Label>
  </>;
}

function ValidationArt({phase}: {phase:number}) {
  return <>
    <g className="art-test-floor"><path d="M40 327 310 403 600 312 332 238Z"/><path d="M40 327v15l270 76v-15M310 418l290-91v-15"/></g>
    <Panel x={74} y={62} w={405} h={253} title="Authorized assessment" active={phase<2}>
      <rect x="17" y="58" width="370" height="30" rx="4" className="art-inset"/>
      <Label x={29} y={79} small>https://gateway.example / approved scope</Label>
      <rect x="18" y="107" width="110" height="122" rx="4" className="art-inset"/>
      {[128,154,180,206].map((y,i)=><g key={y}><Check x={33} y={y-3} on={i<=phase}/><Label x={52} y={y+2} small>{["Scope","Assess","Retest","Report"][i]}</Label></g>)}
      <path d="M153 180h24l10-30 16 52 14-27h33l13-42 20 75 13-28h67" className="art-wave"/>
      <Label x={153} y={132} small>{["Targets approved","Observations captured","Verification in progress","Assessment complete"][phase]}</Label>
    </Panel>
    <Panel x={365} y={252} w={244} h={115} title={phase>=2?"Verification record":"Assessment finding"} active={phase>=2}>
      <Check x={24} y={77} on={phase>=2}/><Label x={46} y={81}>{phase===3?"Report reviewed":phase===2?"Retest passed":"Evidence attached"}</Label>
    </Panel>
    <path d="M90 151H463" className="art-scan-beam"/>
  </>;
}

function EnterpriseArt({phase}: {phase:number}) {
  return <>
    <Panel x={213} y={29} w={213} h={75} title="Parent organization" active={phase===0}><Label x={18} y={63} small>Authorized security team</Label></Panel>
    <Trace d="M320 104V152H118V203" active={phase!==3}/><Trace d="M320 152V203" active={phase!==3}/><Trace d="M320 152H522V203" active={phase!==3}/>
    {["Client A","Client B","Client C"].map((label,i)=><g key={label} transform={`translate(${35+i*202} 190)`}>
      <path d="M0 32 80 0 166 32v135l-86 34L0 167Z" className="art-tenant-boundary"/>
      <path d="M16 149 80 175l70-26v17l-70 28-64-28Z" className="art-deck-side"/>
      <rect x="17" y="49" width="132" height="100" rx="5" className="art-surface"/>
      <Label x={83} y={77} anchor="middle">{label}</Label>
      <g transform="translate(83 105)"><path d="M-8-2v-8a8 8 0 0 1 16 0v8m-20 0h24v20h-24Z" className={phase>=1?"art-lock-active":"art-lock"}/></g>
      <Label x={83} y={166} anchor="middle" small>{phase===3?"Client report":phase===2?"Scoped policies":"Isolated data"}</Label>
    </g>)}
    <Label x={320} y={398} anchor="middle" small>{["ORGANIZATION STRUCTURE","ROLE-BASED ACCESS","OPERATE WITHIN CLIENT BOUNDARIES","CLIENT-SPECIFIC REPORTING"][phase]}</Label>
  </>;
}

function ReadinessArt({phase}: {phase:number}) {
  return <>
    <Panel x={32} y={49} w={467} h={297} title="Control evidence matrix" active>
      {["Control","Finding","Fix","Evidence"].map((label,i)=><Label key={label} x={i===0?19:168+(i-1)*100} y={76} small>{label}</Label>)}
      {["Access review","Asset exposure","Change record","Retest evidence"].map((label,r)=><g key={label}>
        <path d={`M0 ${93+r*46}H467`} className="art-divider"/>
        <Label x={18} y={123+r*46} small>{label}</Label>
        {[0,1,2].map(c=><Check key={c} x={189+c*99} y={117+r*46} on={c<phase||phase===3}/>)}
      </g>)}
    </Panel>
    <g transform="translate(449 178)" className="art-evidence-folder"><path d="M0 0h116l28 28v155H0Z" className="art-document"/><path d="M116 0v28h28" className="art-edge"/><Label x={17} y={63} small>REVIEW PACK</Label><rect x="17" y="81" width="105" height="4" className="art-code-line"/><rect x="17" y="94" width="87" height="4" className="art-code-line"/><Check x={70} y={139} on={phase===3}/></g>
    <Label x={35} y={390} small>{["MAP THE REQUIREMENT","COLLECT THE RECORDS","REPORT OPEN GAPS","REVIEW BEFORE SHARING"][phase]}</Label>
  </>;
}

function IndustriesArt({phase}: {phase:number}) {
  const buildings=[{x:84,y:215,h:83,name:"BFSI"},{x:201,y:145,h:105,name:"Health"},{x:330,y:206,h:135,name:"SaaS"},{x:465,y:161,h:83,name:"Retail"}];
  return <>
    <path d="M30 287 306 410 620 269 333 150Z" className="art-city-floor"/>
    <g className="art-city-roads"><path d="M70 300 340 179M160 344 434 221M256 386 533 265M128 246 426 365M230 197 525 321"/></g>
    {buildings.map((b,i)=><g key={b.name} transform={`translate(${b.x} ${b.y})`} className={phase===i?"art-building art-active":"art-building"}>
      <path d={`M0 0 45-21 82 0 40 22Z`} className="art-deck-top"/>
      <path d={`M0 0v${b.h}l40 22V22Zm40 22 42-22v${b.h}l-42 22Z`} className="art-building-side"/>
      {[20,40,60].map(y=><g key={y}><path d={`M8 ${y}l22 12M49 ${y+11}l24-12`} className="art-window"/></g>)}
      <Label x={40} y={-36} anchor="middle">{b.name}</Label>
      {phase===i&&<circle cx="40" cy="-11" r="7" className="art-beacon"/>}
    </g>)}
    <Panel x={31} y={28} w={290} h={65} active><Label x={17} y={28}>{["Scope the essential service","Assess business exposure","Assign the responsible team","Prepare review evidence"][phase]}</Label><Label x={17} y={49} small>SECTOR CONTEXT / ILLUSTRATIVE</Label></Panel>
  </>;
}

function BenefitsArt({phase}: {phase:number}) {
  const cards=[{x:28,name:"Security",task:"Prioritized finding"},{x:236,name:"Engineering",task:"Owned remediation"},{x:444,name:"Review",task:"Verified result"}];
  return <>
    {cards.map((card,i)=><Panel key={card.name} x={card.x} y={65} w={177} h={272} title={card.name} active={Math.min(phase,2)===i}>
      <circle cx="88" cy="89" r="21" className="art-avatar"/><path d="M72 119q16-23 32 0" className="art-edge"/>
      <rect x="13" y="145" width="151" height="74" rx="5" className="art-inset"/>
      <Label x={26} y={172} small>{card.task}</Label><Label x={26} y={198} small>{i<phase?"Handoff complete":i===phase?"In focus":"Next team"}</Label>
      <Check x={88} y={247} on={phase>i}/>
    </Panel>)}
    <Trace d="M206 182H235" active={phase>=1}/><Trace d="M414 182H443" active={phase>=2}/>
    <Panel x={118} y={353} w={405} h={47} active={phase===3}><Label x={202} y={29} anchor="middle">{phase===3?"One shared record across the team":"Context travels with the work"}</Label></Panel>
  </>;
}

function CompareArt({phase}: {phase:number}) {
  return <>
    <Panel x={38} y={32} w={563} h={74} title="Evaluate one representative finding" active><Label x={17} y={62} small>SAME INPUT / AGREED CRITERIA / TRACEABLE OUTCOME</Label></Panel>
    <Trace d="M320 106V143H104V171" active={phase===0}/><Trace d="M320 143H246V171" active={phase===1}/><Trace d="M320 143H389V171" active={phase===2}/><Trace d="M320 143H532V171" active={phase===3}/>
    {["Sources","Reasoning","Ownership","Verification"].map((label,i)=><Panel key={label} x={40+i*143} y={171} w={130} h={177} active={phase===i}>
      <Label x={65} y={33} anchor="middle" small>{label.toUpperCase()}</Label>
      <g transform="translate(65 91)"><circle r="27" className="art-lens"/><path d="m20 20 18 18" className="art-lens-handle"/><path d="M-12 0h24M0-12v24" className="art-edge"/></g>
      <Label x={65} y={154} anchor="middle" small>{phase>i?"Reviewed":phase===i?"Inspect":"Next"}</Label>
    </Panel>)}
    <Label x={320} y={392} anchor="middle" small>COMPARE THE WORKFLOW AND ENGAGEMENT SCOPE</Label>
  </>;
}

function HomeArt({phase}: {phase:number}) {
  const lanes=["Visibility","Intelligence","Coordination","Evidence"];
  return <>
    <path d="M22 302 320 407 618 302 320 197Z" className="art-city-floor"/>
    <Trace d="M104 255 245 210 370 260 540 218" active/>
    {lanes.map((label,i)=><g key={label} transform={`translate(${92+i*145} ${[237,154,225,145][i]})`} className={phase===i?"art-home-node art-active":"art-home-node"}>
      <path d="M-48 21 0 43 48 21v20L0 63l-48-22Z" className="art-deck-side"/>
      <path d="M-48 21 0-1 48 21 0 43Z" className="art-deck-top"/>
      <rect x="-35" y="-64" width="70" height="87" rx="8" className="art-surface"/>
      <g transform="translate(0 -25)">{i===0?<><circle r="18" className="art-lens"/><path d="m12 12 10 10" className="art-edge"/></>:i===1?<path d="m0-19 17 10v19L0 20l-17-10V-9Z" className="art-core"/>:i===2?<><path d="M-20-13H0V15H20M0-13H20" className="art-edge"/><circle cx="-20" cy="-13" r="4" className="art-check"/><circle cx="20" cy="15" r="4" className="art-check"/></>:<path d="M-13-20H6l9 9v29h-28Zm19 0v9h9M-7 0H8M-7 7H8" className="art-edge"/>}</g>
      <Label x={0} y={91} anchor="middle" small>{label}</Label>
    </g>)}
    <Label x={34} y={45}>A connected security operation</Label><Label x={34} y={71} small>{lanes[phase].toUpperCase()} / SHARED CONTEXT</Label>
  </>;
}

function EvidenceArt({phase}: {phase:number}) {
  return <>
    <g className="art-timeline"><path d="M73 92V337"/>{[92,169,246,323].map((y,i)=><g key={y}><circle cx="73" cy={y} r="12" className={i<=phase?"art-check":"art-pending"}/><Label x={106} y={y+6}>{["Approved change","Release record","Retest result","Reviewer decision"][i]}</Label>{i<=phase&&<path d={`M318 ${y}H365`} className="art-wire"/>}</g>)}</g>
    <Panel x={367} y={53} w={240} h={309} title="Closure package" active={phase===3}>
      <image href="/site/assets/nexra-mark.svg" x="80" y="55" width="80" height="94"/>
      <Label x={120} y={152} anchor="middle">WEB-014</Label>
      <Label x={120} y={179} small anchor="middle">{["Update approved","Release linked","Verification attached","Ready for review"][phase]}</Label>
      {[201,218,235].map((y,i)=><rect key={y} x="25" y={y} width={190-i*25} height="4" className="art-code-line"/>)}
      <Check x={120} y={277} on={phase===3}/>
    </Panel>
    <Label x={33} y={395} small>EVERY CLOSURE LINKS TO THE WORK THAT PROVES IT</Label>
  </>;
}

const artwork = {
  home:HomeArt, platform:PlatformArt, ai:AIArt, automation:AutomationArt,
  integrations:IntegrationsArt, validation:ValidationArt, enterprise:EnterpriseArt,
  readiness:ReadinessArt, industries:IndustriesArt, benefits:BenefitsArt,
  compare:CompareArt, evidence:EvidenceArt,
};

export function StoryArtwork({topic,phase=0,hero=false}: {topic:StoryTopic;phase?:number;hero?:boolean}) {
  const Art=artwork[topic];
  return <svg className={"story-art"+(hero?" story-art-hero":"")} viewBox="0 -44 640 464" aria-hidden="true" data-art-topic={topic}>
    <defs><radialGradient id={`glow-${topic}-${phase}-${hero}`}><stop stopColor="#ec0000" stopOpacity=".12"/><stop offset="1" stopColor="#ec0000" stopOpacity="0"/></radialGradient></defs>
    <ellipse cx="330" cy="225" rx="300" ry="195" fill={`url(#glow-${topic}-${phase}-${hero})`}/>
    <image href="/site/assets/nexra-logo.svg" x="28" y="-39" width="126" height="40"/>
    <Art phase={phase}/>
  </svg>;
}
