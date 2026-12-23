// A look made for one person: crossing a Kerala backwater, from the far bank before sunrise to the near bank in the morning.
(function () {
  // The same "random" numbers every time, so that every build gives the same page.
  function dice(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

  // Light on water: rows of long thin shapes that grow until the next colour has taken over.
  function light(to, seed) {
    var r = dice(seed), out = '', rows = 11, y = 6;
    for (var i = 0; i < rows; i++) {
      var k = i / (rows - 1), thick = 3 + k * k * 34, x = -500 + r() * 200, d = '';
      while (x < 2700) {
        var w = (90 + r() * 260) * (0.6 + k * 1.7), c = x + w / 2, t = thick * (0.7 + r() * 0.5);
        d += 'M' + x.toFixed() + ' ' + y.toFixed(1) + 'Q' + c.toFixed() + ' ' + (y - t).toFixed(1) + ' ' + (x + w).toFixed() + ' ' + y.toFixed(1) + 'Q' + c.toFixed() + ' ' + (y + t).toFixed(1) + ' ' + x.toFixed() + ' ' + y.toFixed(1) + 'Z';
        x += w + (1 - k) * (70 + r() * 240) - k * w * 0.32;
      }
      out += '<path class="row" style="--s:' + (i % 2 ? 1 : -1) + '" d="' + d + '"/>';
      y += 12 + k * 14;
    }
    return '<div class="light" style="--to:var(--' + to + ')" aria-hidden="true"><svg viewBox="0 0 2200 230" preserveAspectRatio="xMidYMax slice">' + out + '<rect x="-900" y="194" width="4200" height="60"/></svg></div>';
  }

  var pad = '<svg viewBox="-50 -50 100 100"><path class="leaf" d="M0 0L43 -13A45 45 0 1 0 43 13Z"/><path class="vein" d="M0 0L-38 0M0 0L-27 -27M0 0L-27 27M0 0L2 -38M0 0L2 38M0 0L27 -27M0 0L27 27"/><g class="bloom">'
    + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path class="p1" transform="rotate(' + a + ')" d="M0 0C-14 -14 -11 -32 0 -42C11 -32 14 -14 0 0Z"/>'; }).join('')
    + [22, 82, 142, 202, 262, 322].map(function (a) { return '<path class="p2" transform="rotate(' + a + ')" d="M0 0C-9 -10 -8 -21 0 -28C8 -21 9 -10 0 0Z"/>'; }).join('')
    + '<circle class="p3" r="8"/></g></svg>';

  // One leaf for each bed that the job text names. Nothing is drawn when there is no number.
  function beds(about, i) {
    var m = about.match(/(\d{1,2})[- ]bed/), n = m ? +m[1] : 0;
    if (n < 4) return '';
    var two = /\b1:2\b/.test(about), step = two ? 2 : 1, r = dice(77 + i * 31), out = '';
    for (var a = 0; a < n; a += step) {
      var g = '';
      for (var b = a; b < Math.min(n, a + step); b++) g += '<i style="--r:' + (r() * 360).toFixed() + 'deg;--z:' + (0.86 + r() * 0.2).toFixed(2) + ';--y:' + ((r() - 0.5) * 16).toFixed() + '%">' + pad + '</i>';
      out += '<span class="bay">' + g + '</span>';
    }
    return '<button type="button" class="pond' + (two ? ' two' : '') + '" aria-label="' + n + ' leaves for ' + n + ' beds. Press to go to the next"><span class="pads">' + out + '</span><span class="cap"><b>' + n + ' beds</b> ' + (two ? 'Two leaves flower at a time: two patients, one nurse.' : 'The flower goes from bed to bed, like the medication round.') + '</span></button>';
  }

  function boat(cls, style) {
    return '<span class="' + cls + '" style="' + style + '"><svg viewBox="-80 -22 160 44"><path class="wake" d="M-74 0Q-100 -9 -128 -21M-74 0Q-100 9 -128 21"/><path class="hull" d="M78 0C46 -17 -44 -17 -76 0C-44 17 46 17 78 0Z"/><path class="deck" d="M56 0C32 -10 -32 -10 -56 0C-32 10 32 10 56 0Z"/><path class="ribs" d="M-28 -8V8M-8 -9V9M12 -9V9M32 -7V7"/></svg></span>';
  }

  // One boat for each nurse. The yellow one goes first.
  function fleet(p) {
    var m = (p.title + ' ' + p.about).match(/(\d{1,2}) new nurses/), n = m ? +m[1] : 0;
    if (n < 2) return '';
    var r = dice(4242), out = '', cols = Math.ceil(n / 2);
    for (var i = 0; i < n; i++) {
      var c = Math.floor(i / 2), side = i % 2 ? 1 : -1;
      var x = 74 - c * (66 / cols), y = 50 + side * (13 + c * 4.1);
      var fx = 7 + (i % 5) * 21 + (r() - 0.5) * 8, fy = 14 + Math.floor(i / 5) * 35 + (r() - 0.5) * 12;
      out += boat('boat', '--x:' + x.toFixed(1) + ';--y:' + y.toFixed(1) + ';--a:0deg;--fx:' + fx.toFixed(1) + ';--fy:' + fy.toFixed(1) + ';--fa:' + ((r() - 0.5) * 150).toFixed() + 'deg;--i:' + i);
    }
    return '<div class="fleet" data-n="' + n + '"><div class="lake" aria-hidden="true">' + out + boat('boat lead', '--x:88;--y:50;--a:0deg;--fx:91;--fy:84;--fa:-24deg;--i:0') + '</div><button type="button" class="go">Let them row on their own</button></div>';
  }

  function crown(x, y, s, seed) {
    var r = dice(seed), out = '', n = 11;
    for (var i = 0; i < n; i++) {
      var a = i * 360 / n + r() * 16, L = 150 + r() * 50, d = 'M0 0Q' + (L * 0.5) + ' -10 ' + L + ' 0';
      for (var k = 1; k < 13; k++) { var q = L * (0.1 + k * 0.07), len = 40 * Math.sin(Math.PI * (0.18 + k / 16)); d += 'M' + q.toFixed() + ' -4L' + (q + len * 0.6).toFixed() + ' ' + (-len).toFixed() + 'M' + q.toFixed() + ' -4L' + (q + len * 0.6).toFixed() + ' ' + (len * 0.9).toFixed(); }
      out += '<path d="' + d + '" transform="rotate(' + a.toFixed() + ')"/>';
    }
    return '<svg class="crown" style="left:' + x + ';top:' + y + ';--s:' + s + '" viewBox="-210 -210 420 420">' + out + '</svg>';
  }

  Living.looks.push({
    id: 'kaayal', name: 'Kaayal', line: 'You cross a backwater from before sunrise to morning. Touch the water and it becomes calm again.', good: 'Made for Meera',
    colours: [
      { id: 'pulari', name: 'Pulari, first light', swatch: ['#052c38', '#ff8d6e'], vars: { night: '#052c38', sky: '#0f5a66', low: '#3f9a96', tree: '#04202a', pale: '#f3fff9', mist: '#a9dcd4', dawn: '#ff8d6e', ink: '#052c38', day: '#d2f5ea', line: '#86cdbd', sun: '#ffcb52', leaf: '#1f8f73', vein: '#0d6150', petal: '#ff8d6e', petal2: '#ffd0bf', shore: '#075243', frond: '#0f7a62' } },
      { id: 'neelam', name: 'Neelam, blue morning', swatch: ['#13204f', '#ff9fb2'], vars: { night: '#13204f', sky: '#2b448f', low: '#7391d6', tree: '#0c1539', pale: '#f6f8ff', mist: '#b9c9f5', dawn: '#ff9fb2', ink: '#13204f', day: '#dde8ff', line: '#a3bbee', sun: '#ffd45e', leaf: '#2c8a83', vein: '#17605d', petal: '#ff9fb2', petal2: '#ffdbe2', shore: '#1b3a73', frond: '#2d57a0' } },
    ],
    read: ['pale night', 'mist night', 'ink dawn', 'ink day', 'pale shore', 'ink sun'],
    fonts: ['Rozha One', 'Hanken Grotesk'],
    css: `
body{background:var(--night);color:var(--pale);font:450 1.125rem/1.6 'Hanken Grotesk',sans-serif;overflow-x:clip}
h1,h2,.big{font-family:'Rozha One',serif;font-weight:400}
.in{max-width:1240px;margin:auto;padding:0 clamp(22px,5vw,64px)}
.hero{--hz:52svh;position:relative;height:100svh;min-height:620px;background:linear-gradient(var(--sky) 0 52%,var(--night) 52%);overflow:hidden}
.hero canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:pointer}
.hero nav{position:absolute;z-index:2;left:0;right:0;top:0;display:flex;gap:clamp(18px,3vw,36px);padding:22px clamp(22px,5vw,64px);font-weight:600}
.hero nav a{text-decoration:none;padding:6px 0;border-bottom:2px solid transparent}.hero nav a:hover{border-color:var(--sun)}.hero nav a:last-child{margin-left:auto}
.stand{position:absolute;left:clamp(22px,5vw,64px);right:clamp(22px,5vw,64px);top:0;height:var(--hz);min-height:322px;display:flex;align-items:flex-end;pointer-events:none}
h1{font-size:min(12.4vw,31svh,calc(118vw / var(--all)));line-height:.86;margin-bottom:-.13em}h1 span{display:inline-block}
.under{position:absolute;left:0;right:0;bottom:0;padding:0 clamp(22px,5vw,64px) 30px;pointer-events:none}
.role{font-size:clamp(1.35rem,2.5vw,2.1rem);line-height:1.22;font-weight:500;max-width:22em;text-wrap:balance}
.facts{display:flex;flex-wrap:wrap;gap:12px clamp(26px,4vw,60px);margin-top:26px;padding-top:18px;border-top:2px solid var(--low)}
.facts li{line-height:1.3}.facts b{display:block;font-size:1.18rem;font-weight:700}.facts span{color:var(--mist)}
.hint{margin-left:auto;align-self:end;color:var(--mist)}
.zone{padding:clamp(70px,10vw,130px) 0}.night{background:var(--night);color:var(--pale)}.dawn{background:var(--dawn);color:var(--ink)}.zone.dawn{padding:50px 0 50px}.day{background:var(--day);color:var(--ink)}
.night.first{padding-top:clamp(60px,8vw,110px)}
section{scroll-margin-top:30px}section+section{margin-top:clamp(80px,10vw,130px)}
h2{font-size:clamp(2.3rem,5.2vw,4.3rem);line-height:1;margin-bottom:.6em;letter-spacing:-.01em}
.say{display:grid;grid-template-columns:4fr 8fr;gap:20px 50px}.say .text{font-size:clamp(1.4rem,2.6vw,2.05rem);line-height:1.38;font-weight:450}.say .text p+p{margin-top:.6em}
.text li{padding-left:24px;position:relative}.text li+li{margin-top:8px}.text li::before{content:'';position:absolute;left:0;top:.72em;width:13px;height:3px;border-radius:3px;background:currentColor}
.job{display:grid;grid-template-columns:5fr 7fr;gap:30px clamp(36px,6vw,90px);align-items:center}.job+.job{margin-top:clamp(64px,8vw,110px)}
.job h3{font-size:clamp(1.55rem,2.6vw,2.1rem);line-height:1.15;font-weight:700;letter-spacing:-.015em}.job .meta{color:var(--mist);margin:8px 0 18px}
.job.plain{display:block}
.pond{display:block;width:100%;border:0;background:none;padding:0;text-align:left;border-radius:20px;-webkit-tap-highlight-color:transparent}
.pads{display:flex;flex-wrap:wrap;gap:6px 10px}.two .pads{gap:14px 26px}.bay{display:flex}
.pads i{width:clamp(38px,4.2vw,56px);display:block;transform:translateY(var(--y))}.two .pads i{width:clamp(48px,5.4vw,74px)}.two .bay i+i{margin-left:-4px}
.pads svg{display:block;width:100%;overflow:visible;transform:rotate(var(--r)) scale(var(--z))}
.leaf{fill:var(--leaf)}.vein{stroke:var(--vein);stroke-width:2.5;fill:none}.bloom{transform:scale(0) rotate(-70deg);transition:transform .9s cubic-bezier(.2,.9,.3,1)}.on .bloom{transform:none}.p1{fill:var(--petal)}.p2{fill:var(--petal2)}.p3{fill:var(--sun)}
.cap{display:block;margin-top:22px;color:var(--mist)}.cap b{color:var(--pale)}
.home{position:absolute;width:clamp(110px,15vw,210px);left:62%;top:34%;transform:translateX(calc(var(--drift,0)*-1.5px)) rotate(4deg)}.home .deck{fill:var(--sun)}.home .wake{stroke:var(--line)}.light{position:relative;background:inherit;overflow:hidden;height:clamp(130px,16vw,230px);margin-bottom:-1px}.light svg{display:block;width:100%;height:100%;fill:var(--to)}.row{transform:translateX(calc(var(--s)*var(--drift,0)*1px))}
.teach{display:grid;grid-template-columns:auto 1fr;gap:10px clamp(24px,4vw,60px);align-items:center}.big{font-size:clamp(8rem,23vw,20rem);line-height:.74;padding:.04em 0 .1em}
.teach h3{font-size:clamp(1.6rem,3vw,2.5rem);line-height:1.12;font-weight:700;letter-spacing:-.02em;text-wrap:balance}.teach .text{font-size:1.3rem;line-height:1.45;margin-top:14px;max-width:26em}.teach a{font-weight:700}
.teach.solo{display:block}.teach+.teach,.fleet+.teach{margin-top:50px}
.fleet{margin-top:34px}.lake{position:relative;height:clamp(270px,36vw,480px)}
.boat{position:absolute;width:clamp(66px,11.5vw,166px);left:calc(var(--x)*1%);top:calc(var(--y)*1%);transform:translate(-50%,-50%) rotate(var(--a));transition:left 2.6s cubic-bezier(.45,.05,.25,1),top 2.6s cubic-bezier(.45,.05,.25,1),transform 2.2s cubic-bezier(.45,.05,.25,1);transition-delay:calc(var(--i)*45ms)}
.wait .boat{left:calc(var(--x)*1% - 34%)}.free .boat{left:calc(var(--fx)*1%);top:calc(var(--fy)*1%);transform:translate(-50%,-50%) rotate(var(--fa))}
.boat svg{display:block;width:100%;overflow:visible}.hull{fill:var(--ink)}.deck{fill:var(--sky)}.ribs{stroke:var(--ink);stroke-width:4;fill:none}.wake{stroke:var(--petal2);stroke-width:4;fill:none;stroke-linecap:round}
.lead .hull{fill:var(--ink)}.lead .deck{fill:var(--sun)}
.go,.print{border:0;border-radius:40px;padding:14px 26px;font-weight:700;background:var(--ink);color:var(--pale)}.go:hover,.print:hover{text-decoration:underline;text-underline-offset:4px}
.papers{display:grid;grid-template-columns:4fr 8fr;gap:0 50px}.day section+section{margin-top:clamp(56px,6vw,84px)}.day h2{font-size:clamp(1.9rem,3.2vw,2.7rem);margin-bottom:.5em}
.rows>*,.day .more article{display:flex;justify-content:space-between;align-items:baseline;gap:8px 30px;flex-wrap:wrap;padding:18px 0;border-top:2px solid var(--line)}
.rows h3,.day .more h3{font-size:1.35rem;line-height:1.25;font-weight:700;margin:0}.day .more{display:block}.day .more .text{order:3;width:100%}.day .more .text:empty{display:none}.day .more .note{margin:0;font-weight:700;background:var(--sun);border-radius:30px;padding:4px 16px}
.rows p{margin:0}#certificates .rows>*{flex-wrap:nowrap}#certificates .rows p{flex:none}.rows .text{width:100%}
.can{font-size:clamp(1.35rem,2.3vw,1.8rem);line-height:1.3;font-weight:600}.can li{padding:12px 0;border-top:2px solid var(--line)}
#s-languages article{display:inline-block;border:0;padding:0;margin-right:34px}#s-languages .more{border-top:2px solid var(--line);padding-top:16px}
.end{position:relative;background:var(--shore);color:var(--pale);padding:clamp(90px,12vw,160px) 0 54px;overflow:hidden}
.end .in{position:relative;z-index:1}.end h2{font-size:clamp(2.9rem,8.6vw,7.4rem);margin-bottom:.35em;max-width:8em}
.reach{display:grid;justify-items:start;gap:10px;font-size:clamp(1.2rem,2.8vw,2rem);font-weight:600}.reach a{overflow-wrap:anywhere;text-decoration-color:var(--sun);text-decoration-thickness:3px;text-underline-offset:7px}
.end .print{margin-top:34px;background:var(--sun);color:var(--ink)}.credit{margin-top:56px;font-size:1rem}
.crown{position:absolute;width:calc(var(--s)*1px);height:calc(var(--s)*1px);transform:translate(-50%,-50%);fill:none;stroke:var(--frond);stroke-width:8;stroke-linecap:round}
@media(max-width:820px){.hero{--hz:44svh;min-height:760px}.stand{min-height:300px}h1{font-size:min(23vw,calc(150vw / var(--long)))}h1 span{display:block;width:max-content}.under{padding-bottom:20px}.facts{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;margin-top:18px;padding-top:14px}.facts b{font-size:1.05rem}.hint{grid-column:1/-1;margin:0}
.say,.job,.papers{display:block}.job .pond{margin-top:34px}.pads{display:grid;grid-template-columns:repeat(6,1fr)}.pads i{width:auto}.two .pads{display:flex;gap:12px 18px}.teach{grid-template-columns:1fr}.lake{height:330px}.crown.b{display:none}.crown{width:calc(var(--s)*.52px);height:calc(var(--s)*.52px)}}
@media print{@page{margin:14mm}body,.zone,.end{background:#fff!important;color:#111!important;font-size:10.5pt;line-height:1.4}.hero{height:auto;min-height:0;background:none;color:#111}.hero canvas,.hero nav,.hint,.light,.pond,.fleet,.big,.crown,.print,.credit,.facts{display:none!important}.stand,.under{position:static;height:auto;min-height:0;padding:0}h1{font-size:28pt;margin:0}h1 span{display:inline}.in{padding:0}.role{font-size:12pt}.zone,.end{padding:10px 0 0}section+section,.job+.job,.day section+section{margin-top:12px}h2,.day h2,.end h2{font-size:14pt;margin:0 0 4px}.say,.papers,.job,.teach{display:block}.say .text,.teach .text,.can,.reach{font-size:10.5pt}.job h3,.teach h3,.rows h3,.day .more h3{font-size:11.5pt}.job .meta,.facts span{color:#444;margin:0 0 4px}.rows>*,.day .more article,.can li{padding:3px 0;border:0}.job,.rows>*{break-inside:avoid}.day .more .note{background:none;padding:0}body{display:flex;flex-direction:column}.hero{order:-2}.end{order:-1;padding:4px 0 0!important}.end h2{display:none}.reach{display:flex;gap:4px 18px}.reach a{text-decoration-color:#111;text-decoration-thickness:1px;text-underline-offset:2px}.zone.first,.zone.dawn,.zone.day{padding:12px 0 0}.role{max-width:none}.can{display:flex;flex-wrap:wrap;gap:0 18px}.text li{padding-left:14px}.text li+li{margin-top:1px}.text li::before{content:"-";top:0;background:none;height:auto}.teach .text{margin-top:3px;max-width:none}#s-languages .more{border:0;padding:0}h2{break-after:avoid}}`,
    body(d, h) {
      const words = h.name(d).split(/\s+/), jobs = (l) => l.map((w) => `<article><h3>${h.e(w.title || w.place)}</h3><p>${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p>${w.about ? `<div class="text">${h.text(w.about)}</div>` : ''}</article>`).join('');
      const parts = {
        about: d.about && `<div class="text">${h.text(d.about)}</div>`,
        work: d.work.map((w, i) => { const b = beds(w.about, i); return `<article class="job${b ? '' : ' plain'}"><div><h3>${h.e(w.title || w.place)}</h3><p class="meta">${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join('<br>')}</p><div class="text">${h.text(w.about)}</div></div>${b}</article>`; }).join(''),
        projects: d.projects.map((p) => { const f = fleet(p), n = f && f.match(/data-n="(\d+)"/)[1]; return `<article class="teach${f ? '' : ' solo'}">${f ? `<p class="big" aria-hidden="true">${n}</p>` : ''}<div>${h.shot(p)}<h3>${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<p>${h.tags(p.tags).map(h.e).join(', ')}</p>` : ''}${h.a(p.link, h.e(p.linkText) || 'Open it')}</div></article>${f}`; }).join(''),
        carry: d.carry.length ? `<div class="rows">${d.carry.map((c) => `<article><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join('')}</div>` : '',
        skills: d.skills.length ? `<ul class="can">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>` : '',
        education: d.education.length ? `<div class="rows">${jobs(d.education)}</div>` : '',
        certificates: d.certificates.length ? `<div class="rows">${d.certificates.map((c) => `<article><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p>${h.e(c.by)}</p></article>`).join('')}</div>` : '',
      };
      const zone = (k) => (k === 'about' || k === 'work' ? 'night' : k === 'projects' ? 'dawn' : 'day');
      let now = '', out = '', links = '', seed = 11;
      h.arrange(d, parts, (k, t, html) => {
        const z = zone(k);
        if (z !== now) {
          if (now) out += `</div></div>`;
          out += (now || z !== 'night' ? `<div class="${now || 'night'}">${light(z, seed += 7)}</div>` : '') + `<div class="zone ${z}${now ? '' : ' first'}"><div class="in">`;
          now = z;
        }
        if (['work', 's-registration'].includes(k)) links += `<a href="#${k}">${k === 'work' ? 'Experience' : t}</a>`;
        out += `<section id="${k}" class="${k === 'about' ? 'say' : z === 'day' ? 'papers' : ''}"><h2>${t}</h2>${html}</section>`;
        return '';
      });
      if (now) out += '</div></div>';
      const facts = [...d.sections.filter((s) => s.id === 's-registration').flatMap((s) => s.items.map((x) => [x.title.split(',')[0] + ' registration', x.note])), ...d.certificates.slice(0, 3).map((c) => [c.title.split(',')[0], c.by])];
      return `<header class="hero"><canvas aria-hidden="true"></canvas><nav aria-label="Sections">${links}<a href="#contact">Contact</a></nav>
<div class="stand"><h1 style="--all:${Math.max(7, h.name(d).length)};--long:${Math.max(5, ...words.map((w) => w.length))}">${words.map((w) => `<span>${h.e(w)}</span>`).join(' ')}</h1></div>
<div class="under"><p class="role">${h.e(d.role)}</p><ul class="facts">${facts.map(([a, b]) => `<li><b>${h.e(a)}</b><span>${h.e(b)}</span></li>`).join('')}<li class="hint">Touch the water. It becomes calm again.</li></ul></div></header>
<main>${out}</main>
<div class="${now || 'night'}">${light('shore', 97).replace('</svg></div>', '</svg>' + boat('home', '') + '</div>')}</div>
<footer class="end" id="contact">${crown('90%', '30%', 560, 5)}${crown('100%', '90%', 470, 9)}${crown('66%', '104%', 330, 13).replace('crown', 'crown b')}<div class="in">${h.photo(d)}<h2>${h.closing(d, 'Say hello')}</h2><div class="reach">${h.contactLinks(d)}${d.location ? `<span>${h.e(d.location)}</span>` : ''}</div><button type="button" class="print" onclick="print()">Print this page as a CV</button>${h.credit(d)}</div></footer>`;
    },
    js: `
var $=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function seen(el,fn,part){if(still||!window.IntersectionObserver)return fn();var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();fn()}},{threshold:part||.35});o.observe(el)}
// Leaves: one bay flowers at a time. A press goes to that bay, or to the next one.
$('.pond').forEach(function(p){var bays=$('.bay',p),at=0,timer;
function go(i){bays[at].classList.remove('on');at=(i+bays.length)%bays.length;bays[at].classList.add('on')}
p.onclick=function(e){clearInterval(timer);var b=e.target.closest('.bay');go(b?bays.indexOf(b):at+1)};
seen(p,function(){go(0);if(!still){timer=setInterval(function(){if(!document.hidden)go(at+1)},2200)}})});
// Boats: together behind the first one, or each on its own way.
$('.fleet').forEach(function(f){var b=f.querySelector('.go');if(!still)f.classList.add('wait');seen(f,function(){f.classList.remove('wait')},.3);
b.onclick=function(){f.classList.remove('wait');b.textContent=f.classList.toggle('free')?'Bring them back together':'Let them row on their own'}});
var lights=$('.light');
function drift(){if(!still)lights.forEach(function(l){var r=l.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)l.style.setProperty('--drift',((r.top-innerHeight/2)*.16).toFixed(1))})}
addEventListener('scroll',drift,{passive:true});drift();

// The far bank before sunrise, and its reflection.
var hero=document.querySelector('.hero'),cv=hero.querySelector('canvas'),stand=document.querySelector('.stand'),css=getComputedStyle(document.documentElement);
var col=function(k){return css.getPropertyValue('--'+k).trim()},rgb=function(k){var c=col(k);return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16)/255})};
function frond(g,x,y,a,L,drop){g.beginPath();var px=x,py=y,ex,ey,i,n=26;drop=.16+drop*Math.abs(Math.cos(a));for(i=1;i<=n;i++){var k=i/n;ex=x+Math.cos(a)*L*k;ey=y+Math.sin(a)*L*k+drop*k*k*L;g.lineWidth=Math.max(.7,L*.028*(1-k*.7));g.beginPath();g.moveTo(px,py);g.lineTo(ex,ey);g.stroke();
var s=L*.25*Math.sin(Math.PI*(.1+k*.84)),t=Math.atan2(ey-py,ex-px);g.lineWidth=Math.max(.7,L*.017);g.beginPath();g.moveTo(ex,ey);g.lineTo(ex+Math.cos(t+.75)*s,ey+Math.sin(t+.75)*s+s*.3);g.moveTo(ex,ey);g.lineTo(ex+Math.cos(t-.75)*s*.8,ey+Math.sin(t-.75)*s*.8+s*.35);g.stroke();px=ex;py=ey}}
function palm(g,x,base,H,lean){var tx=x+lean*H,ty=base-H;g.lineCap='round';g.lineWidth=H*.03;g.beginPath();g.moveTo(x,base);g.quadraticCurveTo(x+lean*H*.25,base-H*.55,tx,ty);g.stroke();
[-3.05,-2.6,-2.1,-1.5,-.95,-.45,.02,.5,2.66].forEach(function(a,i){frond(g,tx,ty,a,H*(.36+.05*(i%3)),.42)})}
function bank(w,hz,dpr){var c=document.createElement('canvas');c.width=w*dpr;c.height=hz*dpr;var g=c.getContext('2d');g.scale(dpr,dpr);var small=w<821,u=small?.62:1;
// distant trees
g.fillStyle=col('low');g.globalAlpha=.55;g.beginPath();g.moveTo(0,hz);for(var x=0;x<=w;x+=5)g.lineTo(x,hz-(26+15*Math.sin(x*.011+1)+8*Math.sin(x*.043)+5*Math.sin(x*.13))*u);g.lineTo(w,hz);g.fill();g.globalAlpha=1;
g.fillStyle=g.strokeStyle=col('tree');g.beginPath();g.moveTo(0,hz);for(x=0;x<=w;x+=4){var edge=Math.pow(Math.abs(x/w-.42)/.58,3);g.lineTo(x,hz-(5+edge*42+3*Math.sin(x*.05)+(2+edge*7)*Math.sin(x*.17))*u)}g.lineTo(w,hz);g.fill();
(small?[[.97,.5,-.12],[.03,.3,.1]]:[[.985,.66,-.09],[.945,.42,.1],[.02,.55,.07],[.055,.33,-.08]]).forEach(function(p){palm(g,p[0]*w,hz,p[1]*hz*(small?.9:1),p[2])});
$('h1 span').forEach(function(s){var r=s.getBoundingClientRect(),o=hero.getBoundingClientRect(),f=getComputedStyle(s);g.font='400 '+f.fontSize+' "Rozha One"';g.fillStyle=col('pale');var m=g.measureText(s.textContent);var A=m.fontBoundingBoxAscent,D=m.fontBoundingBoxDescent;g.fillText(s.textContent,r.left-o.left,r.top-o.top+(r.height-A-D)/2+A)});return c}
function vallam(dpr){var c=document.createElement('canvas');c.width=220*dpr;c.height=110*dpr;var g=c.getContext('2d');g.scale(dpr,dpr);g.fillStyle=g.strokeStyle=col('tree');g.beginPath();g.moveTo(6,84);g.quadraticCurveTo(26,104,60,106);g.lineTo(160,106);g.quadraticCurveTo(196,104,214,80);g.quadraticCurveTo(190,97,150,97);g.lineTo(66,97);g.quadraticCurveTo(30,97,6,84);g.fill();
g.lineCap='round';g.lineWidth=7;g.beginPath();g.moveTo(47,97);g.lineTo(50,72);g.moveTo(56,97);g.lineTo(51,72);g.lineTo(54,52);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(54,56);g.lineTo(70,62);g.moveTo(54,58);g.lineTo(66,74);g.stroke();g.beginPath();g.arc(56,42,6,0,7);g.fill();g.lineWidth=2.4;g.beginPath();g.moveTo(82,20);g.lineTo(48,108);g.stroke();return c}
var V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',F='precision highp float;uniform vec2 R;uniform float hz,T,rise,U;uniform vec3 sky,low,deep,sun,dawn;uniform vec2 S;uniform float sr;uniform sampler2D tex,bt;uniform vec3 boat;uniform vec3 dr[6];'+
'vec3 scene(vec2 q){float k=clamp(q.y/hz,0.,1.);vec3 c=mix(sky*.72,sky,smoothstep(0.,.55,k));c=mix(c,low,smoothstep(.45,1.,k)*.62);vec2 s=vec2(S.x,S.y+(1.-rise)*sr*1.6);float d=length(q-s);float bx=(q.x-s.x)/(sr*3.6);c=mix(c,dawn,smoothstep(.3,1.,k)*exp(-bx*bx)*.92);c+=dawn*exp(-d/(sr*1.5))*.42*(1.-.55*smoothstep(.3,1.,k));c=mix(c,sun,smoothstep(sr+1.,sr-1.,d));vec4 t=texture2D(tex,vec2(q.x/R.x,clamp(q.y/hz,0.,.999)));c=mix(c,t.rgb,t.a);vec2 b=(q-vec2(boat.x,hz-boat.z*.5))/vec2(boat.z,boat.z*.5);if(b.x>0.&&b.x<1.&&b.y>0.&&b.y<1.){vec4 z=texture2D(bt,b);c=mix(c,z.rgb,z.a);}return c;}'+
'void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);if(q.y<hz){gl_FragColor=vec4(scene(q),1.);return;}float y=q.y-hz,D=y/(R.y-hz);float z=1./(D+.09);vec2 o=vec2(0.);float a=U*(1.2+D*13.);o.x+=a*(sin(z*9.+T*.9+q.x*.0016/U)+.6*sin(z*17.-T*1.3+q.x*.004/U));o.y+=a*.7*sin(z*12.+T*.8+q.x*.003/U);'+
'float gl=0.;for(int i=0;i<6;i++){float t=T-dr[i].z;if(t>0.&&t<5.5){vec2 v=q-dr[i].xy;v.y*=2.7;float L=length(v)+.001,w=230.*U*t,e=exp(-pow((L-w*.62)/(w*.42+18.*U),2.))*exp(-t*.72);float s=sin(L/(9.*U)-t*11.);o+=v/L*s*e*30.*U;gl+=s*e;}}'+
'vec2 m=vec2(q.x+o.x,hz-y*.98+o.y);m.y=min(m.y,hz-1.);vec3 c=scene(vec2(clamp(m.x,0.,R.x),max(m.y,0.)));c=mix(c,deep,.2+.8*smoothstep(.1,.62,D));c+=low*max(gl,0.)*.34;gl_FragColor=vec4(c,1.);}';
var gl=cv.getContext('webgl',{alpha:false,antialias:false}),pr,loc={},drops=[],w,H,hz,dpr,t0=performance.now(),shown=true,running=false,small;
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(pr,x)}
function u(n){return loc[n]||(loc[n]=gl.getUniformLocation(pr,n))}
function put(unit,c){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)});gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)}
if(gl){pr=gl.createProgram();sh(gl.VERTEX_SHADER,V);sh(gl.FRAGMENT_SHADER,F);gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0)}
function size(){w=hero.clientWidth;H=hero.clientHeight;hz=stand.clientHeight;small=w<821;dpr=Math.min(devicePixelRatio||1,small?2:1.5);cv.width=w*dpr;cv.height=H*dpr;var b=bank(w,hz,dpr);
if(!gl){var g=cv.getContext('2d');if(!g)return;g.scale(dpr,dpr);g.fillStyle=col('sky');g.fillRect(0,0,w,hz);g.drawImage(b,0,0,w,hz);g.fillStyle=col('night');g.fillRect(0,hz,w,H);g.globalAlpha=.4;g.translate(0,2*hz);g.scale(1,-1);g.drawImage(b,0,0,w,hz);return}
gl.viewport(0,0,cv.width,cv.height);put(0,b);put(1,vallam(dpr));gl.uniform1i(u('tex'),0);gl.uniform1i(u('bt'),1);gl.uniform2f(u('R'),cv.width,cv.height);gl.uniform1f(u('hz'),hz*dpr);gl.uniform1f(u('U'),dpr);[['sky','sky'],['low','low'],['deep','night'],['sun','sun'],['dawn','dawn']].forEach(function(p){gl.uniform3fv(u(p[0]),rgb(p[1]))});gl.uniform1f(u('sr'),(small?46:Math.min(92,hz*.19))*dpr);gl.uniform2f(u('S'),w*(small?.7:.855)*dpr,(small?hz*.36:hz*.62)*dpr);draw(performance.now())}
function draw(n){var T=still?6:(n-t0)/1000,k=Math.min(1,T/3.2);gl.uniform1f(u('T'),T);gl.uniform1f(u('rise'),1-Math.pow(1-k,3)+Math.min(.8,scrollY/H));var bw=(small?0.01:120)*dpr;gl.uniform3f(u('boat'),w*.752*dpr+Math.min(T*2.2,w*.1)*dpr,0,bw);
var a=[];for(var i=0;i<6;i++){var d=drops[i]||[0,0,-99];a.push(d[0]*dpr,d[1]*dpr,d[2])}gl.uniform3fv(u('dr[0]'),a);gl.drawArrays(gl.TRIANGLES,0,3)}
function loop(n){if(!shown||document.hidden){running=false;return}draw(n);requestAnimationFrame(loop)}
function start(){if(gl&&!still&&!running){running=true;requestAnimationFrame(loop)}}
function drop(x,y){drops.unshift([x,Math.max(y,hz+4),(performance.now()-t0)/1000]);drops.length=Math.min(6,drops.length)}
(document.fonts&&document.fonts.load?document.fonts.load('400 40px "Rozha One"','Meera'):Promise.resolve()).then(function(){size();start();var last=w,lh=H;addEventListener('resize',function(){if(hero.clientWidth!==last||Math.abs(hero.clientHeight-lh)>1){last=hero.clientWidth;lh=hero.clientHeight;size()}})});
if(gl&&!still){var lx=0,ly=0;cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect();drop(e.clientX-r.left,e.clientY-r.top)});cv.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&Math.hypot(e.clientX-lx,e.clientY-ly)>150){lx=e.clientX;ly=e.clientY;var r=cv.getBoundingClientRect();if(e.clientY-r.top>hz)drop(e.clientX-r.left,e.clientY-r.top)}});
new IntersectionObserver(function(e){shown=e[0].isIntersecting;if(shown)start()}).observe(hero);document.addEventListener('visibilitychange',start)}
if(still)document.querySelector('.hint').remove();
`,
  });
})();
