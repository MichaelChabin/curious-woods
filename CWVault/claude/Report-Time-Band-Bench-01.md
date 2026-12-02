---
status: Report, 1 Dec 2026. Step 1 of the time band bench, a new page, built on `8486d069`. Checked in the pane at 1,024 × 768 and 768 × 1,024 (mouse, and synthetic touch), and on the iPad Air simulator (iOS 18.2, Safari, real taps and drags) upright and on its side. Reported first, as the prompt asks; COMMITTED on Michael's word, 2 Dec (`58e83720`), with the chat's worknote and sketches; PUSHED on his word, "Push it", 2 Dec.
role: What step 1 built (`experiments/time-band.html` and `stories/band-composers.json`), every place I chose where the prompt left a choice, what the check found, and what it would take to open The World from this page.
related: Prompt-Build-Time-Band-Bench-01.md (Michael's prompt, as it arrived), Worknote-Time-Band-01.md (the design, and whose word each part is), Sketches-2026-12-01/composers-select-expand.html (the behaviour, and the composers' data), Report-Time-Lab-Bench-13.md (the lab as it stands)
updated: 2026-12-01
---

# Report: the time band bench, step 1 (1 Dec 2026)

![[Time-Band-Bench-01-Dec01/15-composers-1750-to-1830-napoleonic-wars-in-band.jpg]]

*The composers expanded to 1750 to 1830, the handle at 1787: Haydn, 55, Mozart, 31, Beethoven, 17 lit; everyone else dimmed with their names kept; the Napoleonic wars have left the line for the band's last lane.*

## The answer first

The band and the line work as one object on the real page. The two things that make it read as one are the shared ends (the band's ends stand exactly over the line's ends, and the arrows moved up to the band) and the hairline from the handle straight up through the band. Reading down from a life to what struck it works: at 1787, Don Giovanni sits under Mozart, 31.

