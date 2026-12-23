// Poster: the name fills the screen and its letters stretch towards the pointer. Work stacks like posters on a wall.
Living.looks.push({
  id: 'poster', name: 'Poster', line: 'Your name fills the screen, and the letters stretch when touched.', good: 'Creators and designers',
  colours: [
    { id: 'mela', name: 'Mela', swatch: ['#ff2e7e', '#ffd000'], vars: { bg: '#ff2e7e', ink: '#24002b', c1: '#ffd000', c2: '#4b2bff', c2i: '#ffffff', c3: '#00c8a0' } },
    { id: 'mango', name: 'Mango', swatch: ['#ffb300', '#e8003d'], vars: { bg: '#ffb300', ink: '#2b0710', c1: '#ff6f91', c2: '#c4002f', c2i: '#ffffff', c3: '#7fe0ff' } },
    { id: 'electric', name: 'Electric', swatch: ['#3a2bff', '#c6ff3d'], vars: { bg: '#8f86ff', ink: '#0b0540', c1: '#c6ff3d', c2: '#2414d6', c2i: '#ffffff', c3: '#ff9ad5' } },
    { id: 'peacock', name: 'Peacock', swatch: ['#00bfa6', '#5a0a8c'], vars: { bg: '#00c9ae', ink: '#1d0436', c1: '#ffe14d', c2: '#5a0a8c', c2i: '#ffffff', c3: '#ff8a5c' } },
  ],
  fonts: ['Anybody', 'Familjen Grotesk'],
  css: `@media(max-width:360px){.look-poster h2{font-size:1.95rem}}
body{background:var(--bg);color:var(--ink);font:500 1.12rem/1.5 'Familjen Grotesk',sans-serif}
.hero{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;padding:26px clamp(16px,3vw,44px) 36px;overflow:hidden}
h1{flex:1;display:flex;flex-direction:column;justify-content:center;font-family:Anybody,sans-serif;font-weight:900;line-height:.8;text-transform:uppercase;touch-action:pan-y}
.word{display:flex;justify-content:space-between;white-space:nowrap;font-size:18vw}
.word span{display:block;font-variation-settings:'wdth' var(--w,100);cursor:default}
.under{display:grid;grid-template-columns:auto 1fr auto;gap:28px;align-items:end}
.photo{width:150px;height:180px;object-fit:cover;border-radius:12px;transform:rotate(-4deg)}
.role{font-size:clamp(1.3rem,2.6vw,2.1rem);line-height:1.15;font-weight:700;max-width:26ch}
.go{background:var(--ink);color:var(--bg);text-decoration:none;font-weight:700;border-radius:99px;padding:14px 26px;transition:transform .2s}.go:hover{transform:scale(1.07) rotate(-2deg)}
section{padding:clamp(60px,9vw,120px) clamp(16px,6vw,90px)}
h2{font:900 clamp(2.4rem,8vw,6.2rem)/.88 Anybody,sans-serif;font-variation-settings:'wdth' 125;letter-spacing:-.02em;margin-bottom:clamp(28px,4vw,54px)}
.k-about{background:var(--ink);color:var(--bg)}.k-about h2{display:none}.k-about .text{font-size:clamp(1.5rem,3.6vw,3rem);line-height:1.18;font-weight:700;max-width:26em}.k-about p+p{margin-top:.6em}
.card{border-radius:28px;padding:clamp(24px,4vw,56px);display:grid;grid-template-columns:1.2fr 1fr;gap:24px 52px;align-items:end;min-height:62vh;background:var(--c1);color:var(--ink)}
.card+.card{margin-top:26px}.card:nth-child(3n+2){background:var(--c2);color:var(--c2i)}.card:nth-child(3n){background:var(--c3)}
.card.stick{position:sticky;top:calc(4vh + var(--i)*12px)}
.card:not(:has(.shot)){grid-template-columns:1fr}
.card h3{font:900 clamp(1.9rem,5vw,4rem)/.92 Anybody,sans-serif;font-variation-settings:'wdth' 115;margin-bottom:18px}
.card .text{max-width:52ch}.with{margin-top:14px;font-weight:700}
.shot{border-radius:16px;width:100%;max-height:56vh;object-fit:cover}
.open{display:inline-block;margin-top:24px;background:var(--ink);color:#fff;border-radius:99px;padding:12px 24px;font-weight:700;text-decoration:none;transition:transform .2s}.open:hover{transform:scale(1.07) rotate(-2deg)}.card:nth-child(3n+2) .open{background:#fff;color:var(--c2)}
.text li{position:relative;padding-left:24px}.text li::before{content:'';position:absolute;left:0;top:.42em;width:12px;height:12px;background:currentColor;border-radius:3px}.text li+li,.text p+p,.text ul{margin-top:6px}
.k-skills{background:var(--c1);color:var(--ink);overflow:hidden}
.skills{display:flex;flex-wrap:wrap;gap:4px 26px;font:800 clamp(1.7rem,5vw,4rem)/1.05 Anybody,sans-serif}.skills li{font-variation-settings:'wdth' 90;transition:font-variation-settings .35s}.skills li:hover{font-variation-settings:'wdth' 150}
.k-work,.k-carry{background:var(--c2);color:var(--c2i)}.k-certificates{background:var(--c3);color:var(--ink)}
.row{display:grid;grid-template-columns:1fr 1.4fr;gap:8px 48px;padding:26px 0;border-top:4px solid currentColor}.row h3{font-size:1.6rem;line-height:1.15}
footer{background:var(--ink);color:var(--bg);padding:clamp(60px,9vw,120px) clamp(16px,6vw,90px) 36px}
.contact{display:grid;gap:6px;justify-items:start;font-size:clamp(1.3rem,3.6vw,2.6rem);font-weight:700;line-height:1.2}.contact a{text-decoration-thickness:4px;text-underline-offset:8px}.contact a:hover{color:var(--c1)}
.credit{margin-top:60px;font-size:.95rem}
@media(max-width:760px){.card,.row{grid-template-columns:1fr}.card{min-height:0}.under{grid-template-columns:auto 1fr}.photo{width:92px;height:112px}.go{grid-column:1/-1;justify-self:start}h1{padding:30px 0}}`,
  body(d, h) {
    const rows = (l) => l.map((w) => `<article class="row"><div><h3>${h.e(w.title || w.place)}</h3><p>${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p></div><div class="text">${h.text(w.about)}</div></article>`).join('');
    const parts = {
      about: d.about && `<div class="text">${h.text(d.about)}</div>`,
      carry: d.carry.length && d.carry.map((c) => `<article class="row"><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
      projects: d.projects.length && `<div class="wall">${d.projects.map((p, i) => `<article class="card" style="--i:${Math.min(i, 6)}"><div><h3>${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="with">${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'See the work', 'open')}</div>${h.shot(p)}</article>`).join('')}</div>`,
      work: d.work.length && rows(d.work),
      skills: d.skills.length && `<ul class="skills">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>`,
      education: d.education.length && rows(d.education),
      certificates: d.certificates.length && d.certificates.map((c) => `<article class="row"><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p>${h.e(c.by)}</p></article>`).join(''),
    };
    const words = h.name(d).split(/\s+/);
    const c = h.contacts(d);
    return `<header class="hero"><h1 aria-label="${h.e(h.name(d))}">${words.map((w) => `<span class="word" aria-hidden="true">${[...w].map((l) => `<span>${h.e(l)}</span>`).join('')}</span>`).join('')}</h1>
<div class="under">${h.photo(d) || '<span></span>'}<p class="role">${h.e(d.role)}</p>${c.length ? '<a class="go" href="#hello">Work with me</a>' : ''}</div></header>
<main>${h.arrange(d, parts, (k, t, html) => `<section class="k-${k}"><h2>${t}</h2>${html}</section>`)}</main>
<footer id="hello"><h2>${h.closing(d, c.length ? 'Let&#39;s talk' : 'Thank you')}</h2><div class="contact">${h.contactLinks(d)}${d.location ? `<span>${h.e(d.location)}</span>` : ''}</div>${h.credit(d)}</footer>`;
  },
  js: `var words=[].slice.call(document.querySelectorAll('.word')),h1=document.querySelector('h1');
function set(w,x){var l=w.children,n=l.length,r=w.getBoundingClientRect(),s=[],sum=0;for(var i=0;i<n;i++){var c=(i+.5)/n,v=x==null?1:1+2.6*Math.exp(-Math.pow((x-r.left)/r.width-c,2)*n*1.6);s.push(v);sum+=v}for(i=0;i<n;i++)l[i].style.setProperty('--w',Math.max(50,Math.min(150,100*s[i]*n/sum)))}
function fit(){var room=h1.clientHeight/words.length*1.12;words.forEach(function(w){set(w,null);w.style.fontSize='100px';w.style.alignSelf='flex-start';w.style.justifyContent='flex-start';var k=w.offsetWidth;w.style.alignSelf='';var f=h1.clientWidth/k*98,max=Math.min(room,innerWidth*.34);w.style.fontSize=Math.min(f,max)+'px';w.style.justifyContent=f>max?'flex-start':'space-between'})
document.querySelectorAll('.card').forEach(function(c){c.classList.toggle('stick',innerWidth>760&&c.offsetHeight<innerHeight*.86)})}
fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
if(!still){var to=null,at=null,run=0;function step(){if(to==null){words.forEach(function(w){set(w,null)});run=0;at=null;return}at=at==null?to:at+(to-at)*.16;words.forEach(function(w){set(w,at)});run=requestAnimationFrame(step)}
h1.addEventListener('pointermove',function(e){to=e.clientX;if(!run)run=requestAnimationFrame(step)});h1.addEventListener('pointerleave',function(){to=null});
var t0=0;function sweep(t){if(to!=null)return;t0=t0||t;var p=(t-t0)/1500;if(p>1){words.forEach(function(w){set(w,null)});return}words.forEach(function(w){set(w,innerWidth*(p*1.3-.15))});requestAnimationFrame(sweep)}requestAnimationFrame(sweep)}`,
});
