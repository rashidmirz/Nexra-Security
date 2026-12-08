"use client";
import { useEffect, useRef } from "react";
import { mountCyberMotion } from "./cyberMotion";
import { page } from "../content/home";

function DragonArtwork() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => root.current ? mountCyberMotion(root.current) : undefined, []);
  return <figure className="nx-dragon-art" ref={root} data-cyber-motion>
    <div className="nx-dragon-stage" data-cyber-stage><img className="nx-dragon-plate" src="/site/assets/nexra-dragon-editorial.webp" width="1672" height="941" loading="eager" alt="A sculptural red dragon formed from one continuous folded ribbon, rising above a landscape of connected ivory paths."/></div>
  </figure>;
}
export function HomeHero() {
  return <section className="nexra-hero nx-dragon-hero">
    <DragonArtwork/>
    <div className="wrap nx-dragon-overline"><span>CONTINUOUS THREAT EXPOSURE MANAGEMENT</span><span>NEXRA SECURITY</span></div>
    <div className="wrap nx-dragon-content">
      <p className="nx-dragon-eyebrow">Your exposures.</p>
      <h1>One connected<br/>platform.</h1>
      <p className="nx-dragon-description">Connect your tools, AI and security team. <br/>Bring clarity to exposure. Keep remediation moving.</p>
      <div className="nx-dragon-actions"><a className="nexra-button" href={page("demo")}>Book a demo <span aria-hidden="true">&#8599;</span></a><a href="#capabilities">Explore the platform <span aria-hidden="true">&#8594;</span></a></div>
      <p className="nx-dragon-audience">For enterprise security teams &amp; MSSPs.</p>
    </div>
    <div className="nx-dragon-bottom"><div className="wrap"><span>FROM EXPOSURE TO ACTION.</span><div><span><b>01</b> Discover</span><i/><span><b>02</b> Prioritize</span><i/><span><b>03</b> Verify</span></div></div></div>
  </section>;
}

