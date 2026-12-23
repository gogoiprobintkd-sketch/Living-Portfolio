// Raat: a night sky where every skill is a star. Press a star to see where it was used.
Living.looks.push({
  id: 'raat', name: 'Raat', line: 'A night sky. Every skill is a star you can press.', good: 'Developers and AI builders',
  colours: [
    { id: 'violet', name: 'Violet', swatch: ['#1a0638', '#ff4fc3'], vars: { bg: '#1a0638', deep: '#0d0221', ink: '#fdf5ff', soft: '#c9b2e6', a: '#ff4fc3', b: '#54e6ff' } },
    { id: 'emerald', name: 'Emerald', swatch: ['#00302f', '#ffd23f'], vars: { bg: '#00302f', deep: '#001a1c', ink: '#f2fffb', soft: '#9fd0c6', a: '#ffd23f', b: '#4dffc3' } },
    { id: 'ruby', name: 'Ruby', swatch: ['#40031f', '#ff9a3d'], vars: { bg: '#40031f', deep: '#210010', ink: '#fff5f2', soft: '#e3abb9', a: '#ff9a3d', b: '#ff6f9c' } },
    { id: 'sapphire', name: 'Sapphire', swatch: ['#06184f', '#5ad1ff'], vars: { bg: '#06184f', deep: '#020a2a', ink: '#f3f8ff', soft: '#a6b9ea', a: '#5ad1ff', b: '#c98bff' } },
  ],
  fonts: ['Unbounded', 'Figtree'],
  css: `
body{background:linear-gradient(var(--deep),var(--bg) 100vh);color:var(--ink);font:400 1.09rem/1.62 Figtree,sans-serif;--focus:var(--b)}
canvas{position:absolute;inset:0;width:100%;height:100%}
.hero{position:relative;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;padding:36px clamp(22px,6vw,96px) 56px}
.sky{position:absolute;inset:0 0 38% 0}
.star{position:absolute;transform:translate(-50%,-50%);background:none;border:0;padding:20px 10px 4px;font-weight:500;font-size:.98rem;color:var(--soft);white-space:nowrap;transition:color .2s}
.star::before{content:'';position:absolute;left:50%;top:9px;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:var(--ink);box-shadow:0 0 14px 3px var(--b);transition:transform .25s,background .25s}
.star:hover,.star.on{color:var(--ink)}.star:hover::before,.star.on::before{transform:scale(1.9);background:var(--a)}
.who{position:relative;display:flex;align-items:flex-end;gap:34px;flex-wrap:wrap}
.photo{width:148px;height:148px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 4px var(--bg),0 0 0 7px var(--a)}
h1{font:800 clamp(2.3rem,7.4vw,6.4rem)/.98 Unbounded,sans-serif;letter-spacing:-.045em}
.role{font-size:clamp(1.1rem,2vw,1.45rem);color:var(--soft);margin-top:18px;max-width:44ch;line-height:1.4}
.used{position:relative;min-height:1.7em;margin-top:22px;color:var(--b);font-weight:500}
main{max-width:1180px;margin:auto;padding:40px clamp(22px,6vw,60px) 60px}
section{margin-top:clamp(70px,10vw,130px)}section:first-child{margin-top:40px}
h2{font:700 clamp(1.5rem,3vw,2.2rem)/1.15 Unbounded,sans-serif;letter-spacing:-.035em;margin-bottom:34px}
.about{font-size:clamp(1.25rem,2.3vw,1.75rem);line-height:1.5;max-width:44ch}.about p+p{margin-top:.8em}
.proj{position:relative;display:grid;grid-template-columns:1fr 1.25fr;gap:12px 56px;padding:36px;margin:0 -36px;border-radius:26px;overflow:hidden;transition:background .3s,opacity .3s}
.proj::before{content:'';position:absolute;inset:0;background:radial-gradient(420px circle at var(--x,50%) var(--y,50%),var(--a),transparent 70%);opacity:0;transition:opacity .35s}
.proj:hover::before{opacity:.26}.proj>*{position:relative}.dim .proj:not(.lit){opacity:.32}.lit{background:rgba(255,255,255,.07)}
.proj h3{font:700 clamp(1.25rem,2.4vw,1.75rem)/1.2 Unbounded,sans-serif;letter-spacing:-.03em}
.open{display:inline-block;margin-top:18px;background:var(--a);color:var(--deep);font-weight:700;text-decoration:none;padding:9px 18px;border-radius:99px;transition:transform .2s}.open:hover{transform:scale(1.06)}
.proj>.strip,.proj>.media,.proj>.shot,.proj>.play,.proj>.video{grid-column:1/-1}.shot{border-radius:16px;width:100%;max-height:460px;object-fit:cover}
.with{margin-top:12px;color:var(--soft)}
.text p+p,.text ul{margin-top:6px}.text li{position:relative;padding-left:22px}.text li+li{margin-top:5px}.text li::before{content:'';position:absolute;left:2px;top:.6em;width:7px;height:7px;border-radius:50%;background:var(--b)}
.stop{display:grid;grid-template-columns:minmax(150px,230px) 1fr;gap:8px 44px}.stop+.stop{margin-top:44px}
.when{color:var(--b);font-weight:500;padding-top:3px}.stop h3{font-size:1.35rem;line-height:1.3;font-weight:700}.stop .place{color:var(--soft);margin-bottom:10px}
.cert+.cert{margin-top:14px}.cert b{font-size:1.15rem}.cert span{color:var(--soft);display:block}
footer{padding:clamp(70px,10vw,130px) clamp(22px,6vw,96px) 40px}
footer h2{font-size:clamp(1.9rem,5.4vw,4.2rem);line-height:1.05}
.contact{display:flex;flex-wrap:wrap;gap:12px 32px;font-size:1.15rem}.contact a{text-decoration-color:var(--a);text-decoration-thickness:2px;text-underline-offset:6px}
.credit{margin-top:70px;color:var(--soft);font-size:.92rem}
@media(max-width:760px){.proj{grid-template-columns:1fr;padding:26px 22px;margin:0 -22px}.stop{grid-template-columns:1fr}.photo{width:104px;height:104px}.star{font-size:.86rem}}`,
  body(d, h) {
    const stops = (l) => l.map((w) => `<article class="stop"><p class="when">${h.e(w.dates)}</p><div><h3>${h.e(w.title || w.place)}</h3>${w.title && w.place ? `<p class="place">${h.e(w.place)}</p>` : ''}<div class="text">${h.text(w.about)}</div></div></article>`).join('');
    const parts = {
      about: d.about && h.text(d.about),
      carry: d.carry.length && d.carry.map((c) => `<article class="stop"><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
      projects: d.projects.length && `<div class="projects">${d.projects.map((p) => `<article class="proj" data-words="${h.e([p.title, p.about, p.tags].join(' ').toLowerCase())}" data-title="${h.e(p.title)}">${h.shot(p)}<div><h3>${h.e(p.title)}</h3>${h.a(p.link, h.e(p.linkText) || 'Open project', 'open')}</div><div class="text">${h.text(p.about)}${h.tags(p.tags).length ? `<p class="with">Made with ${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}</div></article>`).join('')}</div>`,
      work: d.work.length && stops(d.work),
      skills: d.skills.length > 18 && `<p class="about">${d.skills.map(h.e).join(', ')}</p>`,
      education: d.education.length && stops(d.education),
      certificates: d.certificates.length && `<ul>${d.certificates.map((c) => `<li class="cert"><b>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</b><span>${h.e(c.by)}</span></li>`).join('')}</ul>`,
    };
    return `<header class="hero"><canvas aria-hidden="true"></canvas><div class="sky" role="group" aria-label="Skills">${d.skills.slice(0, 18).map((s) => `<button class="star" type="button" aria-pressed="false">${h.e(s)}</button>`).join('')}</div>
<div class="who">${h.photo(d)}<div><h1>${h.e(h.name(d))}</h1><p class="role">${h.e(d.role)}</p></div></div><p class="used" role="status">${d.skills.length ? 'Press a star to see where I used that skill.' : ''}</p></header>
<main>${h.arrange(d, parts, (k, t, html) => (k === 'about' ? `<section class="about">${html}</section>` : `<section><h2>${t}</h2>${html}</section>`))}</main>
<footer><h2>${h.closing(d, `Say hello to ${h.e(h.first(d))}`)}</h2><div class="contact">${h.contactLinks(d)}${d.location ? `<span>${h.e(d.location)}</span>` : ''}</div>${h.credit(d)}</footer>`;
  },
  js: `var sky=document.querySelector('.sky'),hero=document.querySelector('.hero'),cv=document.querySelector('canvas'),cx=cv.getContext('2d'),stars=[].slice.call(document.querySelectorAll('.star')),used=document.querySelector('.used'),css=getComputedStyle(document.documentElement),B=css.getPropertyValue('--b'),pts=[],dust=[],W,H,mx=0,my=0,sx=0,sy=0,picked=-1,raf=0;
function lay(){W=hero.clientWidth;H=hero.clientHeight;var r=Math.min(devicePixelRatio||1,2);cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);var who=document.querySelector('.who').offsetTop;sky.style.bottom=(H-who+14)+'px';var sh=Math.max(150,who-14),cols=Math.max(2,Math.min(6,Math.floor(W/190))),fit=Math.max(cols,Math.floor(sh/62)*cols),n=Math.min(stars.length,fit),rows=Math.ceil(n/cols);
pts=[];stars.forEach(function(s,i){s.hidden=i>=n;if(i>=n)return;var c=i%cols,w=Math.floor(i/cols),inRow=w===rows-1?(n-w*cols):cols;if(w%2)c=inRow-1-c;var j1=Math.sin(i*12.9898)*.5,j2=Math.sin(i*78.233)*.5;pts.push({x:W*((c+.5+j1*.34)/inRow),y:(w+.5+j2*.42)/rows*(sh-50)+18,el:s,d:.5+Math.abs(j1)})});
dust=[];for(var i=0;i<Math.min(170,W/7);i++)dust.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.3,p:Math.random()*6})}
function draw(t){sx+=(mx-sx)*.06;sy+=(my-sy)*.06;cx.clearRect(0,0,W,H);cx.fillStyle='#fff';dust.forEach(function(s){cx.globalAlpha=still?.45:.3+.3*Math.sin(t/900+s.p);cx.beginPath();cx.arc(s.x+sx*6,s.y+sy*6,s.r,0,7);cx.fill()});
var q=pts.map(function(p){var x=p.x+sx*26*p.d,y=p.y+sy*18*p.d;var hw=p.el.offsetWidth/2+6;x=Math.max(hw,Math.min(W-hw,x));p.el.style.left=x+'px';p.el.style.top=(y+14)+'px';return{x:x,y:y}});
cx.strokeStyle=B;cx.lineWidth=1.2;for(var i=1;i<q.length;i++){cx.globalAlpha=(i===picked||i-1===picked)?.95:.24;cx.beginPath();cx.moveTo(q[i-1].x,q[i-1].y);cx.lineTo(q[i].x,q[i].y);cx.stroke()}cx.globalAlpha=1}
function loop(t){draw(t);raf=requestAnimationFrame(loop)}
hero.addEventListener('pointermove',function(e){if(still||e.pointerType==='touch')return;mx=e.clientX/W-.5;my=e.clientY/H-.5});
var box=document.querySelector('.projects'),cards=[].slice.call(document.querySelectorAll('.proj'));
stars.forEach(function(s,i){s.onclick=function(){var off=picked===i;picked=off?-1:i;stars.forEach(function(o,j){o.classList.toggle('on',j===picked);o.setAttribute('aria-pressed',j===picked)});var w=s.textContent.toLowerCase(),rx=new RegExp('(^|[^a-z0-9])'+w.replace(/[.*+?^$()|[\\]{}\\\\]/g,'\\\\$&')+'($|[^a-z0-9])'),hit=[];cards.forEach(function(c){var y=!off&&rx.test(c.dataset.words);c.classList.toggle('lit',y);if(y)hit.push(c.dataset.title)});if(box)box.classList.toggle('dim',hit.length>0);used.textContent=off?'Press a star to see where I used that skill.':hit.length?s.textContent+' was used in '+hit.join(', ')+'.':s.textContent+' is one of my skills.';if(still)draw(0)}});
cards.forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')})});
function start(){lay();draw(0)}start();addEventListener('resize',start);if(document.fonts)document.fonts.ready.then(start);
if(!still)new IntersectionObserver(function(e){cancelAnimationFrame(raf);if(e[0].isIntersecting)raf=requestAnimationFrame(loop)}).observe(hero);`,
});
