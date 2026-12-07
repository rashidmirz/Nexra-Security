"use client";
import { useEffect, useRef } from "react";
import { mountCyberMotion } from "./cyberMotion";
import { page } from '../content/home';

function PlatformIllustration() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => root.current ? mountCyberMotion(root.current) : undefined, []);
  return <figure className="nx-cyber-sculpture" ref={root} data-cyber-motion>
    <div className="nx-cyber-motion-stage" data-cyber-stage><div className="nx-cyber-float">
    <img className="nx-cyber-sculpture-image" src="/site/assets/nexra-cyber-hero-custom.webp" srcSet="/site/assets/nexra-cyber-hero-custom-mobile.webp 768w, /site/assets/nexra-cyber-hero-custom.webp 1448w" sizes="(max-width: 850px) 100vw, 55vw" width="1448" height="1086" loading="eager" alt="Nexra dragon shield connecting servers and digital infrastructure through a red security network." />
    <svg className="nx-cyber-signals" viewBox="0 0 1448 1086" aria-hidden="true" focusable="false">
      <g className="nx-signal-streams"><path pathLength="100" d="M178 757 338 835 477 880"/><path pathLength="100" d="M1139 615 1256 698 1100 784"/><path pathLength="100" d="M1061 897 897 940 759 864"/></g>
      <circle className="nx-signal-ring" cx="322" cy="617" r="13"/><circle className="nx-signal-ring nx-signal-ring-second" cx="1171" cy="592" r="13"/>
    </svg></div></div>
    <div className="nx-cyber-motion-toolbar"><span>YOUR SECURITY. CONNECTED.</span><button type="button" data-cyber-pause hidden aria-label="Pause artwork animation" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg><span data-motion-label>Pause motion</span></button></div>
    <figcaption><span className="nx-cyber-process"><span><b>01</b> Discover</span><i aria-hidden="true">/</i><span><b>02</b> Prioritize</span><i aria-hidden="true">/</i><span><b>03</b> Verify</span></span><a href={page('platform')}>Explore the Nexra platform <span aria-hidden="true">&#8599;</span></a></figcaption>
  </figure>;
}

export function HomeHero() {
  return <section className="nexra-hero nx-refined-hero"><div className="wrap nexra-hero-grid"><div className="nexra-hero-copy"><p className="nexra-intro-label">Continuous Threat Exposure Management</p><h1>Your exposures.<br/>One connected platform.</h1><p className="nexra-hero-description">Nexra brings asset discovery, risk prioritisation, remediation and validation into one platform—connecting your tools, AI and security team.</p><div className="nexra-hero-actions"><a className="nexra-button" href={page('demo')}>Book a demo</a><a className="nexra-button nexra-button-secondary" href="#capabilities">Explore all capabilities</a></div><p className="nexra-hero-note">For enterprise security teams and managed service providers.</p></div><PlatformIllustration/></div><div className="wrap catalog-proof"><p><strong>12</strong> executable scanner adapters</p><p><strong>20+</strong> import tools and formats</p><p><strong>38</strong> coded integration types</p></div></section>;
}
