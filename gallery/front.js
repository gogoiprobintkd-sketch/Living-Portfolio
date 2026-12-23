// The front page. While you scroll, Probin leaves his resume and walks through the worlds of seven portfolios.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), part = (v, a, b) => clamp((v - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t), back = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const random = ((n) => () => ((n = (n * 16807) % 2147483647) / 2147483647))(41);
document.documentElement.classList.add('js');
const full = (s, fit = 'xMidYMax') => `<svg class="full" viewBox="0 0 1440 900" preserveAspectRatio="${fit} slice">${s}</svg>`;
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const WAKE = 1.7;

// ---- the worlds: what is behind him, what is in front of him, and how it moves (q goes from 0 to 1 while a world is on)
const tent = (x, w, h, c) => `<path fill="${c}" d="M${x} 900V${900 - h * .5}Q${x + w * .4} ${900 - h * .62} ${x + w / 2} ${900 - h}Q${x + w * .6} ${900 - h * .62} ${x + w} ${900 - h * .5}V900Z"/><path fill="#ffb81c" d="M${x + w / 2} ${900 - h - 34}l36 14-36 14z"/>`;
const bulbs = (y, sag, n) => each(n, (i) => { const u = i / (n - 1); return `<circle class="bulb" cx="${u * 1440}" cy="${y + Math.sin(u * Math.PI * 3) ** 2 * sag}" r="9" fill="${['#ffe08a', '#ff7ab8', '#fff6d8'][i % 3]}"/>`; });
const balloon = (x, y, c) => `<g class="balloon" data-x="${x}" data-y="${y}"><path d="M0 62q10 40-4 90" stroke="#ffe9c0" stroke-width="3" fill="none"/><path fill="${c}" d="M0-58c36 0 50 28 50 56 0 34-30 56-44 62l6 8h-24l6-8c-14-6-44-28-44-62 0-28 14-56 50-56z"/><path d="M-26-20q6-22 22-26" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/></g>`;
const flower = (x, y, c) => `<g class="flower" data-x="${x}" data-y="${y}">${each(5, (i) => `<ellipse rx="13" ry="24" cy="-22" transform="rotate(${i * 72})" fill="${c}"/>`)}<circle r="10" fill="#ffd54a"/></g>`;
const boat = (x) => `<g class="boat" data-x="${x}"><path fill="#3a1530" d="M-120 0q120 44 240 0q-14 46-70 46h-100q-56 0-70-46z"/>${each(3, (i) => `<g transform="translate(${i * 62 - 62})"><path fill="${['#ffd54a', '#ff7f6b', '#c9f2ea'][i]}" d="M-20 12q0-46 20-46t20 46z"/><circle cy="-48" r="15" fill="#5b2a1c"/></g>`)}<path stroke="#ffe3b0" stroke-width="6" stroke-linecap="round" d="M-92-46L-140 60M70-46L30 62"/></g>`;
const palm = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)" fill="#03262f"><path d="M-9 400Q-34 180 0 0L14 0Q-2 190 22 400Z"/>${each(7, (i) => `<path transform="rotate(${i * 30 - 180})" d="M0 0Q90-50 190 26Q90-8 0 0Z"/>`)}</g>`;
const can = (x, c) => `<g transform="translate(${x} 772)"><path d="M-46-70Q0-150 46-70" stroke="#dfe7ea" stroke-width="6" fill="none"/><path fill="#c3ced3" d="M-56-72H56V60H-56Z"/><path fill="${c}" d="M-56-34H56V34H-56Z"/><path fill="${c}" d="M-62-84H62V-66H30V-30Q22-18 14-30V-66H-62Z"/></g>`;

