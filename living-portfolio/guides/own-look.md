# A look made only for this person

The engine stays the same: facts from `profile.json`, safe links, pictures, phone and computer, the checks. Everything that can be **seen** is new. This is not a small change to one of the eight looks. If the result could be mistaken for one of them, start again.

`examples/own-look` in the repository shows how far you can go: a school leaver's portfolio that is a tiffin box. Another one, for a video maker, was an editing timeline: every project a clip, and a play button that runs the page like a film. Do not reuse them. Find what this person's hands do all day.

## 1. Find the idea

From step 1 you know how it should feel, a thing or place from their life, and what they hate. If you do not, ask now. If they said "you decide", take the thing from their facts.

**Turn facts into things.** This is the step that makes a page theirs. Go through their facts and ask of each: can a visitor count it, touch it, open it, fill it, move it?

| The person said | On the page |
|---|---|
| "300 cups of tea in one day" | 300 cups on a tray, the visitor pours them |
| "I trained 14 new nurses" | 14 boats that follow hers across the water |
| "Closing took 12 days, now 4" | A pen that rules 12 days, then 4, on ledger paper |
| "We sell pipes and paint" | A pipe that fills while you scroll, a tin that repaints the shop |
| "Free after 5, and at weekends" | Seven toes of an animal, one for each day |

These are taken. Find this person's own. Someone with "nothing to show" has more of these than they think: hours, books, people they look after, languages. Draw the exact number, never about that many.

Then check what the thing **means** to the reader. Lamps on water beside a hospital bed can mean mourning. If a symbol can be read sadly or rudely, take another.

Then offer **two or three ideas**, one or two sentences each. Every idea has: the main picture in people's heads, what moves and why, and the colours. The ideas must be truly different, not one idea in three colours. For example, for a radio repairer: "A radio dial. Turn it, and you tune from project to project." Let them choose or mix **before** you write code.

About websites that they send: take the feeling and the way it moves. Do not copy its text, pictures, code, characters or logo, and make the layout your own. Say this to them in one friendly sentence.

## 2. Write look.js in the person's folder

```js
Living.looks.push({
  id: 'radio', name: 'Radio', line: 'One sentence: what happens in it.',
  colours: [
    { id: 'red', name: 'Red', swatch: ['#c2182b', '#ffd84d'], vars: { bg: '#c2182b', ink: '#ffffff', card: '#ffd84d', cardi: '#3a0508' } },
  ],
  read: ['ink bg', 'cardi card'],            // text on background: checked in every colour
  fonts: ['Rubik'],                          // see engine/fonts.json for the names
  fontFiles: [],                             // or their own: { name: 'Mine', file: 'mine.woff2', weight: '400 800' }
  css: `body{background:var(--bg);color:var(--ink);font:400 1.1rem/1.55 Rubik,sans-serif}`,
  body(d, h) {
    const parts = {                          // leave out a part by making it empty
      about: h.text(d.about),
      projects: d.projects.map((p) => `<article>${h.shot(p)}<h3>${h.e(p.title)}</h3><div class="text">${h.text(p.about)}</div><p>${h.tags(p.tags).map(h.e).join(', ')}</p>${h.a(p.link, h.e(p.linkText) || 'Open')}</article>`).join(''),
      // also: carry, work, skills, education, certificates
    };
    return `<header>${h.photo(d)}<h1>${h.e(h.name(d))}</h1><p>${h.e(d.role)}</p></header>
<main>${h.arrange(d, parts, (key, title, html, i) => `<section><h2>${title}</h2>${html}</section>`)}</main>
<footer><h2>${h.closing(d, 'Say hello')}</h2>${h.contactLinks(d)}<p>${h.e(d.location)}</p>${h.credit(d)}</footer>`;
  },
  js: '(' + function (still) {
    if (still) return;
    // movement goes here, as normal code
  } + ')(still);',
});
```

Write `js` like this, as a real function. Inside a text with backticks every backslash must be doubled, and that goes wrong.

**A part of their own, drawn your way.** `h.arrange` draws every item of `sections` in a plain form. To make one part of the idea, draw it yourself where its key comes by. The key is `s-` and the `id`:

```js
${h.arrange(d, parts, (key, title, html) => {
  if (key === 's-nurses-i-trained') {
    const s = d.sections.find((x) => x.id === key);
    return `<section class="boats"><h2>${title}</h2><div class="text">${h.text(s.about)}</div>${s.items.map((x) => `<p>${h.e(x.title)}</p>`).join('')}</section>`;
  }
  return `<section><h2>${title}</h2>${html}</section>`;
})}
```

Take numbers out of the profile, or write them once at the top of `look.js` with a note, so that a later change in the text does not leave the drawing wrong.

