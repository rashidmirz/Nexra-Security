import {FeatureCoverage,FeatureConnections} from "./FeatureCoverage";
import {SiteFooter} from "./SiteFooter";
import { ToolLogo } from "./ToolLogo";
import { OfferingStage, MotionExplainer } from "./MotionExplainer";
import { CatalogSections, CatalogLanding } from "./ProductCatalog";
import connectors from "../content/connector-catalog.json";
import type { StoryTopic } from "./StoryArtwork";
import { email, integrations, page, sales } from "../content/home";
import { Offering, offerings, sectors } from "../content/offerings";

const connectorCategories: Record<string, string> = {
  GitHub: "Source control", GitLab: "Source control", AWS: "Cloud", Jira: "Collaboration", Slack: "Collaboration",
};
const connectorDescriptions: Record<string, string> = {
  GitHub: "Repository findings and development context.",
  GitLab: "Repository and CI/CD finding context.",
  AWS: "Cloud asset inventory and environment context.",
  Jira: "Remediation tickets, assignments and follow-up.",
  Slack: "Team notifications and workflow updates.",
};

function Brand() {
  return <a className="nx-brand" href="/" aria-label="Nexra Security home">
    <img className="nx-wordmark" src="/site/assets/nexra-logo.svg" alt="Nexra Security" width="170" height="64"/>
  </a>;
}

function Icon({index}: {index: number}) {
  const paths = [
    "M5 5h14v14H5zM9 1v8m6-8v8M9 15v8m6-8v8M1 9h8m6 0h8M1 15h8m6 0h8",
    "M4 18V9m8 9V3m8 15v-7M2 22h20",
    "m4 12 5 5L20 6",
    "M4 3h12l4 4v14H4zM15 3v6h5M8 13h8m-8 4h5",
  ];
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[index % paths.length]}/></svg>;
}

function Architecture({offering, slug}: {offering: Offering; slug: string}) {
  return <OfferingStage topic={slug as StoryTopic} title={offering.diagram.center} output={offering.diagram.output}/>;
}

function Workflow({offering, slug}: {offering: Offering; slug: string}) {
  return <section className="off-workflow off-section" id="workflow"><div className="off-wrap">
    <div className="off-section-head"><div><h2>{offering.flowTitle}</h2></div><p>{offering.flowIntro}</p></div>
    <MotionExplainer id="offering-story" title={offering.name} topic={slug as StoryTopic} steps={offering.steps}/>
  </div></section>;
}

const categoryContext:Record<string,string>={
  "Ticketing and workflow":"Coordinate remediation ownership and ticket workflows across the security and delivery teams.",
  "Code platforms":"Connect repository context to findings and developer ownership.",
  "Alerts and notifications":"Connect operational notifications and alert destinations to security workflows.",
  "Detection and endpoint":"Bring detection and endpoint context into the wider exposure-management conversation.",
  "Vulnerability and cloud":"Connect vulnerability and cloud-security sources to a shared exposure view.",
  "Application security":"Bring application-security sources into the finding-management workflow.",
  "Bug bounty":"Include external researcher findings in the security-tool ecosystem.",
  "Threat intelligence":"Connect intelligence sources to vulnerability and risk context.",
  "AI and knowledge":"Connect model providers and knowledge services to AI-assisted security work."
};
function ConnectorDirectory() {
  return <div className="off-directory" data-connector-directory="">
    <div className="integration-context"><h3>Connect your tools. Preserve their context.</h3><p>The current product inventory lists 37 integration service choices. Each supports a different combination of health checks, inbound sync, normalization, ticket operations, webhooks and outbound actions.</p><div><article><h4>Tenant-specific credentials</h4><p>Credentials are encrypted at rest and write-only through the API.</p></article><article><h4>Operational visibility</h4><p>Many connectors provide scheduled synchronization, failure tracking and retries.</p></article><article><h4>Scope each connection</h4><p>Confirm the supported operations for your selected connector with the Nexra team.</p></article></div></div>
    <aside className="feature-availability"><strong>Connection status</strong><p>Available choices have different implementation and verification levels. Live vendor synchronization, ticketing and notifications require credentials and deployment validation. Listing a service is not a claim that every operation is production-verified.</p></aside><h3>AI provider choices</h3><div className="feature-provider-grid">{["OpenAI","Google Gemini","Anthropic","OpenRouter"].map(name=><span key={name}>{name}</span>)}</div><p>AI providers are separate from the 37 service choices. Generative AI needs a configured provider. The platform also includes 26 file import formats; confirm the format and version needed for your workflow.</p>
    <div className="off-directory-controls">
      <div className="off-filter-buttons" role="group" aria-label="Filter connectors">
        {["All",...Array.from(new Set(connectors.map(c=>c.category)))].map(category=><button key={category} type="button" data-category={category} aria-pressed={category==="All"}>{category}</button>)}
      </div>
      <label className="off-search"><span>Search connectors</span><input type="search" data-connector-search="" placeholder="Search by name" autoComplete="off"/></label>
    </div>
    <p className="off-result-count" role="status" data-connector-count="">37 integration service choices</p>
    <div className="off-connector-grid">{connectors.map(connector=><article className="off-connector" key={connector.name} data-connector-name={connector.name} data-connector-category={connector.category}>
      <ToolLogo name={connector.name}/><div className="off-connector-top"><span className="off-tool-name">{connector.name}</span><span className="off-status">Configuration required</span></div>
      <p className="off-category">{connector.category}</p><p>{categoryContext[connector.category] || "Connect this source to your security operation."}</p>
      <a href={sales}>Discuss this connection</a>
    </article>)}</div>
    <p className="off-empty" data-connector-empty="" hidden>No connectors match. Try another name or category.</p>
  </div>;
}

