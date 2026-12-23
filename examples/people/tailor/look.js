// A look made only for Shabnam Tailors: papa's black and gold hand machine, and the shop behind it.
// These facts are also in profile.json. If they change there, change them here too.
const SINCE = 2009;                    // the year the shop began: one flower for each year
const THIS_YEAR = new Date().getFullYear();
const OPEN = 10, CLOSE = 20, SHUT = 0; // 10 to 8, and Sunday (0) closed
const DAYS = ['Ravivaar', 'Somvaar', 'Mangalvaar', 'Budhvaar', 'Guruvaar', 'Shukravaar', 'Shanivaar'];
const SHORT = ['Ravi', 'Som', 'Mangal', 'Budh', 'Guru', 'Shukra', 'Shani'];
const NECKS = [['gol', 'Gol'], ['v', 'V'], ['chaukor', 'Chaukor'], ['boat', 'Boat'], ['dil', 'Dil']];
const SLEEVES = [['0', 'Bina baazu'], ['.34', 'Chhoti'], ['.62', 'Kohni tak'], ['1', 'Poori']];
const CLOTHS = [['#d3125f', 'Rani'], ['#0a7a83', 'Mor'], ['#b3121d', 'Laal'], ['#5b2a86', 'Jamuni'], ['#1c6b3a', 'Hara'], ['#1d3f9c', 'Neela']];
const WHEN = ['3 din me', '1 din me, ₹100 extra'], WHERE = ['Dukaan par', 'Ghar par, Phool Gali ke paas'];

// The drawings. The page and the script use the same functions, so they never disagree.
const draw = {
  neck: function (k) {
    return { gol: 'C144 150 256 150 256 60', v: 'L200 168 256 60', chaukor: 'L150 136 250 136 256 60', boat: 'Q200 104 256 60', dil: 'L149 124C160 98 190 106 200 146C210 106 240 98 251 124L256 60' }[k];
  },
  body: function (n) { return 'M144 60' + n + 'L318 86C296 122 292 156 302 190C292 232 290 270 292 326Q200 344 108 326C110 270 108 232 98 190C108 156 104 122 82 86Z'; },
  sleeve: function (t) {
    if (t < .02) return '';
    var k = Math.max(0, (t - .3) / .7), a = 82 - 60 * t, b = 86 + 250 * t, c = 98 - 34 * k, e = 190 + 158 * k;
    return 'M82 86L' + a + ' ' + b + 'L' + c + ' ' + e + 'L98 190C108 156 104 122 82 86Z';
  },
  cuff: function (t) {
    if (t < .02) return '';
    var k = Math.max(0, (t - .3) / .7);
    return 'M' + (82 - 60 * t) + ' ' + (86 + 250 * t) + 'L' + (98 - 34 * k) + ' ' + (190 + 158 * k);
  },
  // A lehenga that really turns: 18 panels around a circle, the front ones are drawn.
  ghera: function (turn, open) {
    var N = 18, out = '', rb = 104 + 34 * open, y = 318 - 26 * open, i, a, b, f = function (n) { return n.toFixed(1); };
    for (i = 0; i < N; i++) {
      a = (i / N) * 2 * Math.PI + turn; b = ((i + 1) / N) * 2 * Math.PI + turn;
      if (Math.sin((a + b) / 2) < 0) continue;
      var p = function (r, h, q, s) { return f(150 + r * Math.cos(q)) + ' ' + f(h + s * Math.max(0, Math.sin(q))); };
      var q = function (g, r, s) { return p(r, g, a, s) + 'L' + p(r, g, b, s); };
      out += '<path d="M' + p(34, 132, a, 5) + 'L' + p(34, 132, b, 5) + 'L' + p(rb, y, b, 22) + 'L' + p(rb, y, a, 22) + 'Z" fill="' + ['#d3125f', '#ff8a1f', '#7d1a6e'][i % 3] + '"/>'
        + '<path d="M' + q(y - 20, rb * .93, 21) + '" stroke="#ffd45e" stroke-width="3" fill="none"/><path d="M' + q(y - 4, rb * .985, 22) + '" stroke="#ffd45e" stroke-width="8" fill="none"/>';
    }
    return out;
  },
  kurti: function (len, wide) { // len: hem, wide: 0 fits, 1 loose
    var w = 30 * wide, W = 40 + w, H = 66 + w + (len - 200) * .1;
    return 'M126 62Q150 92 174 62L' + (204 + w * .5) + ' 76L' + (246 + w * .5) + ' 172L' + (214 + w * .6) + ' 184L' + (196 + w * .5) + ' 136C' + (190 + w) + ' 165 ' + (150 + W - 2) + ' 175 ' + (150 + W) + ' 196L' + (150 + H) + ' ' + len + 'Q150 ' + (len + 10) + ' ' + (150 - H) + ' ' + len
      + 'L' + (150 - W) + ' 196C' + (110 - w + 2) + ' 175 ' + (110 - w) + ' 165 ' + (104 - w * .5) + ' 136L' + (86 - w * .6) + ' 184L' + (54 - w * .5) + ' 172L' + (96 - w * .5) + ' 76Z';
  },
};

draw.trim = function (len) { var H = 66 + (len - 200) * .1; return 'M' + (151 - H) + ' ' + (len - 5) + 'Q150 ' + (len + 5) + ' ' + (149 + H) + ' ' + (len - 5); };

const HANGER = '<path d="M150 0V14c0 8 12 6 12 16 0 8-12 8-12 16" fill="none" stroke="#e7bb55" stroke-width="4" stroke-linecap="round"/><path d="M62 74Q150 26 238 74" fill="none" stroke="#6b3517" stroke-width="10" stroke-linecap="round"/>';

