require('./scripts/generate-capability-diagrams.cjs');
const fs = require('fs');
const ts = require('typescript');
for(const ext of ['.ts','.tsx']) require.extensions[ext] = (mod,file) => mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{esModuleInterop:true,jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,file);
const React=require('react');
const markup=require('react-dom/server').renderToStaticMarkup(React.createElement(require('./app/page.tsx').default));
const css=(fs.readFileSync('app/tokens.css','utf8')+fs.readFileSync('app/globals.css','utf8').replace(/^@tailwind .*?;$/gm,'')).replace(/\uFEFF/g,'');
const productCss=(fs.readFileSync('public/site/assets/offerings.css','utf8')+fs.readFileSync('public/site/assets/products.css','utf8')+fs.readFileSync('public/site/assets/motion.css','utf8')+fs.readFileSync('public/site/assets/site-theme.css','utf8')+fs.readFileSync('public/site/assets/stories.css','utf8')).replace(/\uFEFF/g,'');
const { mountMotion } = require('./components/motionPlayback.ts');
const { mountNavigation } = require('./components/navigation.ts');
fs.writeFileSync('public/site/assets/navigation.js', 'document.querySelectorAll(\'.nx-header\').forEach(' + mountNavigation.toString() + ');');
fs.writeFileSync('public/site/assets/motion.js', 'document.querySelectorAll(\'[data-motion-demo]\').forEach(' + mountMotion.toString() + ');');
const fonts="";
const reset=':root{--display:Arial;--body:Arial}*{margin:0;padding:0}img,svg{display:block}h1,h2,h3{font-size:inherit}.sr-only{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden}';
const { mountFilm } = require('./components/filmPlayback.ts');
const filmScript = '<script>(' + mountFilm.toString() + ')(document.querySelector("#incident-film"))</script>';
for (const asset of ['nexra-mark.svg', 'nexra-logo.svg', 'infrastructure-hero.webp', 'infrastructure-intro.mp4', ...fs.readdirSync('public/site/assets').filter(name=>/-(overview\.mp4|poster\.png)$/.test(name))]) {
  fs.copyFileSync('public/site/assets/'+asset,'site/assets/'+asset);
}
fs.cpSync('public/site/assets/tool-logos','site/assets/tool-logos',{recursive:true});
fs.cpSync('public/site/assets/fonts','site/assets/fonts',{recursive:true});
const {mountHeroMedia}=require('./components/heroMedia.ts');
const {mountCyberMotion}=require('./components/cyberMotion.ts');
const {mountProductExplorer}=require('./components/productSelection.ts');
fs.writeFileSync('public/site/assets/experience.js', 'document.querySelectorAll("[data-hero-media]").forEach('+mountHeroMedia.toString()+');document.querySelectorAll("[data-product-explorer]").forEach('+mountProductExplorer.toString()+');');
fs.appendFileSync('public/site/assets/experience.js', 'document.querySelectorAll("[data-cyber-motion]").forEach('+mountCyberMotion.toString()+');');
fs.copyFileSync('public/site/assets/experience.js','site/assets/experience.js');
const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nexra Security | Exposure management</title><link rel="icon" href="assets/nexra-mark.svg"><style>'+fonts+reset+css+productCss+'</style><link rel="stylesheet" href="assets/reference.css"></head><body>'+markup.replaceAll(', /site/assets/', ', assets/').replaceAll('"/site/','"').replaceAll('href="/"','href="index.html"')+(markup.includes('id="incident-film"')?filmScript:'')+'<script defer src="assets/experience.js"></script><script defer src="assets/motion.js"></script><script defer src="assets/navigation.js"></script></body></html>';
fs.writeFileSync('site/index.html',html);
fs.writeFileSync('public/site/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/"><title>Nexra Security</title></head><body><a href="/">Nexra Security home</a></body></html>');

const { JourneyMap } = require('./components/Workflow.tsx');
const tokens = Object.fromEntries([...fs.readFileSync('app/tokens.css','utf8').matchAll(/(--[\w-]+):([^;}]+)/g)].map(match=>[match[1],match[2]]));
const svg = require('react-dom/server').renderToStaticMarkup(React.createElement(JourneyMap))
  .replace(/var\((--[\w-]+)\)/g,(_,key)=>tokens[key])
  .replace('<g ', '<rect width="440" height="325" fill="#F4F4F4"/><g ');
fs.writeFileSync('site/assets/nexra-workflow.svg',svg.replaceAll('/site/assets/',''));



