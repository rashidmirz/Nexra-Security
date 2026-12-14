import {WebsiteFeatureHighlights} from "../components/WebsiteFeatures";
import { SiteFooter } from "../components/SiteFooter";
import seo from "../content/seo.json";
import { ToolLogo } from "../components/ToolLogo";
import { HomeHero } from "../components/HomeHero";
import { SiteHeader } from "../components/SiteHeader";
import { ProductExplorer } from "../components/ProductExplorer";
import { page, integrations, faq } from "../content/home";


import { CatalogLanding, StaticLifecycle } from "../components/ProductCatalog";


export default function Home(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[seo.organization,{"@type":"SoftwareApplication","@id":seo.origin+"/#platform",name:"Nexra Security",applicationCategory:"SecurityApplication",operatingSystem:"Web",url:seo.origin+"/site/platform/",description:"Exposure management with prioritization, remediation workflows and validation evidence."},{"@type":"FAQPage",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))},{"@type":"WebSite","@id":seo.origin+"/#website",url:seo.origin+"/",name:"Nexra Security",publisher:{"@id":seo.organization["@id"]}}]})}}/>
<a className="skip" href="#main">Skip to content</a>
<SiteHeader/>
<main id="main"><HomeHero/><section className="audit-context wrap"><p>Built for enterprise security teams and MSSPs.</p><a href={page("trust")}>Review security and evaluation information</a></section><ProductExplorer/><StaticLifecycle/><WebsiteFeatureHighlights/><CatalogLanding/>
<section className="wrap block nexra-automation-search"><div><h2>Keep remediation moving, with an accountable owner.</h2><p className="section-copy">When a finding needs attention, give the right team its source evidence, an agreed deadline and a clear next step. Track approval and retest results in the same workflow.</p><a className="nexra-text-link" href={page("automation")}>See how remediation workflows work</a></div></section>
<section className="nexra-integrations"><div className="wrap"><div><h2>Fit your existing workflow.</h2><p>Connect ticketing, code, cloud, detection and knowledge systems. Capabilities vary by integration type.</p><a className="nexra-text-link" href={page("integrations")}>Explore all 37 integration service choices</a></div><div className="nexra-connector-names">{integrations.map(x=><span key={x.name}><ToolLogo name={x.name}/>{x.name}</span>)}</div></div></section>
<section className="wrap block nexra-audiences"><div><h2>Built around the people responsible.</h2><p className="section-copy">Agree the scope, ownership and evidence your organization needs.</p></div><div><a href={page("enterprise")}><h3>Enterprise security teams</h3><p>Connect findings across your environment and keep decisions accountable.</p></a><a href={page("mssp")}><h3>Managed service providers</h3><p>Organize client workflows, permissions and reporting within clear boundaries.</p></a><a href={page("readiness")}><h3>Readiness and review teams</h3><p>Connect requirements to the records that support your next review.</p></a></div></section>
<section className="wrap block split"><div><h2>Before you book.</h2><p className="section-copy">A few things to know about working with Nexra.</p></div><div>{faq.map(([q,a])=><details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
<section className="nexra-final-cta"><div className="wrap"><div><h2>See how Nexra fits your team.</h2><p>Bring your environment, tools and a finding you want to resolve.</p></div><div><a className="nexra-button" href={page("demo")}>Book a demo</a><a className="nexra-text-link" href={page("resources")}>Read the evaluation guides</a></div></div></section></main>
<SiteFooter/></>}
