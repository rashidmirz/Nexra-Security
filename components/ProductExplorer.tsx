"use client";
import {useEffect,useRef} from "react";
import {StoryArtwork, type StoryTopic} from "./StoryArtwork";
import {page} from "../content/home";
import {mountProductExplorer} from "./productSelection";

const products=[
  {slug:"platform",name:"Platform",heading:"Work from one complete picture.",description:"Bring assets, observations and ownership into a shared finding record. Trace what matters and what needs to happen next.",detail:"Asset context, risk review and remediation history"},
  {slug:"ai",name:"AI Worker",heading:"Inspect the reasoning before you act.",description:"Review recommendations alongside the source records that support them. Your authorized team decides the next action.",detail:"Source-linked recommendations and human review"},
  {slug:"automation",name:"Automation",heading:"Give every handoff a clear owner.",description:"Route findings through your rules, approvals and accountable teams. Keep the next action visible as work progresses.",detail:"Policy checks, assignment and verification"},
  {slug:"integrations",name:"Integrations",heading:"Plan around the tools you use.",description:"37 integration service choices; agree how sources, permissions and handoffs should work in your environment.",detail:"Connector-specific sync, tickets, webhooks and actions"},
  {slug:"validation",name:"Validation",heading:"Know whether the fix worked.",description:"Scope authorized assessments and retain retest results. Give reviewers evidence they can follow back to the original finding.",detail:"Authorized assessments and reviewable retests"},
] as const;

export function ProductExplorer(){
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(root.current)return mountProductExplorer(root.current);},[]);
  return <section className="product-explorer-section" id="explore-platform"><div className="wrap">
    <div className="nexra-section-heading"><h2>One platform for the work<br/>after the finding.</h2><p>Explore how Nexra connects the decisions, teams and evidence behind each resolution.</p></div>
    <div className="product-explorer" ref={root} data-product-explorer="">
      <div className="product-explorer-tabs" role="tablist" aria-label="Explore Nexra products">{products.map((p,i)=><button type="button" role="tab" key={p.slug} id={'product-tab-'+p.slug} aria-controls={'product-panel-'+p.slug} aria-selected={i===0} tabIndex={i===0?0:-1}>{p.name}</button>)}</div>
      {products.map((p,i)=><div className="product-explorer-panel" key={p.slug} id={'product-panel-'+p.slug} role="tabpanel" aria-labelledby={'product-tab-'+p.slug} hidden={i!==0} tabIndex={0}>
        <div className="product-explorer-art"><StoryArtwork topic={p.slug as StoryTopic} phase={3} hero/><span>Illustrative workflow</span></div>
        <div className="product-explorer-copy"><h3>{p.heading}</h3><p>{p.description}</p><p className="product-explorer-detail">{p.detail}</p><a className="nexra-button" href={page(p.slug)}>Explore {p.name}</a></div>
      </div>)}
    </div>
  </div></section>;
}
