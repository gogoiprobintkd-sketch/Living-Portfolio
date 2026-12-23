// Saaf: a cover in one strong colour folds into a side panel. Quick to read, and prints as a resume.
Living.looks.push({
  id: 'saaf', name: 'Saaf', line: 'A bold cover folds into a quick, clear page. Also prints as a resume.', good: 'Job applications',
  colours: [
    { id: 'cobalt', name: 'Cobalt', swatch: ['#1d3fff', '#ffc933'], vars: { bg: '#ffffff', ink: '#0d1840', soft: '#54608a', tint: '#eaeeff', pop: '#1d3fff', acc: '#ffc933', acci: '#0d1840' } },
    { id: 'plum', name: 'Plum', swatch: ['#a3128f', '#ffb54a'], vars: { bg: '#ffffff', ink: '#2c0a33', soft: '#735579', tint: '#fbe8f8', pop: '#a3128f', acc: '#ffb54a', acci: '#2c0a33' } },
    { id: 'teal', name: 'Teal', swatch: ['#00746b', '#ffa07c'], vars: { bg: '#ffffff', ink: '#06302e', soft: '#4a6b69', tint: '#def5f1', pop: '#00746b', acc: '#ffa07c', acci: '#06302e' } },
    { id: 'night', name: 'Night', swatch: ['#7fb2ff', '#ffd166'], vars: { bg: '#0e1433', ink: '#f1f4ff', soft: '#a9b3dd', tint: '#1c2553', pop: '#7fb2ff', acc: '#ffd166', acci: '#0e1433' } },
  ],
  fonts: ['Hanken Grotesk'],
  css: `
body{background:var(--bg);color:var(--ink);font:400 1.0625rem/1.6 'Hanken Grotesk',sans-serif}
.side{position:fixed;z-index:2;inset:0;background:var(--pop);color:var(--bg);--focus:var(--bg);clip-path:inset(0 calc(62vw*var(--p,1)) 0 0)}
.in{width:38vw;height:100%;padding:clamp(28px,7vh,64px) 4vw clamp(24px,5vh,44px);display:flex;flex-direction:column;gap:22px}
.who{transform-origin:0 0;transform:scale(var(--k,1))}
.photo{width:92px;height:92px;object-fit:cover;border-radius:50%;margin-bottom:16px;border:4px solid var(--acc)}
h1{font-size:clamp(2.3rem,4.5vw,4.4rem);line-height:.94;font-weight:900;letter-spacing:-.045em}
.role{font-size:clamp(1rem,1.35vw,1.25rem);line-height:1.3;font-weight:600;margin-top:.8em;max-width:24em}
nav{display:grid;justify-items:start;gap:0;margin:auto 0;opacity:calc(var(--p,1)*3 - 2)}
nav a{text-decoration:none;padding:4px 0;font-weight:600;transition:transform .3s}
nav a.on{font-weight:900;transform:translateX(26px)}nav a{position:relative}nav a::before{content:'';position:absolute;left:-26px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:var(--acc);transform:scale(0);transition:transform .3s}nav a.on::before{transform:none}
.contact{margin-top:auto;display:grid;justify-items:start;gap:5px}
.contact a{text-underline-offset:4px;text-decoration-color:var(--acc);text-decoration-thickness:3px;font-weight:600}
.contact b{font-size:1.3rem;line-height:1.2}
.print{margin-top:12px;background:var(--acc);color:var(--acci);border:0;border-radius:99px;padding:12px 22px;font-weight:800;transition:transform .2s}.print:hover{transform:scale(1.05)}
main{margin-left:38vw;padding:72px 6vw 90px;min-width:0;max-width:1100px}.cover main{padding-top:calc(100vh + 40px)}
section{scroll-margin-top:56px}section+section{margin-top:104px}
h2{font-size:clamp(2rem,3.3vw,3.1rem);line-height:1;font-weight:900;letter-spacing:-.04em;margin-bottom:32px}
.about{font-size:clamp(1.35rem,1.9vw,1.8rem);line-height:1.4;font-weight:500;letter-spacing:-.015em}.about p+p{margin-top:.7em}
.line{position:relative;padding-left:42px}
.line::before,.line::after{content:'';position:absolute;left:8px;top:10px;bottom:0;width:6px;border-radius:6px;background:var(--tint)}
.line::after{background:var(--pop);transform:scaleY(var(--fill,1));transform-origin:top}
.stop{position:relative}.stop+.stop{margin-top:44px}
.stop::before{content:'';position:absolute;z-index:1;left:-42px;top:4px;width:22px;height:22px;border-radius:50%;background:var(--acc);border:5px solid var(--pop)}
h3{font-size:1.35rem;line-height:1.25;font-weight:800;letter-spacing:-.02em}
.meta{color:var(--soft);margin-top:2px;font-weight:500}
.text{margin-top:10px;max-width:62ch}.text p+p,.text ul{margin-top:6px}.text li{padding-left:20px;position:relative}.text li+li{margin-top:4px}.text li::before{content:'';position:absolute;left:0;top:.52em;width:9px;height:9px;border-radius:50%;background:var(--pop)}
.proj{display:grid;gap:4px;padding:32px 0;border-top:3px solid var(--tint)}
.proj h3{font-size:clamp(1.5rem,2.2vw,2.1rem);line-height:1.08;letter-spacing:-.035em}.proj h3 a{text-decoration-color:var(--pop);text-decoration-thickness:4px;text-underline-offset:6px}
.proj:first-of-type{border:0;border-radius:22px;padding:clamp(24px,3.4vw,44px);background:var(--acc);color:var(--acci)}.proj:first-of-type h3{font-size:clamp(1.9rem,3.5vw,3.3rem);line-height:1}.proj:first-of-type h3 a{text-decoration-color:var(--acci)}.proj:first-of-type .text{font-size:1.18rem;line-height:1.5}.proj:first-of-type .with{color:inherit}.proj:first-of-type .text li::before{background:var(--acci)}.proj:first-of-type+.proj{border:0}
.shot{border-radius:14px;margin-bottom:16px;width:100%;aspect-ratio:16/9;object-fit:cover}
.with{color:var(--soft);margin-top:8px;font-weight:500}
.skills{display:flex;flex-wrap:wrap;gap:10px}.skills li{background:var(--tint);border-radius:99px;padding:9px 20px;font-weight:700;font-size:1.12rem;transition:background .2s,color .2s}.skills li:hover{background:var(--pop);color:var(--bg)}
.cert{padding:16px 0;border-top:3px solid var(--tint)}.credit{margin-top:90px;color:var(--soft);font-size:.92rem}
@media(max-height:620px){nav{display:none}}
@media screen and (max-width:860px){.side{position:static;clip-path:none}.in{width:auto;min-height:88vh;min-height:88svh;height:auto;padding:44px 24px 30px}nav{display:none}h1{font-size:clamp(3.1rem,18vw,7rem)}.role{font-size:1.35rem}.photo{width:120px;height:120px}main,.cover main{margin:0;padding:72px 24px 64px}section+section{margin-top:84px}.proj:first-of-type{margin:0 -10px}}
@media print{@page{margin:14mm}:root{--bg:#fff;--ink:#111;--soft:#444;--tint:#e5e5e5;--pop:#333;--acc:#fff;--acci:#111}body{font-size:10pt;line-height:1.4}.side{position:static;clip-path:none;background:none;color:#111}.in{width:auto;height:auto;padding:0;gap:6px}.who{transform:none}.photo,nav,.play,.print,.credit,.shot{display:none}h1{font-size:22pt}.role{margin-top:2px;font-size:11pt;max-width:none}.contact{display:flex;flex-wrap:wrap;gap:2px 14px;margin:0;font-size:9.5pt}.contact b{display:none}main,.cover main{margin:0;max-width:none;padding:10px 0 0}section+section{margin-top:14px}h2{font-size:12.5pt;margin-bottom:6px;letter-spacing:0}.about{font-size:10pt;letter-spacing:0}.line{padding:0}.line::before,.line::after,.stop::before{display:none}.stop+.stop{margin-top:9px}h3,.proj h3,.proj:first-of-type h3{font-size:10.5pt;letter-spacing:0}.proj,.proj:first-of-type{padding:6px 0;border:0;background:none}.text,.proj:first-of-type .text{font-size:10pt;margin-top:3px;max-width:none}.stop,.proj{break-inside:avoid}.skills{gap:2px 12px}.skills li{padding:0;background:none;font-size:10pt;font-weight:400}.cert{padding:1px 0;border:0}}`,
  body(d, h) {
    const stops = (list) => `<div class="line">${list.map((w) => `<article class="stop"><h3>${h.e(w.title || w.place)}</h3><p class="meta">${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p><div class="text">${h.text(w.about)}</div></article>`).join('')}</div>`;
    const parts = {
      about: d.about && `<div class="about">${h.text(d.about)}</div>`,
      projects: d.projects.length && d.projects.map((p) => `<article class="proj">${h.shot(p)}<h3>${h.a(p.link, h.e(p.title)) || h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="with">Made with ${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${p.linkText ? h.a(p.link, h.e(p.linkText)) : ''}</article>`).join(''),
      work: d.work.length && stops(d.work),
      skills: d.skills.length && `<ul class="skills">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>`,
      education: d.education.length && stops(d.education),
      certificates: d.certificates.length && `<ul>${d.certificates.map((c) => `<li class="cert"><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p class="meta">${h.e(c.by)}</p></li>`).join('')}</ul>`,
      carry: d.carry.length && d.carry.map((c) => `<article class="proj"><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
    };
    return `<header class="side"><div class="in"><div class="who">${h.photo(d)}<h1>${h.e(h.name(d))}</h1><p class="role">${h.e(d.role)}</p></div>
<nav aria-label="Sections">${h.arrange(d, parts, (id, t) => `<a href="#${id}">${t}</a>`)}</nav>
<div class="contact">${d.closing ? `<b>${h.e(d.closing)}</b>` : ''}${d.location ? `<span>${h.e(d.location)}</span>` : ''}${h.contactLinks(d)}<button class="print" type="button" onclick="print()">Print as resume</button></div></div></header>
<main>${h.arrange(d, parts, (id, t, html) => `<section id="${id}"><h2>${t}</h2>${html}</section>`)}${h.credit(d)}</main>`;
  },
  js: `var links=[].slice.call(document.querySelectorAll('nav a')),secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))}),lines=document.querySelectorAll('.line');
var side=document.querySelector('.side'),who=document.querySelector('.who'),K=1;
function size(){var on=!still&&innerWidth>860&&innerHeight>480;document.body.classList.toggle('cover',on);K=on?Math.max(1,Math.min(2.9,innerHeight*.62/who.offsetHeight,innerWidth*.88/who.offsetWidth)):1;tick()}
function tick(){var H=innerHeight,now=0,p=document.body.classList.contains('cover')?Math.min(1,scrollY/(H*.8)):1;side.style.setProperty('--p',p);who.style.setProperty('--k',K-(K-1)*p);secs.forEach(function(s,i){if(s.getBoundingClientRect().top<H*.4)now=i});if(scrollY+H>document.documentElement.scrollHeight-4&&scrollY>0)now=secs.length-1;if(scrollY<40)now=0;links.forEach(function(a,i){a.classList.toggle('on',i===now)});
if(!still)lines.forEach(function(l){var r=l.getBoundingClientRect();l.style.setProperty('--fill',Math.max(0,Math.min(1,(H*.72-r.top)/r.height)))})}
addEventListener('scroll',tick,{passive:true});addEventListener('resize',size);document.fonts.ready.then(size);addEventListener('beforeprint',function(){lines.forEach(function(l){l.style.setProperty('--fill',1)})});size();`,
});
