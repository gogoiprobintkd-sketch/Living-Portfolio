# profile.json

Only `name` is needed. Leave out every other field that the person does not have.

```json
{
  "kind": "student | creator | jobseeker | switcher | business",
  "name": "Neha Pillai",
  "role": "One line about what they do or want to do",
  "about": "Two to four short sentences.\nA new line starts a new paragraph.",
  "location": "City only",
  "email": "name@mail.com",
  "phone": "+91 ...",
  "showPhone": false,
  "whatsapp": false,
  "address": "Only for a shop or studio\nOpposite the bank",
  "map": "https://maps.google.com/...",
  "hours": "8 in the morning to 8:30 in the evening\nFriday closed from 1 to 2:30",
  "photo": "photo.jpg",
  "links": [{ "label": "GitHub", "url": "https://..." }],
  "skills": ["Excel", "SQL"],
  "carry": [{ "title": "Explaining numbers", "about": "What they bring from the old career" }],
  "projects": [{
    "title": "Bus delay map",
    "about": "What it does and for whom.\n- Lines with a dash become a list",
    "tags": "SQL, Power BI",
    "link": "https://...",
    "linkText": "Open the map",
    "image": "bus.png",
    "images": ["bus-2.png", "bus-3.png"],
    "video": "https://youtu.be/..."
  }],
  "work": [{ "title": "Job title", "place": "Company", "dates": "2019 to 2026", "about": "- What they did" }],
  "education": [{ "title": "Degree", "place": "College", "dates": "2015 to 2018" }],
  "certificates": [{ "title": "Name", "by": "Who gave it", "dates": "2025", "link": "https://..." }],
  "sections": [{
    "id": "services",
    "title": "What I can take over",
    "about": "One line before the list, if needed",
    "items": [{ "title": "Monthly report", "about": "What they get", "note": "Small line below, such as a price or a name", "link": "https://...", "linkText": "See one", "image": "report.png" }]
  }],
  "titles": { "projects": "Reports I made", "work": "Where I worked" },
  "order": ["about", "projects", "services", "work"],
  "closing": "Tell me what you want to count",
  "lang": "en",
  "look": "safar",
  "colour": "express",
  "credit": true
}
```

- `kind` decides the usual order of the page. Creators lead with work, career switchers with what they bring. For any other profession take the closest one, then set `order` and `titles`.
- `business` is for a shop, a workshop, a restaurant. `projects` are then the things they sell. `address` and `hours` become a part of their own, "Where and when", with the `id` `visit`. Its heading is `titles.visit`. `whatsapp: true` makes a WhatsApp button from the phone number. The number needs its country (`+91 ...`) and `showPhone: true`.
- `order` names the parts that come first, in your order. Parts you do not name follow after them. The parts are `about` `carry` `projects` `work` `skills` `education` `certificates`, and the `id` of each section.
- `sections` are parts of their own: services, prices, kind words, shows, hours. Up to 8. Without an `id`, the title is used: "Kind words" becomes `kind-words`.
- If the page is not in English, set `titles` for every part and `closing`. Otherwise English headings appear.
- `titles` changes any heading. `closing` is the last heading, above the contact details. The looks `poster`, `raat`, `darwaza` and `udaan` show `about` as large text without its heading.
- `images` makes a row of pictures to swipe. Good for photographers and before-and-after.
- In the look `raat`, a star shows the projects whose text or `tags` contain that skill. Use the same spelling in both places.
- Pictures are PNG, JPG, WebP, GIF or AVIF files in the same folder, best under 500 KB. Use only pictures the person owns or may use.
- `credit` is the small "Made with Living Portfolio" line at the end. Set it to `false` if they do not want it.

| Look | Colours |
|---|---|
| `darwaza` | `gulaabi` `jaipur` `samundar` `jungle` |
| `udaan` | `subah` `shaam` `barsaat` `chaandni` |
| `saaf` | `cobalt` `plum` `teal` `night` |
| `raat` | `violet` `emerald` `ruby` `sapphire` |
| `poster` | `mela` `mango` `electric` `peacock` |
| `khidki` | `sunset` `tea` `moon` `candy` |
| `safar` | `express` `rajdhani` `hills` `night` |
| `bunai` | `gamosa` `neel` `muga` `pahari` |
