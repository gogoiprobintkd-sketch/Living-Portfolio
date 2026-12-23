// Rebuilds the sample sites and the samples on the front page: node examples/make.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { build } from '../living-portfolio/build.mjs';
const at = (p) => new URL(p, import.meta.url);
const all = {};
for (const k of ['student', 'creator', 'jobseeker', 'switcher']) {
  all[k] = JSON.parse(readFileSync(at(`${k}/profile.json`), 'utf8'));
  build(decodeURIComponent(at(k).pathname.replace(/^\/(\w:)/, '$1')));
}
for (const k of ['darwaza', 'udaan', 'own-look', ...['tailor', 'school', 'nurse', 'hardware', 'accountant', 'callcentre'].map((x) => 'people/' + x)]) build(decodeURIComponent(at(k).pathname.replace(/^\/(\w:)/, '$1')));
writeFileSync(at('samples.js'), `// Made by make.mjs\nLiving.fonts = ${JSON.stringify(globalThis.Living.fonts)};\nObject.assign(SAMPLES, ${JSON.stringify(all)});\n`);
console.log('Samples are ready');