const WORLDS = [
  { id: 'probin', shirt: '#c4162a', title: 'Probin got an evening fair', text: 'His films play in a tent, his animation styles ride a giant wheel, and his skills are balloons to pop. One skill made all seven sites here. No two look alike.', link: 'examples/probin/site/index.html', go: 'Walk into the fair', cover: '#3a0a45',
    back: `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#3a0a45"/><stop offset=".5" stop-color="#d0213f"/><stop offset="1" stop-color="#ff9a1f"/></linearGradient></defs><path fill="url(#dusk)" d="M0 0H1440V900H0Z"/><g class="wheel" fill="none" stroke="#ffc94a" stroke-width="7"><circle r="300"/><circle r="250"/>${each(12, (i) => `<path d="M0 0V-300" transform="rotate(${i * 30})"/>`)}${each(12, (i) => `<circle r="26" fill="${['#ffe08a', '#ff4f8b', '#4bd6c8'][i % 3]}" stroke="none" cx="${300 * Math.sin(i * Math.PI / 6)}" cy="${-300 * Math.cos(i * Math.PI / 6)}"/>`)}</g>${tent(20, 380, 300, '#6d0a2a')}${tent(1060, 360, 280, '#6d0a2a')}</svg>`,
    front: full(`${bulbs(92, 28, 34)}${balloon(1100, 760, '#ff2f4e')}${balloon(1010, 900, '#ff9a1f')}${balloon(560, 1180, '#e0459b')}${balloon(930, 1320, '#ffd54a')}<path fill="#ffb81c" d="M0 838H1440V900H0Z"/>${each(36, (i) => `<path fill="#c4162a" d="M${i * 40} 900l20-52 20 52z"/>`)}`),
    enter(r, f) { f.style.clipPath = `inset(${(1 - ease(r)) * 100}% 0 0 0)`; f.style.webkitClipPath = f.style.clipPath; },
    move(q, b, f, t) { $('.wheel', b).setAttribute('transform', `translate(720 430) rotate(${q * 80 + t * 4})`); $$('.balloon', f).forEach((g, i) => g.setAttribute('transform', `translate(${+g.dataset.x + Math.sin(t + i) * 10} ${g.dataset.y - q * 760})`)); } },
  { id: 'tailor', shirt: '#ffbf1f', title: 'A tailor got a sewing machine', text: 'Turn the wheel, and it sews one flower for every year of the shop. Customers design a blouse and send it on WhatsApp.', link: 'examples/people/tailor/site/index.html', go: 'Turn the wheel', cover: '#c2105c',
    back: `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice"><path fill="#c2105c" d="M0 0H1440V900H0Z"/>${each(9, (i) => each(6, (j) => `<circle cx="${i * 180 + (j % 2) * 90}" cy="${j * 170 + 40}" r="17" fill="#e23b7f"/>`))}</svg>`,
    front: full(`<path fill="#ffbf1f" d="M0 806H1440V900H0Z"/><path stroke="#c2105c" stroke-width="5" stroke-dasharray="20 14" d="M0 820H1440M0 888H1440"/>${each(17, (i) => flower(45 + i * 84, 854, i % 2 ? '#c2105c' : '#00706b'))}`),
    enter(r, f, b) { const c = `inset(0 ${(1 - ease(r)) * 100}% 0 0)`; b.style.clipPath = f.style.clipPath = c; },
    move(q, b, f) { $$('.flower', f).forEach((g, i) => g.setAttribute('transform', `translate(${g.dataset.x} ${g.dataset.y}) scale(${Math.max(0, back(part(q, .1 + i * .045, .25 + i * .045)))}) rotate(${i * 20})`)); } },
  { id: 'nurse', shirt: '#19a89d', title: 'A nurse got a calm river', text: 'Each lily leaf is a bed in her ICU. The 14 nurses she trained row behind her. Hospitals find her registration first.', link: 'examples/people/nurse/site/index.html', go: 'Touch the water', cover: '#06323d',
    back: `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="dawn" x2="0" y2="1"><stop stop-color="#06323d"/><stop offset=".55" stop-color="#1c7f86"/><stop offset=".9" stop-color="#ff9d7a"/></linearGradient></defs><path fill="url(#dawn)" d="M0 0H1440V900H0Z"/><circle class="sun" cx="720" r="215" fill="#ffd166"/><path fill="#0b4750" d="M0 700Q300 610 620 690T1200 670T1440 690V900H0Z"/>${palm(170, 330, 1)}${palm(1290, 300, -1)}</svg>`,
    front: full(`<path class="wave" fill="#0f6d78"/>${boat(0)}${boat(620)}<path class="wave" fill="#0a4f5b"/><g class="leaves">${each(9, (i) => `<g transform="translate(${i * 190 + 40} ${850 + (i % 2) * 26})"><path fill="#38b583" d="M0 0L70-8A72 22 0 1 0 66 9Z"/>${i % 3 ? '' : '<path fill="#ff8fc4" d="M-18-8Q-34-40 0-52Q34-40 18-8Z"/>'}</g>`)}</g>`),
    enter(r, f, b) { b.style.clipPath = `inset(${(1 - ease(r)) * 100}% 0 0 0)`; f.style.transform = `translateY(${(1 - ease(r)) * 40}%)`; },
    move(q, b, f, t) { $('.sun', b).setAttribute('cy', mix(700, 470, ease(part(q, .1, .8)))); $$('.wave', f).forEach((w, k) => { let d = 'M0 900'; for (let x = 0; x <= 1440; x += 40) d += `L${x} ${(k ? 800 : 715) + Math.sin(x / 95 + t * (k ? 1.1 : .7) + k * 2) * 9}`; w.setAttribute('d', d + 'L1440 900Z'); }); $$('.boat', f).forEach((g, i) => g.setAttribute('transform', `translate(${+g.dataset.x + q * 780 - 60} ${738 + Math.sin(t * .9 + i * 2) * 5})`)); $('.leaves', f).setAttribute('transform', `translate(${-q * 90} ${Math.sin(t) * 4})`); } },
  { id: 'school', shirt: '#e5402f', title: 'A school leaver got a beast of notes', text: '“I have literally nothing to put,” she wrote. 300 cups of tea and 41 books later, her sticky notes became the site.', link: 'examples/people/school/site/index.html', go: 'Meet the beast', cover: '#0b5a4a',
    back: `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice"><path fill="#0b5a4a" d="M0 0H1440V900H0Z"/>${each(4, (j) => each(48, (i) => { const h = 120 + ((i * 37 + j * 53) % 60); return `<path fill="${['#127a64', '#0a4a3d', '#1a9077', '#0f6a57'][(i * 3 + j) % 4]}" d="M${i * 30 + 2} ${(j + 1) * 225 - 14}v${-h}h25v${h}z"/>`; }) + `<path fill="#073b31" d="M0 ${(j + 1) * 225 - 14}H1440v14H0z"/>`)}</svg>`,
    front: '', notes: true, hold: .5,
    enter() {}, move(q, b, f, t) { placeNotes(q, t); } },
  { id: 'hardware', shirt: '#ffcf24', title: 'A shop got its own shutter', text: 'It opens and closes with the shop’s hours. Water runs down the page through the pipes, and the order goes out on WhatsApp.', link: 'examples/people/hardware/site/index.html', go: 'Open the shop', cover: '#003f47',
    back: `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice"><path fill="#00616a" d="M0 0H1440V900H0Z"/><g fill="none" stroke-linejoin="round"><path stroke="#d06a25" stroke-width="54" d="M-20 250H330V560H-20M1460 210H1120V520H1460"/><path stroke="#f08a3c" stroke-width="16" d="M-20 240H340V570H-20M1460 200H1110V530H1460"/></g><g fill="#a94f16"><path d="M210 214h30v72h-30zM294 400h72v30h-72zM1084 360h72v30h-72zM1230 174h30v72h-30z"/></g></svg>`,
    front: full(`<path fill="#7a3d14" d="M0 822H1440V900H0Z"/><path fill="#a35722" d="M0 822H1440V838H0Z"/>${can(110, '#e5402f')}${can(270, '#ffcf24')}${can(610, '#19a89d')}${can(1180, '#19a89d')}${can(1340, '#ff5fa2')}`) + '<div class="shutter"><b>ALI HARDWARE</b></div>', hold: .5,
    enter(r, f) { const s = $('.shutter', f), y = r < .5 ? mix(-104, 0, ease(r * 2)) : mix(0, -96, ease(r * 2 - 1)); s.style.transform = `translateY(${y}%)`; $('svg', f).style.visibility = r < .5 ? 'hidden' : 'inherit'; }, move() {} },
  { id: 'accountant', shirt: '#0b5a38', dark: true, title: 'An accountant got a pen', text: 'It draws his best result: month-end closing used to take 12 days, and now it takes 4. Press any day to compare.', link: 'examples/people/accountant/site/index.html', go: 'Follow the pen', cover: '#d3f0dc',
    back: `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice"><path fill="#d3f0dc" d="M0 0H1440V900H0Z"/><path stroke="#9fd3b1" stroke-width="3" d="${each(17, (i) => `M0 ${i * 54 + 20}H1440`)}"/><path stroke="#e5402f" stroke-width="4" d="M96 0V900M108 0V900"/></svg>`,
    front: full(`<g fill="none" stroke-linecap="round" stroke-width="15"><path stroke="#1b2f8f" class="line" pathLength="1" d="M540 738C600 720 650 760 700 742S760 730 790 740"/><path stroke="#e5402f" class="line" pathLength="1" d="M540 826C570 816 590 834 622 824"/></g><g font-family="Anybody" font-weight="850" font-size="31"><g class="tag"><rect x="762" y="668" width="156" height="50" rx="25" fill="#1b2f8f"/><text x="840" y="704" text-anchor="middle" fill="#fff">12 days</text></g><g class="tag"><rect x="652" y="800" width="126" height="50" rx="25" fill="#e5402f"/><text x="715" y="836" text-anchor="middle" fill="#fff">4 days</text></g></g><g class="pen"><path fill="#ffc94a" d="M0 0L44-20L72 6L30 40Z" transform="rotate(-62) translate(0 -8)"/><path fill="#b4551a" d="M34-46L60-26L250-280Q240-318 206-306Z"/><path fill="#ffc94a" d="M96-128l26 20 14-18-26-20z"/></g>`),
    enter(r, f, b) { const x = `translateX(${(1 - ease(r)) * 100}%)`; b.style.transform = f.style.transform = x; },
    move(q, b, f) { const l = $$('.line', f), p = [part(q, .3, .58), part(q, .64, .78)], k = p[1] > 0 ? 1 : 0; l.forEach((x, i) => { x.style.strokeDasharray = 1; x.style.strokeDashoffset = 1 - p[i]; x.style.opacity = p[i] ? 1 : 0; $$('.tag', f)[i].style.opacity = p[i] >= 1 ? 1 : 0; }); const a = l[k].getPointAtLength(l[k].getTotalLength() * p[k]); $('.pen', f).style.opacity = q > .28 ? 1 : 0; $('.pen', f).setAttribute('transform', `translate(${a.x} ${a.y}) rotate(38) scale(.8)`); } },
  { id: 'callcentre', shirt: '#eef1ff', title: 'A call centre worker got a switch', text: 'His interview was the next day, so he took a ready look. One touch is only his: a switch that brings the 12 computers he set up online.', link: 'examples/people/callcentre/site/index.html', go: 'Press the switch', cover: '#1c3dff',
    back: `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice"><path fill="#1c3dff" d="M0 0H1440V900H0Z"/>${each(12, (i) => { const x = 60 + (i % 4) * 340, y = 110 + Math.floor(i / 4) * 245; return `<g class="pc" transform="translate(${x} ${y})"><path fill="#0f1f9c" d="M0 0h290v176H0zM120 176h50v26h40v14H80v-14h40z"/><path class="glow" fill="#ffd12e" d="M14 14h262v148H14z"/><path class="glow" stroke="#1c3dff" stroke-width="16" stroke-linecap="round" fill="none" d="M100 88q45-42 90 0M122 112q23-20 46 0M145 134v.1"/></g>`; })}</svg>`,
    front: '', enter(r, f, b) { b.style.clipPath = `circle(${ease(r) * 125}% at 50% 60%)`; }, move(q, b) { $$('.pc', b).forEach((g, i) => $$('.glow', g).forEach((x) => (x.style.opacity = q > .26 + ((i * 5) % 12) * .04 ? 1 : 0))); } },
  { id: 'inside', shirt: '#7a2be0', dark: true, title: 'All of this is in the folder', text: 'Guides that help your AI ask, plan and find words. Eight ready looks and rules for new ones. A camera that checks phone and computer. Every sample you just saw.', link: 'https://github.com/gogoiprobintkd-sketch/Living-Portfolio', go: 'Look inside', cover: '#ffb81c',
    back: '<div class="burst" style="--x:50%;--y:70%;--r:150%"></div>', front: '',
    pops: ['8 ready looks', '7 guides', '32 colour mixes', 'Test camera', 'Design rules', 'Fonts included', 'Full samples', 'Help to go online'],
    enter(r, f, b) { b.style.clipPath = `circle(${ease(r) * 125}% at 50% 100%)`; },
    move(q, b, f, t) { $('.folder', f).style.transform = `translate(-50%,${mix(110, 0, ease(part(q, .05, .3)))}%)`; const w = innerWidth, h = innerHeight, phone = w < 861; $$('.pop', f).forEach((p, i) => { const u = back(part(q, .26 + i * .04, .46 + i * .04)), side = i % 2 ? 1 : -1, row = Math.floor(i / 2); const x = phone ? side * w * .225 : w * (side < 0 ? .235 : .385) + (row % 2) * w * .018, y = phone ? h * (.725 + row * .051) : h * (side < 0 ? .2 : .26) + h * row * .15; p.style.transform = `translate(calc(-50% + ${x * u}px),${mix(h * .86, y, u) + Math.sin(t + i) * 4}px) rotate(${side * (4 - row) * (phone ? .5 : 1.6)}deg) scale(${clamp(u, 0, 1.1)})`; p.style.visibility = u > .02 ? 'inherit' : 'hidden'; }); } },
];
const LAST = WAKE + WORLDS.length;

