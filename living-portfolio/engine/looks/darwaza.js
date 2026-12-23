// Darwaza: the letters of the name are openings. Scrolling walks through them, door after door, and every project opens its own door.
Living.looks.push({
  id: 'darwaza', name: 'Darwaza', line: 'Scroll through the letters of your name, and door after door opens.', good: 'A big first impression',
  colours: [
    { id: 'gulaabi', name: 'Gulaabi', swatch: ['#2d0a4e', '#ff4f8b'], vars: { p: '#2d0a4e', ink: '#ffffff', soft: '#d9c2f0', a1: '#ff4f8b', i1: '#2a0026', a2: '#ffb627', i2: '#3a0a2a', a3: '#13c9ad', i3: '#04302e' } },
    { id: 'jaipur', name: 'Jaipur', swatch: ['#7a0f2e', '#ffd35c'], vars: { p: '#7a0f2e', ink: '#ffffff', soft: '#ffcbd3', a1: '#ff8f5a', i1: '#3d0614', a2: '#ffd35c', i2: '#3d0614', a3: '#ff9fc0', i3: '#3d0614' } },
    { id: 'samundar', name: 'Samundar', swatch: ['#052a5e', '#35c6ff'], vars: { p: '#052a5e', ink: '#ffffff', soft: '#b7d2ff', a1: '#35c6ff', i1: '#021b3f', a2: '#b9f257', i2: '#0a2b12', a3: '#ff9d6e', i3: '#3a1005' } },
    { id: 'jungle', name: 'Jungle', swatch: ['#023a30', '#ffd23f'], vars: { p: '#023a30', ink: '#ffffff', soft: '#a9dccd', a1: '#2fd98b', i1: '#01261c', a2: '#ffd23f', i2: '#2b2400', a3: '#ff86b0', i3: '#3b0620' } },
  ],
  fonts: ['Rubik'],
  css: `
body{background:var(--p);color:var(--ink);font:400 1.14rem/1.58 Rubik,sans-serif}
.page{overflow:clip}
h1{font-weight:900;font-size:clamp(3.4rem,15vw,13rem);line-height:.84;letter-spacing:-.04em;color:var(--a1);padding:14vh 5vw 4vh;text-align:center;text-transform:uppercase}h1 span{display:block}
.view,.cover{position:absolute;inset:0;width:100%;height:100%;display:none}
.fly .gate1{height:430vh;position:relative}.fly .pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.fly .view,.fly .cover{display:block}.fly h1{position:absolute;inset:0;opacity:0;pointer-events:none;overflow:hidden}
.hint{display:none}.fly .hint{display:block;position:absolute;left:0;right:0;bottom:5vh;text-align:center;font-weight:500}
.room{display:grid;grid-template-columns:1.25fr auto;align-items:center;gap:40px 7vw;padding:8vh 7vw;min-height:80vh}
.fly .room{position:absolute;inset:0;min-height:0;opacity:0;visibility:hidden}
.role{font-weight:800;font-size:clamp(2.1rem,5.2vw,5rem);line-height:1;letter-spacing:-.035em;text-wrap:balance}
.who{font-size:1.3rem;font-weight:500;color:var(--soft);margin-bottom:18px}
.niche{width:min(30vw,54vh);aspect-ratio:.74;background:var(--a2);color:var(--i2);display:grid;place-items:end center;overflow:hidden;border-radius:50vw 50vw 0 0}.niche img{width:100%;height:100%;object-fit:cover}
.niche b{font-weight:900;font-size:min(22vw,40vh);line-height:.76;text-transform:uppercase}
section{padding:15vh 7vw}
h2{font-weight:900;font-size:clamp(2.4rem,7vw,6.6rem);line-height:.92;letter-spacing:-.045em;margin-bottom:5vh}
.k-about{padding-top:22vh;padding-bottom:22vh}.big{font-weight:700;font-size:clamp(1.7rem,4.3vw,4rem);line-height:1.14;letter-spacing:-.025em;max-width:24em}.big p+p{margin-top:.6em}.big span{opacity:calc(.22 + var(--o,1)*.78)}
.k-projects{padding:0}.k-projects h2{padding:12vh 7vw 0}
.scene{padding:12vh 7vw;display:grid;grid-template-columns:1.2fr 1fr;gap:34px 6vw;align-items:center;background:var(--a1);color:var(--i1)}.scene:nth-child(3n+2){background:var(--a2);color:var(--i2)}.scene:nth-child(3n){background:var(--a3);color:var(--i3)}
.deco{height:min(62vh,38vw);width:100%;overflow:visible}.scene h3{font-weight:900;font-size:clamp(2.3rem,6.6vw,6.4rem);line-height:.92;letter-spacing:-.045em;margin-bottom:26px;text-wrap:balance}
.scene .text{font-size:clamp(1.1rem,1.6vw,1.4rem);max-width:34em}.with{margin-top:14px;font-weight:600}
.shot{width:100%;max-height:66vh;object-fit:cover}.scene .shot{border-radius:32% 32% 0 0/44% 44% 0 0}
.open{display:inline-block;margin-top:26px;background:var(--p);color:#fff;text-decoration:none;font-weight:700;padding:15px 26px;border-radius:30px 30px 0 0;transition:padding .2s}.open:hover{padding-top:24px}
.pinned .rooms{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}.pinned .scene{position:absolute;inset:0;padding-top:6vh;padding-bottom:6vh}
.text p+p,.text ul{margin-top:8px}.text li{position:relative;padding-left:24px}.text li+li{margin-top:5px}.text li::before{content:'';position:absolute;left:0;top:.36em;width:11px;height:14px;background:currentColor;border-radius:9px 9px 0 0}
.k-skills{padding-left:0;padding-right:0;overflow:hidden}.k-skills h2{padding:0 7vw}
.row{display:flex;gap:.55em;white-space:nowrap;font-weight:900;font-size:clamp(2.6rem,7.5vw,7rem);line-height:1.12;letter-spacing:-.04em;width:max-content;will-change:transform}.row:nth-of-type(1){color:var(--a2)}.row:nth-of-type(2){color:var(--a3)}
.still .row{width:auto;gap:0 .55em;flex-wrap:wrap;white-space:normal;padding:0 7vw}.still .row [aria-hidden]{display:none}
.item{display:grid;grid-template-columns:1fr 1.5fr;gap:8px 6vw;padding:34px 0;border-top:3px solid var(--a1)}.item h3{font-size:clamp(1.4rem,2.4vw,2.1rem);font-weight:800;line-height:1.1;letter-spacing:-.02em}.meta{color:var(--soft);margin-top:6px}
footer{background:var(--a2);color:var(--ink)}.inside{background:var(--p);min-height:100vh;min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:26vh 24px 9vh}
.inside h2{margin-bottom:28px;font-size:clamp(2.3rem,6vw,5.6rem);max-width:9em}.contact{display:grid;gap:12px;font-size:clamp(1.15rem,2vw,1.55rem);font-weight:600}.contact a{text-decoration-color:var(--a1);text-decoration-thickness:3px;text-underline-offset:7px}.contact a:hover{color:var(--a2)}.credit{margin-top:50px;font-size:.95rem;color:var(--soft)}
@media(max-width:800px){.room{grid-template-columns:1fr;align-content:center;gap:30px}.niche{order:-1;width:min(52vw,34vh)}.niche b{font-size:36vw}.scene,.item{grid-template-columns:1fr}.scene{align-content:center}.scene .shot{max-height:34vh}.deco{height:24vh}}`,
  body(d, h) {
    const items = (l) => l.map((w) => `<article class="item"><div><h3>${h.e(w.title || w.place)}</h3><p class="meta">${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p></div><div class="text">${h.text(w.about)}</div></article>`).join('');
    const half = Math.ceil(d.skills.length / 2);
    const row = (l) => { if (!l.length) return ''; const n = Math.max(1, Math.ceil(46 / l.join('  ').length)); return `<ul class="row">${l.map((s) => `<li>${h.e(s)}</li>`).join('')}${Array(n).fill(l.map((s) => `<li aria-hidden="true">${h.e(s)}</li>`).join('')).join('')}</ul>`; };
    // Doors inside doors, for projects without a picture.
    const deco = (i) => { const c = ['var(--p)', `var(--a${((i + 1) % 3) + 1})`, `var(--a${((i + 2) % 3) + 1})`, 'var(--p)']; const one = 'M-50 0V-62C-62 -68 -58 -88 -44 -87C-45 -103 -28 -110 -18 -102C-12 -117 12 -117 18 -102C28 -110 45 -103 44 -87C58 -88 62 -68 50 -62V0Z'; return `<svg class="deco" viewBox="-62 -116 124 116" aria-hidden="true">${c.map((f, k) => `<path class="d${k}" d="${one}" fill="${f}" transform="scale(${1 - k * 0.24})"/>`).join('')}</svg>`; };
    const parts = {
      about: d.about && `<div class="big">${h.text(d.about)}</div>`,
      carry: d.carry.length && d.carry.map((c) => `<article class="item"><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
      projects: d.projects.length && `<div class="rooms">${d.projects.map((p, i) => { const s = h.shot(p); return `<article class="scene"><div><h3>${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="with">Made with ${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'Open project', 'open')}</div>${s || deco(i)}</article>`; }).join('')}</div>`,
      work: d.work.length && items(d.work),
      skills: d.skills.length && (d.skills.length < 4 ? row(d.skills) : row(d.skills.slice(0, half)) + row(d.skills.slice(half))),
      education: d.education.length && items(d.education),
      certificates: d.certificates.length && d.certificates.map((c) => `<article class="item"><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p>${h.e(c.by)}</p></article>`).join(''),
    };
    const name = h.name(d), c = h.contacts(d);
    return `<div class="page"><header class="gate1"><div class="pin"><canvas class="view" aria-hidden="true"></canvas><canvas class="cover" aria-hidden="true"></canvas>
<h1>${name.split(/\s+/).map((w) => `<span>${h.e(w)}</span>`).join(' ')}</h1><p class="hint">Scroll to walk in</p>
<div class="room"><div><p class="who">${h.e([name, d.location].filter(Boolean).join(', '))}</p>${d.role ? `<p class="role">${h.e(d.role)}</p>` : ''}</div><div class="niche">${h.photo(d, 'face') || `<b aria-hidden="true">${h.e([...name][0])}</b>`}</div></div></div></header>
<main>${h.arrange(d, parts, (k, t, html) => (k === 'about' ? `<section class="k-about" aria-label="${t}">${html}</section>` : `<section class="k-${k}"><h2>${t}</h2>${html}</section>`))}</main>
<footer><div class="inside"><h2>${h.closing(d, c.length ? 'The door is open' : 'Thank you for walking in')}</h2><div class="contact">${h.contactLinks(d)}</div>${h.credit(d)}</div></footer></div>`;
  },
  js: `if(still){document.body.classList.add('still');return}document.body.classList.add('fly');
var $=function(s){return document.querySelector(s)},all=function(s){return[].slice.call(document.querySelectorAll(s))},gate=$('.gate1'),view=$('.view'),cover=$('.cover'),vx=view.getContext('2d'),cx=cover.getContext('2d'),room=$('.room'),hint=$('.hint'),niche=$('.niche'),proj=$('.k-projects'),rooms=$('.rooms'),scenes=all('.scene'),rows=all('.row'),foot=$('footer'),inside=$('.inside'),css=getComputedStyle(document.documentElement),C=function(k){return css.getPropertyValue('--'+k).trim()},P=C('p'),ink=C('ink'),cols=[C('a1'),C('a2'),C('a3')],names=all('h1 span').map(function(s){return s.textContent.toUpperCase()}),W,H,R,small,size,lines=[],eye,cur=null,raf=0,S,top0,topP,topF,lit=[];
function clamp(v){return v<0?0:v>1?1:v}function ease(v){v=clamp(v);return v*v*(3-2*v)}function mix(a,b,t){return a+(b-a)*t}
all('.big p,.big li').forEach(function(p){var w=p.textContent.split(/\\s+/);p.textContent='';w.forEach(function(x,i){var s=document.createElement('span');s.textContent=x;p.append(s,i<w.length-1?' ':'');lit.push(s)})});
function arch(x,b,w,h){var r=w/2,sy=Math.min(b,b-h+r*1.12),n=7,s='M'+(x-r)+' '+(b+4)+'L'+(x-r)+' '+sy,px=x-r,py=sy;for(var i=1;i<=n;i++){var a=Math.PI-Math.PI*i/n,qx=x+Math.cos(a)*r,qy=sy-Math.sin(a)*r*1.12,c=Math.hypot(qx-px,qy-py)*.56;s+='A'+c+' '+c+' 0 0 1 '+qx+' '+qy;px=qx;py=qy}return s+'L'+(x+r)+' '+(b+4)+'Z'}
function face(px){return '900 '+px+'px Rubik, sans-serif'}
function layout(){cx.setTransform(1,0,0,1,0,0);cx.font=face(100);cx.letterSpacing='-3px';var wide=Math.max.apply(0,names.map(function(n){return cx.measureText(n).width})),cap=cx.measureText('H').actualBoundingBoxAscent;size=Math.min(W*.9/wide,H*.7/(names.length*cap*1.13))*100;var ch=cap*size/100,gap=ch*.13,tall=names.length*ch+(names.length-1)*gap,y=(H-tall)/2+ch-H*.02;lines=names.map(function(n,i){return{t:n,y:y+i*(ch+gap)}});
var k=Math.min(1,500/W),c=document.createElement('canvas');c.width=Math.ceil(W*k);c.height=Math.ceil(H*k);var g=c.getContext('2d',{willReadFrequently:true});g.scale(k,k);word(g);var im=g.getImageData(0,0,c.width,c.height).data,w=c.width,hh=c.height,D=new Float32Array(w*hh),x,y2,i;for(i=0;i<w*hh;i++)D[i]=im[i*4+3]>128?1e4:0;
for(y2=1;y2<hh;y2++)for(x=1;x<w-1;x++){i=y2*w+x;if(D[i])D[i]=Math.min(D[i],D[i-1]+1,D[i-w]+1,D[i-w-1]+1.41,D[i-w+1]+1.41)}
var best=-1;eye={x:W/2,y:H/2,r:4};for(y2=hh-2;y2>0;y2--)for(x=w-2;x>0;x--){i=y2*w+x;if(D[i]){D[i]=Math.min(D[i],D[i+1]+1,D[i+w]+1,D[i+w+1]+1.41,D[i+w-1]+1.41);var sc=D[i]*(1-.35*Math.hypot(x/w-.5,y2/hh-.5));if(sc>best){best=sc;eye={x:x/k,y:y2/k,r:Math.max(3,D[i]/k)}}}}
S=Math.hypot(W,H)*.56/eye.r}
function word(g){g.font=face(size);g.letterSpacing=(-size*.03)+'px';g.textAlign='center';g.fillStyle='#000';lines.forEach(function(l){g.fillText(l.t,W/2,l.y)})}
function world(z){vx.setTransform(R,0,0,R,0,0);vx.fillStyle=cols[0];vx.fillRect(0,0,W,H);var n=6;for(var k=0;k<n;k++){var dep=.42+k*.62-z*(.42+(n-1)*.62-.03);if(dep<=.02)dep=.02;var h=H*.42/dep,w=h*.8*(small?.72:1),b=H*.5+h*.5;if(small){w=Math.min(w,h)}vx.fillStyle=k===n-1?P:cols[(k+1)%3];var p=new Path2D(arch(W/2,b,w,h));if(k===n-1){vx.fillStyle=ink;vx.fill(p);vx.globalAlpha=ease((z-.55)/.3);vx.fillStyle=P}vx.fill(p);vx.globalAlpha=1}}
function doors(q){var t=clamp(q/.5),s=Math.exp(Math.log(S)*Math.pow(t,1.35)),m=ease(t*1.3);cx.setTransform(R,0,0,R,0,0);cx.clearRect(0,0,W,H);if(t<1){cx.fillStyle=P;cx.fillRect(0,0,W,H);cx.globalCompositeOperation='destination-out';cx.translate(mix(eye.x,W/2,m),mix(eye.y,H/2,m));cx.scale(s,s);cx.translate(-eye.x,-eye.y);word(cx);cx.globalCompositeOperation='source-over'}
world(ease(q/.84)*.35+clamp(q/.84)*.65);hint.style.opacity=1-clamp(q*9);var e=ease((q-(small?.73:.79))/.12);room.style.opacity=e;room.style.visibility=e>0?'visible':'hidden';niche.style.transform='translateY('+(1-e)*70+'px) scale('+mix(.8,1,e)+')'}
function top(e){return e.getBoundingClientRect().top+scrollY}
function measure(){W=document.documentElement.clientWidth;H=$('.pin').clientHeight;small=W<=800;R=Math.min(devicePixelRatio||1,small?2:1.5);[view,cover].forEach(function(c){c.width=W*R;c.height=H*R});layout();var nw=niche.offsetWidth,nh=niche.offsetHeight;niche.style.borderRadius=0;niche.style.clipPath='path("'+arch(nw/2,nh,nw*.88,nh*.96)+'")';
if(proj){proj.classList.remove('pinned');proj.style.height='';scenes.forEach(function(s){s.style.clipPath=''});var h2=proj.querySelector('h2');var fits=scenes.every(function(s){return s.offsetHeight-H*(.24)+H*.12<=H*.99});if(fits&&scenes.length>1){proj.classList.add('pinned');proj.style.height=h2.offsetHeight+H*(1+(scenes.length-1)*1.15)+'px'}topP=top(rooms)}
if(proj&&proj.classList.contains('pinned'))topP=top(proj)+proj.querySelector('h2').offsetHeight+parseFloat(getComputedStyle(proj.querySelector('h2')).marginBottom);
topF=top(foot);cur=null;tick()}
function frame(){var y=scrollY;cur=cur==null?y:cur+(y-cur)*.15;if(Math.abs(y-cur)<.4)cur=y;var s=cur,len=gate.offsetHeight-H;if(s<len+H)doors(clamp(s/len));
lit.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<H*1.2&&r.bottom>-H)e.style.setProperty('--o',clamp((H*.8-r.top-r.left/W*H*.09)/(H*.16)).toFixed(2))});
rows.forEach(function(r,i){var b=r.parentNode.getBoundingClientRect();if(b.top<H&&b.bottom>0){var t=(H-b.top)/(H+b.height),room=Math.max(0,r.scrollWidth-W);r.style.transform='translateX('+(-(i%2?1-t:t)*Math.min(room,W*.7)+W*.04*(i%2?0:1)).toFixed(1)+'px)'}});
if(proj&&proj.classList.contains('pinned'))scenes.forEach(function(c,i){if(!i)return;var t=ease((s-topP-(i-1)*H*1.15-H*.3)/(H*.8));c.style.visibility=t>0?'visible':'hidden';if(t>=1)c.style.clipPath='none';else{var h=mix(0,H*2.5,Math.pow(t,1.5)),w=mix(W*.12,W*1.9,Math.pow(t,1.5));c.style.clipPath='path("'+arch(W/2,H+2,w,h)+'")'}});
var fr=foot.getBoundingClientRect(),fh=inside.offsetHeight,t=ease((H-fr.top)/Math.min(fh,H)*1.02-.05);if(fr.top<H)inside.style.clipPath=t>=.995?'none':'path("'+arch(W/2,fh+2,mix(W*(small?.7:.34),W*1.9,t),mix(fh*.8,fh*2.2,t))+'")';
raf=cur===y?0:requestAnimationFrame(frame)}
function tick(){if(!raf)raf=requestAnimationFrame(frame)}
scenes.forEach(function(c,i){c.addEventListener('focusin',function(){if(proj.classList.contains('pinned')&&c.matches(':has(:focus-visible)'))scrollTo({top:topP+i*H*1.15,behavior:'instant'})})});
addEventListener('scroll',tick,{passive:true});var last=innerWidth;addEventListener('resize',function(){if(innerWidth!==last||!small){last=innerWidth;measure()}});
measure();if(document.fonts){document.fonts.load(face(40)).then(measure,measure);document.fonts.ready.then(measure)}addEventListener('load',measure);`,
});