const { SiteHeader } = require('./components/SiteHeader.tsx');
const { OfferingPage } = require('./components/OfferingPage.tsx');
const { offerings } = require('./content/offerings.ts');
const render = (component, props) => require('react-dom/server').renderToStaticMarkup(React.createElement(component,props));
const localLinks = html => html.replace(/(href=")\/site\/([a-z-]+)\/(#[^"]*)?"/g, (_,prefix,slug,hash)=>prefix+slug+'.html'+(hash||'')+'"').replaceAll('"/site/','"').replaceAll('href="/"','href="index.html"');
// Hosted pages live at /site/<slug>/, while offline previews remain sibling HTML files.
const hostedLinks = html => html.replace(/\b(href|src|poster|action)="([^\"]+)"/g, (match, attribute, value) => {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(value)) return match;
  if (attribute === 'href' && /^[a-z-]+\.html(?:#.*)?$/.test(value)) {
    const [filename, fragment] = value.split('#');
    const destination = filename === 'index.html' ? '/' : '/site/' + filename.slice(0, -5) + '/';
    return attribute + '="' + destination + (fragment ? '#' + fragment : '') + '"';
  }
  return attribute + '="/site/' + value + '"';
}).replace(/\b(srcset|imagesrcset)="([^"]+)"/gi, (_, attribute, value) => {
  const candidates = value.split(',').map(candidate => {
    const [url, ...descriptor] = candidate.trim().split(/\s+/);
    const hosted = /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(url) ? url : '/site/' + url;
    return [hosted, ...descriptor].join(' ');
  });
  return attribute + '="' + candidates.join(', ') + '"';
}).replace(/url\((['"]?)assets\//g, 'url($1/site/assets/');

const tokenCss = fs.readFileSync('app/tokens.css','utf8');
fs.writeFileSync('public/site/assets/inner-theme.css',tokenCss+':root{--body:Arial;--display:Arial}*{box-sizing:border-box}');
for(const asset of ['products.css','walkthrough.js','inner-theme.css','offerings.css','offerings.js','motion.css','motion.js','site-theme.css','reference.css','stories.css','navigation.js']) fs.copyFileSync('public/site/assets/'+asset,'site/assets/'+asset);
for(const filename of fs.readdirSync('site').filter(f=>f.endsWith('.html') && f!=='index.html')){
  const slug=filename.slice(0,-5);
  let html=fs.readFileSync('site/'+filename,'utf8');
  const header=localLinks(render(SiteHeader,{current:slug}));
  html=html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/,header);
  if(!html.includes('assets/inner-theme.css')){
    html=html.replace('</head>','<link rel="stylesheet" href="assets/inner-theme.css"><link rel="stylesheet" href="assets/products.css"></head>');
    html=html.replace('<body>','<body class="nx-legacy">');
  }
  if(!html.includes('name="viewport"')) html=html.replace('</head>','<meta name="viewport" content="width=device-width,initial-scale=1"></head>');
  html=html.replace(/<a class="nx-brand" href="index.html" aria-label="Nexra Security home"><img[^>]*><span>NEXRA<small>SECURITY<\/small><\/span><\/a>/g, '<a class="nx-brand" href="index.html" aria-label="Nexra Security home"><img class="nx-wordmark" src="assets/nexra-logo.svg" width="170" height="64" alt="Nexra Security"></a>');
  if (!html.includes('assets/motion.css')) html=html.replace('</head>','<link rel="stylesheet" href="assets/motion.css"><link rel="stylesheet" href="assets/site-theme.css"><link rel="stylesheet" href="assets/stories.css"><link rel="stylesheet" href="assets/reference.css"></head>');
  if (offerings[slug]) {
    const offering = offerings[slug];
    const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
    html = '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<meta name="theme-color" content="#F4F4F4">' +
      '<title>' + escape(offering.name) + ' | Nexra Security</title>' +
      '<meta name="description" content="' + escape(offering.intro) + '">' +
      '<link rel="icon" href="assets/nexra-mark.svg">' +
      '<link rel="stylesheet" href="assets/inner-theme.css">' +
      '<link rel="stylesheet" href="assets/products.css">' +
      '<link rel="stylesheet" href="assets/offerings.css"><link rel="stylesheet" href="assets/motion.css"><link rel="stylesheet" href="assets/site-theme.css"><link rel="stylesheet" href="assets/stories.css"><link rel="stylesheet" href="assets/reference.css"></head>' +
      '<body class="off-page"><a class="off-skip" href="#main">Skip to content</a>' +
      header + localLinks(render(OfferingPage, {slug})) +
      '<script defer src="assets/offerings.js"></script><script defer src="assets/motion.js"></script><script defer src="assets/navigation.js"></script></body></html>';
  }
  if (!html.includes('assets/site-theme.css')) html=html.replace('</head>','<link rel="stylesheet" href="assets/site-theme.css"><link rel="stylesheet" href="assets/stories.css"><link rel="stylesheet" href="assets/reference.css"></head>');
  if (!html.includes('assets/navigation.js')) html=html.replace('</body>','<script defer src="assets/navigation.js"></script></body>');
  if (!html.includes('assets/reference.css')) html=html.replace('</head>','<link rel="stylesheet" href="assets/reference.css"></head>');
  fs.writeFileSync('site/'+filename,html);
  fs.writeFileSync('public/site/'+filename,hostedLinks(html));
}

// A dedicated, unlinked source scene for the homepage's evidence film.
const { MotionExplainer } = require('./components/MotionExplainer.tsx');
const { evidenceStory } = require('./content/stories.ts');
fs.mkdirSync('.video-source', {recursive:true});
fs.writeFileSync('.video-source/evidence.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><style>'+fonts+reset+css+productCss+'</style><link rel="stylesheet" href="assets/reference.css"></head><body>'+localLinks(render(MotionExplainer,{id:'evidence-story',title:'The evidence story',topic:'evidence',steps:evidenceStory})).replaceAll('"assets/','"../site/assets/')+'<script src="../site/assets/motion.js"></script></body></html>');

const {CatalogPage,catalogPages}=require('./components/ProductCatalog.tsx');
for(const [slug,definition] of Object.entries(catalogPages)) {
 const styles=['inner-theme','products','offerings','motion','site-theme','stories','reference','audit'].map(name=>'<link rel="stylesheet" href="assets/'+name+'.css">').join('');
 const document='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+definition.name+' | Nexra Security</title><meta name="description" content="'+definition.intro+'"><link rel="icon" href="assets/nexra-mark.svg">'+styles+'</head><body class="off-page"><a class="off-skip" href="#main">Skip to content</a>'+localLinks(render(SiteHeader,{current:slug}))+localLinks(render(CatalogPage,{slug}))+'<script defer src="assets/navigation.js"></script></body></html>';
 fs.writeFileSync('site/'+slug+'.html',document);fs.writeFileSync('public/site/'+slug+'.html',hostedLinks(document));
}

// Publish an informative automation guide in both the offline preview and hosted page.
const automationGuide = fs.readFileSync('content/automation-seo.html', 'utf8');
for (const file of ['site/automation.html', 'public/site/automation.html']) {
  let document = fs.readFileSync(file, 'utf8');
  const marker = '<section class="off-section off-related">';
  if (!document.includes(marker)) throw new Error('Automation guide insertion point not found: ' + file);
  // Remove a previously generated guide before inserting the current version.
  const previousGuide = document.indexOf('<section class="off-section off-light" id="cybersecurity-automation-guide">');
  const relatedSection = document.indexOf(marker);
  if (previousGuide !== -1 && previousGuide < relatedSection) {
    document = document.slice(0, previousGuide) + document.slice(relatedSection);
  }
  document = document.replace(marker, automationGuide + marker);
  fs.writeFileSync(file, document);
}


// Dedicated capability pages with source-backed availability notes.
const {FeaturePage}=require('./components/FeaturePage.tsx');
const {featurePages}=require('./content/feature-pages.ts');
for(const slug of [...Object.keys(featurePages),'capabilities']){
 const styles=['inner-theme','products','offerings','site-theme','reference','audit'].map(name=>'<link rel="stylesheet" href="assets/'+name+'.css">').join('');
 const document='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nexra Security</title><link rel="icon" href="assets/nexra-mark.svg">'+styles+'</head><body class="off-page"><a class="off-skip" href="#main">Skip to content</a>'+localLinks(render(SiteHeader,{current:slug}))+localLinks(render(FeaturePage,{slug}))+'<script defer src="assets/navigation.js"></script><script defer src="assets/features.js"></script></body></html>';
 fs.writeFileSync('site/'+slug+'.html',document);fs.writeFileSync('public/site/'+slug+'.html',hostedLinks(document));
}
fs.copyFileSync('public/site/assets/features.js','site/assets/features.js');

// Render company, conversion and resource pages from the same components every build.
const {MarketingPage}=require('./components/MarketingPage.tsx');
const {marketing}=require('./content/marketing.ts');
for(const slug of Object.keys(marketing)){
 const styles=['inner-theme','products','offerings','site-theme','reference','audit'].map(name=>'<link rel="stylesheet" href="assets/'+name+'.css">').join('');
 const document='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nexra Security</title><link rel="icon" href="assets/nexra-mark.svg">'+styles+'</head><body class="off-page"><a class="off-skip" href="#main">Skip to content</a>'+localLinks(render(SiteHeader,{current:slug}))+localLinks(render(MarketingPage,{slug}))+'<script defer src="assets/navigation.js"></script><script defer src="assets/contact.js"></script></body></html>';
 fs.writeFileSync('site/'+slug+'.html',document);fs.writeFileSync('public/site/'+slug+'.html',hostedLinks(document));
}
for(const asset of ['audit.css','contact.js'])fs.copyFileSync('public/site/assets/'+asset,'site/assets/'+asset);
for(const folder of ['site','public/site'])for(const file of fs.readdirSync(folder).filter(f=>f.endsWith('.html'))){
 const path=folder+'/'+file;let html=fs.readFileSync(path,'utf8');
 if(!html.includes('assets/audit.css'))html=html.replace('</head>','<link rel="stylesheet" href="'+(folder==='site'?'assets/':'/site/assets/')+'audit.css"></head>');
 fs.writeFileSync(path,html);
}

require('./scripts/generate-seo.cjs');
