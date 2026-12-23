// A look made for one person: a tiffin box. The name is on the lid and every part of the portfolio is a box that opens.
Living.looks.push({
  id: 'tiffin', name: 'Tiffin', line: 'Your portfolio is a tiffin. Every box opens.', good: 'A first job',
  colours: [
    { id: 'nimbu', name: 'Nimbu', swatch: ['#ffd426', '#1f3bd6'], vars: { bg: '#ffd426', ink: '#1a1552', lid: '#1f3bd6', lidi: '#ffffff', rim: '#12239a', t1: '#ff5a4d', t2: '#ffffff', t3: '#38c98b', t4: '#ff9ecb', steel: '#8fa3d9' } },
    { id: 'jamun', name: 'Jamun', swatch: ['#4a148c', '#ff7043'], vars: { bg: '#4a148c', ink: '#22063f', lid: '#ff7043', lidi: '#22063f', rim: '#c9401a', t1: '#ffcf33', t2: '#ff9ed2', t3: '#5fe0c0', t4: '#ffffff', steel: '#b99be0' } },
    { id: 'pudina', name: 'Pudina', swatch: ['#12b886', '#ffe14d'], vars: { bg: '#12b886', ink: '#05302f', lid: '#ffe14d', lidi: '#05302f', rim: '#d9a900', t1: '#ff8a75', t2: '#ffffff', t3: '#8fd4ff', t4: '#ffc04d', steel: '#07705a' } },
  ],
  read: ['lidi lid', 'ink t1', 'ink t2', 'ink t3', 'ink t4'],
  fonts: ['Anek Latin'],
  css: `
body{background:var(--bg);color:var(--ink);font:500 1.16rem/1.5 'Anek Latin',sans-serif;padding:clamp(18px,4vh,44px) clamp(22px,6vw,60px) 10vh}
.dabba{max-width:880px;margin:auto;position:relative}
.latch{position:absolute;top:210px;bottom:70px;width:14px;background:var(--steel);border-radius:9px;z-index:0}.latch.l{left:-13px}.latch.r{right:-13px}
.top{position:relative;z-index:2;transform-origin:4% 100%}
.handle{width:min(46%,300px);height:74px;margin:0 auto -4px;border:15px solid var(--steel);border-bottom:0;border-radius:70px 70px 0 0}
.lid{background:var(--lid);color:var(--lidi);border-radius:90px 90px 0 0/110px 110px 0 0;border-bottom:16px solid var(--rim);padding:46px clamp(26px,7vw,76px) 30px;text-align:center}
h1{font-size:clamp(2.7rem,10.5vw,6.8rem);line-height:.88;font-weight:800;letter-spacing:-.045em}
.role{font-size:clamp(1.15rem,2.5vw,1.55rem);line-height:1.25;margin:16px auto 0;max-width:27em;text-wrap:balance}
.photo{width:104px;height:104px;border-radius:50%;object-fit:cover;margin:0 auto 18px}
.box{position:relative;z-index:1;background:var(--c);border-radius:0 0 34px 34px;margin-top:7px;border-bottom:9px solid color-mix(in srgb,var(--c) 78%,var(--ink))}
.box:nth-of-type(4n+1){--c:var(--t1)}.box:nth-of-type(4n+2){--c:var(--t2)}.box:nth-of-type(4n+3){--c:var(--t3)}.box:nth-of-type(4n){--c:var(--t4)}
summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:17px clamp(22px,5vw,46px) 14px}summary::-webkit-details-marker{display:none}
summary:focus-visible{outline-offset:-7px;border-radius:0 0 28px 28px}
h2{font-size:clamp(1.8rem,5vw,3rem);line-height:1;font-weight:800;letter-spacing:-.035em}
.knob{flex:none;width:44px;height:44px;border-radius:50%;background:var(--ink);position:relative;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}.knob::before,.knob::after{content:'';position:absolute;left:12px;right:12px;top:20px;height:4px;border-radius:2px;background:var(--c)}.knob::after{transform:rotate(90deg)}[open]>summary .knob{transform:rotate(45deg)}
.in{padding:8px clamp(22px,5vw,46px) 34px}
@supports selector(::details-content){.box{interpolate-size:allow-keywords}.box::details-content{height:0;overflow:clip;transition:height .5s cubic-bezier(.2,.9,.25,1),content-visibility .5s allow-discrete}.box[open]::details-content{height:auto}}
.in>.text{font-size:clamp(1.2rem,2.3vw,1.5rem);line-height:1.38;max-width:34em}.text p+p,.text ul{margin-top:10px}.text li{padding-left:22px;position:relative}.text li::before{content:'';position:absolute;left:0;top:.45em;width:10px;height:10px;border-radius:50%;background:var(--ink)}
.one{max-width:38em}.one+.one{margin-top:30px}.one h3{font-size:1.55rem;line-height:1.12;font-weight:800;letter-spacing:-.02em;margin-bottom:6px}.with{margin-top:8px;font-weight:700}.one a{font-weight:700;text-underline-offset:4px}.shot{border-radius:20px;margin-bottom:14px}
.many{display:flex;flex-wrap:wrap;gap:10px}.many li{background:var(--ink);color:#fff;font-size:1.2rem;font-weight:600;padding:9px 20px 7px;border-radius:40px 40px 14px 14px}
.base .in{padding-top:26px}.base h2{margin-bottom:14px}.contact{display:grid;gap:8px;justify-items:start;font-size:clamp(1.2rem,3vw,1.6rem);font-weight:700}.contact a{text-underline-offset:5px;overflow-wrap:anywhere}.credit{margin-top:24px;font-size:1rem}
.all{display:block;margin:0 0 0 auto;background:var(--ink);color:#fff;border:0;border-radius:40px;padding:11px 22px 9px;font-weight:700;position:relative;z-index:3}
@media(max-width:600px){.handle{height:52px;border-width:11px}.lid{border-radius:60px 60px 0 0/80px 80px 0 0;padding:34px 22px 24px}.latch{width:9px}.latch.l{left:-9px}.latch.r{right:-9px}.box{border-radius:0 0 26px 26px}}`,
  body(d, h) {
    const jobs = (l) => l.map((w) => `<article class="one"><h3>${h.e(w.title || w.place)}</h3><p>${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p><div class="text">${h.text(w.about)}</div></article>`).join('');
    const parts = {
      about: d.about && `<div class="text">${h.text(d.about)}</div>`,
      carry: d.carry.map((c) => `<article class="one"><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
      projects: d.projects.map((p) => `<article class="one">${h.shot(p)}<h3>${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="with">${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'Open it')}</article>`).join(''),
      work: jobs(d.work),
      skills: d.skills.length ? `<ul class="many">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>` : '',
      education: jobs(d.education),
      certificates: d.certificates.map((c) => `<article class="one"><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p>${h.e(c.by)}</p></article>`).join(''),
    };
    const boxes = h.arrange(d, parts, (k, t, html, i) => `<details class="box"${i ? '' : ' open'}><summary><h2>${t}</h2><span class="knob" aria-hidden="true"></span></summary><div class="in">${html}</div></details>`);
    return `<main class="dabba"><span class="latch l"></span><span class="latch r"></span>
<header class="top"><div class="handle"></div><div class="lid">${h.photo(d)}<h1>${h.e(h.name(d))}</h1><p class="role">${h.e(d.role)}</p></div></header>
<div>${boxes}<details class="box base" open><summary><h2>${h.closing(d, h.contacts(d).length ? 'Say hello' : 'Thank you')}</h2><span class="knob" aria-hidden="true"></span></summary><div class="in"><div class="contact">${h.contactLinks(d)}${d.location ? `<span>${h.e(d.location)}</span>` : ''}</div>${h.credit(d)}</div></details></div></main>`;
  },
  js: `var boxes=[].slice.call(document.querySelectorAll('.box')),top=document.querySelector('.top');
var all=document.createElement('button');all.type='button';all.className='all';document.querySelector('.dabba').prepend(all);
function name(){all.textContent=boxes.every(function(b){return b.open})?'Close the boxes':'Open every box'}
all.onclick=function(){var open=!boxes.every(function(b){return b.open});boxes.forEach(function(b,i){setTimeout(function(){b.open=open},still?0:i*90)})};
function hop(){if(!still)top.animate([{transform:'none'},{transform:'translateY(-20px) rotate(-3deg)',offset:.4},{transform:'none'}],{duration:520,easing:'cubic-bezier(.3,.7,.3,1)'})}
boxes.forEach(function(b){b.querySelector('summary').addEventListener('click',function(){if(!b.open)hop()});b.addEventListener('toggle',name)});name();hop();`,
});
