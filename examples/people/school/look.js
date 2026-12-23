// A look made for Riya: one enormous animal whose fur is sticky notes. The page runs from its ears to its toes.
Living.looks.push({
  id: 'beast', name: 'The beast', line: 'One shaggy animal made of sticky notes, from its ears to its toes.', good: 'Riya',
  colours: [
    { id: 'haldi', name: 'Haldi', swatch: ['#ffb21f', '#0d4b47'], vars: { bg: '#0d4b47', bg2: '#17665f', bg3: '#093b37', floor: '#082f2c', fi: '#fff6b8', f1: '#ffb21f', f2: '#ffc648', f3: '#f79d12', f4: '#d97a0b', ink: '#23160a', p1: '#fff3a3', p2: '#bfe8ff', p3: '#d2f3b0', tongue: '#bf2a1b', tongi: '#ffffff', deep: '#43170c', deepi: '#ffe9c2', cup: '#ffffff', tea: '#c96f2b' } },
    { id: 'monsoon', name: 'Monsoon', swatch: ['#6cc3ea', '#6b2712'], vars: { bg: '#6b2712', bg2: '#7d311a', bg3: '#5a1f0d', floor: '#3d1307', fi: '#fff3a3', f1: '#6cc3ea', f2: '#92d6f3', f3: '#4bacd9', f4: '#2b86b5', ink: '#0d2230', p1: '#fff3a3', p2: '#ffd9a8', p3: '#d2f3b0', tongue: '#b8301a', tongi: '#ffffff', deep: '#0f2d42', deepi: '#dff3ff', cup: '#ffffff', tea: '#d9822f' } },
    { id: 'moss', name: 'Moss', swatch: ['#9ccf45', '#3b1f5e'], vars: { bg: '#3b1f5e', bg2: '#472870', bg3: '#30184f', floor: '#210f38', fi: '#fff3a3', f1: '#9ccf45', f2: '#b7e065', f3: '#82b930', f4: '#5f9420', ink: '#17230a', p1: '#fff3a3', p2: '#ffcf8f', p3: '#cfeaff', tongue: '#c0301e', tongi: '#ffffff', deep: '#23123b', deepi: '#eadcff', cup: '#ffffff', tea: '#d07a30' } },
  ],
  read: ['ink p1', 'ink p2', 'ink p3', 'ink f1', 'ink f2', 'ink f3', 'tongi tongue', 'deepi deep', 'fi floor'],
  fonts: ['Gabarito'],
  css: `
html{background:var(--floor)}
body{background:var(--bg);color:var(--ink);font:500 clamp(1.2rem,1.7vw,1.4rem)/1.42 Gabarito,sans-serif}
.beast{position:relative;overflow:hidden;background-color:var(--bg);cursor:grab}
.fur{position:absolute;inset:0;pointer-events:none}.fur canvas{position:absolute;left:0;width:100%}
.beast>:not(.fur){position:relative}
.sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.head{display:flex;flex-direction:column;align-items:center;padding-top:clamp(104px,15vh,140px)}
h1{font-size:min(var(--fit),17vw,118px);line-height:1;display:flex;flex-wrap:wrap;justify-content:center;gap:.1em .42em;font-weight:900;max-width:96vw}
h1 .w{display:flex;gap:.04em}
h1 i{font-style:normal;display:grid;place-items:center;width:.86em;height:.94em;background:var(--p1);box-shadow:0 .05em .08em #0004;border-radius:0 0 .16em .02em;transform:rotate(var(--r));transform-origin:50% 0;transition:transform .35s cubic-bezier(.3,1.8,.5,1)}
h1 i>b{font-size:.76em;line-height:1}
h1 i:nth-child(3n+2){background:var(--p2)}h1 i:nth-child(3n){background:var(--p3)}h1 i:hover{transform:rotate(calc(var(--r)*-1)) rotateX(38deg)}
.photo{width:120px;height:120px;object-fit:cover;margin-bottom:12px;box-shadow:0 5px 10px #0004;transform:rotate(-3deg)}
.face{--e:clamp(108px,17.5vh,176px);position:relative;display:flex;gap:calc(var(--e)*.3);margin-top:clamp(12px,2vh,22px)}
.eye{width:var(--e);height:var(--e);border-radius:50%;background:#fff;border:calc(var(--e)*.09) solid var(--ink);position:relative;overflow:hidden}
.eye i{position:absolute;left:29%;top:29%;width:42%;height:42%;border-radius:50%;background:var(--ink);translate:var(--px,0) var(--py,14%)}.eye i::after{content:'';position:absolute;width:32%;height:32%;border-radius:50%;background:#fff;left:18%;top:16%}
.eye::after{content:'';position:absolute;inset:-4px;background:var(--f3);border-bottom:5px solid var(--ink);transform:translateY(-74%);animation:blink 5.4s infinite}
@keyframes blink{0%,93%,100%{transform:translateY(-74%)}96%{transform:translateY(0)}}
.bridge{position:absolute;left:50%;top:38%;width:calc(var(--e)*.36);height:calc(var(--e)*.2);margin-left:calc(var(--e)*-.18);border:calc(var(--e)*.09) solid var(--ink);border-bottom:0;border-radius:50% 50% 0 0}
.nose{position:relative;width:76px;height:50px;margin-top:-22px;border:0;border-radius:46% 46% 50% 50%/36% 36% 64% 64%;background:var(--ink);z-index:3;transition:transform .2s}.nose::before{content:'';position:absolute;left:16px;top:9px;width:20px;height:8px;border-radius:50%;background:#fff9;transform:rotate(-14deg)}.nose:hover{transform:scale(1.12)}.nose:active{transform:scale(1.1,.75)}.nose:focus-visible{outline-color:var(--tongue)}
.mouth{position:relative;width:min(700px,88vw);height:66px;margin-top:4px;background:var(--deep);border-radius:26px 26px 90px 90px;border:6px solid var(--ink);z-index:1}
.mouth::before,.mouth::after{content:'';position:absolute;top:0;width:32px;height:30px;background:#fff;border-radius:0 0 9px 9px;left:13%}.mouth::after{left:auto;right:15%;width:26px;height:22px}
.tongue{position:relative;z-index:2;width:min(540px,76vw);margin-top:-44px;padding:32px clamp(20px,4vw,44px) 74px;background:var(--tongue);color:var(--tongi);font-size:clamp(1.3rem,2.5vw,1.78rem);line-height:1.24;font-weight:700;text-align:center;text-wrap:balance;border-radius:26px 26px 0 0;clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - 42px),0 100%);transform-origin:50% 0}
.part{width:min(920px,88vw);margin:clamp(58px,10vh,96px) auto 0;scroll-margin-top:30px}
.paper{position:relative;background:var(--c,var(--p1));padding:clamp(20px,3.4vw,38px) clamp(20px,3.6vw,42px) clamp(26px,4vw,44px);box-shadow:0 16px 22px -10px #0006,0 2px 3px #0003;border-radius:2px 2px 46px 3px/2px 2px 14px 3px;transform:rotate(var(--r,-1deg));cursor:auto}
h2{font-size:clamp(2.1rem,6vw,3.9rem);line-height:.98;font-weight:900;letter-spacing:-.02em;text-wrap:balance}
h3{font-size:clamp(1.45rem,3.2vw,2rem);line-height:1.08;font-weight:800;margin-bottom:8px}
.text{max-width:34em}.text p+p,.text ul{margin-top:8px}.text li{padding-left:20px;position:relative}.text li::before{content:'';position:absolute;left:0;top:.5em;width:9px;height:9px;background:currentColor}
.tags{margin-top:12px;font-weight:700}.shot{margin-bottom:14px}.paper a{font-weight:700;text-underline-offset:4px}
.p-about{width:min(620px,84vw);margin-top:clamp(26px,5vh,50px)}.p-about .text{font-size:clamp(1.3rem,2.6vw,1.65rem);line-height:1.3}
.tab{display:inline-block;--c:var(--p1);--r:-1.4deg}
.job{margin-top:34px}.job .paper{width:min(600px,100%);--c:var(--p2);--r:.8deg}.job:nth-of-type(even) .paper{margin-left:auto;--c:var(--p3);--r:-1deg}
.tray{position:relative;z-index:2;background:var(--deep);color:var(--deepi);border:7px solid var(--ink);border-radius:26px 26px 12px 12px;padding:18px clamp(10px,2vw,22px) 14px;margin:0 clamp(8px,3vw,34px) -16px;cursor:auto}
.tray canvas{display:block;width:100%;touch-action:pan-y;cursor:pointer}
.bar{padding:0 clamp(18px,3vw,34px);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 20px;margin-top:12px;font-weight:700}
.btn{background:var(--p1);color:var(--ink);border:0;padding:11px 20px;font-weight:800;border-radius:2px 2px 16px 2px/2px 2px 8px 2px;box-shadow:0 4px 0 #0004;transition:transform .15s}.btn:hover{transform:rotate(-2deg) translateY(-2px)}.btn:active{transform:translateY(3px)}
.paw{position:absolute;bottom:14px;width:clamp(46px,8vw,104px);aspect-ratio:1/1.15;background:var(--f3);border:6px solid var(--ink);border-radius:44% 44% 48% 48%;z-index:3}.paw.l{left:clamp(-72px,-5vw,-26px)}.paw.r{right:clamp(-72px,-5vw,-26px)}
.paw::before,.paw::after{content:'';position:absolute;height:5px;width:46%;background:var(--ink);border-radius:4px;top:32%;right:0}.paw::after{top:60%}.paw.r::before,.paw.r::after{right:auto;left:0}
.lines{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:26px 0 0;padding:clamp(24px,4vw,44px) clamp(14px,3vw,34px) clamp(40px,6vw,64px);position:relative;background:linear-gradient(90deg,#0000 42%,#0002 49.6%,#0006 50%,#0002 50.4%,#0000 58%),repeating-linear-gradient(#0000 0 22px,#0002 22px 25px),var(--cup);border:9px solid var(--deep);border-bottom-width:18px;border-radius:14px 14px 20px 20px;box-shadow:0 20px 24px -12px #0007}
.line{aspect-ratio:1;display:grid;place-items:center;text-align:center;padding:12px;font-size:clamp(1.3rem,2.5vw,1.72rem);line-height:1.08;font-weight:800;background:var(--p1);box-shadow:0 14px 16px -8px #0006;border-radius:2px 2px 40px 3px/2px 2px 12px 3px;transform:rotate(var(--r));transform-origin:50% 0;transition:transform .4s cubic-bezier(.3,1.7,.5,1);text-wrap:balance}
.line:nth-child(1){--r:-4deg}.line:nth-child(2){--r:2deg;background:var(--p3);margin-top:22px}.line:nth-child(3){--r:-1.5deg;background:var(--p2);margin-top:4px}.line:nth-child(4){--r:4deg;margin-top:28px}.line:hover{transform:rotate(var(--r)) perspective(500px) rotateX(32deg)}
.hint{display:table;margin:28px auto 0;background:var(--ink);color:var(--p1);padding:9px 20px;font-weight:700;border-radius:30px}
.p-books{text-align:center}.p-books .paper{width:min(560px,94%);margin:0 auto -34px;z-index:3;text-align:left}
.belly{display:block;position:relative;width:min(860px,100%);height:clamp(400px,48vw,580px);margin:auto;background:var(--deep);border:9px solid var(--ink);border-radius:47% 53% 49% 51%/42% 42% 58% 58%;overflow:hidden;padding:0}
.belly:focus-visible{outline-color:var(--tongue)}
.belly u{position:absolute;left:0;right:0;height:9px;background:var(--ink)}.bk{position:absolute;border-radius:3px;rotate:var(--t)}.bk::before,.bk::after{content:'';position:absolute;left:0;right:0;height:5%;top:12%;background:#0003}.bk::after{top:auto;bottom:12%}
.flags{display:flex;flex-wrap:wrap;gap:12px 14px;margin-top:20px}.flags li{background:var(--ink);color:var(--p1);padding:9px 40px 9px 18px;font-weight:700;clip-path:polygon(0 0,100% 0,calc(100% - 18px) 50%,100% 100%,0 100%)}
.p-education .paper{width:min(480px,100%);margin-left:auto;--c:var(--p1);--r:1.6deg}.p-education h2{font-size:clamp(1.7rem,4vw,2.3rem);margin-bottom:12px}.p-skills .paper{--c:var(--p3)}
.p-hours{width:min(1000px,96vw);text-align:center}.p-hours .paper{margin-bottom:26px}
.feet{display:flex;justify-content:center;align-items:flex-end;gap:clamp(8px,3vw,46px);cursor:auto}
.foot{flex:var(--n) 1 0;min-width:0;max-width:calc(var(--n)*122px + 40px);background:var(--f1);border:7px solid var(--ink);border-radius:70px 70px 40px 40px;padding:26px clamp(6px,1.4vw,18px) 0}
.foot h3{margin:0;font-size:clamp(1.1rem,2.7vw,1.8rem)}.foot .text{font-size:clamp(1.7rem,5vw,3.1rem);font-weight:900;line-height:1;margin:6px 0 18px}
.toes{display:flex;gap:clamp(3px,.6vw,8px);margin-bottom:-14px}.toe{flex:1 1 0;min-width:0;aspect-ratio:1/1.12;background:var(--f2);border:5px solid var(--ink);border-radius:46% 46% 42% 42%;display:grid;align-items:end;justify-items:center;padding:0 6px 9px}
.toe b{width:66%;aspect-ratio:1;background:var(--p1);border-radius:40% 40% 30% 30%;display:grid;place-items:center;font-size:clamp(1rem,2.4vw,1.7rem);line-height:1}
.floor{background:var(--floor);color:var(--fi);padding:86px 6vw 40px;position:relative}
.floor .in{max-width:920px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:30px 60px;align-items:center}
.floor h2{font-size:clamp(2.8rem,8vw,5.6rem)}.contact{display:grid;gap:8px;margin-top:20px;font-size:clamp(1.2rem,2.4vw,1.5rem);font-weight:700;justify-items:start}.contact a{overflow-wrap:anywhere;text-underline-offset:5px}
.write{background:var(--p1);color:var(--ink);padding:22px 24px 26px;transform:rotate(2deg);box-shadow:0 20px 24px -12px #000a;border-radius:2px 2px 60px 3px/2px 2px 18px 3px}.write label{font-weight:700}
.write textarea{display:block;width:100%;height:150px;margin:8px 0 12px;border:0;border-bottom:3px solid var(--ink);background:none;color:var(--ink);font:700 1.6rem/1.2 Gabarito,sans-serif;resize:none;padding:0}.write textarea::placeholder{color:#23160ab8}
.write .btn{background:var(--ink);color:var(--p1)}.credit{max-width:920px;margin:50px auto 0;font-size:1rem}
.beast:not(:has(.feet)){padding-bottom:90px}
.fell{position:absolute!important;z-index:9;width:168px;height:168px;margin:-84px;display:grid;place-items:center;text-align:center;padding:14px;font-size:1.4rem;line-height:1.08;font-weight:800;background:var(--p1);box-shadow:0 18px 22px -8px #0008;border-radius:2px 2px 40px 3px/2px 2px 12px 3px;pointer-events:none}
@media(max-width:700px){.head{padding-top:58px}.tongue{margin-top:-40px}.mouth{height:58px}.lines{grid-template-columns:repeat(2,minmax(0,1fr))}.floor .in{grid-template-columns:1fr}.belly{height:440px}.foot{border-width:5px;border-radius:44px 44px 26px 26px}.toe{border-width:4px;padding:0 3px 5px}.tray{margin:0 6px -14px}.toes{margin-bottom:-6px}}`,
  body(d, h) {
    const word = (w, k) => `<span class="w">${(w.match(/\P{M}\p{M}*/gu) || []).map((c, i) => `<i style="--r:${[-4, 3, -2, 5, -3, 2][(i + k * 2) % 6]}deg"><b>${h.e(c)}</b></i>`).join('')}</span>`;
    const name = h.name(d), words = name.split(/\s+/), longest = Math.max(...words.map((w) => w.length));
    const jobs = (l) => l.map((w) => `<article><h3>${h.e(w.title || w.place)}</h3><p>${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p><div class="text">${h.text(w.about)}</div></article>`).join('');
    const tray = (n) => `<div class="tray" data-n="${n}"><span class="paw l"></span><span class="paw r"></span><canvas aria-hidden="true"></canvas><div class="bar"><span class="count">${n} cups</span><button class="btn" type="button">Pour all ${n}</button></div></div>`;
    const parts = {
      about: d.about && h.text(d.about),
      projects: d.projects.map((p) => {
        const n = Math.min(600, +((p.about.match(/(\d+) cups/) || [])[1] || 0));
        return `<article class="job">${n ? tray(n) : ''}<div class="paper">${h.shot(p)}<h3>${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="tags">${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'Open it')}</div></article>`;
      }).join(''),
      carry: d.carry.map((c) => `<article><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
      work: jobs(d.work), education: jobs(d.education),
      skills: d.skills.length ? `<ul class="flags">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>` : '',
      certificates: d.certificates.map((c) => `<article><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p>${h.e(c.by)}</p></article>`).join(''),
    };
    const draw = (k, t, html) => {
      const s = d.sections.find((x) => x.id === k), wrap = (x) => `<section class="part p-${k.replace(/^s-/, '')}">${x}</section>`;
      if (k === 'about') return wrap(`<h2 class="sr">${t}</h2><div class="paper"><div class="text">${html}</div></div>`);
      if (k === 'projects') return wrap(`<div class="paper tab"><h2>${t}</h2></div>${html}`);
      if (k === 's-notes') return wrap(`<div class="paper" style="--c:var(--p2)"><h2>${t}</h2><div class="text" style="margin-top:14px">${h.text(s.about)}</div></div><ul class="lines book">${s.items.map((x) => `<li class="line">${h.e(x.title)}</li>`).join('')}</ul><p class="hint">Pull a note off the beast. Any one.</p>`);
      if (k === 's-books') return wrap(`<div class="paper"><h2>${t}</h2><div class="text" style="margin-top:10px">${h.text(s.about)}</div></div><button class="belly" type="button" data-n="${Math.min(80, parseInt(s.title, 10) || 12)}" aria-label="Shake the books"></button>`);
      if (k === 's-hours') return wrap(`<div class="paper tab"><h2>${t}</h2></div><div class="feet">${s.items.map((x) => { const toes = /^mon/i.test(x.title) ? 'MTWTF' : /^sat/i.test(x.title) ? 'SS' : '    '; return `<article class="foot" style="--n:${toes.length}"><h3>${h.e(x.title)}</h3><div class="text">${h.text(x.about)}</div><div class="toes" aria-hidden="true">${[...toes].map((c) => `<span class="toe"><b>${c}</b></span>`).join('')}</div></article>`; }).join('')}</div>`);
      return wrap(`<div class="paper"><h2>${t}</h2><div style="margin-top:12px">${html}</div></div>`);
    };
    return `<main class="beast"><div class="fur" aria-hidden="true"></div>
<header class="head">${h.photo(d)}<h1 style="--fit:${(92 / (longest * 0.92)).toFixed(1)}vw"><span class="sr">${h.e(name)}</span>${words.map((w, i) => word(w, i).replace('class="w"', 'class="w" aria-hidden="true"')).join('')}</h1>
<div class="face" aria-hidden="true"><span class="eye"><i></i></span><span class="bridge"></span><span class="eye"><i></i></span></div><button class="nose" type="button" aria-label="Press the nose"></button><div class="mouth"></div>
${d.role ? `<p class="tongue">${h.e(d.role)}</p>` : ''}</header>
${h.arrange(d, parts, draw)}<p class="sr" aria-live="polite" id="said"></p></main>
<footer class="floor"><div class="in"><div><h2>${h.closing(d, 'Leave me a note')}</h2><div class="contact">${h.contactLinks(d)}${d.location ? `<span>${h.e(d.location)}</span>` : ''}</div></div>
${d.email ? `<form class="write" hidden><label for="n">Your note</label><textarea id="n" maxlength="300" placeholder="Come on Saturday at 11."></textarea><button class="btn" type="submit">Send it by email</button></form>` : ''}</div>${h.credit(d)}</footer>`;
  },
  js: `
var $=function(s,r){return (r||document).querySelector(s)},root=$('.beast'),fur=$('.fur'),cs=getComputedStyle(document.documentElement),v=function(k){return cs.getPropertyValue('--'+k).trim()};
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
var W,H,s,cx,notes,tiles,TH=640,dpr=Math.min(devicePixelRatio||1,2),pal=[v('f1'),v('f2'),v('f3'),v('f4')],hw,bw,top0,legY;
function half(y){
  if(y<top0)return 0;
  var t=Math.min(1,(y-top0)/(hw*.62)),dome=Math.pow(1-Math.pow(1-t,2.6),.42),k=Math.min(1,Math.max(0,(y-top0-640)/500));k=k*k*(3-2*k);
  return dome*(hw+(bw-hw)*k+Math.sin(y/330)*W*.012);
}
function inside(x,y){
  var dx=Math.abs(x-cx);
  if(y>legY+30)return false;
  if(dx<half(y))return true;
  var ex=dx-hw*.74,ey=y-top0+s*.1,a=.42,u=ex*Math.cos(a)+ey*Math.sin(a),w=-ex*Math.sin(a)+ey*Math.cos(a);
  return (u*u)/(s*s*1.5)+(w*w)/(s*s*(W<700?2:4.4))<1;
}
function shelves(){
  var c=document.createElement('canvas'),g=c.getContext('2d'),hh=250;W=root.clientWidth;seed=5;c.width=W;c.height=hh*3;g.fillStyle=v('bg');g.fillRect(0,0,W,c.height);
  for(var r=0;r<3;r++){var y=(r+1)*hh;for(var x=0;x<W;){var w=16+rnd()*30,b=120+rnd()*88;if(rnd()<.1){x+=w*1.6;continue}g.fillStyle=rnd()<.5?v('bg2'):v('bg3');g.fillRect(x,y-14-b,w-3,b);g.fillStyle=v('bg');g.fillRect(x,y-14-b+18,w-3,5);x+=w}g.fillStyle=v('bg3');g.fillRect(0,y-14,W,14)}
  root.style.backgroundImage='url('+c.toDataURL()+')';
}
function setup(){
  seed=7;W=root.clientWidth;H=root.offsetHeight;cx=W/2;s=W<700?54:84;top0=W<700?34:88;
  hw=W<700?W*.485:Math.min(W*.46,590);bw=W<700?W*.53:Math.min(W*.485,640);
  var feet=$('.feet');legY=feet?feet.getBoundingClientRect().top-root.getBoundingClientRect().top:H;
  notes=[];var row=0,rb=root.getBoundingClientRect(),arms=[].map.call(document.querySelectorAll('.tray'),function(e){var b=e.getBoundingClientRect(),m=b.bottom-rb.top;return[m-s*3.1,m-s*.9]});
  for(var y=0;y<H+s;y+=s*.55,row++)for(var x=(row%2?0:s*.33)-s;x<W+s;x+=s*.66){
    var nx=x+(rnd()-.5)*s*.22,ny=y+(rnd()-.5)*s*.3,p=rnd(),q=rnd(),j=rnd();
    if(!inside(nx,ny))continue;
    var edge=Math.abs(nx-cx)/(half(ny)||1);arms.forEach(function(m){var o=(edge-.62)*s*1.5;if(edge>.55&&ny>m[0]-o&&ny<m[1]-o)edge=2});
    notes.push({x:nx,y:ny,c:edge>.93||p>.93?3:p<.45?0:p<.72?1:2,j:(j-.5)*.62,a:.06+q*.16,b:.06+q*.16,v:0,w:q<.16,off:0});
  }
  fur.textContent='';tiles=[];
  for(var t=0;t<H;t+=TH){var c=document.createElement('canvas'),th=Math.min(TH,H-t);c.width=W*dpr;c.height=th*dpr;c.style.top=t+'px';c.style.height=th+'px';fur.append(c);
    tiles.push({g:c.getContext('2d'),y:t,h:th,dirty:true,n:notes.filter(function(n){return n.y>t-s*1.6&&n.y<t+th+s*.6}).reverse()})}
}
function paint(t){
  var g=t.g;g.setTransform(dpr,0,0,dpr,0,-t.y*dpr);g.clearRect(0,t.y,W,t.h);g.fillStyle=pal[2];for(var y=t.y;y<t.y+t.h;y+=8){var o=half(y)-s*.5;if(o>0&&y>top0+s*.7&&y<legY)g.fillRect(cx-o,y,o*2,9)}
  for(var i=0;i<t.n.length;i++){var n=t.n[i];if(n.off)continue;
    var L=s*Math.cos(Math.min(1.25,Math.abs(n.a))),k=s*(.04+Math.abs(n.a)*.12),m=s*.47;
    g.save();g.translate(n.x,n.y);g.rotate(n.j+n.a*.25);
    g.fillStyle='rgba(60,20,0,.26)';g.fillRect(-m+1,3,m*2+k*.4,L+k);
    g.fillStyle=pal[n.c];g.beginPath();g.moveTo(-m,0);g.lineTo(m,0);g.lineTo(m+k*.5,L-k);g.quadraticCurveTo(m*.3,L+k*.5,-m+k*.3,L);g.closePath();g.fill();
    g.fillStyle='rgba(255,255,255,'+(.1+Math.min(.4,Math.abs(n.a)*.5))+')';g.beginPath();g.moveTo(-m+1,L*.84);g.lineTo(m+k*.4,L*.8);g.lineTo(m+k*.5,L-k);g.quadraticCurveTo(m*.3,L+k*.5,-m+k*.3,L);g.closePath();g.fill();
    if(n.w){g.fillStyle='rgba(40,20,0,.5)';g.fillRect(-m*.6,L*.66,m*1.1,1.6);g.fillRect(-m*.6,L*.78,m*.7,1.6)}
    g.restore();
  }
  t.dirty=false;
}
var going=false;
function seen(t){var y=scrollY;return t.y<y+innerHeight+200&&t.y+t.h>y-200}
function tick(){
  going=false;
  tiles.forEach(function(t){if(!seen(t))return;var live=t.dirty;
    t.n.forEach(function(n){if(n.y<t.y||n.y>=t.y+t.h)return;n.v+=(n.b-n.a)*.09;n.v*=.86;if(Math.abs(n.v)>.0012||Math.abs(n.a-n.b)>.004){n.a+=n.v;live=true;going=true}else n.a=n.b});
    if(live)paint(t)});
  if(going)requestAnimationFrame(tick);
}
function wake(){if(!going){going=true;requestAnimationFrame(tick)}}
function ruffle(x,y,r,f){for(var i=0;i<notes.length;i++){var n=notes[i],dx=n.x-x,dy=n.y-y,q=dx*dx+dy*dy;if(q<r*r)n.v+=f*(1-Math.sqrt(q)/r)}wake()}
shelves();setup();tick();tiles.forEach(function(t){if(t.dirty)paint(t)});
var again;new ResizeObserver(function(){if(root.clientWidth===W&&root.offsetHeight===H)return;clearTimeout(again);again=setTimeout(function(){if(root.clientWidth!==W)shelves();setup();tiles.forEach(paint)},120)}).observe(root);

/* a note comes off and one of the reviews is on it */
var lines=[].map.call(document.querySelectorAll('.line'),function(l){return l.textContent}),li=0,said=$('#said');
function drop(x,y){
  if(!lines.length)return;var e=document.createElement('div'),t=lines[li++%lines.length];e.className='fell';e.setAttribute('aria-hidden','true');e.textContent=t;said.textContent=t;
  x=Math.max(96,Math.min(W-96,x));e.style.left=x+'px';e.style.top=y+'px';e.style.background=v(['p1','p3','p2'][li%3]);
  document.querySelectorAll('.fell').forEach(function(o){o.remove()});root.append(e);
  if(still){setTimeout(function(){e.remove()},3500);return}
  e.animate([{transform:'scale(.35)'},{transform:'translateY(-34px) rotate(-6deg) scale(1.06)',offset:.1},{transform:'translateY(-24px) rotate(3deg)',offset:.2},{transform:'translateY(-20px) rotate(-1deg)',offset:.68},{transform:'translate(60px,340px) rotate(38deg)',opacity:1,offset:.93},{transform:'translate(70px,420px) rotate(50deg)',opacity:0}],{duration:3600,easing:'ease-out'}).onfinish=function(){e.remove()};
}
function where(e){var b=root.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]}
root.addEventListener('click',function(e){
  if(e.target.closest('.paper,.tray,.line,button,a,.foot,.tongue,h1'))return;var p=where(e);if(!inside(p[0],p[1]))return;
  var best,bd=1e9;notes.forEach(function(n){if(n.off)return;var q=Math.pow(n.x-p[0],2)+Math.pow(n.y+s*.6-p[1],2);if(q<bd){bd=q;best=n}});
  if(best){best.off=1;tiles.forEach(function(t){if(t.n.indexOf(best)>-1)paint(t)});setTimeout(function(){best.off=0;tiles.forEach(function(t){if(t.n.indexOf(best)>-1)paint(t)})},9000)}
  drop(p[0],p[1]);if(!still)ruffle(p[0],p[1],220,.16);
});
var tongue=$('.tongue');
$('.nose').onclick=function(){var b=root.getBoundingClientRect(),n=this.getBoundingClientRect(),y=document.querySelectorAll('.eye')[1].getBoundingClientRect();drop(y.left-b.left+y.width/2,y.top-b.top+y.height/2+22);
  if(!still){ruffle(W/2,n.top-b.top,420,.2);if(tongue)tongue.animate([{transform:'none'},{transform:'rotate(3deg) scaleY(1.05)'},{transform:'rotate(-2.4deg)'},{transform:'none'}],{duration:620,easing:'ease-in-out'})}};

/* cups */
document.querySelectorAll('.tray').forEach(function(tr){
  var N=+tr.dataset.n,c=$('canvas',tr),g=c.getContext('2d'),full=new Uint8Array(N),count=$('.count',tr),btn=$('.btn',tr),cols,cw,ch,w,h;
  function cup(i){var x=(i%cols)*cw+cw*.14,y=Math.floor(i/cols)*ch+ch*.12,a=cw*.6,b=ch*.76;g.clearRect((i%cols)*cw,Math.floor(i/cols)*ch,cw,ch);
    g.strokeStyle=v('cup');g.lineWidth=Math.max(1.4,cw*.07);g.beginPath();g.arc(x+a*.98,y+b*.42,b*.2,-1.4,1.5);g.stroke();
    g.fillStyle=v('cup');g.globalAlpha=full[i]?1:.42;g.beginPath();g.moveTo(x,y);g.lineTo(x+a,y);g.lineTo(x+a*.86,y+b);g.lineTo(x+a*.14,y+b);g.fill();g.globalAlpha=1;
    if(full[i]){g.fillStyle=v('tea');g.beginPath();g.moveTo(x+a*.09,y+b*.2);g.lineTo(x+a*.91,y+b*.2);g.lineTo(x+a*.8,y+b*.9);g.lineTo(x+a*.2,y+b*.9);g.fill()}}
  function tell(){var n=0;for(var i=0;i<N;i++)n+=full[i];count.textContent=n<N?n+' of '+N+' cups poured':'All '+N+'. That was one day.';btn.textContent=n<N?'Pour the rest':'Wash them all'}
  function size(){w=c.clientWidth;if(!w)return;cols=w<500?20:30;cw=w/cols;ch=cw*1.2;h=Math.ceil(N/cols)*ch;c.style.height=h+'px';c.width=w*dpr;c.height=h*dpr;g.setTransform(dpr,0,0,dpr,0,0);for(var i=0;i<N;i++)cup(i)}
  function pour(i){if(i>=0&&i<N&&!full[i]){full[i]=1;cup(i)}}
  c.addEventListener('pointermove',at);c.addEventListener('pointerdown',at);
  function at(e){var b=c.getBoundingClientRect(),x=Math.floor((e.clientX-b.left)/cw),y=Math.floor((e.clientY-b.top)/ch);for(var dy=-1;dy<2;dy++)for(var dx=-1;dx<2;dx++)if(x+dx>=0&&x+dx<cols)pour((y+dy)*cols+x+dx);tell()}
  var run=0;function many(n,on){var me=++run,i=0;(function go(){if(me!==run)return;for(var k=0;k<(still?N:on?3:9)&&i<n;k++,i++){if(btn.dataset.wash){full[i]=0;cup(i)}else pour(i)}tell();if(i<n)requestAnimationFrame(go)})()}
  btn.onclick=function(){btn.dataset.wash=full.every(function(x){return x})?'1':'';many(N)};
  size();new ResizeObserver(function(){if(c.clientWidth!==w)size()}).observe(c);
  if(still){full.fill(1);size()}else new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();many(Math.round(N*.42),1)}},{threshold:.4}).observe(c);
  tell();
});

/* the books it has eaten */
document.querySelectorAll('.belly').forEach(function(b){
  var N=+b.dataset.n,cols=['p1','p2','p3','tongue','f1','f3','cup'].map(v),bs=[];
  function lay(){seed=11;b.textContent='';bs=[];var w=b.clientWidth,h=b.clientHeight,ys=[.455,.69,.915],hh=h*.2,rows=ys.map(function(q){var m=q>.5?q:q-.17;return Math.sqrt(1-Math.pow((m-.5)*2,2))*w*(q>.9?.8:.9)}),sum=rows[0]+rows[1]+rows[2],left=N,last=-1;
    rows.forEach(function(ch,ri){var n=ri<2?Math.round(ch/sum*N):left,ws=[],tot=0,x=(w-ch)/2,y=h*ys[ri],i,q,k,e;left-=n;
      e=document.createElement('u');e.style.cssText='top:'+y+'px';b.append(e);
      for(i=0;i<n;i++){q=.7+rnd()*.6;ws.push(q);tot+=q}
      for(i=0;i<n;i++){q=ws[i]/tot*ch;var bh=hh*(.68+rnd()*.32);do{k=Math.floor(rnd()*cols.length)}while(k===last);last=k;e=document.createElement('i');e.className='bk';
        e.style.cssText='left:'+x+'px;top:'+(y-bh)+'px;width:'+(q-2)+'px;height:'+bh+'px;background:'+cols[k]+';--t:'+(rnd()<.14?(rnd()-.5)*13:0)+'deg';b.append(e);bs.push(e);x+=q}})}
  function hop(f){if(still)return;bs.forEach(function(e){var u=(20+Math.random()*70)*f,r=(Math.random()-.5)*40*f;e.animate([{transform:'none'},{transform:'translateY('+-u+'px) rotate('+r+'deg)',easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'none',offset:.75},{transform:'translateY('+-u*.14+'px)',offset:.86},{transform:'none'}],{duration:760+Math.random()*260,easing:'cubic-bezier(.1,.6,.4,1)'})})}
  lay();var lw=b.clientWidth;new ResizeObserver(function(){if(b.clientWidth!==lw){lw=b.clientWidth;lay()}}).observe(b);
  b.onclick=function(){hop(1)};new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();hop(.6)}},{threshold:.5}).observe(b);
});

