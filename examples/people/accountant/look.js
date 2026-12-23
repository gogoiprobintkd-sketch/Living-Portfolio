// A ledger and one good fountain pen. The pen rules the month-end: 12 days, then 4.
Living.looks.push({
  id: 'ledger', name: 'Ledger', line: 'A fountain pen closes the month in a ledger, first in 12 days, then in 4.', good: 'Made for Suresh',
  colours: [
    { id: 'bottle', name: 'Bottle green', swatch: ['#0a3a2c', '#f0a030'], vars: { cover: '#0a3a2c', coveri: '#eef8ec', deep: '#062a20', paper: '#dcefdc', ink: '#0d2140', soft: '#38506a', rule: '#a5cdb0', red: '#b3202c', nib: '#f3c766', nibd: '#9a6414', body1: '#ffb45a', body2: '#c65a12', body3: '#5c1f06', line2: '#f0a030', line3: '#8fdcb4' } },
    { id: 'inkblue', name: 'Royal ink', swatch: ['#17296f', '#ff7a4d'], vars: { cover: '#17296f', coveri: '#eff3ff', deep: '#0f1c52', paper: '#dde7fb', ink: '#101a4a', soft: '#434f82', rule: '#adc0ea', red: '#b3202c', nib: '#f4d488', nibd: '#9a6b1c', body1: '#ff9a78', body2: '#d23c1c', body3: '#5e1206', line2: '#ff9d7a', line3: '#9cc4ff' } },
    { id: 'madder', name: 'Red leather', swatch: ['#5e1022', '#5fc7c0'], vars: { cover: '#5e1022', coveri: '#fff0ee', deep: '#450916', paper: '#f7dfe0', ink: '#33101c', soft: '#6d4350', rule: '#e0b2b7', red: '#a81a34', nib: '#f3cd7c', nibd: '#946016', body1: '#6fd6cf', body2: '#147a78', body3: '#063a3c', line2: '#f3cd7c', line3: '#8ee0da' } },
  ],
  read: ['coveri cover', 'ink paper', 'soft paper', 'red paper', 'coveri deep', 'line2 deep', 'line3 deep'],
  fonts: ['Rozha One', 'Hanken Grotesk'],
  css: `
body{background:var(--paper);color:var(--ink);font:450 1.125rem/1.55 'Hanken Grotesk',sans-serif;font-variant-numeric:tabular-nums;overflow-x:clip}
:root{--pad:clamp(22px,6vw,96px);--date:clamp(150px,19vw,290px)}
h1,h2,h3{font-family:'Rozha One',serif;font-weight:400;line-height:1.02;letter-spacing:-.012em;text-wrap:balance}
a{text-underline-offset:5px;text-decoration-thickness:2px}
.cover{background:var(--cover);color:var(--coveri);padding:clamp(34px,7vh,76px) var(--pad) clamp(28px,5vh,52px);min-height:46vh;min-height:46svh;display:flex;flex-direction:column;justify-content:center;border-bottom:7px solid var(--deep)}
h1{font-size:clamp(4rem,10.4vw,10.5rem);line-height:.88;max-width:8.2em}
.role{font-size:clamp(1.25rem,1.75vw,1.65rem);line-height:1.3;margin-top:24px;max-width:32em;font-weight:500}
.reach{display:flex;flex-wrap:wrap;gap:4px 26px;margin-top:16px;font-weight:600}.reach a{padding:5px 0}
.close{position:relative;height:250vh;--l:var(--pad)}
.sheet{position:sticky;top:0;height:100vh;height:100svh;min-height:600px;--w:min(62vw,1050px);--c:calc(var(--w)/var(--n));overflow-x:clip}
.grid{position:absolute;left:var(--l);top:0;width:var(--w);height:60%;border-bottom:1px solid var(--rule);display:grid;grid-template-columns:repeat(var(--n),1fr);border-left:1px solid var(--rule)}
.day{border:0;border-right:1px solid var(--rule);background:none;padding:18px 0 0;display:flex;align-items:flex-start;justify-content:center;font:400 clamp(.95rem,2vw,1.9rem)/1 'Rozha One',serif;height:100%;touch-action:manipulation;transition:background .2s}
.day:hover,.day.on{background:var(--rule)}
.row{position:absolute;left:var(--l);width:var(--w);pointer-events:none}
.r1{top:17%}.r2{top:43%}
.row b{display:block;font:600 1.0625rem/1.2 'Hanken Grotesk',sans-serif;margin-bottom:6px;padding-left:10px}
.row b span{background:var(--paper);padding:2px 6px 2px 0}
.row svg{display:block;width:100%;height:34px;overflow:visible}
.ink{fill:none;stroke:var(--ink);stroke-width:9;stroke-linecap:round;vector-effect:non-scaling-stroke}
.end{position:absolute;bottom:-26px;height:92px;width:12px;border:solid var(--red);border-width:0 4px;transform-origin:top;margin-left:-6px}
.r1 .end{left:100%}
.saved{position:absolute;left:calc(var(--c)*var(--m) + 26px);bottom:-22px;font:400 clamp(1.7rem,4.6vw,4.7rem)/.95 'Rozha One',serif;color:var(--red);white-space:nowrap;background:var(--paper);padding:0 14px}
.told{position:absolute;left:var(--l);top:63%;width:min(var(--w),760px);background:var(--paper);padding:14px 26px 14px 0}
.told h2{font-size:clamp(1.9rem,3.5vw,3.3rem);margin-bottom:14px}
.told .text{max-width:36em}.text p+p{margin-top:8px}
.ask{position:absolute;left:calc(var(--l) + 1px);top:29%;max-width:var(--w);padding:4px 14px 4px 10px;background:var(--paper);font-weight:650;pointer-events:none}
.pen{position:absolute;left:0;top:0;width:min(47vw,690px);transform-origin:0 50%;pointer-events:none;z-index:3;will-change:transform;filter:drop-shadow(-10px 22px 9px rgba(0,20,20,.3))}
.pen svg{display:block;width:100%;overflow:visible}
main>section{position:relative;padding:clamp(60px,10vh,110px) var(--pad)}
main>section.close{padding:0;border:0}main>section.close::before,main>section.about::before{display:none}
main>section:not(.dark)::before{content:'';position:absolute;top:0;bottom:0;left:calc(var(--pad) + var(--date));width:6px;border:solid var(--red);border-width:0 1.5px;opacity:.75}
main>section+section{border-top:1px solid var(--rule)}
h2{font-size:clamp(2.1rem,4vw,3.7rem)}
.body{margin-left:calc(var(--date) + 44px)}
.lines h2,.about h2{margin:0 0 34px calc(var(--date) + 44px)}
.entry{display:grid;grid-template-columns:var(--date) 1fr 54px;column-gap:0;padding:26px 0;border-top:1px solid var(--rule)}
.entry:last-child{border-bottom:1px solid var(--rule)}
.entry .when{padding-right:22px;font-weight:600;color:var(--soft)}
.entry .what{padding-left:44px;max-width:44em}
.entry h3{font-size:clamp(1.45rem,2.1vw,2rem);line-height:1.12}
.entry h3.when{font-weight:400}.entry .place{font-weight:600;margin-top:3px}.entry .text{margin-top:8px}
.text li{padding-left:20px;position:relative}.text li::before{content:'';position:absolute;left:0;top:.72em;width:11px;height:2px;background:var(--red)}
.tick{width:42px;height:42px;fill:none;stroke:var(--red);stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round}
.tick path,.dbl path{stroke-dasharray:1;stroke-dashoffset:var(--off,0);transition:stroke-dashoffset .7s cubic-bezier(.3,.7,.2,1)}
.about .text p:first-child{font:400 clamp(2.5rem,6.2vw,6rem)/1 'Rozha One',serif;letter-spacing:-.015em;margin-bottom:30px;text-wrap:balance}
.about .text{font-size:1.25rem;max-width:58rem}.about .text p+p{max-width:32em}
main>section.about{background:var(--cover);color:var(--coveri);border:0}main>section.about+section{border:0}
.skills{display:grid;grid-template-columns:repeat(2,1fr);column-gap:44px}
.skills li{font:400 clamp(1.35rem,2.2vw,2rem)/1.15 'Rozha One',serif;padding:14px 0;border-bottom:1px solid var(--rule)}
.job{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(30px,6vw,96px);align-items:center;padding:clamp(56px,9vh,100px) var(--pad);border-top:1px solid var(--rule)}
.job h3{font-size:clamp(2rem,3.7vw,3.5rem);margin-bottom:18px}.job .text{max-width:30em}
.projects{padding:0!important}.projects::before{display:none}.projects>h2{padding:clamp(56px,9vh,100px) var(--pad) 40px}
.dark{background:var(--deep);color:var(--coveri);border:0}
.hint{font-weight:650;margin:0 0 12px}.small{font-size:.95rem;margin-top:12px}
.vouch{border-top:3px solid var(--ink);border-bottom:3px double var(--ink)}
.vouch button{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;width:100%;min-height:46px;align-items:center;text-align:left;border:0;border-bottom:1px solid var(--rule);background:none;padding:7px 10px;position:relative}
.vouch button:last-child{border:0}.vouch button span:last-child{text-align:right;font-weight:650}
.vouch button:hover,.vouch button[aria-pressed=true]{background:var(--rule)}
.vouch button::after{content:'';position:absolute;inset:1px 0;border:4px solid var(--red);border-radius:22px;clip-path:inset(0 100% 0 0);transition:clip-path .6s cubic-bezier(.3,.7,.2,1)}
.vouch.got button.twin::after{clip-path:inset(0)}.vouch.got button.twin{background:none}
.found{margin-top:14px;min-height:3.2em;font-weight:650}.show{background:none;border:0;padding:8px 0;text-decoration:underline;text-underline-offset:5px;font-weight:650}
.books{display:grid;grid-template-columns:1fr 1fr;gap:clamp(18px,4vw,60px);--t:1}
.book{position:relative;height:290px;background:var(--cover);border-top:5px solid var(--line3);padding:12px 14px;font-weight:650}
.book:last-child{border-color:var(--line2)}
.book.full::after{content:'';position:absolute;left:14px;right:14px;bottom:16px;height:9px;border:solid var(--coveri);border-width:3px 0}
.moves{position:absolute;left:0;top:58px;width:50%;padding-right:clamp(9px,2vw,30px);pointer-events:none}
.moves i{display:block;height:9px;margin:0 14px 19px;border-radius:5px;background:var(--coveri)}
.stage{position:relative}
input[type=range]{width:100%;height:44px;margin:14px 0 0;accent-color:var(--line2);cursor:pointer;touch-action:pan-y}
.cash{display:block}.cash .words{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:0 clamp(30px,6vw,96px);align-items:end}
.flow{display:block;width:100%;height:clamp(230px,38vh,380px);margin-top:44px;overflow:visible}
.flow path{fill:none;stroke-width:7;stroke-linecap:round;vector-effect:non-scaling-stroke}
.names{display:flex;gap:28px;flex-wrap:wrap;margin-top:18px;font-weight:650}.names span::before{content:'';display:inline-block;width:26px;height:7px;border-radius:4px;background:var(--k);margin-right:9px;vertical-align:middle}
.projects>*+.dark{border:0}
footer{position:relative;background:var(--cover);color:var(--coveri);padding:clamp(90px,17vh,170px) var(--pad) 40px;overflow:clip}
footer h2{font-size:clamp(2.9rem,8vw,8rem);line-height:.94;max-width:8.5em}
.rules{position:relative;width:min(56vw,860px);margin:34px 0 44px}.dbl{display:block;width:100%;height:24px;overflow:visible;fill:none;stroke:var(--line2);stroke-width:5;stroke-linecap:round}.dbl path{vector-effect:non-scaling-stroke;transition:none}
footer .out{display:flex;flex-wrap:wrap;gap:10px 34px;font-size:1.3rem;font-weight:650;align-items:baseline}
footer .out a{padding:6px 0}
.print{border:2px solid currentColor;background:none;padding:10px 18px;font-weight:650;margin-top:30px}
.print:hover{background:var(--coveri);color:var(--cover)}
.credit{margin-top:60px;font-size:.95rem}
.still .close{height:auto}.still .sheet{position:relative}
@media screen and (max-width:800px){
.grid{height:49%}.ask{top:23.5%;font-size:1rem;line-height:1.35}.entry .what{padding-right:10px}
:root{--date:0px}
h1{font-size:clamp(3.6rem,21vw,6.4rem)}.role{max-width:15em;margin-top:18px}
.close{--l:22px}.sheet{--w:calc(100vw - 44px);min-height:620px}
.day{font-size:1.05rem;padding-top:14px}.ink{stroke-width:7}
.r1{top:15%}.r2{top:35%}.told{top:51%;padding-right:0}.saved{padding:0 8px;left:calc(var(--c)*var(--m) + 16px)}
.pen{width:300px}
main>section:not(.dark)::before{left:10px}
main>section{padding-left:32px}
.body,.lines h2,.about h2{margin-left:0}
.entry{grid-template-columns:1fr 44px}.entry .when{grid-column:1/-1;margin-bottom:4px}.entry .what{padding-left:0}
.tick{width:34px;height:34px}
.skills{grid-template-columns:1fr}
.job,.cash .words{grid-template-columns:minmax(0,1fr)}.job{padding-left:22px;padding-right:22px}.projects>h2{padding-left:22px}
.vouch button{padding:7px 4px;font-size:1rem;gap:8px}
.book{height:250px;font-size:1rem;line-height:1.2}.rules{width:62vw}
}
@media print{@page{margin:14mm}body{font-size:10pt;line-height:1.4;background:#fff;color:#111}*{color:#111!important;background:none!important}.pen,.grid,.row,.ask,.play-area,.flow,.names,.tick,.print,.credit,footer,main>section::before{display:none!important}.cover{min-height:0;padding:0;border:0;display:block}h1{font-size:25pt;max-width:none}.role{font-size:12pt;margin:4px 0 0;max-width:none}.reach{margin:2px 0 0;font-size:10pt}.text,.job .text,.told .text,.about .text p+p,.entry .what{max-width:none}.close,.sheet{height:auto!important;min-height:0;position:static}.told{position:static;width:auto;padding:12px 0 0}.told h2,.job h3,.entry h3{font-size:12pt;margin:0 0 2px}main>section,.job,.projects>h2{padding:8px 0!important;border:0!important}.job,.cash .words{display:block}h2,.lines h2,.about h2{font-size:14pt;margin:0 0 5px}.about .text p:first-child{font-size:13pt;margin:0 0 4px}.about .text{font-size:10pt}.entry{grid-template-columns:44mm 1fr;padding:5px 0}.entry .what{padding:0}.skills{display:block}.skills li{display:inline-block;font:10pt 'Hanken Grotesk';padding:0 12px 0 0;border:0}.body{margin:0}.entry,.job{break-inside:avoid}}`,
  body(d, h) {
    const pen = (k) => `<div class="pen ${k}" aria-hidden="true"><svg viewBox="0 -45 760 90"><defs>
<linearGradient id="${k}b" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--body2)"/><stop offset=".2" stop-color="var(--body1)"/><stop offset=".3" stop-color="#fff" stop-opacity=".9"/><stop offset=".36" stop-color="var(--body1)"/><stop offset=".62" stop-color="var(--body2)"/><stop offset="1" stop-color="var(--body3)"/></linearGradient>
<linearGradient id="${k}k" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#20262b"/><stop offset=".25" stop-color="#8d989f"/><stop offset=".36" stop-color="#2b3238"/><stop offset="1" stop-color="#050708"/></linearGradient>
<linearGradient id="${k}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--nibd)"/><stop offset=".28" stop-color="#fff3cf"/><stop offset=".5" stop-color="var(--nib)"/><stop offset="1" stop-color="var(--nibd)"/></linearGradient></defs>
<path d="M22 5C50 13 80 17 118 17V-4H30Z" fill="#0a0d0f"/>
<path d="M0 0C28-3 52-22 92-23C104-23 112-19 122-18V18C112 19 104 23 92 23C52 22 28 3 0 0Z" fill="url(#${k}g)"/>
<path d="M44-9C62-16 78-17 98-17M44 9C62 16 78 17 98 17" fill="none" stroke="var(--nibd)" stroke-width="1.3"/>
<path d="M3 0H80" stroke="#3a2406" stroke-width="1.7"/><circle cx="83" cy="0" r="4.6" fill="#2a1a04"/>
<path d="M116-20C140-19 170-22 204-27V27C170 22 140 19 116 20Z" fill="url(#${k}k)"/>
<rect x="202" y="-29" width="9" height="58" rx="2" fill="url(#${k}g)"/>
<path d="M211-29C300-33 400-33 470-31V31C400 33 300 33 211 29Z" fill="url(#${k}b)"/>
<path d="M466-35H724C740-35 748-28 750-18V18C748 28 740 35 724 35H466Z" fill="url(#${k}b)"/>
<rect x="466" y="-36" width="7" height="72" rx="2" fill="url(#${k}g)"/><rect x="480" y="-36" width="20" height="72" rx="2" fill="url(#${k}g)"/><rect x="507" y="-36" width="5" height="72" rx="2" fill="url(#${k}g)"/>
<path d="M722-35C742-35 754-22 756-12V12C754 22 742 35 722 35Z" fill="url(#${k}k)"/><rect x="716" y="-36" width="7" height="72" rx="2" fill="url(#${k}g)"/>
<path d="M524-8H706C718-8 718 8 706 8H524C510 8 510-8 524-8Z" fill="url(#${k}g)" stroke="var(--nibd)" stroke-width="1"/></svg></div>`;
    const tick = '<svg class="tick" viewBox="0 0 42 42" aria-hidden="true"><path pathLength="1" d="M7 23C11 26 14 30 16 35C20 22 27 12 38 5"/></svg>';
    const entry = (when, title, place, about) => `<article class="entry"><p class="when">${h.e(when)}</p><div class="what">${title ? `<h3>${h.e(title)}</h3>` : ''}${place ? `<p class="place">${h.e(place)}</p>` : ''}<div class="text">${h.text(about)}</div></div>${tick}</article>`;
    // The month-end project becomes the opening scene.
    const days = (p) => { const m = p.title.match(/from (\d+) days to (\d+)/i); return m && +m[1] <= 31 && +m[2] < +m[1] ? [+m[1], +m[2]] : null; };
    const lead = d.projects.find(days);
    const [n, m] = lead ? days(lead) : [12, 4];
    const line = (id) => `<svg viewBox="0 0 1200 34" preserveAspectRatio="none" aria-hidden="true"><path class="ink" id="${id}" pathLength="1" d="M4 18C150 13 260 21 420 17S700 14 860 19S1080 15 1196 17"/></svg>`;
    const opening = lead ? `<section class="close" aria-labelledby="lead" style="--n:${n};--m:${m}"><div class="sheet" data-n="${n}" data-m="${m}">
<div class="grid" role="group" aria-label="Working days of the closing">${Array.from({ length: n }, (_, i) => `<button class="day" type="button" aria-label="Day ${i + 1}">${i + 1}</button>`).join('')}</div>
<div class="row r1"><b><span>Before: ${n} days</span></b>${line('before')}<i class="end"></i></div>
<div class="row r2"><b><span>Now: ${m} days</span></b><div style="width:calc(var(--c)*var(--m))">${line('now')}</div><i class="end" style="left:calc(var(--c)*var(--m))"></i><span class="saved">${n - m} days saved</span></div>
<div class="told"><h2 id="lead">${h.e(lead.title)}</h2><div class="text">${h.text(lead.about)}</div></div><p class="ask" aria-live="polite">Press any day to compare.</p>
${pen('p1')}</div></section>` : '';
    const vouchers = [['4 March', 'Vendor B', '86,400'], ['6 March', 'Vendor E', '1,12,750'], ['9 March', 'Vendor A', '48,900'], ['11 March', 'Vendor D', '2,36,180'], ['17 March', 'Vendor C', '86,040'], ['23 March', 'Vendor E', '1,12,750'], ['28 March', 'Vendor A', '49,800']];
    const job = (p) => {
      const words = `<div><h3>${h.a(p.link, h.e(p.title)) || h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="small">${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${p.linkText ? h.a(p.link, h.e(p.linkText)) : ''}</div>`;
      if (/duplicate/i.test(p.title)) return `<article class="job">${words}<div class="play-area"><p class="hint">One of these payments was made twice. Can you find it?</p><div class="vouch">${vouchers.map((v) => `<button type="button" aria-pressed="false"${v[1] === 'Vendor E' ? ' class="twin"' : ''}>${v.map((x) => `<span>${x}</span>`).join('')}</button>`).join('')}</div><p class="found" aria-live="polite">Press the two lines that match.</p><button class="show" type="button">Show me</button><p class="small">Sample figures, made up for this page.</p></div></article>`;
      if (/tally to sap/i.test(p.title)) return `<article class="job dark">${words}<div class="play-area"><div class="stage"><div class="books"><div class="book">Tally</div><div class="book">SAP Business One</div></div><div class="moves" aria-hidden="true">${[62, 88, 47, 75, 56, 82].map((w) => `<i style="width:calc(${w}% - 28px)"></i>`).join('')}</div></div><label class="small">Slide to move the books<input type="range" min="0" max="100" value="0"></label></div></article>`;
      if (/cash flow/i.test(p.title)) return `<article class="job cash"><div class="words">${words}<div class="play-area names"><span style="--k:var(--ink)">Plant 1</span><span style="--k:var(--red)">Plant 2</span><span style="--k:var(--body2)">Plant 3</span></div></div><svg class="flow" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" stroke="var(--ink)" d="M4 90C120 20 200 40 300 110S500 190 620 120S860 10 980 60S1120 120 1196 70"/><path pathLength="1" stroke="var(--red)" d="M4 170C110 230 220 200 320 160S520 60 640 150S850 240 960 180S1110 130 1196 160"/><path pathLength="1" stroke="var(--body2)" d="M4 250C140 280 230 290 340 240S540 260 660 270S840 130 970 250S1120 280 1196 240"/></svg><p class="small play-area">A drawing, not company figures.</p></article>`;
      return `<article class="job">${words}${h.shot(p)}</article>`;
    };
    const parts = {
      about: h.text(d.about),
      projects: d.projects.filter((p) => p !== lead).map(job).join(''),
      carry: d.carry.map((c) => `<article class="entry"><h3 class="when" style="color:var(--ink)">${h.e(c.title)}</h3><div class="what"><div class="text" style="margin:0">${h.text(c.about)}</div></div>${tick}</article>`).join(''),
      work: d.work.map((w) => entry(w.dates, w.title, w.place, w.about)).join(''),
      education: d.education.map((w) => entry(w.dates, w.title, w.place, w.about)).join(''),
      certificates: d.certificates.map((c) => `<article class="entry"><p class="when">${h.e(c.by)}</p><div class="what"><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3></div>${tick}</article>`).join(''),
      skills: d.skills.length ? `<ul class="skills body">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>` : '',
    };
    const cls = { projects: 'projects', about: 'about' };
    return `<header class="cover"><h1>${h.e(h.name(d))}</h1>${d.role ? `<p class="role">${h.e(d.role)}</p>` : ''}<div class="reach">${h.contactLinks(d)}</div></header>
<main>${opening}${h.arrange(d, parts, (k, t, html) => `<section class="${cls[k] || 'lines'}"><h2>${t}</h2>${k === 'about' ? `<div class="text body">${html}</div>` : k.startsWith('s-') ? `<div class="body">${html}</div>` : html}</section>`)}</main>
<footer><h2>${h.closing(d, 'Let us talk')}</h2><div class="rules"><svg class="dbl" viewBox="0 0 860 24" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 5C200 2 520 8 856 4"/><path pathLength="1" d="M4 19C260 22 560 16 856 19"/></svg>${pen('p2')}</div>
<div class="out">${h.contactLinks(d)}${d.location ? `<span>${h.e(d.location)}</span>` : ''}</div><button class="print" type="button" onclick="print()">Print as a resume</button>${h.credit(d)}</footer>`;
  },
  js: `
var root=document.documentElement,$=function(s,p){return (p||document).querySelector(s)},all=function(s,p){return [].slice.call((p||document).querySelectorAll(s))};
if(still)root.classList.add('still');
var clamp=function(v){return Math.max(0,Math.min(1,v))},part=function(p,a,b){return clamp((p-a)/(b-a))},mix=function(a,b,t){return a+(b-a)*t},soft=function(t){return t*t*(3-2*t)};
function draw(el,t){el.style.strokeDasharray='1 1.1';el.style.strokeDashoffset=1-t;el.style.opacity=t>0.002?1:0}
var sheet=$('.sheet'),p1=$('.pen.p1'),p2=$('.pen.p2'),now=0,want=0,busy=false;
function scene(p){
  var g=$('.grid').getBoundingClientRect(),s=sheet.getBoundingClientRect(),n=+sheet.dataset.n,m=+sheet.dataset.m,c=g.width/n,x0=g.left-s.left;
  var y=function(q){var b=$(q+' svg').getBoundingClientRect();return b.top-s.top+17},ya=y('.r1'),yb=y('.r2'),small=innerWidth<=800;
  var go=soft(part(p,.1,.32)),ink=part(p,.32,.72),done=part(p,.72,.84);
  var x=go<1?mix(x0+g.width,x0+3,go):mix(x0+3,x0+c*m,ink),Y=go<1?mix(ya,yb,go)-Math.sin(go*3.1416)*46:yb;
  if(done>0){Y=mix(yb-46,yb+44,done);if(done>=1){var off=soft(part(p,.84,1)),b=$('.saved').getBoundingClientRect();x=mix(x,small?s.width-20:b.right-s.left+26,off);Y=mix(Y,small?(ya+yb)/2+8:yb,off)}}
  var a=small?mix(-97,-50,go):mix(-41,-37,go),k=small?mix(.74,1,go):1;
  p1.style.transform='translate('+x+'px,'+(Y-p1.offsetHeight/2)+'px) rotate('+a+'deg) scale('+k+')';
  draw($('#now'),ink);$('.r2 .end').style.transform='scaleY('+done+')';$('.saved').style.opacity=done;
}
function aim(){if(!sheet)return 0;var b=$('.close').getBoundingClientRect(),run=b.height-innerHeight,start=innerHeight*.3;return clamp((start-b.top)/(run*.82+start))}
var dbl=all('.dbl path'),flow=all('.flow path');
function foot(){
  var r=$('.rules').getBoundingClientRect(),t=still?1:clamp((innerHeight-r.top)/Math.min(innerHeight*.42,Math.max(120,root.scrollHeight-scrollY-innerHeight+innerHeight-r.top)));
  var a=part(t,0,.46),b=part(t,.52,.98);draw(dbl[0],a);draw(dbl[1],b);
  var x=b>0?b:a>=1?1-part(t,.46,.52):a;
  p2.style.transform='translate('+(x*r.width)+'px,'+((b>0?19:5)-p2.offsetHeight/2)+'px) rotate('+(innerWidth<=800?-58:-33)+'deg)';
  flow.forEach(function(f,i){var q=f.ownerSVGElement.getBoundingClientRect();draw(f,still?1:clamp((innerHeight*.95-q.top)/(innerHeight*.6)-i*.08))});
}
function step(){now+=(want-now)*.16;if(Math.abs(want-now)<.0006)now=want;if(sheet)scene(now);foot();if(now!==want)requestAnimationFrame(step);else busy=false}
function wake(){want=still?1:aim();if(still)now=1;if(!busy){busy=true;requestAnimationFrame(step)}}
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake);addEventListener('load',wake);if(document.fonts)document.fonts.ready.then(wake);wake();
if(sheet){var n=+sheet.dataset.n,m=+sheet.dataset.m,days=all('.day'),say=$('.ask');
  days.forEach(function(b,i){b.onclick=function(){var k=i+1;days.forEach(function(o){o.classList.toggle('on',o===b)});
    var one=function(end){var e=k-end;return e<0?'books still open':e===0?'books closed today':'books closed '+e+(e===1?' day':' days')+' ago'};
    say.textContent='Day '+k+'. Before: '+one(n)+'. Now: '+one(m)+'.'}})}
var v=$('.vouch');
if(v){var list=all('button',v),found=$('.found'),show=$('.show'),win=function(){v.classList.add('got');found.textContent='Same vendor, same amount, 17 days apart. That is what a duplicate looks like.';show.hidden=true;list.forEach(function(b){b.setAttribute('aria-pressed',b.classList.contains('twin'))})};
  list.forEach(function(b){b.onclick=function(){if(v.classList.contains('got'))return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');var on=list.filter(function(o){return o.getAttribute('aria-pressed')==='true'});
    if(on.length<2){found.textContent='Now press the line that matches it.';return}
    if(on.every(function(o){return o.classList.contains('twin')}))win();else{on.forEach(function(o){o.setAttribute('aria-pressed','false')});found.textContent='Close, but not the same. Look at the vendor and the amount.'}}});
  show.onclick=win}
var range=$('input[type=range]');
if(range){var bits=all('.moves i'),book=all('.book')[1],move=function(){var t=range.value/100;var w=book.offsetLeft-$('.book').offsetLeft;bits.forEach(function(b,i){b.style.transform='translateX('+soft(part(t,i*.1,i*.1+.5))*w+'px)'});book.classList.toggle('full',t>=1)};range.oninput=move;addEventListener('resize',move);move()}
if(!still&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.style.setProperty('--off',0);io.unobserve(e.target)}})},{rootMargin:'0px 0px -22% 0px'});all('.tick').forEach(function(t){if(t.getBoundingClientRect().top>innerHeight){t.style.setProperty('--off',1);io.observe(t)}})}
`,
});
