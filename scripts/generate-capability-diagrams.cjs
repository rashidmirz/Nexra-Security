const fs = require('node:fs');
const diagrams = require('../content/capability-diagrams.json');
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

function mobileDiagram({title, inputs, outputs, core}) {
  function group(y, heading, labels) {
    return `<g transform="translate(14 ${y})">
      <rect width="272" height="132" rx="10" fill="#fff" stroke="#ddd"/>
      <text x="16" y="24" font-size="13" font-weight="700" fill="#9e0000" letter-spacing="1">${heading}</text>
      ${labels.map((label,i)=>`<circle cx="20" cy="${49+i*32}" r="3" fill="#ec0000"/>
      <text x="34" y="${55+i*32}">${escape(label)}</text>`).join('')}
    </g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="430" viewBox="0 0 300 430" font-family="Arial,sans-serif" font-size="17" fill="#171717">
    <title>${escape(title)}</title>
    <rect width="300" height="430" fill="#f8f8f8"/>
    ${group(12,'CONTEXT',inputs)}
    <path d="M150 144v28m-5-6 5 6 5-6M150 257v28m-5-6 5 6 5-6" fill="none" stroke="#c00" stroke-width="2"/>
    <rect x="14" y="174" width="272" height="82" rx="10" fill="#080808"/>
    <g text-anchor="middle" font-weight="700">
      <text x="150" y="204" fill="#ff7777" font-size="14" letter-spacing="1">NEXRA SECURITY</text>
      <text x="150" y="232" fill="#fff" font-size="${core.length>24?15:19}">${escape(core)}</text>
    </g>
    ${group(286,'CAPABILITIES',outputs)}
  </svg>`;
}

for (const diagram of diagrams) {
  const name = 'capability-' + diagram.id;
  const source = 'public/site/assets/' + name + '.svg';
  fs.copyFileSync(source, 'site/assets/' + name + '.svg');
  for (const directory of ['public/site/assets', 'site/assets']) {
    fs.writeFileSync(directory + '/' + name + '-mobile.svg', mobileDiagram(diagram));
  }
}