// ---- put the worlds on the page
const show = $('.show'), pin = $('.pin', show), backs = $('.backs'), fronts = $('.fronts'), person = $('.person'), sheet = $('.sheet'), slot = $('.slot'), hello = $('.hello'), stitch = $('.stitch'), needle = $('.needle'), thread = $('.thread');
backs.innerHTML = `<div class="burst" id="burst"></div>${WORLDS.map((w) => `<div class="back" style="--cover:${w.cover};background:${w.cover}">${w.back}</div>`).join('')}`;
fronts.innerHTML = WORLDS.map((w) => `<div class="front">${w.front}${w.pops ? `${w.pops.map((p) => `<div class="pop">${p}</div>`).join('')}<div class="folder"></div>` : ''}</div>`).join('');
$('.stories').innerHTML = WORLDS.map((w) => `<article class="story${w.dark ? ' dark' : ''}"><div class="text"><h2>${w.title}</h2><p>${w.text}</p></div><a class="shot${w.pops ? ' plain' : ''}" href="${w.link}">${w.id === 'inside' ? '' : `<img src="images/people/${w.id}.jpg" width="960" height="600" alt="" loading="lazy">`}<span>${w.go}</span></a></article>`).join('');
const B = $$('.back'), F = $$('.front'), S = $$('.story');
$('.lines').innerHTML = [['big', 38, 8, 'Probin'], ['', 38, 17, 'Curious digital asset creator'], ['', 38, 22, 'YouTube  |  Instagram  |  GitHub'], ['b', 8, 36, 'OBJECTIVE'], ['', 8, 40.5, 'To work in a good company where I can use my skills.'], ['b', 8, 50, 'WORK'], ['', 8, 54.5, 'Made a 20 minute film about Birsa Munda.'], ['', 8, 59, 'Made 15 animation styles.'], ['', 8, 63.5, 'Made Vibe Co-Driver.'], ['b', 8, 73, 'SKILLS'], ['', 8, 77.5, 'Scripts, research, animation, editing.'], ['', 8, 82, 'Hard working. Team player.']].map(([k, x, y, s]) => `<${k === 'b' ? 'b' : 'i'} class="${k}" style="left:${x}%;top:${y}%" data-a="${random() * 2 - 1}" data-b="${random()}">${s}</${k === 'b' ? 'b' : 'i'}>`).join('');