| Helper | What it gives |
|---|---|
| `h.e(x)` | Text that is safe to put on the page. Use it for **everything** a person typed |
| `h.text(x)` | Paragraphs and lists |
| `h.a(url, inside, class)` | A safe link, or nothing |
| `h.shot(project)` | One picture (`.shot`), a row to swipe (`.strip`), or a video (`.play`) |
| `h.arrange(d, parts, draw)` | All parts in the right order with the right headings, also their own `sections` |
| `h.full(project)` | Every picture whole and as large as the screen (`figure.full`), upright or wide, on a phone too. Set the height with `--tall` |
| `h.contactLinks(d, class)` | All contact details as finished links: email, phone, WhatsApp, links. The phone only after a yes |
| `h.contacts(d)` | The same as a list of `{ label, url }`, new objects each time. Use one of the two, or every button appears twice |
| `h.wa(d, message)` | A WhatsApp address with a message already written, or nothing. For orders: the visitor ticks, and `js` writes the list into `?text=` |
| `h.photo(d, class)` | The portrait, or nothing |
| `h.name(d)`, `h.first(d)` | Full name, first word. **Not safe yet:** put `h.e()` around them |
| `h.title(d, key)`, `h.closing(d, words)` | A heading, the last heading. Already safe, no `h.e()` |
| `h.tags(text)`, `h.credit(d)` | Tags as a list, the small line at the end |

`d.carry`, `d.projects`, `d.work`, `d.education`, `d.certificates` and `d.skills` and `d.sections` are always lists, sometimes empty. `d.address`, `d.hours` and `d.map` are text.

## 3. Rules that make it good

- One strong idea. Everything around it is quiet
- The first screen says who this is and what they do, without scrolling or waiting
- Movement answers the visitor: a scroll, a press, a drag. Text must never wait for an animation
- Nothing important may be hidden. If parts open and close, add one button that opens everything
- It works with a finger, a mouse and the keyboard. When `still` is true, nothing moves and everything can be read
- A button or bar that stays on the screen must never cover text or pictures. Give it its own space
- Choose pictures from a film with care: no half-written titles, no frame in the middle of a change
- Do not work out picture addresses with `new URL` or `location`: some previews have no real address and the script stops. Use the picture's name as it is
- No photo? The colours come from the thing or place they named, at one hour of the day: a backwater at sunrise, a shop sign in the sun
- With a photo, the colours start there. Pick up the colour they wear, then add its neighbours and one deep dark. Never put a loud colour next to it only because it is bright
- Test the idea: take the words away. If what is left is coloured sections with pictures in them, it is still a normal portfolio. Build one place the visitor walks through, and give each project something of its own to do there
- Example: a video maker's fair. They sit in the ticket window, the film plays in a tent, the art styles ride a giant wheel, skills are balloons to pop. Do not reuse the fair
- The lower half must not turn into plain lists. Skills, study and certificates belong to the same world: labels on the shelf, stamps in the ledger
- **When the reader is strict** (a hospital, a bank, a head office): one scene carries the feeling, and the facts beside it are plain, complete and quick to scan. The first screen already has the job title and the most important proof
- **When someone applies for jobs:** the page must also print as a resume, one or two sheets. Put all screen rules for small widths into `@media screen and (max-width: ...)`, and hide the scenes in `@media print`
- **When someone wants customers:** give the visitor something useful to do that ends in a message: an order list, a date and a place to fill in
- **When pictures are the work:** they are the largest thing on every screen, never cut on a phone, and words stay out of their way. A wide picture on an upright phone: show it whole across the full width with the next one directly below, or let a press open it turned sideways in full screen. You may write your own `<img>` tags from `project.images` instead of the helpers, with `alt` text
- Nothing may be wider than the screen: use `100%`, not `100vw`, and put `overflow: clip` around a drawing that runs past the edge
- A background on `html` hides everything with a negative `z-index`. Put it on `body`, or use layers from 0 up
- Text that sits over a drawn scene needs a soft dark patch behind it
- It works at 390 pixels wide, with a very long name, with no photo and with one project
- Avoid what every AI makes: purple gradients, glass cards, three equal boxes with icons, a cream page with a thin serif, tiny capital labels above headings, everything fading in from below
- Two or three colour sets, so that they still have a choice
- Load nothing from other websites

## 4. Build and check

```
node SKILL/build.mjs <folder>            their own look is used by itself
node SKILL/build.mjs <folder> --choose   their look beside the eight ready ones
node SKILL/build.mjs <folder> --odd      a very long name, almost nothing, only a name
node SKILL/camera.mjs <folder>/site/index.html <folder>/pictures --all --press --print
node SKILL/camera.mjs <folder>/site/index.html <folder>/pictures-still --all --still
node SKILL/camera.mjs <folder>/odd/long.html <folder>/pictures-long
node SKILL/camera.mjs <folder>/odd/few.html <folder>/pictures-few
node SKILL/camera.mjs <folder>/odd/name.html <folder>/pictures-name
```

The build stops if the look is unsafe or broken, and names facts that did not reach the page and text that is hard to read. Fix all of it. Leave out `--print` if nobody would print the page. `--press` takes its picture 0.7 seconds after a press, so a slow movement may still be on its way. Then look at every picture yourself, change what is weak and take them again. Your first version is almost never the best one. Before you show it, name the weakest screen and make it better once more.
