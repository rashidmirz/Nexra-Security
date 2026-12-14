const fs = require('node:fs');
const assert = require('node:assert/strict');
const seo = require('../content/seo.json');

(async () => {
const config = (await import('../next.config.mjs')).default;
const rewrites = await config.rewrites();
const redirects = await config.redirects();

const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8');
const robots = fs.readFileSync('public/robots.txt', 'utf8');
const titles = new Set();

for (const [slug, page] of Object.entries(seo.pages)) {
  const path = slug === 'index' ? '.next/server/app/index.html' : `public/site/${slug}.html`;
  if (slug !== 'index') {
    assert.ok(rewrites.some(r => r.source === `/site/${slug}/` && r.destination === `/site/${slug}.html`), slug + ' canonical route');
    assert.ok(redirects.some(r => r.source === `/site/${slug}.html` && r.destination === `/site/${slug}/` && r.permanent), slug + ' legacy redirect');
  }
  const html = fs.readFileSync(path, 'utf8');
  const url = seo.origin + (slug === 'index' ? '/' : `/site/${slug}/`);
  const matchCount = pattern => (html.match(pattern) || []).length;

  assert.equal(matchCount(/rel="canonical"/g), 1, slug + ' must have exactly one canonical');
  assert.ok(html.includes(`rel="canonical" href="${url}"`), slug + ' canonical URL');
  assert.ok(html.includes('<title>' + page.title.replaceAll('&', '&amp;') + '</title>'), slug + ' title');
  assert.ok(html.includes('name="description"'), slug + ' description');
  assert.ok(html.includes('name="robots"') || slug === 'index', slug + ' robots metadata');
  assert.ok(!/content="[^"]*noindex/i.test(html), slug + ' must be indexable');
  assert.ok(html.includes('property="og:title"'), slug + ' Open Graph title');
  assert.ok(html.includes('property="og:image"'), slug + ' Open Graph image');
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), slug + ' large social card');
  assert.ok(html.includes('nexra-social.webp'), slug + ' social preview');
  assert.ok(!/href="\/site\/[a-z-]+\.html/.test(html), slug + ' no redirecting internal links');
  assert.ok(!/\bCIN\b|U62011GJ|Sayan Hills|nexrasecurity@gmail\.com/i.test(html), slug + ' no registration details or old mailbox');
  assert.ok(!/<form[^>]*action="mailto:/.test(html), slug + ' no mailto form');
  assert.ok(sitemap.includes('<loc>' + url + '</loc>'), slug + ' sitemap entry');
  assert.ok(!titles.has(page.title), slug + ' title must be unique');
  titles.add(page.title);

  let hasSchema = false;
  for (const script of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const schema = JSON.parse(script[1]);
    assert.equal(schema['@context'], 'https://schema.org', slug + ' schema context');
    hasSchema = true;
  }
  assert.ok(hasSchema, slug + ' structured data');
}

assert.equal((sitemap.match(/<loc>/g) || []).length, Object.keys(seo.pages).length);
assert.ok(robots.includes('Sitemap: ' + seo.origin + '/sitemap.xml'));
assert.ok(fs.existsSync('public/site/assets/nexra-logo.png'));
const automation = fs.readFileSync('public/site/automation.html', 'utf8');
assert.ok(automation.includes('id="cybersecurity-automation-guide"'), 'automation explainer must be exported');
assert.ok(automation.includes('What is cybersecurity automation?'), 'automation page needs a clear definition');
assert.ok(automation.includes('What is the difference between cybersecurity automation and SOAR?'), 'automation FAQ must be present');
assert.equal((automation.match(/id="cybersecurity-automation-guide"/g) || []).length, 1, 'automation guide is not duplicated');
assert.ok(robots.includes('User-agent: OAI-SearchBot'), 'allow ChatGPT search crawler');
console.log('PASS: ' + titles.size + ' pages with canonical routes, metadata, structured data, sitemap and robots.');

})().catch(error => { console.error(error); process.exitCode = 1; });
