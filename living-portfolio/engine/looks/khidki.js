// Khidki: a small desktop. Everything is a window you can open, drag and close. On phones the windows stack.
Living.looks.push({
  id: 'khidki', name: 'Khidki', line: 'A small computer desktop with windows to open and drag.', good: 'Students and playful people',
  colours: [
    { id: 'sunset', name: 'Sunset', swatch: ['#ff7a59', '#5b2a9d'], vars: { sky: '#ff9d6c', sky2: '#ffd98a', sun: '#fff3c4', h1: '#e0457b', h2: '#8e2f8f', h3: '#43206f', ink: '#2a1247', paper: '#ffffff', pop: '#5b2a9d', tint: '#f3e9ff' } },
    { id: 'tea', name: 'Tea garden', swatch: ['#6fd3c0', '#0b6b4f'], vars: { sky: '#7fd9e8', sky2: '#d8f7d0', sun: '#fff7b8', h1: '#43b581', h2: '#1c8a60', h3: '#0a5a45', ink: '#05352b', paper: '#ffffff', pop: '#0b6b4f', tint: '#def6ea' } },
    { id: 'moon', name: 'Moonlight', swatch: ['#1b2a78', '#ffcf5c'], vars: { sky: '#16205f', sky2: '#5d4fc4', sun: '#fff0c2', h1: '#3a349c', h2: '#262376', h3: '#14134d', ink: '#14134d', paper: '#ffffff', pop: '#3a349c', tint: '#e9e8ff' } },
    { id: 'candy', name: 'Candy', swatch: ['#ff9fd0', '#0077d9'], vars: { sky: '#8fd6ff', sky2: '#ffd3ec', sun: '#ffffff', h1: '#ff8cc6', h2: '#f0569f', h3: '#b8277c', ink: '#48083a', paper: '#ffffff', pop: '#b8277c', tint: '#ffe6f4' } },
  ],
  fonts: ['Golos Text'],
  css: `
body{background:var(--sky);color:var(--ink);font:400 1rem/1.58 'Golos Text',sans-serif;min-height:100vh}
.wall{position:fixed;inset:0;width:100%;height:100%;z-index:-1}
.bar{display:flex;gap:18px;justify-content:space-between;align-items:center;background:var(--paper);padding:9px 20px;font-weight:600}
.desk{padding:22px 16px 40px;display:grid;gap:20px;max-width:760px;margin:auto}
.win{background:var(--paper);border-radius:14px;overflow:hidden;box-shadow:0 0 0 3px var(--ink),9px 9px 0 3px rgba(0,0,0,.2)}
.top{display:flex;align-items:center;justify-content:space-between;background:var(--pop);color:#fff;border-bottom:3px solid var(--ink);padding:0 8px 0 16px;min-height:42px}
.top h2{font-size:1rem;font-weight:600}.x{display:none;width:28px;height:28px;border:0;border-radius:7px;background:#fff;color:var(--ink);font-weight:800;line-height:1}
.in{padding:24px}
.hi{display:flex;gap:22px;align-items:center;margin-bottom:18px}.photo{width:112px;height:112px;border-radius:14px;object-fit:cover;box-shadow:0 0 0 3px var(--ink);flex:none}
h1{font-size:clamp(2rem,5vw,2.9rem);line-height:1.02;font-weight:800;letter-spacing:-.035em}.role{font-weight:500;margin-top:8px;font-size:1.08rem;line-height:1.4}
.text p+p,.text ul{margin-top:8px}.text li{position:relative;padding-left:20px}.text li+li{margin-top:4px}.text li::before{content:'';position:absolute;left:2px;top:.55em;width:8px;height:8px;background:var(--pop);border-radius:2px}
details{border-radius:10px;background:var(--tint)}details+details{margin-top:10px}
summary{cursor:pointer;list-style:none;display:flex;gap:14px;align-items:center;padding:13px 16px;font-weight:600;font-size:1.06rem;line-height:1.3}summary::-webkit-details-marker{display:none}
summary svg{flex:none;width:32px;height:27px;overflow:visible}.lid{transform-origin:50% 100%;transition:transform .25s}details[open] .lid,summary:hover .lid{transform:skewX(-14deg) scaleY(.82)}
.body{padding:2px 16px 18px}.shot{border-radius:9px;width:100%;max-height:300px;object-fit:cover}.shot,.play,.video{margin-bottom:12px}.with{margin-top:8px;font-weight:500}
.open{display:inline-block;margin-top:14px;background:var(--pop);color:#fff;text-decoration:none;font-weight:600;padding:9px 16px;border-radius:9px}.open:hover{background:var(--ink)}
.item+.item{margin-top:22px}.item h3{font-size:1.1rem;line-height:1.35}.item .meta{opacity:.78;margin-bottom:6px}
.skills{display:flex;flex-wrap:wrap;gap:8px}.skills li{background:var(--tint);border-radius:8px;padding:6px 12px;font-weight:500}
.contact{display:grid;gap:8px;justify-items:start;font-weight:500}.contact a{text-decoration-color:var(--pop);text-decoration-thickness:2px;text-underline-offset:4px}
.dock{display:none}.credit{margin-top:16px;font-size:.88rem}
.live{height:100vh;overflow:hidden}.live .bar{position:relative;z-index:9999}
.live .desk{position:fixed;inset:44px 0 0;max-width:none;padding:0;display:block}
.live .win{position:absolute;width:var(--w,440px);display:flex;flex-direction:column;max-height:calc(100vh - 170px);transition:opacity .18s,transform .18s,visibility .18s}
.live .win.shut{opacity:0;visibility:hidden;transform:translateY(40px) scale(.86)}
.live .in{overflow:auto;overscroll-behavior:contain}.live .top{cursor:grab;touch-action:none;user-select:none;flex:none}.live .top:active{cursor:grabbing}.live .x{display:block}.live .x:hover{background:#ffd7d7}
.live .win:not(.front) .top{background:var(--tint);color:var(--ink)}
.live .dock{position:fixed;z-index:9999;left:50%;bottom:18px;transform:translateX(-50%);display:flex;gap:6px;background:var(--paper);box-shadow:0 0 0 3px var(--ink);border-radius:16px;padding:8px;max-width:calc(100vw - 30px);overflow:auto}
.dock button{border:0;background:none;border-radius:10px;padding:10px 15px;font-weight:600;white-space:nowrap;transition:transform .18s,background .18s}.dock button:hover{background:var(--tint);transform:translateY(-3px)}.dock .up{background:var(--pop);color:#fff}.dock .up:hover{background:var(--pop)}`,
  body(d, h) {
    const items = (l) => l.map((w) => `<article class="item"><h3>${h.e(w.title || w.place)}</h3><p class="meta">${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p><div class="text">${h.text(w.about)}</div></article>`).join('');
    const folder = '<svg viewBox="0 0 32 27" aria-hidden="true"><path d="M1.5 25V4a2 2 0 0 1 2-2h8l3 4h14a2 2 0 0 1 2 2v17z" fill="#f2a900" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><path class="lid" d="M1.5 25V11h29v14z" fill="#ffd34d" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/></svg>';
    const win = (id, t, html) => `<section class="win" id="w-${id}" aria-label="${t}"><div class="top"><h2>${t}</h2><button class="x" type="button" aria-label="Close ${t}">&times;</button></div><div class="in">${html}</div></section>`;
    const parts = {
      carry: d.carry.length && d.carry.map((c) => `<article class="item"><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
      projects: d.projects.length && d.projects.map((p, i) => `<details${i ? '' : ' open'}><summary>${folder}${h.e(p.title)}</summary><div class="body">${h.shot(p)}<div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="with">Made with ${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'Open project', 'open')}</div></details>`).join(''),
      work: d.work.length && items(d.work),
      skills: d.skills.length && `<ul class="skills">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>`,
      education: d.education.length && items(d.education),
      certificates: d.certificates.length && d.certificates.map((c) => `<article class="item"><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p>${h.e(c.by)}</p></article>`).join(''),
    };
    return `<svg class="wall" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky)"/><stop offset=".75" stop-color="var(--sky2)"/></linearGradient></defs><path fill="url(#sk)" d="M0 0h1600v900H0z"/><circle id="sun" cx="1130" cy="430" r="150" fill="var(--sun)"/><path data-d="10" d="M-60 640Q180 420 430 590T900 540t420 60 360-80v400H-60z" fill="var(--h1)"/><path data-d="22" d="M-60 740Q220 560 520 700t520-20 640 40v220H-60z" fill="var(--h2)"/><path data-d="40" d="M-60 830Q300 700 700 800t980-30v200H-60z" fill="var(--h3)"/></svg>
<div class="bar"><span>${h.e(h.name(d))}</span><time></time></div>
<main class="desk">${win('hello', 'Hello', `<div class="hi">${h.photo(d)}<div><h1>${h.e(h.name(d))}</h1><p class="role">${h.e(d.role)}</p></div></div><div class="text">${h.text(d.about)}</div>`)}
${h.arrange(d, parts, (k, t, html) => win(k, t, html))}
${h.contacts(d).length || d.location || d.closing || d.credit ? win('contact', 'Contact', `${d.closing ? `<h3>${h.e(d.closing)}</h3>` : ''}<div class="contact">${h.contactLinks(d)}${d.location ? `<span>${h.e(d.location)}</span>` : ''}</div>${h.credit(d)}`) : ''}</main><nav class="dock" aria-label="Windows"></nav>`;
  },
  js: `var wins=[].slice.call(document.querySelectorAll('.win')),dock=document.querySelector('.dock'),desk=document.querySelector('.desk'),z=10,live=false,clock=document.querySelector('time');
function tell(){clock.textContent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}tell();setInterval(tell,20000);
function front(w){wins.forEach(function(o){o.classList.toggle('front',o===w)});if(w)w.style.zIndex=++z}
function sync(){wins.forEach(function(w,i){var b=dock.children[i],up=!w.classList.contains('shut');b.classList.toggle('up',up);b.setAttribute('aria-pressed',up)})}
function top(){var o=wins.filter(function(w){return!w.classList.contains('shut')}).sort(function(a,b){return b.style.zIndex-a.style.zIndex});front(o[0])}
wins.forEach(function(w){var b=document.createElement('button');b.type='button';b.textContent=w.querySelector('h2').textContent;b.onclick=function(){var shut=w.classList.contains('shut');if(!shut&&w.classList.contains('front')){w.classList.add('shut');top()}else{w.classList.remove('shut');front(w)}sync()};dock.appendChild(b);
w.querySelector('.x').onclick=function(){w.classList.add('shut');top();sync();b.focus()};
w.addEventListener('pointerdown',function(){if(live)front(w)});
var bar=w.querySelector('.top'),from=null;bar.addEventListener('pointerdown',function(e){if(!live||e.target.closest('.x'))return;from={x:e.clientX-w.offsetLeft,y:e.clientY-w.offsetTop};bar.setPointerCapture(e.pointerId)});
bar.addEventListener('pointermove',function(e){if(!from)return;w.style.left=Math.max(80-w.offsetWidth,Math.min(desk.clientWidth-80,e.clientX-from.x))+'px';w.style.top=Math.max(0,Math.min(desk.clientHeight-60,e.clientY-from.y))+'px'});
bar.addEventListener('pointerup',function(){from=null});bar.addEventListener('pointercancel',function(){from=null})});
function mode(){var want=innerWidth>=900&&innerHeight>=520;if(want===live)return;live=want;document.body.classList.toggle('live',live);if(!live){wins.forEach(function(w){w.classList.remove('shut')});return}
var W=desk.clientWidth,wide=Math.min(560,W*.42);wins.forEach(function(w,i){w.style.setProperty('--w',(i<2?wide:Math.min(460,W*.36))+'px');w.style.left=(i===0?W*.055:i===1?W*.055+wide+W*.035:W*.2+((i-2)*70)%(W*.34))+'px';w.style.top=(i===0?46:i===1?84:120+((i-2)*38)%150)+'px';w.classList.toggle('shut',i>1)});if(wins[1])wins[1].style.zIndex=++z;front(wins[0]);sync()}
mode();addEventListener('resize',mode);
if(!still)addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5;document.querySelectorAll('.wall [data-d]').forEach(function(p){p.setAttribute('transform','translate('+(-x*p.dataset.d)+' 0)')});document.getElementById('sun').setAttribute('transform','translate('+(-x*6)+' 0)')});`,
});