function IndustrySelector() {
  return <div className="off-industry" data-industry-selector="">
    <div className="off-industry-tabs" role="tablist" aria-label="Choose your industry" aria-orientation="vertical">
      {sectors.map((sector,i)=><button type="button" role="tab" key={sector.name} id={"industry-tab-"+i} aria-selected={i===0} aria-controls={"industry-panel-"+i} tabIndex={i===0?0:-1}>{sector.name}</button>)}
    </div>
    {sectors.map((sector,i)=><article key={sector.name} className="off-industry-panel" role="tabpanel" id={"industry-panel-"+i} aria-labelledby={"industry-tab-"+i} tabIndex={0} hidden={i!==0}>
      <h3>{sector.focus}</h3><p>{sector.body}</p>
      <div className="off-industry-evidence"><Icon index={3}/><p>{sector.evidence}</p></div>
      <a className="off-text-link" href={page(sector.link)}>Explore {offerings[sector.link].name}</a>
    </article>)}
  </div>;
}

function ComparisonGuide() {
  const rows = [
    ["Nexra", "A shared finding record with priority, ownership and retest evidence.", "Walk through a finding using your environment, tools and approval requirements."],
    ["Assessment consultants", "Assessment depth, deliverables and follow-up arrangements.", "How are remediation updates, retest requests and evidence handled after delivery?"],
    ["Security platforms", "Coverage, integrations, deployment and day-to-day operation.", "How does a finding move across your tools, and who verifies the outcome?"],
    ["AI assistants", "Source traceability, review controls and task boundaries.", "Can reviewers inspect sources, approve actions and retain the decision history?"],
  ];
  return <div className="off-table-scroll" tabIndex={0} role="region" aria-label="Security approach comparison">
    <table className="off-comparison"><caption>Evaluate the workflow and the engagement scope</caption>
      <thead><tr><th scope="col">Approach</th><th scope="col">What to evaluate</th><th scope="col">What to ask</th></tr></thead>
      <tbody>{rows.map(([name,focus,question])=><tr key={name}><th scope="row">{name}</th><td>{focus}</td><td>{question}</td></tr>)}</tbody>
    </table>
  </div>;
}

export function OfferingPage({slug}: {slug: string}) {
  const offering=offerings[slug];
  return <>
    <main id="main">
      <section className="off-hero" id="overview"><div className="off-wrap off-hero-grid">
        <div className="off-hero-copy">
          <nav className="audit-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>{offering.category}</span><span aria-hidden="true">/</span><span>{offering.name}</span></nav>
          <h1>{offering.heading}<br/><em>{offering.emphasis}</em></h1>
          <p className="off-intro">{offering.intro}</p>
          <div className="off-actions"><a className="nx-demo" href={page("demo")}>Book a demo</a><a className="off-text-link" href="#workflow">Explore the workflow</a></div>
        </div><Architecture offering={offering} slug={slug}/>
      </div></section>
      <nav className="off-local-nav" aria-label="On this page"><div className="off-wrap"><span>{offering.name}</span>
        <a href="#overview">Overview</a><a href="#capabilities">Capabilities</a><a href="#workflow">Workflow</a><a href="#explore">{slug==="integrations"?"Connectors":slug==="industries"?"Sectors":slug==="compare"?"Buying guide":"Explore"}</a><a href="#faqs">FAQs</a>
      </div></nav>
      <section className="off-section off-light" id="capabilities"><div className="off-wrap">
        <div className="off-section-head"><div><h2>{offering.overview}</h2></div><p>{offering.summary}</p></div>
        <div className="off-capabilities" id={slug==="ai"?"how":slug==="automation"?"examples":undefined}>{offering.capabilities.map(([title,description],i)=><article key={title}><Icon index={i}/><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div></section>
      {slug==="platform"&&<CatalogLanding full/>}<CatalogSections slug={slug}/><FeatureCoverage slug={slug}/><FeatureConnections slug={slug}/><Workflow offering={offering} slug={slug}/>
      <section className="off-section off-light" id="explore"><div className="off-wrap">
        <div className="off-section-head"><div><h2>{offering.detailTitle}</h2></div><p>{offering.detailIntro}</p></div>
        {slug==="integrations"?<ConnectorDirectory/>:slug==="industries"?<IndustrySelector/>:slug==="compare"?<ComparisonGuide/>:
          <div className="off-details-grid">{offering.details.map(([title,description],i)=><article key={title}><div className="off-detail-icon"><Icon index={i}/></div><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>}
      </div></section>
      <section className="off-section off-faqs" id="faqs"><div className="off-wrap off-faq-grid"><div><h2>Before we talk.</h2></div><div>{offering.faqs.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
      <section className="off-section off-related"><div className="off-wrap"><h2>Build the complete picture.</h2>
        <div className="off-related-grid">{offering.related.map(related=><a key={related} href={page(related)}><span>{offerings[related].category}</span><h3>{offerings[related].name}</h3><p>{offerings[related].intro}</p><strong>Explore {offerings[related].name}</strong></a>)}</div>
      </div></section>
      <section className="off-cta"><div className="off-wrap"><div><h2>{offering.cta}</h2><p>Discuss your environment, coverage and a tailored quote.</p></div><a className="nx-demo" href={sales}>Contact sales</a></div></section>
    </main>
    <SiteFooter/>
  </>;
}
