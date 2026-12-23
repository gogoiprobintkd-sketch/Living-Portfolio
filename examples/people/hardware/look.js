// The shop itself. A signboard, a shutter that goes up, and one water pipe that runs down the whole wall.
// Opening hours, Guwahati time. Change them here AND in profile.json ("kahan"). day: 0 Sunday to 6 Saturday, or null for all days.
const HOURS = { open: 8 * 60, close: 20 * 60 + 30, breaks: [{ day: 5, from: 13 * 60, to: 14 * 60 + 30 }] };

const SETS = [
  { id: 'firozi', name: 'Firozi', swatch: ['#08706c', '#b51f17'], vars: { wall: '#08706c', deep: '#054b49', board: '#b51f17', letter: '#ffd53d', side: '#4e0906', ink: '#10201f', white: '#ffffff', tape: '#ffd02e', steel: '#c3ced2', slat: '#93a3a9', paper: '#ffffff', water: '#4fd2ff' } },
  { id: 'neela', name: 'Neela', swatch: ['#1b4a9c', '#ffcf33'], vars: { wall: '#1b4a9c', deep: '#112f68', board: '#ffcf33', letter: '#b01a13', side: '#ffffff', ink: '#0f1a33', white: '#ffffff', tape: '#ffcf33', steel: '#c3ced9', slat: '#93a2b4', paper: '#ffffff', water: '#5fdcff' } },
  { id: 'jamun', name: 'Jamun', swatch: ['#5b2773', '#ff9436'], vars: { wall: '#5b2773', deep: '#3a154c', board: '#ff9436', letter: '#3a0d3f', side: '#ffe08a', ink: '#230b2e', white: '#ffffff', tape: '#ffc23d', steel: '#cfc8d6', slat: '#a298ad', paper: '#ffffff', water: '#63d6ff' } },
  { id: 'hara', name: 'Hara', swatch: ['#1f6638', '#ffd53d'], vars: { wall: '#1f6638', deep: '#124223', board: '#ffd53d', letter: '#a81a14', side: '#ffffff', ink: '#0d2014', white: '#ffffff', tape: '#ffd53d', steel: '#c5d0c8', slat: '#96a59b', paper: '#ffffff', water: '#5fdcff' } },
];

const K = 'stroke="var(--ink)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const tin = (fill) => `<path d="M8 22v62c0 10 74 10 74 0V22" fill="#dfe7ea" ${K}/><path d="M8 40v30c0 10 74 10 74 0V40c0 10-74 10-74 0Z" fill="${fill}" ${K}/><ellipse cx="45" cy="22" rx="37" ry="11" fill="${fill}" ${K}/>`;
const threads = Array.from({ length: 15 }, (_, i) => `<path d="M${112 + i * 15} 96l9 48" ${K} stroke-width="4"/>`).join('');

