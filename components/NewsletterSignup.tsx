import { page } from "../content/home";

export function NewsletterSignup() {
  return <form action="/api/newsletter/" method="post" className="nx-newsletter" aria-label="Subscribe to Nexra updates">
    <label className="nx-newsletter-title" htmlFor="nexra-subscribe-email">Stay up to date.</label>
    <p className="nx-newsletter-intro">Nexra product news and cybersecurity updates.</p>
    <div className="nx-newsletter-entry"><input id="nexra-subscribe-email" name="email" type="email" autoComplete="email" placeholder="Enter your email to subscribe" maxLength={254} required/><button type="submit">Subscribe <span aria-hidden="true">&#8594;</span></button></div>
    <label className="nx-newsletter-consent"><input type="checkbox" name="consent" value="I agree to receive Nexra product news and cybersecurity updates." required/><span>I agree to receive Nexra updates. I can unsubscribe at any time.</span></label>
    <p className="nx-newsletter-privacy"><a href={page("legal")+"#newsletter-privacy"}>How we use your email</a></p>
    <input type="text" name="_honey" className="nx-newsletter-honey" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
  <p className="nx-newsletter-status" role="status" aria-live="polite"></p></form>;
}