const flower = (x, k, i) => `<g transform="translate(${x} 469)" class="${k}">${k === 'sewn'
  ? `<g class="f${i % 3}"><path class="leaf" d="M-6 14Q-20 15-24 27Q-9 29-6 14M6 14Q20 15 24 27Q9 29 6 14"/>${[0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})"><path d="M0-5C-11-9-11-24 0-27C11-24 11-9 0-5Z"/><path class="th" d="M0-7V-24M-3-9L-5-20M3-9L5-20"/></g>`).join('')}<circle r="6" class="mid"/></g>`
  : `<path class="chalk" d="${[0, 72, 144, 216, 288].map((a) => { const r = (a * Math.PI) / 180, p = (x, y) => `${(x * Math.cos(r) - y * Math.sin(r)).toFixed(1)} ${(x * Math.sin(r) + y * Math.cos(r)).toFixed(1)}`; return `M${p(0, -5)}C${p(-11, -9)} ${p(-11, -24)} ${p(0, -27)}C${p(11, -24)} ${p(11, -9)} ${p(0, -5)}`; }).join('')}"/>`}</g>`;

const machine = () => {
  const years = THIS_YEAR - SINCE + 1;
  let cloth = '';
  for (let i = 0; i < years; i++) cloth += `<g data-i="${i}">${flower(-i * 78, 'chalk', i)}${flower(-i * 78, 'sewn', i)}</g>`;
  for (let i = years; i < years + 16; i++) cloth += flower(-i * 78, 'chalk', i);
  return `<svg class="machine" viewBox="0 0 930 580" role="img" aria-label="Kaali aur sunehri haath wali silai machine">
