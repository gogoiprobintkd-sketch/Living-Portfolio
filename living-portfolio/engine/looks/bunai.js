// Bunai: cloth woven from the person's own name. Each letter gives one band of the cloth.
Living.looks.push({
  id: 'bunai', name: 'Bunai', line: 'Cloth woven from the letters of your own name.', good: 'Craft, teaching, writing and culture',
  colours: [
    { id: 'gamosa', name: 'Gamosa', swatch: ['#ffffff', '#c70f2b'], vars: { bg: '#ffffff', ink: '#33060e', soft: '#7d4a53', thread: '#c70f2b', two: '#0f6b3f', tint: '#ffeaed' } },
    { id: 'neel', name: 'Neel', swatch: ['#ffffff', '#1c2f9e'], vars: { bg: '#ffffff', ink: '#0c1447', soft: '#535c8f', thread: '#1c2f9e', two: '#d81b60', tint: '#e9ecff' } },
    { id: 'muga', name: 'Muga', swatch: ['#3d0a2e', '#f3b229'], vars: { bg: '#3d0a2e', ink: '#fff4e0', soft: '#dbb0bd', thread: '#f3b229', two: '#ff6b7f', tint: '#571644' } },
    { id: 'pahari', name: 'Pahari', swatch: ['#04403a', '#ff8a5b'], vars: { bg: '#04403a', ink: '#effff8', soft: '#a2cfc4', thread: '#ff8a5b', two: '#ffd95a', tint: '#0a574f' } },
  ],
  fonts: ['Rozha One', 'Mukta'],
  css: `
body{background:var(--bg);color:var(--ink);font:400 1.14rem/1.65 Mukta,sans-serif}
.cloth{display:block;width:100%;height:46vh;min-height:260px}
.hero{min-height:100vh;min-height:100svh;display:flex;flex-direction:column}
.who{flex:1;display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center;justify-content:center;text-align:center;padding:30px 22px 40px}
.photo{width:150px;height:150px;object-fit:cover;border-radius:8px;box-shadow:0 0 0 5px var(--bg),0 0 0 9px var(--thread)}.photo+div{text-align:left}
h1{font:400 clamp(2.9rem,9vw,7rem)/.98 'Rozha One',serif;letter-spacing:-.01em}h1 button{all:unset;cursor:pointer;transition:color .2s}h1 button:hover,h1 button.on{color:var(--thread)}h1 button:focus-visible{outline:3px solid var(--thread)}
.role{font-size:clamp(1.15rem,2.2vw,1.5rem);line-height:1.4;margin-top:12px}.hint{color:var(--soft);margin-top:6px}
main,footer{max-width:900px;margin:auto;padding:0 26px}
section{padding:34px 0 70px}.band{height:27px;margin:0 0 52px;background-repeat:repeat-x;background-position:center;image-rendering:pixelated}
h2{font:400 clamp(2rem,5vw,3.3rem)/1.05 'Rozha One',serif;margin-bottom:28px}
.about{font-size:clamp(1.3rem,2.5vw,1.7rem);line-height:1.5}.about p+p{margin-top:.7em}
.item{display:grid;grid-template-columns:220px 1fr;gap:6px 40px}.item+.item{margin-top:40px}.item h3{font-size:1.4rem;font-weight:700;line-height:1.3}.meta{color:var(--soft)}
.proj+.proj{margin-top:64px}.proj h3{font:400 clamp(1.6rem,3.4vw,2.3rem)/1.12 'Rozha One',serif;margin-bottom:10px}
.shot{width:100%;max-height:480px;object-fit:cover;border-radius:6px}.proj .shot,.proj .video{margin-bottom:20px}
.open{display:inline-block;margin-top:14px;font-weight:700;color:var(--thread);text-decoration-thickness:3px;text-underline-offset:6px}.with{margin-top:8px;color:var(--soft)}
.text p+p,.text ul{margin-top:7px}.text li{position:relative;padding-left:24px}.text li+li{margin-top:4px}.text li::before{content:'';position:absolute;left:3px;top:.58em;width:9px;height:9px;background:var(--thread);transform:rotate(45deg)}
.skills{display:flex;flex-wrap:wrap;gap:10px}.skills li{background:var(--tint);padding:6px 16px;font-weight:500;border-radius:4px}
footer{text-align:center;padding-bottom:50px}.contact{display:flex;flex-wrap:wrap;gap:8px 30px;justify-content:center;font-size:1.2rem;font-weight:500}.contact a{text-decoration-color:var(--thread);text-decoration-thickness:3px;text-underline-offset:6px}.credit{margin-top:50px;color:var(--soft);font-size:.95rem}
@media(max-width:680px){.item{grid-template-columns:1fr}.photo+div{text-align:center}}`,
  body(d, h) {
    const items = (l) => l.map((w) => `<article class="item"><p class="meta">${h.e(w.dates)}</p><div><h3>${h.e(w.title || w.place)}</h3>${w.title && w.place ? `<p class="meta">${h.e(w.place)}</p>` : ''}<div class="text">${h.text(w.about)}</div></div></article>`).join('');
    const parts = {
      about: d.about && `<div class="about">${h.text(d.about)}</div>`,
      carry: d.carry.length && d.carry.map((c) => `<article class="proj"><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
      projects: d.projects.length && d.projects.map((p) => `<article class="proj">${h.shot(p)}<h3>${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="with">Made with ${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'See this project', 'open')}</article>`).join(''),
      work: d.work.length && items(d.work),
      skills: d.skills.length && `<ul class="skills">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>`,
      education: d.education.length && items(d.education),
      certificates: d.certificates.length && d.certificates.map((c) => `<article class="item"><p class="meta">${h.e(c.by)}</p><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3></article>`).join(''),
    };
    const name = h.name(d);
    let n = -1;
    return `<header class="hero"><canvas class="cloth" role="img" aria-label="Woven pattern made from the letters of ${h.e(name)}"></canvas><div class="who">${h.photo(d)}<div><h1 aria-label="${h.e(name)}">${name.split(/\s+/).map((w) => `<span style="white-space:nowrap">${[...w].map((c) => `<button type="button" data-n="${++n}" aria-label="Show the pattern for ${h.e(c)}">${h.e(c)}</button>`).join('')}</span>`).join(' ')}</h1><p class="role">${h.e(d.role)}</p><p class="hint">Press a letter to find it in the cloth.</p></div></div></header>
<main>${h.arrange(d, parts, (k, t, html, i) => `<section><div class="band" data-n="${i}" aria-hidden="true"></div><h2>${t}</h2>${html}</section>`)}</main>
<footer><div class="band" data-n="7" aria-hidden="true"></div>${h.contacts(d).length || d.closing ? `<h2>${h.closing(d, 'Write to me')}</h2>` : ''}<div class="contact">${h.contactLinks(d)}${d.location ? `<span>${h.e(d.location)}</span>` : ''}</div>${h.credit(d)}</footer>`;
  },
  js: `var cv=document.querySelector('.cloth'),cx=cv.getContext('2d'),btns=[].slice.call(document.querySelectorAll('h1 button')),css=getComputedStyle(document.documentElement),T=css.getPropertyValue('--thread'),U=css.getPropertyValue('--two'),G=css.getPropertyValue('--bg'),F=css.getPropertyValue('--tint'),R=9,on=-1,row=0;
var letters=btns.map(function(b){return b.textContent.toUpperCase().codePointAt(0)});if(!letters.length)letters=[65];
function motif(code){var a=code%5+3,b=Math.floor(code/5)%4,c=Math.floor(code/3)%3,w=a+4,m=[];for(var y=0;y<R;y++){m[y]=[];var dy=Math.abs(y-4);for(var x=0;x<w*2;x++){var dx=Math.abs(x-w+.5)-.5,s=dx+dy*(b===3?1.5:1),v=0;if(b===0)v=s===4||s<=1?1:s===a+2?2:0;else if(b===1)v=(s<=4&&(dx+dy+c)%2===0)?1:s===a+3?2:0;else if(b===2)v=(dx===dy||dx+dy===a||dx===0&&dy<3)?1:0;else v=(s<=4.5&&s>2)?1:s<1?2:0;if(c===1&&dy===4&&dx%2===0)v=v||2;if(c===2&&dx===w-1&&dy%2===0)v=v||1;m[y][x]=v}}return m}
var ms=letters.map(motif),P,W,rows,cols;
function size(){var r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;var H=cv.clientHeight;rows=ms.length*(R+2)+1;P=Math.max(2,Math.floor(H*r/Math.min(rows,Math.max(66,0))));cv.width=W*r;cv.height=H*r;cols=Math.ceil(cv.width/P);rows=Math.ceil(cv.height/P)}
function line(y){var band=Math.floor(y/(R+2)),k=band%ms.length,yy=y%(R+2),lit=on<0||on===k;cx.fillStyle=lit?G:F;cx.fillRect(0,y*P,cv.width,P);cx.globalAlpha=lit?1:.22;if(yy===0){cx.fillStyle=T;cx.fillRect(0,y*P,cv.width,P*.7)}else if(yy<=R){var m=ms[k][yy-1],n=m.length,off=Math.floor(cols/2)-Math.floor(n/2);for(var x=0;x<cols;x++){var v=m[(((x-off)%n)+n)%n];if(v){cx.fillStyle=v===1?T:U;cx.fillRect(x*P,y*P,P-(P>4?1:0),P-(P>4?1:0))}}}cx.globalAlpha=1}
function all(){for(var y=0;y<rows;y++)line(y)}
var began=0;function weave(t){began=began||t;var to=Math.min(rows,(t-began)/1700*rows);while(row<to)line(row++);if(row<rows)requestAnimationFrame(weave)}
size();if(still)all();else requestAnimationFrame(weave);
var lastW=innerWidth;addEventListener('resize',function(){if(innerWidth===lastW)return;lastW=innerWidth;row=1e9;size();all()});
btns.forEach(function(b){b.onclick=function(){var n=+b.dataset.n;on=on===n?-1:n;btns.forEach(function(o){o.classList.toggle('on',+o.dataset.n===on)});row=1e9;all()}});
document.querySelectorAll('.band').forEach(function(b){var m=ms[b.dataset.n%ms.length],c=document.createElement('canvas'),q=3;c.width=m[0].length*q;c.height=R*q;var g=c.getContext('2d');m.forEach(function(r,y){r.forEach(function(v,x){if(v){g.fillStyle=v===1?T:U;g.fillRect(x*q,y*q,q,q)}})});b.style.backgroundImage='url('+c.toDataURL()+')'});`,
});