Three things want your eye before anything else (all under *Needs Michael's eye*):

1. **At the opening span no arrow shows**, since the prompt shows an arrow only where there is room to grow, and both bands open at both limits. Until she has expanded once, the arrows are not there.
2. **The line often holds fewer than ten marks** even where the store has far more events in view: the lab drops a mark within 3 px of another, and many events share a pixel (the 176 events of the last 66 million years are nearly all in the last 12,000 years, at the right end).
3. **A panel is tall**, so I made room for it beside the Earth: the band starts about 206 px down the page, whatever is beside the Earth.

## Against the reports

Nothing in the prompt disagrees with what Report 13 and the lab's source say the lab does. Two notes:

- *The lab's own periods for this span* are, since step 12, the Time Machine's tree: the fifteen periods of Complex life (Soft bodies to Ice), in the tree's colours with the lab's three changes (First dinosaurs, Heat, Cooling). That is what the band shows.
- The lab's arrows always show; this page shows one only where there is room to grow, as the prompt asks.

`experiments/time-lab.html` and every shared script are unchanged (`git diff` empty). The lab opened in the pane on `?w=1` with no console errors.

## What was built

- **`cw-deploys/experiments/time-band.html`** (new). The page standard: doctype, charset, viewport, the Time Machine's icon from `art/icons/`, and `CW_VERSION = '2026-12-01 8486d06 · time-band step 1'`. `tools/check-deploys.sh` reports nothing against it; its two errors are the two dragon benches under `experiments/simple_rules/`, another session's, as before.
- **`cw-deploys/stories/band-composers.json`** (new). The sketch's three lists, `C`, `D` and `E`, taken whole by a script from the sketch's own source: 22 lives, 4 things that lasted, 33 events. Every record carries `checked: false`, as the store marks an unchecked event; Byrd has `bornAbout: true`. In the store's form as far as it fits: `id`, `label`, `year`, a `summary` opening on its date (`1787. Mozart's Don Giovanni is first performed, in Prague.`), `weight` (rank 1 is weight 3, rank 2 weight 2), `yearAbout` and `precision` where the sketch said *About now*. Two things are not the store's: `strand` (*music* or *world*), since the store has no field for it and its `kind` is a closed list; and no `ma`, which the page works out from the year so the file never goes stale. The band's colours by country are in the file too.
- Nothing else under `cw-deploys/`. The page is not listed in `experiments/index.html` (another session has uncommitted changes there, and the prompt did not ask).

## The page, top to bottom

- **The small Earth**, in a box of **180 × 169 px**. The lab's Time view box at 1,024 × 768 is 808 × 507 with the Earth filling its height; a third of that height is 169. The box is smaller, not the Earth shrunk in a big box. It is the lab's Earth as it now stands (`earth.js` and `scene.js` at the lab's versions, the shallow seas at the lab's strength, one sea, soft shores, the lakes closed, the satellite picture, no named places), at the handle's year. One finger turns it, two pinch. It faces the opening event's place (First trilobites: the middle Lena River, where that ground lay at 521 Ma), and turns to face a tapped event's place, upright, as the lab's does. Nothing else of the lab's Earth is here: no cities, coastlines, markers, map, or ring at an event's place. As in the lab, the Earth is not shown until it stands at the opening year (`html.earthwait`): the first build showed today's Earth with the Earth's own city names for a frame. Pictures `02` to `17` and the simulator's were taken with an earlier box of 168 × 140, before I measured the lab's; `01` is the box as built.
- **Beside it**: the band's name, its span and length (*720 Ma to now · 720 million years*), and the year: on Complex life the period at the handle (*521 Ma: Shells.*), on the composers how many are alive (*1787: 3 of them are alive.*). The chat's default wording; text only, as the prompt says.
- **The band**, then **the line**, the same width and the same span. 50 px gutters on each side hold the arrows. Under the line, on the composers' band, the key: *born in* and the nine colours with their names, then the two kinds of mark.
- **The left column** (the lab's): *Time Band*, *How this works*, *Show*, and the Earth's credit at its foot. Under 900 px of width (every upright iPad, 768 to 834) the words go in a row over the Earth and the band takes the full width.

### The band's look

The lab's tiles' glass, carried to a strip: a frame of the lab's silver came, clear glass where nothing is (the lab's `#e6e8e4`), each block cut into panes a round number of years long (at least 7 px wide: 10 million years at the opening span, 5 years on the composers' opening, a year when expanded to a lifetime), near-black lead between the panes at a third of its strength and round each block, each pane graded along its block, darker at its older end, and wandering in shade as the lab's handmade glass does. The panes are fixed to round years, so they keep their years as the span changes.

- **Lit**, on Complex life, is the lab's light (backlit). On the composers' band the lab's light turned a pale country gold (Austria, England), so a lit life is lifted a little and ringed in copper instead, keeping its colour.
- **Dimmed** (a life not in progress at the handle's year): its colour taken 45% toward the ink, its name in parchment letters (`12`, `13`).
- **Names** in 12 px (13 on the one lane of Complex life), centred on the part in view, left off where they do not fit. An age only while the life is in progress: *Mozart, 31*, else *Mozart*, else *31* (Schubert at 1828 is *31*, `13`).
- **now**, in small type, just right of the band's end where the span ends at the present. The large year beside the lab's tiles is not here.
- Lane heights: Complex life one lane of 32 px; the composers ten lanes of 21 px (19 px under 700 px of window height), nine for the lives and one below for the things that lasted.

## Every choice the prompt left me

| Where | What I chose |
|---|---|
| The composers' opening year | The handle on *Don Giovanni*, 1787, selected and no panel, as Complex life opens on First trilobites. Three are alive then. |
| Show | Stays open after a tap, the one on show in copper, as the lab's tool panels stay. It opens beside the word; on an upright iPad, under it, over the text beside the Earth (`35`). |
| Packing the lanes | Born strictly after the other died shares the lane; first come first placed by birth. Nine lanes, as the sketch. A life keeps its lane at every span. |
| The things-that-lasted lane | Always there, under the lives, empty when nothing is wide enough. |
| When a thing that lasted moves into the band | When its whole length on screen is at least its name's width plus 8 px, the margin a block's name is fitted with, so it moves up exactly when its name would show on it. |
| Its colour | The sketch's quiet grey-brown, `hsl(40,14%,66%)`. |
| The two kinds of mark | The lab's mark for a first performance; for the wider world a broken stem and the name in italics (`12`). |
| Spreading the events | Heaviest first. When a weight has more in view than there is room for, each next one is the one farthest from those already chosen and from the line's ends. The selected event is always chosen first. A mark within 3 px of a chosen one is dropped, as the lab drops it. |
| The composers' line | The file's events only, not the store's events of 1500 to 1937. |
| The floor for Complex life | **10 million years**: the least span the lab's own arrows give on Complex life (ten of its tiles). A period shorter than that (Ice, 5.3 Ma) expands to 10 million years around it. The composers' floor is your ten years. |
| A drag along the band | Rounded to the line's pixel step on Complex life, to whole years on the composers'. Shorter than the floor, it is widened round its middle. |
| An arrow's end | Rounded the same way; never past the band's limits; never shorter than the floor. |
| Where the handle goes on a new span | The lab's rule: it stays at its year if the line still holds it, else goes to the nearer end. |
| back | Steps out one span at a time through every span she has had (an expansion, a stretch, an arrow), as far as the opening. Gone at the opening span. It stands in the left gutter, level with the parent strip. |
| The parent strip | 16 px, over the band, with a row of 20 px between them for a marked stretch's words. It costs about 40 px of height, reserved whether or not it shows, so nothing moves when it comes. On an upright iPad there is room to spare (the page ends about 700 px down at 768 × 1,024). |
| The year line | A hairline from the handle straight up through the band. The lab has none; the sketch has one. |
| The glide | 520 ms, with the span changing in proportion, so a large expansion does not race through its small end. A cut under reduced motion. |
| Panels | The lab's one panel, beside the Earth, at the right of the room there, level with the Earth's top; never taller than that room, its words scrolling inside it (a finger on them scrolls them). Where she drags it, it stays. A More stands in its place, as the lab's does. |
| A life's panel | *1756 to 1791* / **Mozart.** *Born in Austria. Died aged 35.* / *From memory, not yet checked.* Byrd: *About 1540 to 1623 … Died aged about 83.* Every composer record's panel ends on that line. |
| A thing that lasted, tapped | Its panel: *1803 to 1815 · 12 years* / **Napoleonic wars.** and its sentence. On the line it is an event; in the band, a block like a life (once lit, twice expanded). |
| How this works | Five short paragraphs for this page (`02`). The chat's draft; yours to revise. A bench readout at its foot (events on the line, the panes' years, the Earth's backend). |

## Telling the gestures apart

Each gesture has its own place, so they never compete:

- **The handle and the line** are the lab's track, under the band. A press there is the line's: within 14 px of the handle it takes hold of it, elsewhere a tap moves the handle there and a press that moves drags it.
- **The arrows** are their own elements beyond the band's ends, with the lab's room for a finger (9 px each side, 15 above and below). A press on one never reaches the band.
- **On the band**, a press that stays within **3 px with a mouse, 8 px with a finger** (the lab's tap slop) is a tap. One that moves further marks a stretch from where it went down to where it is, live, and lets go marked.
- **A tap with a stretch marked**: on the stretch, it expands; anywhere else on the page, it lets the stretch go and does nothing else.

Checked with synthetic pointer events in the pane: a finger moving 6 px tapped Fish (lit, panel); a finger moving 12 px marked 389 to 375 Ma; a mouse moving 2 px tapped; a mouse moving 5 px marked, widened to the 10-million-year floor. And on the simulator with real touches (below).

## The events on the line

Counted at 1,024 × 768. *In view* is every event of the span; *on the line* is what is drawn.

| Band | Span | On the line | In view |
|---|---|---|---|
| Complex life | 720 Ma to now | 15 | 212 |
| | 541 to 252 Ma | 15 | 16 |
| | 252 to 66 Ma | 6 | 12 |
| | 66 Ma to now | 11 | 176 |
| | 10 Ma to now | 10 | 171 |
| Composers | 1500 to 1937 | 15 | 37 |
| | 1600 to 1750 | 10 | 10 |
| | 1750 to 1830 | 12 | 12 |
| | 1800 to 1900 | 12 | 13 |
| | 1880 to 1937 | 6 | 6 |

Where fewer than ten show with more in view, the rest share a pixel with one shown: at 252 to 66 Ma, Pangaea cracks, Triassic ends and Big footprints fall within 3 px, and so do Repenomamus, Oldest flowers and Sinosauropteryx; on the deep spans that reach now, everything after the ice is one mark at the right end. At 1800 to 1900 Swan Lake and the phonograph are the same year. At 1880 to 1937 the file has only six. The store does not have ten distinct places in view in those spans, so I read the prompt's *where the store has that many* as met; say if you want the thinning loosened.

At 1500 to 1937 the fifteen are the eleven events of weight 3, the four things that lasted (each still a mark), and Copernicus (weight 2) in the room left: *Luther, Copernicus, Orfeo, Thirty Years' War, the piano, The Four Seasons, Messiah, Don Giovanni, French Revolution, Napoleonic wars, Beethoven's Ninth, the Ring, Faun, First World War, Boléro*.

## The checks

**1,024 × 768, mouse, in the pane** (the Mac and an iPad on its side are the same size; the simulator's on its side is below):

- **The arrival** (`01`): Complex life, the handle on First trilobites, its name in copper, no panel, the Earth at 521 Ma facing the middle Lena.
- **A period tapped, then tapped again; back** (`03`, `04`, `05`): Fish lit and its panel beside the Earth; the second tap expanded the band and the line to 419 to 359 Ma (three events, all the store has there), the parent strip over the band with Fish outlined, back in the gutter, the arrows at both ends; back returned to the opening span and went.
- **A stretch marked, tapped, and let go** (`06`, `07`): a real drag marked *245 to 76 Ma · tap to expand*; a tap on it expanded to it. Another marked stretch, and a tap on the band outside it: it went, the span did not change, nothing else happened.
- **An arrow dragged in, then out to its limit** (`08` to `11`): the right arrow dragged in (the years given up veiled, the new end's year over the band), let go at 119 Ma; the left arrow dragged out (the years taken in outlined out to the pointer), then out to 720 Ma, where it is gone. At the opening span neither arrow shows. A real drag by mouse in the pane can only go to the window's edge, so the hold that keeps adding years was checked on the simulator.
- **Show, then the composers; the handle at 1787 and at 1828** (`12`, `13`): real clicks on Show and Composers; 1787: Haydn, 55, Mozart, 31, Beethoven, 17; a real drag of the handle to 1828: *7 of them are alive*, Schubert's *31* alone, Berlioz, 25, Liszt, 17, Wagner, 15, Verdi, 15, Clara Schumann, 9, and Chopin with his name alone (*Chopin, 18* does not fit). The dimmed names are readable.
- **The composers expanded to 1750 to 1830** (`14`, `15`): a real drag marked 1749 to 1830 (a pixel off) and its tap expanded it; then set exactly by script. The names that now fit: Haydn, 55, Mozart, 31, Schubert, Beethoven, 17, Handel, Chopin, Berlioz, Liszt, Wagner, Verdi, Clara Schumann. **The Napoleonic wars are in the band** (106 px for a 96 px need); the French Revolution (89 px) stays on the line. Twelve events on the line, all twelve in view, among them the new ones: Lisbon earthquake, Mozart aged six, American independence, Figaro, The Magic Flute, The Creation, Beethoven's Fifth, first railway, Symphonie fantastique.
- **A life tapped, and tapped again** (`16`, `17`): Mozart lit, ringed, its panel; the second tap expanded to 1756 to 1791, five events.
- **The lab's own page**: unchanged in git, and it opens without errors.

**768 × 1,024 in the pane** (`20`, `21`): the arrival; the composers at 1750 to 1830. At this width the band is 636 px and the **Napoleonic wars stay on the line** (95 px for 96), so at upright the rule moves them only a little later: at 1760 to 1830, say.

**The iPad Air simulator, Safari, real taps and drags** (820 × 1,180 points upright; `30` to `39`): the arrival; Fish tapped by a finger, lit, its panel clear of the band; tapped again, expanded with the glide running; a finger drag marked *407 to 381 Ma · tap to expand*; a tap expanded it; the right arrow dragged by a finger to the window's edge and held there for five seconds: the years kept coming until now, and the arrow was gone at the limit; Show, Composers; a life tapped; Brahms tapped again, expanded to 1833 to 1897, on its side. The Earth showed in Safari at every step.

**Found and fixed during the check**

- On the simulator, Brahms lit at 1787 read **Brahms, −46** (`36`): a lit life showed an age even when not in progress. Now an age shows only while the life is in progress (`37`).
- The first build's breakpoint was 800 px, which leaves the iPad Air (820) in two columns with a band of 390 px. Now 900.
- How This Works carried its own paragraphs as its title. Fixed (`02`).
- The arrival showed today's Earth, with the Earth's city names, for a frame before the year was set. The Earth now waits (the lab's rule).

**Timing** (Mac, pane): redrawing the band, the line, the events and the year line takes 1.5 ms on Complex life and 1.6 ms on the composers; a step of the handle 1.1 ms; a frame of a glide on the composers 2.2 ms.

## What it would take for a word here to open The World at the same year and span

Not built. The lab opens in The World only by its arrival (First trilobites, Complex life), and opens on any other span only through `?w=`, which always opens in Time on a whole mosaic. It reads no year, no span and no event from its address. So:

1. **In `time-lab.html`**, about 30 lines: read `?a=`, `?b=` (the span, in million years ago), `?ma=` (the year) and `?e=` (an event to select); turn the arrival off when they are there; put the mosaic on the smallest span under Select years that holds `b` (the lab's own `windowFor`), set the line to `[a, b]` (its `setSpan`, which gathers the tiles to match, unseen in The World), set the year (`setYear`), select the event (`setSelected`, which rings its place), and go to The World with a cut (`setView('world', true)`). A word for coming back is the second half: the lab's Pick a time already keeps a *back*, and the same could carry the band's address.
2. **On this page**, one word (*The World*) building that address from `STR` and the handle.
3. **What it cannot carry yet:** the composers' events are not in the lab's store, so the lab's line at 1500 to 1937 would show the store's own events of those years, not these; the lives have no place in the lab at all. Either the lab reads `band-composers.json` too, or the band's events go into the store.

## Not tried

- A real iPad. The simulator's Safari stands in for one; its timing says nothing about a 2017 iPad.
- Reduced motion (read in the code: every glide is a cut).
- WebGL: the pane ran WebGPU; the simulator's backend was not read.
- A real mouse drag held at the window's edge (the pane cannot hold one); the simulator's finger did it.

## Needs Michael's eye

1. **Whether the band and the line read as one thing or two.** To me, one: the ends line up, the arrows sit on the band, the hairline runs down from the band to the handle, and a lit life sits straight over its events. The gap between them (the line's years and the handle's year, about 45 px) is the lab's track as it is; tighter would read more as one. The hairline is mine, from the sketch.
2. **Anything that feels slow on an older iPad.** The band is cheap (about 2 ms a frame on this Mac; a 2017 iPad may be five to ten times slower). The cost to watch is the Earth, which redraws at every step of the handle, as in the lab. The year line's canvas spans the window's whole width, which is wasteful but small.
3. **No arrows at the opening span** (both bands open at both limits). Is that what you meant, or should an arrow show for going in, too?
4. **Fewer than ten marks** where events share a pixel (the table above). Keep the lab's thinning, or stack names over one mark?
5. **The panel's room beside the Earth** pushes the band 206 px down the page at every size. On the composers at 1,024 × 768 everything still fits; on an upright iPad more than a quarter of the screen is empty under the line.
6. **The opening year for the composers**: Don Giovanni, 1787.
7. **The Napoleonic wars at upright**: the rule leaves them on the line at 1750 to 1830 (one pixel short). The rule is right by its own terms; whether it is the right rule is yours, as the prompt says.
8. **A lit life ringed in copper** rather than the lab's light, which turns pale countries gold.
9. **Show stays open** after a tap, and on an upright iPad covers the text beside the Earth.
10. **Every choice in the table above**, the floor of 10 million years for Complex life among them.
11. **The words**: How this works, *1787: 3 of them are alive.*, *Died aged 35.*, *From memory, not yet checked.*

## The files in `Time-Band-Bench-01-Dec01/`

**1,024 × 768, the pane.** `01`: the arrival. `02`: How This Works. `03`: Fish tapped. `04`: Fish tapped again, the parent strip and back. `05`: back. `06`: a stretch marked. `07`: the stretch tapped. `08`: the right arrow dragged in. `09`: let go. `10`: the left arrow dragged out. `11`: out to 720 Ma, the arrow gone. `12`: Show, then the composers, 1787. `13`: the handle at 1828. `14`: a stretch marked on the composers. `15`: 1750 to 1830. `16`: Mozart tapped. `17`: Mozart tapped again.

**768 × 1,024, the pane.** `20`: the arrival. `21`: the composers at 1750 to 1830, the Napoleonic wars still on the line.

**The iPad Air simulator, Safari.** `30`: the arrival, upright. `31`: Fish tapped by a finger. `32`: tapped again. `33`: a stretch marked by a finger. `34`: the stretch tapped, then the right arrow held at the edge until now. `35`: Show, then the composers. `36`: a life tapped, the fault (*Brahms, −46*). `37`: after the fix. `38`: on its side, Brahms tapped again. `39`: on its side, the arrival.

Pictures `02` to `39` show the Earth's box at 168 × 140, before I set it to a third of the lab's; `01` is as built.
