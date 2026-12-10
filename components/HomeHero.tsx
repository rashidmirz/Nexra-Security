import { page } from "../content/home";

function DragonArtwork() {
  return <figure className="nx-dragon-art">
    <div className="nx-dragon-stage"><div className="nx-dragon-depth"><div className="nx-dragon-canvas">
      <img className="nx-dragon-plate" src="/site/assets/nexra-dragon-editorial.webp" width="1672" height="941" loading="eager" alt="A sculptural red dragon formed from one continuous folded ribbon, rising above a landscape of connected ivory paths."/>
    </div></div></div>
  </figure>;
}
export function HomeHero() {
  return <section className="nexra-hero nx-dragon-hero">
    <DragonArtwork/>
    <div className="wrap nx-dragon-overline"><span>CONTINUOUS THREAT EXPOSURE MANAGEMENT</span><span>NEXRA SECURITY</span></div>
    <div className="wrap nx-dragon-content">
      <p className="nx-dragon-eyebrow">AI-powered cybersecurity.</p>
      <h1>One platform.<br/>Find. Fix. Verify.</h1>
      <p className="nx-dragon-description">Unify security findings. Prioritise the risks that matter. Track every fix to verification, with AI that acts under your control.</p>
      <div className="nx-dragon-actions"><a className="nexra-button" href={page("demo")}>Book a demo <span aria-hidden="true">&#8599;</span></a><a href="#capabilities">Explore the platform <span aria-hidden="true">&#8594;</span></a></div>
      <p className="nx-dragon-audience">For enterprise security teams &amp; MSSPs.</p>
    </div>
    <div className="nx-dragon-bottom nx-cyber-stages"><div className="wrap"><span>NEXRA SECURITY / ONE CONNECTED PLATFORM</span><div><span>Uncover hidden exposures</span><span>Prioritise exploitable threats</span><span>Orchestrate cyber defence</span><span>Verify every fix</span></div></div></div>
  </section>;
}

