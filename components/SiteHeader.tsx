"use client";

import { useEffect, useRef } from "react";
import { mountNavigation } from "./navigation";
import { sales } from "../content/home";

const groups = [
  { label: "Products", title: "From exposure to evidence.", description: "Explore the tools that connect discovery, decisions and verified fixes.", feature: ["Explore the platform", "platform"], links: [
    ["Platform", "platform", "Canonical exposures and verified fixes"],
    ["Asset Inventory & CAASM", "assets", "Discovery, ownership and asset relationships"],
    ["Scanning & Ingestion", "scanning", "13 registered adapters and 26 import formats"],
    ["Risk Prioritization", "risk", "Vulnerability intelligence and business context"],
    ["SOC & AI Security", "soc", "Events, investigations and AI governance"],
    ["APIs & Extensibility", "developers", "REST, GraphQL and custom connectors"],
    ["AI Worker", "ai", "Source-backed recommendations"],
    ["Automation", "automation", "Policies, owners and next actions"],
    ["Integrations", "integrations", "37 integration service choices"],
    ["Validation", "validation", "Assessments, retests and reporting"],
  ] },
  { label: "Solutions", title: "Security for your operation.", description: "Find the right workflow for your teams, industry and review requirements.", feature: ["Explore the benefits", "benefits"], links: [
    ["Enterprise", "enterprise", "Teams, access controls and evidence"],
    ["MSSPs", "mssp", "Client workflows and service delivery"],
    ["Readiness", "readiness", "Requirements and evidence"],
    ["PTaaS & Engagements", "ptaas", "Scoped testing, collaboration and retests"],
    ["Industries", "industries", "Security in your business context"],
    ["Benefits", "benefits", "Outcomes for every team"],
    ["Compare", "compare", "A practical evaluation guide"],
  ] },
  { label: "Company", title: "Meet Nexra Security.", description: "Get to know the team, explore partnerships and talk through your requirements.", feature: ["About Nexra", "about"], links: [
    ["About Nexra", "about", "Meet Nexra Security"],
    ["Partners", "partners", "Work with our team"],
    ["Trust center", "trust", "Security, privacy and disclosure"],
    ["Careers", "about#careers", "Explore opportunities"],
    ["FAQs", "about#faqs", "Your questions answered"],
    ["Legal", "legal", "Privacy and engagement terms"],
  ] },
];

function destination(path: string) {
  const [slug, anchor] = path.split("#");
  return "/site/" + slug + "/" + (anchor ? "#" + anchor : "");
}

function Menus({current}: {current: string}) {
  return <>{groups.map(group=><details className="nx-group" name="nx-navigation" key={group.label} data-current={group.links.some(([,path])=>path.split("#")[0]===current)}>
    <summary>{group.label}</summary>
    <div className="nx-panel">
      <div className="nx-menu-intro"><span>{group.label}</span><h2>{group.title}</h2><p>{group.description}</p><a href={destination(group.feature[1])}>{group.feature[0]}</a></div>
      <div className="nx-menu-links">{group.links.map(([title,path,description])=><a href={destination(path)} key={path} aria-current={current===path?"page":undefined}>
        <span>{title}</span><small>{description}</small>
      </a>)}</div>
    </div>
  </details>)}</>;
}

export function SiteHeader({current="index"}: {current?: string}) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (root.current) return mountNavigation(root.current);
  }, []);
  return <header ref={root} className="nx-header"><div className="nx-bar">
    <a className="nx-brand" href="/" aria-label="Nexra Security home"><img className="nx-wordmark" src="/site/assets/nexra-logo.svg" alt="Nexra Security" width="170" height="64"/></a>
    <nav className="nx-desktop" aria-label="Primary navigation"><Menus current={current}/><a className="nx-nav-link" href={destination("pricing")}>Pricing</a><a className="nx-nav-link" href={destination("resources")}>Resources</a></nav>
    <div className="nx-actions"><a href={sales}>Contact sales</a><a className="nx-demo" href={destination("demo")}>Book a demo</a></div>
    <details className="nx-mobile"><summary aria-label="Open navigation"><span className="nx-menu-icon" aria-hidden="true"/></summary><nav aria-label="Mobile navigation"><Menus current={current}/><a className="nx-mobile-sales" href={destination("pricing")}>Pricing</a><a className="nx-mobile-sales" href={destination("resources")}>Resources</a><a className="nx-mobile-sales" href={sales}>Contact sales</a></nav></details>
  </div></header>;
}