// ---- sticky notes: they cover everything, then most of them fall
let notes = [];
function makeNotes() {
  const f = F[3], w = pin.clientWidth, h = pin.clientHeight, s = Math.max(92, Math.min(150, w / 9)), step = s * .74, words = ['tea, 300 cups', '41 books', 'Maths notes for 6 friends', 'little brother, homework', 'school fest stall', 'free after 5', 'call Nani', 'learnt to bake', 'count the change'];
  f.replaceChildren(); notes = [];
  for (let y = -s * .3, j = 0; y < h; y += step, j++) for (let x = -s * .3 - (j % 2) * step / 2, i = 0; x < w; x += step, i++) {
    const n = document.createElement('div'); n.className = 'note'; n.textContent = (i * 5 + j * 3) % 4 ? '' : words[(i + j * 4) % words.length];
    n.style.cssText = `--s:${s}px;--c:${['#ffc93c', '#ffb41f', '#ffd966', '#ffa62b', '#ff9ac6', '#9be7d8'][Math.floor(random() ** 2 * 6)]}`;
    const cx = x + s / 2, cy = y + s / 2, mid = Math.abs(cx - w / 2), stays = cy > h * .87 || (mid < h * .3 && mid > h * .02 && cy > h * .74);
    f.append(n); notes.push({ n, x, y, a: random() * 26 - 13, d: random(), stays, side: cx < w / 2 ? -1 : 1 });
  }
}
function placeNotes(q, t) {
  const h = pin.clientHeight;
  for (const o of notes) {
    const come = part(q, o.d * .16, o.d * .16 + .1), go = o.stays ? 0 : part(q, .28 + o.d * .14, .46 + o.d * .14), e = 1 - (1 - come) ** 3;
    o.n.style.visibility = come > 0 && go < 1 ? 'inherit' : 'hidden';
    o.n.style.transform = `translate(${o.x + o.side * go * go * 160}px,${mix(-h * .5, o.y, e) + go * go * h * 1.3}px) rotate(${o.a + (1 - e) * 120 * o.side + go * 90 * o.side + (o.stays ? Math.sin(t * 1.3 + o.d * 9) * 1.5 : 0)}deg)`;
  }
}

