---
status: Report, 6 Dec 2026. Step 3 of the time band bench, built on `6e933071` (step 2 committed as `03f747ed` and pushed), on the branch `time-band-step-3`. Checked in the pane at 1,024 × 768, 768 × 1,024 and 1,180 × 820 with a mouse. NOT checked with real taps on the simulator: the device access request went unanswered. Reported first, as the prompt asks; COMMITTED and PUSHED on Michael's word, "I think you can commit and push", 6 Dec (`5639dfcd`) (given from the iPad, before the simulator taps were run).
role: What step 3 built (`experiments/time-band.html`, `stories/band-life.json` as a tree, the composers' colours), the store's answer for each of the sketch's nineteen events, a comparison of fourteen kinds' dates with the Paleobiology Database, every place I chose, and what the checks found.
related: Prompt-Build-Time-Band-Bench-03.md (Michael's prompt, as it arrived), Worknote-Time-Band-03.md (what Michael ruled and why), Sketches-2026-12-06/focus-and-roll-05.html (the sketch built here), Report-Time-Band-Bench-02.md (step 2)
updated: 2026-12-06
---

# Report: the time band bench, step 3 (6 Dec 2026)

![[Time-Band-Bench-03-Dec06/01-arrival-1024.jpg]]

*The arrival, 1,024 × 768: Evidence of life, 720 Ma to now, Animals open, the handle on First trilobites.*

## The answer first

- **The sketch is on the bench.** Kinds form a tree. Each is named once, with a ribbon for each place it lived. A triangle opens a kind in place. A tap reads; a second tap focuses, and the ancestors become a line of words. Pins sit above a dotted rule. The band has a fixed height and rolls. All of it runs on the store's events.
- **The composers work under the same gestures.** Tap, tap again, pin, roll, back and the opening view all work. They have the period tiles' colours now.
- **One of the sketch's nineteen events is missing from the store: *Bone*.** It is in the pool inbox. The other eighteen are tied to their kinds by the store's ids.
- **The Paleobiology Database was reached for all fourteen groups** (table below). Most of the band's beginnings are later than the oldest fossils on record. Some are 15 to 90 million years later. The worst is Duckbills, but its oldest record is one doubtful find. Plated and Allosaurs end tens of millions of years too early.
- **Not done: real taps on the simulator.** The iPad's access request went unanswered while you were away. The triangle and the name are measured below, from the page's own touch test. Whether a finger can tell them apart is still untested.
- **Committed and pushed on your word**, with only this step's files and this step's hunk of MANIFEST.md. The lab page and the shared scripts are unchanged.

## Against the reports

Step 2 was committed (`03f747ed`) and pushed before I began. I found nothing in the prompt that disagrees with Report 02.

There is one thing in the checkout to know before committing. `cw-deploys/MANIFEST.md` already held an uncommitted change before this step: the 16 Oct clear-out entry, beside the deletions of the retired experiments. My step 3 entry goes into the same file. At the commit I staged **only this step's hunk** of MANIFEST.md, as the 18 Oct session did, and left the clear-out for its own commit.

## What was built

### The data: `stories/band-life.json` as a tree

It has 46 kinds, carried from the sketch's TREE as they are. Every record is `checked: false`, and no date is corrected (66.04 and 251.9 stay as the sketch wrote them).

The header keeps its form: `_about`, `version`, `band`. The `band` holds `id`, `name` (Evidence of life), `root` (Life), `from` 720, `to` 0, `unit`, `colourBy: "place"`, the three colours and `opening` (Animals open, the handle on `first-trilobites`).

**The shape I chose.** `kinds` is a list. Each kind has:

- `id` and `label`;
- `ribbons`, a list of `{ place, from, to, goesOn?, faint?, faintBefore? }`;
- `events`, a list of store ids;
- `checked`;
- `kinds` again, for its children.

A flat list is this tree with no `kinds`. The composers could move to the same shape by turning each life into a kind with one ribbon whose `place` is its country. I have not moved them; their file only changed colour. The page reads both files into the same nodes.

### The page

The step 2 code for lanes, things and the parent strip is gone. In its place is the sketch's layout, drawRow and pointer handling, ported and adapted to the bench's arrows, panels, Earth and line.

- **Rows.** There is one row per kind, earliest at the top at every level. A row is as tall as its ribbons need (15, 24 or 33 px). The ribbon for the place the handle's year falls in is 8 px thick; the others are 4 px.
- **Opening.** The triangle sits in the gap in the ribbon, just left of the name. An open kind becomes a heading: hairlines, the name upright in the page's ink, and a bracket line down the left in the kind's first colour. Several kinds may be open at once. A kind with nothing in the years on view takes no row.
- **Focus.** A second tap on the same name widens the band to the kind's span and opens it. Everything else is hidden except its children and the pins. The ancestors become a line of words in italic above the band. A word steps the focus out; *Life* returns to everything at the opening span. *back* restores the span, the rows, the roll and the reading together.
- **Pins.** A kind's panel says *pin*, or *unpin* once pinned. A pinned kind sits above a dotted rule with a copper dot in place of a triangle. It does not open, and it survives the opening view. Pins are kept per band, and only until the page is reloaded.
- **Rolling.** The band has a fixed height. A drag up or down, a wheel, or two fingers rolls it. A heading sticks while its children are in view. A faded edge with *more above* or *more below* shows when there is more. Opening a kind with its triangle rolls the band to bring the group near the middle.
- **Marking a stretch.** The first 5 px of a mouse drag decide what it means (8 px for a finger): sideways marks a stretch, up or down rolls.
- **The key.** It reads *lived in the ocean, on land, in the air, hard to date*. Each place is a button: a tap picks that place out and dims the other two, and a second tap lets it go.
- **Words.**
  - Over a billion years in view, every date is in Ga (3.5 Ga, 0.52 Ga), except anything under 5 Ma.
  - Beside the Earth: the span, the year on the line, and, when focused, *Showing only Dinosaurs and where it came from.*
  - *close all* and *the opening view* sit in a row just above the band, and *back* joins them when there is something to undo.
  - How this works carries the sketch's gestures table.
- **The composers** take the period tiles' colours:
  - Italy `#1a6a2a`, England `#a83018`, Germany `#c8a800`
  - Austria `#c84878`, France `#1a4a9a`, Poland `#2a8a8a`
  - Hungary `#6e4a7e`, Russia `#c86820`, Bohemia `#8a6018`

  They open on Don Giovanni, 1787, as before.
- `CW_VERSION` is `2026-12-06 6e93307 · time-band step 3`.

## The sketch's nineteen events, against the store

| The sketch's event | In the store as | Notes |
|---|---|---|
| Oxygen in the air | `oxygen-in-the-air` | The store's label is *Oxygen alone* |
| A nucleus | `cells-with-nuclei` | Store 1,640 Ma; the sketch says 1,800 |
| Snowball one | `snowball-one` | |
| The thaw | `the-thaw` | |
| First trilobites | `first-trilobites` | |
| Plants ashore | `plants-ashore` | |
| **Bone** (460) | **missing** | Asked for in `Pool-Inbox.md` |
| Jaws | `jaws` | Not tied to a kind (see below) |
| Animals ashore | `animals-ashore` | |
| Forests | `forests` | |
| Fish walk ashore (375) | `tiktaalik` (375), `acanthostega` (365) | Two store events cover it |
| Eggs laid on land | `land-egg` | |
| Great Dying | `the-great-dying` | |
| First dinosaurs | `dinosaurs` | |
| Dinosaurs take to the air (150) | `archaeopteryx` (149) | |
| Flowers | `flowers` | The store says *Oldest flowers* |
| The asteroid | `the-asteroid` | |
| Mammals return to the sea | `pakicetus` (49) | |
| Homo sapiens | `homo-sapiens` (0.315) | |

The line still shows the store's events, chosen as in step 2. None of the sketch's bare labels is on it.

**Ties.** A tapped or focused kind's own events show in copper. Each kind is tied to the store's events for its beginning, crossings and end:

- Cells and Bacteria: stromatolites. Light eaters: cyanobacteria. Cells with a nucleus: cells-with-nuclei. Quilted: Mistaken Point and *animals kept*.
- Plants and Seaweeds: Bangiomorpha. Plants and Mosses: plants ashore. Flowers: flowers.
- Animals: animals ashore. Shells: bites and shells, animals ashore. Ammonites: the asteroid.
- Joints: first trilobites, animals ashore. Trilobites: first trilobites, the Great Dying. Sea scorpions: the Great Dying. Millipedes: animals ashore.
- Backbones: Tiktaalik, Acanthostega. Amphibians: Acanthostega. Reptiles: the land egg, the asteroid.
- Dinosaurs: dinosaurs, Archaeopteryx, the asteroid. Birds: Archaeopteryx. Each dinosaur family that reaches 66 Ma: the asteroid.
- Mammals: Pakicetus.

*Jaws* is left untied. It belongs to a kind the tree does not have (jawed fish), and tying it to Backbones would light it for every backbone.

## Part B: the band's dates against the Paleobiology Database

**What these numbers are.** They are the oldest and youngest fossils of each group in the database, each given as the span of the rock layer it was found in. They are not when a kind began or ended. A kind is always older than its oldest fossil, often by a lot. A kind can also outlast its youngest fossil. Records also contain mistakes, and two are marked below.

Fetched 6 Dec 2026, 18:37 UTC, one request per group (`data1.2/taxa/single.json?show=app,attr&vocab=pbdb`). Saved in `Time-Band-Bench-03-Dec06/pbdb/` with a README.

Credit, as the lab gives it in `ancient-seas.html`: *Finds: the Paleobiology Database, paleobiodb.org* (CC BY 4.0).

All fourteen groups resolved under the names the chat suggested, so I corrected none.

| Kind | Group | Band (Ma) | Oldest on record (Ma) | Youngest on record (Ma) | Band minus database: start / end |
|---|---|---|---|---|---|
| Long-necks | Sauropodomorpha | 228 – 66.04 | 247 – 241.5 | 72.2 – 66 | 19 later / about right |
| Plated | Stegosauria | 169 – 113 | 184.2 – 174.7 | 72.2 – 66 | 15 later / **47 too early** |
| Armoured | Ankylosauria | 167 – 66.04 | 192.9 – 184.2 | 66 | 26 later / about right |
| Tyrants | Tyrannosauroidea | 167 – 66.04 | 174.7 – 168.2 | 66 | 8 later / about right |
| Allosaurs | Allosauroidea | 165 – 93 | 180.4 – 168.6 | 66 | 15 later / **27 too early** |
| Horned | Ceratopsia | 161 – 66.04 | 161.5 – 154.8 | 66 | about right / about right |
| Sickle | Dromaeosauridae | 135 – 66.04 | 184.2 – 170.9 | 72.2 – 61.7 | **49 later** / about right |
| Spinosaurs | Spinosauridae | 130 – 94 | 168.2 – 165.3 | 83.6 – 66 | **38 later** / **28 too early** |
| Duckbills | Hadrosauridae | 86 – 66.04 | 174.7 – 168.2 | 66 | **89 later**, resting on one doubtful record / about right |
| Domeheads | Pachycephalosauria | 85 – 66.04 | 119.6 – 100.5 | 66 | **35 later** / about right |
| Trilobites | Trilobita | 521 – 251.9 | 538.8 – 521 | 254.1 – 251.9 | 18 later / right |
| Ammonites | Ammonoidea | 409 – 66.04 | 419.6 – 410.6 | 66 – 56 | 11 later / about right |
| Sea scorpions | Eurypterida | 467 – 251.9 | 469.4 – 458.2 | 251.9 | 2 later / right |
| Plate-skins | Placodermi | 439 – 359 | 438.6 – 432.9 | 205.7 – 201.4, one bad record | right / the database's 201 is an error; 359 stands |

**Notes from the fetch.**

- The database flags Dromaeosauridae, Ammonoidea and Placodermi as living today. The flag comes from mis-marked smaller names inside each group; none of them is alive.
- The 49 to 89 million year gaps (Sickle, Duckbills, Spinosaurs, Domeheads) are big enough that a ten-year-old with a fossil book would notice.
- The early ends of Plated and Allosaurs mean their ribbons stop well before the asteroid when the record says they nearly reached it.

Nothing on the page or in `band-life.json` was changed for any of this.

## The checks

| # | What | Picture |
|---|---|---|
| 1 | The arrival: Evidence of life, 720 Ma to now, Animals open, the handle on First trilobites | `01-arrival-1024.jpg`, `24-arrival-768x1024.jpg`, `27-arrival-1180x820-ipad-air-landscape.jpg` |
| 2 | Backbones opened by its triangle, rolling to show it; heading, bracket, triangle | `02-backbones-opened-1024.jpg`, `25-backbones-opened-768x1024.jpg` |
| 3 | Rolled by a drag, a heading stuck, *more above* and *more below* | `03-dinosaurs-opened-rolled-1024.jpg`, `04-rolled-by-drag-heading-stuck-1024.jpg`, `26-dinosaurs-opened-rolled-768x1024.jpg` |
| 4 | Dinosaurs tapped, then again: focus, the line of words, the green ribbons ending together at the asteroid, the ochre going on | `05-dinosaurs-tapped-1024.jpg`, `06-dinosaurs-focused-1024.jpg` |
| 5 | Backbones from the line of words; then *back*, twice | `07-…`, `08-back-once-1024.jpg`, `09-back-twice-1024.jpg` |
| 6 | Sharks pinned, then Dinosaurs focused: the two alone on one scale | `10-sharks-pinned-dinosaurs-focused-1024.jpg` |
| 7 | Cells focused: 3.5 Ga, every date in Ga | `11-cells-focused-ga-1024.jpg` |
| 8 | A sideways drag marks, a tap widens; an up or down drag from the same spot rolls | `12-…`, `13-…`, `14-updown-drag-rolls-1024.jpg` |
| 9 | *on land* tapped in the key | `15-key-on-land-1024.jpg` |
| 10 | *close all*; the opening view with a pin surviving | `16-close-all-1024.jpg`, `17-opening-view-pin-survives-1024.jpg` |
| 11 | How this works with the gestures | `18-how-this-works-1024.jpg` |
| 12 | The composers at 1787 in their new colours; Mozart tapped, focused, pinned (then *back*) | `19-…` to `22-…` |
| 13 | The lab's own page, unchanged | `23-time-lab-unchanged-1024.jpg` |

- All of these are mouse clicks in the pane. The ones at 1,024 × 768 serve as both the Mac and the iPad on its side; 768 × 1,024 is the iPad upright, and 1,180 × 820 is an iPad Air on its side.
- The lab page opens with no console errors. `git diff` of `experiments/time-lab.html` and `js/` is empty.
- `tools/check-deploys.sh` reports nothing against the page. It shows the same two errors as at step 2, both on another session's dragon benches (no stamp), and two warnings that are not this step's.

**Not done.** I have not checked anything with real taps on the simulator, including the triangle against the name. The iPad Air's access request went unanswered. Grant it in the app's simulator panel and I can run that check.

### The triangle and the name, measured

At 1,024 × 768, iPad points equal these pixels. I scanned each row across its middle with the page's own touch hit test:

| Target | Width | Height |
|---|---|---|
| The triangle | **20 px**: from 14 px left of the triangle to halfway to the name | the row's height: **15 px** on a heading, **24** for a two-ribbon row, **33** for three |
| The name | from that halfway point to 4 px past the name's end | the row's height |

- The ribbon left of the triangle also reads the kind, so a tap a little left of the triangle reads instead of opening.
- A finger snaps to the nearest name or triangle within 10 px. A mouse needs to be inside.
- The boundary between the two is clean: there is no point where both answer.

Apple's smallest comfortable target is 44 × 44 points. The triangle is under half that wide, and a heading's triangle is 15 px tall. My guess, untested: a finger aimed at the triangle will often read the kind instead.

That miss has a cost. A first miss reads the kind. A second miss on the same name *focuses* it, which is a bigger change than she meant. *back* undoes it.

A cheap remedy is to widen the triangle's target leftward into the ribbon gap, to about 32 px. Nothing there but ribbon, which only reads. I have not made the change, because it should follow a real finger test.

## Band height at each size

The sketch's rule: the space below the band's top, less 190 px for the line, key and credit, clamped to 200 to 400 px.

| Size (pane) | Band height |
|---|---|
| 1,024 × 768 (Mac; iPad on its side) | **316 px** |
| 1,180 × 820 (iPad Air on its side) | **368 px** |
| 768 × 1,024 (iPad upright) | **400 px**, the cap |

In Safari on a real iPad, the browser's own bars take 50 to 70 px, so the height will be smaller there.

At the opening, the rows take about 150 px, so most of the band is empty at every size. The arrows sit halfway down the band, well below the rows (see `24-arrival-768x1024.jpg`). This is the fixed height working as designed: the line never moves.

## Every place I chose

1. **The shape of `band-life.json`:** a `kinds` tree as above, so the composers' flat list can take the same shape.
2. **The parent strip is dropped.** It drew the parent's span above the band. Above a band that rolls and has a line of words, it said the same thing twice.
3. **The commands' place:** a row of italic words just above the band, on the left: *close all*, *the opening view*, then *back* last, appearing only when there is something to undo.
4. **A tap on a ribbon reads its kind**, as a tap on the name does (the bench's way at step 2). Only a name or ribbon tapped twice focuses.
5. **The thick ribbon is 8 px and the thin 4 px**, with 9 px between ribbons in a row (the sketch's).
6. **Brackets sit in the left gutter.** Where a kind began before the band's left edge, its line passes behind the left arrow (the sketch's rule).
7. **The stuck heading** is drawn under the *more above* fade, so it is a little paler than the page's ink while stuck (`26-…`). It is upright and not italic.
8. **The composers lose their count too.** The prompt dropped the count for Life, and one rule for both bands seemed right. Their wars and other wider-world events stay at the bottom of the line, as at step 2.
9. **Jaws is untied** (see above).
10. **The focus phrase** for a kind with no parent (a composer, or Cells) is just *Showing only Mozart.*
11. **The drag decision:** 5 px for a mouse and 8 px for a finger before a drag counts as one. Within that, it is a tap.
12. **Wheel rolling** takes the wheel only while the band can roll further, so the page scrolls once the band is at its end.
13. **The opening view** resets the opened kinds, the focus, the roll, a picked place in the key, *back*'s history and the reading. Pins stay.
14. **`pushHist` records the target span while a glide is running**, so *back* never returns to a span halfway through a glide.
15. **The PBDB credit** follows `ancient-seas.html`.

## Needs Michael's eye

1. **Names not yet ruled.** They are built as the sketch has them: *Plate-skins*, *Clams and snails*, the children of *Cells* (Bacteria, Light eaters, Cells with a nucleus, Quilted) and of *Plants* (Seaweeds, Mosses, Ferns, Conifers, Flowers).
2. **The missing event:** *Bone*, about 460 Ma. It is in `Pool-Inbox.md`.
3. **The band's height:** 316 px at 1,024 × 768, 368 at 1,180 × 820 and 400 at 768 × 1,024. There is a lot of empty band at the opening.
4. **The triangle against the name under a finger.** It is untested on the simulator. The targets are 20 px and the name's width, at the row's height (15 to 33 px), under half Apple's 44 points. Two misses on the triangle focus the kind. Should the triangle's target grow leftward to about 32 px?
5. **Words I drafted:**
   - *Showing only Dinosaurs and where it came from.* (and *Showing only Mozart.* where there is no parent)
   - *The year on the line is 521 Ma.*
   - *(hard to date before 2.7 Ga)* in a ribbon line
   - *more above* / *more below*
   - How this works: two paragraphs above the gestures, and one after them about *close all*, *the opening view* and *Show*
   - One row added to the sketch's table: *Drag an arrow — Shows more years or fewer.*
   - The key's *lived* before the places
6. **Every choice above**, in particular: the parent strip dropped, a ribbon tap reading, the commands' row, and the stuck heading under the fade.
7. **The PBDB gaps.** In particular Duckbills (86 against 175 Ma, though that oldest record is doubtful), Sickle (135 against 184), and the early ends of Plated and Allosaurs. The page still carries the sketch's dates, as asked.

## The files

- Changed:
  - `cw-deploys/experiments/time-band.html`
  - `cw-deploys/stories/band-life.json` (rewritten as a tree)
  - `cw-deploys/stories/band-composers.json` (colours, version, one sentence in `_about`)
- To change at commit: `cw-deploys/MANIFEST.md` (this step's hunk only) and `CWVault/00-BOARD.md`.
- New:
  - `CWVault/claude/Archive/Prompt-Build-Time-Band-Bench-03.md` (the prompt, as it arrived)
  - this report
  - `CWVault/Archive/Reports/Time-Band-Bench-03-Dec06/` (27 pictures, and `pbdb/` with 14 JSON files and a README)
- Appended: `CWVault/claude/Pool-Inbox.md` (the Bone question).
- Not touched: `experiments/time-lab.html` and everything in `js/`.
