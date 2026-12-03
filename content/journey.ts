export const journey = [
  { stage: "Find", title: "Spot the exposed gateway.", detail: "Two scanner reports point to the same public gateway. Nexra groups them into one finding and keeps both source records.", field: "Source records", value: "2 reports · 1 asset" },
  { stage: "Prioritize", title: "Put the gateway first.", detail: "The gateway serves customers and is reachable from the internet. The reviewer puts it ahead of an internal test system with the same severity.", field: "Reviewed priority", value: "Critical · 96 / 100" },
  { stage: "Fix", title: "Hand the fix to its owner.", detail: "The platform team approves the proposed change, updates the gateway and records the release that contains the fix.", field: "Assigned owner", value: "Platform engineering" },
  { stage: "Prove", title: "Close it with a retest.", detail: "A reviewer checks the updated gateway and attaches the result to the original finding. The release and the retest stay together.", field: "Closure evidence", value: "Release record + retest" }
] as const;
