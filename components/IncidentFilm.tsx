"use client";
import { useEffect, useRef } from "react";
import { chapters, mountFilm } from "./filmPlayback";

export function IncidentFilm() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => { if (root.current) return mountFilm(root.current); }, []);
  return <figure id="incident-film" className="incident-film" ref={root}>
    <figcaption><strong>The evidence story</strong><span>Illustrative · 24 sec</span></figcaption>
    <video controls muted playsInline preload="metadata" width="1280" height="800"
      poster="/site/assets/evidence-poster.png" aria-label="Illustrative evidence walkthrough, from approved change to reviewer decision" aria-describedby="film-description">
      <source src="/site/assets/evidence-overview.mp4" type="video/mp4"/>
      <a href="/site/assets/evidence-overview.mp4">Open the evidence film</a>
    </video>
    <div className="film-chapters" role="group" aria-label="Jump to a chapter">
      {chapters.map((name,i)=><button type="button" key={name} data-time={i*6} aria-pressed={i===0}>
        <span>00:{String(i*6).padStart(2,"0")}</span>{name}</button>)}
    </div>
    <p id="film-description" className="sr-only">An authorized owner approves a change. The release record links to WEB-014. A retest records the outcome, and the reviewer checks the evidence before closing the finding.</p>
  </figure>;
}
