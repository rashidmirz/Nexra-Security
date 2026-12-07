const fs = require('node:fs');
const seo = require('../content/seo.json');
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const urlFor = slug => seo.origin + (slug === 'index' ? '/' : '/site/'+slug+'/');
const json = value => JSON.stringify(value).replaceAll('<','\\u003c');
for (const folder of ['site','public/site']) {
 for (const [slug,page] of Object.entries(seo.pages)) {
  if (folder === 'public/site' && slug === 'index') continue;
  const file = `${folder}/${slug}.html`;
  if (!fs.existsSync(file)) throw new Error('Missing SEO page: '+file);
  let html = fs.readFileSync(file,'utf8');
  if (folder === 'site') html = html.replaceAll('href="about/#founder"', 'href="about.html#founder"');
  html = html.replace(/<title>[\s\S]*?<\/title>/gi,'')
   .replace(/<meta\b[^>]*(?:name="(?:description|robots|twitter:[^"]*)"|property="og:[^"]*")[^>]*>/gi,'')
   .replace(/<link\b[^>]*rel="canonical"[^>]*>/gi,'')
   .replace(/<script\b[^>]*id="nexra-page-schema"[^>]*>[\s\S]*?<\/script>/gi,'');
  const url = urlFor(slug);
  const graph = [{ '@type':'WebPage','@id':url+'#webpage',url,name:page.title,description:page.description,inLanguage:'en',isPartOf:{'@id':seo.origin+'/#website'},about:{'@id':seo.organization['@id']}}];
  if (slug !== 'index') graph.push(seo.organization,{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:seo.origin+'/'},{'@type':'ListItem',position:2,name:page.title.split(' | ')[0],item:url}]});
  const meta = '<title>'+escape(page.title)+'</title>'+
   '<meta name="description" content="'+escape(page.description)+'">'+
   '<meta name="robots" content="index, follow, max-image-preview:large">'+
   '<link rel="canonical" href="'+url+'">'+
   Object.entries({'og:type':'website','og:url':url,'og:site_name':'Nexra Security','og:title':page.title,'og:description':page.description,'og:image':seo.origin+'/site/assets/nexra-logo.png','og:image:alt':'Nexra Security'}).map(([key,value])=>'<meta property="'+key+'" content="'+escape(value)+'">').join('')+
   '<meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+escape(page.title)+'"><meta name="twitter:description" content="'+escape(page.description)+'"><meta name="twitter:image" content="'+seo.origin+'/site/assets/nexra-logo.png">'+
   '<script id="nexra-page-schema" type="application/ld+json">'+json({'@context':'https://schema.org','@graph':graph})+'</script>';
  if (!html.includes('Founder: Rashid Mirza')) {
   const founderLink = folder === 'site' ? 'about.html#founder' : '/site/about/#founder';
   html = html.replace('</footer>', '<p style="padding:16px 24px;margin:0"><a href="'+founderLink+'">Founder: Rashid Mirza</a></p></footer>');
  }
  fs.writeFileSync(file,html.replace('</head>',meta+'</head>'));
 }
}
// Only canonical pages belong in the sitemap; redirects and preview files do not.
fs.writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.keys(seo.pages).map(slug=>'  <url><loc>'+urlFor(slug)+'</loc></url>').join('\n')+'\n</urlset>\n');
// Public marketing content is crawlable by search engines and AI search crawlers.
fs.writeFileSync('public/robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+seo.origin+'/sitemap.xml\n');
console.log('SEO generated for '+Object.keys(seo.pages).length+' canonical pages.');
