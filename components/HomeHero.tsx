import { page } from '../content/home';

function PlatformIllustration() {
  return <figure className="nx-cyber-sculpture">
    <img className="nx-cyber-sculpture-image" src="/site/assets/nexra-cyber-hero-custom.webp" srcSet="/site/assets/nexra-cyber-hero-custom-mobile.webp 768w, /site/assets/nexra-cyber-hero-custom.webp 1448w" sizes="(max-width: 850px) 100vw, 55vw" width="1448" height="1086" loading="eager" alt="Nexra dragon shield connecting servers and digital infrastructure through a red security network." />
    <figcaption><span className="nx-cyber-process"><span><b>01</b> Discover</span><i aria-hidden="true">/</i><span><b>02</b> Prioritize</span><i aria-hidden="true">/</i><span><b>03</b> Verify</span></span><a href={page('platform')}>Explore the Nexra platform <span aria-hidden="true">&#8599;</span></a></figcaption>
  </figure>;
}

export function HomeHero() {
  return <section className="nexra-hero nx-refined-hero"><div className="wrap nexra-hero-grid"><div className="nexra-hero-copy"><p className="nexra-intro-label">Continuous Threat Exposure Management</p><h1>Your exposures.<br/>One connected platform.</h1><p className="nexra-hero-description">Nexra brings asset discovery, risk prioritisation, remediation and validation into one platform—connecting your tools, AI and security team.</p><div className="nexra-hero-actions"><a className="nexra-button" href={page('demo')}>Book a demo</a><a className="nexra-button nexra-button-secondary" href="#capabilities">Explore all capabilities</a></div><p className="nexra-hero-note">For enterprise security teams and managed service providers.</p></div><PlatformIllustration/></div><div className="wrap catalog-proof"><p><strong>12</strong> executable scanner adapters</p><p><strong>20+</strong> import tools and formats</p><p><strong>38</strong> coded integration types</p></div></section>;
}
