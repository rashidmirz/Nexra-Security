// Keep both static entry points in sync with the original artwork.
const fs = require('node:fs');
const diagrams = require('../content/capability-diagrams.json');
for (const { id } of diagrams) {
  const name = 'capability-' + id;
  const source = 'public/site/assets/' + name + '.svg';
  fs.copyFileSync(source, 'site/assets/' + name + '.svg');
  for (const directory of ['public/site/assets', 'site/assets']) {
    fs.copyFileSync(source, directory + '/' + name + '-mobile.svg');
  }
}
