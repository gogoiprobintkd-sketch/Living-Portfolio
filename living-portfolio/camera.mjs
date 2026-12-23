#!/usr/bin/env node
// Takes pictures of a page as a computer and a phone show it, and reports what is broken.
//   node camera.mjs <page.html> [folder for the pictures]
//     --all     the whole page, up to 20 pictures for each screen
//     --press   presses every button and moves every slider, with a picture after each
//     --still   the page for people who turned motion off
//     --print   print.pdf, as it comes out of a printer
// Needs Chrome, Edge, Brave or Chromium, and Node 22 or newer. Installs nothing.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

if (!globalThis.WebSocket) { console.error('The camera needs Node 22 or newer. The build works with 18. Open the page yourself and look at it on a computer and a phone.'); process.exit(2); }
const has = (x) => process.argv.includes(x);
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const all = has('--all');
if (!args[0] || !existsSync(args[0])) { console.error('Say which page: node camera.mjs site/index.html'); process.exit(1); }
const out = resolve(args[1] || 'pictures');
mkdirSync(out, { recursive: true });
// Pictures from an earlier run would look like this one.
for (const f of readdirSync(out)) if (/^(computer|phone|small|tablet|laptop)(-press)?-\d+\.jpg$|^print\.pdf$/.test(f)) rmSync(join(out, f));

const env = process.env;
const browser = [env.CHROME_PATH, ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean).flatMap((p) => ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe', 'BraveSoftware/Brave-Browser/Application/brave.exe'].map((x) => join(p, x))),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'].find((p) => p && existsSync(p));
if (!browser) { console.error('No Chrome or Edge was found. Open the page yourself and look at it on a computer and a phone.'); process.exit(2); }

