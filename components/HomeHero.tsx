"use client";
import { useEffect, useRef } from "react";
import { mountCyberMotion } from "./cyberMotion";
import { page } from '../content/home';

function PlatformIllustration() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => root.current ? mountCyberMotion(root.current) : undefined, []);
  return <figure className="nx-cyber-sculpture" ref={root} data-cyber-motion>
    <div className="nx-cyber-orbit-field" aria-hidden="true"><svg viewBox="0 0 1000 800" focusable="false"><g className="nx-orbit-outer"><ellipse cx="500" cy="395" rx="445" ry="285"/><path d="M104 264A445 285 0 0 1 312 136"/><circle cx="104" cy="264" r="4"/></g><g className="nx-orbit-inner"><ellipse cx="500" cy="395" rx="390" ry="250"/><path d="M850 506A390 250 0 0 1 690 612"/></g></svg></div>
    <div className="nx-cyber-boot" aria-hidden="true">
      <div className="nx-boot-grid" />
      <div className="nx-boot-top"><span>NEXRA / EXPOSURE INTELLIGENCE</span><span>01 ? 03</span></div>
      <svg className="nx-boot-map" viewBox="0 0 600 440" focusable="false">
        <g className="nx-boot-traces" fill="none">
          <path pathLength="100" d="M0 110H110L180 180H250M600 110H490L420 180H350M0 330H110L180 260H250M600 330H490L420 260H350"/>
          <circle cx="300" cy="220" r="112" pathLength="100"/>
          <circle cx="300" cy="220" r="86" pathLength="100"/>
        </g>
        <g className="nx-boot-nodes"><circle cx="110" cy="110" r="4"/><circle cx="490" cy="110" r="4"/><circle cx="110" cy="330" r="4"/><circle cx="490" cy="330" r="4"/></g>
        <path className="nx-boot-reticle" fill="none" d="M220 170v-30h30m100 0h30v30m0 100v30h-30m-100 0h-30v-30"/>
      </svg>
      <div className="nx-boot-brand"><img src="/site/assets/nexra-mark.svg" alt="" width="74" height="74"/><span>NEXRA</span></div>
      <div className="nx-boot-scan" />
      <div className="nx-boot-bottom"><span>Discover.</span><span>Prioritize.</span><span>Verify.</span><i /></div>
    </div>
    <div className="nx-cyber-arrival" aria-hidden="true"><span/><span/></div>
    <div className="nx-cyber-reveal"><div className="nx-cyber-motion-stage" data-cyber-stage><div className="nx-cyber-float">
    <img className="nx-cyber-sculpture-image" src="/site/assets/nexra-cyber-hero-custom.webp" srcSet="/site/assets/nexra-cyber-hero-custom-mobile.webp 768w, /site/assets/nexra-cyber-hero-custom.webp 1448w" sizes="(max-width: 850px) 100vw, 55vw" width="1448" height="1086" loading="eager" alt="Nexra dragon shield connecting servers and digital infrastructure through a red security network." />
    <div className="nx-cyber-reflection" aria-hidden="true"><span /></div>
    <svg className="nx-cyber-signals" viewBox="0 0 1448 1086" aria-hidden="true" focusable="false">
      <g className="nx-signal-streams"><path pathLength="100" d="M310 582 469 641 593 693"/><path pathLength="100" d="M1116 575 1008 616 913 667"/><path pathLength="100" d="M178 757 338 835 477 880"/><path pathLength="100" d="M1139 615 1256 698 1100 784"/><path pathLength="100" d="M1061 897 897 940 759 864"/></g>
      <circle className="nx-signal-ring" cx="322" cy="617" r="13"/><circle className="nx-signal-ring nx-signal-ring-second" cx="1171" cy="592" r="13"/>
    </svg></div></div></div>
    <figcaption><span className="nx-cyber-process"><span><b>01</b> Discover</span><i aria-hidden="true">/</i><span><b>02</b> Prioritize</span><i aria-hidden="true">/</i><span><b>03</b> Verify</span></span><a href={page('platform')}>Explore the Nexra platform <span aria-hidden="true">&#8599;</span></a></figcaption>
  </figure>;
}

export function HomeHero() {
  return <section className="nexra-hero nx-refined-hero"><div className="wrap nexra-hero-grid"><div className="nexra-hero-copy"><p className="nexra-intro-label">Continuous Threat Exposure Management</p><h1><span className="nx-title-line">Your exposures.</span><span className="nx-title-line">One connected platform.</span></h1><p className="nexra-hero-description">Nexra brings asset discovery, risk prioritisation, remediation and validation into one platform—connecting your tools, AI and security team.</p><div className="nexra-hero-actions"><a className="nexra-button" href={page('demo')}>Book a demo</a><a className="nexra-button nexra-button-secondary" href="#capabilities">Explore all capabilities</a></div><p className="nexra-hero-note">For enterprise security teams and managed service providers.</p></div><PlatformIllustration/></div><div className="wrap catalog-proof"><p><strong>12</strong> executable scanner adapters</p><p><strong>20+</strong> import tools and formats</p><p><strong>38</strong> coded integration types</p></div></section>;
}