// Every drawing: what it looks like, what the button says before and after.
const ART = {
  paint: { view: '0 0 360 270', say: '', art: `
<path d="M70 92C70 8 230 8 230 92" fill="none" ${K}/>
<path d="M52 92v138c0 26 196 26 196 0V92" fill="#dfe7ea" ${K}/>
<path d="M52 124v84c0 26 196 26 196 0v-84c0 26-196 26-196 0Z" fill="var(--board)" ${K}/>
<ellipse cx="150" cy="92" rx="98" ry="27" fill="#dfe7ea" ${K}/><ellipse cx="150" cy="93" rx="80" ry="18" fill="var(--letter)" ${K}/>
<path d="M190 104c0 20-2 58 9 58s6-22 10-34 9-12 12-34Z" fill="var(--letter)" ${K}/>
<g class="brush"><path d="M304 26l20 8-34 92-20-8Z" fill="#e58a3a" ${K}/><path d="M262 112l36 14-9 26-37-14Z" fill="#b9c5ca" ${K}/><path d="M252 138l37 14c-8 22-16 40-36 54-6-24-10-44-1-68Z" fill="var(--letter)" ${K}/></g>` },
  pipe: { view: '0 0 360 270', say: 'Pipe ghumao', done: 'Jud gaya! Phir se kholo', art: `
<path d="M0 80h112" fill="none" stroke="var(--ink)" stroke-width="58"/><path d="M0 80h112" fill="none" stroke="#eef3f5" stroke-width="46"/><path d="M0 68h112" stroke="#fff" stroke-width="8"/>
<path d="M180 148v72" fill="none" stroke="var(--ink)" stroke-width="58"/><path d="M180 148v69" fill="none" stroke="#eef3f5" stroke-width="46"/>
<path class="flow" pathLength="100" d="M0 80h146q34 0 34 34v150" fill="none" stroke="var(--water)" stroke-width="26"/>
<g class="elbow"><path d="M112 80h32q36 0 36 36v32" fill="none" stroke="var(--ink)" stroke-width="62"/><path d="M112 80h32q36 0 36 36v32" fill="none" stroke="#f0812b" stroke-width="50"/><path d="M108 42v76M142 148h76" stroke="var(--ink)" stroke-width="26" stroke-linecap="round"/><path d="M108 44v72M144 148h72" stroke="#ff9d4d" stroke-width="14" stroke-linecap="round"/></g>
<g class="arrow" transform="translate(278 168)"><path d="M0 60a46 46 0 1 0-6-60" fill="none" stroke="var(--letter)" stroke-width="10" stroke-linecap="round"/><path d="M-26 8l22-10 6 26" fill="none" stroke="var(--letter)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>` },
  tala: { view: '0 0 360 270', say: 'Chabi lagao', done: 'Khul gaya! Phir band karo', art: `
<path class="shackle" d="M122 122V78a48 48 0 0 1 96 0v44" fill="none" stroke="var(--ink)" stroke-width="34"/><path class="shackle" d="M122 122V78a48 48 0 0 1 96 0v44" fill="none" stroke="#d6e0e4" stroke-width="22"/>
<g class="key"><circle cx="170" cy="252" r="0"/><path d="M164 176h12v58h-12Z" fill="#d6e0e4" ${K}/><path d="M176 184h16v12h-16" fill="#d6e0e4" ${K}/><path d="M170 226c34 0 34 40 0 40s-34-40 0-40Z" fill="#d6e0e4" ${K}/><circle cx="170" cy="246" r="6" fill="var(--ink)"/></g>
<rect x="86" y="104" width="168" height="98" rx="16" fill="#f3b52b" ${K}/><path d="M104 120h132" stroke="#ffe08a" stroke-width="9" stroke-linecap="round"/><circle cx="170" cy="152" r="13" fill="var(--ink)"/><path d="M170 154v26" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/>` },
  bijli: { view: '0 0 360 270', say: 'Batti band karo', done: 'Batti jalao', art: `
<circle class="glow" cx="130" cy="136" r="124" fill="#ffe566" opacity=".28"/><circle class="glow" cx="130" cy="136" r="92" fill="#ffe566" opacity=".34"/>
<path d="M130 0v52" ${K} stroke-width="8"/><path d="M106 52h48v34h-48Z" fill="#3b4a50" ${K}/>
<path class="glass" d="M106 86c-6 18-36 28-36 64a60 60 0 0 0 120 0c0-36-30-46-36-64Z" fill="#ffe14a" ${K}/><path d="M108 152l12-22 10 22 10-22 12 22" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>
<rect x="252" y="110" width="84" height="116" rx="12" fill="#fff" ${K}/><rect x="274" y="134" width="40" height="68" rx="6" fill="#dfe7ea" ${K}/><path class="switch" d="M278 138h32v28h-32Z" fill="#b51f17"/>` },
  nut: { view: '0 0 360 270', say: 'Nut kaso', done: 'Kas gaya! Phir dheela karo', art: `
<path d="M96 96h236v48H96Z" transform="translate(0 6)" fill="#d6e0e4" ${K}/><g transform="translate(0 6)">${threads}</g>
<path d="M36 72l14-14h46v136H50l-14-14Z" fill="#b9c5ca" ${K}/><path d="M36 104h60M36 148h60" ${K}/>
<g class="nut"><rect x="246" y="66" width="62" height="120" rx="8" fill="#f3b52b" ${K}/><svg x="249" y="69" width="56" height="114" overflow="hidden"><g class="facets"><path d="M0 -38h56M0 0h56M0 38h56M0 76h56M0 114h56M0 152h56" stroke="var(--ink)" stroke-width="6"/><path d="M14 -28v18M14 10v18M14 48v18M14 86v18M14 124v18" stroke="#ffe08a" stroke-width="7" stroke-linecap="round"/></g></svg></g>
<path d="M60 236h240" stroke="var(--letter)" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 20"/>` },
  nal: { view: '0 0 360 270', say: 'Nal kholo', done: 'Nal band karo', art: `
<path class="stream" pathLength="100" d="M118 108v140" fill="none" stroke="var(--water)" stroke-width="22"/>
<path d="M360 66H150q-32 0-32 32v14" fill="none" stroke="var(--ink)" stroke-width="54"/><path d="M360 66H150q-32 0-32 32v12" fill="none" stroke="#d6e0e4" stroke-width="42"/><path d="M350 56H156" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
<path d="M84 112h68" stroke="var(--ink)" stroke-width="22" stroke-linecap="round"/><path d="M288 34v64" stroke="var(--ink)" stroke-width="30" stroke-linecap="round"/><path d="M288 36v60" stroke="#f0812b" stroke-width="18" stroke-linecap="round"/>
<g class="handle"><path d="M196 40V22" ${K} stroke-width="16"/><path d="M160 16h72" stroke="var(--ink)" stroke-width="28" stroke-linecap="round"/><path d="M160 16h72" stroke="#e23b2e" stroke-width="16" stroke-linecap="round"/></g>
<path d="M58 178h120l-14 86H72Z" fill="#fff" ${K}/><svg x="58" y="178" width="120" height="88" overflow="hidden"><path class="fill" d="M0 10h120l-14 74H14Z" fill="var(--water)"/></svg><path d="M58 178h120l-14 86H72Z" fill="none" ${K}/>` },
  dabba: { view: '0 0 360 270', say: '', art: `<path d="M60 90h240v150H60Z" fill="#e0934a" ${K}/><path d="M60 90l30-46h180l30 46Z" fill="#f3b06b" ${K}/><path d="M160 46h40v80h-40Z" fill="#fff" ${K}/>` },
};
const which = (t) => /paint|rang/i.test(t) ? 'paint' : /plumb|nal\b/i.test(t) ? 'nal' : /pipe/i.test(t) ? 'pipe' : /tala|chabi|lock/i.test(t) ? 'tala' : /bijli|electric|wire|batti/i.test(t) ? 'bijli' : /nut|bolt|screw/i.test(t) ? 'nut' : 'dabba';
// On the shelf the drawings are cut closer, so that they look bigger.
const CUT = { paint: "42 14 296 250", pipe: "0 24 250 200", tala: "68 14 204 256", bijli: "2 0 340 264", nut: "28 44 310 174", nal: "50 0 310 270" };
const draw = (k, shelf) => `<svg class="art" viewBox="${(shelf && CUT[k]) || ART[k].view}" aria-hidden="true">${ART[k].art}</svg>`;

