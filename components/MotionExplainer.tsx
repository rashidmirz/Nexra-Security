"use client";



import { StoryArtwork, type StoryTopic } from "./StoryArtwork";
import type { FlowStep } from "../content/offerings";

type MotionProps = {
  id: string;
  title: string;
  topic: StoryTopic;
  video?: string;
  steps: readonly FlowStep[];
};

function Core({small = false}: {small?: boolean}) {
  return <div className={"motion-core" + (small ? " motion-core-small" : "")}>
    <div className="motion-orbit"/><div className="motion-orbit motion-orbit-inner"/>
    <div className="motion-emblem"><img src="/site/assets/nexra-mark.svg" alt="" width="96" height="112"/></div>
  </div>;
}

export function DragonStage({inputs, title, output}: {inputs: readonly string[]; title: string; output: string}) {
  return <figure className="dragon-stage" aria-label={title + ". " + inputs.join(", ") + ". " + output}>
    <div className="dragon-field" aria-hidden="true"><div className="dragon-ellipse"/><div className="dragon-ellipse dragon-ellipse-two"/></div>
    <div className="dragon-inputs">{inputs.map(input=><span key={input}>{input}</span>)}</div>
    <div className="dragon-streams" aria-hidden="true"><i/><i/><i/></div>
    <Core/>
    <figcaption><strong>{title}</strong><span>{output}</span></figcaption>
    <label className="dragon-pause"><input type="checkbox"/> Pause motion</label>
  </figure>;
}

export function OfferingStage({topic, title, output}: {topic:StoryTopic; title:string; output:string}) {
  return <figure className="offering-stage" aria-label={title + ". " + output}>
    <div className="offering-stage-top"><span>{title}</span><span className="offering-stage-live">In focus</span></div>
    <StoryArtwork topic={topic} phase={0} hero/>
    <figcaption>{output}</figcaption>

  </figure>;
}

export function MotionExplainer({id, title, topic, steps}: MotionProps) {
  return <div id={id} className="static-product-story">
    <div className="static-story-heading"><span>PRODUCT WORKFLOW</span><p>{title} / Illustrated overview</p></div>
    <div className="static-story-grid">{steps.map((step,i)=><article key={step.name}>
      <div className="static-story-image"><StoryArtwork topic={topic} phase={i}/></div>
      <div className="static-story-copy"><span className="static-step-number">{String(i+1).padStart(2,"0")} / {step.name}</span><h3>{step.title}</h3><p>{step.description}</p><dl><dt>{step.field}</dt><dd>{step.value}</dd></dl></div>
    </article>)}</div>
    <p className="static-story-note">Illustrative product diagrams. Example records explain the workflow.</p>
  </div>;
}
