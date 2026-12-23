#!/usr/bin/env node
// Turns profile.json into a website.
//   node build.mjs <folder> --choose                    all 8 looks with the person's own details
//   node build.mjs <folder> --look raat --colour ruby   the finished site
//   node build.mjs <folder> --odd                       the look with a very long name, and with almost nothing
// If the folder has a look.js, that look belongs only to this person. See guides/own-look.md
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
require('./engine/core.js');
for (const id of ['darwaza', 'udaan', 'saaf', 'raat', 'poster', 'khidki', 'safar', 'bunai']) require(`./engine/looks/${id}.js`);
const A = globalThis.Living;
A.fonts = require('./engine/fonts.json');
const addFonts = (names, out) => {
  mkdirSync(join(out, 'fonts'), { recursive: true });
  for (const f of names.flatMap((n) => A.fonts[n])) copyFileSync(f.from || join(here, 'engine', 'fonts', f.file), join(out, 'fonts', f.file));
  copyFileSync(join(here, 'engine', 'fonts', 'LICENCE.txt'), join(out, 'fonts', 'LICENCE.txt'));
};

const stop = (m) => { console.error('Stopped: ' + m); process.exit(1); };

const light = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
export const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// Reads a person's own look and checks it as strictly as the looks that come with the skill.
function ownLook(folder, notes) {
  const no = (m) => stop(`look.js ${m}`);
  const box = { Living: { looks: [] } };
  try { vm.runInNewContext(readFileSync(join(folder, 'look.js'), 'utf8'), box, { timeout: 5000 }); } catch (e) { no(`has a mistake in it. ${e.message}`); }
  const l = box.Living.looks[0];
  if (!l) no('must call Living.looks.push({ ... })');
  for (const k of ['id', 'name', 'line', 'css']) if (typeof l[k] !== 'string' || !l[k]) no(`has no ${k}`);
  if (!/^[a-z][a-z0-9]*$/.test(l.id)) no('needs an id made of small letters');
  if (A.looks.some((x) => x.id === l.id)) no(`uses the id "${l.id}", which is already a look in the skill`);
  if (typeof l.body !== 'function') no('has no body(d, h)');
  const hex = /^#[0-9a-f]{6}$/i;
  if (!Array.isArray(l.colours) || !l.colours.length) no('has no colours');
  for (const c of l.colours) if (!/^[a-z][a-z0-9]*$/.test(c.id || '') || !c.name || !c.vars || c.swatch?.length !== 2 || !c.swatch.every((x) => hex.test(x))) no('needs id, name, vars and a swatch of two colours like #ff4f8b in every colour set');
  l.fonts = l.fonts || []; l.good = l.good || 'Made for you'; l.js = l.js || '';
  try { new Function('still', l.js); } catch (e) { no(`has a mistake in js. ${e.message}`); }
  for (const f of l.fontFiles || []) {
    const from = resolve(folder, String(f.file));
    if (!/^[\w-]+\.woff2$/.test(f.file) || !existsSync(from)) no(`needs the font ${f.file} as a woff2 file in the same folder`);
    if (!A.fonts[f.name]) A.fonts[f.name] = [{ file: f.file, from, weight: f.weight, range: 'U+0-10FFFF' }];
  }
  for (const f of l.fonts) if (!A.fonts[f]) no(`uses the font ${f}. Choose from: ${Object.keys(A.fonts).join(', ')}`);

  A.looks.push(l);
  const draw = (who) => { try { return A.render(who, l.id); } catch (e) { return no(`cannot draw the page. ${e.message}`); } };
  const evil = '"><script>alert(1)</script><img src=x onerror=alert(1)>';
  const bad = draw({ name: evil, role: evil, about: evil, location: evil, email: evil, links: [{ label: evil, url: 'javascript:alert(1)' }], skills: [evil], carry: [{ title: evil, about: evil }], projects: [{ title: evil, about: evil, tags: evil, link: 'javascript:alert(1)' }], work: [{ title: evil, place: evil, dates: evil, about: evil }], education: [{ title: evil, place: evil, dates: evil, about: evil }], certificates: [{ title: evil, by: evil, link: 'javascript:alert(1)' }] });
  if (bad.includes('<script>alert') || bad.includes('<img src=x') || /href="\s*javascript:/i.test(bad)) no('puts typed text on the page without h.e(), h.text() or h.a()');
  const few = draw({ name: 'Asha', phone: '+91 98' });
  if (/undefined|\[object|NaN|>null</.test(few.replace(/<(script|style)>[\s\S]*?<\/\1>/g, ''))) no('breaks when details are missing. It must work with only a name');
  if (few.includes('+91 98')) no('shows a phone number without a yes. Use h.contacts(d)');
  if ((few.match(/<h1/g) || []).length !== 1) no('needs exactly one h1');
  if (/(?:src=|url\(|@import|fetch\(|import\()\s*["']?(?:https?:)?\/\//i.test(l.css + l.js + l.body(A.clean({ name: 'Asha' }), A.h))) no('loads something from another website');
  if (!(l.read || []).length) notes.push('look.js has no "read" list, so nobody checked if the text is easy to read.');
  for (const c of l.colours) for (const p of l.read || []) {
    const [a, b] = p.split(' ').map((k) => (k[0] === '#' ? k : c.vars[k]));
    if (!hex.test(a) || !hex.test(b)) no(`has "${p}" in read, but ${c.id} does not have both as colours like #ff4f8b`);
    if (contrast(a, b) < 4.5) notes.push(`Hard to read: ${p} in the colour ${c.id} (${contrast(a, b).toFixed(1)}, it needs 4.5).`);
  }
  if (/requestAnimationFrame|\.animate\(|setInterval/.test(l.js) && !/\bstill\b/.test(l.js)) notes.push('look.js moves things but never checks "still", so it ignores people who turn motion off.');
  return l;
}

// A new layout can forget a part. This finds facts that did not reach the page.
export function lost(raw, page) {
  const d = A.clean(raw), all = [d.name, d.role, d.location, d.closing, ...d.skills, ...d.sections.flatMap((s) => [...s.items.flatMap((x) => [x.title, x.note])]), ...A.h.contacts(d).map((c) => c.label)];
  for (const k of ['carry', 'projects', 'work', 'education', 'certificates']) for (const x of d[k]) all.push(x.title, x.place, x.dates, x.by, ...A.h.tags(x.tags));
  for (const t of [d.about, ...['carry', 'projects', 'work', 'education'].flatMap((k) => d[k].map((x) => x.about)), ...d.sections.flatMap((s) => [s.about, ...s.items.map((x) => x.about)])]) all.push(...String(t || '').split(/\n+/).map((s) => s.trim().replace(/^[•●▪◦‣*\-–]\s+/, '')));
  return [...new Set(all.filter((t) => t && !page.includes(A.esc(t))))];
}

export function build(folder, { look, colour, choose = false, odd = false } = {}) {
  folder = resolve(folder);
  const file = join(folder, 'profile.json');
  if (!existsSync(file)) stop(`there is no profile.json in ${folder}`);
  let raw;
  try { raw = JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, '')); } catch (e) { stop(`profile.json has a mistake in it. ${e.message}`); }
  if (!raw.name) stop('profile.json has no name');

  const notes = [];
  const out = join(folder, choose ? 'choose' : odd ? 'odd' : 'site');
  mkdirSync(out, { recursive: true });

  // Pictures are copied next to the page under simple names.
  let n = 0;
  const picture = (p, what) => {
    if (!p) return '';
    const from = resolve(folder, String(p));
    if (!existsSync(from)) { notes.push(`The picture for ${what} was not found: ${p}`); return ''; }
    const ext = extname(from).toLowerCase();
    if (!['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif'].includes(ext)) { notes.push(`The picture for ${what} must be PNG, JPG, WebP, GIF or AVIF: ${p}`); return ''; }
    if (statSync(from).size > 1.5e6) notes.push(`The picture for ${what} is ${(statSync(from).size / 1e6).toFixed(1)} MB. Make it smaller so the site opens fast on phones.`);
    mkdirSync(join(out, 'images'), { recursive: true });
    const name = `images/${++n}${ext}`;
    copyFileSync(from, join(out, name));
    return name;
  };
  raw.photo = picture(raw.photo, 'the portrait');
  for (const p of Array.isArray(raw.projects) ? raw.projects : []) {
    p.image = picture(p.image, p.title);
    if (Array.isArray(p.images)) p.images = p.images.map((x) => picture(x, p.title));
  }
  for (const s of Array.isArray(raw.sections) ? raw.sections : []) for (const x of Array.isArray(s.items) ? s.items : []) x.image = picture(x.image, x.title || s.title);

  // Mistakes that would silently leave something out.
  const known = 'kind name role about location email phone showPhone whatsapp address hours map photo links skills carry projects work education certificates sections titles order closing lang look colour credit'.split(' ');
  for (const k of Object.keys(raw)) if (!known.includes(k)) notes.push(`"${k}" is not a field, so it is not on the page. For a part of its own, use "sections".`);
  if (raw.kind && !A.kinds.includes(raw.kind)) notes.push(`"${raw.kind}" is not a kind. Use ${A.kinds.join(', ')}, and set "order" and "titles" for everything else.`);
  const parts = [...'about carry projects work skills education certificates'.split(' '), ...A.clean(raw).sections.map((s) => s.id.slice(2))];
  for (const k of A.clean(raw).order) if (!parts.includes(k)) notes.push(`"order" names "${k}", but there is no such part. There are: ${parts.join(', ')}`);
  const empty = JSON.stringify([raw.role, raw.about]).match(/passionate|results?[- ]driven|detail[- ]oriented|team player|go[- ]getter|self[- ]starter|synerg\w+|think(?:ing)? outside the box|dynamic professional|hard[- ]?working/i);
  if (empty) notes.push(`"${empty[0]}" is what everybody writes. Say what they did that shows it. See guides/basics.md.`);

  for (const [group, key] of [['links', 'url'], ['projects', 'link'], ['certificates', 'link']])
    for (const x of Array.isArray(raw[group]) ? raw[group] : []) if (x[key] && !A.url(x[key])) notes.push(`This link does not work and was left out: ${x[key]}`);
  const holes = (v, path) => (typeof v === 'string' ? [[path, (v.match(/lorem ipsum|\bTODO\b|\bXX+\b|example\.com|\[(?:your|add|insert)[^\]]*\]/i) || [])[0]]].filter((x) => x[1]) : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => holes(x, path ? `${path}.${k}` : k)) : []);
  for (const [path, word] of holes(raw, '').slice(0, 5)) notes.push(`This may still be a placeholder: "${word}" in ${path}. If they really gave it, ask them to check it once.`);
  if (raw.phone && raw.showPhone === true) notes.push('The phone number will be public. Be sure the person said yes to that.');
  if (raw.whatsapp === true && (raw.showPhone !== true || !/^\s*\+\d/.test(raw.phone || ''))) notes.push('WhatsApp needs "showPhone": true and the phone number with its country, like +91 98...');
  if (raw.address && raw.kind !== 'business') notes.push('The address will be public. A shop or studio needs that. A home address must not be on the page.');
  if (!raw.email && !A.h.contacts(A.clean(raw)).length && !(raw.links || []).length) notes.push('There is no way to contact this person on the site.');

  const base = [...A.looks], fonts = { ...A.fonts };
  const mine = existsSync(join(folder, 'look.js')) ? ownLook(folder, notes) : null;
  if (mine) for (const t of lost(raw, A.render(raw, mine.id))) notes.push(`This is in profile.json but not on the page: ${t.slice(0, 80)}`);

  const own = (f) => (existsSync(join(folder, f)) ? readFileSync(join(folder, f), 'utf8') : '');
  if (choose) {
    addFonts([...A.looks.flatMap((l) => l.fonts), 'Anek Latin'], out);
    const only = ['darwaza', 'udaan', 'saaf', 'raat', 'poster', 'khidki', 'safar', 'bunai'];
    for (const l of A.looks) for (const c of l.colours) writeFileSync(join(out, `${l.id}-${c.id}.html`), A.render(raw, l.id, c.id));
    const data = A.looks.sort((a, b) => only.indexOf(a.id) - only.indexOf(b.id)).map(({ id, name, line, good, colours }) => ({ id, name, line, good, colours: colours.map(({ id, name, swatch }) => ({ id, name, swatch })) }));
    writeFileSync(join(out, 'index.html'), readFileSync(join(here, 'engine', 'chooser.html'), 'utf8').replace('/*LOOKS*/[]', () => JSON.stringify(data)).replace('/*FONTS*/', () => A.fontCss(['Anek Latin'])));
  } else if (odd) {
    const l = A.looks.find((x) => x.id === (look || (mine ? mine.id : raw.look)));
    if (!l) stop('choose a look first');
    addFonts(l.fonts, out);
    const mineToo = { css: own('own.css'), js: own('own.js') };
    const one = (Array.isArray(raw.projects) ? raw.projects : []).slice(0, 1);
    writeFileSync(join(out, 'long.html'), A.render({ ...raw, name: 'Venkatanarasimharaju Lakshminarayanan', photo: '' }, l.id, colour, mineToo));
    writeFileSync(join(out, 'few.html'), A.render({ kind: raw.kind, name: 'Asha', role: raw.role, email: raw.email, projects: one }, l.id, colour, mineToo));
    writeFileSync(join(out, 'name.html'), A.render({ name: 'Asha' }, l.id, colour, mineToo));
    A.looks = base; A.fonts = fonts;
    return { page: ['long', 'few', 'name'].map((x) => join(out, x + '.html')).join('\n       '), notes: ['Photograph each of these pages with camera.mjs. Nothing may break or lie on top of something else.'] };
  } else {
    const l = A.looks.find((x) => x.id === (look || (mine ? mine.id : raw.look)));
    if (!l) stop(`choose a look first: ${A.looks.map((x) => x.id).join(', ')}`);
    const want = colour || (mine && !look && !l.colours.some((c) => c.id === raw.colour) ? undefined : raw.colour);
    if (want && !l.colours.some((c) => c.id === want)) stop(`${l.name} has these colours: ${l.colours.map((c) => c.id).join(', ')}`);
    addFonts(l.fonts, out);
    writeFileSync(join(out, 'index.html'), A.render(raw, l.id, want, { css: own('own.css'), js: own('own.js') }));
  }
  A.looks = base; A.fonts = fonts;
  return { page: join(out, 'index.html'), notes };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (k) => { const i = args.indexOf(k); return i < 0 ? undefined : args[i + 1]; };
  if (!args[0] || args[0].startsWith('--')) stop('say which folder: node build.mjs <folder> --choose');
  const r = build(args[0], { look: opt('--look'), colour: opt('--colour') || opt('--color'), choose: args.includes('--choose'), odd: args.includes('--odd') });
  console.log('Ready: ' + r.page);
  for (const m of r.notes) console.log('Look at this: ' + m);
}