// ---- one picture of the big scene for the place you have scrolled to
let size, home, box, threadLength = thread.getTotalLength(), shown = -1;
function measure() {
  const w = pin.clientWidth, h = pin.clientHeight, phone = w < 861;
  const old = sheet.style.transform; sheet.style.transform = 'none';
  const p = pin.getBoundingClientRect(), s = slot.getBoundingClientRect(); sheet.style.transform = old;
  box = { x: s.left - p.left, y: s.top - p.top, k: s.width / 900 };
  const tall = phone ? Math.min(h * .6, w * 1.42) : Math.min(h * .84, w * .62);
  home = { x: w / 2 - tall * .375, y: h - tall + 2, k: tall / 1200 }; size = { w, h, phone }; makeNotes();
}
function draw(time) {
  const seconds = still ? 0 : time / 1000, r = show.getBoundingClientRect();
  if (r.bottom < 0) return;
  const t = clamp(-r.top / (r.height - innerHeight)) * LAST, { w, h } = size;
  // waking up
  const out = ease(part(t, .12, .95)), nap = still ? 0 : Math.sin(seconds * 1.6) * .006 * (1 - out);
  const x = mix(box.x, home.x, out), y = mix(box.y, home.y, out) - Math.sin(out * Math.PI) * h * .12 - (size.phone ? ease(part(t, LAST - 1.1, LAST - .85)) * h * .1 : 0), k = mix(box.k, home.k, out);
  person.style.transform = `translate(${x}px,${y}px) scale(${k}) rotate(${Math.sin(out * Math.PI) * 7}deg)`;
  $('img', person).style.filter = out < 1 ? `grayscale(${1 - out}) contrast(${.75 + out * .25})` : 'none';
  $('.shirt', person).style.opacity = part(t, .7, 1);
  sheet.style.transform = `translateY(${ease(part(t, .55, 1.25)) * h * 1.3}px) rotate(${ease(part(t, .3, 1.2)) * -24}deg) scaleY(${1 + nap})`; sheet.style.visibility = t > 1.25 ? 'hidden' : 'visible';
  $$('.lines > *').forEach((l) => { const u = part(t, .12 + l.dataset.b * .25, .75 + l.dataset.b * .3); l.style.transform = `translate(${l.dataset.a * u * w * .5}px,${-u * u * h * .75}px) rotate(${l.dataset.a * u * 80}deg) scale(${1 + u * 1.4})`; l.style.color = u > .02 ? ['#ffb81c', '#ff5fa2', '#fff', '#7ff0dc'][Math.floor(l.dataset.b * 4)] : ''; });
  const burst = $('#burst'); burst.style.setProperty('--x', `${x + 450 * k}px`); burst.style.setProperty('--y', `${y + 560 * k}px`); burst.style.setProperty('--r', `${ease(part(t, .5, 1.35)) * Math.hypot(w, h) * 1.05}px`);
  const bye = part(t, .6, .95); hello.style.opacity = 1 - bye; hello.style.visibility = bye >= 1 ? 'hidden' : 'visible'; hello.style.setProperty('--w', `${mix(66, 135, Math.max(still ? 1 : 0, ease(part(t, 0, .45))))}%`);
  // the worlds
  const place = t - WAKE + .3, now = clamp(Math.floor(place), -1, WORLDS.length - 1), q = place - now;
  WORLDS.forEach((o, i) => {
    const on = i === now, before = i === now - 1, r2 = on ? part(q, 0, .3) : 1, hold = o.hold || 0;
    // An old front stays until the new world has covered it.
    B[i].style.visibility = (on && (o.notes ? q > .24 : r2 >= hold)) || (before && part(q, 0, .3) < 1) ? 'visible' : 'hidden';
    const next = WORLDS[i + 1], gone = before && (next.hold ? (next.notes ? q > .24 : part(q, 0, .3) >= .5) : part(q, 0, .3) > .5);
    F[i].style.visibility = on || (before && !gone) ? 'visible' : 'hidden';
    if (on) { o.enter(r2, F[i], B[i]); o.move(q, B[i], F[i], seconds); }
    else if (before && !gone) { o.enter(1, F[i], B[i]); o.move(1, B[i], F[i], seconds); }
  });
  const said = now < 0 || q > .24 ? now : q < .05 ? now - 1 : -2;
  if (said !== shown) { shown = said; S.forEach((s, i) => s.classList.toggle('on', i === said)); if (said !== -2) person.style.setProperty('--shirt', WORLDS[Math.max(0, said)].shirt); }
  // the tailor sews around him
  const sew = now === 1 ? part(q, .2, .85) : 0; stitch.style.visibility = sew > 0 ? 'visible' : 'hidden';
  if (sew) { $('.reveal').style.strokeDashoffset = 1 - sew; const a = thread.getPointAtLength(threadLength * sew); needle.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${40 + Math.sin(sew * 240) * 16})`); }
}

// ---- who it is for
const JOBS = [['Student', 'Your projects come first, not the jobs you have not had yet.'], ['Just out of school', 'Nothing to put? It asks what you have looked after, made or fixed. That counts.'], ['Job seeker', 'Experience first, quick to read, and one look prints as a clean resume.'], ['Career switcher', 'It shows what your old work gives to the new one.'], ['Office professional', 'Your best before-and-after becomes something people can try.'], ['Nurse or teacher', 'Registration and tests stand where a strict reader looks first.'], ['Photographer', 'Big pictures, very few words, and a clear way to book you.'], ['Creator', 'The work leads, and your YouTube videos play inside the site.'], ['Freelancer', 'Results, services, prices and how to begin.'], ['Shop owner', 'What you sell, when you are open, and orders on WhatsApp.']];
let chosen = false, job = -1;
const pick = (i) => { if (i === job) return; job = i; $$('.names button').forEach((b, j) => b.setAttribute('aria-pressed', i === j)); $('.lead').textContent = JOBS[i][1]; };
JOBS.forEach(([n], i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => { chosen = true; pick(i); }; $('.names').append(b); }); pick(0);
function drawWho() { if (chosen) return; const r = $('.names').getBoundingClientRect(); pick(Math.floor(clamp((innerHeight * .55 - r.top) / r.height, 0, .999) * JOBS.length)); }

// ---- the chat, and the message to copy
const seen = new IntersectionObserver((l) => l.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { rootMargin: '0px 0px -12% 0px' }); $$('.chat li').forEach((l) => seen.observe(l));
$('.say button').onclick = async (e) => { const b = e.target; try { await navigator.clipboard.writeText($('#say').textContent); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren($('#say')); b.textContent = 'Selected. Now copy it'; } setTimeout(() => (b.textContent = 'Copy the message'), 2500); };

// ---- a ready look with your own name. It loads only when you come near it.
const load = (src) => new Promise((yes, no) => { const s = document.createElement('script'); s.async = false; s.src = src; s.onload = yes; s.onerror = no; document.head.append(s); });
new IntersectionObserver(async ([e], me) => {
  if (!e.isIntersecting) return; me.disconnect();
  window.SAMPLES = {}; // All at once, but they run in this order.
  await Promise.all(['living-portfolio/engine/core.js', ...['darwaza', 'udaan', 'raat', 'poster', 'khidki', 'safar', 'bunai', 'saaf'].map((l) => `living-portfolio/engine/looks/${l}.js`), 'examples/samples.js'].map(load)); Living.fontBase = 'living-portfolio/engine/fonts/';
  let look = Living.looks[0], timer; const who = { darwaza: 'creator', udaan: 'student', poster: 'creator', khidki: 'student', safar: 'switcher', bunai: 'switcher' };
  const paint = () => { const d = { ...SAMPLES[who[look.id] || 'jobseeker'] }, n = $('#name').value.trim(); if (n) d.name = n; $('.frame iframe').srcdoc = Living.render(d, look.id, look.colours[0].id); $$('.looks button').forEach((b, i) => b.setAttribute('aria-pressed', Living.looks[i] === look)); };
  Living.looks.forEach((l) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l.name; b.title = l.line; b.onclick = () => { look = l; paint(); }; $('.looks').append(b); });
  $('#name').oninput = () => { clearTimeout(timer); timer = setTimeout(paint, 350); }; paint();
}, { rootMargin: '2500px' }).observe($('#try'));

// ---- the end: you leave one small portfolio, and many of them make a portrait
const end = $('.end'), canvas = $('canvas', end), pen = canvas.getContext('2d'), tiles = new Image(), first = new Image(), face = new Image(), shirt = new Image();
let cells = null, last = '';
tiles.src = 'gallery/tiles.webp'; first.src = 'images/people/probin.jpg'; face.src = 'gallery/probin.webp'; shirt.src = 'gallery/shirt.webp';
const ROWS = 88;
function readFace() {
  const c = document.createElement('canvas'), n = 190, phone = innerWidth < 861; c.width = n; c.height = ROWS; const g = c.getContext('2d', { willReadFrequently: true });
  g.fillStyle = '#ff2f7d'; g.fillRect(0, 0, n, ROWS); for (let i = 0; i < 28; i++) { g.fillStyle = i % 2 ? '#ff2f7d' : '#e0186c'; g.beginPath(); g.moveTo(n / 2, ROWS * .55); g.arc(n / 2, ROWS * .55, 160, i * Math.PI / 14, (i + 1) * Math.PI / 14); g.fill(); }
  const tall = ROWS * (phone ? .66 : .97), wide = tall * .75 / 1.6, foot = phone ? ROWS * .7 : ROWS; g.filter = 'saturate(1.35) contrast(1.12)'; g.drawImage(face, n / 2 - wide / 2, foot - tall, wide, tall); if (phone) { g.fillStyle = '#8f1520'; g.fillRect(n / 2 - wide / 2, foot - 1, wide, ROWS); }
  const d = g.getImageData(0, 0, n, ROWS).data; cells = { n, at: (i, j) => { const k = (j * n + i) * 4; return `rgb(${d[k]},${d[k + 1]},${d[k + 2]})`; } };
}
Promise.all([tiles, face, first].map((i) => i.decode())).then(() => { readFace(); last = ''; }).catch(() => {});
function drawEnd() {
  const r = end.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0 || !cells) return;
  const p = clamp(-r.top / (r.height - innerHeight)), w = canvas.clientWidth, h = canvas.clientHeight, s = Math.min(devicePixelRatio, 1.5), key = `${p.toFixed(4)} ${w} ${h}`; if (key === last) return; last = key;
  end.style.setProperty('--in', ease(part(p, .78, .95)));
  if (canvas.width !== Math.round(w * s) || canvas.height !== Math.round(h * s)) { canvas.width = Math.round(w * s); canvas.height = Math.round(h * s); }
  const small = Math.max(h / ROWS, w / cells.n / 1.6), big = Math.max(h, w / 1.6) * 1.02, u = ease(part(p, .02, .8)), c = big * (small / big) ** u; // c is the height of one tile
  const I = 95, J = 46, cx = mix(I + .5, cells.n / 2, u ** .6), cy = mix(J + .5, ROWS / 2 + .0, part(c, big, small * 1.01) ** 3), W = c * 1.6;
  const offY = mix(h / 2, h - (ROWS - cy) * small, part(u, .85, 1));
  const X = (i) => (w / 2 + (i - cx) * W) * s, Y = (j) => (offY + (j - cy) * c) * s, tint = mix(.0, .8, part(u, .25, .95));
  pen.globalAlpha = 1; pen.fillStyle = '#2b0a52'; pen.fillRect(0, 0, canvas.width, canvas.height);
  const i0 = Math.max(0, Math.floor(cx - w / 2 / W)), i1 = Math.min(cells.n - 1, Math.ceil(cx + w / 2 / W)), j0 = Math.max(0, Math.floor(cy - h / c)), j1 = Math.min(ROWS - 1, Math.ceil(cy + h / c));
  for (let j = j0; j <= j1; j++) { const y = Math.floor(Y(j)), y2 = Math.floor(Y(j + 1)); if (y2 < 0 || y > canvas.height) continue; for (let i = i0; i <= i1; i++) {
    const x = Math.floor(X(i)), x2 = Math.floor(X(i + 1)), one = i === I && j === J, k = (i * 7 + j * 11 + ((i * j) % 5)) % 15;
    pen.globalAlpha = 1; if (one && c > 60) pen.drawImage(first, x, y, x2 - x, y2 - y); else pen.drawImage(tiles, (k % 5) * 160 + 2, Math.floor(k / 5) * 100 + 2, 156, 96, x, y, x2 - x, y2 - y);
    if (tint) { pen.globalAlpha = tint; pen.fillStyle = cells.at(i, j); pen.fillRect(x, y, x2 - x, y2 - y); }
  } }
  pen.globalAlpha = 1;
}

measure(); addEventListener('resize', () => { measure(); if (cells) { readFace(); last = ''; } }); addEventListener('load', measure); document.fonts?.ready.then(measure);
requestAnimationFrame(function next(time) { if (!document.hidden) { draw(time); drawWho(); drawEnd(); } requestAnimationFrame(next); });