/* the note to her */
var f=$('.write');if(f){f.hidden=false;f.onsubmit=function(e){e.preventDefault();var t=$('textarea',f),a=$('.contact a[href^="mailto:"]');if(!t.value.trim()){t.focus();return}location.href=a.href+'?subject='+encodeURIComponent('A note for you')+'&body='+encodeURIComponent(t.value.trim())}}

/* eyes and fur answer the visitor */
function look(x,y){document.querySelectorAll('.eye').forEach(function(e){var b=e.getBoundingClientRect(),dx=x-b.left-b.width/2,dy=y-b.top-b.height/2,m=Math.hypot(dx,dy)||1,k=Math.min(1,m/260)*46;e.style.setProperty('--px',dx/m*k+'%');e.style.setProperty('--py',Math.max(-12,dy/m*k)+'%')})}
if(still)return;
var lx=0,ly=0,lt=0;
addEventListener('pointermove',function(e){if(scrollY<innerHeight)look(e.clientX,e.clientY);var now=Date.now(),d=Math.hypot(e.clientX-lx,e.clientY-ly);if(now-lt<24||e.target.closest('.paper,.tray,.floor'))return;lx=e.clientX;ly=e.clientY;lt=now;var p=where(e);ruffle(p[0],p[1]-s*.4,s*2.1,Math.min(.2,.05+d*.003))},{passive:true});
var ls=scrollY;addEventListener('scroll',function(){var d=scrollY-ls;ls=scrollY;var f=Math.min(.05,Math.abs(d)*.0012);for(var i=0;i<notes.length;i++){var n=notes[i];if(n.y>scrollY-100&&n.y<scrollY+innerHeight+100)n.v+=f*(.4+(i*37%10)/10)}wake();if(scrollY<innerHeight)look(innerWidth/2,innerHeight)},{passive:true});
document.querySelectorAll('.foot').forEach(function(ft){ft.addEventListener('pointerenter',function(){ft.querySelectorAll('.toe').forEach(function(t,i){t.animate([{transform:'none'},{transform:'translateY(-14px) rotate(-5deg)'},{transform:'none'}],{duration:420,delay:i*60,easing:'ease-in-out'})})})});
`,
});
