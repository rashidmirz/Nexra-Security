const fs=require('fs'),assert=require('assert');
const areas=require('../content/website-features.json');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');
assert.equal(areas.length,18);assert.equal(areas.reduce((n,a)=>n+a.features.length,0),375);
for(const a of areas){const html=fs.readFileSync(`public/site/${a.slug}.html`,'utf8');assert(html.includes(`id="features-${a.id.toLowerCase()}"`),a.title);for(const f of a.features)assert(html.includes(escape(f)),`${a.slug}: ${f}`);assert(html.includes(escape(a.note)),a.title+' availability');}
assert.equal(Object.keys(require('../content/seo.json').pages).length,29);
const connectors=require('../content/connector-catalog.json');assert.equal(connectors.length,37);assert.equal(new Set(connectors.map(x=>x.name)).size,37);
const integrations=fs.readFileSync('public/site/integrations.html','utf8');for(const c of connectors)assert(integrations.includes(escape(c.name)),c.name);
console.log('Verified 375 feature entries, 18 areas, 37 integration choices and 29 existing pages.');
