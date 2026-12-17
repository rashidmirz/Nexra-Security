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
  html = html.replace(/<title>[\s\S]*?<\/title>/gi,'')
   .replace(/<meta\b[^>]*(?:name="(?:description|robots|twitter:[^"]*)"|property="og:[^"]*")[^>]*>/gi,'')
   .replace(/<link\b[^>]*rel="canonical"[^>]*>/gi,'')
   .replace(/<script\b[^>]*id="nexra-page-schema"[^>]*>[\s\S]*?<\/script>/gi,'');
  const url = urlFor(slug);
  const graph = [{ '@type':'WebPage','@id':url+'#webpage',url,name:page.title,description:page.description,inLanguage:'en',isPartOf:{'@id':seo.origin+'/#website'},about:{'@id':seo.organization['@id']}}];
  if (slug !== 'index') graph.push({'@type':'WebSite','@id':seo.origin+'/#website',url:seo.origin+'/',name:seo.organization.name,publisher:{'@id':seo.organization['@id']}},slug === 'about' ? {...seo.organization, founder:seo.founder} : seo.organization,{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:seo.origin+'/'},{'@type':'ListItem',position:2,name:page.title.split(' | ')[0],item:url}]});
  const main=html.match(/<main[^>]*>[\s\S]*?<\/main>/)?.[0]||'';
  const plain=value=>value.replace(/<[^>]*>/g,' ').replaceAll('&amp;','&').replaceAll('&#x27;',"'").replace(/\s+/g,' ').trim();
  const questions=[...main.matchAll(/<details(?![^>]*\bwf-example\b)[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(m=>({'@type':'Question',name:plain(m[1]),acceptedAnswer:{'@type':'Answer',text:plain(m[2])}}));
  if(questions.length)graph.push({'@type':'FAQPage',mainEntity:questions});
  if(slug==='platform')graph.push({'@type':'SoftwareApplication','@id':seo.origin+'/#platform',name:'Nexra Security',applicationCategory:'SecurityApplication',operatingSystem:'Web',url,description:page.description,publisher:{'@id':seo.organization['@id']}});
  const meta = '<title>'+escape(page.title)+'</title>'+
   '<meta name="description" content="'+escape(page.description)+'">'+
   '<meta name="robots" content="index, follow, max-image-preview:large">'+
   '<link rel="canonical" href="'+url+'">'+
   Object.entries({'og:type':'website','og:url':url,'og:site_name':'Nexra Security','og:title':page.title,'og:description':page.description,'og:image':seo.origin+'/site/assets/nexra-social.webp','og:image:alt':'Nexra Security: Expose cyber risk. Verify every fix.','og:image:width':'1200','og:image:height':'630'}).map(([key,value])=>'<meta property="'+key+'" content="'+escape(value)+'">').join('')+
   '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escape(page.title)+'"><meta name="twitter:description" content="'+escape(page.description)+'"><meta name="twitter:image" content="'+seo.origin+'/site/assets/nexra-social.webp">'+
   '<script id="nexra-page-schema" type="application/ld+json">'+json({'@context':'https://schema.org','@graph':graph})+'</script>';
  fs.writeFileSync(file,html.replace('</head>',meta+'</head>'));
 }
}
// Only canonical pages belong in the sitemap; redirects and preview files do not.
fs.writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.keys(seo.pages).map(slug=>'  <url><loc>'+urlFor(slug)+'</loc><lastmod>'+seo.pages[slug].lastmod+'</lastmod></url>').join('\n')+'\n</urlset>\n');
// Public marketing content is crawlable by search engines and AI search crawlers.
fs.writeFileSync('public/robots.txt','User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: '+seo.origin+'/sitemap.xml\n');
console.log('SEO generated for '+Object.keys(seo.pages).length+' canonical pages.');
