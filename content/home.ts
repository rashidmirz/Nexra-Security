export const navigation = [["Platform","platform"],["AI Worker","ai"],["Automation","automation"],["Integrations","integrations"],["Readiness","readiness"],["Industries","industries"],["Contact sales","pricing"],["Company","about"]] as const;
export const page = (slug:string) => slug === "pricing" ? sales : "/site/"+slug+".html";
export const sales="https://wa.me/916355955827";
export const email="nexrasecurity@gmail.com";
export const findings = [
 {asset:"Public-facing gateway",tag:"Critical",score:96},
 {asset:"Legacy web component",tag:"KEV",score:91},
 {asset:"Storage permissions",tag:"High",score:82}
] as const;
export const integrations=["GitHub","Jira","ServiceNow","CrowdStrike","Slack"].map(name=>({name,status:"Included type"}));
export const steps=[
 ["Find","See what is exposed","Bring scanner findings and asset context together. Trace each finding back to its source."],
 ["Prioritize","Decide what moves first","Review exposure, asset importance and known exploitation alongside severity."],
 ["Fix","Give each fix an owner","Send the team a clear description, an agreed due date and the evidence behind the request."],
 ["Prove","Check the change","Attach a retest result so the next reviewer can see exactly why the issue was closed."]
] as const;
export const faq=[
 ["What is Nexra Security?","Nexra Security Pvt Ltd is an India-based cybersecurity company serving enterprise security teams and managed security service providers worldwide. Its platform connects asset discovery, vulnerability prioritization, remediation and validation evidence."],
 ["What does the Nexra CTEM platform do?","Continuous threat exposure management (CTEM) helps teams identify, prioritize and address security exposures over time. Nexra connects asset inventory and scanner findings with business risk, accountable owners and retest evidence in one workflow."],
 ["Who approves the AI worker’s proposed actions?","Your team does. AI answers are grounded in trusted sources and reviewed by humans."],
 ["Which integrations can I use today?","Nexra includes 38 coded integration types. Each supports a different combination of synchronization, normalization, ticketing, webhooks and outbound actions."],
 ["Can Nexra certify our compliance?","Nexra maps controls for PCI DSS, ISO 27001, SOC 2, HIPAA and NIST and supports evidence review. Certification decisions remain with the assessor."],
 ["Is attack simulation available?","Nexra includes an attack-simulation technique catalog, campaign definitions and authorization controls. Automatic execution supports specific read-only validations; specialized techniques may require a specialized worker."]
] as const;
export const comparison=[
 ["Nexra","A prioritized queue with ownership and retest evidence."],
 ["Consultants","Ask how findings are tracked after the assessment ends."],
 ["Global platforms","Compare deployment options, support coverage and commercial terms."],
 ["Generic AI chatbots","Check source traceability, approvals and evidence retention."]
] as const;
