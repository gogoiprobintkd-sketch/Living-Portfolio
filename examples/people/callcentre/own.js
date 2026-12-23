(() => {
  // The 12 computers at the coaching centre. The switch brings them online.
  const job = document.querySelector('#projects .proj');
  if (!job) return;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };
  const shape = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

  const lab = make('div', 'lab'), room = make('div', 'lab-room'), row = make('div', 'lab-row');
  room.setAttribute('aria-hidden', 'true');
  const pcs = Array.from({ length: 12 }, () => {
    const s = shape('svg', { viewBox: '0 0 56 48' });
    s.append(
      shape('rect', { class: 'case', x: 2, y: 2, width: 52, height: 34, rx: 5 }),
      shape('path', { class: 'foot', d: 'M28 36v8M18 45h20' }),
      shape('path', { class: 'tick', d: 'M19 19l6 6 12-12' }));
    room.append(s);
    return s;
  });
  const button = make('button', 'lab-switch');
  button.type = 'button';
  button.setAttribute('role', 'switch');
  button.append(make('i', ''), make('span', '', 'Wi-Fi'));
  const count = make('p', 'lab-count');
  row.append(button, count);
  lab.append(room, row);
  job.append(lab);

  let on = false, timers = [];
  const say = () => { count.textContent = `${pcs.filter((p) => p.classList.contains('up')).length} of 12 online`; };
  const set = () => {
    timers.forEach(clearTimeout);
    timers = [];
    button.setAttribute('aria-checked', on);
    if (!on) pcs.forEach((p) => p.classList.remove('up'));
    else pcs.forEach((p, i) => {
      if (still) p.classList.add('up');
      else timers.push(setTimeout(() => { p.classList.add('up'); say(); }, 120 + i * 80));
    });
    say();
  };
  button.onclick = () => { on = !on; set(); };
  set();
})();
