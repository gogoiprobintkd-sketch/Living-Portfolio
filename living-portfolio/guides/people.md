# Different people, different portfolios

Find the row that is closest. It is a start, not a rule: the person knows their field better. If their work is not here, ask: "When someone decides to choose you, what do they look at first?" Put that first.

`kind` sets the usual order. `order`, `titles` and `sections` in `profile.json` change it.

| Who | What people look for | Lead with | Extra sections | How to prove it |
|---|---|---|---|---|
| **Just finished school** | Can I trust you, and when are you free? | A line with the job and the hours, then things they ran or helped with | "When I can work" | Family shop, tuition for neighbours, school events, a team |
| **College student** | Can you learn and finish things? | Two or three projects | Clubs, events | Working links, what they did in a group |
| **Job seeker** | Have you done this job before? | Latest job and one result | None needed | One result for each job that they can explain |
| **Switching careers** | Why should I take the risk? | What the old work gives to the new | None needed | A project in the new field |
| **Office professional, manager, finance** | What got better because of you? | One before-and-after with a number, that the visitor can try | "What I bring to the next job" | Their own part, the steps, a number they may show |
| **Photographer** | Do I like these pictures? | The pictures, as large as the screen. Three to five series, or only the 8 to 12 best | "Prices" or "How a shoot works", "Kind words" | The pictures. Very few words |
| **Video editor, filmmaker** | Can I watch something now? | One showreel, then full pieces in `video` | "What I edit", "How long it takes" | Say which part was theirs: edit, camera, sound |
| **Content creator** | Who watches, and does it fit my brand? | Three best pieces | "Who watches", "Brands I worked with", "Work with me" | Real numbers from their own analytics, with the date |
| **Marketer** | Did it bring results? | Two or three campaigns: goal, what they did, result | "What I can take over", "Tools" | Numbers with time and budget: "in 3 months, with ₹20,000". Ask if the client allows it |
| **Designer** | How do you think? | Three case studies | "How I work" | Before and after, early sketches, what they threw away |
| **Developer, AI builder** | Does it work? | Things you can open and try | "How it is built" | Live link, code link, one hard problem they solved |
| **Writer** | Can I read something? | Three pieces with the first lines visible | "What I write about" | Links, the name of the publication |
| **Teacher, trainer, coach** | Will my child or team understand? | How they explain one hard thing | "Classes and times", "Kind words" | A lesson, a worksheet, a short video |
| **Architect, interior, craft** | Is it well made, and what does it cost? | Finished work in `images` | "How we begin", "Materials" | Place, size, year, their part |
| **Singer, actor, dancer** | Can I see you perform? | One video | "Shows", "What I can play" | Clips, dates, stages |
| **Shop, workshop, restaurant** | Do they have it, are they open, how do I order? | What they sell, where, and a button to order | "What we promise", an order list for WhatsApp, `address` and `hours` | Since when, exchange, delivery, photos of the shop |
| **Freelancer, services** | What do you do, what does it cost, how do I start? | Services | "Services", "Prices", "Kind words" | Finished jobs, real words from clients who agreed |
| **Researcher** | What did you find? | One question in plain words | "Papers", "Talks" | Links to the papers |
| **Nurse, health worker** | Are you qualified and calm? | Unit, years, registration and tests, all on the first screen | "Registration" with its stage, "What I taught" | Board, tests with years, nurses they trained. Never anything about a patient |

## Pictures that come without a story

Open each one. Sort them so that neighbours differ: near and far, dark and bright, a face and a place. The first and the last are the strongest. Without names from the person, a caption says only what everyone can see ("Torches under the moon"), or there is none. Never invent a place, a couple or a date.

## How this looks in profile.json

A wedding photographer:

```json
{
  "kind": "creator",
  "role": "I photograph small weddings, mostly outdoors",
  "titles": { "projects": "Weddings", "about": "About me" },
  "order": ["projects", "how-a-shoot-works", "kind-words", "about"],
  "projects": [{ "title": "Meera and Joy, by the river", "about": "Two hours before sunset, thirty guests.", "images": ["1.jpg", "2.jpg", "3.jpg"] }],
  "sections": [
    { "title": "How a shoot works", "items": [{ "title": "We talk first", "about": "I ask what you do not want." }] },
    { "title": "Kind words", "items": [{ "about": "What a real client wrote", "note": "Client's name, with their yes" }] }
  ],
  "closing": "Tell me your date"
}
```
