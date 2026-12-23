// Safar: a career as a railway line. The train follows the reader from station to station.
Living.looks.push({
  id: 'safar', name: 'Safar', line: 'Your career as a train journey. The train moves as people scroll.', good: 'Career switchers',
  colours: [
    { id: 'express', name: 'Express', swatch: ['#ffcb05', '#0a3d91'], vars: { bg: '#eaf3ff', ink: '#0c1a3a', soft: '#475879', sign: '#ffcb05', signi: '#16120a', train: '#0a3d91', band: '#ffffff', board: '#0c1a3a' } },
    { id: 'rajdhani', name: 'Rajdhani', swatch: ['#c8102e', '#ffd76a'], vars: { bg: '#fff1f1', ink: '#3a0711', soft: '#7a4851', sign: '#ffcb05', signi: '#1d0a05', train: '#c8102e', band: '#ffffff', board: '#3a0711' } },
    { id: 'hills', name: 'Hills', swatch: ['#0f7a55', '#ffe08a'], vars: { bg: '#e8f8ef', ink: '#06301f', soft: '#436656', sign: '#ffcb05', signi: '#13170a', train: '#0f7a55', band: '#fff3c0', board: '#06301f' } },
    { id: 'night', name: 'Night mail', swatch: ['#151047', '#ffcb05'], vars: { bg: '#151047', ink: '#f4f2ff', soft: '#b7b0e6', sign: '#ffcb05', signi: '#16120a', train: '#c92a78', band: '#ffffff', board: '#07042a' } },
  ],
  fonts: ['Overpass'],
  css: `
body{background:var(--bg);color:var(--ink);font:400 1.09rem/1.6 Overpass,sans-serif}
.hero{min-height:86vh;min-height:86svh;display:grid;place-items:center;padding:50px 20px 0;position:relative}
.sign{position:relative;background:var(--sign);color:var(--signi);border:6px solid var(--signi);border-radius:16px;text-align:center;padding:clamp(30px,5vw,60px) clamp(24px,7vw,100px) clamp(24px,4vw,48px);max-width:1000px;margin-bottom:110px}
.sign::before,.sign::after{content:'';position:absolute;top:100%;width:16px;height:120px;background:var(--signi)}.sign::before{left:16%}.sign::after{right:16%}
h1{font-weight:900;font-size:clamp(2.5rem,8.4vw,6.4rem);line-height:.98;letter-spacing:-.025em}
.role{font-weight:600;font-size:clamp(1.1rem,2.2vw,1.55rem);line-height:1.35;margin-top:14px}.from{margin-top:8px}
.photo{width:120px;height:120px;border-radius:50%;object-fit:cover;border:6px solid var(--signi);margin:0 auto 18px}
.line{position:relative;max-width:1060px;margin:auto;padding:70px 24px 60px 150px}
.track{position:absolute;left:46px;top:0;bottom:0;width:44px;background:linear-gradient(90deg,transparent 6px,var(--soft) 6px 10px,transparent 10px 34px,var(--soft) 34px 38px,transparent 38px),repeating-linear-gradient(transparent 0 16px,color-mix(in srgb,var(--soft) 45%,transparent) 16px 23px)}
.train{position:sticky;top:calc(50vh - 95px);width:56px;margin-left:-6px;display:block;z-index:2}
section{padding-bottom:110px}
.halt{position:relative;display:inline-block;background:var(--sign);color:var(--signi);border:4px solid var(--signi);border-radius:9px;font-size:clamp(1.35rem,3vw,1.9rem);font-weight:900;line-height:1.1;padding:12px 24px 9px;margin-bottom:32px}
.halt::before{content:'';position:absolute;right:100%;top:50%;width:66px;height:5px;margin-top:-2px;background:var(--signi)}
.look-safar .halt::before{background:var(--soft)}
.stop{position:relative}.stop+.stop{margin-top:40px}
.stop::before{content:'';position:absolute;left:-94px;top:3px;width:24px;height:24px;border-radius:50%;background:var(--bg);border:6px solid var(--soft);transition:border-color .3s,background .3s;z-index:1}.stop.past::before{border-color:var(--train);background:var(--sign)}
h3{font-size:1.45rem;font-weight:800;line-height:1.25}.meta{color:var(--soft);font-weight:600;margin-bottom:8px}
.about{font-size:clamp(1.25rem,2.4vw,1.65rem);line-height:1.48}
.text{max-width:64ch}.text p+p,.text ul{margin-top:7px}.text li{position:relative;padding-left:22px}.text li+li{margin-top:4px}.text li::before{content:'';position:absolute;left:0;top:.6em;width:11px;height:4px;background:var(--train)}
.bags{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px}
.bag{position:relative;background:var(--train);color:#fff;border-radius:10px 26px 26px 10px;padding:22px 26px 22px 46px;transform-origin:20px 50%;transition:transform .35s}.bag::before{content:'';position:absolute;left:16px;top:50%;width:15px;height:15px;margin-top:-8px;border-radius:50%;background:var(--bg)}.bag:hover{transform:rotate(-2.5deg)}.bag h3{font-size:1.25rem;margin-bottom:4px}
.shot{border-radius:12px;width:100%;max-height:420px;object-fit:cover}.stop>.shot,.stop>.play,.stop>.video{margin-bottom:16px}
.with{margin-top:8px;color:var(--soft)}.open{display:inline-block;margin-top:14px;background:var(--train);color:#fff;font-weight:800;text-decoration:none;border-radius:8px;padding:11px 18px 8px}.open:hover{background:var(--sign);color:var(--signi)}
.board{background:var(--board);color:var(--sign);border-radius:14px;padding:20px 24px;font-weight:800;font-size:clamp(1.05rem,2.2vw,1.4rem);display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:0 34px}.board li{padding:10px 0 6px;border-bottom:2px solid rgba(255,255,255,.14);min-height:2.2em}
footer{background:var(--train);color:#fff;padding:80px 24px 40px;text-align:center}footer h2{font-size:clamp(2rem,6vw,4rem);font-weight:900;line-height:1.02;margin-bottom:26px}
.contact{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 30px;font-weight:600;font-size:1.2rem}.contact a{text-underline-offset:6px;text-decoration-thickness:3px;text-decoration-color:var(--sign)}.credit{margin-top:56px;font-size:.95rem}
@media(max-width:720px){.line{padding:50px 18px 30px 80px}.track{left:12px}.halt::before{width:22px}.stop::before{left:-58px}}`,
  body(d, h) {
    const stops = (l) => l.map((w) => `<article class="stop"><h3>${h.e(w.title || w.place)}</h3><p class="meta">${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p><div class="text">${h.text(w.about)}</div></article>`).join('');
    const parts = {
      about: d.about && `<div class="about text">${h.text(d.about)}</div>`,
      carry: d.carry.length && `<div class="bags">${d.carry.map((c) => `<article class="bag"><h3>${h.e(c.title)}</h3>${h.text(c.about)}</article>`).join('')}</div>`,
      projects: d.projects.length && d.projects.map((p) => `<article class="stop">${h.shot(p)}<h3>${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p class="with">Made with ${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'Open project', 'open')}</article>`).join(''),
      work: d.work.length && stops(d.work),
      skills: d.skills.length && `<ul class="board">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>`,
      education: d.education.length && stops(d.education),
      certificates: d.certificates.length && d.certificates.map((c) => `<article class="stop"><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p class="meta">${h.e(c.by)}</p></article>`).join(''),
    };
    const coach = (y) => `<rect x="5" y="${y}" width="46" height="56" rx="6" fill="var(--train)"/><rect x="12" y="${y + 6}" width="32" height="44" rx="4" fill="var(--band)" opacity=".28"/><rect x="24" y="${y + 6}" width="8" height="44" fill="var(--band)"/>`;
    return `<header class="hero"><div class="sign">${h.photo(d)}<h1>${h.e(h.name(d))}</h1><p class="role">${h.e(d.role)}</p>${d.location ? `<p class="from">${h.e(d.location)}</p>` : ''}</div></header>
<div class="line"><div class="track" aria-hidden="true"><svg class="train" viewBox="0 0 56 192">${coach(2)}${coach(64)}<path d="M5 126h46v36q0 26-23 28Q5 188 5 162z" fill="var(--train)"/><path d="M12 158h32q0 18-16 20-16-2-16-20z" fill="var(--sign)"/><rect x="24" y="126" width="8" height="28" fill="var(--band)"/></svg></div>
<main>${h.arrange(d, parts, (k, t, html) => `<section><h2 class="halt">${t}</h2>${html}</section>`)}</main></div>
<footer><h2>${h.closing(d, h.contacts(d).length ? 'Next stop: your team?' : 'Thank you for travelling along')}</h2><div class="contact">${h.contactLinks(d)}</div>${h.credit(d)}</footer>`;
  },
  js: `var stops=[].slice.call(document.querySelectorAll('.stop'));function pass(){stops.forEach(function(s){s.classList.toggle('past',s.getBoundingClientRect().top<innerHeight/2+80)})}addEventListener('scroll',pass,{passive:true});pass();
var board=document.querySelector('.board');if(board&&!still){var AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ',seen=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;seen.disconnect();[].forEach.call(board.children,function(li,i){var full=li.textContent,n=0,end=full.length+8+i*2;li.setAttribute('aria-label',full);var t=setInterval(function(){n++;var sure=Math.max(0,n-8-i*2+full.length-full.length);li.textContent=[].map.call(full,function(c,j){return j<sure||c===' '?c:AZ[Math.floor(Math.random()*26)]}).join('');if(n>=end){clearInterval(t);li.textContent=full;li.removeAttribute('aria-label')}},38)})},{threshold:.35});seen.observe(board)}`,
});
