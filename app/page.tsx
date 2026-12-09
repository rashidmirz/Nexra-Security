import { NewsletterSignup } from "../components/NewsletterSignup";
import seo from "../content/seo.json";
import { ToolLogo } from "../components/ToolLogo";
import { HomeHero } from "../components/HomeHero";
import { SiteHeader } from "../components/SiteHeader";
import { ProductExplorer } from "../components/ProductExplorer";
import { page, sales, email, integrations, faq } from "../content/home";


import { CatalogLanding, StaticLifecycle } from "../components/ProductCatalog";


function Brand(){return <a className="brand" href="/" aria-label="Nexra Security home" aria-current="page"><img className="nx-wordmark" src="/site/assets/nexra-logo.svg" width="170" height="64" alt="Nexra Security"/></a>}

const footerGroups=[["Platform",["Platform","platform"],["AI Worker","ai"],["Automation","automation"],["Integrations","integrations"]],["Solutions",["Validation","validation"],["Enterprise","enterprise"],["Readiness","readiness"],["Industries","industries"],["Benefits","benefits"]],["Company",["About","about"],["Compare","compare"],["Contact sales","pricing"],["Partners","partners"],["Legal","legal"]]] as const;
export default function Home(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[seo.organization,{"@type":"WebSite","@id":seo.origin+"/#website",url:seo.origin+"/",name:"Nexra Security",publisher:{"@id":seo.organization["@id"]}}]})}}/>
<a className="skip" href="#main">Skip to content</a>
<SiteHeader/>
<main id="main"><HomeHero/><ProductExplorer/><StaticLifecycle/><CatalogLanding/>
<section className="wrap block nexra-automation-search"><div><h2>Cybersecurity automation, with people accountable.</h2><p className="section-copy">Connect vulnerability findings to prioritization, owner assignment, approved remediation and verification. Explore how Nexra approaches cybersecurity workflow automation for enterprise security teams and MSSPs.</p><a className="nexra-text-link" href={page("automation")}>Explore cybersecurity automation and remediation workflows</a></div></section>
<section className="nexra-integrations"><div className="wrap"><div><h2>Fit your existing workflow.</h2><p>Connect ticketing, code, cloud, detection and knowledge systems. Capabilities vary by integration type.</p><a className="nexra-text-link" href={page("integrations")}>Explore all 38 integration types</a></div><div className="nexra-connector-names">{integrations.map(x=><span key={x.name}><ToolLogo name={x.name}/>{x.name}</span>)}</div></div></section>
<section className="wrap block nexra-audiences"><div><h2>Built around the people responsible.</h2><p className="section-copy">Agree the scope, ownership and evidence your organization needs.</p></div><div><a href={page("enterprise")}><h3>Enterprise security teams</h3><p>Connect findings across your environment and keep decisions accountable.</p></a><a href={page("enterprise")}><h3>Managed service providers</h3><p>Organize client workflows, permissions and reporting within clear boundaries.</p></a><a href={page("readiness")}><h3>Readiness and review teams</h3><p>Connect requirements to the records that support your next review.</p></a></div></section>
<section className="wrap block split"><div><h2>Before you book.</h2><p className="section-copy">A few things to know about working with Nexra.</p></div><div>{faq.map(([q,a])=><details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
<section className="nexra-final-cta"><div className="wrap"><div><h2>See how Nexra fits your team.</h2><p>Bring your environment, tools and a finding you want to resolve.</p></div><div><a className="nexra-button" href={page("demo")}>Book a demo</a><a className="nexra-text-link" href={sales}>Contact sales</a></div></div></section></main>
<footer className="wrap"><div className="footer-grid"><div><Brand/><NewsletterSignup/><p><a href={sales}>+91 63559 55827</a></p></div>{footerGroups.map(([name,...links])=><section key={name}><h2>{name}</h2>{links.map(([label,slug])=><a key={slug} href={page(slug)}>{label}</a>)}</section>)}</div><div className="copyright">Nexra Security Pvt Ltd</div></footer></>}



