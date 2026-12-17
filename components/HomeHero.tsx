import { page } from "../content/home";

// Coordinates follow the creases of the editorial artwork in its native aspect ratio.
function DragonLight() {
  return (
    <svg className="nx-fold-light" viewBox="0 0 836 470.5" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="nx-eye-light">
          <stop stopColor="white"/>
          <stop offset=".22" stopColor="#fff0d6" stopOpacity=".9"/>
          <stop offset="1" stopColor="#ec0000" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <g className="nx-fold-trail">
        <path pathLength="100" d="M-8 445 C125 392 258 370 402 345 C534 315 780 222 800 206 Q807 202 803 194"/>
        <path pathLength="100" d="M796 181 C770 37 658 47 514 69 L463 83"/>
        <path pathLength="100" d="M403 344 C384 257 505 212 536 173 Q574 114 512 109 L462 125"/>
        <path pathLength="100" d="M599 6 C560 49 532 29 500 55 L425 86 L419 100 L386 119"/>
      </g>
      <g className="nx-fold-eye">
        <ellipse cx="442" cy="94" rx="21" ry="13" fill="url(#nx-eye-light)"/>
        <path d="M418 101 L441 93 L465 86 L443 95Z" fill="white"/>
      </g>
    </svg>
  );
}

function DragonArtwork() {
  return <figure className="nx-dragon-art">
    <div className="nx-dragon-stage"><div className="nx-dragon-depth"><div className="nx-dragon-canvas">
      <div className="nx-dragon-shot">
        <img className="nx-dragon-plate" src="/site/assets/nexra-dragon-editorial.webp" width="1672" height="941" srcSet="/site/assets/nexra-dragon-640.webp 640w, /site/assets/nexra-dragon-1024.webp 1024w, /site/assets/nexra-dragon-editorial.webp 1672w" sizes="(max-width: 750px) 150vw, 100vw" loading="eager" fetchPriority="high" decoding="async" alt="A sculptural red dragon formed from one continuous folded ribbon, rising above a landscape of connected ivory paths."/>
        <DragonLight/>
      </div>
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
    <div className="wrap nx-dragon-overline"><span>CONTINUOUS THREAT EXPOSURE MANAGEMENT</span><label className="nx-motion"><input type="checkbox" aria-label="Pause dragon animation"/><span aria-hidden="true"/></label></div>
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