const profile = mkdtempSync(join(tmpdir(), 'living-camera-'));
const chrome = spawn(browser, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let problems = 0;
try {
  const ws = await new Promise((ok, no) => {
    let s = '';
    const t = setTimeout(() => no(new Error('The browser did not start')), 20000);
    chrome.stderr.on('data', (d) => { s += d; const m = s.match(/ws:\/\/\S+/); if (m) { clearTimeout(t); ok(m[0]); } });
    chrome.on('error', no);
  });
  const sock = new WebSocket(ws);
  await new Promise((ok, no) => { sock.onopen = ok; sock.onerror = no; });
  let id = 0;
  const waiting = new Map(), errors = [];
  sock.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => { waiting.set(++id, { ok, no }); sock.send(JSON.stringify({ id, method, params, sessionId })); });
  // What a person would notice and a script can find: things past the edge, broken pictures, words cut in two.
  const look = `(()=>{
    const seen=e=>{const b=e.getBoundingClientRect(),c=getComputedStyle(e);return b.width>2&&b.height>2&&c.visibility==='visible'&&+c.opacity>.05};
    const name=e=>e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\\s+/)[0]:'')+' "'+e.textContent.trim().replace(/\\s+/g,' ').slice(0,30)+'"';
    const cut=[];
    for(const e of document.querySelectorAll('h1,h2,h3,button,a')){ if(!seen(e))continue;
      const w=document.createTreeWalker(e,4); let t;
      while(t=w.nextNode()) for(const m of t.data.matchAll(/[\\p{L}\\p{M}]{4,}/gu)){ const r=document.createRange(); r.setStart(t,m.index); r.setEnd(t,m.index+m[0].length);
        const tops=[...r.getClientRects()].filter(x=>x.width>1).map(x=>x.top); if(tops.length>1&&Math.max(...tops)-Math.min(...tops)>r.getClientRects()[0].height*.6) cut.push(m[0]); } }
    const wide=document.documentElement.scrollWidth;
    return JSON.stringify({tall:document.documentElement.scrollHeight,wide,cut:[...new Set(cut)].slice(0,5),
      broken:[...document.images].filter(i=>i.getAttribute('src')&&i.complete&&!i.naturalWidth).map(i=>i.src),
      out:wide>innerWidth+1?[...document.body.querySelectorAll('*')].filter(e=>seen(e)&&e.getBoundingClientRect().right+scrollX>innerWidth+1).slice(-4).map(name):[]})})()`;
  // Two tabs work at the same time: one for large screens, one for small ones.
  const lane = async (screens, print) => {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank', newWindow: true });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const tab = (m, p) => send(m, p, sessionId);
  const run = async (expression) => (await tab('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
  await tab('Page.enable'); await tab('Runtime.enable'); await tab('Emulation.setFocusEmulationEnabled', { enabled: true });
  const open = async (kind, width, height, mobile) => {
    if (has('--still')) await tab('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await tab('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    await tab('Page.navigate', { url: pathToFileURL(resolve(args[0])).href });
    await wait(1000);
    await run('Promise.race([document.fonts.ready.then(()=>1),new Promise(r=>setTimeout(r,5000))])');
    await wait(kind === 'computer' || kind === 'phone' ? 2600 : 1200);
    return JSON.parse(await run(look));
  };
  const say = (t) => { problems++; console.log(t); };
  const snap = async (name) => { const { data } = await tab('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); writeFileSync(join(out, name + '.jpg'), Buffer.from(data, 'base64')); };

  for (const [kind, width, height, mobile] of screens) {
    const r = await open(kind, width, height, mobile);
    if (r.wide > width + 1) say(`${kind}: the page is wider than the screen (${r.wide} of ${width}). Look at: ${r.out.join(' | ')}`);
    for (const b of r.broken) say(`${kind}: this picture does not load: ${b}`);
    if (r.cut.length) say(`${kind}: these words are cut in two. Make them smaller: ${r.cut.join(', ')}`);
    // The other screens get one picture: what a visitor sees first.
    const main = kind === 'computer' || kind === 'phone';
    const shots = main ? Math.min(all ? 20 : 6, Math.max(1, Math.ceil(r.tall / (height * 0.9)))) : 1;
    for (let i = 0; i < shots; i++) {
      await run(`scrollTo({top:${Math.round(((r.tall - height) * i) / Math.max(1, shots - 1))},behavior:'instant'})`);
      await wait(i ? 700 : 100);
      await snap(`${kind}-${i + 1}`);
    }
    console.log(`${kind}: ${shots} picture${shots > 1 ? 's' : ''}, page is ${r.tall} high`);

    if (main && has('--press')) {
      // Nothing may leave the page: no new windows, no printing, no messages.
      const guard = "window.open=()=>null;window.print=()=>{};window.__list=()=>[...document.querySelectorAll('button,[role=button],summary,input[type=range],input[type=checkbox],input[type=radio]')].filter(e=>!e.classList.contains('play')&&!e.disabled&&e.getBoundingClientRect().width>1&&getComputedStyle(e).visibility==='visible').filter((e,i,l)=>l.slice(0,i).filter(o=>o.textContent.trim()&&o.textContent===e.textContent).length<2);1";
      await run(guard);
      const count = await run('__list().length');
      let done = 0;
      // With many buttons, take them evenly from the whole page.
      const most = 24, tries = Array.from({ length: Math.min(count, most) }, (_, i) => (count > most ? Math.floor((i * count) / most) : i));
      for (let i = 0; i < tries.length; i++) {
        const at = JSON.parse(await run(`(async()=>{const e=(window.__all||(window.__all=__list()))[${tries[i]}];if(!e||!e.isConnected)return'null';e.scrollIntoView({block:'center',behavior:'instant'});await new Promise(r=>setTimeout(r,350));const b=e.getBoundingClientRect();if(!b.width)return'null';const slide=e.type==='range',label=e.closest('label'),mine=t=>!!t&&(e.contains(t)||t.contains(e)&&t!==document.body&&t!==document.documentElement||(label&&label.contains(t)));let x,y,t,free=false;for(const [p,q] of slide?[[.8,.5]]:[[.5,.5],[.5,.85],[.5,.15],[.15,.5],[.85,.5]]){x=b.left+b.width*p;y=b.top+b.height*q;t=document.elementFromPoint(x,y);if(free=mine(t))break}return JSON.stringify({x,y,free,name:(e.getAttribute('aria-label')||e.textContent||(label?label.textContent:'')||e.type||'button').trim().replace(/\\s+/g,' ').slice(0,40),over:t?t.tagName.toLowerCase()+(typeof t.className==='string'&&t.className?'.'+t.className.split(' ')[0]:''):'the edge of the screen'})})()`) || 'null');
        if (!at) { console.log(`  ${kind}: one button could not be tried, press it yourself`); continue; }
        // A button beyond the edge belongs to something that moves sideways. The person has to try it.
        if (!at.free && at.over === 'the edge of the screen') { console.log(`  ${kind}: "${at.name}" is outside the screen, try it yourself`); continue; }
        if (!at.free) say(`${kind}: "${at.name}" cannot be pressed, it is behind ${at.over}`);
        const before = errors.length;
        for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await tab('Input.dispatchMouseEvent', { type, x: at.x, y: at.y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1 });
        await wait(700);
        await snap(`${kind}-press-${++done}`);
        console.log(`  ${kind}-press-${done}: after "${at.name}"${errors.length > before ? ', with a script error' : ''}`);
        await run("document.querySelectorAll('dialog[open]').forEach(d=>d.close());1").catch(() => {});
        for (const type of ['keyDown', 'keyUp']) await tab('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
        await wait(150);
        if (!(await run('!!window.__list').catch(() => false))) { await open(kind, width, height, mobile); await run(guard); }
      }
      if (count > most) console.log(`  ${kind}: ${count - most} more buttons were not pressed`);
    }
  }
  if (print) {
    await open('computer', 1440, 900, false);
    const { data } = await tab('Page.printToPDF', { printBackground: true, preferCSSPageSize: true });
    const pdf = Buffer.from(data, 'base64');
    writeFileSync(join(out, 'print.pdf'), pdf);
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
    console.log(`print.pdf: ${pages} page(s)${pages > 3 ? '. That is long for a resume. Look inside, and give the look its own @media print rules' : ''}`);
  }
  };
  await Promise.all([
    lane([['computer', 1440, 900, false], ['laptop', 1280, 640, false]], has('--print')),
    lane([['phone', 390, 844, true], ['small', 320, 568, true], ['tablet', 820, 1180, true]]),
  ]);
  for (const e of new Set(errors)) { problems++; console.log('Script error: ' + e.split('\n').slice(0, 2).join(' ')); }
  console.log(problems ? `${problems} problem(s) in ${basename(args[0])}` : `The camera found no problems, but it cannot see if something is ugly, in the wrong place or on top of something else. Look at every picture in ${out}`);
  await send('Browser.close').catch(() => {});
} finally {
  chrome.kill();
  await wait(600);
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch {}
}
process.exit(problems ? 3 : 0);
