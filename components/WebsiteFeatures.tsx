import workflowDiagrams from "../content/workflow-diagrams.json";
import inventory from "../content/website-features.json";
import {page} from "../content/home";
const extras:Record<string,string>={ai:"Generative AI requires a configured provider. Provider choices are OpenAI, Google Gemini, Anthropic and OpenRouter.",scanning:"Offline PyPI component review is awaiting deployment. The current inventory lists 26 import formats; confirm the exact format and version required for your environment.",soc:"Experimental AI Shield detection enhancements, review-quality measurements and AI gateway review interface changes are awaiting deployment. They are not presented as available production protection."};
export function WebsiteFeatures({slug}:{slug:string}){const areas=inventory.filter(a=>a.slug===slug||(slug==="mssp"&&a.id==="Q"));if(!areas.length)return null;return <section className="website-features off-wrap" id="detailed-features"><div className="wf-heading"><p className="audit-kicker">INSIDE THE PLATFORM</p><h2>Features and availability</h2><p>Check which features require a connected service, a specific plan or further validation.</p></div>{areas.length>1&&<nav className="wf-jump" aria-label="Feature sections">{areas.map(a=><a key={a.id} href={"#features-"+a.id.toLowerCase()}>{a.title}</a>)}</nav>}{areas.map(a=><article className="wf-area" id={"features-"+a.id.toLowerCase()} key={a.id}><div className="wf-title"><div><h3>{a.title}</h3><p>{a.intro}</p></div><span>{a.status}</span></div><aside className="wf-note"><strong>Availability &amp; evaluation</strong><p>{a.note}</p></aside>{a.id==="C"&&<FeatureFlow kind="mission"/>}{a.id==="G"&&<FeatureFlow kind="fix"/>}<AreaDiagram area={a.id}/><ReviewExample area={a.id}/><ul className="wf-list">{a.features.map(f=><li key={f}>{f}</li>)}</ul></article>)}{extras[slug]&&<aside className="wf-note"><strong>Configuration and release notes</strong><p>{extras[slug]}</p></aside>}</section>}
const reviews: Record<string, [string, string, string]> = {
  C: ["Did the mission cover its agreed scope?", "The mission covered two repositories. One review is incomplete.", "Compare each result with the approved scope. Keep the missing review open."],
  D: ["Do these records describe the same asset?", "Two sources use the same hostname but report different resource IDs.", "Check the resource IDs and observation dates before merging the records."],
  E: ["Can these findings be grouped?", "Two tools flag the same package on one asset, but report different versions.", "Compare the source observations and resolve the version conflict before grouping."],
  F: ["Which finding should the team review first?", "Two findings have equal severity. One affects a critical service and has evidence of active exploitation.", "Review that service first and record the business impact and exploitation evidence."],
  G: ["Is the fix ready to close?", "The owner merged a patch. The retest still shows the affected version.", "Keep the finding open. Confirm the deployed version and attach a fresh retest result."],
  H: ["Can the workflow proceed?", "An assignment rule matched, but the required approval is pending.", "Check the run history for an approval decision before continuing."],
  J: ["Which release contains the component?", "A library appears in two releases. Only one lists the affected version.", "Match the package version to each release’s bill of materials and notify the affected owner."],
  K: ["Do the events belong in one case?", "Two alerts mention the same account on different devices.", "Compare timestamps and device records before linking the alerts to one timeline."],
  N: ["Does the evidence cover the audit period?", "The access review is signed, but it covers the previous quarter.", "Request the current review and keep the evidence gap visible to the assessor."],
  O: ["What should the client see in the retest report?", "A retest confirms the fix in staging. Production was outside the agreed scope.", "Name the tested environment and attach the result. Limit the conclusion to staging."]
};

function ReviewExample({area}: {area: string}) {
  const example = reviews[area];
  if (!example) return null;
  const [question, evidence, decision] = example;
  return (
    <details className="faq wf-example">
      <summary>Example · {question}</summary>
      <dl>
        <div><dt>Evidence</dt><dd>{evidence}</dd></div>
        <div><dt>Review decision</dt><dd>{decision}</dd></div>
      </dl>
    </details>
  );
}

function AreaDiagram({area}: {area: string}) {
  const diagram = workflowDiagrams[area as keyof typeof workflowDiagrams];
  if (!diagram) return null;
  const [caption, ...steps] = diagram;
  return (
    <figure className="wf-flow">
      <figcaption>{String(caption)} / Illustrative workflow</figcaption>
      <ol>{steps.map(step => {
        const [title, description] = step;
        return <li key={title}><strong>{title}</strong><p>{description}</p></li>;
      })}</ol>
    </figure>
  );
}
function FeatureFlow({kind}:{kind:"mission"|"fix"}){const steps=kind==="mission"?[["Define","Objective, scope and exclusions"],["Authorize","Tools, budgets and approvals"],["Execute","Assigned work and timeline"],["Review","Evidence against the mission contract"]]:[["Group","Related findings and common fixes"],["Assign","Owner, due date and plan"],["Review","Approved change and source records"],["Retest","Evidence for closure or follow-up"]];return <figure className="wf-flow"><figcaption>{kind==="mission"?"Security Missions":"Fix Center"} / Illustrative workflow</figcaption><ol>{steps.map(([title,body],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><strong>{title}</strong><p>{body}</p></li>)}</ol>{kind==="fix"&&<p className="wf-flow-note">Failed or incomplete retests stay open for follow-up. Closure requires reviewed evidence.</p>}</figure>}
export function WebsiteFeatureMap(){return <section className="off-wrap website-feature-map"><h2>Explore the complete workflow.</h2><p>Choose a product area to see its features and availability requirements.</p><div>{inventory.map(a=><a key={a.id} href={page(a.slug)+"#features-"+a.id.toLowerCase()}><strong>{a.title}</strong><span>{a.intro}</span></a>)}</div></section>}
export function WebsiteFeatureHighlights(){return <section className="off-wrap website-feature-highlights"><div className="nexra-section-heading"><h2>What needs review before a finding can close?</h2><p>Check the agreed scope, the retest result and the actions an AI agent was allowed to take.</p></div><div>{[["Security Missions","Agree the objective, scope, permissions and required evidence.","ai","c"],["Fix Center","Group fixes, assign owners and review retest evidence.","validation","g"],["AI governance","Review AI resources, policy checks and approved tool use.","soc","l"]].map(([name,body,slug,id])=><a key={id} href={page(slug)+"#features-"+id}><h3>{name}</h3><p>{body}</p><strong>View {name} <span aria-hidden="true">&#8599;</span></strong></a>)}</div><p className="wf-small">Availability varies by deployment, plan and configured services.</p></section>}
