import type { FlowStep } from "./offerings";

export const homeStory: FlowStep[] = [
  {name:"Visibility",title:"Understand what is exposed.",description:"Connect assets and observations to the services they support. Start with the context your team needs to investigate.",field:"Foundation",value:"Assets + observations + ownership"},
  {name:"Intelligence",title:"Make the next decision clearer.",description:"Bring risk context and source-linked recommendations to the people responsible for reviewing priorities.",field:"Decision support",value:"Priority + evidence + human review"},
  {name:"Coordination",title:"Move work to the right team.",description:"Connect policy, approval and ownership so each finding has a clear next action.",field:"Coordinated action",value:"Rules + accountable owners"},
  {name:"Evidence",title:"Keep the outcome traceable.",description:"Retain the change, verification and review history together. See how the work was completed and what proves it.",field:"Shared outcome",value:"A reviewable evidence trail"},
];

export const evidenceStory: FlowStep[] = [
  {name:"Approve",title:"Start with an approved change.",description:"The authorized owner reviews the proposed update and records the decision against WEB-014.",field:"Decision record",value:"Approved update + accountable owner"},
  {name:"Release",title:"Connect the release to the finding.",description:"Attach the release reference and deployment record so the reviewer can see exactly what changed.",field:"Change record",value:"Release linked to WEB-014"},
  {name:"Retest",title:"Capture the verification result.",description:"Retest the affected gateway and retain the result. A failed verification leaves the finding open for follow-up.",field:"Verification record",value:"Retest result + supporting evidence"},
  {name:"Review",title:"Make closure a reviewed decision.",description:"A reviewer checks the approval, release and retest together before recording the outcome.",field:"Closure package",value:"A complete, traceable review trail"},
];
