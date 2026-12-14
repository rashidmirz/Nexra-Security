import { walkthroughs } from "./tools";

type Detail = readonly [string, string];
export type FlowStep = {
  name: string;
  title: string;
  description: string;
  field: string;
  value: string;
};
export type Offering = {
  name: string;
  category: "Products" | "Solutions";
  heading: string;
  emphasis: string;
  intro: string;
  diagram: { inputs: string[]; center: string; layers: string[]; output: string };
  overview: string;
  summary: string;
  capabilities: readonly Detail[];
  flowTitle: string;
  flowIntro: string;
  steps: FlowStep[];
  detailTitle: string;
  detailIntro: string;
  details: Detail[];
  faqs: Detail[];
  related: string[];
  cta: string;
};

const gateway: FlowStep[] = [
  { name: "Discover", title: "Put the asset in context.", description: "Two scanner reports identify the same public-facing gateway. Keep the asset owner, production environment and original observations together.", field: "Asset record", value: "WEB-014 · Public gateway" },
  { name: "Prioritize", title: "Decide what needs attention first.", description: "Review exploit intelligence alongside internet exposure and business criticality. The reviewer can trace the evidence behind the priority.", field: "Reviewed priority", value: "Critical · Customer-facing service" },
  { name: "Remediate", title: "Give the fix a clear owner.", description: "Platform engineering receives the finding, supporting records and an agreed deadline. The approved update is linked back to the original issue.", field: "Accountable team", value: "Platform engineering" },
  { name: "Verify", title: "Close the loop with evidence.", description: "Retest the updated gateway and attach the result. A failed retest keeps the finding open for follow-up.", field: "Closure record", value: "Approved release + successful retest" },
];

