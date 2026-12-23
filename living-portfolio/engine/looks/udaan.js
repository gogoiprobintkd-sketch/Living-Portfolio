// Udaan: the resume is a sheet of paper. Scrolling folds it into a plane, flies it down the page and unfolds it as a letter.
Living.looks.push({
  id: 'udaan', name: 'Udaan', line: 'Scroll, and your resume folds into a paper plane and flies down the page.', good: 'Anyone who wants simple but memorable',
  colours: [
    { id: 'subah', name: 'Subah', swatch: ['#8fe0ff', '#ffb8e0'], vars: { b1: '#8fe0ff', b2: '#ffc9e8', b3: '#ffdf70', ink: '#111a55', soft: '#2f3a78', pi: '#111a55', pop: '#c8105a', fold: '#cfdcff', fold2: '#a9bdf5' } },
    { id: 'shaam', name: 'Shaam', swatch: ['#ff9a76', '#b79dff'], vars: { b1: '#ffa07c', b2: '#ff9cc6', b3: '#bfa8ff', ink: '#2b0838', soft: '#4a1a58', pi: '#2b0838', pop: '#a3129a', fold: '#ffdbe9', fold2: '#f3b3d2' } },
    { id: 'barsaat', name: 'Barsaat', swatch: ['#8ff0c8', '#9cc9ff'], vars: { b1: '#8ff0c8', b2: '#86e4ee', b3: '#a6ceff', ink: '#04323a', soft: '#17505a', pi: '#04323a', pop: '#00695c', fold: '#ccf3ea', fold2: '#97d9d3' } },
    { id: 'chaandni', name: 'Chaandni', swatch: ['#1b1464', '#ffce47'], vars: { b1: '#1b1464', b2: '#45127a', b3: '#6d0f63', ink: '#ffffff', soft: '#d9ccf7', pi: '#1b1464', pop: '#8d1580', fold: '#dcd6ff', fold2: '#b3a7ee' } },
  ],
  fonts: ['Gabarito'],
  css: `
body{background:var(--b1);color:var(--ink);font:400 1.16rem/1.58 Gabarito,sans-serif}
.page{position:relative;overflow:clip}
.trail{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}.trail path{fill:none;stroke:var(--ink);stroke-width:2.5;stroke-linecap:round;stroke-dasharray:1 12;opacity:.5}
.paper{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;display:none}.fly .paper{display:block}
.hero,main,footer{position:relative}
.first{min-height:100vh;min-height:100svh;display:grid;grid-template-columns:1.25fr 1fr;align-items:center;padding:40px clamp(22px,6vw,100px)}
.fly .hero{height:270vh}.fly .first{position:sticky;top:0;height:100vh;height:100svh}
h1{font-weight:800;font-size:min(9.4vw,9rem,calc(86vw/var(--n)));line-height:.86;letter-spacing:-.045em}
.role{font-size:clamp(1.25rem,2.2vw,1.8rem);line-height:1.28;margin-top:26px;max-width:25ch;font-weight:500}
.hint{margin-top:30px;color:var(--soft);display:none}.fly .hint{display:block}
.photo{width:120px;height:120px;object-fit:cover;border-radius:50%;margin-bottom:26px;border:5px solid #fff}
main{padding:0 clamp(22px,6vw,100px) 60px;max-width:1500px;margin:auto}
section{width:min(100%,680px);padding:15vh 0 13vh}section:nth-of-type(even){margin-left:auto}
h2{font-weight:800;font-size:clamp(2.3rem,5vw,4.2rem);line-height:.95;letter-spacing:-.04em;margin-bottom:30px}
.about{font-size:clamp(1.5rem,2.8vw,2.3rem);line-height:1.28;font-weight:500;letter-spacing:-.012em}.about p+p{margin-top:.7em}
.sheet{background:#fff;color:var(--pi);padding:clamp(24px,3vw,40px);transform-origin:50% 0;transform:perspective(1300px) rotateX(calc((1 - var(--o,1))*-82deg));position:relative}
.sheet::after{content:'';position:absolute;inset:0;background:var(--fold2);opacity:calc((1 - var(--o,1))*.9);pointer-events:none}
.sheet+.sheet{margin-top:26px}
.sheet h3{font-weight:800;font-size:clamp(1.6rem,2.8vw,2.2rem);line-height:1.05;letter-spacing:-.025em;margin-bottom:10px}
.shot{width:100%;max-height:380px;object-fit:cover}.sheet>.shot,.sheet>.play,.sheet>.video{margin-bottom:20px}
.with{margin-top:12px;opacity:.82}.open{display:inline-block;margin-top:18px;background:var(--pop);color:#fff;text-decoration:none;font-weight:700;padding:11px 20px;transition:transform .2s}.open:hover{transform:translateY(-3px) rotate(-1.5deg)}
.text p+p,.text ul{margin-top:7px}.text li{position:relative;padding-left:26px}.text li+li{margin-top:5px}.text li::before{content:'';position:absolute;left:0;top:.42em;border:solid transparent;border-width:6px 0 6px 14px;border-left-color:currentColor}
.item+.item{margin-top:38px}.item h3{font-size:1.55rem;font-weight:700;line-height:1.2}.meta{color:var(--soft);margin-bottom:8px}
.skills{font-weight:800;font-size:clamp(1.9rem,4.2vw,3.5rem);line-height:1.08;letter-spacing:-.035em}.skills li{opacity:calc(.28 + var(--o,1)*.72);transform:translateX(calc((1 - var(--o,1))*46px))}
.last{min-height:100vh;min-height:100svh;display:grid;place-items:center;padding:40px 20px}.fly footer{height:220vh}.fly .last{position:sticky;top:0;height:100vh;height:100svh}
.letter{background:#fff;color:var(--pi);width:min(100%,560px);min-height:min(72vh,560px);padding:clamp(28px,5vw,56px);display:flex;flex-direction:column;gap:26px}
.letter h2{margin:0;font-size:clamp(2.3rem,5vw,3.6rem)}.contact{display:grid;gap:10px;justify-items:start;font-size:1.3rem;font-weight:500}.contact a{color:var(--pop);text-underline-offset:5px;text-decoration-thickness:2px}.credit{margin-top:auto;font-size:.95rem}
@media(max-width:800px){h1{font-size:min(17vw,7rem,calc(150vw/var(--n)))}.fly section{width:calc(100% - 46px)}.first{grid-template-columns:1fr;align-items:start;padding-top:9vh}.photo{width:84px;height:84px;margin-bottom:16px}.role{margin-top:16px}.hint{margin-top:14px}section{padding:11vh 0 9vh}}`,
  body(d, h) {
    const items = (l) => l.map((w) => `<article class="item"><h3>${h.e(w.title || w.place)}</h3><p class="meta">${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p><div class="text">${h.text(w.about)}</div></article>`).join('');
    const parts = {
      about: d.about && `<div class="about">${h.text(d.about)}</div>`,
      carry: d.carry.length && d.carry.map((c) => `<article class="sheet"><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
      projects: d.projects.length && d.projects.map((p) => `<article class="sheet">${h.shot(p)}<h3>${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="with">Made with ${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'Open project', 'open')}</article>`).join(''),
      work: d.work.length && items(d.work),
      skills: d.skills.length && `<ul class="skills">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>`,
      education: d.education.length && items(d.education),
      certificates: d.certificates.length && d.certificates.map((c) => `<article class="item"><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p class="meta">${h.e(c.by)}</p></article>`).join(''),
    };
    const bars = [34, 62, 78, 70, 40, 74, 78, 58, 66, 30].map((w, i) => `<rect x="-78" y="${112 + i * 15 + (i > 3 ? 10 : 0)}" width="${w * 2}" height="6" fill="var(--fold2)"/>`).join('');
    return `<div class="page"><svg class="trail" aria-hidden="true"><path/></svg>
<svg class="paper" aria-hidden="true"><defs><clipPath id="cut"><polygon id="cutp"/></clipPath></defs><g id="plane"><polygon id="keel" fill="var(--fold2)"/><polygon id="bl" fill="#fff"/><polygon id="br" fill="#fff"/><g id="print" clip-path="url(#cut)"><text x="0" y="92" text-anchor="middle" font-size="${Math.min(24, 250 / [...h.first(d)].length).toFixed(1)}" font-weight="800" fill="var(--pi)">${h.e(h.first(d))}</text>${bars}</g><polygon id="f1l"/><polygon id="f1r"/><polygon id="f2l"/><polygon id="f2r"/></g></svg>
<header class="hero"><div class="first"><div>${h.photo(d)}<h1 style="--n:${Math.max(6, ...h.name(d).split(/\s+/).map((w) => [...w].length))}">${h.e(h.name(d))}</h1><p class="role">${h.e(d.role)}</p><p class="hint">Scroll to fold this page.</p></div></div></header>
<main>${h.arrange(d, parts, (k, t, html) => (k === 'about' ? `<section aria-label="${t}">${html}</section>` : `<section><h2>${t}</h2>${html}</section>`))}</main>
<footer><div class="last"><div class="letter"><h2>${h.closing(d, h.contacts(d).length ? `Write to ${h.e(h.first(d))}` : 'Thank you for reading')}</h2><div class="contact">${h.contactLinks(d)}${d.location ? `<span>${h.e(d.location)}</span>` : ''}</div>${h.credit(d)}</div></div></footer></div>`;
  },
  js: `if(still)return;document.body.classList.add('fly');
var $=function(s){return document.querySelector(s)},page=$('.page'),hero=$('.hero'),foot=$('footer'),main=$('main'),letter=$('.letter'),plane=$('#plane'),trail=$('.trail path'),opens=[].slice.call(document.querySelectorAll('.sheet,.skills li')),print=$('#print'),P={};['keel','bl','br','f1l','f1r','f2l','f2r','cutp'].forEach(function(i){P[i]=document.getElementById(i)});
var W,H,start,end,total,home,mid=[],cur=null,raf=0,small;
function clamp(v){return v<0?0:v>1?1:v}function ease(v){v=clamp(v);return v*v*(3-2*v)}function mix(a,b,t){return a+(b-a)*t}function pt(a,b,t){return[mix(a[0],b[0],t),mix(a[1],b[1],t)]}
function poly(el,pts,sx){el.setAttribute('points',pts.map(function(p){return(p[0]*100*(sx||1)).toFixed(1)+','+(p[1]*100).toFixed(1)}).join(' '))}
function fold(f){var a=ease(f/.34),b=ease((f-.3)/.36),c=ease((f-.62)/.38),N=[0,0];
[[-1,'l'],[1,'r']].forEach(function(s){var k=s[0],n=s[1];
var side=b>0?[k,mix(1,2.414,b>0?1:0)]:[k,1];
var body=c>0?[N,pt([k,2.414],[k*1.02,2.36],c),pt([k,2.8],[k*.9,2.5],c),pt([0,2.8],[k*.13,2.5],c)]:[N,side,[k,2.8],[0,2.8]];poly(P['b'+n],body);
var m1=[k/2,.5],q=Math.cos(Math.PI*a),corner=[m1[0]+(k-m1[0])*q,m1[1]+(0-m1[1])*q];var f1=P['f1'+n];
if(b>0){f1.setAttribute('points','')}else{poly(f1,[N,[k,1],corner]);f1.setAttribute('fill',a<.5?'#fff':'var(--fold)')}
var f2=P['f2'+n];if(b>0&&c<1){var m2=[k/2,1.207],r=Math.cos(Math.PI*b),tip=[m2[0]+(k-m2[0])*r,m2[1]+(1-m2[1])*r];poly(f2,[N,pt([k,2.414],[k*1.02,2.36],c),pt(tip,[k*.13,2.5],c)]);f2.setAttribute('fill',b<.5?'var(--fold)':'var(--fold2)');f2.style.opacity=1-c*.55}else if(b<=0){f2.setAttribute('points','')}});
poly(P.keel,[N,[-.13,2.5],[0,mix(2.5,2.95,c)],[.13,2.5]]);P.keel.style.opacity=c>0?1:0;
poly(P.cutp,b>0?[N,[1,2.414],[1,2.8],[-1,2.8],[-1,2.414]]:a>0?[N,[1,1],[1,2.8],[-1,2.8],[-1,1]]:[[-1,0],[1,0],[1,2.8],[-1,2.8]]);print.style.opacity=1-c}
function put(x,y,size,rot,bank){plane.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+rot.toFixed(1)+') scale('+(size/200*(bank||1)).toFixed(4)+' '+(size/200).toFixed(4)+') translate(0 -140)')}
function top(e){return e.getBoundingClientRect().top+scrollY}
function where(y){var i=0;while(i<mid.length-2&&y>mid[i+1][1])i++;var A=mid[i],B=mid[i+1],w=H*(small?.12:.2),t=ease((y-B[2]+w)/(2*w)),x=mix(A[0],B[0],t),yy=y,g=mid[i].gap;
if(g){var L=(y-g)/Math.min(H*.5,340);if(L>0&&L<1){var th=L*Math.PI*2,r=Math.min(W*.1,92),d=B[0]>A[0]?1:-1;x+=d*Math.sin(th)*r;yy-=(1-Math.cos(th))*r}}return[x,yy]}
function measure(){W=document.documentElement.clientWidth;H=innerHeight;small=W<=800;var h=hero.offsetHeight;start=top(hero)+h-H;end=top(foot);total=page.offsetHeight;
var w=small?Math.min(W*.42,H*.24):Math.min(W*.27,H*.52);home=small?[W*.5,H*.98-w*.72,w]:[W*.76,H*.5,w];
mid=[[home[0],start+H*.5]];[].forEach.call(main.querySelectorAll('section'),function(s,i){var r=s.getBoundingClientRect(),room=i%2?r.left/2:W-(W-r.right)/2,x=small?(i%2?33:W-33):Math.max(60,Math.min(W-60,room));mid.push([x,r.top+scrollY+r.height*.5,r.top+scrollY])});mid.push([W/2,end+H*.5,end]);
for(var i=1;i<mid.length-1;i+=2)mid[i].gap=mid[i+1][2]-Math.min(H*.25,170);
page.firstElementChild.setAttribute('viewBox','0 0 '+W+' '+total);cur=null;tick()}
function dots(to){var s='',y0=mid[0][1]+60;for(var y=y0;y<to-26;y+=7){var p=where(y);s+=(s?'L':'M')+p[0].toFixed(0)+' '+p[1].toFixed(0)}trail.setAttribute('d',s||'M0 -9')}
function frame(){var y=scrollY,want=y;cur=cur==null?want:cur+(want-cur)*.16;if(Math.abs(want-cur)<.4)cur=want;var s=cur,span=Math.max(1,start);
var small1=small?48:92;
if(s<start){var f=s/span,go=ease((f-.68)/.32);fold(clamp(f/.82));var tx=mid[0][0],r=mix(0,180,go);var size=mix(home[2],small1,ease((f-.55)/.45));put(mix(home[0],tx,go)+Math.sin(go*Math.PI)*-W*(small?.2:.34),mix(home[1],H*.5,go)-Math.sin(go*Math.PI)*H*(small?-.06:.18),size,r-Math.sin(go*Math.PI)*70,1);dots(0);plane.style.opacity=1}
else if(s<end){fold(1);var py=s+H*.5,A=where(py-5),B=where(py+5),dx=B[0]-A[0],dy=B[1]-A[1],an=Math.atan2(dy,dx)*180/Math.PI+90,c=where(py);put(c[0],c[1]-s,small1,an,1-Math.min(.45,Math.abs(dx/(Math.abs(dy)+.1))*.18));dots(py);plane.style.opacity=1}
else{var e=clamp((s-end)/(H*.95)),u=ease(e/.85),lr=letter.getBoundingClientRect();fold(1-u);var lw=Math.min(lr.width,lr.height/1.4);put(W/2,H*.5,mix(small1,lw,u),mix(180,360,ease(e/.6)),1);dots(end+H*.5);plane.style.opacity=1-ease((e-.84)/.16)}
var q=clamp((s-end)/(H*.95));letter.style.opacity=ease((q-.8)/.16);letter.style.visibility=q>.78?'visible':'hidden';
var t=clamp((s-start*.4)/(end-start*.4))*2,k=t<1?['--b1','--b2',t]:['--b2','--b3',t-1];document.body.style.background='color-mix(in srgb,var('+k[1]+') '+(k[2]*100).toFixed(1)+'%,var('+k[0]+'))';
opens.forEach(function(o){var r=o.offsetParent?o.getBoundingClientRect().top:0;if(r<H*1.3)o.style.setProperty('--o',ease((H*.98-r)/(H*.34)).toFixed(3))});
raf=cur===want?0:requestAnimationFrame(frame)}
function tick(){if(!raf)raf=requestAnimationFrame(frame)}
letter.addEventListener('focusin',function(){scrollTo({top:end+H,behavior:'instant'})});
addEventListener('scroll',tick,{passive:true});var lw0=0;addEventListener('resize',function(){if(innerWidth!==lw0||!small){lw0=innerWidth;measure()}});
measure();if(document.fonts)document.fonts.ready.then(measure);addEventListener('load',measure);`,
});
