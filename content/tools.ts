export const toolsOverview=[
 {slug:"ai",name:"AI Worker",hint:"Evidence review",title:"Trace the recommendation.",summary:"See which source records support a proposed fix before your team approves it.",stages:["Source records","Asset match","Review required"]},
 {slug:"automation",name:"Automation",hint:"Finding routing",title:"Route the next action.",summary:"Follow an incoming finding through a policy check to the team responsible for the fix.",stages:["Finding received","Rule matched","Owner assigned"]},
 {slug:"integrations",name:"Integrations",hint:"Connector directory",title:"Check your stack.",summary:"See the integration types for source control, cloud infrastructure and ticketing.",stages:["GitHub","AWS","Jira"]}
] as const;
export const walkthroughs = {
 ai:{heading:"Review the evidence before you act.",intro:"Follow a sample gateway finding as the worker brings two reports together, explains the risk and hands the decision to your reviewer.",panel:"Evidence review",section:"What the reviewer receives",steps:[
 ["Collect","Read source records","Scanner report and asset inventory attached."],
 ["Match","Resolve the asset","Both records identify the customer gateway."],
 ["Explain","Draft a recommendation","Prioritize the gateway update because it serves public traffic."],
 ["Review","Awaiting human approval","The platform owner reviews the proposed change."]],
 cards:[["Source trail","Open the records behind the finding and check when each was collected."],["Review notes","See how the asset’s exposure and role informed the recommendation."],["Human approval","The proposed change stays in review until an authorized person decides."]]},
 automation:{heading:"Give every finding a next step.",intro:"Play a sample routing rule. See why an exposed gateway goes to platform engineering and what evidence the team needs to close the ticket.",panel:"Policy execution",section:"Inside the routing rule",steps:[
 ["Trigger","Finding received","A new gateway finding enters the sample queue."],
 ["Evaluate","Policy matched","Public exposure and critical priority match the escalation rule."],
 ["Route","Owner assigned","The ticket goes to platform engineering with both source records."],
 ["Verify","Retest requested","After the change, a reviewer checks the gateway and attaches evidence."]],
 cards:[["Trigger","Choose the event that starts the workflow, such as a new finding or a deployed fix."],["Condition","Check the asset owner, business impact and exposure before choosing a route."],["Action","Assign an owner, request review or collect retest evidence against the same finding."]]}
} as const;
