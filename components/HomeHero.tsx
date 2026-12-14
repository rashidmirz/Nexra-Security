import { page } from "../content/home";

function DragonArtwork() {
  return <figure className="nx-dragon-art">
    <div className="nx-dragon-stage"><div className="nx-dragon-depth"><div className="nx-dragon-canvas">
      <img className="nx-dragon-plate" src="/site/assets/nexra-dragon-editorial.webp" width="1672" height="941" srcSet="/site/assets/nexra-dragon-640.webp 640w, /site/assets/nexra-dragon-1024.webp 1024w, /site/assets/nexra-dragon-editorial.webp 1672w" sizes="(max-width: 750px) 150vw, 100vw" loading="eager" fetchPriority="high" decoding="async" alt="A sculptural red dragon formed from one continuous folded ribbon, rising above a landscape of connected ivory paths."/>
    </div></div></div>
  </figure>;
}
function RevealLine({text}: {text: string}) {
  return (
    <span className="nx-reveal-line">
      <span className="nx-reveal-text">{text}</span>
      <span className="nx-slices" aria-hidden="true" data-copy={text} />
    </span>
  );
}

export function HomeHero() {
  return <section className="nexra-hero nx-dragon-hero">
    <DragonArtwork/>
    <div className="wrap nx-dragon-overline"><span>CONTINUOUS THREAT EXPOSURE MANAGEMENT</span><span>NEXRA SECURITY</span></div>
    <div className="wrap nx-dragon-content">
      <p className="nx-dragon-eyebrow">One platform.</p>
      <h1>
        <RevealLine text="Expose cyber risk."/><br/>
        <RevealLine text="Verify every fix."/>
      </h1>
      <p className="nx-dragon-description">Unify security findings, prioritize exploitable threats, and automate remediation—from discovery to verified closure.</p>
      <div className="nx-dragon-actions"><a className="nexra-button" href={page("demo")}>Book a demo <span aria-hidden="true">&#8599;</span></a><a href="#capabilities">Explore the platform <span aria-hidden="true">&#8594;</span></a></div>
      <p className="nx-dragon-audience">For enterprise security teams &amp; MSSPs.</p>
    </div>
    <div className="nx-dragon-bottom"><div className="wrap"><span>FROM EXPOSURE TO ACTION.</span><div><span><b>01</b> Discover</span><i/><span><b>02</b> Prioritize</span><i/><span><b>03</b> Verify</span></div></div></div>
  </section>;
}

