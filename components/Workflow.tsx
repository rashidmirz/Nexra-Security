import { MotionExplainer } from "./MotionExplainer";
import { homeStory } from "../content/stories";
import { journey } from "../content/journey";

const nodes = [
  { x: 220, y: 48, icon: "M-9 0a9 9 0 1 1 18 0a9 9 0 1 1-18 0m16 7 7 7" },
  { x: 365, y: 159, icon: "M-12 9V3m9 6V-4m9 13V-11" },
  { x: 220, y: 273, icon: "m-12-5 6 6-6 6m13 1h10" },
  { x: 75, y: 159, icon: "m-11 0 7 7L10-8" },
];

export function JourneyMap() {
  return <svg className="journey-map" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 325" role="img" aria-label="Find, prioritize, fix and prove form a continuous exposure review cycle.">
    <defs><marker id="flow-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#EC0000"/></marker></defs>
    <g fill="none" stroke="#EC0000" strokeWidth="1.6" markerEnd="url(#flow-arrow)">
      <path d="M252 49 Q337 53 360 124"/><path d="M358 200 Q326 267 253 273"/>
      <path d="M187 273 Q111 267 82 201"/><path d="M80 125 Q102 55 186 49"/>
    </g>
    <circle cx="220" cy="158" r="65" fill="none" stroke="#bfbfbf" strokeDasharray="2 5"/>
    <circle cx="220" cy="158" r="50" fill="#040404"/>
    <image href="/site/assets/nexra-mark.svg" x="194" y="128" width="52" height="61"/>
    {nodes.map(({x,y,icon},i)=><g key={journey[i].stage} className={'station station-'+i} transform={`translate(${x} ${y})`}>
      <circle className="station-base" r="24" fill="#040404"/>
      <path d={icon} stroke="#F4F4F4" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <text y="43" textAnchor="middle" fill="#040404" fontSize="15" fontWeight="600" fontFamily="Arial,sans-serif">{journey[i].stage}</text>
    </g>)}
  </svg>;
}

export function Workflow() {
  return <section id="workflow" className="motion-home"><div className="wrap block">
    <div className="motion-heading"><div><h2>Follow the work from exposure to evidence.</h2></div><p>Explore how visibility, intelligence, coordination and evidence work together across your security operation.</p></div>
    <MotionExplainer id="platform-story" title="Inside the Nexra operation" topic="home" video="/site/assets/home-overview.mp4" steps={homeStory}/>
  </div></section>;
}
