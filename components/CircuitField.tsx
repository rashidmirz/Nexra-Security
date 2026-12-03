import type { CSSProperties } from "react";

const routes = [
  "M0 70H120L210 160H425L480 215H660",
  "M0 175H90L142 227H300L388 315H588",
  "M0 398H192L282 308H350",
  "M1440 35H1248L1133 150H992L936 206H824",
  "M1440 263H1352L1296 319H1130L1042 407H883",
  "M1440 502H1328L1249 423H1163",
  "M0 545H215L261 499H432L485 446H583",
  "M760 0V48L818 106H913"
];
export function CircuitField(){
  return <svg className="circuit-field" viewBox="0 0 1440 580" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    {routes.map((d,i)=><g key={d} style={{"--delay":(-i*1.7)+"s"} as CSSProperties}><path d={d} className="trace"/><path d={d} pathLength="100" className="trace-pulse"/></g>)}
  </svg>
}