export const offerings: Record<string, Offering> = {
  platform: {
    name: "Platform", category: "Products", heading: "Every exposure.", emphasis: "One clear picture.",
    intro: "Connect assets, findings and remediation in one workspace. Give your team the context to act and the evidence to close the loop.",
    diagram: { inputs: ["Assets", "Scanner results", "Threat intelligence"], center: "Nexra platform", layers: ["Unified findings", "Risk & ownership", "Fix & verify"], output: "Traceable evidence" },
    overview: "A connected security operation.",
    summary: "Follow the work from discovery through reporting, with a shared record for the analyst, engineer and reviewer.",
    capabilities: [
      ["Know your attack surface", "Bring domains, IP addresses, repositories, containers and cloud accounts into an inventory with owners and business context."],
      ["Work from one finding", "Group duplicate scanner observations, retain each source and track the full history of the issue."],
      ["Prioritize with context", "Review severity, exploit intelligence, internet exposure and asset criticality together."],
    ],
    flowTitle: "One finding. A complete lifecycle.",
    flowIntro: "Explore a sample public gateway finding from the first scanner signal to a verified release.",
    steps: gateway,
    detailTitle: "Built around the work your team does.",
    detailIntro: "Bring discovery, remediation and reporting into the same operating rhythm.",
    details: [
      ["Scan and ingest", "Native scanning covers OWASP ZAP, Nuclei, Semgrep, Trivy, Gitleaks and Prowler. Discuss supported imports and connector availability with the team."],
      ["Manage exceptions", "Keep risk acceptance, false-positive decisions and their supporting reasons on the finding record."],
      ["Track accountability", "Use owners, deadlines, escalation records and fix-time reporting to follow remediation."],
      ["Share the evidence", "Prepare executive and technical reports with findings, retest results and control mappings."],
    ],
    faqs: [
      ["Can we use our existing scanners?", "Nexra brings scanner results into a shared findings model. Review your tools and import formats with the team, and check the integration capabilities for connector status."],
      ["How is priority determined?", "The workflow combines severity and exploit intelligence with the asset’s exposure and business role. Your reviewers can inspect the context behind the decision."],
      ["Can we use attack simulation?", "Nexra includes an attack-simulation catalog and campaign controls. Agree authorized targets, action budgets and supported execution techniques before starting."],
    ],
    related: ["ai", "automation", "validation"], cta: "See the whole lifecycle on your assets.",
  },
  ai: {
    name: "AI Worker", category: "Products", heading: "Intelligence with", emphasis: "a source trail.",
    intro: "Turn security records into a recommendation your team can review. Keep the evidence, reasoning and approval together.",
    diagram: { inputs: ["Source records", "Asset context", "Security policy"], center: "AI Worker", layers: ["Match the evidence", "Draft a recommendation", "Human review"], output: "Approved next action" },
    overview: "Give reviewers the context to decide.",
    summary: "Understand how a recommendation was formed before an authorized person approves the next action.",
    capabilities: walkthroughs.ai.cards,
    flowTitle: "Follow the recommendation.",
    flowIntro: "A sample evidence review shows how two reports become one proposed gateway update.",
    steps: walkthroughs.ai.steps.map(([name,title,description],i) => ({name,title,description,field:["Evidence","Matched asset","Proposed action","Decision owner"][i],value:["Scanner report + inventory","WEB-014 · Public gateway","Review gateway update","Platform owner"][i]})),
    detailTitle: "A reviewable handoff.",
    detailIntro: "The AI Worker supports the people accountable for each change.",
    details: [
      ["Evidence linked to the finding", "Keep the scanner observations and asset records available for review."],
      ["Business context in the recommendation", "Explain how public exposure and the role of the asset affect its priority."],
      ["A defined approval point", "Route the proposal to an authorized reviewer before acting on a change."],
      ["Policy aligned to your organization", "Discuss review requirements and AI autonomy settings during your platform walkthrough."],
    ],
    faqs: [
      ["Who approves proposed changes?", "Your authorized team members review the proposed action and its evidence. The sample workflow ends at a human approval decision."],
      ["What should we bring to a demo?", "Bring a representative finding, the source reports behind it and the review policy your team follows."],
    ],
    related: ["platform", "automation", "enterprise"], cta: "Bring a finding. Review the reasoning.",
  },
  automation: {
    name: "Automation", category: "Products", heading: "The right action.", emphasis: "The right owner.",
    intro: "Connect findings to the teams responsible for them. Build a repeatable path through triage, review, remediation and retesting.",
    diagram: { inputs: ["New finding", "Policy rules", "Asset owner"], center: "Workflow engine", layers: ["Evaluate conditions", "Assign the action", "Request a retest"], output: "Recorded outcome" },
    overview: "Make every handoff explicit.",
    summary: "Set out what starts the workflow, which rule applies and how your team confirms the result.",
    capabilities: walkthroughs.automation.cards,
    flowTitle: "See a routing rule in action.",
    flowIntro: "Follow a sample critical gateway finding through the policy that gives it an owner.",
    steps: walkthroughs.automation.steps.map(([name,title,description],i) => ({name,title,description,field:["Trigger","Matched condition","Assignment","Follow-up"][i],value:["New gateway finding","Public exposure + critical priority","Platform engineering","Retest evidence requested"][i]})),
    detailTitle: "A workflow your team can explain.",
    detailIntro: "Keep the policy, assignment and outcome connected to the original finding.",
    details: [
      ["Conditions with business context", "Use exposure, priority and asset ownership to decide the next action."],
      ["Accountability through remediation", "Record the responsible team and the evidence they need to complete the work."],
      ["Verification after a change", "Request a retest when a fix is ready and keep the outcome on the finding."],
      ["Integration planning", "Check connector availability before designing workflows around external ticketing or notification tools."],
    ],
    faqs: [
      ["Can we route findings into Jira?", "Jira is listed on the integration capabilities as included. Confirm availability with Nexra before depending on a live connection."],
      ["Can the team review actions first?", "Include an approval stage in the workflow and agree which actions require review during implementation."],
    ],
    related: ["integrations", "ai", "platform"], cta: "Map your first remediation workflow.",
  },
  integrations: {
    name: "Integrations", category: "Products", heading: "Your security stack.", emphasis: "A connected view.",
    intro: "Plan how source control, cloud context, ticketing and team notifications fit into your Nexra workflow.",
    diagram: { inputs: ["Code", "Cloud", "Collaboration"], center: "Nexra workspace", layers: ["Source context", "Findings & ownership", "Remediation handoff"], output: "Connector capabilities · Included" },
    overview: "Connect the context around a finding.",
    summary: "Start with your tools and the handoffs your team needs. Confirm each connector’s availability as part of your implementation.",
    capabilities: [
      ["Source context", "Relate repository and cloud information to the assets your team needs to protect."],
      ["Remediation handoffs", "Plan how findings, owners and updates move into your existing workflow."],
      ["Clear availability", "Each connector in this directory carries its current capabilities status."],
    ],
    flowTitle: "Plan the connection end to end.",
    flowIntro: "Use this implementation sequence to agree the data, permissions and expected outcome.",
    steps: [
      {name:"Choose",title:"Start with your tool.",description:"Identify the source system and the workflow you want to connect. Review its current capabilities status with Nexra.",field:"Example connector",value:"Jira · Included"},
      {name:"Scope",title:"Agree the information to exchange.",description:"Define the finding fields, ownership details and status updates needed for the handoff.",field:"Data scope",value:"Finding, owner and status"},
      {name:"Review",title:"Confirm access and availability.",description:"Work through permissions, organizational boundaries and the connector’s availability with the implementation team.",field:"Implementation decision",value:"Scope and permissions approved"},
      {name:"Validate",title:"Check the complete handoff.",description:"When the connector is available, use a representative finding to check the intended data flow and follow-up behavior.",field:"Acceptance check",value:"Source record to agreed outcome"},
    ],
    detailTitle: "Explore the connector capabilities.",
    detailIntro: "Filter by the part of your stack you want to connect. These connectors are included.",
    details: [], faqs: [
      ["Are these connectors live?", "The five connectors shown here are included. Contact the team to confirm availability and implementation timing."],
      ["What if our tool is missing?", "Tell Nexra which tool you use, the data it produces and the workflow you need. The team can discuss supported import options and capabilities fit."],
    ],
    related: ["automation", "platform", "enterprise"], cta: "Let’s map your stack.",
  },
  validation: {
    name: "Validation", category: "Products", heading: "Test the exposure.", emphasis: "Verify the fix.",
    intro: "Bring authorized assessments, remediation and retesting into the same workspace. Give each audience the evidence it needs.",
    diagram: { inputs: ["Authorized targets", "Test plan", "Assessment findings"], center: "Validation", layers: ["Assign remediation", "Retest the change", "Review the evidence"], output: "Executive & technical reports" },
    overview: "A clear path from assessment to proof.",
    summary: "Keep testers, engineers and reviewers working from the same finding record.",
    capabilities: [
      ["Agree the scope", "Define authorized targets, assessment requirements and approval gates before testing."],
      ["Collaborate on the finding", "Keep comments, remediation updates and retest requests attached to the issue."],
      ["Report the outcome", "Present executive summaries and technical detail backed by the assessment evidence."],
    ],
    flowTitle: "An assessment that carries through.",
    flowIntro: "Follow a sample engagement from approved scope to a reviewed report.",
    steps: [
      {name:"Authorize",title:"Approve the assessment scope.",description:"Agree the targets, permitted activities and assessment checklist before the engagement starts.",field:"Engagement record",value:"Authorized targets + approval"},
      {name:"Assess",title:"Keep findings with their evidence.",description:"Testers document observations and discuss the findings with the client team in the same workspace.",field:"Assessment output",value:"Finding + supporting observations"},
      {name:"Retest",title:"Verify the implemented change.",description:"The owner requests a retest after remediation. The result is attached to the original finding.",field:"Verification",value:"Retest result + reviewer notes"},
      {name:"Report",title:"Deliver the right level of detail.",description:"Prepare a reviewed executive summary and technical report from the same assessment record.",field:"Deliverables",value:"Executive summary + technical detail"},
    ],
    detailTitle: "Evidence for every audience.",
    detailIntro: "Keep the source material connected as the level of detail changes.",
    details: [
      ["For leadership", "Show priority issues, risk trends and remediation progress in an executive summary."],
      ["For engineering", "Provide technical observations, reproduction context, ownership and verification results."],
      ["For reviewers", "Trace the finding, change record and retest evidence through the assessment."],
      ["For delivery", "Discuss HTML, PDF and JSON reporting, share links and branding requirements with the team."],
    ],
    faqs: [
      ["Can we request a sample report?", "Contact sales to request an executive or technical sample and discuss the level of detail your team needs."],
      ["What is the status of attack simulation?", "Nexra includes a technique catalog, campaign authorization and scheduling. Supported read-only checks can execute automatically; specialized validations require the appropriate worker."],
    ],
    related: ["readiness", "platform", "enterprise"], cta: "See the evidence in a sample report.",
  },
  enterprise: {
    name: "Enterprise & MSSP", category: "Solutions", heading: "Many teams.", emphasis: "Clear boundaries.",
    intro: "Organize security work across business units and clients with tenant boundaries, role-based access and a traceable audit history.",
    diagram: { inputs: ["Client A", "Client B", "Client C"], center: "Parent organization", layers: ["Roles & identity", "Policies & workflows", "Reporting & audit"], output: "Access scoped to each organization" },
    overview: "Scale the operation with accountability.",
    summary: "Give your analysts the access they need and keep each organization’s work in its own context.",
    capabilities: [
      ["Organize your clients", "Manage parent and client organizations with separate data and membership."],
      ["Control who can act", "Use granular roles, single sign-on and provisioning controls to manage access."],
      ["Trace the decisions", "Retain audit events and reporting context for key actions across your operation."],
    ],
    flowTitle: "From organization to accountable action.",
    flowIntro: "Explore a sample onboarding path for an enterprise team or managed security provider.",
    steps: [
      {name:"Organize",title:"Define the organization structure.",description:"Agree how business units or client organizations sit under the parent security team.",field:"Organization model",value:"Parent + client workspaces"},
      {name:"Authorize",title:"Set membership and access.",description:"Assign appropriate roles and review the identity setup for analysts, client users and administrators.",field:"Access model",value:"Roles + approved memberships"},
      {name:"Operate",title:"Apply policies in context.",description:"Review findings and workflows within the appropriate organization, with clear ownership and approval requirements.",field:"Operational scope",value:"Client-specific findings and policies"},
      {name:"Report",title:"Deliver the client’s evidence.",description:"Prepare reports and audit exports that reflect the organization’s work and agreed access boundaries.",field:"Client deliverable",value:"Branded report + audit history"},
    ],
    detailTitle: "Controls for a larger operation.",
    detailIntro: "Map the platform to your identity, governance and delivery requirements.",
    details: [
      ["Identity and provisioning", "Discuss OIDC single sign-on, SAML connection support and SCIM provisioning."],
      ["API and events", "Use platform API keys and outbound webhooks with delivery records and retries."],
      ["Audit and governance", "Review key-action audit events, exports, notification delivery and usage metering."],
      ["Deployment planning", "Discuss your environment, deployment requirements and client onboarding approach directly with the Nexra team."],
    ],
    faqs: [
      ["Can an MSSP manage multiple clients?", "The organization model supports a parent team with client organizations, scoped membership and reporting."],
      ["Can we discuss deployment requirements?", "Yes. Contact the team with your environment, identity setup and operational requirements so the scope can be agreed."],
    ],
    related: ["platform", "automation", "validation"], cta: "Design the right setup for your teams.",
  },
  readiness: {
    name: "Readiness", category: "Solutions", heading: "Build the evidence.", emphasis: "Be ready to review.",
    intro: "Connect requirements to findings, fixes and retests. Keep the supporting evidence ready for your next customer or assessor review.",
    diagram: { inputs: ["Requirements", "Findings", "Remediation records"], center: "Evidence workspace", layers: ["Control mapping", "Evidence collection", "Reviewer checks"], output: "Readiness report" },
    overview: "Make readiness part of everyday work.",
    summary: "Build the evidence chain as findings are addressed and changes are verified.",
    capabilities: [
      ["Map the requirement", "Connect findings to the relevant controls and identify the evidence each reviewer needs."],
      ["Retain the proof", "Keep remediation records and retest results with the work that produced them."],
      ["Prepare the review", "Bring control status, open gaps and supporting records into a readiness report."],
    ],
    flowTitle: "Trace a requirement to its evidence.",
    flowIntro: "Follow a sample control gap through remediation and reviewer approval.",
    steps: [
      {name:"Map",title:"Identify the control and gap.",description:"Agree the framework scope and relate the finding to the relevant requirement.",field:"Review scope",value:"Requirement + linked finding"},
      {name:"Attach",title:"Collect evidence as work progresses.",description:"Add the remediation record and retest result when the finding is addressed.",field:"Evidence chain",value:"Finding → fix → retest"},
      {name:"Report",title:"Show the current state.",description:"Prepare a report of control status, supporting evidence and gaps that still need attention.",field:"Readiness view",value:"Evidence attached + open gaps"},
      {name:"Review",title:"Have the evidence reviewed.",description:"Your reviewer checks completeness and relevance before sharing the report with an assessor or customer.",field:"Review outcome",value:"Reviewed evidence package"},
    ],
    detailTitle: "Start with the framework you answer to.",
    detailIntro: "Discuss the exact coverage and evidence expectations for your engagement. Nexra supports readiness work, with certification handled by the relevant assessor.",
    details: [
      ["PCI DSS", "Discuss control mapping, gap analysis and evidence requirements for your environment."],
      ["ISO 27001", "Connect findings and remediation records to your information security review."],
      ["SOC 2, HIPAA and NIST", "Control mapping support. Confirm the controls and reporting scope required for your engagement."],
      ["DPDP requirements", "Discuss your data-handling and evidence requirements with the team to confirm applicable workflow coverage."],
    ],
    faqs: [
      ["Does Nexra issue a certification?", "Nexra helps prepare and organize evidence. Certification and formal assessment decisions are handled by the relevant assessor."],
      ["Can we see a readiness report?", "Contact sales for a sample and tell the team which framework and review audience you are preparing for."],
    ],
    related: ["validation", "platform", "enterprise"], cta: "Bring your requirements. Trace the evidence.",
  },
  industries: {
    name: "Industries", category: "Solutions", heading: "Your business context.", emphasis: "Your security priorities.",
    intro: "Shape discovery, remediation and evidence around the systems your business depends on.",
    diagram: { inputs: ["Business services", "Critical assets", "Review requirements"], center: "Your sector", layers: ["Scope the exposure", "Agree priorities", "Verify outcomes"], output: "A workflow for your environment" },
    overview: "Start with what matters to the business.",
    summary: "A payment service, patient portal and software platform each need a clear view of their critical systems and accountable owners.",
    capabilities: [
      ["Relevant scope", "Choose the assets, applications and environments that support your essential services."],
      ["Business-led priorities", "Review exposure and impact with the teams who understand the systems."],
      ["Audience-ready evidence", "Prepare records that answer the questions customers, leaders and reviewers ask."],
    ],
    flowTitle: "From business service to security workflow.",
    flowIntro: "Use your operating context to shape a scoped assessment and remediation plan.",
    steps: [
      {name:"Scope",title:"Identify the essential service.",description:"Start with a service that matters to your business and map the systems it relies on.",field:"Example service",value:"Customer-facing application"},
      {name:"Assess",title:"Review exposure and context.",description:"Bring findings together with asset ownership and the business impact of a failure.",field:"Priority context",value:"Exposure + service criticality"},
      {name:"Act",title:"Agree the remediation plan.",description:"Assign the responsible team and agree the evidence needed to confirm the change.",field:"Remediation owner",value:"Responsible engineering team"},
      {name:"Evidence",title:"Prepare for the next review.",description:"Retain the verification results for customer, leadership or assessor questions.",field:"Review package",value:"Fix records + verification"},
    ],
    detailTitle: "Explore your sector.",
    detailIntro: "Choose an industry to see a representative security focus and a starting point for a conversation.",
    details: [], faqs: [
      ["Can the workflow be adapted to our sector?", "Discuss your essential services, environment and review requirements. The team will help agree a scope and the relevant platform workflow."],
      ["Our industry is not listed. Can we talk?", "Yes. Contact sales with your environment and the security outcomes you need."],
    ],
    related: ["platform", "readiness", "enterprise"], cta: "Build a workflow around your business.",
  },
  benefits: {
    name: "Benefits", category: "Solutions", heading: "Clarity for your team.", emphasis: "Evidence for your decisions.",
    intro: "Connect the work that turns security findings into assigned, reviewed and verified outcomes.",
    diagram: { inputs: ["Analysts", "Engineers", "Reviewers"], center: "Shared finding record", layers: ["Clear priorities", "Accountable actions", "Verified outcomes"], output: "A shared view of progress" },
    overview: "Know what needs to happen next.",
    summary: "Give each team the context to do its part and a shared record to track the outcome.",
    capabilities: [
      ["A focused queue", "Review related scanner observations as one finding with the evidence retained."],
      ["A clear handoff", "Send the owner a prioritized issue, supporting context and the next action."],
      ["A defensible outcome", "Keep the release and retest together so a reviewer can follow the closure decision."],
    ],
    flowTitle: "See the value at every handoff.",
    flowIntro: "See how shared context travels between security, engineering and review teams.",
    steps: [
      {name:"Focus",title:"Give security a focused queue.",description:"Bring related observations together so analysts can review priority and retain the original evidence.",field:"Security handoff",value:"Prioritized finding + source records"},
      {name:"Own",title:"Give engineering a clear action.",description:"Send the accountable team the finding, agreed action and evidence expected from the change.",field:"Engineering handoff",value:"Named owner + agreed next step"},
      {name:"Review",title:"Give reviewers the proof.",description:"Keep the release and retest together so a reviewer can inspect what changed and whether it worked.",field:"Review handoff",value:"Release record + verification"},
      {name:"Align",title:"Keep everyone on the same record.",description:"Retain decisions and evidence in a shared history that the next team can follow.",field:"Team outcome",value:"A traceable record of progress"},
    ],
    detailTitle: "Useful outcomes for every team.",
    detailIntro: "Use your own findings in a walkthrough to see how each handoff would work.",
    details: [
      ["Security analysts", "Deduplicated findings, source records and risk context support a focused review."],
      ["Engineering teams", "Assigned issues, clear ownership and attached evidence make the expected next step visible."],
      ["Leadership", "Risk trends and remediation progress provide a shared view of the work."],
      ["Audit and review teams", "Control mapping, remediation history and retest records support evidence review."],
    ],
    faqs: [
      ["How should we evaluate the benefits?", "Bring a representative finding and trace it through triage, assignment, remediation and verification. Review how each step fits your current process."],
      ["How do we get pricing?", "Contact sales for a tailored quote based on your environment, coverage and support requirements."],
    ],
    related: ["platform", "compare", "validation"], cta: "See what changes for your team.",
  },
  compare: {
    name: "Compare", category: "Solutions", heading: "Choose with context.", emphasis: "Decide with evidence.",
    intro: "Evaluate how an approach handles the full security lifecycle, from finding an exposure to proving its resolution.",
    diagram: { inputs: ["Your workflow", "Your tools", "Your requirements"], center: "Evaluation", layers: ["Trace the sources", "Check the handoff", "Verify the outcome"], output: "An informed decision" },
    overview: "Ask what happens after the finding.",
    summary: "Use a representative issue to examine the evidence, ownership and verification behind each approach.",
    capabilities: [
      ["Follow the source", "Check whether reviewers can trace a finding and recommendation to the original records."],
      ["Inspect the handoff", "See how the next action, accountable owner and expected evidence reach the right team."],
      ["Review closure", "Ask how a fix is verified and how the evidence is retained for later review."],
    ],
    flowTitle: "Run an evaluation around real work.",
    flowIntro: "Use the same sample finding and review criteria when assessing your options.",
    steps: [
      {name:"Bring",title:"Choose a representative finding.",description:"Select an issue with source records, an asset owner and a meaningful business context.",field:"Evaluation input",value:"Finding + original records"},
      {name:"Trace",title:"Inspect the reasoning.",description:"Check how the approach matches the asset, explains priority and shows the supporting evidence.",field:"Review question",value:"Can we trace the decision?"},
      {name:"Follow",title:"Watch the handoff.",description:"See how a remediation task reaches its owner and how approvals and updates are recorded.",field:"Review question",value:"Who owns the next action?"},
      {name:"Verify",title:"Check what proves closure.",description:"Look for a retest result and a durable link to the change that resolved the issue.",field:"Review question",value:"What evidence confirms the fix?"},
    ],
    detailTitle: "A practical buying guide.",
    detailIntro: "Offerings differ by provider and engagement. Use these questions to compare scope, delivery and evidence.",
    details: [], faqs: [
      ["Can we compare Nexra with our current process?", "Yes. Bring the tools and workflow you use today. The team can walk through the same finding and show where Nexra fits."],
      ["Can we discuss cost and support together?", "Contact sales to agree platform coverage, expert support and pricing for your environment."],
    ],
    related: ["benefits", "platform", "validation"], cta: "Bring your current workflow. Compare the details.",
  },
};