<defs><linearGradient id="lac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b443d"/><stop offset=".16" stop-color="#1d1915"/><stop offset="1" stop-color="#0d0b09"/></linearGradient>
<linearGradient id="gol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a3"/><stop offset=".5" stop-color="#dba63a"/><stop offset="1" stop-color="#a86f16"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a85a28"/><stop offset="1" stop-color="#6a3213"/></linearGradient></defs>
<path d="M66 506H846L866 566Q866 576 856 576H56Q46 576 46 566Z" fill="url(#wood)"/><path d="M70 532Q300 522 460 534T846 530M62 554Q260 546 480 556T852 552" stroke="#5a2a0f" stroke-width="2.5" fill="none" opacity=".55"/>
<path d="M84 436H812Q826 436 828 450L832 508H64L70 450Q72 436 84 436Z" fill="url(#lac)"/>
<rect class="spin" x="536" y="66" width="46" height="12" rx="4" fill="#8a4a20"/><rect x="541" y="78" width="36" height="44" fill="#ffbe1a"/><path d="M541 88H577M541 97H577M541 106H577M541 115H577" stroke="#7a4a00" stroke-opacity=".5" stroke-width="2"/><rect x="536" y="120" width="46" height="12" rx="4" fill="#8a4a20"/><path d="M559 66V52" stroke="url(#gol)" stroke-width="5" stroke-linecap="round"/>
<path class="thread" d="M541 96C470 74 400 96 338 122L262 116"/>
<path d="M596 446C612 404 630 372 630 318C630 272 604 256 556 254L352 250C316 250 300 262 298 296V338Q298 346 290 346H202Q194 346 194 338V232C194 168 226 140 286 136C390 128 500 138 596 126C700 116 752 166 752 244C752 330 756 392 794 446Z" fill="url(#lac)"/>
<path d="M222 216C224 178 248 160 292 157C400 150 500 160 598 148C676 142 722 176 726 240" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="7" stroke-linecap="round"/>
<g fill="none" stroke="url(#gol)" stroke-linecap="round" stroke-width="4"><path d="M322 234H566C612 236 650 262 652 318C652 366 640 404 626 432" stroke-width="3"/><path d="M322 226H560" stroke-width="1.5"/>
<path d="M452 204c-24-26-58-20-60 0s28 20 28 4M452 204c24-26 58-20 60 0s-28 20-28 4"/><path d="M382 206c-20-12-44-6-54 6M522 206c20-12 44-6 54 6"/><path d="M690 226c26 24 24 56 4 60s-22-24-6-24M690 380c26-24 24-58 4-62"/><path d="M690 380c4 20 14 34 24 44"/></g>
<g fill="url(#gol)"><path d="M452 178c10 10 10 22 0 30c-10-8-10-20 0-30Z"/><circle cx="452" cy="219" r="5"/><circle cx="350" cy="197" r="5"/><circle cx="554" cy="197" r="5"/><path d="M362 182c12-2 18 4 20 14c-12 2-18-4-20-14ZM542 182c-12-2-18 4-20 14c12 2 18-4 20-14ZM698 300c12 0 18 8 18 18c-12 0-18-8-18-18Z"/></g>
<rect x="206" y="214" width="78" height="112" rx="12" fill="url(#gol)"/><path d="M245 226c18 18 18 34 0 44c-18-10-18-26 0-44ZM245 316c14-12 14-28 0-38c-14 10-14 26 0 38ZM216 240c12 4 16 14 12 26M274 240c-12 4-16 14-12 26M216 304c12-4 16-14 12-22M274 304c-12-4-16-14-12-22" fill="none" stroke="#6d430a" stroke-width="3" stroke-linecap="round"/>
<g class="cloth"><path class="sheet" d="M-3400 438H3400V500H-3400Z"/><path class="edge" d="M-3400 445H3400M-3400 493H3400"/><g class="years">${cloth}</g></g>
<g class="needle"><rect x="237" y="338" width="16" height="44" rx="3" fill="#cfcbc4"/><rect x="232" y="374" width="26" height="14" rx="4" fill="#8d8982"/><path d="M243 386H247L246 446L245 452L244 446Z" fill="#efece6"/></g>
<path class="thread" d="M262 116C232 96 214 150 219 214M219 326C221 366 233 388 245 432"/>
<path d="M270 340V424Q270 432 262 432H226Q222 432 222 438H282V424V340Z" fill="#a9a59d"/>
<path d="M740 220h60v24h-60z" fill="#0d0b09"/>
<g class="wheel" tabindex="-1"><circle cx="812" cy="232" r="106" fill="transparent"/><circle cx="812" cy="232" r="84" fill="none" stroke="#14110e" stroke-width="25"/><circle cx="812" cy="232" r="84" fill="none" stroke="url(#gol)" stroke-width="4"/><circle cx="812" cy="232" r="93" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="3"/>
<path d="M812 232V154M812 232L744 271M812 232L880 271" stroke="#14110e" stroke-width="17"/><circle cx="812" cy="232" r="25" fill="url(#gol)"/><circle cx="812" cy="232" r="10" fill="#14110e"/><circle cx="812" cy="150" r="19" fill="#a9a59d"/><circle cx="812" cy="150" r="14" fill="#c56a2b"/><circle cx="807" cy="145" r="5" fill="#fff" fill-opacity=".45"/></g></svg>`;
};

const blouse = () => `<svg class="blouse" viewBox="0 0 400 520" role="img" aria-label="Aapka blouse">
<defs><pattern id="butti" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M17 11c5 4 5 9 0 13c-5-4-5-9 0-13Z" fill="#ffd45e"/><circle cx="17" cy="7" r="1.6" fill="#ffd45e"/></pattern></defs>
<path d="M194 404H206V492H194Z" fill="#5a2c12"/><path d="M118 512Q124 488 200 488T282 512Z" fill="#5a2c12"/>
<path d="M170 20Q200 6 230 20L234 56Q262 70 306 82C292 130 292 160 300 190C288 250 284 290 296 340C304 384 268 410 200 410S96 384 104 340C116 290 112 250 100 190C108 160 108 130 94 82Q138 70 166 56Z" fill="#fff6ea"/><path d="M200 12V410M112 268Q200 284 288 268" stroke="#d9c3a8" stroke-width="2" fill="none"/><ellipse cx="200" cy="17" rx="31" ry="9" fill="#5a2c12"/>
<g class="bl"><g class="sl"><path class="c"/><path class="p" fill="url(#butti)"/><path class="z"/></g><g class="sl" transform="matrix(-1 0 0 1 400 0)"><path class="c"/><path class="p" fill="url(#butti)"/><path class="z"/></g>
<path class="c b" d="${draw.body(draw.neck('gol'))}"/><path class="p b" d="${draw.body(draw.neck('gol'))}" fill="url(#butti)"/>
<path class="shade" d="M146 326Q142 270 152 226M254 326Q258 270 248 226M98 190C108 156 104 122 82 86M302 190C292 156 296 122 318 86"/><path class="z n" d="M144 60${draw.neck('gol')}"/><path class="z" d="M108 322Q200 340 292 322"/></g></svg>`;

const things = {
  suit: [`<path class="suit" d="${draw.kurti(300, 0)}" fill="#ff8fb1"/><path class="zz sh" d="${draw.trim(300)}"/><path d="M126 62Q150 92 174 62M150 80V132" fill="none" stroke="#ffd45e" stroke-width="5"/><g fill="#a40d47"><circle cx="150" cy="96" r="3"/><circle cx="150" cy="110" r="3"/><circle cx="150" cy="124" r="3"/></g><path class="dup" d="M112 58C102 130 116 220 100 336L76 330C94 220 84 130 96 66Z" fill="#ffc43a"/><path d="M77 322l24 6" stroke="#d3125f" stroke-width="5"/>`, 'Lambai badliye'],
  lehenga: [`<path d="M112 66Q150 100 188 66L206 74L196 116Q150 126 104 116L94 74Z" fill="#7d1a6e"/><path d="M104 114Q150 124 196 114" stroke="#ffd45e" stroke-width="4" fill="none"/><path d="M112 66C108 90 114 116 118 130M188 66C192 90 186 116 182 130" stroke="#ffd45e" stroke-width="2" fill="none"/><g class="ghera">${draw.ghera(.1, 0)}</g><rect x="114" y="126" width="72" height="13" rx="5" fill="#ffd45e"/>`, 'Ghumaiye'],
  fall: [`<path d="M80 68Q150 32 220 68L232 318Q191 306 150 318T68 318Z" fill="#12a08c"/><path d="M118 52C112 140 122 230 114 313M150 46C146 140 156 230 150 318M184 53C190 140 178 230 190 312" stroke="#0a7263" stroke-width="3" fill="none"/><path d="M69 286Q109 296 150 286T231 286" stroke="#ffd45e" stroke-width="9" fill="none"/><path class="pico" pathLength="100" d="M68 318${Array.from({ length: 20 }, (_, i) => { const x = 68 + (i + 1) * 8.2, y = 318 + (i % 2 ? 0 : 11) - Math.sin(((i + 1) / 10) * Math.PI) * 6; return `L${x.toFixed(1)} ${y.toFixed(1)}`; }).join('')}"/><path class="fallst" pathLength="100" d="M70 304Q109 294 150 304T232 304"/>`, 'Pico kijiye'],
  alter: [`<path class="ghost" d="${draw.kurti(300, 1)}"/><path class="alt" d="${draw.kurti(300, 1)}" fill="#8a63e6"/><path d="M126 62Q150 92 174 62" fill="none" stroke="#ffd45e" stroke-width="5"/><path class="pins" d=""/>`, ''],
  more: [`<path d="M84 70Q150 40 216 70L226 300Q150 318 74 300Z" fill="#ff8a1f"/><path d="M76 280Q150 298 224 280" stroke="#fff" stroke-width="5" stroke-dasharray="12 8" fill="none"/>`, ''],
};
const which = (t) => (/suit|kurt|salwar/i.test(t) ? 'suit' : /leheng|gown/i.test(t) ? 'lehenga' : /fall|pico|saree/i.test(t) ? 'fall' : /alter|fitting/i.test(t) ? 'alter' : 'more');

const spool = (x) => `<g transform="translate(${x} 0)"><rect x="6" y="20" width="48" height="12" rx="4" fill="#7a3d18"/><rect x="12" y="32" width="36" height="52" class="reel"/><path d="M12 44H48M12 56H48M12 68H48" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><rect x="6" y="84" width="48" height="12" rx="4" fill="#7a3d18"/></g>`;
const sign = (t) => {
  if (/ghar/i.test(t)) return '<path d="M20 56L80 12L140 56V104H20Z" class="reel"/><path d="M8 62L80 8L152 62" fill="none" stroke="#17130f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 104V66H96V104Z" fill="#17130f"/><path d="M96 92H176" stroke="#ffbe1a" stroke-width="16"/><path d="M108 84v9M120 84v6M132 84v9M144 84v6M156 84v9M168 84v6" stroke="#17130f" stroke-width="2.5"/>';
  if (/urgent/i.test(t)) return spool(0) + '<path d="M80 34H164L180 58L164 82H80Z" fill="#17130f"/><circle cx="164" cy="58" r="4" fill="#fff"/><text x="118" y="66" text-anchor="middle" fill="#ffd45e" font-size="24" font-weight="700">+₹100</text>';
  if (/3 din/i.test(t)) return spool(0) + spool(60) + spool(120);
  if (/free|theek/i.test(t)) return '<path d="M8 20H172V96H8Z" class="reel"/><path d="M20 58C50 44 70 72 96 58" stroke="#17130f" stroke-width="7" fill="none"/><path d="M26 44v28M42 40v28M58 46v28M74 50v28M90 46v28" stroke="#ffd45e" stroke-width="5" stroke-linecap="round"/><path d="M90 48C120 20 126 84 146 40" stroke="#ffd45e" stroke-width="3" fill="none"/><path d="M140 52L168 6" stroke="#17130f" stroke-width="5" stroke-linecap="round"/>';
  return spool(0);
};

const button = (cls) => `<svg viewBox="0 0 100 100" aria-hidden="true" class="${cls}"><circle cx="50" cy="50" r="46" class="rim"/><circle cx="50" cy="50" r="34" class="dish"/><g class="holes"><circle cx="40" cy="40" r="5"/><circle cx="60" cy="40" r="5"/><circle cx="40" cy="60" r="5"/><circle cx="60" cy="60" r="5"/></g><path class="sew" d="M40 40L60 60M60 40L40 60"/></svg>`;

Living.looks.push({
  id: 'machine', name: 'Papa ki machine', line: 'Machine ka haath ghumaiye, phool silte jayenge. Phir apna blouse khud banaiye.',
  colours: [
    { id: 'rani', name: 'Rani', swatch: ['#c20e5a', '#ffbe1a'], vars: { a: '#c20e5a', ai: '#ffffff', b: '#ffbe1a', bi: '#2b0718', c: '#005b69', ci: '#ffffff', reel: '#c20e5a', f0: '#c20e5a', f1: '#00707f', f2: '#ffffff', chalk: '#8a5200' } },
    { id: 'mor', name: 'Mor', swatch: ['#00606f', '#ff9cc0'], vars: { a: '#00606f', ai: '#ffffff', b: '#ff9cc0', bi: '#2a0715', c: '#7a1049', ci: '#ffffff', reel: '#00606f', f0: '#a50f4c', f1: '#00606f', f2: '#ffffff', chalk: '#a03763' } },
    { id: 'haldi', name: 'Haldi', swatch: ['#ffc21f', '#00606f'], vars: { a: '#ffc21f', ai: '#2a0d05', b: '#00606f', bi: '#ffffff', c: '#a50f4c', ci: '#ffffff', reel: '#00606f', f0: '#ffc21f', f1: '#ffffff', f2: '#ff9cc0', chalk: '#8fd0d6' } },
  ],
  read: ['ai a', 'bi b', 'ci c', '#ffffff #17130f', '#ffd45e #17130f', '#17130f #ffffff', '#17130f #25d366', 'reel #ffffff'],
  fonts: ['Rozha One', 'Anek Latin'],
  css: `
