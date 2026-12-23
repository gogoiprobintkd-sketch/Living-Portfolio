// Run with: node test/test.mjs
import { mkdtempSync, writeFileSync, readFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tool = join(root, 'living-portfolio', 'build.mjs');
const { lost } = await import('../living-portfolio/build.mjs');
const A = globalThis.Living;
let bad = 0, good = 0;
const ok = (yes, what) => { if (yes) good++; else { bad++; console.log('FAILED: ' + what); } };

const evil = '"><script>alert(1)</script><img src=x onerror=alert(1)>';
const hostile = { sections: [{ title: evil, about: evil, items: [{ title: evil, about: evil, note: evil, link: 'javascript:1', linkText: evil, image: evil }] }], titles: { projects: evil, about: evil }, closing: evil, lang: evil, order: [evil, 'projects'], kind: evil, name: evil, role: evil, about: evil + '\n- ' + evil, location: evil, email: evil, phone: evil, showPhone: true, photo: 'images/x.png" onerror="alert(1)', links: [{ label: evil, url: 'javascript:alert(1)' }, { label: evil, url: 'https://a.b/' + evil }], skills: [evil], carry: [{ title: evil, about: evil }], projects: [{ title: evil, about: evil, tags: evil, link: 'data:text/html,x', video: 'https://youtu.be/' + evil }], work: [{ title: evil, place: evil, dates: evil, about: evil }], education: [{ title: evil }], certificates: [{ title: evil, by: evil, link: ' javascript:alert(1)' }] };
const light = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = { darwaza: ['ink p', 'soft p', 'i1 a1', 'i2 a2', 'i3 a3', 'a1 p', 'a2 p', 'a3 p'], udaan: ['ink b1', 'ink b2', 'ink b3', 'soft b1', 'soft b2', 'soft b3', '#ffffff pi', '#ffffff pop'], saaf: ['ink bg', 'soft bg', 'bg pop', 'ink tint', 'acci acc'], raat: ['ink bg', 'soft bg', 'soft deep', 'b bg', 'deep a'], poster: ['ink bg', 'ink c1', 'c2i c2', 'ink c3'], khidki: ['ink paper', 'ink tint', '#ffffff pop'], safar: ['ink bg', 'soft bg', 'signi sign', '#ffffff train', 'sign board'], bunai: ['ink bg', 'soft bg', 'thread bg', 'ink tint'] };

ok(A.looks.length === 8, 'there are eight looks');
for (const l of A.looks) {
  ok(l.fonts.every((f) => A.fonts[f]?.length), `${l.id}: fonts are in the repository`);
  try { new Function('still', l.js); ok(true); } catch (e) { ok(false, `${l.id}: script ${e.message}`); }
  for (const c of l.colours) {
    for (const p of pairs[l.id]) { const [a, b] = p.split(' ').map((k) => (k[0] === '#' ? k : c.vars[k])); const r = contrast(a, b); ok(r >= 4.5, `${l.id} ${c.id}: ${p} is hard to read (${r.toFixed(2)})`); }
    const page = A.render(hostile, l.id, c.id);
    ok(!page.includes('<script>alert') && !page.includes('<img src=x'), `${l.id}: typed text cannot become code`);
    ok(!/(href|src)="\s*(javascript|data):/i.test(page), `${l.id}: dangerous links are removed`);
  }
  const full = { kind: 'creator', name: 'Asha Rao', role: 'I photograph weddings', about: 'One line.\nTwo lines.', location: 'Goa', email: 'a@b.in', links: [{ label: 'Insta', url: 'https://a.in' }], skills: ['Light', 'Colour'], titles: { projects: 'Weddings' }, closing: 'Tell me your date', order: ['projects', 'prices'],
    carry: [{ title: 'Calm', about: 'In a crowd' }], projects: [{ title: 'By the river', about: 'Thirty guests', tags: 'Sunset, Film', images: ['images/1.jpg', 'images/2.jpg'], link: 'https://b.in', linkText: 'See all of them' }], work: [{ title: 'Assistant', place: 'A studio', dates: '2024', about: '- Held lamps' }], education: [{ title: 'Diploma', place: 'A school', dates: '2023' }], certificates: [{ title: 'Colour course', by: 'A lab' }],
    sections: [{ title: 'Prices', about: 'For two hours', items: [{ title: 'Small day', about: 'Up to 50 people', note: 'From 9,000' }] }] };
  const whole = A.render(full, l.id);
  ok(!lost(full, whole).length, `${l.id}: every fact reaches the page (${lost(full, whole).join(' | ')})`);
  for (const t of ['>Weddings<', '>Prices<', 'See all of them', 'class="strip"']) ok(whole.includes(t), `${l.id}: shows ${t}`);
  ok(whole.indexOf('>Weddings<') < whole.indexOf('>Prices<'), `${l.id}: follows their own order`);
  const plain = A.render({ name: 'Asha' }, l.id);
  ok(!/undefined|\[object|NaN|>null</.test(plain), `${l.id}: works with only a name`);
  ok(!/https?:\/\/fonts\.|<script[^>]+src/.test(plain), `${l.id}: asks no other server for anything`);
  ok(!A.render({ name: 'Asha', phone: '+91 98' }, l.id).includes('+91 98'), `${l.id}: phone stays hidden without a yes`);
  ok((A.render({ name: 'Asha' }, l.id).match(/<h1/g) || []).length === 1, `${l.id}: one main heading`);
}
const order = (kind) => { const p = A.render({ kind, name: 'A', about: 'q', carry: [{ title: 'q' }], projects: [{ title: 'q' }], work: [{ title: 'q' }] }, 'saaf'); return [...p.matchAll(/<section id="(\w+)"/g)].map((m) => m[1]).join(' '); };
ok(order('creator').startsWith('projects'), 'creators lead with work');
ok(order('switcher').startsWith('about carry projects work'), 'career switchers lead with what they bring');
const shop = { kind: 'business', name: 'Asha Stores', phone: '+91 98765 43210', showPhone: true, whatsapp: true, address: 'Main Road\nOpposite the bank', hours: '8 to 8:30\nFriday closed 1 to 2:30', map: 'https://maps.google.com/?q=a', certificates: [{ title: 'Licence', by: 'City', dates: '2024' }] };
for (const l of A.looks) {
  const p = A.render(shop, l.id);
  ok(!lost(shop, p).length, l.id + ': a shop shows everything (' + lost(shop, p).join(' | ') + ')');
  for (const t of ['Opposite the bank', 'Friday closed 1 to 2:30', 'https://wa.me/919876543210', 'maps.google.com', 'City, 2024']) ok(p.includes(t), l.id + ': a shop shows ' + t);
  ok(!A.render({ ...shop, showPhone: false }, l.id).includes('9876543210'), l.id + ': no WhatsApp without a yes to the number');
}
ok(A.h.wa(A.clean(shop), 'Hi & bye') === 'https://wa.me/919876543210?text=Hi%20%26%20bye', 'writes a WhatsApp message');
ok((A.h.full(A.clean({ projects: [{ title: evil, images: ['images/1.jpg', 'images/2.jpg'] }] }).projects[0]).match(/<figure/g) || []).length === 2, 'shows full pictures');
ok(!A.h.full(A.clean({ projects: [{ title: evil, images: ['images/1.jpg'] }] }).projects[0]).includes('<script>'), 'full pictures are safe');

const dir = mkdtempSync(join(tmpdir(), 'living test '));
const run = (...a) => spawnSync(process.execPath, [tool, dir, ...a], { encoding: 'utf8' });
try {
  ok(run('--look', 'raat').status === 1, 'stops without profile.json');
  writeFileSync(join(dir, 'profile.json'), '{ "name": ');
  ok(/mistake/.test(run('--look', 'raat').stderr), 'explains a broken profile.json');
  writeFileSync(join(dir, 'me photo.png'), 'x');
  writeFileSync(join(dir, 'own.css'), '.mine{color:red}');
  writeFileSync(join(dir, 'profile.json'), JSON.stringify({ name: 'Asha', photo: 'me photo.png', about: 'TODO', projects: [{ title: 'P', image: 'none.png', link: 'javascript:1' }] }));
  const r = run('--look', 'raat', '--colour', 'ruby');
  const page = readFileSync(join(dir, 'site', 'index.html'), 'utf8');
  ok(r.status === 0 && page.includes('images/1.png') && existsSync(join(dir, 'site', 'images', '1.png')), 'copies the photo');
  ok(/none\.png/.test(r.stdout) && /placeholder/.test(r.stdout) && /no way to contact/.test(r.stdout) && /javascript:1/.test(r.stdout), 'says what to look at');
  ok(page.includes('.mine{color:red}'), 'adds the personal styles');
  for (const f of page.matchAll(/url\((fonts\/[^)]+)\)/g)) ok(existsSync(join(dir, 'site', f[1])), 'font is there: ' + f[1]);
  ok(run('--look', 'raat', '--colour', 'nope').status === 1, 'refuses an unknown colour');
  ok(run('--choose').status === 0 && readdirSync(join(dir, 'choose')).filter((f) => /-\w+\.html$/.test(f)).length === 32, 'makes 32 pages to choose from');

  // A look made only for one person
  const look = readFileSync(join(root, 'examples', 'own-look', 'look.js'), 'utf8');
  const tryLook = (code, ...a) => { writeFileSync(join(dir, 'look.js'), code); return run(...a); };
  writeFileSync(join(dir, 'profile.json'), JSON.stringify({ name: 'Asha', about: 'I am passionate', kind: 'plumber', services: ['x'], order: ['prices'], email: 'a@b.in' }));
  const own = tryLook(look);
  ok(own.status === 0 && readFileSync(join(dir, 'site', 'index.html'), 'utf8').includes('look-tiffin'), 'uses the own look by itself');
  for (const w of ['"services" is not a field', '"plumber" is not a kind', '"order" names "prices"', 'passionate']) ok(own.stdout.includes(w), 'warns: ' + w);
  ok(!/Hard to read|not on the page:/.test(own.stdout), 'the sample look is readable and complete');
  ok(tryLook(look, '--odd').status === 0 && ['long', 'few', 'name'].every((x) => existsSync(join(dir, 'odd', x + '.html'))), 'makes the odd pages');
  ok(tryLook(look, '--choose').status === 0 && existsSync(join(dir, 'choose', 'tiffin-nimbu.html')) && existsSync(join(dir, 'choose', 'raat-ruby.html')), 'own look is offered beside the ready ones');
  const refuse = (from, to, say) => { ok(look.includes(from), 'test text exists: ' + from); const r = tryLook(look.replace(from, to)); ok(r.status === 1 && r.stderr.includes(say), `stops when it ${say}: ${r.stderr || r.stdout}`); };
  refuse('${h.e(d.role)}', '${d.role}', 'puts typed text');
  refuse("id: 'tiffin'", "id: 'raat'", 'already a look');
  refuse("fonts: ['Anek Latin']", "fonts: ['Comic']", 'uses the font Comic');
  refuse('<h1>', '<h1>x</h1><h1>', 'exactly one h1');
  refuse('body{background', 'body{background:url(https://x.in/a.png);color', 'another website');
  refuse('body(d, h) {', 'body(d, h) { nope();', 'cannot draw');
  ok(/Hard to read: ink t1/.test(tryLook(look.replace("t1: '#ff5a4d'", "t1: '#1a1550'")).stdout), 'finds text that is hard to read');
  writeFileSync(join(dir, 'profile.json'), JSON.stringify({ name: 'Asha', email: 'a@b.in', certificates: [{ title: 'First aid' }] }));
  ok(/not on the page: First aid/.test(tryLook(look.replace('certificates: d.certificates', 'other: d.certificates')).stdout), 'finds a forgotten fact');
} finally { rmSync(dir, { recursive: true, force: true }); }

const guide = readFileSync(join(root, 'living-portfolio', 'guides', 'profile.md'), 'utf8');
for (const l of A.looks) for (const c of l.colours) ok(guide.includes('`' + c.id + '`'), `guide lists ${l.id} ${c.id}`);
ok(readFileSync(join(root, 'examples', 'samples.js'), 'utf8').includes('Living.fonts = ' + JSON.stringify(A.fonts)), 'the front page knows the fonts');
console.log(bad ? `${bad} failed, ${good} passed` : `All ${good} checks passed`);
process.exit(bad ? 1 : 0);
