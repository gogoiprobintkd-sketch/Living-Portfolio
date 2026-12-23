// The shape of a person's details, and the parts every look shares.
// Runs in the browser and in Node.
(function (g) {
  const A = (g.Living = g.Living || {});
  A.looks = A.looks || [];

  A.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Only web, mail and phone links are allowed. Anything else becomes empty.
  A.url = (u) => {
    u = String(u ?? '').trim();
    if (!u) return '';
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) { if (!/^(https?|mailto|tel):/i.test(u)) return ''; }
    else u = 'https://' + u.replace(/^\/+/, '');
    try { return new URL(u).href; } catch { return ''; }
  };

  const str = (v, max = 4000) => (typeof v === 'string' || typeof v === 'number' ? String(v).trim().slice(0, max) : '');
  const list = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);
  const obj = (v) => (v && typeof v === 'object' ? v : {});
  // Pictures are files that build.mjs has copied next to the page.
  const image = (v) => (typeof v === 'string' && /^images\/[\w-]+\.(png|jpe?g|webp|gif|avif)$/i.test(v) ? v : '');

  const key = (v) => str(v, 40).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  A.kinds = ['student', 'creator', 'jobseeker', 'switcher', 'business'];

  // Accepts any JSON and returns details that are safe to draw.
  A.clean = (raw) => {
    const r = obj(raw);
    const seen = new Set();
    const d = {
      kind: A.kinds.includes(r.kind) ? r.kind : 'jobseeker',
      name: str(r.name, 120), role: str(r.role, 200), about: str(r.about), location: str(r.location, 120),
      email: str(r.email, 200), phone: str(r.phone, 40), showPhone: r.showPhone === true, whatsapp: r.whatsapp === true, address: str(r.address, 300), hours: str(r.hours, 400), map: A.url(r.map), photo: image(r.photo), closing: str(r.closing, 120), lang: /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(r.lang) ? r.lang : 'en',
      links: list(r.links, 12).map(obj).map((l) => ({ label: str(l.label, 40), url: str(l.url, 500) })),
      skills: list(r.skills, 60).map((s) => str(s, 60)).filter((s) => s && !seen.has(s.toLowerCase()) && seen.add(s.toLowerCase())),
      projects: list(r.projects, 40).map(obj).map((p) => ({ title: str(p.title, 160), about: str(p.about), link: str(p.link, 500), tags: str(Array.isArray(p.tags) ? p.tags.join(', ') : p.tags, 300), images: [...new Set([p.image, ...list(p.images, 24)].map(image).filter(Boolean))], linkText: str(p.linkText, 60), video: str(p.video, 300) })),
      carry: list(r.carry, 8).map(obj).map((c) => ({ title: str(c.title, 120), about: str(c.about, 600) })).filter((c) => c.title),
      work: list(r.work, 40).map(obj).map((w) => ({ title: str(w.title, 160), place: str(w.place, 160), dates: str(w.dates, 80), about: str(w.about) })),
      education: list(r.education, 20).map(obj).map((w) => ({ title: str(w.title, 160), place: str(w.place, 160), dates: str(w.dates, 80), about: str(w.about) })),
      certificates: list(r.certificates, 40).map(obj).map((c) => ({ title: str(c.title, 200), by: [str(c.by, 160), str(c.dates, 80)].filter(Boolean).join(', '), link: str(c.link, 500) })),
      // Parts that only this person needs, such as services, prices or reviews.
      sections: list(r.sections, 8).map(obj).map((s) => ({ id: 's-' + (key(s.id) || key(s.title) || 'more'), title: str(s.title, 80), about: str(s.about), items: list(s.items, 40).map(obj).map((x) => ({ title: str(x.title, 160), about: str(x.about), note: str(x.note, 160), link: str(x.link, 500), linkText: str(x.linkText, 60), image: image(x.image) })) })).filter((s, i, all) => s.title && (s.about || s.items.length) && all.findIndex((o) => o.id === s.id) === i),
      titles: Object.fromEntries(Object.entries(obj(r.titles)).map(([k, v]) => [k, str(v, 80)]).filter(([, v]) => v)),
      order: list(r.order, 20).map(key).filter(Boolean),
      credit: r.credit !== false,
    };
    // A shop needs a place and a time. They become one more part, so every look can show them.
    if ((d.address || d.hours) && !d.sections.some((s) => s.id === 's-visit')) {
      const item = (title, link) => { const [first, ...rest] = title.split(/\n+/); return { title: first, about: rest.join('\n'), note: '', link, linkText: 'Map', image: '' }; };
      d.sections.push({ id: 's-visit', title: d.titles.visit || 'Where and when', about: '', items: [d.address && item(d.address, d.map), d.hours && item(d.hours, '')].filter(Boolean) });
    }
    return d;
  };

  // What the looks use to draw. Every value that leaves here is already escaped.
  const h = (A.h = {
    e: A.esc,
    // Plain text with line breaks. Lines that start with a bullet become a list.
    text(t) {
      let out = '', items = [];
      const flush = () => { if (items.length) out += '<ul>' + items.map((i) => `<li>${A.esc(i)}</li>`).join('') + '</ul>'; items = []; };
      for (const line of String(t || '').split(/\n+/).map((l) => l.trim()).filter(Boolean)) {
        const m = line.match(/^[•●▪◦‣*\-–]\s+(.*)/);
        if (m) items.push(m[1]); else { flush(); out += `<p>${A.esc(line)}</p>`; }
      }
      flush();
      return out;
    },
    a: (url, inner, cls = '') => { const u = A.url(url); return u ? `<a${cls ? ` class="${cls}"` : ''} href="${A.esc(u)}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>` : ''; },
    tags: (t) => String(t || '').split(',').map((s) => s.trim()).filter(Boolean),
    photo: (d, cls = 'photo') => (d.photo ? `<img class="${cls}" src="${d.photo}" alt="${A.esc(d.name || 'Portrait')}">` : ''),
    // One picture, a row of pictures to swipe, or a YouTube video that loads only when someone presses play.
    shot(p) {
      const id = (p.video.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})(?![\w-])/) || [])[1];
      const pic = (src, n) => `<img class="shot" src="${src}" alt="${A.esc(p.title)}${n ? `, picture ${n}` : ''}" loading="lazy">`;
      const strip = (l, from) => `<div class="strip" tabindex="0" role="group" aria-label="Pictures: ${A.esc(p.title)}">${l.map((src, i) => pic(src, i + from)).join('')}</div>`;
      const img = p.images.length ? pic(p.images[0]) : '';
      if (!id) return p.images.length > 1 ? strip(p.images, 1) : img;
      const play = `<button class="play" type="button" data-yt="${id}"${/shorts\//.test(p.video) ? ' data-tall' : ''} aria-label="Play ${A.esc(p.title)}">${img || `<img class="shot" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">`}<span aria-hidden="true"></span></button>`;
      return p.images.length > 1 ? `<div class="media">${play}${strip(p.images.slice(1), 2)}</div>` : play;
    },
    // Every picture whole and as large as the screen allows, whatever its shape. The space around it is filled from the picture.
    full: (p) => p.images.map((src, i) => `<figure class="full" style="--pic:url(${src})"><img class="shot" src="${src}" alt="${A.esc(p.title)}${p.images.length > 1 ? `, picture ${i + 1}` : ''}"${i ? ' loading="lazy"' : ''}></figure>`).join(''),
    // A WhatsApp address with a message already written, or nothing. Only after a yes to the phone number.
    wa: (d, message) => { const n = d.phone.replace(/\D/g, ''); return d.whatsapp && d.showPhone && n.length > 9 ? `https://wa.me/${n}${message ? '?text=' + encodeURIComponent(message) : ''}` : ''; },
    // Each kind of person leads with something different.
    order: {
      student: 'about projects skills education certificates work carry',
      creator: 'projects about skills work certificates education carry',
      jobseeker: 'about work projects skills certificates education carry',
      switcher: 'about carry projects work skills certificates education',
      business: 'projects about skills certificates work education carry',
    },
    title: (d, k) => A.esc(d.titles[k.replace(/^s-/, '')] || (d.sections.find((s) => s.id === k) || {}).title) || ({ about: 'About', carry: 'What I bring with me', projects: { creator: 'Selected work', business: 'What you get here' }[d.kind] || 'Projects', work: 'Experience', skills: 'Skills', education: 'Education', certificates: 'Certificates' }[k]),
    // The usual order for this kind of person, changed by their own order and with their own sections.
    keys(d) {
      const usual = h.order[d.kind].split(' '), own = d.sections.map((s) => s.id);
      const at = usual.indexOf('projects') + 1;
      const all = [...usual.slice(0, at), ...own, ...usual.slice(at)];
      const first = d.order.map((k) => (all.includes(k) ? k : 's-' + k)).filter((k) => all.includes(k));
      return [...new Set([...first, ...all])];
    },
    section: (s) => `<div class="more">${s.about ? `<div class="text lead">${h.text(s.about)}</div>` : ''}${s.items.map((x) => `<article>${x.image ? `<img class="shot" src="${x.image}" alt="${A.esc(x.title)}" loading="lazy">` : ''}${x.title ? `<h3>${A.esc(x.title)}</h3>` : ''}<div class="text">${h.text(x.about)}</div>${x.note ? `<p class="note">${A.esc(x.note)}</p>` : ''}${h.a(x.link, A.esc(x.linkText || 'Open'), 'to')}</article>`).join('')}</div>`,
    // What the last heading says: their own words, or the look's.
    closing: (d, words) => A.esc(d.closing) || words,
    arrange: (d, parts, draw) => h.keys(d).map((k) => { if (k.startsWith('s-')) parts[k] = h.section(d.sections.find((s) => s.id === k)); return k; }).filter((k) => parts[k]).map((k, i) => draw(k, h.title(d, k), parts[k], i)).join(''),
    contacts(d) {
      const c = [];
      if (d.email) c.push({ label: d.email, url: 'mailto:' + d.email });
      if (d.phone && d.showPhone) c.push({ label: d.phone, url: 'tel:' + d.phone.replace(/[^\d+]/g, '') });
      if (h.wa(d)) c.push({ label: 'WhatsApp', url: h.wa(d) });
      for (const l of d.links) if (A.url(l.url)) c.push({ label: l.label || A.url(l.url).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), url: l.url });
      return c;
    },
    contactLinks: (d, cls = '') => h.contacts(d).map((c) => h.a(c.url, A.esc(c.label), cls)).join(''),
    first: (d) => (d.name || 'Your name').split(/\s+/)[0],
    name: (d) => d.name || 'Your name',
    credit: (d) => (d.credit ? '<p class="credit">Made with <a href="https://github.com/gogoiprobintkd-sketch/Living-Portfolio" target="_blank" rel="noopener">Living Portfolio</a></p>' : ''),
  });

  const BASE = `*,*::before,*::after{box-sizing:border-box}html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}body{margin:0;overflow-wrap:break-word}h1,h2,h3,p,ul,ol,figure{margin:0;padding:0}ul,ol{list-style:none}img{max-width:100%;display:block}a{color:inherit}button{font:inherit;color:inherit;cursor:pointer}:focus-visible{outline:3px solid var(--focus,currentColor);outline-offset:3px}.text ul+p{margin-top:8px}.more{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:34px 44px;align-items:start}.more .lead{grid-column:1/-1;max-width:40em}.more h3{font-size:1.45rem;line-height:1.15;margin:0 0 8px}.more .shot{margin:0 0 14px}.more .note{margin-top:8px;font-weight:600}.more .to{display:inline-block;margin-top:10px;font-weight:700;text-underline-offset:4px}.strip{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;min-width:0;max-width:100%;margin-bottom:18px;padding-bottom:8px;scrollbar-width:thin;scrollbar-color:currentColor transparent}.strip img.shot{flex:none;width:auto;max-width:86%;height:min(54vh,420px);max-height:none;aspect-ratio:auto;object-fit:cover;border-radius:6px;margin:0;scroll-snap-align:start}.full{position:relative;height:var(--tall,92svh);overflow:hidden;display:grid;place-items:center}.full::before{content:"";position:absolute;inset:-50px;background:var(--pic) center/cover;filter:blur(32px) brightness(.55)}.full img.shot{position:relative;width:100%;height:100%;max-height:var(--tall,92svh);object-fit:contain;aspect-ratio:auto;margin:0}.media{min-width:0}.media .strip{margin-top:10px}.media .strip img.shot{height:150px}.play{position:relative;display:block;width:100%;padding:0;border:0;background:none}.play span{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px;border-radius:50%;background:#fff;transition:transform .2s}.play span::after{content:"";position:absolute;left:30px;top:23px;border:solid transparent;border-width:15px 0 15px 24px;border-left-color:#111}.play:hover span{transform:scale(1.12)}.video{width:100%;aspect-ratio:16/9;border:0;display:block}.video.tall{aspect-ratio:9/16;max-width:380px;margin:auto}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation:none!important;transition:none!important}}`;

  // A very long word in the name gets smaller until it fits. Other names are left as the look draws them.
  const FIT = "var fit=function(){document.querySelectorAll('h1,h2').forEach(function(e){e.style.fontSize=e.style.overflowWrap='';var s=parseFloat(getComputedStyle(e).fontSize),W=document.documentElement.clientWidth,R=Math.min(W-6,e.getBoundingClientRect().right+1);e.style.overflowWrap='normal';while(s>15&&(e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>R||e.parentElement.getBoundingClientRect().right>W||s>22&&document.documentElement.scrollWidth>W))e.style.fontSize=(s*=.95)+'px'})};fit();addEventListener('resize',fit);document.fonts.ready.then(fit);";

  // Fonts are files next to the page, so the site needs no other company's server.
  A.fontCss = (names) => names.flatMap((n) => (A.fonts?.[n] || []).map((f) => `@font-face{font-family:'${n}';src:url(${A.fontBase || 'fonts/'}${f.file}) format('woff2');font-weight:${f.weight || 400};${f.stretch ? `font-stretch:${f.stretch};` : ''}font-display:swap;unicode-range:${f.range}}`)).join('');

  A.colour = (look, id) => look.colours.find((c) => c.id === id) || look.colours[0];

  // Returns one complete web page. css and js are the person's own additions.
  A.render = (raw, lookId, colourId, { css = '', js = '' } = {}) => {
    const d = A.clean(raw);
    const look = A.looks.find((l) => l.id === lookId) || A.looks[0];
    const colour = A.colour(look, colourId);
    const vars = Object.entries(colour.vars).map(([k, v]) => `--${k}:${v}`).join(';');
    const title = [h.name(d), d.role].filter(Boolean).join(', ');
    const about = (d.about || d.role || title).replace(/\s+/g, ' ').slice(0, 180);
    return `<!doctype html>
<html lang="${d.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${A.esc(title)}</title>
<meta name="description" content="${A.esc(about)}">
<meta property="og:title" content="${A.esc(title)}">
<meta property="og:description" content="${A.esc(about)}">
<meta name="theme-color" content="${colour.swatch[0]}">
<style>${A.fontCss(look.fonts)}:root{${vars}}${BASE}${look.css}${css}</style>
</head>
<body class="look-${look.id}">
${look.body(d, h)}
<script>(function(){var still=matchMedia('(prefers-reduced-motion:reduce)').matches||window.__still;document.querySelectorAll('.play').forEach(function(b){b.onclick=function(){var f=document.createElement('iframe');f.className='video'+('tall' in b.dataset?' tall':'');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1';f.allow='autoplay;encrypted-media;fullscreen';f.title=b.getAttribute('aria-label');b.replaceWith(f)}});${/\S{14}/.test(d.name) ? FIT : ''}${look.js || ''}})();</script>
${js ? `<script>${js}</script>\n` : ''}</body>
</html>`;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
