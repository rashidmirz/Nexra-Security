const fs=require('node:fs');
const assert=require('node:assert/strict');
const seo=require('../content/seo.json');
const sitemap=fs.readFileSync('out/sitemap.xml','utf8');
const titles=new Set();
for(const [slug,page] of Object.entries(seo.pages)) {
 const html=fs.readFileSync(slug==='index'?'out/index.html':`out/site/${slug}.html`,'utf8');
 const url=seo.origin+(slug==='index'?'/':`/site/${slug}/`);
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1,slug+' canonical count');
 assert.ok(html.includes(`rel="canonical" href="${url}"`),slug+' canonical');
 assert.ok(html.includes('<title>'+page.title.replaceAll('&','&amp;')+'</title>'),slug+' title');
 assert.ok(html.includes('name="description"'),slug+' description');
 assert.ok(!/content="[^"]*noindex/.test(html),slug+' indexable');
 assert.ok(sitemap.includes('<loc>'+url+'</loc>'),slug+' sitemap');
 assert.ok(!titles.has(page.title),slug+' unique title');titles.add(page.title);
 for(const script of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(script[1]);
}
assert.equal((sitemap.match(/<loc>/g)||[]).length,Object.keys(seo.pages).length);
assert.ok(fs.readFileSync('out/robots.txt','utf8').includes('Sitemap: '+seo.origin+'/sitemap.xml'));
assert.ok(fs.existsSync('out/site/assets/nexra-logo.png'));
console.log('PASS: '+titles.size+' exported pages; unique titles, canonicals, descriptions, valid structured data, sitemap, robots and logo.');
