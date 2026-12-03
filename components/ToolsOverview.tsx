import { toolsOverview, walkthroughs } from "../content/tools";
import { integrations, page } from "../content/home";

export function ToolCards(){return <section className="nx-section"><h2>Explore the tools</h2><div className="nx-cards">{toolsOverview.map(tool=><a className="nx-card" key={tool.slug} href={page(tool.slug)}><small>{tool.hint}</small><h3>{tool.name} <span aria-hidden="true">↗</span></h3><div className="nx-mini" aria-hidden="true">{tool.stages.map(s=><span key={s}>{s}</span>)}</div><p>{tool.summary}</p></a>)}</div></section>}

export function ToolPage({slug}:{slug:"ai"|"automation"}){
 const tool=walkthroughs[slug], name=slug==="ai"?"AI Worker":"Automation";
 return <main id="main" className="nx-main"><section className="nx-toolhero"><div><small>{name}</small><h1>{tool.heading}</h1><p>{tool.intro}</p><a className="nx-demo" href={page("demo")}>Book a Demo ↗</a></div>
 <figure className={'nx-player nx-'+slug} data-walkthrough=""><figcaption><strong>{tool.panel}</strong><small>Sample data</small></figcaption><div className="nx-runhead"><span>WEB-014</span><span>{slug==="ai"?"Review queue":"Gateway escalation"}</span></div>
 <ol>{tool.steps.map(([verb,title,detail],i)=><li key={verb}><span className="nx-marker">{slug==="ai"?String(i+1).padStart(2,"0"):"◇"}</span><div><small>{verb}</small><b>{title}</b><p>{detail}</p></div></li>)}</ol>
 <div className="nx-playbar"><button type="button" data-play="">Play walkthrough</button><span data-status="" role="status">4 steps · 8 sec</span></div></figure></section>
 <section id={slug==="ai"?"how":"examples"} className="nx-section"><h2>{tool.section}</h2><div className="nx-cards">{tool.cards.map(([title,body])=><article className="nx-card" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
 <ToolCards/></main>;
}

export function Directory(){return <main id="main" className="nx-main"><section className="nx-section"><small>Integrations</small><h1>Find your connector.</h1><p className="nx-lead">Browse the roadmap by tool. Ask the Nexra team to confirm availability for your environment.</p><div className="nx-directory">{integrations.map(tool=><article className="nx-card" key={tool.name}><small>{tool.status}</small><h3>{tool.name}</h3><p>{{GitHub:"Repository findings",GitLab:"CI/CD findings",AWS:"Cloud asset context",Jira:"Remediation tickets",Slack:"Team notifications"}[tool.name]}</p></article>)}</div></section><ToolCards/></main>}
