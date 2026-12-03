import sources from '../content/tool-logo-sources.json';
export function ToolLogo({name}:{name:string}) {
 const source=(sources as Record<string,string>)[name];
 return <span className="tool-brand-mark" aria-hidden="true">{source?<img src={"/site/assets/tool-logos/"+source+(source.endsWith('.svg')?'':'.png')} alt="" width="36" height="36" loading="lazy"/>:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{name==='Email'?<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>:<><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4"/></>}</svg>}</span>;
}