body{font:500 1.12rem/1.5 'Anek Latin',sans-serif;color:#17130f;background:#17130f}
h1,h2{font-family:'Rozha One',serif;font-weight:400;line-height:.95;letter-spacing:-.01em}
h2{font-size:clamp(2.7rem,6.4vw,5.6rem);text-wrap:balance}
h3{font-size:clamp(1.7rem,2.6vw,2.2rem);font-weight:700;line-height:1.05;letter-spacing:-.02em}
section,.end{padding:clamp(64px,9vw,128px) max(20px,calc((100vw - 1240px)/2)) clamp(70px,9vw,130px);position:relative}
.go{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:8px 26px 5px;border-radius:12px;background:#25d366;color:#17130f;font-weight:700;font-size:1.15rem;text-decoration:none;border:0;transition:transform .15s}.go:active{transform:scale(.96)}.go.dark{background:#17130f;color:#fff}.go.line{background:none;box-shadow:inset 0 0 0 2.5px currentColor;color:inherit}

.counter{background:var(--a);color:var(--ai);position:relative;min-height:min(100svh,1000px);overflow-x:clip;display:grid;grid-template-columns:minmax(0,1fr) min(56vw,850px);grid-template-rows:1fr auto;align-items:end}
.sign{align-self:start;grid-row:1;grid-column:1/-1;padding:clamp(26px,5vh,56px) 0 0 max(20px,calc((100vw - 1240px)/2));padding-right:20px;z-index:2;pointer-events:none;position:relative}
h1{font-size:min(9.7vw,9.4rem,calc(150vw/var(--n)));line-height:.86}
.role{font-size:clamp(1.25rem,1.9vw,1.6rem);line-height:1.3;margin:22px 0 24px;max-width:21em;font-weight:600;text-wrap:balance}
.acts a{pointer-events:auto}.acts{display:flex;flex-wrap:wrap;gap:12px}
.scene{grid-row:1;grid-column:2;padding-right:max(10px,calc((100vw - 1360px)/2));padding-top:24vh}
.machine{display:block;width:100%;overflow:visible;font-family:inherit}
.sheet{fill:var(--b)}.edge{stroke:var(--bi);stroke-opacity:.55;stroke-width:2.5;stroke-dasharray:14 9;fill:none}
.chalk path,.chalk{fill:none;stroke:var(--chalk);stroke-width:2;stroke-dasharray:4 4}.sewn{display:none}.done .sewn{display:inline}.done .chalk{display:none}
.f0 path{fill:var(--f0)}.f1 path{fill:var(--f1)}.f2 path{fill:var(--f2)}.sewn .leaf{fill:#1c6b3a}.sewn .th{fill:none;stroke:#000;stroke-opacity:.2;stroke-width:1.6}.mid{fill:#17130f}
.thread{fill:none;stroke:#fff;stroke-width:2.5}.wheel{cursor:grab;touch-action:none;transform-origin:812px 232px}.wheel:active{cursor:grabbing}
.foot{background:var(--b);color:var(--bi);grid-column:1/-1;grid-row:2;padding:20px max(20px,calc((100vw - 1240px)/2)) 16px;display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center;justify-content:space-between}
.foot .text{max-width:32em;font-size:1.2rem;line-height:1.35;font-weight:600}.crank{display:flex;align-items:center;gap:18px}.year{font:400 3rem/1 'Rozha One',serif;min-width:2.2em}.crank small{display:block;font:600 1rem/1.2 'Anek Latin',sans-serif}

.kaam{background:var(--b);color:var(--bi)}
.table{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:0 clamp(30px,6vw,90px);align-items:center;margin-top:26px}
.blouse{width:100%;max-height:min(84vh,700px);display:block}.bl .c{fill:var(--cloth,#d3125f);transition:fill .3s}.bl .p{opacity:.8}.z{fill:none;stroke:#ffd45e;stroke-width:9;stroke-linejoin:round}.sl .z{stroke-width:11}.shade{fill:none;stroke:#000;stroke-opacity:.32;stroke-width:2.5}.bl .c.b{stroke:#000;stroke-opacity:.2}
.name{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px}.table h3{font:400 clamp(2.4rem,4.4vw,3.8rem)/1 'Rozha One',serif}
.tag{display:inline-block;background:#17130f;color:#ffd45e;font-weight:700;font-size:1.25rem;line-height:1;padding:11px 16px 8px 32px;clip-path:polygon(16px 0,100% 0,100% 100%,16px 100%,0 50%);position:relative}.tag::before{content:'';position:absolute;left:14px;top:calc(50% - 4px);width:8px;height:8px;border-radius:50%;background:#fff}
.table .text{margin:12px 0 20px;max-width:34em}
fieldset{border:0;margin:0 0 16px;padding:0;min-width:0}legend{font-weight:700;padding:0;margin-bottom:6px}.opts{display:flex;flex-wrap:wrap;gap:8px}
.opts label{position:relative;cursor:pointer}.opts input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:pointer}.opts span{display:flex;align-items:center;min-height:46px;padding:5px 17px 2px;border-radius:10px;box-shadow:inset 0 0 0 2px currentColor;font-weight:600}.opts input:checked+span{background:#17130f;color:#fff;box-shadow:none}.opts input:focus-visible+span{outline:3px solid #17130f;outline-offset:3px}
.opts .dot{padding-left:11px}.dot::before{content:'';width:25px;height:25px;border-radius:50%;background:var(--s);margin:-3px 9px 0 0;border:2px solid #fff}
.said{font-size:1rem;margin-top:12px;max-width:34em}

.rail{overflow-x:clip;background:var(--c);color:var(--ci);padding-top:clamp(54px,6vw,90px)}
.bar{position:absolute;left:0;right:0;height:14px;background:linear-gradient(#ffe9a3,#dba63a 45%,#8f5c10);z-index:0}
.hung{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:50px 26px;position:relative}
.hung article{position:relative;display:flex;flex-direction:column;align-items:flex-start}.hung svg{width:100%;max-width:330px;display:block;margin:0 auto;overflow:visible;transform-origin:50% 0}
.hung h3{margin-right:4px}.hung .text{margin:8px 0 14px}.hung .go{min-height:48px;font-size:1.05rem;padding:7px 20px 4px}.hung .fit+.ask{padding-left:0!important}.hung .do{margin-top:auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;width:100%}.hung .ask{font-weight:700;text-underline-offset:5px;padding:12px 0 8px 4px}
.zz{fill:none;stroke:#ffd45e;stroke-width:7}.pico,.fallst{fill:none;stroke:#ffd45e;stroke-width:4;stroke-linejoin:round;stroke-dasharray:100 100}.fallst{stroke:#fff;stroke-width:3}.ghost{fill:none;stroke:#fff;stroke-width:2.5;stroke-dasharray:7 6;opacity:.8}.pins{stroke:#fff;stroke-width:3;fill:none;stroke-linecap:round}
.fit{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;font-weight:700;width:100%;min-height:48px}.fit input{width:100%;height:44px;margin:0;accent-color:#ffd45e;cursor:pointer}

.vaada{background:#fff}.vaada .in{display:grid;grid-template-columns:92px minmax(0,1fr);gap:0 clamp(24px,7vw,110px);margin-top:44px}
.tape{position:relative;background:var(--b);color:var(--bi);clip-path:inset(0 0 calc(100% - var(--t,100%)) 0);background-image:repeating-linear-gradient(currentColor 0 2.5px,transparent 2.5px 60px),repeating-linear-gradient(currentColor 0 2px,transparent 2px 12px);background-size:44px 100%,18px 100%;background-repeat:no-repeat;overflow:hidden}.tape b{position:absolute;right:12px;font-size:1.5rem;line-height:1}.tape::after{content:'';position:absolute;left:0;right:0;bottom:0;height:20px;background:linear-gradient(90deg,#ffe9a3,#b57a1d)}
.vaada article{display:grid;grid-template-columns:clamp(150px,18vw,230px) minmax(0,1fr);gap:clamp(20px,4vw,60px);align-items:center;padding:clamp(20px,3vw,34px) 0}.vaada article+article{border-top:3px dashed var(--reel)}.vaada article svg{width:100%;display:block}.reel{fill:var(--reel)}
.vaada h3{font-size:clamp(1.65rem,3.4vw,2.9rem);text-wrap:balance}.vaada .text{font-size:1.25rem;margin-top:8px}

.kab{background:var(--a);color:var(--ai)}
.kab .two{display:grid;grid-template-columns:1fr 1fr;gap:34px clamp(30px,6vw,90px);margin-top:36px}.kab h3+.text{font-size:1.3rem;margin-top:6px}
.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(8px,1.6vw,24px);margin:46px 0 0;position:relative}
.week button{background:none;border:0;padding:0;color:inherit;font-weight:700;display:grid;gap:10px;justify-items:center;position:relative;min-width:0}.week svg{width:100%;max-width:130px;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}.week button:active svg{transform:rotate(40deg)}
.rim{fill:#ffd45e;stroke:#000;stroke-opacity:.35;stroke-width:2.5}.dish{fill:#e2ab38}.holes{fill:#17130f}.sew{stroke:var(--a);stroke-width:5.5;stroke-linecap:round}.shut .rim{fill:none;stroke-opacity:1;stroke:currentColor;stroke-width:4;stroke-dasharray:9 7}.shut .dish,.shut .holes,.shut .sew{display:none}.shut .slit{fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round}
.week [aria-pressed=true] span{border-bottom:4px solid currentColor}.now{font:400 clamp(1.7rem,3.4vw,2.7rem)/1.1 'Rozha One',serif;margin-top:26px;min-height:1.1em}
.plain{background:#fff}.plain .one+.one{margin-top:26px}.plain h2{margin-bottom:26px}

.end{background:#17130f;color:#fff}.end::before,.end::after{content:'';position:absolute;inset:18px;border:3px solid #dba63a;border-radius:26px;pointer-events:none}.end::after{inset:27px;border-width:1px;border-radius:19px}
.end>*{position:relative;z-index:1}.end h2{color:#ffd45e;max-width:11em}.end .ways{display:flex;flex-wrap:wrap;gap:14px;margin:34px 0 26px}.end .ways a{display:inline-flex;align-items:center;min-height:60px;padding:8px 28px 4px;border-radius:12px;font-weight:700;font-size:1.3rem;text-decoration:none;box-shadow:inset 0 0 0 2.5px #dba63a;overflow-wrap:anywhere}.end .ways a[href*="wa.me"]{background:#25d366;color:#17130f;box-shadow:none;order:-1}.gild{position:absolute!important;z-index:0!important;right:max(60px,calc((100vw - 1240px)/2));top:50%;transform:translateY(-50%);width:min(31vw,430px)}@media screen and (max-width:900px){.gild{display:none}}.credit{margin-top:26px;font-size:1rem}

@media screen and (max-width:820px){
.counter{display:block;min-height:0}.sign{padding:26px 20px 0}h1{font-size:min(20.5vw,8rem,calc(150vw/var(--n)))}.role{margin:14px 0 18px}.scene{padding:26px 0 0}.machine{width:101.5%;margin-left:0}
.foot{padding-top:16px}.end{padding:70px 46px 76px}.end h2{font-size:min(11.4vw,4.6rem)}.end .ways a{padding:8px 20px 4px}.table{grid-template-columns:minmax(0,1fr);margin-top:10px}.stage{position:sticky;top:0;z-index:2;background:var(--b);padding:10px 0;margin:0 -20px}.blouse{height:36svh;max-height:none}.table .name{margin-top:12px}.opts{gap:7px}.opts span{padding:5px 12px 2px}.opts .dot{padding-left:9px}.dot::before{margin-right:7px}
.vaada .in{grid-template-columns:54px minmax(0,1fr)}.tape{background-size:26px 100%,11px 100%}.tape b{right:5px;font-size:1.1rem}.vaada article{grid-template-columns:minmax(0,1fr)}.vaada article svg{max-width:180px}
.kab .two{grid-template-columns:minmax(0,1fr)}.week{grid-template-columns:repeat(4,minmax(0,1fr));gap:20px 14px}.hung{gap:70px 26px}}
@media print{.gild,.scene,.stage,.acts,.crank,.send,.vaada svg,.now,fieldset,.hung svg,.bar,.tape,.week,.do,.said{display:none!important}body,.counter,.kaam,.rail,.kab,.end,.foot{background:#fff!important;color:#000!important}section,.end{padding:18px 0}.counter,.table,.vaada .in,.vaada article{display:block;min-height:0;margin-top:0}.vaada article{padding:8px 0;break-inside:avoid}h1{font-size:54px}h2,.end h2{font-size:34px}.vaada h3{font-size:22px}.hung{gap:18px}.foot,.sign{padding:8px 0}.end .ways{margin:12px 0}.end h2{color:#000}.end::before,.end::after{display:none}}`,

  body(d, h) {
    const n = Math.max(9, ...h.name(d).split(/\s+/).map((w) => w.length * 1.02));
    const wa = (m) => h.wa(d, m), hi = `Namaste ${h.name(d)}, `;
    const price = (p) => h.tags(p.tags).map((t) => `<span class="tag">${h.e(t)}</span>`).join('');
    const pick = (title, name, list, at) => `<fieldset><legend>${title}</legend><div class="opts">${list.map(([v, t, s], i) => `<label><input type="radio" name="${name}" value="${v}" data-say="${t}"${i === at ? ' checked' : ''}><span${s ? ` class="dot" style="--s:${v}"` : ''}>${t}</span></label>`).join('')}</div></fieldset>`;
    const table = (p) => `<article class="table"><div class="stage">${p.images.length || p.video ? h.shot(p) : ''}${blouse()}</div><div><div class="name"><h3>${h.e(p.title)}</h3>${price(p)}</div><div class="text">${h.text(p.about)}</div>
${pick('Gala', 'gala', NECKS, 0)}${pick('Baazu', 'baazu', SLEEVES, 2)}${pick('Kapde ka rang', 'rang', CLOTHS.map(([v, t]) => [v, t, 1]), 0)}${pick('Kab chahiye', 'kab', WHEN.map((t) => [t, t]), 0)}${pick('Naap', 'naap', WHERE.map((t) => [t, t]), 0)}
${wa(hi) ? `${h.a(wa(hi + 'mujhe blouse silwana hai.'), 'Ye blouse WhatsApp par bhejiye', 'go dark send')}<p class="said">Aapki pasand message me likhi hui aayegi. Bhejne se pehle aap badal sakti hain.</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'Dekhiye')}</div></article>`;
    const hang = (p) => { const k = which(p.title), t = things[k]; return `<article data-k="${k}">${p.images.length || p.video ? h.shot(p) : `<svg viewBox="0 0 300 350" aria-hidden="true">${HANGER}${t[0]}</svg>`}<div class="name"><h3>${h.e(p.title)}</h3>${price(p)}</div><div class="text">${h.text(p.about)}</div><div class="do">${p.images.length || p.video ? '' : k === 'alter' ? '<label class="fit"><span>Dheela</span><input type="range" min="0" max="100" value="0" aria-label="Fitting: dheele se theek tak"><span>Fit</span></label>' : t[1] ? `<button type="button" class="go line">${t[1]}</button>` : ''}${h.a(wa(`${hi}mujhe ${p.title} ke baare me poochhna hai.`), 'Poochhiye', 'ask')}${h.a(p.link, h.e(p.linkText) || 'Dekhiye')}</div></article>`; };
    const list = (l) => l.map((w) => `<article class="one"><h3>${h.a(w.link, h.e(w.title)) || h.e(w.title || w.place)}</h3><p>${[w.title && w.place, w.dates, w.by].filter(Boolean).map(h.e).join(', ')}</p><div class="text">${h.text(w.about)}</div></article>`).join('');
    const first = d.projects.find((p) => /blouse/i.test(p.title)), rest = d.projects.filter((p) => p !== first);
    const parts = { projects: d.projects.length ? 'x' : '', carry: list(d.carry), work: list(d.work), education: list(d.education), certificates: list(d.certificates), skills: d.skills.map(h.e).join(', ') };
    const main = h.arrange(d, parts, (key, title, html) => {
      if (key === 'projects') return `${first ? `<section class="kaam" id="kaam"><h2>${title}</h2>${table(first)}</section>` : ''}${rest.length ? `<section class="rail">${first ? '' : `<h2 style="margin-bottom:60px">${title}</h2>`}<div class="hung"><div class="bar" style="left:-100vw;right:-100vw;top:-7px"></div>${rest.map(hang).join('')}</div></section>` : ''}`;
      if (key === 's-vaada') {
        const s = d.sections.find((x) => x.id === key);
        return `<section class="vaada"><h2>${title}</h2><div class="text">${h.text(s.about)}</div><div class="in"><div class="tape" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => `<b style="top:${(i + 1) * 60 - 11}px">${i + 1}</b>`).join('')}</div><div>${s.items.map((x) => `<article><svg viewBox="0 0 186 108" aria-hidden="true">${sign(x.title)}</svg><div><h3>${h.e(x.title)}</h3><div class="text">${h.text(x.about)}</div>${x.note ? `<p>${h.e(x.note)}</p>` : ''}</div></article>`).join('')}</div></div></section>`;
      }
      if (key === 's-visit' && d.hours) {
        const s = d.sections.find((x) => x.id === key);
        return `<section class="kab"><h2>${title}</h2><div class="week">${[1, 2, 3, 4, 5, 6, 0].map((i) => `<button type="button" data-day="${i}" aria-pressed="false" aria-label="${DAYS[i]}${i === SHUT ? ', band' : ''}">${i === SHUT ? '<svg viewBox="0 0 100 100" aria-hidden="true" class="shut"><circle cx="50" cy="50" r="44" class="rim"/><path class="slit" d="M28 50H72"/></svg>' : button('')}<span aria-hidden="true">${SHORT[i]}</span></button>`).join('')}</div><p class="now" role="status" data-open="${OPEN}" data-close="${CLOSE}" data-shut="${SHUT}"></p><div class="two">${s.items.map((x) => `<article><h3>${h.e(x.title)}</h3><div class="text">${h.text(x.about)}</div>${h.a(x.link, 'Map kholiye')}</article>`).join('')}</div></section>`;
      }
      return `<section class="plain"><h2>${title}</h2>${html}</section>`;
    });
    return `<header class="counter"><div class="sign" style="--n:${n}">${h.photo(d)}<h1>${h.name(d).split(/\s+/).map(h.e).join(' ')}</h1><p class="role">${h.e(d.role)}</p><div class="acts">${h.a(wa(hi + 'mujhe kuch silwana hai.'), 'WhatsApp kijiye', 'go')}${first ? '<a class="go line" href="#kaam">Apna blouse banaiye</a>' : ''}</div></div>
<div class="scene">${machine()}</div>
<div class="foot"><div class="text">${h.text(d.about)}</div><div class="crank"><p class="year"><span>${THIS_YEAR}</span><small>Har phool, ek saal</small></p><button type="button" class="go dark run">Machine chalaiye</button></div></div></header>
<main>${main}</main>
<footer class="end"><svg class="gild" viewBox="0 0 400 300" aria-hidden="true"><g fill="none" stroke="#dba63a" stroke-width="6" stroke-linecap="round"><path d="M200 140C140 70 50 90 46 150s78 56 78 8M200 140C260 70 350 90 354 150s-78 56-78 8"/><path d="M52 118C26 92 12 60 34 34M348 118C374 92 388 60 366 34M200 196C170 250 110 262 66 240M200 196C230 250 290 262 334 240"/></g><g fill="#ffd45e"><path d="M200 40c30 32 30 66 0 92c-30-26-30-60 0-92ZM200 204c22 24 22 50 0 72c-22-22-22-48 0-72ZM34 34c24-6 40 6 44 28c-24 4-40-6-44-28ZM366 34c-24-6-40 6-44 28c24 4 40-6 44-28ZM66 240c-20-14-42-10-54 8c18 14 42 10 54-8ZM334 240c20-14 42-10 54 8c-18 14-42 10-54-8Z"/><circle cx="200" cy="168" r="15"/><circle cx="124" cy="158" r="9"/><circle cx="276" cy="158" r="9"/></g></svg><h2>${h.closing(d, 'Message kijiye')}</h2><div class="ways">${h.contactLinks(d)}</div><p>${h.e(d.location)}</p>${h.credit(d)}</footer>`;
  },

  js: `var draw={${Object.entries(draw).map(([k, f]) => k + ':' + f).join(',')}},SINCE=${SINCE};(` + function (still) {
    var $ = function (s, r) { return (r || document).querySelector(s); }, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
    // One movement: from 0 to 1 in ms, or at once for people who turned motion off.
    function move(ms, step, end) {
      if (still) { step(1); if (end) end(); return function () {}; }
      var t0 = 0, on = true;
      requestAnimationFrame(function f(t) { if (!on) return; t0 = t0 || t; var k = Math.min(1, (t - t0) / ms); step(k); if (k < 1) requestAnimationFrame(f); else if (end) end(); });
      return function () { on = false; };
    }
    var ease = function (k) { return 1 - Math.pow(1 - k, 3); };

    // The machine. Half a turn of the wheel sews one flower, one year.
    var years = all('.years [data-i]'), last = years.length - 1, p = 0, stop = function () {};
    var strip = $('.years'), wheel = $('.wheel'), needle = $('.needle'), year = $('.year span'), run = $('.run');
    function sew(v) {
      p = Math.max(0, Math.min(last, v));
      strip.setAttribute('transform', 'translate(' + (245 + p * 78).toFixed(1) + ' 0)');
      wheel.style.transform = 'rotate(' + (p * 180).toFixed(1) + 'deg)';
      needle.setAttribute('transform', 'translate(0 ' + (-11 + 11 * Math.cos(p * Math.PI * 4)).toFixed(1) + ')');
      years.forEach(function (g, i) { g.setAttribute('class', i <= p + .02 ? 'done' : ''); });
      year.textContent = SINCE + Math.floor(p + .02);
      run.textContent = p >= last ? 'Phir se chalaiye' : 'Machine chalaiye';
    }
    function go(to, ms) { stop(); var from = p; stop = move(ms, function (k) { sew(from + (to - from) * k); }); }
    run.onclick = function () { if (p >= last) sew(0); go(last, 260 * (last - p)); };
    sew(still ? last : 0); if (!still) go(Math.min(5, last), 1800);
    var hold = null;
    function angle(e) { var b = $('circle', wheel).getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2); }
    wheel.addEventListener('pointerdown', function (e) { stop(); hold = angle(e); wheel.setPointerCapture(e.pointerId); e.preventDefault(); });
    wheel.addEventListener('pointermove', function (e) { if (hold === null) return; var a = angle(e), s = a - hold; if (s > Math.PI) s -= 2 * Math.PI; if (s < -Math.PI) s += 2 * Math.PI; hold = a; sew(p + s / Math.PI); });
    ['pointerup', 'pointercancel'].forEach(function (n) { wheel.addEventListener(n, function () { hold = null; }); });

    // The blouse: every choice changes the drawing and the message.
    var b = $('.table');
    if (b) {
      var val = function (n) { return $('input[name=' + n + ']:checked', b); }, len = 0, halt = function () {}, send = $('.send', b);
      var arm = function (t) { len = t; all('.sl', b).forEach(function (g) { $('.c', g).setAttribute('d', draw.sleeve(t)); $('.p', g).setAttribute('d', draw.sleeve(t)); $('.z', g).setAttribute('d', draw.cuff(t)); }); };
      var show = function () {
        var n = draw.neck(val('gala').value), from = len, to = +val('baazu').value;
        all('path.b', b).forEach(function (x) { x.setAttribute('d', draw.body(n)); }); $('.z.n', b).setAttribute('d', 'M144 60' + n);
        $('.bl', b).style.setProperty('--cloth', val('rang').value);
        halt(); if (from !== to) halt = move(420, function (k) { arm(from + (to - from) * ease(k)); });
        if (send) send.href = send.href.split('?')[0] + '?text=' + encodeURIComponent(['Namaste, mujhe blouse silwana hai.'].concat([['Gala', 'gala'], ['Baazu', 'baazu'], ['Kapde ka rang', 'rang'], ['Kab chahiye', 'kab'], ['Naap', 'naap']].map(function (x) { return x[0] + ': ' + val(x[1]).dataset.say; })).join('\n'));
      };
      arm(+val('baazu').value); show(); b.addEventListener('change', show);
    }

    // What hangs on the rail.
    all('.hung article').forEach(function (a) {
      var k = a.dataset.k, btn = $('button.go', a), svg = $('svg', a), busy = false;
      if (k === 'suit' && btn) { var L = [230, 300, 330], at = 1, hem = 300; btn.onclick = function () { at = (at + 1) % 3; var f = hem, t = L[at]; move(450, function (q) { hem = f + (t - f) * ease(q); $('.suit', a).setAttribute('d', draw.kurti(hem, 0)); $('.sh', a).setAttribute('d', draw.trim(hem)); }); }; }
      if (k === 'lehenga' && btn) btn.onclick = function () { if (busy) return; busy = true; move(2600, function (q) { $('.ghera', a).innerHTML = draw.ghera(.1 + ease(q) * Math.PI * 6, still ? 0 : Math.sin(Math.PI * Math.pow(q, .7))); }, function () { busy = false; }); };
      if (k === 'fall' && btn) { var sewn = function (q) { $('.pico', a).style.strokeDashoffset = $('.fallst', a).style.strokeDashoffset = 100 - 100 * q; }; btn.onclick = function () { sewn(0); move(1800, sewn); }; }
      if (k === 'alter') { var r = $('input', a); if (r) { var fit = function () { var w = 1 - r.value / 100; $('.alt', a).setAttribute('d', draw.kurti(300, w)); $('.pins', a).setAttribute('d', w < .85 ? [150, 200, 250].map(function (y) { var x = 40 + 30 * w + (y - 150) * .16; return 'M' + (150 + x - 5) + ' ' + y + 'h20M' + (150 - x + 5) + ' ' + y + 'h-20'; }).join('') : ''); }; r.oninput = fit; fit(); } }
    });

    // The tape comes out as you read.
    var tape = $('.tape');
    if (tape && !still) { var pull = function () { var b = tape.getBoundingClientRect(); tape.style.setProperty('--t', Math.max(6, Math.min(100, (innerHeight * .8 - b.top) / b.height * 100)) + '%'); }; addEventListener('scroll', pull, { passive: true }); addEventListener('resize', pull); pull(); }

    // The week. The time is the shop's time in India, wherever the visitor is.
    var now = $('.now');
    if (now) {
      var ist = new Date(Date.now() + 19800000), today = ist.getUTCDay(), hour = ist.getUTCHours() + ist.getUTCMinutes() / 60, o = +now.dataset.open, c = +now.dataset.close, shut = +now.dataset.shut;
      var clock = function (x) { return x > 12 ? x - 12 : x; }, days = all('.week button');
      var tell = function (day, t) { days.forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.day === day); }); now.textContent = t; };
      tell(today, today === shut ? 'Aaj band hai.' : hour < o ? 'Aaj ' + clock(o) + ' baje khulegi.' : hour < c ? 'Abhi khuli hai, ' + clock(c) + ' baje tak.' : 'Aaj ke liye band ho gayi.');
      days.forEach(function (x) { x.onclick = function () { var d = +x.dataset.day; tell(d, x.getAttribute('aria-label').split(',')[0] + (d === shut ? ' ko dukaan band.' : ' ko ' + clock(o) + ' se ' + clock(c) + ' baje tak.')); }; });
    }
  } + ')(still);',
});