export const sectors = [
  { name:"BFSI", focus:"Customer access and critical services", body:"Start with public applications, APIs and the ownership of high-impact findings.", evidence:"Discuss PCI DSS, ISO 27001 and data-handling review requirements.", link:"readiness" },
  { name:"Fintech", focus:"Payment services and release confidence", body:"Review application, code and cloud findings in the context of the services you ship.", evidence:"Agree evidence requirements for payment and customer assurance reviews.", link:"platform" },
  { name:"Healthcare", focus:"Patient systems and sensitive data", body:"Map exposed systems, remediation constraints and the teams accountable for them.", evidence:"Discuss initial HIPAA mapping and your data-handling review needs.", link:"readiness" },
  { name:"SaaS", focus:"Product security and customer assurance", body:"Bring application, dependency and container findings into the remediation process.", evidence:"Prepare verification records for customer reviews and SOC 2 or ISO 27001 readiness.", link:"validation" },
  { name:"E-commerce", focus:"Storefront and payment availability", body:"Prioritize findings on customer-facing applications and the services behind checkout.", evidence:"Discuss PCI DSS scope and evidence requirements for your environment.", link:"platform" },
  { name:"IT services & MSSPs", focus:"Client boundaries and repeatable delivery", body:"Organize client findings, permissions and evidence within an agreed tenant structure.", evidence:"Prepare client-specific reporting and audit records.", link:"enterprise" },
] as const;


