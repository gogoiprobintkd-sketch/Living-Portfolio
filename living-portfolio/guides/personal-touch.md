# One thing that is only theirs

The look gives a strong base. One personal detail makes people remember it. Find it in what they told you, not in a list of effects.

| They said | You could make |
|---|---|
| "I film street food" | Steam that rises from the first project and clears when touched |
| "I taught maths for 7 years" | A sum on the page that solves itself when you press it |
| "I fix old radios" | A dial that tunes between projects |
| "My app runs the hostel laundry queue" | A tiny working queue that the visitor can join |

Offer one idea in one sentence with the plan. If they are in a hurry, build it and tell them that it can go. Put it with the first project, where everyone sees it, and let it do something by itself once before anyone presses it.

Example: someone set up 12 computers and the Wi-Fi for a school. Twelve small screens and one switch: press it, and they come online one after the other.

## Rules

- One idea only. It must not cover text or slow down reading.
- Put styles in `own.css` and script in `own.js` in the person's folder. Both are added at the end of the page.
- Start `own.js` with a function so that it does not disturb the look: `(() => { ... })();`
- Create new elements with `document.createElement`, and put text in with `textContent`.
- Use the look's own colours, for example `var(--ink)` and `var(--bg)`. See the `vars` in `SKILL/engine/looks/<look>.js`.
- Everything must work with touch and with the keyboard, not only with a mouse.
- Respect people who turn off motion: `if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;` before you move anything.
- Do not load scripts, fonts or trackers from other websites.
- Take pictures again afterwards. If it looks worse, remove it.

If they want a layout that no look can give, do not bend a ready look. Make a new one: `own-look.md`.