Living.looks.push({
  id: 'dukaan', name: 'Dukaan', line: 'Shutter uthta hai, pani ka pipe poore page se guzarta hai, aur har saaman haath lagane pe chalta hai.', good: 'Hardware ki dukaan',
  colours: SETS,
  read: ['white wall', 'white deep', 'letter board', 'ink tape', 'ink steel', 'ink paper'],
  fonts: ['Anybody', 'Gabarito'],
  css: `
body{background:var(--wall);color:var(--white);font:500 1.18rem/1.45 Gabarito,sans-serif;overflow-x:clip;position:relative;--focus:var(--tape)}
h1,h2,h3.big,.vaada h3{font-family:Anybody,sans-serif;font-weight:900;font-stretch:112%;letter-spacing:-.02em;line-height:.95}
.coat,.dark{position:fixed;inset:0;z-index:-1;pointer-events:none}.dark{background:#04090d;opacity:0;transition:opacity .35s}.andhera .dark{opacity:.88}
.roller{position:absolute;left:0;right:0;bottom:-30px;height:60px;background:linear-gradient(#fff5,#0003),var(--c);border-block:6px solid var(--ink)}
.front{--sh:clamp(60px,12vh,120px);min-height:min(100svh,1000px);display:flex;flex-direction:column;position:relative;z-index:2;background:var(--deep)}
.board{background:var(--board);color:var(--letter);padding:clamp(18px,4.4vh,46px) clamp(16px,4vw,60px) clamp(20px,4.6vh,48px);border-bottom:10px solid var(--ink);box-shadow:inset 0 0 0 8px var(--board),inset 0 0 0 12px var(--letter);text-align:center}
h1{font-size:max(4.4rem,min(26vh,calc((100vw - 130px)/var(--all)/.86)));line-height:.9;text-transform:uppercase;text-shadow:1px 1px 0 var(--side),2px 2px 0 var(--side),3px 3px 0 var(--side),4px 4px 0 var(--side),5px 5px 0 var(--side)}
.inside{position:relative;flex:1;display:grid;align-items:end;overflow:hidden;background:linear-gradient(#0000 60%,#0004),var(--deep);padding:calc(var(--sh) + 34px) clamp(12px,4vw,60px) 0}
.shelf{display:grid;grid-template-columns:repeat(6,1fr);gap:0 clamp(8px,2vw,34px)}
.shelf li{border-bottom:14px solid #d98a3d;box-shadow:0 5px 0 var(--ink);margin:0 calc(clamp(8px,2vw,34px)/-2);padding:0 calc(clamp(8px,2vw,34px)/2)}
.shelf a{display:flex;flex-direction:column;justify-content:end;height:100%;text-decoration:none;text-align:center;font-weight:700;font-size:clamp(1rem,1.5vw,1.3rem);line-height:1.1;padding-bottom:8px}.shelf .art{display:block;width:100%;max-width:230px;height:min(25vh,240px);margin:0 auto 8px;transition:transform .3s cubic-bezier(.3,1.7,.5,1);transform-origin:50% 100%}.shelf a:hover .art{transform:translateY(-10px) rotate(-3deg)}
.shutter{position:absolute;z-index:3;left:0;right:0;top:0;height:100%;padding:0;border:0;border-bottom:16px solid var(--ink);background:repeating-linear-gradient(var(--steel) 0 15px,var(--slat) 15px 19px,#5e6d73 19px 21px);transform:translateY(calc(-100% + var(--sh)));transition:transform .8s cubic-bezier(.3,.9,.3,1)}
.shutter::after{content:"";position:absolute;left:50%;bottom:6px;width:120px;height:12px;margin-left:-60px;border-radius:9px;background:var(--ink)}
.band .shutter{transform:translateY(calc(-100% + var(--sh) + 30px))}.band .shelf .art{filter:brightness(.72)}
.counter{position:relative;background:var(--tape);color:var(--ink);border-top:10px solid var(--ink);padding:clamp(16px,3vh,28px) clamp(18px,4vw,60px) clamp(20px,3.4vh,34px);display:grid;grid-template-columns:1fr auto;gap:14px 40px;align-items:center}
.role{font-size:clamp(1.3rem,2.5vw,2.1rem);font-weight:700;line-height:1.16;max-width:26em;text-wrap:balance}.status{font-weight:600;margin-top:6px}.status:empty{display:none}
.go{display:flex;flex-wrap:wrap;gap:12px}.btn{display:inline-block;background:var(--ink);color:#fff;border:4px solid var(--ink);border-radius:10px;padding:12px 20px;font-weight:700;font-size:1.12rem;line-height:1.15;text-decoration:none;text-align:center;transition:transform .15s}.btn:active{transform:translateY(3px)}.btn.two{background:none;color:var(--ink)}
.pipe{position:absolute;left:0;top:0;z-index:1;pointer-events:none;overflow:visible}
main{position:relative}
.wrap{max-width:1180px;margin:auto;padding:0 clamp(34px,8vw,96px);position:relative;z-index:2}
.saaman{padding-top:clamp(120px,17vh,170px)}.saaman>h2,.plain h2{font-size:clamp(2.5rem,7vw,5.4rem)}
.cheez{display:grid;grid-template-columns:1.1fr 1fr;gap:20px clamp(30px,6vw,90px);align-items:center;padding:clamp(50px,9vh,90px) 0 clamp(130px,19vh,180px);scroll-margin-top:10px}.cheez:nth-of-type(even) .pic{order:2}
.pic .art{display:block;width:100%;max-width:520px;margin:auto;overflow:visible}
.pic button.haath{display:block;width:100%;border:0;background:none;padding:0;color:inherit;touch-action:manipulation}.haath span{display:table;margin:18px auto 0;background:var(--tape);color:var(--ink);border:4px solid var(--ink);border-radius:30px;font-weight:700;font-size:1.12rem;line-height:1.15;padding:9px 20px 10px}.haath:active span{transform:translateY(3px)}
h3.big{font-size:clamp(2.7rem,6.4vw,5.2rem);margin-bottom:14px}.cheez .text{font-size:clamp(1.2rem,1.7vw,1.42rem);max-width:24em}.tick{margin-top:20px;background:var(--white);color:var(--ink);border-color:var(--ink)}.tick[aria-pressed=true]{background:var(--tape)}
.tins{display:flex;justify-content:center;gap:clamp(6px,2vw,18px);margin-top:14px}.tins button{border:0;background:none;padding:0;flex:0 1 80px;min-width:0;font-weight:700;color:inherit;transition:transform .25s cubic-bezier(.3,1.7,.5,1)}.tins button:hover,.tins [aria-pressed=true]{transform:translateY(-8px)}.tins [aria-pressed=true] span{border-bottom:4px solid var(--tape)}.tins svg{width:100%}
.flow,.stream{stroke-dasharray:100 200;stroke-dashoffset:100;transition:stroke-dashoffset .5s ease-in}.on .flow,.on .stream{stroke-dashoffset:0}
.shelf .arrow{display:none}.elbow{transform-origin:180px 80px;transform-box:view-box;transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
.shackle{transform-origin:218px 122px;transform-box:view-box;transition:transform .35s .4s cubic-bezier(.3,1.8,.5,1)}.on .shackle{transform:translateY(-26px) rotate(16deg)}.key{transition:transform .35s}.on .key{transform:translateY(-22px)}
.glow,.glass{transition:opacity .2s,fill .2s}.andhera .glow{opacity:0}.andhera .glass{fill:#61707a}.andhera .switch{transform:translateY(32px)}.switch{transition:transform .12s}
.nut,.facets{transition:transform .45s cubic-bezier(.3,.9,.3,1)}
.fill{transform:translateY(92px);transition:transform .3s}.on .fill{transform:none;transition:transform 2.4s .3s linear}.handle{transform-origin:196px 30px;transform-box:view-box;transition:transform .4s}.on .handle{transform:scaleX(.35)}
.vaada{position:relative;z-index:2;background:var(--tape);color:var(--ink);padding:74px 0 78px;--t:repeating-linear-gradient(90deg,var(--ink) 0 4px,#0000 4px 22px),repeating-linear-gradient(90deg,var(--ink) 0 4px,#0000 4px 110px)}
.vaada::before,.vaada::after{content:"";position:absolute;left:0;right:0;height:44px;background:var(--t);background-size:100% 22px,100% 44px;background-repeat:no-repeat}.vaada::before{top:0}.vaada::after{bottom:0;transform:scaleY(-1)}
.vaada h2{font-size:clamp(1.7rem,3.4vw,2.6rem);margin-bottom:26px}.vaada article{display:grid;grid-template-columns:minmax(0,1.3fr) 1fr;gap:4px 40px;align-items:center;padding:16px 0;border-top:6px solid var(--ink)}.vaada h3{font-size:clamp(4rem,9.4vw,7.6rem);line-height:.86}.vaada .text{font-size:clamp(1.25rem,2vw,1.65rem);line-height:1.28;font-weight:600}
.vaada .lead{margin-bottom:20px}
.plain{padding-top:clamp(90px,14vh,140px)}.plain.about h2{font-size:clamp(3.4rem,14.5vw,12rem);color:var(--white)}.plain>.text{font-size:clamp(1.4rem,2.7vw,2.2rem);line-height:1.28;font-weight:600;max-width:24em;margin-top:18px}.text p+p{margin-top:8px}.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.chips li{background:var(--deep);padding:8px 16px;border-radius:8px}.one{margin-top:22px}.one h3{font-size:1.5rem}.shot{border-radius:10px;border:6px solid var(--ink)}
.parchi{margin:clamp(80px,13vh,130px) auto clamp(80px,12vh,130px);max-width:760px;padding:0 20px;position:relative;z-index:2}
.slip{background:linear-gradient(90deg,#0000 0 50px,#e2574c 50px 53px,#0000 53px),var(--paper);color:var(--ink);padding:36px clamp(20px,5vw,48px) 34px 72px;clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),97% 100%,94% calc(100% - 12px),91% 100%,88% calc(100% - 12px),85% 100%,82% calc(100% - 12px),79% 100%,76% calc(100% - 12px),73% 100%,70% calc(100% - 12px),67% 100%,64% calc(100% - 12px),61% 100%,58% calc(100% - 12px),55% 100%,52% calc(100% - 12px),49% 100%,46% calc(100% - 12px),43% 100%,40% calc(100% - 12px),37% 100%,34% calc(100% - 12px),31% 100%,28% calc(100% - 12px),25% 100%,22% calc(100% - 12px),19% 100%,16% calc(100% - 12px),13% 100%,10% calc(100% - 12px),7% 100%,4% calc(100% - 12px),0 100%)}
.slip h2{font-size:clamp(1.9rem,5vw,3.1rem);margin-bottom:20px}.slip label{display:flex;gap:14px;align-items:center;min-height:52px;border-bottom:2px solid #a9c6e3;font-size:1.32rem;font-weight:600;cursor:pointer}.slip input{appearance:none;flex:none;width:28px;height:28px;margin:0;border:4px solid var(--ink);border-radius:6px;background:#fff;display:grid;place-items:center}.slip input:checked::after{content:"";width:8px;height:16px;border:solid #b51f17;border-width:0 5px 5px 0;transform:translateY(-3px) rotate(45deg)}
.slip .likho{display:block;margin-top:14px;font-size:1.12rem;min-height:0;border:0}.slip textarea{display:block;width:100%;margin:6px 0 14px;font:500 1.15rem/1.4 Gabarito,sans-serif;color:var(--ink);background:#fff;border:4px solid var(--ink);border-radius:8px;padding:10px 12px;resize:vertical}.slip ::placeholder{color:#56666b;opacity:1}.slip :focus-visible{outline-color:#b51f17}.slip .btn{margin-top:18px;font-size:1.25rem}.hint{margin-top:12px;font-size:1.02rem}
.neeche{position:relative;z-index:2;color:var(--ink);background:repeating-linear-gradient(var(--steel) 0 43px,var(--slat) 43px 47px,#5e6d73 47px 49px);border-top:16px solid var(--ink);padding:49px 0 0}
.neeche .paint{background:var(--steel);border:6px solid var(--ink);padding:clamp(24px,4vw,44px)}.neeche h2{font-size:clamp(2.1rem,5.6vw,4.4rem);margin-bottom:24px}.neeche dl{margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:20px 40px}.neeche dt{font-weight:800;font-size:clamp(1.5rem,2.6vw,2.1rem);line-height:1.1}.neeche dd{margin:6px 0 0;font-size:1.2rem}
.neeche .go{margin-top:28px}.neeche .loc{margin-top:18px}.credit{font-size:1rem}.floor{margin-top:49px;background:var(--ink);color:#fff;padding:18px 0;min-height:26px}
@media(max-width:760px){.front{--sh:46px}.shelf{grid-template-columns:repeat(3,1fr);row-gap:14px}.shelf .art{height:min(11.5vh,98px)}.shelf a{font-size:1.02rem}.counter{grid-template-columns:1fr}.counter .btn{flex:1 1 40%;padding:12px 10px}h1{font-size:min(6rem,calc((100vw - 56px)/var(--word)/.87))}.cheez{grid-template-columns:minmax(0,1fr);padding-top:34px;padding-bottom:150px}.cheez:nth-of-type(even) .pic{order:0}.vaada article{grid-template-columns:1fr;padding:18px 0 20px}.vaada h3{font-size:clamp(3rem,19vw,7rem)}.slip{padding-left:66px;padding-right:18px}}`,
  body(d, h) {
    const wa = h.contacts(d).find((c) => /wa\.me|whatsapp/i.test(c.url)), tel = h.contacts(d).find((c) => /^tel:/.test(c.url));
    const buttons = (x) => [wa && h.a(wa.url, h.e(wa.label), 'btn'), tel && h.a(tel.url, x ? 'Phone: ' + h.e(tel.label) : 'Phone karo', 'btn two'), ...(x ? h.contacts(d).filter((c) => c.url !== wa?.url && c.url !== tel?.url).map((c) => h.a(c.url, h.e(c.label), 'btn two')) : [])].filter(Boolean).join('');
    const kahan = d.sections.find((s) => s.id === 's-kahan'), jobs = (l) => l.map((w) => `<article class="one"><h3>${h.e(w.title || w.place)}</h3><p>${[w.title && w.place, w.dates].filter(Boolean).map(h.e).join(', ')}</p><div class="text">${h.text(w.about)}</div></article>`).join('');
    const cheez = (p, i) => {
      const k = which(p.title), a = ART[k];
      const tins = `<div class="tins" role="group" aria-label="Deewar ka rang">${SETS.map((s) => `<button type="button" aria-pressed="false" data-rang="${s.id}" data-vars="${h.e(JSON.stringify(s.vars))}"><svg viewBox="0 0 90 98" aria-hidden="true">${tin(s.vars.wall)}</svg><span>${s.name}</span></button>`).join('')}</div>`;
      const pic = p.images.length || p.video ? h.shot(p) : k === 'paint' ? draw(k) + tins : a.say ? `<button type="button" class="haath" data-kaam="${k}" data-say="${a.say}" data-done="${a.done}">${draw(k)}<span>${a.say}</span></button>` : draw(k);
      return `<article class="cheez" id="cheez-${i + 1}"><div class="pic">${pic}</div><div><h3 class="big">${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div>${h.tags(p.tags).length ? `<ul class="chips">${h.tags(p.tags).map((t) => `<li>${h.e(t)}</li>`).join('')}</ul>` : ''}${h.a(p.link, h.e(p.linkText) || 'Dekho', 'btn')}${wa ? `<button type="button" class="btn tick" data-i="${i}" aria-pressed="false">Parchi me likho</button>` : ''}</div></article>`;
    };
    const parts = {
      about: h.text(d.about), projects: d.projects.map(cheez).join(''),
      carry: d.carry.map((c) => `<article class="one"><h3>${h.e(c.title)}</h3><div class="text">${h.text(c.about)}</div></article>`).join(''),
      work: jobs(d.work), education: jobs(d.education),
      skills: d.skills.length ? `<ul class="chips">${d.skills.map((s) => `<li>${h.e(s)}</li>`).join('')}</ul>` : '',
      certificates: d.certificates.map((c) => `<article class="one"><h3>${h.a(c.link, h.e(c.title)) || h.e(c.title)}</h3><p>${h.e(c.by)}</p></article>`).join(''),
    };
    const page = h.arrange(d, parts, (k, t, html) => k === 's-kahan' ? '' : k === 'projects' ? `<section class="wrap saaman"><h2>${t}</h2>${html}</section>` : k === 's-vaada' ? `<section class="vaada"><div class="wrap"><h2>${t}</h2>${html.replace('class="more"', '')}</div></section>` : `<section class="wrap plain ${k === 'about' ? 'about' : ''}"><h2>${t}</h2><div class="text">${html}</div></section>`);
    const parchi = wa ? `<section class="parchi" id="parchi"><form class="slip"><h2>${h.closing(d, 'Kya chahiye? Parchi banao.')}</h2>${d.projects.map((p, i) => `<label><input type="checkbox" value="${h.e(p.title)}" data-i="${i}">${h.e(p.title)}</label>`).join('')}<label class="likho" for="aur">Kitna, kaun sa? Yahan likho</label><textarea id="aur" rows="3" placeholder="Jaise: 2 tale, 1 dabba safed paint"></textarea><label><input type="checkbox" id="ghar">Ghar pe pahuncha dena</label>${h.a(wa.url, 'Parchi WhatsApp pe bhejo', 'btn bhejo')}<p class="hint">WhatsApp khulega, list likhi hui milegi. Bhejna aapke haath me hai.</p></form></section>` : '';
    return `<div class="dark"></div><header class="front"><div class="board"><h1 style="--all:${h.name(d).length};--word:${Math.max(4, ...h.name(d).split(/\s+/).map((w) => w.length))}">${h.e(h.name(d))}</h1></div>
<div class="inside"><ul class="shelf">${d.projects.map((p, i) => `<li><a href="#cheez-${i + 1}">${draw(which(p.title), true)}<span>${h.e(p.title)}</span></a></li>`).join('')}</ul><button type="button" class="shutter" aria-label="Shutter uthao ya girao"></button></div>
<div class="counter"><div>${d.role ? `<p class="role">${h.e(d.role)}</p>` : ''}${kahan ? '<p class="status"></p>' : ''}</div><div class="go">${buttons()}</div></div></header>
<main><svg class="pipe" aria-hidden="true"></svg>${page}${parchi}</main>
<footer class="neeche"><div class="wrap"><div class="paint"><h2>${kahan ? h.title(d, 's-kahan') : wa ? 'Dukaan pe aao' : h.closing(d, 'Dukaan pe aao')}</h2>${kahan ? `<dl>${kahan.items.map((x) => `<div><dt>${h.e(x.title)}</dt><dd>${h.text(x.about)}${x.note ? `<p>${h.e(x.note)}</p>` : ''}</dd></div>`).join('')}</dl>` : ''}${d.location && !(kahan && kahan.items.some((x) => x.about.includes(d.location))) ? `<p class="loc">${h.e(d.location)}</p>` : ''}<div class="go">${buttons(true)}</div></div></div><div class="floor"><div class="wrap">${h.credit(d)}</div></div></footer>`;
  },
  js: `
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))},root=document.documentElement;

// The shutter tells the truth about the hours, in Guwahati time.
var H=${JSON.stringify(HOURS)},inside=$('.inside'),shutter=$('.shutter'),status=$('.status');
var now=new Date(Date.now()+330*60000),m=now.getUTCHours()*60+now.getUTCMinutes(),day=now.getUTCDay();
var rest=H.breaks.filter(function(b){return (b.day===null||b.day===day)&&m>=b.from&&m<b.to})[0],open=m>=H.open&&m<H.close&&!rest;
function clock(t){var a=Math.floor(t/60),b=t%60;return (a>12?a-12:a)+(b?':'+(b<10?'0':'')+b:'')}
if(status){status.textContent=open?'Abhi khulne ka time hai, raat '+clock(H.close)+' tak.':rest?'Abhi break hai. '+clock(rest.to)+' baje khulegi.':'Abhi dukaan band hai, subah '+clock(H.open)+' baje khulegi. WhatsApp pe likh do.';if(!open)inside.classList.add('band')}
shutter.onclick=function(){inside.classList.toggle('band')};
if(!still)shutter.animate([{transform:'translateY(-45%)'},{transform:getComputedStyle(shutter).transform}],{duration:900,easing:'cubic-bezier(.4,0,.2,1)'});

// Paint: the tins repaint the shop.
var tins=$$('[data-rang]'),cur=getComputedStyle(root).getPropertyValue('--wall').trim();
function press(){tins.forEach(function(t){t.setAttribute('aria-pressed',JSON.parse(t.dataset.vars).wall===cur)})}
tins.forEach(function(t){t.onclick=function(){var v=JSON.parse(t.dataset.vars);if(v.wall===cur)return;cur=v.wall;press();
function set(){Object.keys(v).forEach(function(k){root.style.setProperty('--'+k,v[k])})}
if(still)return set();$$('.coat').forEach(function(c){c.remove()});
var c=document.createElement('div'),r=document.createElement('div');c.className='coat';r.className='roller';c.style.background=v.wall;r.style.setProperty('--c',v.wall);c.appendChild(r);document.body.prepend(c);
c.animate([{transform:'translateY(-108%)'},{transform:'translateY(-30%)',offset:.45},{transform:'translateY(-45%)',offset:.6},{transform:'translateY(5%)'}],{duration:1100,easing:'ease-in-out'}).onfinish=function(){if(cur===v.wall)set();c.remove()}}});press();

// One press, one real thing.
var turn=180,kas=0;
$$('[data-kaam]').forEach(function(b){var k=b.dataset.kaam,say=$('span',b),on=false;
function state(x){on=x;b.classList.toggle('on',x);say.textContent=x?b.dataset.done:b.dataset.say}
if(k==='pipe')$('.elbow',b).style.transform='rotate(180deg)';
b.onclick=function(){
if(k==='pipe'){turn+=90;$('.elbow',b).style.transform='rotate('+turn+'deg)';state(turn%360===0)}
else if(k==='nut'){if(kas===4)kas=0;else kas++;$('.nut',b).style.transform='translateX('+(-36.5*kas)+'px)';$('.facets',b).style.transform='translateY('+(kas%2?38:0)+'px)';state(kas===4);if(kas&&kas<4)say.textContent='Aur kaso';if(kas===4&&!still)$('svg',b).animate([{transform:'none'},{transform:'rotate(-2deg)'},{transform:'rotate(1.5deg)'},{transform:'none'}],{duration:260,delay:380})}
else if(k==='bijli'){state(!on);document.body.classList.toggle('andhera',on)}
else state(!on)}});

// The slip: ticks above and ticks on the slip are the same thing.
var send=$('.bhejo');
if(send){var base=send.href,boxes=$$('.slip [data-i]'),ticks=$$('.tick'),aur=$('#aur'),ghar=$('#ghar');
var write=function(){var l=boxes.filter(function(x){return x.checked}).map(function(x){return '- '+x.value}),t='Namaste '+$('h1').textContent+', mujhe ye chahiye:';
if(l.length)t+='\\n'+l.join('\\n');if(aur.value.trim())t+='\\n'+aur.value.trim();if(ghar.checked)t+='\\nGhar pe pahuncha dena.';
send.href=l.length||aur.value.trim()?base+(base.indexOf('?')<0?'?':'&')+'text='+encodeURIComponent(t):base;
ticks.forEach(function(b){var c=boxes[b.dataset.i].checked;b.setAttribute('aria-pressed',c);b.textContent=c?'Parchi me likh diya':'Parchi me likho'})};
ticks.forEach(function(b){b.onclick=function(){var x=boxes[b.dataset.i];x.checked=!x.checked;write()}});
$('.slip').addEventListener('input',write);$('.slip').onsubmit=function(e){e.preventDefault()};write()}

// The pipe: starts under the counter, crosses the wall between the goods and ends in the tap.
var svg=$('.pipe'),main=$('main'),goods=$$('.cheez'),wet,len=0,top0=0,topY=[];
function lay(){if(!goods.length)return;var W=main.clientWidth,H0=main.scrollHeight,o=main.getBoundingClientRect(),small=W<761,g=small?15:Math.max(34,(W-1180)/2+44),w=small?14:26;
var tap=$('[data-kaam=nal] svg'),pts=[[small?W*.5:W*.5,-4]],side=function(i){return i%2?W-g:g};
var h2=$('.saaman>h2').getBoundingClientRect(),y=h2.top-o.top-(small?46:64),end=goods.length-1;
goods.forEach(function(a,i){pts.push([pts[pts.length-1][0],y],[side(i),y]);var b=a.getBoundingClientRect();if(i<end)y=b.bottom-o.top-(small?66:84)});
if(tap){var i=goods.indexOf(tap.closest('.cheez')),r=tap.getBoundingClientRect();if(i===end){var ty=r.top-o.top+r.height*66/270;pts.push([side(i),ty],[i%2?r.right-6:r.left+6,ty])}else tap=null}
if(!tap)pts.push([side(end),y+60],[side(end)>W/2?W+40:-40,y+60]);
var R=small?16:30,d='M'+pts[0],joints='';
for(var n=1;n<pts.length-1;n++){var p=pts[n],a=pts[n-1],b=pts[n+1],da=Math.hypot(p[0]-a[0],p[1]-a[1]),db=Math.hypot(p[0]-b[0],p[1]-b[1]);if(!da||!db)continue;var q=Math.min(R,da/2,db/2),s=[p[0]+(a[0]-p[0])*q/da,p[1]+(a[1]-p[1])*q/da],e=[p[0]+(b[0]-p[0])*q/db,p[1]+(b[1]-p[1])*q/db];d+='L'+s+'Q'+p+' '+e;joints+='M'+s+'Q'+p+' '+e}
d+='L'+pts[pts.length-1];
svg.setAttribute('width',W);svg.setAttribute('height',H0);
svg.innerHTML='<path d="'+d+'" stroke="var(--ink)" stroke-width="'+(w+8)+'"/><path d="'+d+'" stroke="#e4ecef" stroke-width="'+w+'"/><path class="wet" d="'+d+'" stroke="var(--water)" stroke-width="'+(w-(small?5:10))+'"/><path d="'+joints+'" stroke="var(--ink)" stroke-width="'+(w+18)+'"/><path d="'+joints+'" stroke="#f0812b" stroke-width="'+(w+8)+'"/>';
svg.setAttribute('fill','none');wet=$('.wet',svg);len=wet.getTotalLength();topY=[];for(var s=0;s<=len;s+=40)topY.push(wet.getPointAtLength(s).y);wet.style.strokeDasharray=len+' '+len;flow()}
var at=0,goal=0,run=false;
function flow(){if(!wet)return;var line=innerHeight*.72-main.getBoundingClientRect().top,i=0;while(i<topY.length&&topY[i]<=line)i++;goal=still||i>=topY.length?len:i*40;if(still)at=goal;if(!run){run=true;step()}}
function step(){var gap=goal-at;at=Math.abs(gap)<1?goal:at+gap*.09;wet.style.strokeDashoffset=len-at;if(at!==goal)requestAnimationFrame(step);else run=false}
lay();addEventListener('scroll',flow,{passive:true});new ResizeObserver(lay).observe(main);document.fonts.ready.then(lay);`,
});
