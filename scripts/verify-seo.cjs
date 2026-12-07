const fs = require('node:fs');
const assert = require('node:assert/strict');
const seo = require('../content/seo.json');
const vercel = require('../vercel.json');

const sitemap = fs.readFileSync('out/sitemap.xml', 'utf8');
const robots = fs.readFileSync('out/robots.txt', 'utf8');
const titles = new Set();
const canonicalRoute = (vercel.rewrites || []).find(route =>
  route.source === '/site/:page/' && route.destination === '/site/:page.html'
);
assert.ok(canonicalRoute, 'Vercel must serve canonical /site/<slug>/ URLs from exported .html files');

for (const [slug, page] of Object.entries(seo.pages)) {
  const path = slug === 'index' ? 'out/index.html' : `out/site/${slug}.html`;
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
  assert.ok(html.includes('name="twitter:card"'), slug + ' Twitter card');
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
assert.ok(fs.existsSync('out/site/assets/nexra-logo.png'));
const automation = fs.readFileSync('out/site/automation.html', 'utf8');
assert.ok(automation.includes('id="cybersecurity-automation-guide"'), 'automation explainer must be exported');
assert.ok(automation.includes('What is cybersecurity automation?'), 'automation page needs a clear definition');
assert.ok(automation.includes('What is the difference between cybersecurity automation and SOAR?'), 'automation FAQ must be present');
assert.equal((automation.match(/id="cybersecurity-automation-guide"/g) || []).length, 1, 'automation guide is not duplicated');
assert.ok(robots.includes('User-agent: OAI-SearchBot'), 'allow ChatGPT search crawler');
console.log('PASS: ' + titles.size + ' pages with canonical routes, metadata, structured data, sitemap and robots.');