// Capability details are sourced from Nexra_Security_Product_Overview1.pdf.

import productCatalog from "./product-catalog.json";
for (const [slug, offering] of Object.entries(offerings)) {
  const sections=productCatalog.filter(m=>m.slug===slug);
  if (!sections.length) continue;
  offering.details=sections.map(m=>[m.title,m.intro||m.items[0]] as [string,string]);
  offering.detailIntro="Explore the capabilities described in the Nexra product overview. Discuss deployment scope and supported operations with the team.";
  offering.faqs=offering.faqs.map(([q,a])=>[q,a.replace(/Attack simulation is in early access[^.]*\./g,"Attack simulation includes a technique catalog, authorization and supported read-only checks.").replace(/control mapping support/gi,"control mapping support")]);
}
offerings.integrations.intro="Connect your security operation through 37 integration service choices, with tenant-specific credentials and connector-specific operations.";
offerings.integrations.summary="Support for health testing, inbound synchronization, normalization, tickets, webhooks and outbound actions varies by connector.";
offerings.integrations.detailIntro="Browse all 37 service choices. Review supported operations for each connection; an included connector does not imply every operation is available.";
offerings.integrations.faqs=[["Do all integrations support the same operations?","No. Health testing, inbound sync, normalization, ticket operations, webhooks and outbound actions vary by type."],["How are credentials handled?","Credentials are tenant-specific, encrypted at rest and write-only through the API. Many connectors also support scheduled synchronization, failure tracking and retries."]];
offerings.readiness.detailIntro="Control mapping for PCI DSS, ISO 27001, SOC 2, HIPAA, NIST CSF and CIS Controls, with evidence requests, review, exceptions and auditor workspaces.";
