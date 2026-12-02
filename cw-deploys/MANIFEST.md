# cw-deploys — what is here

Netlify publishes this folder and nothing above it. Anything outside
`cw-deploys/` is never served.

## Folders

**`active/`** — current, shipping. Hung in the gallery (`index.html`, by a line in
`stories/gallery.json`) or listed on `labs.html`.
No version numbers or dates in filenames here: the file at
`active/glass-geometry.html` is *the* Glass Geometry, always.

**`experiments/`** — live and reachable, but unpolished. Linked only from
`experiments/index.html`, never from the main index. Version numbers are
allowed here.

**`_redirects`** — root of this folder, alongside `_headers`. Netlify reads it. Holds the
301s left behind when a live page moves; a page that has been published keeps its old URL
working, for the same reason retired files are never deleted.

**`../outdated-files/`** — outside this folder, so Netlify never serves it.
Superseded versions, kept as the archive record.

**`js/`** — shared code, at the root of this folder. Classic scripts, no
build step.

**`experiments/time-band.html` (new) and `stories/band-composers.json` (new), 1 Dec 2026 — the time band bench, step 1** (Michael's prompt `CWVault/claude/Prompt-Build-Time-Band-Bench-01.md`, from the "Time view" chat; the design `CWVault/claude/Worknote-Time-Band-01.md`; report `CWVault/claude/Report-Time-Band-Bench-01.md`, pictures in `Time-Band-Bench-01-Dec01/`; built on `8486d069`; **reported first; COMMITTED on Michael's word, 2 Dec (`58e83720`); PUSHED on his word, 2 Dec**). A bench of its own: `experiments/time-lab.html` and every shared script unchanged. The past as two objects always covering the same span: the **time band**, the things that lasted (periods, lives, a war), in the lab's tiles' glass (came frame, clear glass, panes a round number of years long with lead between, graded and hand-shaded), over **the lab's timeline** (its track, handle, events, panels and Mores), the same width, directly under it. On top, a small Earth (box 180 × 169, a third of the lab's Time view's height; the lab's Earth at the handle's year, facing an event's place) with text beside it. Two bands, one at a time, under *Show*: **Complex life** (the lab's fifteen periods, 720 Ma to now, events from `stories/deep-time-events.json`) and **Composers** (22 lives in nine lanes plus a lane for things that lasted, 1500 to 1937, coloured by country of birth with a key; `stories/band-composers.json`, the chat sketch's lists in the store's form, every record `checked: false`; a `strand` field, music or the wider world, that the store does not have; no `ma`, worked out from `year`). The line: the heaviest events in view, fifteen at most, spread across the span. The year: on the composers' band a life in progress is lit with its age, the rest dimmed with names kept. The span: the lab's arrows moved to the band's ends (shown only where there is room to grow), a stretch dragged along the band and tapped, a period or life tapped once (lit, panel) and again (expanded); *back*; the parent strip over the band after an expansion. A thing that lasted is a mark on the line until wide enough for its name, then a block in the band's last lane. Bench hooks: `?band=composers`, `window.cwBand`. Not listed in `experiments/index.html`. `CW_VERSION 2026-12-01 8486d06 · time-band step 1`; `tools/check-deploys.sh` reports nothing against it (its two errors are the dragon benches under `experiments/simple_rules/`, another session's).

**`stories/timeline-events.json` and `stories/deep-time-events.json`, 30 Nov 2026 — batch 10 loaded: ten daily events, read by editor pass 13** (`CWVault/claude/Editor-Pass-13.md`; the source is the new `CWVault/claude/Events-Batch-10.md`, gathered from the daily files of 26 and 29 Nov, in the copies the early-morning retry rechecked, with the editor's changes applied; the stores are GENERATED, rebuilt with `tools/events-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand; **loaded by the editor pass; COMMITTED on Michael's word, 30 Nov (`8f041614`); PUSHED on Michael's word, 1 Dec**). Ten records added and nothing else, compared record by record with the stores before (copies in `outdated-files/`, `…-2026-11-30-pass13`): `desert-kites` (−7000), `reed-boat` (−5000), `nasca-lines` (100), `bengal-giraffe` (1414), `sao-jose-wreck` (1794), `erebus-and-terror` (1848), `taung-child` (1924), `raman-effect` (1928), `los-33` (2010), `mirzakhani` (2014). The timeline store goes from 139 events to 149; the one store from 221 to 231. None replaces an older record. Weights are proposed at 2 for all ten. The tools: batch 10 is in the converter's sources and its ten ids in WEIGHTS; the deep converter changed only where its text names the batches. No page changed. `bengal-giraffe` is placed at Beijing as a stand-in, since no source names the city; `raman-effect` is kind `idea`, outside the closed list, as four older records are. Batch 9 (editor pass 12, 26 Nov) was still uncommitted when this was loaded, so one commit will carry both. `tools/check-deploys.sh` says nothing about the stores; its two errors are the two dragon benches without a stamp, another session's.

**`stories/timeline-events.json` and `stories/deep-time-events.json`, 26 Nov 2026 — batch 9 loaded: twenty daily events, read by editor pass 12** (`CWVault/claude/Editor-Pass-12.md`; the source is the new `CWVault/claude/Events-Batch-09.md`, gathered from the daily files of 19, 22, 23 and 24 Nov with the editor's changes applied; the stores are GENERATED, rebuilt with `tools/events-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand; **loaded by the editor pass; COMMITTED on Michael's word, 30 Nov (`9e35f8a0`), apart from editor pass 13's uncommitted changes; PUSHED on Michael's word, 1 Dec**). Twenty records added and nothing else, compared record by record with the stores before (copies in `outdated-files/`, `…-2026-11-26-pass12`): `cyprus-cat` (−7500), `atlit-yam` (−6700), `bone-flutes` (−6400), `last-mammoths` (−2000), `chocolate-jar` (470), `pueblo-bonito` (1050), `sinan-wreck` (1323), `ulugh-beg` (1437), `piri-reis-map` (1513), `la-belle` (1686), `platypus` (1799), `nain-singh` (1866), `paricutin` (1943), `tenzing-and-hillary` (1953), `gagarin` (1961), `mpembas-question` (1963), `tu-youyou` (1971), `deep-sea-springs` (1977), `pinatubo` (1991), `chelyabinsk-meteor` (2013). The timeline store goes from 119 events to 139; the one store from 201 to 221, 87 aliases and 2 cut as before. None replaces an older record. Weights are proposed at 2 for all twenty. The tools: batch 9 is in the converter's sources and its twenty ids in WEIGHTS; the deep converter changed only where its text names the batches. No page changed. `atlit-yam` is `precision: century` on the precedent of 19 Nov (the daily file says millennium), so the Time Machine writes about 8,700 years ago; `mpembas-question` is kind `idea`, outside the closed list, as three older records are. `tools/check-deploys.sh` says nothing about the stores; its two errors are the two dragon benches without a stamp, another session's.

**`experiments/time-lab.html`, 25 Nov 2026 — the Time lab bench, step 13: Places** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-13-01.md`; report `CWVault/claude/Report-Time-Lab-Bench-13.md`, twenty-two pictures in `Time-Lab-Bench-13-Nov25/`; built on `8c669f91`). Show cities, Show coastlines and Place markers give way to one word, Places, which opens a tool panel (both views): the show words, Show equator and poles (new; drawn by the page, in the Earth's own frame), Place a marker / Stop placing, her markers with follow and remove, and the distances between them at the year on the line. One tool panel at a time: Places or Measure. A tap on a marker opens Places with it lit (it no longer deletes). Following keeps a marker in the middle of the globe as the year changes; every other turn the page makes gives way to it. Today's coastlines: a point within `LOOK.places.coastSnap` km (10) of a piece's outline rides that piece (`?coastsnap=0` as before, `?coastsnap=N` another distance). No shared script changed; the page still asks for `earth.js?v=2026-11-25c`. Bench only: `cwLab.places` (open, render, follow, setGrid, text, html, lit), `cwOverlay.follow` (of, easing, step, finish), `cwOverlay.coastCount(age)`, `cwOverlay.place(lon, lat)`, `cwOverlay.grid()`. `CW_VERSION 2026-11-25 8c669f9 · time-lab step 13 · Places`.

**`experiments/time-lab.html`, `js/3d/earth.js` and `art/globe/lakes.png` (new), 25 Nov 2026 — the Time lab bench, step 12d: after one sea** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-12d-01.md`, on his word of 25 Nov, "I agree with all your recommendations"; report `CWVault/claude/Report-Time-Lab-Bench-12d.md`, twenty-eight pictures in `Time-Lab-Bench-12d-Nov25/`). One sea stays. The bench row *the sea: one blue / as before* is gone from both views, and `?sea=before` with it; what made *as before* possible stays in `earth.js`, off (`shelfColour`, `setShelf`, `setOneSea(false)`, `seasCrust`). The thin slashes in Pangaea at 262 Ma were today's lakes (Victoria, Tanganyika, Malawi), found as water in today's picture and carried back on the pieces: `earth.js`'s new option `closeLakes` (with `setCloseLakes(on)` and `closeLakes()`; only for a page that names it) makes them land past the seam, from `art/globe/lakes.png`, 2,048 × 1,024, 255 where a lake is (water in Blue Marble where ETOPO's floor is not joined to the ocean, at least three cells from any ocean; the Black Sea left out; Antarctica's blue ice, which reads as water too, closed with them on Michael's word the same afternoon), made by `CWVault/claude/Time-Lab-Bench-12d-Nov25/build-lakes.py`. It rides in the sea masks' blue channel, so the land reads no more pictures. The shallow seas still lie over a lake wherever Kocsis and Scotese flood it. Bench only: `?lakes=0` opens without it. The Time view's How this works opens at the top of the window and is never taller than it; what does not fit scrolls inside it, a finger on the words scrolling them (`fitPanel`). The page asks for `earth.js?v=2026-11-25c` (step 12c had left it at `2026-11-22c`). The Earth bench and Ancient Seas name no new option and draw as they did. `CW_VERSION 2026-11-25 5626473 · time-lab step 12d · after one sea`.

**`stories/deep-time-events.json` and `stories/timeline-events.json`, 25 Nov 2026 — five creatures loaded, and two dates** (Michael's prompt *Loose ends, 25 Nov 2026*; report `CWVault/claude/Report-Loose-Ends-01.md`). The vault files are the source and the stores are rebuilt from them with `tools/deep-events-from-vault.py` and `tools/events-from-vault.py`; no tool changed. New: `CWVault/claude/Events-Deep-09.md`, the five creatures of `Life-Trial-01.md` (*Acanthostega*, *Meganeura*, *Sinosauropteryx*, *Repenomamus*, *Pakicetus*) copied word for word, checked and approved by Michael on the Pool Desk; their drawings are not loaded. The deep store goes from 196 to 201 events: those five new, none gone, none else changed. By `Ruling-Dates-01.md`: *Ice lets go* is about 9700 BCE (year −9700, about 11,700 years ago, to match *After the ice*; `Events-Batch-03.md`), and the summary of *Olmec heads* reads "Before 900 BCE (more than 2,900 years ago)" (`Events-Batch-04.md`); in both stores these two records are the only ones changed. Read in place in the Time lab (*Meganeura*, *Pakicetus*, *Ice lets go*, *Olmec heads*) and in the Time Machine's summary text (the last two).

**Nothing under `cw-deploys/`, 23 Nov 2026 — Elements batch 01, corrections and voice** (vault only: `CWVault/claude/Elements-Batch-01.md`, `Elements-Ledger.md`, `Pool-Inbox.md`, `Prose-Standard.md`, `Story-Voice.md`; from `Editor-Pass-11-02.md`, `Elements-Told-Aloud-02.md` and `Ruling-Voice-01.md`). No Elements lab and no `data/elements.json` exist in this folder, so nothing was built or rebuilt; when the lab is built, its data comes from the ten records in `Elements-Batch-01.md`, all `approved`.

**`experiments/time-lab.html` and `js/3d/earth.js`, 24 Nov 2026 — the Time lab bench, step 12c: one sea** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-12c-01.md`, which withdraws his ruling of 23 Nov on the shelf; the report `CWVault/claude/Report-Time-Lab-Bench-12c.md`, thirty-seven pictures in `CWVault/claude/Time-Lab-Bench-12c-Nov24/`; built on `1e724aca`; reported first, as the prompt asks; **committed and pushed on Michael's word, 24 Nov 2026, so he can test on the iPad; his ruling on one blue against as before is still to come**). *`earth.js`:* one new option, `oneSea`, with `setOneSea(on)` and `oneSea()`: past the seam the pieces' shelf and the flooded ground of the shallow seas are painted whole in the sea ball's own colour at that point, so neither can be told from the ocean; built in only for a page that names it, and a page that names none draws as it did (the Earth bench and Ancient Seas checked). `shelfColour` / `setShelf` (the shelf's own colour) and `seasCrust` (step 12's grey) are kept under it, untouched, for Drain the Sea. *The page:* names `oneSea`; *Show shelf / Hide shelf* and `?shelf=` are gone; *Hide shallow seas* and `?seas=0` stay. **Bench only, until Michael has ruled:** a row in How this works in both views (The World's added on Michael's word the same day), *the sea: one blue / as before* (as before is step 12b's look exactly), and `?sea=before`; both go when he has ruled. One new paragraph in How this works in both views (`WORDS.htwSeas`, the chat's draft, not yet Michael's word). The stamp is `2026-11-24 1e724ac · time-lab step 12c · one sea`.

**`experiments/time-lab.html` and `js/3d/earth.js`, 23 Nov 2026 — the Time lab bench, step 12b: blue seas, and the event's place in front** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-12b-01.md`; the report `CWVault/claude/Report-Time-Lab-Bench-12b.md`, nineteen pictures in `CWVault/claude/Time-Lab-Bench-12b-Nov23/`; built on `7a2f8d54`; reported first, as the prompt asks; **committed on Michael's word the same day, not pushed**). *`earth.js`:* a third value of step 12's option, `seasCrust: 'shelf'` and `setSeasCrust('shelf')`: the flooded ground painted whole in the paint the land lays on its own shelf (cw-style's `shelfWash` at `shelfWashAlpha` over the sea ball), so Kocsis and Scotese's seaways and the pieces' shelves are one blue with no seam; `setSeas(false)` hides the seaways only and the pieces' shelf wash stays (as first committed in `f986e3a1` it hid both; changed back the same day on Michael's word); a further option, `shelfColour: '#hex'`, not there unless a page names it, with `setShelf(on)` and `shelf()`: the pieces' shelf painted whole in that colour at every age past the seam, a feature of its own and never the seas' blue (Michael's ruling of 23 Nov, overturning the one blue; this page names `#505083`; `?bare=` takes another), with a word on the page, *Show shelf / Hide shelf* (`?shelf=0` opens with it hidden); `seas()` also answers `shelf`. The grey (`seasCrust: true` or a colour) is kept as built and is off. A page that does not name the value is unchanged; `earth-3d.html` and `ancient-seas.html` load clean. *The page:* opens on `'shelf'`; `?crust=grey` shows step 12's grey (`?crustgrey=` another grey), `?crust=0` step 11's look; the bench rows *the flooded crust* and *the shallow seas, how strong* are gone (`?seastrength=` now acts only with `?crust=0` or `?crust=grey`). A tap on an event whose record has a place eases the globe round to face it, upright, no zoom, while the handle eases to the event's year (`LOOK.face`: `ms` 1,200, `travel`); her finger on the globe wins; a cut under reduced motion; nothing moves on the map; an event with no place is as before. A turn the page sets now ends any glide of the scene's first. Bench-only hooks added: `cwLab.panel.tapEvent(id)`, `.face`, `.landFace`. The stamp is `2026-11-23 9de98d6 · time-lab step 12b · the shelf its own colour, and its own word`. Checked in the pane at 1,024 × 768 and 768 × 1,024, WebGPU and once WebGL; not on an iPad or in Safari.

**`experiments/time-lab.html` and `js/3d/earth.js`, 22 Nov 2026 — the Time lab bench, step 12: a quieter arrival, and one panel** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-12-01.md`; the report `CWVault/claude/Report-Time-Lab-Bench-12.md`, forty-six pictures in `CWVault/claude/Time-Lab-Bench-12-Nov22/`; built on `616ad562`; reported first, as the prompt asks; **committed on Michael's word the same day, not pushed**). *The page:* the Time Machine's tree of periods is the lab's own on both deep-time mosaics (the lab's fourteen periods, the bench switch and `?periods=` are gone; the other six mosaics tile for tile as committed). The arrival: dark from the first paint (a small script in the head; `html.arriving`, `html.earthwait`), the Earth shown only when it is ready and never at today, the handle starting 40 million years older than First trilobites, one flash (`?flash=0`), an ease of 1.7 s with the Earth turning 35° to face the place, the event selected with no panel (its name in copper, a small open ring on the globe at its place, for any selected event with a place); a cut under reduced motion; `?arrive=hold` for the bench. One panel: an event, a period and a More share one place at the upper right, level with How This Works, in both views; More replaces the panel (map.js's cwWindow, its page cover lifted by this page) and closing it closes everything; the search for the place that hid least is gone; Measure opens under How This Works in The World and at the lower left of the Earth's box in Time. The zoom: no easing back to the opening size; the nearest zoom set by the grade of knowing at the handle's year (`LOOK.zoomIn`). N and S at the ends of the axis. Bench switches: *the flooded crust* (as now / light grey) and *the shorelines* (sharp / soft), opening on light grey and soft (`?crust=0`, `?shores=0`, `?crustgrey=`). The fault of a panel dragged to the top: no window can be dragged out of the browser window, a drag never selects, a pinch or ctrl-wheel never zooms the page over a panel or in The World. *`js/3d/earth.js`:* two options, `seasCrust` (the flooded crust in a light grey under the seas' blue) and `seasSoft` (the seas' edges soft), with `setSeasCrust` and `setSeasSoft`; each is built into the seas' paint only when a page names it, so `experiments/earth-3d.html` and `experiments/ancient-seas.html` have the paint they had. Stamp `2026-11-22 616ad56 · time-lab step 12`; the page imports `earth.js?v=2026-11-22c`. `check-deploys`: no errors.

**`experiments/time-lab.html` and `js/3d/earth.js`, 21 Nov 2026 — the Time lab bench, step 11: one gesture, one job** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-11-01.md`; the report `CWVault/claude/Report-Time-Lab-Bench-11.md`, thirty-nine pictures in `CWVault/claude/Time-Lab-Bench-11-Nov21/`; built on `e2b53a6a`; reported first as the prompt asks; COMMITTED on Michael's word, "Commit 11", 21 Nov, this session's lines only (`616ad562`); PUSHED on Michael's word, "Push it", 21 Nov, with steps 10c and 10d under it, and the live page at curiouswoods.org shows the step 11 stamp). The page: the flags, *focus*, *back* beside the mosaic and the pull are gone with their code. At each end of the line, 12 px beyond it, a double-headed arrow that only changes the span (`LOOK.arrow`): dragged inward for fewer years, outward for more, the year at that end reading out on the tiles' own grid; outward travel adds years at the line's scale and a finger held within 28 px of the window's edge doubles the span every second; the right end stops at now, the left at 4.6 Ga, and the least span is ten tiles of the mosaic she is on; on release the line restretches (a cut under reduced motion) and the tiles gather to match, on the smallest mosaic under *Select years* that holds the span (`setSpan`). *select* stands to the left of the tiles, level with the marked ones, and becomes *unselect*, which puts the tiles back with the selection still marked. *Measure*, a word under Information and in The World's *How This Works*, opens a tool panel (`toolPanel`, now able to stand in both views) and puts two slate-blue markers of its own on the line; the panel shows the two years by Ruling-Dates-01 and the time between; the markers move nothing. The bench's test panel and `?toolpanel=1` are gone. The shallow seas have a word, *Show shallow seas* / *Hide shallow seas*, on when the page opens (`?seas=0` off), and a bench switch of three strengths, as before / fainter / faintest, opening on the middle one (`?seastrength=1|2|3`). **`js/3d/earth.js`**: one new option, `seasStrength` (and `setSeasStrength(v)`, `seas().strength`), 0 to 1, which multiplies the shallow seas' opacity; 1 unless a page asks, so every other page is as it was; the Time lab imports it as `?v=2026-11-21a`. Bench hooks, for checks only: `cwLab.arrow` (hold, release, drag), `cwLab.setSpan`, `cwLab.selectWord`, `cwLab.measure`, `cwLab.seas`. `check-deploys` reports no error on the page.

**`experiments/time-lab.html`, 21 Nov 2026 — the Time lab bench, step 10d: a limit on the tilt, the map tap, and the tree of periods behind a switch** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-10d-02.md`; the report `CWVault/claude/Report-Time-Lab-Bench-10d.md`, twenty-four pictures in `CWVault/claude/Time-Lab-Bench-10d-Nov21/`; built on `47481163`; reported first as the prompt asks; COMMITTED on Michael's word, "Commit 10d, start 11", 21 Nov, this session's lines only (`e2b53a6a`); pushed 21 Nov with step 11: the push waits for his word). The page only; no shared script. The globe tips no further than 70° north or south (`LOOK.turn.limit`): the page takes back what `scene.js` turns past the limit. A tap on the flat map brings back the globe with the place tapped at the middle, tipped to its latitude within the limit. Two new bench switches in the Time view's *How this works*: *the tilt stops at* 60° / 70° / 80° / the pole (`?tilt=60|70|80|pole`), and *the periods*: the lab's / the tree (`?periods=tree`). With the tree on, the 4.6 billion shows eight of the Time Machine's periods and Complex life fifteen, each with its panel and its More. **The page now also reads `stories/deep-time.json`** (the tree's shape and the Time Machine's colours), beside `stories/deep-time-periods.json` (names, spans, lengths, summaries, Mores); three colours are changed in the page (`LOOK.treeColours`). Bench hooks added: `cwLab.tilt`, `cwLab.tree` (`on`, `set`, `list`), `cwRest.cap`, `cwRest.capLat`. The stamp is `2026-11-21 4748116 · time-lab step 10d`.

**`experiments/time-lab.html`, 21 Nov 2026 — the Time lab bench, step 10c: two ideas for keeping north, and Michael's answers** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-10c-02.md`; the report `CWVault/claude/Report-Time-Lab-Bench-10c.md`, sixteen pictures in `CWVault/claude/Time-Lab-Bench-10c-Nov21/`; built on `6dd344a5`; reported first as the prompt asks; COMMITTED on Michael's word, "Commit 10c, start 10d", 21 Nov (`47481163`); not pushed: the push waits for his word). The page only; no shared script. The globe turns as it has since step 1, by `scene.js`'s desk-globe gesture, and keeps its two resting places (the report's head says why the prompt's desk globe was not built). New, each a bench switch in the Time view's *How this works* and on by default: a thin axis through the poles while she drags the globe (`?axis=0`), and a drag that favours east-west or north-south (`?bias=off|light|firm`). A tap on a city's point brings it to the middle and names it; on the map it names it only. *Pick a time* and a tap on the map arrive untilted, the whole Earth in sight. In The World the flat map is centred between the top of the window and the line's ground (the page sets the flat camera after the Earth's own fit). The word of knowing is a line of its own at the foot of an event's panel. The lab arrives on an event labelled *First trilobites* if the store holds one, else Chengjiang. The Time view's *How this works* has Michael's words of 21 Nov, its second sentence written for the mosaic she is on. Bench hooks: `cwLab.turnBench`, `cwLab.htwSpan`, and on `cwRest` `favour`, `axis`, `flatFit`, `fitMap`. Stamp `2026-11-21 6dd344a · time-lab step 10c`; `check-deploys` passes the page.

**`experiments/time-lab.html`, 21 Nov 2026 — the Time lab bench, step 10b: arriving in The World** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-10b-01.md`; the report `CWVault/claude/Report-Time-Lab-Bench-10b.md`, nineteen pictures in `CWVault/claude/Time-Lab-Bench-10b-Nov21/`; built on `e61f5abe`; reported first as the prompt asks; COMMITTED on Michael's word, "Now you can commit this", 21 Nov (`94929fd3`); PUSHED on his word, "Push it", 21 Nov; the live page at curiouswoods.org shows the step 10b version line). The page only; no shared script. It opens in The World, on Complex life, at Chengjiang (518 Ma), that event's panel open, the globe upright at the longitude where the ground lay; `?w=` opens in Time on the span it names (`?w=0` the 4.6 billion). In The World, How This Works is a `cw-panel.js` panel with the tools as words (each the left column's own word again); closed, it is the word *How this works* at the upper left, over *Time* and *back*; the upper right is empty. `?toolpanel=1` (bench): *Test tools*, a tool panel that stays when How This Works closes. The handle's label is the year alone; the word of knowing is on the event panel's date line. By finger, faded words return when the finger lifts (a tap on a panel's *close* was lost in Safari while they were faded). Stamp `2026-11-21 e61f5ab · time-lab step 10b`; `check-deploys` passes the page.

**`js/3d/earth.js`, `experiments/time-lab.html` and `art/globe/seas/` (new), 20 Nov 2026 — the shallow seas in the Time lab** (Michael's word of 20 Nov, "Yes bring the seas into the time lab this way", his answer to the first question of `CWVault/claude/Report-Survey-Ancient-Seas-02.md`; a Claude Code session; committed `013cc380` and PUSHED on his word, "Push it", 20 Nov; the live page shows the seaway at 69 Ma; the report `CWVault/claude/Report-Time-Lab-Seas-Nov20.md`). **`art/globe/seas/`** is new: `seas.json` and 27 PNGs, `seas-00.png` to `seas-26.png`, 6.5 MB. Each PNG is 1,800 × 900 in today's longitudes and latitudes and holds three ages, one in each of red, green and blue: today's ground that lay under shallow sea at that age, Kocsis and Scotese's flooded ground (PaleoMAP PaleoCoastlines v7, CC BY 4.0) carried back to today on the PALEOMAP plates. 80 ages, 5 to 535 Ma; `seas.json` lists each age with its file and channel, and the credit. Made by `CWVault/claude/Time-Lab-Seas-Nov20/build-seas.py` (the carry copied from `Ancient-Seas-Nov20/build.py`, unchanged; neither earlier script written over). **`js/3d/earth.js`** has a new option, `seas` (true, or the URL of a `seas.json`), off unless a page asks: a second mesh on each plate's triangles, painted right after the plate's land, reads the sea picture where the ground lies today and paints `S.seaShore`; it keeps the land's rules (birth and end, the birth fade, the deep ice over it, the limb), has its two copies on the flat world, comes in from the seam to 5 Ma and goes over 5 million years past 535, and loads its pictures as the age asks, five held. New calls `setSeas(on)` and `seas()`. The land's shader and its count of 16 pictures are untouched; no page that does not ask is changed (`earth-3d.html` and `ancient-seas.html` checked). **`experiments/time-lab.html`** asks for the seas, names their source in the credit while the year has them, and has a bench-only switch in How this works, *the shallow seas on / off* (`?seas=0` opens with them off); it imports `earth.js?v=2026-11-20a`; version line `2026-11-20 eb47e2c · time-lab step 10 · the shallow seas`. Checked in the pane at 1,024 × 768 and 768 × 1,024, on WebGPU and WebGL, the globe and the flat map, and once in Safari on the iPadOS 26.5 simulator; `tools/check-deploys.sh` passes for the page. Not checked: a real iPad. Left for Michael: the tears where the two plate models differ (nothing hides them), the look before 400 Ma, a word of knowing for the seas.

**`experiments/time-lab.html`, 20 Nov 2026 — the Time lab bench, step 10: Michael's answers to step 9** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-10.md`, saved as it arrived; the report `CWVault/claude/Report-Time-Lab-Bench-10.md`, twenty-seven pictures in `CWVault/claude/Time-Lab-Bench-10-Nov20/`; built on `82ebccd4`; checked in the pane at 1,024 × 768 and 768 × 1,024 by pointer and by finger events, and once in Safari on the iPad simulator; reported first, as the prompt asks; committed on Michael's word, "Commit the working tree changes with a sensible message", 20 Nov, this session's work only; not pushed). `experiments/time-lab.html` only; no shared script touched. The lab opens on Complex life (`?w=0` for the 4.6 billion, which stays first under *Select years*). In Time the Earth is one size on the seven one-row spans (507 px at 1,024 × 768, 521 px at iPad size in the pane) and shrinks on the 4.6 billion only (228 px; 160 px at iPad size, where the line is still 122 px under the fold); the change is eased. *Reset* and *Align North* are gone with their code and the inset they stood in. Two resting places instead, with no word: let go within 10° of upright and the globe eases upright, and it pulls a little toward upright in a drag (bench switches in *How this works*, `?detent=`, `?pull=`); zoomed out past the size it opened at, it eases back. The opening views are upright. The World is dark (`#0c0a08`): the line and its words in parchment and pale copper, the panel still parchment, the move fading the ground from one view's to the other's. Its words: *Time* (and *back*) at the upper left; *Map* / *Globe* and *Full screen*, small and faint, at the upper right (*Full screen* not there on a touch device); they fade after four quiet seconds (`?fade=0` none, `?fade=1` the line's words too). *Show cities* draws each place as one small point; a tap shows its name, another tap or a tap elsewhere hides it (drawn by the page over the Earth; the Earth's own named places stay off). *Dinosaurs* has the Time Machine's More: the page reads `stories/deep-time-periods.json` and lends a More to a period of its own with the same name and span. The handle writes the calendar year a date falls in (Guest star 1054, not 1055). **The ice:** the page had never asked the Earth for the satellite picture, so it showed the old height-tinted map under the photograph's credit; it asks now (`earth.setGround('blue')`; `?ground=old` for a check), and Greenland and Antarctica are white. `?build=1` (bench, off): the first time in a visit she goes from a smaller span to the 4.6 billion it is built tile by tile over six seconds, a year count running beside the tiles. Stamp `2026-11-20 82ebccd · time-lab step 10`. `check-deploys`: no error on this page (its two errors are another session's untracked `experiments/simple_rules/` pages, which have no stamp). Not tried: an iPad, Safari on the Mac, the Mac's full screen, the build's sound, anything in motion.

**`experiments/time-lab.html`, 19 Nov 2026 — the Time lab bench, step 9: The World and Time** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-09.md`, from `Worknote-Focus-View-02.md`; the report `CWVault/claude/Report-Time-Lab-Bench-09.md`, twenty-six pictures in `CWVault/claude/Time-Lab-Bench-09-Nov19/`; built on `5484dc82`; checked in the pane at 1,024 × 768 and 768 × 1,024 and once in Safari on the iPad simulator, not on an iPad; reported first, as the prompt asks; **NOT committed**). Stamp `2026-11-19 5484dc8 · time-lab step 9`. This page only; no shared script touched (`js/cw-panel.js` is used as it is). **Two views.** *Time* is the page as it stood without the text block. *The World* (`html.world`): the Earth's stage is the window, the timeline is fixed across its foot on a ground of parchment at 0.72 (`LOOK.worldGround`, `worldGutter`, `worldFoot`, and the iPad's home-bar room), *Time* at the upper left; the column, *Select years* and the mosaic keep their state and are not seen; whatever the line asks of the mosaic there is a cut. One move between them, 480 ms (`LOOK.viewMs`; `setView`, `viewFrame`): the stage drawn at the World's size and shown at its size between the two, the column and mosaic going (`--furn`), the line travelling and widening, the World's words coming (`--chrome`); a cut under reduced motion. **The menu:** *Earth* is *Focus*: *The World*, *Map* / *Globe*, *Full screen*. *Small Earth* and *Large Earth* are gone with their code (`lab.size`, `earthStep`, `?size=`, step 8's `fitFirst`). **The Earth in Time is one size on every span** (`fitEarth`: what leaves the 4.6 billion's line, flags, handle and events' names in sight, at most `LOOK.earthMost` of the screen's height, its box inset `LOOK.earthGutter` each side): 228 px at 1,024 × 768, 345 px at 768 × 1,024 in the pane (360 on an iPad). **Reset and Align North** stand by the Earth, each only while it has work (the module's `viewOff`, each frame; `LOOK.turnTol`, `zoomTol`, `northTol`): *Reset* is the scene's own word moved out of the menu; *Align North* stands the globe upright at its longitude (this globe never rolls, so not north up is the tilt). Neither shows on the map. **The panel** (`showPanel`, `leastHiding`, `PANEL`): the text block under the Earth is gone; a tap on a period or an event opens one `CW.createInfoPanel` window, placed where it hides least, kept where she drags it in each view for the visit, brought back inside the window if let go past an edge; an event's carries its period's name at the top, which shows the period. No period has a More (the events' store holds none). **Pick a time** (temporary; `pickTime`, `pickBack`): a random event, The World on the smallest span that holds it, the handle at its year, its panel open, the globe facing its place where the record has one (112 of 185), *back* beside *Time*. Bench only: `?fade=1` (in The World the words but the handle's year fade after four quiet seconds); `?motion=reduce` as before; `cwLab.view`, `cwLab.panel`, `cwLab.pick`, `cwLab.pickBack`, `cwLab.words`; the readout in *How this works* gives the last move between the views. Gone: `?areas=`, `?size=`. Found and left: the handle writes *1055* for an event dated 4 July 1054 (the store's year 1054.5, rounded; step 5's code).

**`experiments/ancient-seas.html` and new files in `experiments/ancient-seas/`, 20 Nov 2026 — the seas on the Time lab's own plates, a test** (Michael's prompt of 20 Nov from the *Woods This Week* session; report `CWVault/claude/Report-Survey-Ancient-Seas-02.md`, 17 pictures, the script and the numbers in `CWVault/claude/Ancient-Seas-Nov20/`; committed and pushed on Michael's word, 20 Nov, `b01d9a55`). One new word on the bench, *Seas on the plates* (on at opening), acting on the right Earth only: Kocsis and Scotese's flooded ground (inside their continental margin, outside their coastline), carried back to today on Scotese's plates by the build script (the PALEOMAP rotation file and plate polygons in the coastline record; no web service) and saved as pictures in today's longitudes and latitudes; the page lays each on the Time lab's pieces as a second mesh per plate, so it rides Merdith's plates. A third moment, *80 Ma*. The seas change through the journey (a coastline every five million years; none for 55). `js/3d/earth.js`, `js/3d/scene.js` and `time-lab.html` are not changed by this step. New files, none written over: `seas-262.png`, `seas-080.png`, `seas-069.png` (3,600 × 1,800, white where today's ground was flooded then); `seas-065.png` … `seas-005.png` (twelve, 1,800 × 900; no 055); `seas.json` (the ages, and New Mexico's place in both models at each moment); `earth-080.jpg`, `earth-080-high.jpg`; `coasts-080.json`. The folder is now 6.3 MB. Built by `CWVault/claude/Ancient-Seas-Nov20/build.py`, which reproduces every file byte for byte. Bench hooks: `window.cwSeas` gains `plates(on)` and `seas`. Page standard: passes `tools/check-deploys.sh`; version line *2026-11-20 · ancient-seas survey bench · seas on the plates, 80 Ma*.

**`experiments/ancient-seas.html` and `experiments/ancient-seas/` (all new), 18 Nov 2026 — survey: ancient seas** (Michael's survey prompt of 18 Nov, from the *time lab review* chat; report `CWVault/claude/Report-Survey-Ancient-Seas-01.md`, pictures `CWVault/claude/Ancient-Seas-Nov18/`; not committed, as the prompt asks). A survey bench, not linked from `experiments/index.html`. Two Earths side by side on `js/3d/scene.js`: left, a textured ball of the page's own painted from Scotese and Wright's PALEOMAP PaleoDEMs (2018, CC BY 4.0); right, the Time lab's Earth by `js/3d/earth.js`, unchanged. Moments 262 Ma, 69 Ma and now; *Sea at its highest* (flooded to Kocsis and Scotese's paleocoastlines, 2021, CC BY 4.0); *Show coastlines*; *Show T. rex* (Paleobiology Database occurrences, carried to 70 Ma on PALEOMAP by the GPlates Web Service ahead of time; the page calls no outside service); the journey from 69 Ma to now. `experiments/ancient-seas/`: `earth-262.jpg`, `earth-069.jpg`, `earth-000.jpg` (3,600 × 1,800) and `earth-262-high.jpg`, `earth-069-high.jpg`; `earth-005.jpg` … `earth-065.jpg` (1,800 × 900, the journey's steps); `coasts.json` (the two moments' coastlines); `trex.json` (70 finds with their paths, New Mexico's path in both models). 3.4 MB. Built by `CWVault/claude/Ancient-Seas-Nov18/build.py`. Bench hooks: `window.cwSeas`. Page standard: passes `tools/check-deploys.sh`. **19 Nov 2026, published** (`Prompt-Publish-Ancient-Seas-01.md`): one change before the commit, inside the page only. A classic script ahead of the module asks the WebGPU device for 18 sampled pictures where the adapter has more than 16, because the Time lab's land (`js/3d/earth.js`) samples 17 when its two ice slots hold different masks, as at 262 Ma, and was refused at the default 16 (the right Earth drew as sea alone). `time-lab.html` and the shared scripts are unchanged and still carry the fault; a WebGL device is not helped. Version line bumped. **19 Nov 2026, later, the lasting fix (Michael: "Yes, fix earth.js"):** `js/3d/earth.js` reads its two sea masks from one picture (the old ground's in red, Blue Marble's in green), so the land samples 16 pictures at most and is no longer refused when the two ice slots differ. The asking for 18 is out of `ancient-seas.html` again. `experiments/time-lab.html`, `experiments/earth-3d.html` and `experiments/ancient-seas.html` import `earth.js?v=2026-11-19a`, version lines bumped. Nothing else in the three pages changed.

**`experiments/brain-bench.html`, `models/brain/` and three.js's WebGL build (all new), 15 Nov 2026 — the brain bench** (`CWVault/claude/Prompt-Build-Brain-Bench-01.md`, Michael's prompt from the *brain lab references* chat; report `CWVault/claude/Report-Build-Brain-Bench-01.md`, pictures `CWVault/claude/Build-Brain-Bench-01/index.html`). One bench: the Allen brain as glass, as the survey drew it, turning under a finger; *Getting better at things* lights the basal ganglia, *The switchboard* the thalamus, and *A signal from the right eye* runs one amber pulse from a hand-placed eye through the model's own chiasm, tracts, geniculate bodies and radiations to the fold between cuneus and lingual gyrus, with a counter in ms of brain time. **`models/brain/`** holds what later pages can call: `allen-f-full-meshopt.glb` (3.0 MB; HuBMAP's 3D Reference Organ for Brain, Female v1.4, CC BY 4.0, every triangle kept, packed with gltfpack; never renamed or edited), `allen-true-names.json` (the eight swapped part names, put right at load), `brain-names.json` (CW's names on top of the atlas's own: true part, loose fit or placed by hand; 111 of its common names are *proposed* and unread by Michael) and `README.md` (what each file is, and the credit lines that must travel with the model). **`js/vendor/three-r186/three.module.js`** and **`js/vendor/three-r186/jsm/`** (`loaders/GLTFLoader.js`, `utils/BufferGeometryUtils.js`, `utils/SkeletonUtils.js`, `libs/meshopt_decoder.module.js`) are three.js r186's WebGL build and its GLB loader, from the npm package `three@0.186.0`, unchanged, under the LICENSE already in that folder; `three.module.js` stands on the `three.core.js` that was already there (the same file, byte for byte). The bench uses the WebGL renderer because the survey's glass is a GLSL shader; it does not use the 3D shelf (`js/3d/`). `experiments/index.html` gains one item at the top. Bench-only hooks, not for any other page to call: `window.cwBrain` (`set`, `png`, `stats`, `road`), and the address switches `?lit=`, `?az=`, `?el=`, `?zoom=`, `?ms=` (hold the signal at a moment) and `?measure=<port>` (post the frame rate to a local listener). Checked on the Mac: in the app's pane at 1,024 × 768 and 820 × 1,180, and in Safari (60 frames a second while turning, the brain first seen 0.3 to 0.5 s after opening, from a local server). **Not tried on an iPad.** `tools/check-deploys.sh` passes.

**`active/time-machine.html`, `js/deep-time.js`, `stories/curves/people-deep.json` and `sea-level-deep.json`, 22 Nov 2026, later — the deep sea and the deep People line wired in** (Michael: "Wire both in"). The Time Machine's *People* reads `people-deep.json` (band, log scale, from 315,000 years ago; 8.3 billion at 2026, the UN figure not yet checked at its site); `people.json` stays, regenerated by the script, and is read by no page. Its *Sea level* is one line the page joins from `sea-level-deep.json`, then `sea-level-ice-ages.json` (the last 20,000 years of which are the Lambeck curve's); `sea-level.json` is still fetched, for its words and its how-sure on After the ice. The map's sea still reads `sea-level-ice-ages.json` alone. `js/deep-time.js`: a curve's `howSure` may be a function of the span on show. The page: `sayPeople` under a million, `saySea` above today's sea, two source lines, stamp `2026-11-22 efb33bc · deep graphs`, module query `?v=2026-11-22c`. The two curve files' `_about` now name their reader (changed in `tools/curves-deep-time.py` and regenerated; no point changed). `tools/check-deploys.sh` on the page: no errors.

**`stories/deep-time-events.json` and `stories/timeline-events.json`, 22 Nov 2026 — the rhythm rewrite of the first three After the Ice batches** (`CWVault/claude/Rewrite-Rhythm-02.md`; the vault files `CWVault/claude/Events-Batch-01.md`, `-02.md` and `-03.md` are the source and both stores are GENERATED, rebuilt with `tools/events-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand). 196 and 119 events as before, none added, none gone, the order the same. In each store the same 55 records changed, compared record by record with the store before, and in every one the More and nothing else: the 19 of batch 1 but *Nok heads* (*Maize* to *Great Zimbabwe*), the 21 of batch 2 (*Chillies reach Asia* to *The Green Belt*), the 15 of batch 3 (*The ice lets go* to *The Great Pyramid*). Labels, dates, summaries, references and places are as they were. Read in place on `active/time-machine.html` in the pane: *Maize*, *Ötzi*, *Krakatoa*, *Florentine Codex*, *The ice lets go*, *The Great Pyramid*. No page changed.

**`stories/curves/`, `js/deep-time.js`, `active/time-machine.html` and `stories/deep-time-periods.json`, 22 Nov 2026 — the plots' data as checked on 9 Oct, built at last; editor pass 10** (`CWVault/claude/Editor-Pass-10.md`; the data from the Data sections of `CWVault/claude/Plots-Deep-01.md`, by `CWVault/claude/Prompt-Build-Plots-Deep-01.md`, parts 1 and 2 only). Every file in `stories/curves/` but `ocean-volume.json` is now GENERATED by `tools/curves-deep-time.py --data tools/data/noaa-sea-level` (the two NOAA text files it reads are kept there, 3 MB, outside this folder); never edit one by hand. `people.json` and `sea-level.json`, made by hand on 30 Sep, are made by the script too. Changed: `oxygen.json` (30 points), `day-length.json` (15; it begins at 4,510 Ma with a day of 5 hours), `minerals.json` (13; 4,300 at today), `sun-and-inside.json` (the inside begins at 4,510 Ma, 12 points), `crust-and-land.json` (four values; now indented like the rest), `sea-level.json` (26 points, each now `[year, metres, low, high]`), `sea-level-ice-ages.json` (855 points; the last 20,000 years are `sea-level.json`'s, so it reads 0 at today), `people.json` (points unchanged). New fields a file may carry: `today` (the value now), `fade` (the store year before which the plot is not drawn or read) and `sayToday` (the words at the marker at today; `minerals.json` only); a second series carries its own. `js/deep-time.js` draws `today` as a faint dashed line, draws nothing before `fade`, and says `sayToday` at today; `active/time-machine.html` loads it as `deep-time.js?v=2026-11-22` (the other two pages that load the module draw no curve and keep their tags). **New and read by no page:** `sea-level-deep.json` (the sea, 540 to 3 million years ago, a guess with a band) and `people-deep.json` (People from 315,000 years ago with a band and a log scale). Both wait for Michael's word; `prototypes/plots-before-after-2026-11-22.html` (not served) shows each drawn. `active/time-machine.html`: the Day length line of the sources (Williams, 2000; Meyers and Malinverno, 2018; Lantink and others, 2022; Mitchell and Kirscher, 2023) and the stamp, `2026-11-22 461ee0e · graphs`; checked with `tools/check-deploys.sh`, no errors. `stories/deep-time-periods.json` rebuilt: two records changed (*The last ice age* and *Ice sheets*, "120 to 130 metres"). No plot's words are in any store.

**`stories/deep-time-events.json`, 22 Nov 2026 — editor pass 7 applied, the second over the deep-time events** (`CWVault/claude/Editor-Pass-07.md`; the vault files `CWVault/claude/Events-Deep-03.md` and `-04.md` are the source and the store is GENERATED, rebuilt with `tools/deep-events-from-vault.py`, not edited by hand). 196 events as before, none added, none gone, the order the same. Nineteen records changed, compared record by record with the store before, and nothing else but the version date: *Little balls*, *Gaskiers*, *Mistaken Point*, *Charnia*, *Dickinsonia*, *Bites and shells*, *Animals, fossils* (`animals-kept`), *Chengjiang*, *Burgess Shale*, *Plants ashore*, *Short, sharp ice*, *Jaws*, *Animals ashore*, *Tiktaalik*, *Land egg*, *Coal*, *The Great Dying*, *Dinosaurs*, *Pangaea cracks*. The More changed in all 19; the summary too in *Gaskiers* and *Dinosaurs*; the references too in *Gaskiers*, *Animals ashore* (one line added) and *Land egg*. Read in place on `active/time-machine.html` in the pane, all 19. No page changed.

**`stories/deep-time-events.json`, 21 Nov 2026 — one event added: *First trilobites*, UNCHECKED** (Michael's prompt `CWVault/claude/Prompt-Add-First-Trilobites-01.md`; the source is the new `CWVault/claude/Events-Deep-08.md`, the event copied word for word from `CWVault/claude/Event-First-Trilobites-01.md`; the store is GENERATED, rebuilt with `tools/deep-events-from-vault.py`, which took the new file without change, and not edited by hand; built and reported, the commit and the push on Michael's word). 196 events where there were 195. Compared record by record with the store before: `first-trilobites` is new (521 Ma ± 2, between `animals-kept` and `chengjiang`; chunk Animals, Trilobites, Shells; weight 2, proposed; no Line), no record gone, none changed, and `sources` gains the new file. The record is built on Michael's reading of 21 Nov and has not been through the checkers (`checked: false`); it waits for the next editor pass. Two things in it are as the draft wrote them and not as the other records are: `kind` is "a crop or animal", outside the closed list (`kindNote`), because of the leading "a"; and `placeNow.name` carries the whole Place now line, so the More's "The evidence is at" line shows two stars and ends in two full stops. `experiments/time-lab.html` from step 10c arrives on this event; `active/time-machine.html` shows it at 521 Ma. No page changed.

**`stories/deep-time-periods.json` and `stories/deep-time-events.json`, 21 Nov 2026 — editor pass 9 applied, the first over the periods** (`CWVault/claude/Editor-Pass-09.md`; the vault files `CWVault/claude/Periods-Deep-01.md`, `-02.md` and `-03.md` are the source and both stores are GENERATED, rebuilt with `tools/periods-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand; built and reported, the commit on Michael's word). `deep-time-periods.json`: 30 periods as before, the order the same. Twenty-one records changed, compared record by record with the store before, and nothing else but the version date: *Molten*, *Oxygen*, *Big cells*, *Animals*, *Soft bodies*, *Dinosaurs*, *Shells*, *Green land*, *Fish*, *First dinosaurs*, *Giants*, *Recovery*, *Heat*, *Ice*, *Lucy*, *Hand axes*, *Mammoths*, *The last ice age*, *Hippos in London*, *Ice sheets*, *After the ice*. The More's paragraphs in each, and its word count in all but the six whose count did not move or whose file carries none (*Molten*, and file 2's five); the summary in six (*Animals*, *Soft bodies*, *Giants*, *Hand axes*, *The last ice age*, *After the ice*); the references in two (*Big cells*, a reference's note; *Green land*, one new line, Loron, Cooper and others, *Science Advances*, 2026); `opensTo` in *After the ice*. No name, id, span, official name, Known-from, Inside-it or Pictures-wanted line changed. The italic names of events in a period's summary and More are now the labels on the line (*Moon forms*, *Oceans form*, *Oldest rock*, *Oxygen alone*, *Rust*, *Animals, fossils*, *Oldest flowers*); no period's words say "Time Machine". `deep-time-events.json`: 195 events as before, none added, none gone, the order and the aliases the same. Four records changed, the events the period files carry: `lystrosaurus`, `dimetrodon` and `lucy` in the More, `big-footprints` in the More and the summary. `stories/timeline-events.json` is untouched. The Watch lines, notes and Checked lines stay in the vault and are not in either store. Read in place on `active/time-machine.html` in the pane, all twenty-one periods and the four events. No page changed.

**`stories/deep-time-events.json`, 20 Nov 2026 — editor pass 8 applied** (`CWVault/claude/Editor-Pass-08.md`; the vault files `CWVault/claude/Events-Deep-05.md`, `-06.md` and `-07.md` are the source and the store is GENERATED, rebuilt with `tools/deep-events-from-vault.py`, not edited by hand; built and reported, the commit on Michael's word). 195 events as before; none added, none gone, the order the same. Twenty-one records changed, compared record by record with the store before, and nothing else but the version date: `triassic-ends`, `archaeopteryx`, `flowers` (label *Oldest flowers*), `the-asteroid`, `hot-spike`, `antarctica-freezes`, `grasslands`, `hot-country-grasses`, `walking-upright`, `panama-closes`, `ice-by-turns`, `homo-sapiens`, `last-glacial-maximum`, `sulawesi`, `lebombo-bone`, `flutes`, `el-castillo`, `lady-of-brassempouy`, `lascaux`, `ishango-bone`, `altamira`. The More's paragraphs and word count in each (two keep their count, *Hot spike* and *Ice by turns*, at 350); the summary in four (`flowers`, `hot-spike`, `ice-by-turns`, `altamira`); the references in three (`antarctica-freezes`, a reference's note; `lascaux`, one new line, Reiche, Beck and others, *PNAS*, 2026; `altamira`, Cartailhac's volume and pages in place of "(title to confirm)"); `knownFrom` in `lascaux`. No id, label, age, place, kind or weight changed. The Watch lines, notes and Checked lines stay in the vault and are not in the store. `stories/timeline-events.json` is untouched. Read in place on `active/time-machine.html` in the pane, all twenty-one. No page changed.

**`stories/timeline-events.json` and `stories/deep-time-events.json`, 19 Nov 2026 — batch 8 loaded: the ten daily events, read by editor pass 6** (`CWVault/claude/Editor-Pass-06.md`; the source is the new `CWVault/claude/Events-Batch-08.md`, gathered from the daily files of 16 Nov with the editor's changes applied; the stores are GENERATED, rebuilt with `tools/events-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand; built and reported, the commit on Michael's word). Ten records added and nothing else, compared record by record with the stores before: `dufuna-canoe` (−6200), `budj-bim` (−4600), `belitung-wreck` (830), `jikji` (1377), `oranjemund-wreck` (1533), `sequoyah` (1821), `sobral-eclipse` (1919), `coelacanth` (1938), `monarch-winter` (1975), `ozone-hole` (1985). The timeline store goes from 109 events to 119; the one store from 185 to 195 (74 deep, 119 timeline, the two September survivors), 87 aliases and 2 cut as before. None replaces an older record. Weights are proposed at 2 for all ten. The tools: batch 8 is in the converter's sources, and it now stops at a `*Watch:*` line inside a More (the daily files put it there; a Watch line is for us and stands after the Checked line). No page changed. `budj-bim` and `dufuna-canoe` are `precision: century` on Michael's word, "Yes, century", 19 Nov (the daily files say millennium): the Time Machine rounds a millennium-precision "about" date to 500 years and would have written 6,500 and 8,000 years ago; it now writes 6,600 and 8,200, as the batch does.

**Dates by `Ruling-Dates-01.md`, 17 Nov 2026 — the after-the-ice count retired from everything she reads** (Michael's ruling of 17 Nov; his prompt `CWVault/claude/Prompt-Convert-Dates-01.md`; surveyed first, then built on his word, "Yes, go ahead", and the rounding rule approved on his word, "Rule is right", 18 Nov; committed 18 Nov on his word, "Commit"; not pushed). A date she reads is the ordinary date with the years ago in parentheses: `1000 BCE (3,026 years ago)`, `About 6200 BCE (about 8,200 years ago)`. **The stores:** `stories/timeline-events.json` and the same 109 records in `stories/deep-time-events.json` now hold `more.dateLine` as `{ ordinary: { text, about, lead? }, calendar: { year, bce } }`; `count` and `ago` are dropped, not left unread (a stored years-ago goes stale each January, and the new one-line blocks carry no count, so the records could not stay uniform). No `year` changed. `calendar.year` is the year as the date writes it (508 for 508 BCE, whose store year is −507). **The builders:** `tools/events-from-vault.py` reads both the old three-line block and the new one-line one, takes the parentheses out of a summary's opening date, reads `probably` on a Year line, and checks the date line's year against the Year line in place of the old count check; `tools/deep-events-from-vault.py` changed only in its words. **`js/deep-time.js` (`?v=2026-11-17b`):** `timelineDateLines` is gone; a timeline record's date line is one line, written by `timelineDateLine`, the years ago worked out from `CW.THIS_YEAR` when it is drawn (BCE year plus this year, or this year less the CE year; an exact date the exact sum; an "about" date (the Year line's `about`, or a date line that opens About or Probably) rounded by `precision`: millennium to the nearest 500, century to the nearest 100, anything finer to the nearest 10, with its own "about"). `cwDeepTime.summaryText(rec)` puts the same parentheses after the date that opens a summary (106 of 109; the three whose date is woven into the sentence stay as prose), `cwDeepTime.dateLine(rec)` and `cwDeepTime.yearsAgo(rec)` are public. **The axis:** a line wholly inside the last 12,000 years (After the ice and every line opened beneath it) writes its title, readout, bracket dates and mark tooltips in ordinary years (`9700 BCE`, `825 CE`, `1816`), and in Full words or press-and-hold with the years ago after them; deep lines are untouched, ago only. **The stepping CSS stays** in `active/time-machine.html` and `experiments/time-lab.html`: deep date lines still have a second line (the tail) and use it; a timeline record now has one line and is not stepped. **`js/cw-time.js` (`?v=2026-11-17` on the pages below):** `CW.yearsAgo`, `CW.agoWords`, and on load every `[data-cw-ago]` element gets its parentheses, so a story's subtitle is right in any year. **Subtitles:** `active/hokusai-the-great-wave.html`, `van-gogh-starry-night.html`, `vermeer-girl-with-a-pearl-earring.html`, `professor-neckers-drawing.html`, `have-you-thought-of-a-story.html`, `geo-1-glass-circles.html` and `template-story.html`: `1830 (196 years ago)`, `About 1665 (about 360 years ago)`. `experiments/index.html`: the Time lab's line says "counted from 10,000 BCE, when the ice let go". Stamps `2026-11-17 dd1bd3d · dates` on the seven pages and the Time lab. Read in the pane: five events on the Time Machine (Suez Canal, Fibonacci, Algebra, Writing at Uruk, Ice lets go), each one date line and the right sum for 2026; three subtitles; a deep More still two lines. **The vault, 18 Nov:** the 114 date blocks in `CWVault/claude/Events-Batch-01` to `-07`, `Timeline-Samples.md` and `Events-Daily-2026-11-16.md` are now one line in the new form, with the figure true in 2026 by the same rule; 111 summaries carry the parentheses after their opening date (the three woven ones, Teotihuacan, Hawaiʻi, Ibn al-Haytham, not); nothing else in any event changed. The store rebuilt from the converted files is identical to the one built from the old ones. Eight subtitle lines in six `Story-*.md` files rewritten.

**`stories/deep-time-events.json`, 17 Nov 2026 — editor pass 5 applied, and Hazen's names dropped** (`CWVault/claude/Editor-Pass-05.md` and `CWVault/claude/Editor-Pass-05-Labels-01.md`; the vault files `Events-Deep-01.md` and `Events-Deep-02.md` are the source and the store is GENERATED, rebuilt with `tools/deep-events-from-vault.py`, not edited by hand). Seventeen records changed and nothing else, compared record by record with the store as committed: the words of the More in oldest-grains, gathering, big-thwack, black-earth, blue-earth, grey-earth, bombardment, kenorland, cyanobacteria, short-days, oxygen-in-the-air, banded-iron, bangiomorpha, rodinia-cracks, snowball-one, snowball-two and the-thaw; the summary too in bombardment, oxygen-in-the-air and bangiomorpha; `label` *Black Earth* to *Crust forms* (black-earth) and *Grey Earth* to *Oldest rock* (grey-earth); a reference line each in big-thwack and black-earth; `source.section` of the four renamed headings (*3. Moon forms*, *4. Crust forms*, *5. Oceans form*, *6. Oldest rock*). **The four ids did not move** (big-thwack, black-earth, blue-earth, grey-earth): the tool makes an id from the heading, so it now reads two optional lines in an event, `**Id:**` (the id to keep when a heading is renamed) and `**Also called:**` (the old names, comma-separated), written to the record as `alsoCalled` and, where an old name's slug is not the id itself, into `aliases`. One alias added, `moon-formed` → `big-thwack` (87 where there were 86), so *Moon formed* in the period *Molten* resolves for the first time; *Big thwack*, *Black Earth*, *Blue Earth* and *Grey Earth* resolve by the kept ids. `art/stories/deep/manifest.json` keys its pictures on those ids (`event-big-thwack`) and was not touched. 185 events as before, the ids in the same order; `version` moved from 2026-11-16 to 2026-11-17, set by the tool. `stories/timeline-events.json` and `stories/deep-time-periods.json` not rebuilt (no file of theirs changed; no period's or plot's words changed). The Watch lines, notes and Checked lines never enter the store. All seventeen read in the pane on `active/time-machine.html`, drawn by the page's own code from the store it loads; the six events of *Molten* tapped on its line. Not on an iPad.

**After the Ice retired, 16 Nov 2026** (Michael's ruling of 15 Nov, "The after the ice can go", in `CWVault/claude/Editor-Pass-04-02.md`; carried out on his word, "Yes, remove it"). Moved out of the publish directory to `../outdated-files/`, so Netlify no longer serves them: `active/after-the-ice.html` (now `after-the-ice-retired-2026-11-16.html`), its store `stories/after-the-ice-events.json` (now `after-the-ice-events-retired-2026-11-16.json`) and its four icons `art/icons/after-the-ice-icon-a-256` and `-b-256`, `.png` and `.svg` (now `after-the-ice-icon-…-retired-2026-11-16`). `stories/gallery.json` lost its *After the Ice* entry (the Time Machine's entry was already there). `_redirects`: the two experiments addresses and two new lines for `/active/after-the-ice.html` and `/active/after-the-ice` all land on `/active/time-machine.html` (301). `active/time-machine.html`: two comments only (her line's key `cw-after-the-ice` stays, so her line is kept; stamp unchanged). `tools/deep-events-from-vault.py` still needs the September store, for the two survivors (`jomon`, `starry`) and the aliases of her line's old ids, and now reads it from `outdated-files/`; both stores rebuilt and compared record by record: in `deep-time-events.json` only the `source.file` of `jomon` and `starry`, the `sources` list and `_about` changed; in `timeline-events.json` only `_about`. `stories/world-events.json` and `stories/places.json`, which the page also read, stay (the story pages read them). Not looked at in a browser; the redirects are untested until the push. Older entries below that describe the page, its store and its icons are history.

**`stories/deep-time-events.json` and `stories/timeline-events.json`, 16 Nov 2026 — editor pass 4 applied** (`CWVault/claude/Editor-Pass-04-02.md`; the vault files are the source and the stores are GENERATED, rebuilt with `tools/events-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand). In each store the same four records changed and nothing else: franklins-kite (*once a printer in Philadelphia*; `more.words` 354 to 349), galvanis-frogs and voltas-pile (*doctor* to *physician*; counts unchanged at 350 and 347) and van-gogh-in-arles (`label` *Van Gogh in Arles* to *Van Gogh*; the id and the heading stay). 109 and 185 events as before, the ids in the same order; `version` of `deep-time-events.json` moved from 2026-11-15 to 2026-11-16, set by the tool. `deep-time-periods.json` not rebuilt (no period file changed). The Watch line on *First web page* and the Frankenstein note stay in the vault; the parsers do not read them. The stores compared record by record before and after; not read on the Time Machine page, in the pane or on an iPad.

**`stories/deep-time-events.json` and `stories/timeline-events.json`, 15 Nov 2026, afternoon — editor pass 3 applied** (`CWVault/claude/Editor-Pass-03.md`; the vault files are the source and the stores are GENERATED, rebuilt with `tools/events-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand). In each store the words of the same three records changed and nothing else: stonehenge (*scientists* to *geologists*, twice), iron (*a team using X-rays*; `more.words` 344 to 347) and aotearoa (*a team*, *the team*, *archaeologists*; `more.words` 346 to 347). 109 and 185 events as before, the ids in the same order, `version` unchanged. `deep-time-periods.json` not rebuilt (no period file changed). The three Watch lines (Stonehenge, Jerwan aqueduct, Teotihuacan) and the Jerwan note stay in the vault; the parsers do not read them. The stores compared record by record before and after; not read on the Time Machine page, in the pane or on an iPad.

**`stories/deep-time-events.json` and `stories/timeline-events.json`, 15 Nov 2026, later still — *Nok heads* rewritten for rhythm** (the sample in `CWVault/claude/Editor-Pass-02.md`, approved by Michael; GENERATED, rebuilt with `tools/events-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand). In each store the one record `nok-heads`: its More's paragraphs, eight where there were nine, and `more.words` 294; nothing else. Read on the Time Machine page in the pane on the Mac; not on an iPad.

**`stories/deep-time-events.json` and `stories/timeline-events.json`, 15 Nov 2026, later — editor pass 2 applied** (`CWVault/claude/Editor-Pass-02.md`; the vault files are the source and the stores are GENERATED, rebuilt with `tools/events-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand). In each store the words of the same twenty-five records changed and nothing else: chillies-reach-asia, timbuktus-books, the-silver-mountain-at-potosi with its summary, florentine-codex, huaynaputina-erupts, the-last-dodo with its summary, tupaias-map, haiti-becomes-free, suez-canal, krakatoa, tunguska, andromeda-is-another-galaxy, the-biggest-earthquake, footprints-on-the-moon, the-green-belt, the-ice-lets-go, figs-at-gilgal, rice-on-the-yangtze, catalhoyuk, a-lake-drains-the-world-cools, cattle-in-a-green-sahara, the-uluburun-ship, caral, franklins-kite and lumiere-show, with eighteen `more.words` counts. `deep-time-periods.json` not rebuilt (no period file changed). The Watch lines stay in the vault; the parsers do not read them. Read on the Time Machine page in the pane on the Mac, 15 Nov, drawn by the page's own code from the store; not on an iPad.

**`stories/deep-time-events.json`, `stories/timeline-events.json` and `stories/deep-time-periods.json`, 15 Nov 2026 — editor pass 1 applied** (`CWVault/claude/Editor-Pass-01.md`; the vault files are the source and the stores are GENERATED, rebuilt with `tools/events-from-vault.py`, `tools/deep-events-from-vault.py` and `tools/periods-from-vault.py`, none edited by hand). `deep-time-events.json`, which `active/time-machine.html` reads: the words of twelve records changed (maize, storegga-slide, thera-erupts, rhind-papyrus, lapita-voyagers, nok-heads, kalinga-war, antikythera-mechanism with its summary, diamond-sutra, great-zimbabwe with a fifth reference, ishango-bone, big-footprints), six `more.words` counts, and `version` 2026-11-15; nothing else. `timeline-events.json`, which no page reads: the same ten batch-1 records, and *The ice lets go* now says the sea was 120 to 130 metres lower, an edit made to `Timeline-Samples.md` after this file was last built on 9 Oct and already in the one store. `deep-time-periods.json`: `version` only (the period batch's one changed word is in an event, *Big footprints*). `stories/after-the-ice-events.json` not touched: it holds the September records, and no batch-1 words. The Watch lines stay in the vault; the parsers do not read them. Read in place on the Time Machine in the pane on the Mac, 15 Nov; not on an iPad.

**`experiments/two-eyes.html` and `experiments/pond.html` (new), `art/icons/two-eyes-icon-256.png` (new) and `experiments/index.html`, 12 Nov 2026 — two benches from a chat, the first of a new strand, *Evolution of neurons* (a working name)** (Michael's request of 12 Nov, pasted into a Claude Code session; built on `5a16f883`; checked in the pane at 1,024 × 768 and 768 × 1,024, not on an iPad; committed and pushed on his word in the request, `bc697fac`). Both pages arrived from a claude.ai chat of 12 Nov as one file each, plain canvas, not built to `Standard-Interactives.md`; sha256 on arrival two-eyes `b3c18091…`, pond `d1a2c42f…`. The simulations and their numbers are untouched: Michael's ruling is that they were tested and that the timing (the crossed wires take the pond in about a minute) stands. The changes, the same in each: the Google Fonts link (Bricolage Grotesque) gone, so nothing loads from outside; `font-family` Georgia; a tab and home-screen icon; the stamp `2026-11-12 5a16f88 · a sketch from a chat`, logged to the console. Nothing else about the look. A headless run of the pond's own step at 60 frames a second (three seeds, both window shapes) put the crossed wires at about 90% of the pond by 50–60 s, and the straight wires winning under *Make the light burn*. Listed at the top of `experiments/index.html`, *Two eyes, two oars* first.

**`experiments/two-galaxies-meet.html` and `experiments/the-day-the-moon-was-made.html` (new) and `experiments/index.html`, 12 Nov 2026 — two simulation sketches from a chat, published for Michael to send Eileen** (Michael's prompt `CWVault/claude/Prompt-Publish-Sketches-01.md`, which covers the unrun `Prompt-Publish-Two-Galaxies-01.md`; the report `CWVault/claude/Report-Publish-Sketches-01.md`, two pictures in `CWVault/claude/Publish-Sketches-01-Nov12/`; built on `47fb78b9`; checked in the pane at 1,024 × 768 and 768 × 1,024, not on an iPad; reported first, as the prompt asks; then committed and pushed on Michael's word, "Commit and push", `a796b122`, this session's hunks only). Both pages arrived from a chat as one file each, plain canvas, no shared scripts, no three.js, not built to `Standard-Interactives.md` and not meant to be yet; their sha256 matched the prompt's before anything was touched. The one change to each: the stamp, two lines at the top of its one script, `2026-11-12 47fb78b · a sketch from a chat`, logged to the console (sha256 after: galaxies `86911a5d…`, Moon `858792a3…`). No tab icon (the prompt said nothing else; Michael's call). Listed on `experiments/index.html` at the top, the Moon first, in the prompt's words.

**`experiments/time-lab.html` and `stories/deep-time-events.json`, 17 Nov 2026 — the Time lab bench, step 8: Ga, a shorter text block, and small repairs** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-08.md`; the report `CWVault/claude/Report-Time-Lab-Bench-08.md`, fifteen pictures in `CWVault/claude/Time-Lab-Bench-08-Nov17/`; built on the working tree at `f511ad71`, where the dates session's uncommitted lines sit in the same files; checked in the pane at 1,024 × 768 and 768 × 1,024, not on an iPad or the simulator; reported first, as the prompt asks; committed on Michael's word, "Yes", 18 Nov, `8d3cfe1f`, this session's hunks only; pushed on his word, "Push it", 18 Nov). Stamp `2026-11-17 f511ad7 · time-lab step 8`. **Ga, not Ba** (Michael's word, 17 Nov; the ruling of 18 Oct stands): `AGO_UNITS` writes *Ga*, so the flags, the handle, the period area's first line, the event line and the ends of the 4.6 billion's rows all do; one dated line appended to `Rulings-Sept-2026.md` and `00-DECISIONS.md`. **The two areas under the Earth** share the mosaic's width 42 to 58, the event area the larger (`LOOK.areasShare`), and the page measures the block side by side and one over the other and takes the shorter, side by side only where the period column is at least 200 px (`LOOK.areasColMin`): 152 px at 1,024 (step 7: 174), 267 px at iPad size, one over the other (step 7: 246; the years ago on an event's first line cost a line there). **18 Nov, on Michael's word, "Yes, use the gutter":** the block runs on through the right gutter to the column's edge (`LOOK.areasGutter: true`): 131 px at 1,024, side by side; 202 px at iPad size, one over the other; the timeline hides 29 px at 1,024 × 768. Bench only: `?areas=tiles` ends the block at the last tile again; `?areas=side` and `?areas=stack` force either way. **Dates under `Ruling-Dates-01.md`:** an event inside the last 12,000 years writes its ordinary date and the years ago in parentheses on its first line (*29 August 1831 (195 years ago) · Faraday's ring*), the years ago from `js/deep-time.js`'s `cwDeepTime.yearsAgo`, and from the same sum on this page for the two September records with no More; the flags and the handle write calendar years to Civilization's start, so its left flag reads *10,000 BCE*, not *12 ka*; *ka* from 12,000 years to a million. **On the 4.6 billion the Small Earth** gives up height until the timeline is in sight on arrival, 120 px at the least (`LOOK.earthMin`): 120 px at 1,024 × 768, with 40 px of the events' names still under the fold; where even that would leave the line hidden (an iPad upright) it keeps its third. ***Sound OK?*** asks at the foot of the left column, under *Select years*. ***from the start*** (the menu word, shortened) shows on the 4.6 billion and Complex life only; from Humans down the page counts in the ordinary way and her choice returns with her (`COUNT.want`). ***How this works*** carries Michael's draft sentence for tapping and *select*. **The store:** the summaries of `jomon` and `big-footprints` shortened in their sources (`outdated-files/after-the-ice-events-retired-2026-11-16.json`, the retired September store the build still reads, and `CWVault/claude/Periods-Deep-02.md`) and the store rebuilt with `tools/deep-events-from-vault.py`: 185 records, those two summaries and nothing else. *Farms* in the page's `PERIODS_12` trimmed to 27 words. New bench hooks on `cwLab`: `measureAreas`, `fit`, `eventFirstLine`, `agoParen`. Not in this step: the 13.8 billion rung, place marks, play and trips, the graphs, the probe, *Cut open*, the front door, the stories' Worlds, the swap.

**`experiments/time-lab.html`, 16 Nov 2026 — the Time lab bench, step 7: Michael's adjustments** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-07.md`; the report `CWVault/claude/Report-Time-Lab-Bench-07.md`, thirty pictures and one screen recording in `CWVault/claude/Time-Lab-Bench-07-Nov16/`; built on `cad0ed3c`; checked in the pane at 1,024 × 768 by pointer and 768 × 1,024 by finger events and on the iPadOS 26.5 iPad Air simulator by real taps and swipes, not on a real iPad; reported first, as the prompt asks; then committed on Michael's word, "Commit the working tree changes", this session's hunks only; not pushed). Stamp `2026-11-16 cad0ed3 · time-lab step 7`. `experiments/time-lab.html` only. **The Earth's three views are one word** naming the next (Small Earth → *Large Earth* → *Map* → *Small Earth*). **Every mosaic but the 4.6 billion is one line of blocks no taller than one row of the 4.6 billion,** at both widths (`LOOK.lay`: Complex life 8 tiles tall in blocks of 200 million, Writing 5 and Paper 4 in blocks of 1,000 years; nothing merged). **Select and back:** a tap on a period or a drag only marks it (`state.mark`); *select*, above the mosaic's right corner, gathers it, the periods' names above the line; *back*, in the same place and the only one on the page, undoes the last select, focus or pull and restores the line, the flags, the year, the event and the mark. **The move takes twice as long** (1,680 ms, 1,880 with a merge; 1,904 ms taken on the simulator) **and plays both ways:** a Select years word going out to a larger span is the going-in move reversed; none of the 56 pairs cuts. **Full screen on a touch device is a full page** (`html.fullpage`; *Leave full screen*): on the simulator the browser's own full screen was left by a one-finger downward swipe on the Earth, which the page already takes for itself, so the page cannot stop it; Safari's bars stay in the full page. `?full=page` / `?full=browser` are bench only. **Two text areas under the Earth, driven by what she has selected:** the period area on the mosaic's left edge (span and length; name in bold; description; the whole mosaic's from `WORDS.whole`, `spanNames`, `spanTexts` when nothing is selected) and the event area (date and label; summary ending in *More*), each of a fixed height measured to hold the longest text in the store (`sizeAreas`: 131 and 174 px side by side at 1,024; 109 and 131 px stacked at iPad size); pointing writes in neither; line one is gone. ***years from the start* / *years ago*** under Information (`COUNT`, one block built to be struck; `?count=start`): the period area's first line, the flags, the handle, the 4.6 billion's row labels and an event's date; calendar years inside Civilization in both modes. Bench hooks added to `window.cwLab` (mark, setMark, clearMark, doSelect, firsts, areas, count, earthStep, full, nesting, stack); step 6's `?drag=` and its bench switch are gone.

**`experiments/time-lab.html`, 12 Nov 2026 — the Time lab bench, step 6: Select years, and the mosaic gathers** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-06.md`; the report `CWVault/claude/Report-Time-Lab-Bench-06.md`, thirty-three pictures, two short screen recordings and four sounds in `CWVault/claude/Time-Lab-Bench-06-Nov12/`; built on `0f55db97`; checked in the pane at 1,024 × 768 by pointer and 768 × 1,024 by finger events and on the iPadOS 26.5 iPad Air simulator by real taps; reported first, as the prompt asks; then committed and pushed on Michael's word, "please commit and push", `30bc7d5c`, this session's hunks only). Stamp `2026-11-12 0f55db9 · time-lab step 6`. **Eight spans** under Select years (`WORDS.scales`): 4.6 billion, Complex life, Humans, Civilization, Writing, Paper, Machines, Computing, every one to now; `WINDOWS` generalised — blocks of ten columns `colH` tiles tall (`LOOK.colH`), one row of blocks for the new ones; Complex life, Writing and Paper cut from the 4.6 billion and Civilization (`from`, the same glass), Machines and Computing a year a tile in the 12,000's periods' colours (`first`); Civilization's last decades apart in their own frame (`apart`, `LOOK.apartGap`), no clear glass. Layout as a value (`computeLayout`, `rectIn` with `blockX`, `cameSheets`, `drawMosaic`), `placeUnder`; Select years clamped under the menu (`LOOK.selectBelowMenu`). **The gathering:** a selected period's tiles into one line above the timeline (`gatherOf`, `lineLayout`, `drawLine`; merged by tens under `LOOK.lineReadable`, a merged tile its middle tile's colour and glow); the move on its own canvas `#moveCv` (`viewOf`, `planMove` — same tile travels, finer comes out of coarser, coarser gathers from ten — `moveFrame`, `startMove`, `endMove`, `LOOK.move`, 840 / 940 ms, clipped to the closing box); `transition` (move, back in reverse, cut); stack entries carry the mosaic state for *back*; a Select years word inside the mosaic showing moves, else a cut; reduced motion (or `?motion=reduce`) cuts and the line jumps. Bench switches in How this works: the tiles go *fade / fall / ripple*, the sound *shuffle / glass / brush*, a drag gathers *yes / no* (`?vanish=`, `?sound=`, `?drag=stay`). **The sound** under Ruling-Sound-01: *Sound OK?* (`#soundAsk`) the first time a move would sound, the answer site-wide in `localStorage` `cw-sound` (`on` / `off`, the key `js/glass.js` reads), *Sound on* / *Sound off* (`#wSound`) under Information; three candidates synthesised in the page (`SOUNDS`), one sound a move. How this works: one sentence rewritten for the eight spans and a placeholder sentence on the gathering. Bench hooks on `window.cwLab`: `move` (`active`, `finish`, `hold`, `last`, `plan`), `gather`, `showing`, `bench`, `sound` (`answer`, `set`, `render` off-line), `layoutOf`; the readout gives the last move's designed and taken time.

**`experiments/time-lab.html`, 12 Nov 2026 — the Time lab bench, step 5: the labels and the menu** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-05.md`; the report `CWVault/claude/Report-Time-Lab-Bench-05.md`, twenty-three pictures in `CWVault/claude/Time-Lab-Bench-05-Nov12/`; built on `f90aa9fc`; checked in the pane at 1,024 × 768 by pointer and 768 × 1,024 by finger events; reported before committing; committed and pushed on Michael's word, "commit it and push", `2575c7f7`, this session's hunks only). Stamp `2026-11-12 f90aa9f · time-lab step 5`. **Years short:** `agoWord(ma, step, exact)` writes every year ago (Ba, Ma, ka, the calendar year inside `LOOK.calYears`, now), `agoSpan` joins two, `shortDate` shortens an event summary's date; the 12,000's round edges rounded to their place (`ROUND_EDGES`); `flagWord`, `spanEndWord`, `spanWords`, `decadeWord`, `markTitle` and the readout use them; `ageWord` and `maWord` gone. **Labels:** `placeLabels` rewritten — flags' years outside, the handle's year on the row above (`.handle-label` top 1 px), a flag the handle stands on not drawn, the span on the labels' row between the pennants or up a row (`.span-word.up`) or not drawn; `handleTo` gives the handle a flag's exact year within 1.5 px. **Now:** `pastEnd` (a drag past the mosaic's end is the last tile), `toNow` in `chooseSpan` and `endPull`. **focus / back** side by side at the top right (`STR.wordsLeft`). **Menu:** Earth (`#wFull`, `#wLarge`, `#wSmall`, `#wFlat`, the view's Reset renamed and last) and Information (`#wCities`, `#wCoasts`, `#wMarkers`); `setPeriods`, `state.periods`, `LOOK.dimRest` and the bench's small / large gone. **Coastlines and markers** (the module script): two canvases over the stage (z-index 1 and 3, the Earth's places 2), the 0 m rings of `art/maps/world-tiles/contours-0.json` and her markers carried by plate via `earth.project` / `projectFlat`, each point's plate by a copy of the Earth's `plateAt` on `stories/plates/continents.json` (fetched a second time); bench hook `window.cwOverlay`. **Select years** in `#lower` with the credit, centred on the mosaic (`placeSelect`). New bench hooks on `window.cwLab`: `agoWord`, `shortDate`, `spanWords`, `setCoasts`, `setMarkers`, `placeSelect`.

**`js/cw-number.js`, `js/glass.js`, `experiments/construct-coordinates.html`, `experiments/construct-coordinates-v2.html`, `experiments/fog-map.html`, `experiments/same-glass-bench.html` and the stamps of the five other pages that load the number code (`active/geo-1-glass-circles.html`, `active/glass-geometry.html`, `active/glass-multiplication.html`, `experiments/geo-2-glass-wright-window.html`, `experiments/glass-module-bench.html`), 12 Nov 2026 — the boards brought to the plane's house rules** (Michael's rulings of 12 Nov, `CWVault/claude/Ruling-The-Plane-02.md`, rules 1, 5 and 7; his prompt `CWVault/claude/Prompt-Fix-Plane-Rules-01.md`; built on `2a9c4e0`; reported before committing; committed and pushed on his word, "Commit and push", `76d45a54`). **No minus sign on an axis:** Glass 900 years ago's axis numbers (`glass.js`, AXIS NUMBERS: `axisNumber(v)` in place of `axisNumberText`) and both Construct Coordinates benches write the number unsigned, counting outward from 0 as `plane.js` numbers its grid; the positions underneath stay signed. **Fractions stacked:** Glass 900 years ago's axis fractions are drawn by `CW.num.draw` (3 over 2 where it wrote "3/2"). **Long numbers:** `cw-number.js` groups with a comma every three digits left of the point and a thin space (U+2009) every three right of it (1,710,830 and 3.141 592 653; an ordinary space on the left and nothing on the right until now); it gains `CW.num.group(string)` for digits too long for an ordinary number, and a `halo` option on its two canvas calls (the paper's colour, 3 px, behind the number); the fog map's readouts take commas (thin spaces until now; its axis numbers are ungrouped and were left); Same Glass's own grouping for very long numbers calls the shared code. Every page that loads `cw-number.js` is a plane tool; no year passes through it. **Came never coloured:** Same Glass's lead is `#777777` on every rectangle and in the key (each cut's colour until now); the glass under Fill keeps its cut's colour. `cw-number.js?v=2026-11-12` on the seven pages that load it, `glass.js?v=2026-11-12` on the four; stamps `2026-11-12 2a9c4e0 · … · plane rules 1` (the glass pages `glass 07c`). Checked in the pane on the Mac at 1,024 × 768 (the circle on 0 through 1 and the Gothic window demo: no minus, no slash); `check-deploys` no errors on these pages; not checked on the iPad. Not in the deploy: the Powers sketch's changes are a new vault file, `CWVault/claude/Sketch-Powers-in-Glass-07.html` (06 untouched). The report `CWVault/claude/Report-Fix-Plane-Rules-01.md`, eight pictures in `CWVault/claude/Fix-Plane-Rules-01-Nov12/`.

**`js/glass.js`, `models/logs/theo_gothic_window.json` and the stamps of the four pages that load the script, 6 Nov 2026 — the overdraw: the engine's merge rule tightened** (Michael's picture of the Gothic window demo on the site, "extra areas were colored. This might be a selection issue"; his word to land it, "Yes, land it"; built on `9d5023c2`; committed on his word). The cause (THE OVERDRAW in `glass.js`, by `regX`): a crossing that lands within the merge radius (2.5 % of a unit) of a point already there was that point, and revision 5's leak fix put the point on both curves of the crossing — up to the merge radius off one of them, 0.015 of a unit in the Gothic window, six times the on-curve tolerance; the face walk, given a vertex on the round window that was not on it, ran out of the window through it. And a point joined a curve it was not constructed on within a quarter of a percent of a unit, so a crossing 0.028 from where the round window touches a small arch joined the window too, and two circles that only touch had a second shared vertex, which the walk read as a crossing. Now: such a crossing is that point only when the point lies on both curves within floating error (`liesOn`, `_onTol`, a millionth of a unit), otherwise a crossing of its own a hair from the other; and a point joins a curve (`_integrateNewPoint`, a new line or circle at replay) within that same floating error. A construction that nearly concurs now shows two or three points a hair apart, with the slivers between them as pieces. The Gothic demo rebuilt by `tools/glass-demos-theophilus.js`: 32 pieces, none fused, as the look page draws it; the other five demos rewritten identical byte for byte. The circles board, the lab and the Wright window identical in every state by the harness (`tools/glass-states/results/r07b-*.json`); revision 5's near miss still colours piece by piece (checked in Node). Checked in the pane on the Mac (the demo played, then amber tapped into the two regions above the arch: each its own piece) and on the iPadOS 26.5 simulator by finger. `glass.js?v=2026-11-06` on the four pages; stamps `2026-11-06 9d5023c · glass 07b` (the story's with `· words 02 · compass 2`). The report's last section, `CWVault/claude/Report-Glass-900-Years-Ago-Revise-07.md`, pictures `overdraw-*` and `mac-30-*` beside it. Committed and pushed on his word, "Commit and push" (`06e61daa`).

**`js/glass.js`, `models/constructions.json`, six new logs `models/logs/theo_*.json`, `active/geo-1-glass-circles.html` and the stamps of the other three pages that load the script (`active/glass-geometry.html`, `experiments/geo-2-glass-wright-window.html`, `experiments/glass-module-bench.html`), 5 Nov 2026 — Glass 900 years ago, revision 7: the table suspended, 1/2 at the centre, the Color box open from the start, Chartres by default, clean swatches, six new demos** (Michael's prompt `CWVault/claude/Prompt-Revise-Glass-900-Years-Ago-07.md`, whose own heading says revision 4 and which replaces the withdrawn 06; the demos from `CWVault/claude/Demos-Glass-900-Years-Ago-01.md`; the report `CWVault/claude/Report-Glass-900-Years-Ago-Revise-07.md`, 58 pictures beside it in `CWVault/claude/Glass-900-Years-Ago-Nov05-Rev07/`; built on `c7383286`; committed and pushed on Michael's word, "Please commit and push", `541b272f`). The board `theophilus` only; the circles board, the lab and the Wright window identical in every state by the harness (`tools/glass-states/results/r07-*.json`). The profile carries no `table`, so all of THE TABLE sleeps for another board: no frame, label, readouts, corner points or clipping, the glass and the plane edge to edge; a construction saved with a table opens without one, a piece that ran to the table's edge not drawn (`expandFillToPolygon`). The piece under the tip is outlined on a profile flag `piece`, no longer tied to the table; Save as Image without a table is the glass itself with a margin. The home view (THE HOME VIEW, profile `home`): 1/2 at the centre of the drawing area, −2 1/2 to 3 1/2 across and −2 to 2 up in view with a quarter unit of margin, clear of the column. The Color box opens at the mount (profile `colorOpen`) in revision 5's place; the first-visit box does not open by itself on this board. Chartres first and default, then the three Gaudí palettes. Swatches on palettes of twelve: the border is the edge, no inset shadow, the background clipped to it, the chosen one ringed in the column's grey outside with parchment between (the ring of a swatch's own colour was the background under a transparent border). The six demos, in the file's order and names, written by the new `tools/glass-demos-theophilus.js` through `tools/glass-log.js` (which gained stubs for the table and sunlight): the step lists exactly, the glass on the board's real pieces found by sampling the plane with the lab's own face walk and coloured by where each piece lies, each step's words in the log as `steps` (unread: the player has no place for them); the entries carry `board: 'theophilus'` and the demo list, the picker and the preview generator offer such an entry on its board alone. A demo opens framed whole (THE DEMO IN VIEW: the record played once unseen for its bounds, the view centred on them right of the column at the home scale or smaller) and its glass arrives as one step of the player (`GLASS_STEP`). The Gothic window does not cut as the look page draws it: its round window touches the arches where construction circles cross within the engine's tolerances, and the face walk runs three pairs of pieces together through the pinch — reported for Michael, nothing changed in the engine. `glass.js?v=2026-11-05` on the four pages; stamps `2026-11-05 c738328 · glass 07` (the story's with `· words 02 · compass 2`). Checked in the pane on the Mac (every item of the prompt's list) and on the iPadOS 26.5 simulator by finger; check-deploys no errors.

**`active/geo-1-glass-circles.html`, `art/stories/geo-1-glass-circles/compass-on-the-board.svg` (new) and `compasses-oxfordshire-300-600.jpg` (removed), 5 Nov 2026, later — Glass 900 years ago: Michael's drawing of the compass** (his word in chat on seeing the photograph, "That is a good image but it will require explanation to the user," then "Please do but it doesn't need to be any taller than your drawing is"; the report's last section, `CWVault/claude/Report-Glass-900-Years-Ago-Words-02.md`; built on `affeb6cd`; committed and pushed on his word, `a1fdd0d8`). His SVG, an iron compass standing on a chalked board seen at a slant, one point planted and the other three-quarters round a circle, "to show how the tool would be used on a chalk covered board", in the flow at 440 px wide and 381 tall with a one-line caption; the file is his without its content-credentials manifest (not copyable byte for byte from the paste). The Oxfordshire photograph is off the page and out of the folder (`git rm`), its References line with it, the whole photograph beside the report. Also: both in-flow drawings now say `height: auto`, so the double rose is 440 × 440 (it sat in a 440 × 576 box with blank bands, the stylesheet's 64 vh cap holding the attribute height) and the compass no taller than it. Stamp `2026-11-05 affeb6c · glass 05 · words 02 · compass 2`. Checked in the pane at 1440 × 900 and 768 × 1024; `check-deploys` no errors.

**`experiments/time-lab.html`, 6 Nov 2026 — the Time lab bench, step 4: after a day with step 3** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-04.md`; the report `CWVault/claude/Report-Time-Lab-Bench-04.md`, nineteen pictures in `CWVault/claude/Time-Lab-Bench-04-Nov06/`; built on `9d5023c2`; checked in the pane at 1,024 × 768 by pointer and 768 × 1,024 by finger events; committed and pushed on Michael's word, "Commit and push", `9eed2d35`, this session's hunks only). **The timeline is always there:** the line spans the whole mosaic in use from the start, flags at the ends, the handle at today, the whole span's events on it; a scale word resets the line to that mosaic's whole (`resetSpan`); *focus* and *back* alone stay absent until there is something to focus on or step back to (`lab.shown`, `showTimeline`, the `live` class and the hidden visibility gone). **No box on the mosaic:** the plaque, its pointer line, their styles, `showBox`/`hideBox`, `LOOK.boxWidth`/`boxPointer` gone; pointing lifts the period and tells it in the block (`pointAt`/`unpoint`); the rollover label stays; *Hide periods* now only stops the dimming. **The year on the handle:** `#labelH`, a `.flag-label.handle-label` on parchment, the year then the word of knowing in copper italic, following the handle live (`tellYear`); the year rounded to the pixel step when it came from a pixel (`lab.rough`), exact from a thing; `placeLabels` resolves the flags' labels against the handle's (outward, else inward, clear of the pennants), then against each other, a label with no room anywhere up a row (`.flag-label.up`); the grade's sentence in *How this works* (`#htwKnow`). **Line one and the two columns** (`#lineOne`, `.cols` with `#colPeriod` and `#colEvent`, six lines each of fixed height, stacked under 800 px): line one the thing she touched last — a period's name, span and length (`periodLine`, `spanWords`), an event's label and date as the summary's first sentence has it (`eventParts`, `DATE_FIRST`; the store's date word where the first sentence is not a plain date), at rest the scale in use (`WORDS.scaleLines`); the left column the period's box words (pointed while she points, else selected), the right the event's summary without its date sentence ending in *More*, the whole column a tap; cleared when the selection moves to a span the thing is not in (`spanSettled`, at the end of every glide and on a reset); the state in `know` (`pointed`, `period`, `event`, `last`). The block 158 px at 1,024 (93 before), 288.5 at iPad width. **The last million without numbers:** `blockLabel` and `LABEL_H` gone; the names its labels; *now* kept at the right end. **Found in the check and mended:** `svg.events` positioned above the track with `pointer-events: none` and the marks `auto`, so a mark's stem takes a tap (the positioned track had painted over the events' top 15 px since step 1); *focus* and *back* placed from the timeline's own box (step 3 added the box's offset twice, 67 px, past the column, the page scrolling sideways), the words' fixed 80 px width gone. Hooks: `cwLab.reset`, `point`, `unpoint`, `lineOne`, `columns`, `handleWord`, `labels`, `tellBlock`; `showBox`, `hideBox`, `shown`, `dragYear`, `tellWords` gone. Stamp `2026-11-06 9d5023c · time-lab step 4`.

**`experiments/time-lab.html`, 5 Nov 2026 — the Time lab bench, step 3: after first use** (Michael's prompt `CWVault/claude/Prompt-Revise-Time-Lab-Bench-03b.md`, his rulings from using steps 1 and 2 on the Mac; the report `CWVault/claude/Report-Time-Lab-Bench-03.md`, eighteen pictures in `CWVault/claude/Time-Lab-Bench-03-Nov05/`; built on `c7383286`; checked in the pane at 1,024 × 768 by pointer and 768 × 1,024 by finger events; committed and pushed on Michael's word the same afternoon, `aaec50e8`). **The left column:** under *How this works*, indented and italic, *Full screen* (the Time Machine's: the page the full-screen element, the word *Exit full screen* while it is), *Reset view* (scene.js's word, moved here) and *Map* / *Globe* (the Earth bench's flat world since its step 6, Equal Earth, whole and still, at the lab's year, in the Earth's stage at the Earth's size, a tap on a place going back to the globe centred there; `earth.setFlat`, `onFlat`); the credit at the column's foot, small, with room kept for its longer line. Nothing under the globe but text. **One block of text under the Earth,** fixed height, in place of the title line, the honest line, the grade word and the credit: line one the year and the word of knowing (*12,026 years ago · measured*; measured, inferred, guessed from the seven grades, none shows no word; `KNOW_WORD`); lines two to four whatever she touched last — a period's box words (the name, its length as a sentence, its text) or an event's summary ending in *More* — three lines of the house text at most, cut with an ellipsis, the whole summary a tap for the More; at rest the grade's sentence. The summary block under the timeline is gone. **The mosaics:** the reminder line in the labels' size (11 px), tight to the mosaic; the mosaic centred on the column (the tiles inset by the gutter on both sides, `LOOK.gutter` 64, `gutter12` 88), the years hanging outside to the right, *focus* and *back* in that gutter beside the line; the main column one column; the 4.6 row's last label *Now*; the 12,000 row with no thousand-year numbers, names alone under it, *2026* (`THIS_YEAR`) to the right of the row with a hairline to the gold tile, *Electricity* beside the year, *Machines* below; the last million with period names under the row over the graded ice and warm spells — placeholders in `PERIODS_M` (Hand axes, Fire, Neanderthals, Painted caves), grey placeholder sentences, *about* on every length — the periods now what pointing names and tapping selects there, the tile's kind (*ice age*, *warm spell*) after the name. The timeline's box tight under the mosaic (18 px to the pennants). **Three bench switches became rulings and are gone with their code paths:** the Earth follows the handle live; the last million is graded; a flag at the end of the line puts its year inside (`?handle=`, `?glass=`, `?ends=` gone). *small* / *large* stays bench only. Tiles at 1,024 wide: 6.23 px on the 4.6 and the million (6.88 before), 4.45 on the 12,000 (5.54). The flat world at the small size costs what the ball does (15.9 against 16.7 ms a frame at full) and its labels read. Stamp `2026-11-05 c738328 · time-lab step 3`.

**`active/geo-1-glass-circles.html` and `art/stories/geo-1-glass-circles/compasses-oxfordshire-300-600.jpg` (new), 5 Nov 2026 — Glass 900 years ago: the compass picture** (Michael's word in chat, "Yes, fetch one": a photograph of a real iron compass of about 1100 on Wikimedia Commons with a free licence; the report's last section, `CWVault/claude/Report-Glass-900-Years-Ago-Words-02.md`; built on `d6570ca0`; committed and pushed on his word, `497df525`). Commons has no iron compass of about 1100 (searched by its API in four languages); the nearest real thing is Portable Antiquities Scheme record 843214, a complete pair of compasses found in Oxfordshire, probable late Roman or early Saxon (300 to 600), copper-alloy arms on an iron spindle with an iron locking peg, an eagle's head on the hinge, 19 cm; photographed by Anni Byard for Oxfordshire County Council, 2017; CC BY 2.0. The top two of its four views, cropped from the Commons file (872 × 317, 41 kB; the whole beside the report), in the flow at the column's width where the text says "[picture: a compass]", with a caption that says it is the same tool, five hundred years older, bronze on an iron hinge; a References line for the record. Stamp `2026-11-05 d6570ca · glass 05 · words 02 · compass`. Checked in the pane at 1440 × 900 and 768 × 1024; `check-deploys` no errors.

**`active/geo-1-glass-circles.html` and `art/stories/geo-1-glass-circles/double-rose-and-hexagon.svg` (new), 4 Nov 2026, evening — Glass 900 years ago: Michael's words** (his text `CWVault/claude/Story-Glass-900-Years-Ago-02.md`, "replacing all the earlier text"; the report `CWVault/claude/Report-Glass-900-Years-Ago-Words-02.md`, 8 pictures and the drawing script beside it in `CWVault/claude/Glass-900-Years-Ago-Nov04-Words02/`; built on `10b39b6d`; committed and pushed the same day on his word in the prompt (`fb3245f8`), for his read on the iPad). The page only; `js/glass.js` untouched. Every paragraph from the title to the board is his text of 4 Nov (a twelve-year-old in 1100 making a first window from Theophilus's book: the chalked board, the double rose and hexagon, the straight edge and the compass, the came, then the board and how it works); the 8 Oct draft gone whole, the counts after the board with it. One word changed to match the screen: *Demo* to *Demos* (Rulings, Instructions to the child). The date line *~11,100 after the ice, or about 1100* (his text's year; 1120 before). **The double rose and hexagon:** his text names a picture that exists nowhere on disk, so a drawing of what the words say, in lead-grey on chalk white with the thirteen circles faint behind (the SVG, 2.5 kB, in the flow at 440 px with a caption; this session's reading, for his eye, replaced by his own if he has one). **The compass:** a named gap, a comment on the page, no picture fetched without his word. The three stacks stay level with the sentences they are evidence for; the Five Sisters reference line out (its photograph has not been on the page since 8 Oct). Stamp `2026-11-04 10b39b6 · glass 05 · words 02`. Checked in the pane at 1440 × 900, 768 × 1024 and 1024 × 768; `check-deploys` no errors.

**`experiments/time-lab.html` (new) and `experiments/index.html`, 4 Nov 2026 — the Time lab bench, step 1: one page** (Michael's prompt `CWVault/claude/Prompt-Build-Time-Lab-Bench-01.md`, step 3 of `Lab-Time-01.md`'s *Getting there*; the report `CWVault/claude/Report-Time-Lab-Bench-01.md`, twenty-one pictures in `CWVault/claude/Time-Lab-Bench-01-Nov04/`; built on `007a8ca1`; checked in the pane at 1,024 × 768 and 768 × 1,024 by pointer and by finger events; committed and pushed on Michael's word the same day, "Please commit and push", `ed18d0bb`, this session's hunks only, the 12,000 row with it). A new page, *Time Lab*, that joins two benches and invents nothing in either: `earth-3d-window.html` and `earth-3d.html` are byte for byte as they were, and so is every shared script; the store `stories/deep-time-events.json` is read, not written. **The left column**, the house convention: *How this works*; *Select years* with *4.6 billion*, *Last million*, *Last 12,000*; *Information* with *Periods* / *Hide periods* and *Cities* / *Hide cities* — *Cities* drives the Earth's places here. Nothing else. **The main column, top to bottom, nothing changing place through any gesture:** the Earth as `earth-3d.html`'s 3D view (`js/3d/earth.js` on `scene.js`, `honest.js`'s block), small — the stage as wide as the column and a third of the screen's height, the ball filling that, centred; one finger turns it, pinch and the wheel zoom, a tap glides a place in, *Reset view* the word under it, the bench's title line and the honest block under that in boxes of fixed height; none of the bench's own sliders, bars, Map, kept picture or full screen. Then the mosaic exactly as 7c has it (the code taken: `LOOK`, `WORDS`, `PERIODS`, the three scales, the names, the box, the tap, the drag, the step up, the wider 12,000). Then the timeline, 7c's stretching line with two things it lacked: **the span's events** from the store, drawn as the Time Machine's deep timeline draws them (a line from the rail to the label, labels packed heavier first in up to four rows in a fixed 70 px box, marks thinned at 3 px, tails and precision stretches, short lines where no row has room), a tap giving the event's summary in a fixed block below ending in *More*, *More* opening the More in `cwWindow` by `cwDeepTime.moreHTML` as the Time Machine does (so the page loads `map.js` and `deep-time.js`; the `.cw-pic` rules copied in, since deep-time.js writes them only when a bar is built); and **the year handle**, one copper dot on the line (the Time Machine's marker), the lab's year — a tap on the line and it jumps, a drag and it follows. **The one gesture:** at rest the Earth at today, the 4.6 billion mosaic at full colour, nothing selected, no timeline (the track and the words hidden with their room kept), nothing greyed; a tap on a period or a drag across tiles lights the span, brings the timeline up with that span and its events, and lands the handle at the span's older end with the Earth at that age. `setYear` is the one door to the Earth's age: the handle, a tap on the line, a tapped event (which moves the handle to its year, as the Time Machine's marker goes to a tapped event) and a chosen span go through it; *back* and *focus* keep the handle where it is if its year is still on the line, else send it to the nearer end; a pulled flag grows the line and the handle stays. The Earth follows the handle live; a bench switch, *on release*, holds it until she lets go. Before the Sun: the handle at 4,600, the Earth at its birth (4,567), the title *Before the Earth*. *How this works*: Michael's 7c words and the prompt's added paragraph in the placeholder grey; under a rule, *bench only*: *small* / *large* for the Earth (large half the screen's height), *live* / *on release*, the mosaic page's own two switches, the readout. Bench only: `?size=large`, `?handle=release`, `?view=`, `?seed=`, `?tier=`, `?w=`, `?glass=B`, `?ends=margin`, `?thr=`, `?log=1`; `window.cwLab`, `cwView`, `cwEarth`, `cwBench`. Not in this step: the 13.8 billion rung, trips and play, the probe, *Cut open*, *Globe* / *Map*, the front door, the swap into the Time Machine. Not done: the extraction into `js/cw-stretch.js` (the report says why). Two things that are not gestures move the page: a change of scale (the one-row mosaics are shorter than the five-row one) and the *large* switch. The frame cost at full on WebGPU on the Mac, the stage 1,586 × 512: 15.8 ms a frame through deep time, 22.8 through the ice ages (`cwBench`). Stamp `2026-11-04 007a8ca · time-lab step 1`. Listed on `experiments/index.html`, newest at the top. Icon: the Time Machine's, as the two benches wear it. **Later the same day — the 12,000-year row** (Michael's rule of 4 Nov, pasted in chat; the report's last section): the 12,000 mosaic has eight periods in `PERIODS_12` — Farms, Cities, Writing, Iron, Paper, Printing, Machines, Electricity — named for what was common in the span, not what was invented at its start, the edges round at the tile (a tile belongs to the period its middle year falls in; the first takes the row's start, the last reaches now), the sketch's colours, his plaques; pointing names and lifts the period (the label: the name, then the decade, then the events), tapping selects it, the plaque under the lit span as on the 4.6 row; the names stand under the row at all times in small capitals (canvas `small-caps` 11 px, ink-soft), each centred under its span, a name that would run into one already placed dropping to the next row (Printing, Machines, Electricity take three rows at both widths); the thirteenth block drawn whole, its unfinished rest clear glass and inert, *now* and the track's end under the last real column. The colour-blind check (the 7 report's method; the script beside the pictures): Writing / Iron fails by a hair for deutan and tritan, Printing / Machines fails for deutan, and the gold tile at now vanishes into Electricity's gold for everyone; not changed, for his eye. The mosaic page keeps its plain 12,000 row. Stamp `2026-11-04b 007a8ca · time-lab step 1 + the 12,000 row`; four more pictures.

**`art/palette/palettes.json`, 3 Nov 2026 — the Chartres reds corrected** (Michael's prompt, pasted 3 Nov: "Fix the Chartres reds in palettes.json"; the reason in `CWVault/claude/Spec-Colours-on-the-Map.md` under *Out of period*). In the `chartres_glass` palette only, two recipe lines: the red `#8b1a1a` from *gold, colloidal* to *copper, flashed* (uncertain false, as before); the pink `#c84878` from *gold, manganese* to *manganese* (uncertain true → false, the prompt's table). Gold ruby is Kunckel's, late 1600s, five hundred years after Chartres; medieval red is copper flashed as a skin on clear glass, medieval pink is manganese. No hex changed; the Gaudí *gold, colloidal* (`#a83018`, a 20th-century window) and the Chartres white (*tin oxide*, an open question) stay. The file parses; 18 palettes. Still saying gold for Chartres, reported and not changed: the fallback palette in `js/glass.js` (lines 4860 and 4867, used only when this file fails to load), the local copy in `experiments/same-glass-bench.html` (lines 1666 and 1670), and the Flowers caption in `stories/deep-time.json` (line 148, "Chartres, gold and manganese"). The ruling appended to `CWVault/00-DECISIONS.md`. Committed and pushed on Michael's word, 3 Nov ("Go, commit and push") — `6a3aad3f`; this session's hunks only.**

**`experiments/earth-3d-window.html`, 2 Nov 2026, later — the Earth bench, step 7c: the mosaic** (Michael's prompt `CWVault/claude/Prompt-Revise-Earth-Bench-07c.md`, the design `CWVault/claude/Worknote-Deep-Time-Window-04.md`; the report `CWVault/claude/Report-Earth-3D-Bench-07c.md`, fifteen pictures in `CWVault/claude/Earth-3D-Bench-07c-Nov02/`; built on `a3a5cb37`, committed as `d94dba59`; checked in the pane at 1,024 × 768 and 768 × 1,024; committed and pushed on Michael's word, 2 Nov ("Please commit and push")). The window is now *the mosaic* and its squares *tiles* in every word a child reads (the title *The Earth in squares* kept, for Michael). **The timeline:** *stretch* is *focus*; *shrink* is gone — in its place **pulling a flag**: dragged past an end of the line a flag travels on (up to `LOOK.pullReach`, 48 px), the grey line running on under it, counting years at the line's scale, and held there keeps adding years, faster the longer it is held (`pullRate` 60 px of the line a second, growing by another 60 every `pullRamp` second; the sum from the clock, not frames); on release the line rescales so the flag sits at its end again, the other flag where it was, the selection grown, *back* returning; now is a wall for the right flag and 4,600 for the left; when the line outgrows the mosaic in use it steps up a scale as shrink did. **The line reaches 4,600 million years** (`LINE_END`), the mosaic's first tile: the first 33 tiles are a fourteenth period, *Before the Sun* (dark grey `#3b3a40`, placeholder words), and *Formation* starts at 4,567. **The track and the explanation line run from the first column of tiles to the last**, not under the years (592 px of the 676 at 1,024 wide; one pixel 3.9 million years on the whole line). **Pointing names the period:** the label under the cursor is the period's short name (the fourteen in `PERIODS` as `n`; *Ice age* / *Warm spell*; the decade on the 12,000), then the tile's events, more than three said as a count (`LOOK.labelEvents`), *now* on the gold tile; while dragging it is the span being chosen in years. **A tap selects the whole period** under it (a run of ice or warmth; a thousand-year block on the 12,000), 3 px of slop by mouse and 8 by finger (`tapSlop`, `tapSlopTouch`); a drag the tiles crossed. The explanation line loses its first sentence and is centred. **The 12,000 mosaic is wider:** the glass and the timeline take the words' column too (`.main.full`, 808 px at 1,024, tiles 5.54 px; 552 at 768, two lines), *focus* and *back* under the line's right end; `now` in a gutter of its own (`gutterNow`). *How this works* carries Michael's words, the bench switches under *bench only*. Hooks: `cwWin.pull(i, px, sec)`, `tap(i)`, `unitSpan(i)`, `focus()`; `shrink` gone. Stamp `2026-11-02b a3a5cb3 · earth-3d-window step 7c`.

**`experiments/earth-3d-window.html`, 2 Nov 2026 — the Earth bench, step 7 rebuilt to revision 3: the window** (Michael's prompt `CWVault/claude/Prompt-Build-Earth-Bench-07b.md`, which replaces 07; the design `CWVault/claude/Worknote-Deep-Time-Window-03.md`; the report `CWVault/claude/Report-Earth-3D-Bench-07.md` rewritten, 27 pictures beside it in `CWVault/claude/Earth-3D-Bench-07-Nov02/`; built on `f184e34d`; committed and pushed on his word the same day, "Please commit and push it", `fc6ca96d`, this session's hunks only). The page rewritten; `index.html` unchanged (it has opened the page since 1 Nov). **Three windows** now, not four, chosen under *Select years* in the left column (the house convention: *How this works*; the bulleted words *Select years* and *Information* in normal type, headings that do nothing when pressed; the italic commands under them, the scale in use in copper since Glass Geometry marks no command in use; *Periods* / *Hide periods* renames; *Cities* / *Hide cities* renames and does nothing else yet): *4.6 billion* (a square a million years, 100 a block, a row a billion, four full rows and a fifth of 600, no future glass; revision 3's thirteen periods, their colours sampled from `Window-Mockups-Nov01/mock-window-dark-03.png` since revision 1 is not on disk, a pale ice for the last three squares), *Last million* (a square 1,000 years; ice age against warm spell from `stories/curves/sea-level-ice-ages.json`, warm at or above −20 m; bench only, in *How this works* or `?glass=B`: A two colours / B graded by the sea), *Last 12,000* (a square ten years; twelve blocks to the year 2000 and a thirteenth with a square for each decade that has begun, three in 2026, worked out from `CW.THIS_YEAR`; plain glass, a pale stone so the gold square at now shows). One line of explanation above each window, in the prompt's words; the window centred over the timeline, the two sharing one column. The look: near-black lines between and round the small squares, the silver came `#949ca0` between blocks and as a frame round each row, 10 px of parchment between rows, handmade shading over a gentle run along each period, the square that holds now filled gold. The years on the right in small type: *1 billion* … *4 billion* at each row's bottom right and *4.6 billion* after the last square of the short fifth row; the other windows under each block's right edge and *now* after the last square, the 12,000 counting years after the ice, the million years ago. The label under the cursor says ago, the ordinary decade too on the 12,000 (*the 1760s · 260 years ago · Tupaia's map*), and names the square's events, which come from `stories/deep-time-events.json` alone (185: 74 deep, 111 after the ice) as single squares backlit in a brighter version of their own colour. **Periods:** with *Periods* on, the period under the cursor is lifted, the rest dims gently (`LOOK.dimRest`, 0.12; 0 restores Michael's 1 Nov rule of nothing dimmed), and a white box appears below it with a pointer line up to the period and its words inside (a small grey first line: the box's name or the period's span in years ago), one at a time, never wider than the window's panes, centred on the period and slid inward at an edge; by finger while it is down; with *Periods* off the lighting stays and no box. The words are revision 3's table and the two placeholders for the last million, each period's a list shown shuffled without repeats when it holds several. The chosen span is still lit as an event is lit, its events in their own colour, nothing greyed at rest (1 Nov). **The timeline** is the bench's stretching line copied as before (not moved into `js/`; the report says what would move), past-left, with revision 3's changes: the flags always show their years on the outside, the line's own ends exact; at an end with no room, two ways by a bench switch (`?ends=margin`, or *year inside* / *a margin* in *How this works*): tucked inside, or a 136 px margin at each end; between the flags a narrow copper line with the span written on it in black; under the line only *one pixel: …*. *stretch*, *shrink*, *back* to the right as before; shrink fills in on both sides, now a wall, the window stepping up a scale when the span outgrows it; one change to the stretch — a line already finer than a year a pixel (a span from the window) is no longer lengthened to the floor. Every size, colour, line and word is in the tables `LOOK`, `WORDS` and `PERIODS` at the top of the script, so a change is one line. Bench only: `?w=0..2`, `?glass=B`, `?thr=`, `?ends=margin`; `window.cwWin` for checks. Stamp `2026-11-02 f184e34 · earth-3d-window step 7b`. The colour-blindness check (Machado 2009, CIEDE2000, the dark lines in place) is in the report: Dinosaurs / Mammals fails for a deuteranope by a hair (9.8), ice against warm for tritanopia; everything else passes.

**`experiments/earth-3d-window.html` (new) and `experiments/index.html`, 1 Nov 2026 — the Earth bench, step 7: the window** (Michael's prompt `CWVault/claude/Prompt-Build-Earth-Bench-07.md`; the design `CWVault/claude/Worknote-Deep-Time-Window-02.md`; the report `CWVault/claude/Report-Earth-3D-Bench-07.md`, twenty-odd pictures beside it in `CWVault/claude/Earth-3D-Bench-07-Nov01/`; built on `46f58e82`; committed and pushed on his word the same day, "Can you put this on curiouswoods.org/experiments?", `9e2cea4f`, this session's hunks only). A page of its own in front of the Earth bench, introducing a way of picking a time or a range: a stained-glass window where each square is a stretch of time, over the bench's own timeline; the experiments index opens it (the Earth item's link points at it too, the bench reached through it), and *Next* at the bottom right opens `earth-3d.html` as it is — nothing on the bench changes. **Four windows, one shown at a time**, chosen by four italic commands to the left of the glass, the one in use in copper (Glass Geometry marks no command in use, so the mockup's copper stands): *4.6 billion years* (a square a million years, 100 a block, 1,000 a row, five rows, 4,600 past and the rest of the fifth row clear future glass; the twelve eras coloured by what she would have seen, from the sketch `Sketch-Earth-in-Squares-01.html`'s fifteen scenes merged to twelve, since revision 1 of the worknote is not on disk; a gentle gradient along each era, handmade shading by a hash); *The last million years* (a square 1,000 years, ice age against warm spell from `stories/curves/sea-level-ice-ages.json`, the curve the globe's sea follows, warm at or above −20 m — the threshold at which the stack shows every one of the eleven interglacials; bench only, in *How this works*: A two colours / B graded, the paler the lower the sea; plaques Ice age and Warm spell with placeholder words, and from 130,000 years the periods Hippos in London, Ice sheets, After the ice, each the label and the first sentence of its summary from `stories/deep-time-periods.json`); *The last 100,000 years* (a square 100 years, graded like B; Ice sheets, After the ice); *The last 12,000 years* (a square ten years counted from year 0 after the ice, the store's −10000, twelve blocks to the year 12,000 and a thirteenth whose first 2.6 squares reach now, 12,026, the rest clear, as the first window's fifth row; plain glass, each square its own shade; no plaques yet). Past at the top left, time down each column of ten then right; the silver came, 2 pt between blocks, 5 between rows; a thin gold rim on the square that holds now; events from `stories/deep-time-events.json` alone (the one store: 74 deep, 111 after the ice, the same records as `timeline-events.json`) as single squares backlit in a brighter version of their own colour, a pale square going to gold; the label under the cursor says *ago* (the 12,000 window the ordinary decade too, *the 1760s · 260 years ago*) and names the square's events; plaques on rollover (by finger, while it is down), below the glass, ivory with a fine border and a stripe of the era's colour, the era lit and the rest dimmed; labels 0 to 4 billion on the left of the first window counting forward, under the block edges on the others (years ago; after-the-ice years on the 12,000, *now* winning over a block's edge). **The timeline** is the bench's stretching line (6c–6e) copied into the page, not moved into `js/` (the report says what would move and why), drawn past-left so it runs the way the window does, no thumb; *stretch*, *shrink* and *back* stacked to its right. *shrink* is new: the whole line as it stands fits between the flags, so the line grows by the factor a stretch would shrink it, new time filling in on both sides; now is a wall (what would run past today comes in on the older side), the Earth's birth the other; when the span outgrows the window in use the window steps up to the scale that holds it (on a stretch too, so the lit squares can always follow). Dragging across squares sets the line to that span with the usual glide (a tap is the one square; a span from the window keeps its size exactly, finer than a year a pixel if it is); the flags, stretch, shrink and back move the lit squares (the flags' span, live). Pressing a scale keeps the line's span if the window reaches it, else sets the line to the window's whole. The left column is Glass Geometry's convention: *How this works* (cw-panel.js's box, placeholder words marked as such, the bench's A/B under a rule), bulleted *Window* and *Timeline* in normal type (each brings its tool up or takes it down). Bench only: `?w=0..3` opens on a window, `?glass=B`, `?thr=` the threshold in metres; `window.cwWin` for checks (set, select, finish, stretch, shrink, back, flag, warmSpells, eventsIn). Loads `cw-style.js`, `cw-time.js` (`CW.THIS_YEAR`, `yearToMa`, `curveAt`) and `cw-panel.js`; no 3D. Stamp `2026-11-01 46f58e8 · earth-3d-window step 7`. The colour-blindness check (Machado 2009, CIEDE2000) is in the report: of the twelve eras' neighbouring pairs three fail for one kind of colour-blindness or another (Orange sky/Rust, Soft creatures/Eyes and shells, Dinosaurs/Mammals), ice against warm fails for tritanopia; left as revision 1's colours for Michael's ruling. **1 Nov, later — the selection fix (`2026-11-01b`):** Michael found that a drag across the squares selected the page as text and its highlight hid the colours; the window row and the plaque slot now carry `user-select: none`, and every press on the glass prevents the default, the came and the label row included, where a press had returned before it did. Checked in the pane: a drag from the came out past the glass selects nothing and still sets a span. **1 Nov, later still — the light (`2026-11-01c`):** Michael's first look: the halfway mix toward the parchment outside the chosen span greyed the whole window after one drag and killed the colours; he wanted brilliant colours, the chosen span lit as an event is lit, and the events inside it back in their own colour so they still show. So now: every square its true colour at rest, nothing ever greyed; the span (and a drag in progress) backlit, its events plain; a span that is the whole window lights nothing; the era under the cursor lifted a little instead of the rest dimmed. Pictures `light-the-span-*` beside the report.

**`experiments/earth-3d.html`, 30 Oct 2026, latest — the Earth bench, step 6e: shortcuts for the timeline** (Michael's prompt `CWVault/claude/Prompt-Revise-Earth-Bench-06e.md`; the report `CWVault/claude/Report-Earth-3D-Bench-06e.md`, ten pictures beside it in `CWVault/claude/Earth-3D-Bench-06e-Oct30/`; built on `709a1e8a`; committed on his word, 30 Oct, "Commit, don't push", this session's hunks only, `834c3982`, and pushed on his word). The page only; no shared script touched. In the left column, centred beside the age slider, a short list of words — *Dinosaurs* (233 to 66 million years ago), *After the Ice* (12,000 years ago to today), *Egypt* (3100 to 30 BCE), *China* (1600 BCE to 1912), *Mesoamerica* (1600 BCE to 1697), *France* (768 to today) — each setting the line's span at once with the same short glide as a stretch, the Earth at the span's start, *back* returning to the whole (a stretch made inside a span stacks on it); the word reads as chosen while the line stands at its span; the list and its spans one small table in the script (`SPANS`), a line each, years BCE negative, taken from this year. In the narrow layout the list follows the commands; in full screen it follows *Full screen* in the box. The line's ends now round as the flags' years do (6d's pixel step; 6c rounded to three figures of the span, which made 5,125 read 5,130). The stamp `2026-10-30 709a1e8 · earth-3d step 6e`.

**`experiments/earth-3d.html`, 30 Oct 2026, later still — the Earth bench, step 6d: the flags show their years** (Michael's prompt `CWVault/claude/Prompt-Revise-Earth-Bench-06d.md`; the report `CWVault/claude/Report-Earth-3D-Bench-06d.md`, eight pictures beside it in `CWVault/claude/Earth-3D-Bench-06d-Oct30/`; built on `d624fb7`; committed and pushed on his word, 30 Oct, this session's hunks only; `a0033530`). The page only; no shared script touched. While a flag is away from its end of the line, and while she holds or drags it, its year stands beside it in the pennants' row — the left flag's to its left, the right flag's to its right — and between the flags, centred in the gap, how long the gap is (*2,100 years*, *164 million years*); each number rounded to the smallest of 1, 2, 5 × a power of ten that is at least what one device pixel of the line is worth, so no label claims more than the line can show (the whole line: 5 million years; a 10,000-year line: 10 years). A flag's label that would run off the line's end goes inside the flag, past the pennant; the gap's label goes just above the flags when it cannot fit between them; nothing shows during a glide or with the flags at rest at the ends. The same type as the line's other labels. The track is 14 px taller for the label above (10 of them out of the row's margin, so the slider row is 4 px taller under the globe); the full-screen stage's lower inset 146 for the taller bottom box. The stamp `2026-10-30 d624fb7 · earth-3d step 6d`.

**`js/glass.js`, `active/geo-1-glass-circles.html` and the stamps of the other three pages that load the script (`active/glass-geometry.html`, `experiments/geo-2-glass-wright-window.html`, `experiments/glass-module-bench.html`), 31 Oct 2026 — Glass 900 years ago, revision 5: the table in metres centred on 1, the plane edge to edge, the piece under the tip, Save New Open, sunlight** (Michael's prompt `CWVault/claude/Prompt-Revise-Glass-900-Years-Ago-05.md`, whose own heading says revision 3; the report `CWVault/claude/Report-Glass-900-Years-Ago-Revise-05.md`, 32 pictures and the leak's construction beside it in `CWVault/claude/Glass-900-Years-Ago-Oct31-Rev05/`; built on `150e097e`; committed and pushed on his word, "Commit and push", `fd9ad33f`, this session's hunks only). The board `theophilus` and its page; the circles board, the lab and the Wright window identical in every state by the harness, both runs in one pane. **The table** opens 6 m by 4 m centred on 1 — corners (−2, −2) and (4, 2), the x axis through its middle — with 1 at the centre of the drawing area and 0 one unit left (`homeViewFor`: the unit the largest that keeps the opening table clear of the column and the right margin by a quarter unit, with room under it for its label); *Table 6 m × 4 m* under the bottom edge in the column's type, current as she moves or resizes, whole metres and quarters in lowest terms (`drawTableLabel`); the drag readouts in metres. **Edge to edge** (`edge` on the profile; EDGE TO EDGE): the figure runs the full width of the window (class `wide`; the page's `bleed()` sets its width and margin from the window's, measured), the column stands where the page's left column is (`--g-column-left`, set by the page, read at every resize, inline on the column and *How this works*; 0 in full screen), parchment through with a line on its left edge so lines pass behind it and show in the margin; the drawing area runs edge to edge, the old box's sides gone, a rule above and one below. **The piece she means** (THE PIECE SHE MEANS): no round cursor; with a colour chosen the piece under the mouse wears a thin copper outline before the click, a press by finger or mouse outlines the piece under the tip, a slide moves the outline, the release colours the piece under it (`tipPieceNow`, `drawTipPiece`, `tipPressStart`, state `PIECE_PRESSED`). **The leak**, found and fixed in the engine (`regX`, `joinCurves`): a crossing within the merge radius of a point already there was dropped even where that point lay on only one of the two curves (a near miss), leaving the other undivided so the face walk ran across it; now the point joins both curves. Shown with `leak-near-miss.json` on both trees. **Save New Open** (`files`; SAVE NEW OPEN): three commands in italics between *Color* and *Demos*; Save opens a panel — *Save as Construction*, *Save as Image* — then the name-and-note box (the same name overwrites, a new name is a new file); the image is the glass inside the table as Show Glass Only shows it with the sunlight, up to 1600 px across, the name and note under the picture, a PNG to her computer (`renderTableImage`); New and Open ask *Save First?* (Save First / Start New or Open, and a close) only when marks differ from the record as last saved or opened (`unsaved`); *Save First* saves, then clears or opens the list (`afterSave`); the demos, a dropped file and Cmd+O go through the same panel. **The Color box** opens centred on the column just below its last word (every box on this board does; `placeBoxAtColumn`), drags anywhere across the width but never past the board's edges, nudged back on a resize (`keepInside`, `keepPanelsInside`; the save box and the choice panel too); the one sentence kept, the two sliders centred under the colours with *lead thickness* and *sunlight* under them; **sunlight** (SUNLIGHT: `sunlit`, −1 dim to 1 bright, the middle exact) on every piece and the box's colours, kept on `init.sunlight`, so it saves with the construction and shows in saved and shared images; *Show Glass Only* / *Show Construction*, *New Colors*. **Also:** an untouched board re-homes on a size change by whether she has panned or zoomed (`viewTouched`), not by the old away-from-home flag, which a frame between the page's resize and the observer tripped; never while a frame is held. `glass.js?v=2026-10-31`, stamps `2026-10-31 150e097 · glass 05`. Checked in the pane on the Mac (every item of the prompt's list) and on the iPadOS 26.5 simulator by finger (the opening, circles, the box, a slide to a piece, Show Glass Only); `check-deploys` no errors. For his eye: the sunlight range, the outline's look, the column with lines behind it, the boxes at the column's foot, Save always asking, the table's size on an iPad upright.

**`js/glass.js` and the stamps of the four pages that load it, 30 Oct 2026, evening — Glass 900 years ago, revision 4: the frame makes points** (Michael's prompt `CWVault/claude/Prompt-Revise-Glass-900-Years-Ago-04.md`; the report `CWVault/claude/Report-Glass-900-Years-Ago-Revise-04.md`, 22 pictures beside it in `CWVault/claude/Glass-900-Years-Ago-Oct30-Rev04/`; built on revision 3's tree; committed and pushed on his word, "Push this when it is ready", revision 3 as its own commit first — `8f0d1e88` for revision 3, `0ac8fef0` for this one). The board `theophilus` only; the circles board, the lab and the Wright window identical in every state by the harness, both runs in one pane. Revision 3's "never make points" reversed: the frame sits on quarter units, which can be built from 0 and 1, so its edges count as lines she is given. **The corners are points** (`tbl:c:bl`, br, tr, tl; type `table`; `syncTableCorners`), from the start, moving with the free frame and fixed with it; a corner standing on a point already there (0, or 1) makes none, that point standing for it. **Crossings on the edges** are points: after each line or circle replays, where it crosses an edge — on the edge itself, not past the corners — a point is registered as any crossing is (`detectTableX` through `regX`: one on a point already there is that point; a new one joins what it lies on), under revision 3's names (`tbl:l:<line>:<edge>`, `tbl:o:<circle>:<edge>:<k>`), so a design saved under revision 3 names the vertices it now finds as points. She builds from them as from any point; one on an axis wears its number. **While the frame is free** a drag from a corner still resizes it (the corner's own point loses; 0 and 1 win), a circle can end on a corner (the snap finds its point; the circle fixes the frame), a line's second tap on a corner makes the line; **once fixed**, a press on a corner is a press on a point. **The record:** just before her first circle or line `appendOp` writes `{ op: 'table', left, bottom, width, height }`, replay sets the frame there and its corners; a record without one (a demo, an older design) is fixed by its first circle or line at the frame in force, with the same points; `init.table` still keeps the free table's place. **Undo** replays, so a circle or line undone takes its edge points; undone back to no circles or lines, the `table` entry goes too (`undoOp`) and the frame is free. The arrangement of revision 3 registers the construction's points first, so a name that is now a point is that point; the frame is still lead and still crops. `glass.js?v=2026-10-30c`, stamps `2026-10-30 709a1e8 · glass 04`. Checked in the pane on the Mac (every item of the prompt's list: the corners before and after fixing, a resize before the first circle, the circle from 0 through 1 with its crossing and number, a circle centred on a frame point, a line through a corner, a circle from a fixed corner, Undo, Save/Open/replay, the Rose) and on the iPadOS 26.5 simulator (the opening, a resize by finger, the circles, the line, the corner circle, Undo); `check-deploys` no errors. For Michael's eye: how crowded the edges get with points; the corners' numbers in the axis spelling (13/2) beside the size readouts' (6 1/2); three corner points on the opening board.

**`js/glass.js` and the stamps of the four pages that load it (`active/geo-1-glass-circles.html`, `active/glass-geometry.html`, `experiments/geo-2-glass-wright-window.html`, `experiments/glass-module-bench.html`), 30 Oct 2026, later — Glass 900 years ago, revision 3: the table free until the first circle or line, quarter units with the size shown, the frame as lead** (Michael's prompt `CWVault/claude/Prompt-Revise-Glass-900-Years-Ago-03.md`, revision 1's prompt rewritten; the report `CWVault/claude/Report-Glass-900-Years-Ago-Revise-03.md`, 27 pictures beside it in `CWVault/claude/Glass-900-Years-Ago-Oct30-Rev03/`; built on `709a1e8`; committed on Michael's word the same evening, as its own commit just before revision 4, "Push this when it is ready"). The board `theophilus` only; the circles board, the lab and the Wright window identical in every state by the harness. **Free, then fixed:** the table moves and resizes only while the construction has no circle and no line (`tableFixed`, read off the construction, nothing stored); from the first circle or line a press on its edge is a press on the board; New and undoing back to nothing free it; the bare free table a thin line, its edge came once fixed, once there is glass, and under Glass only (`tableCame`). **Quarter units:** the move and the resize snap to quarters (`TABLE_STEP`), never under 1 by 1; while held, the width above the top edge and the height right of the right edge, whole numbers and quarters in lowest terms, gone on release (`drawTableMeasure`). **The frame is lead** (THE TABLE'S EDGES in `glass.js`): the shape under a tap is found in an arrangement of what lies inside the frame — lines cut to it, circles' arcs inside it, the frame's edges — whose vertices are the construction's points in or on the frame and the table's own, named never made (`tbl:c:bl`, `tbl:l:<line>:<edge>`, `tbl:o:<circle>:<edge>:<k>`), carried in a fill's record as point ids are and resolved from the frame whenever drawn (`tableVertex`, `vtx`); before any circle or line the whole table is one piece named by its corners, following the frame; outside the frame a tap colours nothing; no point is made, nothing enters the record but the fill. A press on a free table's edge while a line waits only cancels the line. `glass.js?v=2026-10-30b`, stamps `2026-10-30 709a1e8`. Checked in the pane on the Mac (every item of the prompt's list, lines included) and on the iPadOS 26.5 simulator (the whole table, the move, the first circle, a piece against the edge); `check-deploys` no errors (three of Michael's photographs sit untracked under `art/palette/`, not loaded by anything).

**`js/glass.js`, `art/palette/palettes.json` (three palettes) and three new pictures in `art/palette/`, `active/geo-1-glass-circles.html`, 30 Oct 2026 — Glass 900 years ago, revision 1: the table, the numbers' places, 0 and 1 moved, palettes of twelve** (Michael's prompt `CWVault/claude/Prompt-Revise-Glass-900-Years-Ago-01.md`; the report `CWVault/claude/Report-Glass-900-Years-Ago-Revise-01.md`, 28 pictures beside it in `CWVault/claude/Glass-900-Years-Ago-Oct30/`; built on `d624fb7`; committed on his word, 30 Oct, "Commit, don't push" — `e38c88fd`; pushed on his word the same day, "Push now"). The board `theophilus` only; the circles board, the lab and the Wright window identical in every state by the harness. **The numbers:** on the x axis just below the point, centred; on the y axis just to the left; 0 below. **The home view:** 0 a quarter in from the drawing box's left and a third up from its bottom, 1 one unit right, the unit the largest that leaves the opening frame inside the box with half a unit to spare (`homeViewFor`); Reset view returns to it whatever the frame has become. **The table** (THE TABLE in `glass.js`; the profile's `table`): a frame 6 wide and 3 tall with its lower-left corner at 0 to start, the shell's `frame` so the thumbnail, the share preview and the postcard crop to it, but with no handles, no Lock and no entries in the record; a press on its edge away from any point moves it, on a corner resizes it (the opposite corner fixed), both by whole units, never under 1 by 1, no upper limit; a point wins, so a drag from 0 is still a circle; the glass and its came clipped to it on the screen (`drawScene`'s `clipFrame`, the frame's came stroked unclipped after) and in the exports, the construction drawn across it; under Glass only its edge is came, otherwise a thin half-strength line, stronger while held; it follows the hand on every move. It is kept on the record's opening entry (`init.table`, in units), written when a drag ends and read at replay, so Save, the shared file and Open carry it, a demo or an older design opens with the opening frame, New puts it back, Undo never touches it. **Palettes of twelve** (the profile's `twelve`): the Color box's grid in three rows of four at the old swatch size (178 px wide), a short palette leaving empty cells; the craft row (Roman glass, remove glass) not shown on this board, the chips untouched elsewhere; Roman glass still the fill when no colour is chosen. **Three palettes in `palettes.json`** after the existing ones, Michael's colours in his order, recipe lines empty: `gaudi_full` Gaudi Full (`glass-gaudi-full.png`), `gaudi_sea_forest` Gaudi Sea and Forest (`glass-gaudi-sea-forest.png`), `gaudi_fire_sun` Gaudi Fire and Sunlight (`glass-gaudi-fire-sun.png`), the pictures PNGs at 360 px converted from his photographs found in Preview's iCloud folder (they were not at the paths; his eye asked for); the board lists its three first in the picker (the profile's `palettes`) and opens on Gaudi Full (the profile's `palette`; the story page's mount names none now). `glass.js?v=2026-10-30` on the four pages that load it, stamps `2026-10-30 d624fb7`; the story's head comment says what changed. Checked in the pane on the Mac (every item of the prompt's list) and on the iPadOS 26.5 simulator (circles, colour, the frame moved and resized by finger, Glass only, Share, Save and Open, the picker); `check-deploys` no errors.

**`js/3d/scene.js`, `js/cw-fullscreen.js` and `experiments/earth-3d.html`, 30 Oct 2026, later — the Earth bench, step 6c: Michael's seven items after trying 6b on the Mac and the iPad** (his prompt `CWVault/claude/Prompt-Revise-Earth-Bench-06c.md`; the report `CWVault/claude/Report-Earth-3D-Bench-06c.md`, the pictures beside it in `CWVault/claude/Earth-3D-Bench-06c-Oct30/`; built on `2e8f3b3`; committed and pushed on his word, 30 Oct, this session's hunks only; `de85b504`). Nothing a child sees changes: `earth.js`, `still.js`, `globe.js`, `map.js`, the Time Machine and every story untouched; `scene.js` and `cw-fullscreen.js` are shared, and the Sun bench, the shelf bench, the Time Machine and the Van Gogh story open clean. **The stretch on the age line itself:** the age slider is one even line, today to 4,567 million years, with two small copper flags at its ends; she drags them in to bracket the years she wants, and once a flag has moved the word *stretch* appears beside the line — a tap, and the line glides (380 ms) to run between the flags' years, the flags springing back to the ends; *back* steps out one stretch and is absent when there is nothing to step out of; under the line the stretch's two ends and *one pixel:* what one screen pixel is worth (by `devicePixelRatio`, a year a pixel at the least). A tap on the line sets the age, a press that moves drags it, as on any slider. The second line, its *tap twice* / *drag in* switch and the main slider's stretched scale near today (the cube law and the knots) are gone. **The turn is the stand** (`scene.js`): the map's slide close in, `gRoll`, `MAP_SPAN`, `mapWeight`, `decompose`, `bleedRoll` and `?turn=` are removed; east spins the globe about its axis at every zoom and north stays up; `turnOf()` is a longitude and a latitude again. **How the page opens:** Blue Marble (`?ground=old` for a check), the whole globe at `HOME_DISTANCE` (4.9) centred on one of the seven places at random (the Alps, the Nile, the Tibetan Plateau, Australia, Mexico City, the Amazon, Lake Victoria; `?view=` picks one; the extents and the reframe on a late layout are gone), today on the even line, *Reset* returning to that view; nothing remembered from a last visit (the page never stored anything but `scene.js`'s tier for the session, which stays). **A zoom out keeps the centre** (`scene.js` `zoomAt`): the ground is held under the pointer, or between two fingers, only on a zoom in; a zoom out keeps whatever is at the centre at the centre and the turn as it is. **The layout:** the left column holds the title, *How this works* and the commands in order — *Map* / *Globe*, *Current year*, *Coastlines* / *Hide coastlines* (today's coasts, renamed), *Reset* (scene.js's Reset view, renamed on the page), *Save or share* (Keep this picture, renamed; the same panel with the note) and *Full screen*; *How this works* and *Current year* open `cw-panel.js` windows as Glass Geometry's (draggable, a close word, inside the Earth's window so they show over a full screen; each opens over the window's top left unless she has moved it) — the first with a first draft of how the picture is made and how to use it and, below a rule, the bench's own words (*Blue Marble* / *old ground*, *old globe*, *another guess*, *places*) and the readout in three short lines (`cwStats()` in the console for the long figures), the second with a first draft on the flags, *stretch* and *back*; under the globe, in a column exactly as wide as the window (`#underCol`, its width set with the window's), the age slider with its flags and words, a title line giving the Earth's age and how long ago (*The Earth at 4,317 million years old: 250 million years ago*; *The Earth today, 4,567 million years old*), and a text box that holds the introduction at first (ending with the Blue Marble credit) and, from the first change of the year, the honest block for that age; the introduction above the globe is gone. **The window's opening size** (`usualSize`): as wide as the column allows up to 800; as tall as leaves the slider and the title line on screen without scrolling (the inner height less the window's top on the page less 150), capped at 7/8 of the width and never under 320 — 800 × 622 in the pane at 1,280 × 800, 800 × 700 from an inner height of about 880 up. **Full screen** (`cw-fullscreen.js`): the words' box sits at 64 px below the top safe area, clear of the platform's own close button, the bottom box clears the bottom safe area, an `h1` in the box is styled small; the page's CSS insets the stage 44 px above and 132 px below so the ball has a margin; the title and every command float at the top left, the slider and the title line along the bottom; a browser that neither grants nor refuses the request gets the viewport fallback after 1.5 s (the app's pane on a real tap). `scene.js` also widens the field of view in a window taller than wide so the ball fits the width (a tablet held upright in full screen). The stamp `2026-10-30 2e8f3b3 · earth-3d step 6c`; `scene.js?v=2026-10-30b`, `cw-fullscreen.js?v=2026-10-30b`.

**`js/3d/scene.js`, `js/3d/earth.js`, `js/3d/still.js`, `js/cw-fullscreen.js` (new), `experiments/earth-3d.html` and `experiments/index.html`, 30 Oct 2026 — the Earth bench, step 6b: Michael's eight items on step 6** (Michael's prompt `CWVault/claude/Prompt-Revise-Earth-Bench-06.md`; the spec checked first, *Ruled 29 Oct (Michael): Equal Earth* under *Open*, nothing written in it; the report `CWVault/claude/Report-Earth-3D-Bench-06b.md`, 39 small pictures beside it in `CWVault/claude/Earth-3D-Bench-06b-Oct30/`; built on `d0dea3d`; committed and pushed on his word, 30 Oct, this session's hunks only; `04645d1a`). Nothing a child sees changes: `globe.js`, `map.js`, the Time Machine and every story untouched; `scene.js` and `still.js` gain only what a page asks for, and the Sun bench, the shelf bench, the Time Machine and the Van Gogh story open clean. **The turn close in** (`scene.js`): on a ball with north kept up every move east is a turn about the pole, and with a country in the window the picture pivots about a point just past the frame; so close in a one-finger drag is a rigid slide (the trackball's turn about the camera's own axes, under which every point in the window moves the same way), read back as a longitude and latitude at the centre and a lean of north there (`gRoll`, drawn as a third turn in `applyGlobe`); wholly the slide at and under `MAP_SPAN` (0.12 radians of ground across the window's height, about 760 km), wholly the globe on its stand from `STAND_SPAN` (0.6, about 3,800 km), smooth between on the logarithm of the span (`mapWeight`), so the feel never jumps. A slide east leaves north leaning by the meridians' convergence (the drag's longitude times the sine of the latitude: nine degrees for a window-width over the Alps); the lean comes out as she zooms out, in proportion as the slide gives way (`bleedRoll`), and Reset view and a glide to a place ease it to nothing; at rest close in it stays. `?turn=map` or `?turn=stand` forces one for the bench; `view.turnOf().roll`, `view.feel()`, `view.setHome()` and `view.resetWord` are new. **Nothing over the sea this side of the seam** (`earth.js`): the dissolve of a piece round its birth (the eight million years of `FADE`) painted the sea's colour over the sea and the land under it, and six pieces on four plates were born within that span — Luzon's at 5 million years was the Taiwan wedge; the dissolve now comes in only as the ground's look goes past the seam (`cover` by `1 − uGroundT`), so a living piece is whole this side of it. **The window's size** while its bars are dragged and for two seconds after, small grey type inside the window's bottom right corner, in the page's pixels. **Full screen** (`js/cw-fullscreen.js`, a classic script for any interactive: `CW.fullscreen(host, { wordsHost, words, bottom, onChange })`): the Fullscreen API on the window, standard or WebKit's prefix; while the screen is full the host wears `cw-fullscreen`, the named elements are moved into two floating boxes (the essential words small at the top left, the age row along the bottom) and put back on the way out; Escape and the device's own way out are heard; no word where the device has none (the iPhone); where a browser has the API but refuses it (the pane) the window fills the viewport instead. **Seven opening views**, one at random, each framed on its subject with a tenth of margin on the window's usual size (`VIEWS`, `?view=alps|nile|tibet|australia|mexico|amazon|victoria`), Reset view returning to it; a late change of the window's size reframes it until the first touch. **The reach at every tier** (`earth.js`): `DEEPEST` is by ground alone (Blue Marble 6, the old ground 5), no longer 6/4/3 and 5/4/3 by tier, so a big screen that drops a tier keeps the zoom and loses only sharpness; the readout says the tier and the deepest level. **The stretching slider** (bench only, in the fine slider's place; `Worknote-Time-Slider.md`): one even line today to 4,567 million years; two marks by two taps or dragged in from the ends (*tap twice* / *drag in*); a tap between them stretches that stretch over the whole line in a 380 ms glide, again and again, to a year a device pixel at the least; *back* steps out one; under the line the stretch's ends and what one of the screen's own pixels is worth (by `devicePixelRatio`); the thumb is the age, the Earth following and the main slider with it. **Share with a note** (`still.js` split into `cwStillPicture` and `cwStillCompose`, `cwStill` the two in one, with `note` and `date`): *Keep this picture* opens a panel (`cw-panel.js`, inside the window so it shows over a full screen) with the picture, a line for a note, *Share* (the Web Share API with the file, the note and the age as the message; shown only where `navigator.canShare` takes files) and *Save*; the picture carries her note in italics, the first line with the place at the centre after the age (`earth.placeNear`: *at* within 3 % of the window's span, *near* within an eighth, else the latitude and longitude), the grade's line, and today's date before the credit. The stamp `2026-10-30 d0dea3d · earth-3d step 6b`; `scene.js?v=2026-10-30a`, `earth.js?v=2026-10-30a`, `still.js?v=2026-10-30a`, `cw-panel.js?v=2026-10-01b`, `cw-fullscreen.js?v=2026-10-30a`.

**`js/glass.js`, `active/geo-1-glass-circles.html`, `active/glass-geometry.html`, `labs.html` and `stories/gallery.json`, 29 Oct 2026 — Glass 900 years ago** (Michael's prompt `CWVault/claude/Prompt-Build-Glass-900-Years-Ago.md`; the report `CWVault/claude/Report-Glass-900-Years-Ago.md`, pictures beside it in `CWVault/claude/Glass-900-Years-Ago-Oct29/`; built on `b5e2892`; committed on his word, 29 Oct, "Commit this session's hunks only, with MANIFEST and the board. Don't push." — then pushed on his word the same day ("Push"; `ac96edf`, live on curiouswoods.org)). **Two renames:** *Stained Glass* is *Glass Geometry* (the lab's page title; off the gallery, its line out of `gallery.json`; on `labs.html` in its place; address and board unchanged); *Stained Glass Circles* is *Glass 900 years ago* (the gallery line, the page title, the heading; the address kept, as *The Birth of Frankenstein* kept its, so no redirect; slug kept; the story's words untouched). **A new in-file board, `theophilus`** (the window profile with circles and lines, mounted by the story in place of `circles`, which stays in the file for the two-instance bench): tap a point and it wears a breathing copper ring, tap another for a line across the plane, any other tap cancels and colours nothing; no grid and no Finer (`grid: false`); a point on either axis wears its number, exact for whole numbers and fractions (within a billionth of a unit of p/q, q to 100; √3 and the like none, open), with its own fade-in clock and a parchment halo (`axisNumbers`, AXIS NUMBERS); the column How this works with four items then Undo, Share, Full screen, Reset view, every other control moved into the box its item opens under its sentence (`boxes`, BOXES: the colours, the lead slider, Glass only and Choose new colors in Color, Save Open New in New Open Save, Rose and Top in Demos; the floating palette not used; a touch's release picks a colour, since Safari holds back a swatch's first click); a box opens left of 0 or right of 1, inside the board. `glass.js?v=2026-10-29` on the four pages that load it, stamps `2026-10-29 b5e2892` (the story's names the board). Checked: the harness (`tools/glass-states/`) on the circles board, the lab and the Wright window, committed tree against this one — identical in every state; the new board walked in the pane on the Mac and on the iPadOS 26.5 simulator (gestures, numbers, cancels, every box's controls, Save, Open, New, both demos); `check-deploys` clean.

**`js/3d/earth.js`, `js/3d/scene.js`, `js/3d/still.js` and `experiments/earth-3d.html`, 29 Oct 2026 — the Earth bench, step 6: flat** (Michael's prompt `CWVault/claude/Prompt-Build-Earth-Bench-06.md`, step 6 of Spec-Earth-3D's Getting there with three fixes from step 5b; the spec checked first: *Ruled 29 Oct (Michael): Equal Earth*; the report `CWVault/claude/Report-Earth-3D-Bench-06.md`, 27 small JPEGs beside it in `CWVault/claude/Earth-3D-Bench-06-Oct29/`; built on `ee7fcfb`; committed and pushed on his word, 29 Oct ("Commit and push step 6, this session's hunks only"; `7cfb078`)). Nothing a child sees changes: `globe.js`, `map.js`, the Time Machine and every story untouched; `scene.js` and `still.js` gain only what a page asks for, and the Sun bench and the shelf bench open with no console messages, the Sun's kept picture as before; the Time Machine and the Van Gogh story open clean. **Iceland to the seam:** today's ground under the pieces whole to the seam, its photograph fading to paint, gone over `UNDER_PAST` (0.3 million years) past it; the islands no piece holds (Iceland, Hawaii, New Britain, the Galápagos, the western Canaries, Cape Verde, the Azores, Madeira, Socotra, Réunion, Mauritius, Kerguelen and more) are gone past the seam until plate boundaries, listed in the report. **The glide:** between the seam and `GLIDE_TO` (5 million years) each piece eases (smoothstep) from today's place to the model's; the honest block says so while it runs (the bench's `GLIDE_NOTE`). **Today's names:** the Earth's list renames Edo to Tokyo and Antioch to Antakya (`TODAY_NAMES`); `places.json` untouched. **Flat:** the word *Map* (reading *Globe* while up) lays the same Earth out flat in Equal Earth (Šavrič, Patterson and Jenny 2018), centred on 0°, whole and still, fitted to the window with parchment round it: every piece's mesh drawn again in a scene of its own through an orthographic camera, a vertex shader turning and projecting each point, each triangle unwrapped about its own centre (the `tricentre` attribute; `ref` is a WGSL reserved word), a second copy a world to the side for a piece that can reach the 180° meridian, every fragment past the edge discarded by the exact outline and every fragment reading its picture, data and ice at its own point inverted from the plane and carried back by its plate; the poles the projection's flat edges; the sea, today's ground and the molten Earth fill the outline; no limb shading or haze, the limb line round it; places by the same placer; a tap goes back to the globe centred on the place tapped, `FROM_FLAT_KM` 3,000 across. It costs what the globe does: 10.7–11.0 ms a frame dragging the age at 1,516² device pixels on WebGPU, the globe 10.9–11.3 in the same turns. WebGL 2 draws it too. **Tap to a place:** on the globe a tap on a place's dot or name glides it to the centre (`TAP_GLIDE_S` 0.6) and zooms a step (`TAP_ZOOM_STEP`, the height ÷ 2.5); a drag from a place still turns. `scene.js`: `onTap`, `glideTo`, `hold`, `drawWith`/`stage()`, `setFrame`/`refSize()`, `onReset`. **The window's bars:** right and bottom, as the map's; the Earth keeps its size and stays centred (a view offset of the usual square), the flat world is fitted; Reset view puts the window back; none on a phone; the kept picture takes the window's shape. `still.js`: the scene in force, a cropped camera left as it is, WebGPU's padded rows read by their stride (a 1,911-wide picture came out smeared), the credit wrapped; the same stride fixed in `earth.js`'s ground read for the placer, wrong since step 5. Found, not changed: four young pieces (the Vitiaz Trench at Fiji, Flores–Alor, the Banda Arc, Luzon) still in their birth fade at today, darker wedges of sea close in, since step 2. Stamp `2026-10-29 ee7fcfb · earth-3d step 6`; `scene.js?v=2026-10-29c`, `earth.js?v=2026-10-29g`, `still.js?v=2026-10-29f`. Bench only: `cwSetFlat`, `cwSetCrop`, `cwCrop`.

**`js/3d/earth.js` and `experiments/earth-3d.html`, 29 Oct 2026 — the Earth bench, step 5 revised (5b)** (Michael's prompt `CWVault/claude/Prompt-Revise-Earth-Bench-05.md`, his rulings on step 5; the report `CWVault/claude/Report-Earth-3D-Bench-05b.md`, small JPEGs beside it in `CWVault/claude/Earth-3D-Revise-Oct29/`; built on `53ca022`; committed and pushed on his word, "Commit and push step 5b, this session's hunks only"). Nothing a child sees changes: `globe.js`, `map.js`, `scene.js`, `cw-style.js`, `honest.js`, `still.js`, the Time Machine and every story untouched; the Time Machine, the Sun bench and the Van Gogh story open with no console messages. **The lakes:** the buff speckles Michael saw in the Caspian at 13,000 years were Safari's, not the sea rule's — its `createImageBitmap` hands back some of a greyscale PNG's 0s as 1s (with `colorSpaceConversion: 'none'` too; the iPadOS 26.5 simulator), and a lake's 0 filtered among 1s read as a metre of ocean that the lowered sea bared. The data tiles (`-floor.png`, `-shelf.png`) now go through an `Image` (`fetchExact`), which reads back exact; the floor data's own rule (0 for land and water not joined to the ocean) was already the rule, and the Black Sea, a lake in the data, never drains. Only `earth.js` used `createImageBitmap`. **Today's coasts** off at every age, today too; the word turns them on (`COAST_FADE_TO` gone). **The continents still this side of the seam:** `bodyQuat` takes the model's turn at today for every age under the seam, and the model's own from the seam on, as globe.js's pieces start there (the jump at the seam: 130 km at the median plate, 416 km at New Guinea, 164 km at San Francisco). The ball of today's ground under the pieces fades with the photograph, whole today and gone at the seam (`UNDER_FULL`/`UNDER_GONE` gone). **The pale wash** over the picture's sea is not drawn this side of the seam and comes in over `WASH_IN`, 3.14 million years past it (the ramp the Antarctic ice comes in on). **One list of places:** `stories/places.json`, then each of the Time Machine's cities (`stories/plates/cities.json`) with no place within 25 km (Paris, Beijing and Tokyo, as Edo, are there already), at weight 2; all in the places' style, the vermilion dot and the name with its halo; the word *places* (`setPlaces`, `?places=0`) turns them all off and on, the bench's test places with them. **Land lighter** settled at 100: `LAND_LIFT_K` the constant, `setLandLift`, `landLift`, the `landLift` option, the slider and `?lift=` gone. Bench only: `?at=lon,lat,km` opens straight down on a place. Stamp `2026-10-29 53ca022 · earth-3d step 5b`, `earth.js?v=2026-10-29a`; the experiments index's item says the places and the coasts' word.

**`js/3d/earth.js`, `js/3d/scene.js`, `experiments/earth-3d.html`, `art/globe/tiles/` (new) and `../tools/blue-marble-tiles.py` (new), 28 Oct 2026, night — the Earth bench, step 5: close in** (Michael's prompt `CWVault/claude/Prompt-Build-Earth-Bench-05.md`, step 5 of Spec-Earth-3D's *Getting there*, with `Prompt-Revise-Earth-Bench-04d.md`'s two items and 04e folded in; the report `CWVault/claude/Report-Earth-3D-Bench-05.md`, 24 small JPEGs beside it in `CWVault/claude/Earth-3D-Close-Oct28/`; built on `b1a514c`; committed and pushed in the same session, as the prompt asked). Nothing a child sees changes: `globe.js`, `map.js`, `cw-style.js`, `honest.js`, `still.js`, the Time Machine and every story untouched; `scene.js` changed only under `gesture: 'globe'` (the Sun's trackball, wheel and planes as before, checked); the Time Machine, the Sun bench and the Van Gogh story's maps open with no error. **4d:** the fine slider a window of three million years centred on the main slider's age (the main slider recentres it, the fine slider moves the age within it and the window stays; stops at today and at 4,567; today's scale kept when it starts at today, 3,000 years a position elsewhere; its two ends written under it); *land lighter* opens at 100, goes to 200 (`?lift=0…2`). **The old globe on a word** (*old globe*, `?old=1`): hidden at opening, still drawing out of sight at its side-by-side size and following the age, the seed and the turn (`cwPair` still pairs); the Earth's stage 1.8 times as wide while it is hidden (758 px against 421), capped by the window. **Pinch all the way in** (`scene.js`, the globe): zoom on the height above the ground, held at the pointer or between the fingers; two fingers turn the ball, never slide the camera (she looks straight down); the one-finger turn the ground's own radians a pixel close in (height × 2 tan(fov/2) / H, longitude by its cosine), rising to the 2D's 180° across far out; the near and far planes by the height each frame; `view.lonLatAt`, `setZoomLimits`, `zoomLimits`, `zoomTo`, `onGesture`. The nearest zoom: the deepest level's texel two CSS pixels wide (map.js's S_MAX). **The tiles, laid on the ball by the pieces' own shader** (so they ride the plates as the ball's picture does): every land fragment reads at the true ground (the camera's ray meeting the sphere, carried into the piece's frame), through a page table (level 6's grid, 128 × 64, RGBA bytes: the finest tile wanted, the one under it, the fades) into two texture arrays, the picture's (512 px) and the data's (256 px: the floor red, the shelf green); a quadtree from level 0, split past 610 device pixels (map.js's rule), coarse and central first, six loads at a time, a 0.3 s fade over the tile under, a squeezed tile giving way to its parent, the tile's own texel for the sea test; at most 64 / 48 / 32 picture tiles by tier (80 MB of arrays at full); the deepest level 6 / 4 / 3 for Blue Marble, 5 / 4 / 3 for the old ground; tiles touching a pole stop at level 4. **`art/globe/tiles/`**: Blue Marble: Next Generation, July 2004, land surface, 500 m (NASA's eight 21,600 px pieces, once into `_data/blue-marble/500m/`, never committed), cut by `../tools/blue-marble-tiles.py` into the map's tiling, levels 0 to 6 (level 6, 611 m a pixel, one deeper than the map's; no level 7, which the source would not hold), WebP 86, the sea's pixels one flat dark blue, all-sea tiles not written, `blue-marble.json` listing those that are: 5,873 tiles, 104.4 MB (level 6 71.9, 5 23.1, 4 6.8). Credit *NASA Earth Observatory*. The old ground on the map's own tiles (base × vegetation). The shelf (to level 5) and floor (to 4) as data tiles; today's coast from the map's contour files at the view's level when the view settles; the ICE-6G steps filled again over the box in view (1,024 px). **Today's ground under the pieces** (`makeUnder`): a ball of today's picture and data, land opaque, sea clear, whole to 100,000 years and gone by 300,000, filling the gaps between pieces (wedges of sea across Alaska and the Alps, step 4's open item) and showing land in no piece (Hawaii, Iceland); Michael to rule. **The marks** (`marksHost`): the dozen cities and `stories/places.json`'s places (with their weights, carried by `globe.js`'s `plateAt`, copied) by map.js's placer copied line for line, on a canvas over the stage, frozen during a gesture and placed afresh with the ground read from a 400 px drawing when it settles; cities without the halo (the map's rule). Bench only: `cwGo`, `cwWait`, `cwShot`, `cwMapAt` (the map at the same place and scale, drawn from its own tiles), `cwZoomBench`, `cwTestMarks` (a dozen places over the Sahara and Australia, not in places.json), `cwSave` (to a session's picture server on 8771), `earth.step()`, `?cold=1`. Stamp `2026-10-28 b1a514c · earth-3d step 5`, `earth.js?v=2026-10-28n`, `scene.js?v=2026-10-28e`. Measured on the M1 Pro: a close frame 13.3 ms at 1402² (step 4c's 10.2), zooming in and out 15.6 / 14.4 ms mean, p95 18.7; the first close view cold in 124 ms from the local server (23 tiles, 1.0 MB). Not checked: the iPad.

**`js/3d/earth.js` and `experiments/earth-3d.html`, and `art/globe/blue-marble-sea-july-{8192,4096,2048}.webp` removed, 28 Oct 2026, later — the Earth bench, step 4 revised again: our sea at every age, the buff shelf, the coast at today, land lighter** (Michael's rulings on step 4b and prompt `CWVault/claude/Prompt-Revise-Earth-Bench-04c.md`; the report `CWVault/claude/Report-Earth-3D-Bench-04c.md` with thirteen small JPEGs beside it in `CWVault/claude/Earth-3D-Lift-Oct28/`; built in Claude Code on `4719840`; committed and pushed on Michael's word, 28 Oct). Nothing a child sees changes: `globe.js`, `map.js`, `cw-style.js`, `scene.js`, `honest.js`, `still.js`, the Time Machine and every story untouched; the Time Machine and the Sun bench open with no error. **Our sea at every age, today too:** NASA's sea, its change at the first step back, its second mask and `buildShowMask`, `setSea`/`seaMode`/`nasaSea`, the `sea` and `blueSea` options, the words *NASA's sea / our sea always* and `?sea=` are gone, and the three ocean pictures with them (`git rm`; in history at `4719840`; nothing else read them). **The buff shelf only:** the grey, `setShelf`/`shelf`, the words *buff shelf / grey shelf* and `?shelf=` gone. **The coast is drawn at today** again, as everywhere this side of the seam. The fine slider stays, bench only. **Land lighter (bench only):** a slider under the fine one, `?lift=0…1`, `earth.setLandLift(v)`: Blue Marble's colour scaled by 1 + k(1 − Y)³ on its luma Y (Y′ = Y + kY(1 − Y)³, k = `LAND_LIFT_K` 2 × the setting), most in the shadows and forests, little in the deserts, none at white, hue and proportions kept; the sea test reads the picture unlifted and the fade to paint by 2.6 million years is unchanged; Michael names the setting and it becomes a constant. **The honest block's credit line** while the photograph shows: *The land: satellite pictures from July 2004, a month of them stitched together without clouds. NASA Earth Observatory* (one string, `SHORT_CREDIT.blue`, for Michael to adjust; it goes on the kept picture too). Stamp `2026-10-28 4719840 · earth-3d step 4c`, `earth.js` at `?v=2026-10-28m`. Checked in the pane on both backends: today and 21,000 years at the home view and over the North Sea, each at land lighter 0, 50 and 100; the coast at today. Not checked: the iPad.

**`js/3d/earth.js`, `experiments/earth-3d.html` and `art/globe/blue-marble-sea-july-{8192,4096,2048}.webp`, 28 Oct 2026, late — the Earth bench, step 4 revised: NASA's sea at today, the deeper blue, the fine slider, the shelf two ways** (Michael's rulings on step 4 and prompt `CWVault/claude/Prompt-Revise-Earth-Bench-04.md`; the report `CWVault/claude/Report-Earth-3D-Bench-04b.md` with twenty-one small JPEGs beside it in `CWVault/claude/Earth-3D-Sea-Oct28/`; built in Claude Code on step 4's uncommitted tree over `6675915`; committed and pushed on Michael's word, 28 Oct). Nothing a child sees changes: `globe.js`, `map.js`, `cw-style.js`, `scene.js`, `honest.js`, `still.js`, the Time Machine and every story untouched; the Time Machine and the Sun bench open with no error. **The sea is the 2D's deeper blue** (`globeSea` at the centre to `globeSeaDeep` at the limb, even light): the switch, `uSeaStyle`, `setSeaStyle`/`seaStyle`, the words *sea as now / the 2D's blue* and `?sea=deep` are gone. **NASA's sea at today:** `art/globe/blue-marble-sea-july-*.webp` are NASA's *Blue Marble: Next Generation with Topography and Bathymetry*, July 2004 (`world.topo.bathy.200407.3x21600x10800.jpg`, 27,201,049 bytes, in the ignored `_data/blue-marble-bathy/`, never committed), the only July version whose sea shows the floor's shape (the base map, our land-only one, paints the deep sea one near-black: NASA's page says deep oceans are not in the source data), resized with Lanczos to 8,192 (2,664,112 bytes), 4,096 (826,344) and 2,048 (242,680), WebP quality 86 — about 1.4 to 1.5 times the land-only files. Credit *NASA Earth Observatory*. With `setSea('nasa')` (the bench's default) that picture is the photograph, land and sea (its land carries NASA's relief shading, the only difference from the land-only picture on land), its own sea mask built from its 2,048 px file; at today the sea's ball shows the picture and the pieces show its sea opaque in place of the wash — every body of water whose mean colour is NASA's blue (the ocean, the Caspian, the Black Sea: `buildShowMask`, 235 bodies found, 3 shown, the mask carried two texels into the land so the photograph's own coast holds at 8,192 px), while a lake the base map leaves near-black (Victoria, Baikal, Superior) keeps our wash; going back, our sea takes over by the cube root of the age, a half at ten years, gone at eighty (`NASA_SEA_TO`; the main slider's first two positions, the fine slider's first seven). `setSea('ours')` is the bench as it was, the land-only picture over our sea at every age; one photograph is on the card at a time. `cwEarth` gains `setSea`, `seaMode`, `nasaSea`, `setShelf`, `shelf`, `stats.waters`, `looks.maskSea`, `looks.maskShow`; options `blueSea`, `blueSeaSmall`, `sea`, `shelf`. **The bared shelf two ways** (`setShelf`): the 2D's buff (`shoreLand`) or a neutral grey, 142 at the new shore to 166 at 250 m above it (a candidate, in `earth.js` and not `cw-style.js`). **Today's coast** is a strip on the ball 1.5 CSS pixels wide at its near face (`COAST_PX`; the 2D strokes 1.1), each segment a quad pushed out along the surface in the vertex shader, its half-width set each frame from the camera, at 0.6 as before: the card's one-device-pixel line was half a CSS pixel on a Retina screen and could not be seen. Not drawn at today; it comes in with our sea. **The bench:** *NASA's sea / our sea always* (`?sea=ours`), *buff shelf / grey shelf* (`?shelf=grey`), and under the main slider a fine slider, bench only, 1,000 positions from today to three million years by years = 1,503 (e^(B p) − 1), B = ln 20.9 / 400 — the last 30,000 years the first 400 positions; 6,000 years at 212, 21,000 at 356, 125,000 at 583, 450,000 at 751, the seam at 981; either slider sets the age and the other follows (`cwFineAgeOf`, `cwFinePosOf`, `cwSetShelf`). The credit names the version with the sea when it is up. Stamp `2026-10-28 6675915 · earth-3d step 4b`, `earth.js` at `?v=2026-10-28k`. **Checked in the pane on the Mac** (M1 Pro, WebGPU, and WebGL 2 at today and 21,000): pairs at today and at the main slider's first, second and fifth positions with NASA's sea, and close over the North Sea at today and the first two; today and 21,000 with our sea always; 21,000 over the Bering Strait and the North Sea with each shelf; the coast at 10,000 years, at 1 million and with today's coasts on at 250 million, before (512 px) and after (at the stage's own 780 px). Not checked: the iPad, the frame cost of the second photograph's switch.

**`js/3d/earth.js`, `js/3d/honest.js`, `js/3d/still.js` and `experiments/earth-3d.html`, 28 Oct 2026, evening — the Earth bench, step 4: this side of the seam, and the honesty** (`CWVault/claude/Spec-Earth-3D.md`, step 4 of *Getting there*; Michael's prompt `claude/Prompt-Build-Earth-Bench-04.md` with his rulings on step 3; the report `CWVault/claude/Report-Earth-3D-Bench-04.md` with the pictures beside it in `CWVault/claude/Earth-3D-Ground-Oct28/`; built in Claude Code on `139ec6c`, committed and pushed on Michael's word, 28 Oct). Beside the Time Machine and not in it: `globe.js`, `map.js`, `cw-style.js`, `scene.js`, the Time Machine and every story untouched; the Time Machine and the Sun bench open unchanged and the Sun's kept picture still makes. **Michael's rulings on step 3 applied:** the Moon's impact is no flash only — *quiet brightening*, its word, `MOON_WARM` and `?impact=` gone, `MOON_MELT` 6.5 million years (about ten positions); the soft edges and the near-black crust as built. **The ice-age sea:** this side of the seam the sea follows `stories/curves/sea-level-ice-ages.json`, the curve the Time Machine hands its map, rounded to half a metre as `map.setTime` rounds it; the sea's ball scaled by the metres (invisible, done); what it uncovers from ETOPO's depths — the pyramid's floor tiles as one R8 texture, level 3 at full (4,096 × 2,048, 124 tiles), level 2 below — painted in the skin shader exactly as `paintSkin` paints it (the land ramp's first stops by the height above the new shore, the wash gone); the picture's own texel tested for sea as `buildSeaMask` tests it, so the sea's edge is the picture's at any zoom (the 2,048 mask alone left a dark stair-step along every coast close in). **The ICE-6G ice:** `stories/ice-outlines.json` as the Time Machine hands it, each step filled once as `iceMask` fills it into a 1,024 × 512 mask kept as a texture, two texture nodes swapping by reference with `map.js`'s `icePairs` weights copied; painted as `paintSkin` paints it, never below the sea; no snap at the seam — the ground's sea and ice fade out over the ramp the deep ice fades in on (2.6 to 5.7 million years). **The sea's colour** two ways, bench only (*sea as now / the 2D's blue*, `?sea=deep`): flat `globeSea`, or `globeSea` to `globeSeaDeep` by the ray's distance, centred, no sun side; the rims and the dissolves follow. **Today's coasts:** the 0 m rings of `contours-0.json` as `prepareCoast` reads them, fixed in the globe's frame as the 2D carries them (they do not ride the plates), a one-pixel line in `coast` at 0.6 after the land and under the haze, the far side discarded by the point's facing; always this side of the seam, past it fading out by 5 million years unless the word *today's coasts* keeps them on; the 2D's −200 m shelf line reported and not drawn. **The honest block:** `honest.js` gains `block` (an element) and `say({ what, says: { word, sentence }, credit })` — what the picture is, what it says with the word of knowing in italics, the credit (*NASA Earth Observatory* while the photograph shows, the old ground's sources when it is up, the plates' past the seam); no scale note and no bracket on a true ball; it replaces the bench's grade line. **The kept picture:** `still.js` draws the block's lines under the picture wrapped to its width (the word in italics), the words in ink or parchment by the ground's lightness, `caption` kept for the Sun; always at full, 4,096 px: today 12.8 MB in 1.46 s, 21,000 years 13.5 MB in 1.48 s, 3,000 million 3.6 MB in 1.07 s; it does what `prototypes/globe-250.html` was for, with the 3D's look, the band and a fixed size, and that page stays. The bench also hands its 2D globe the floor (level 1), the sea and the ice pairs at every age as the Time Machine's map does, so the comparison is honest; the slider's first hundred positions run by a cube law (the last ice age a dozen positions, the seam at 64) and the age reads in years under a million; the kept picture's size and time in its caption. Measured: a still frame 9.3 ms at today with an empty scene at 8.9 (the pane's measure has a higher floor than at step 3); a drag through the ice ages 21.5 ms a frame on the first pass (the masks reaching the card once), 13.4 after; through the Quaternary 13.8; `setTime` 0.2 ms; both backends the same picture. Open: the bared shelf's colour (buff as the 2D here, grey in the spec), the coast's fade past the seam and the credit past the seam (mine), the gaps between pieces close in (the plate data; step 5), the −200 m line, the masks at 1,024, the pane's measure. `earth.js` at `?v=2026-10-28h`, `honest.js` and `still.js` at `?v=2026-10-28a` on this bench; the stamp `2026-10-28 139ec6c`.

**`js/3d/earth.js` and `experiments/earth-3d.html`, 28 Oct 2026 — the Earth bench, step 3: back to the beginning** (`CWVault/claude/Spec-Earth-3D.md`, step 3 of *Getting there*; Michael's prompt `claude/Prompt-Build-Earth-Bench-03.md` with his rulings on step 2; the report `CWVault/claude/Report-Earth-3D-Bench-03.md` with twenty-five pictures beside it in `CWVault/claude/Earth-3D-Deep-Oct28/`; built in Claude Code on `da958b6`, not committed until Michael says so). Beside the Time Machine and not in it, as before: `globe.js`, `map.js`, `cw-style.js`, `scene.js`, the Time Machine and every story untouched; the Time Machine and the Sun bench open unchanged. **Michael's rulings on step 2 applied:** the paint is *green and rock* — the photograph painted, its word and its 1,024 px build are gone; the light is even — *Lit*, its word, its uniform and the shading are gone, the rim and the haze stay. **The slider to 4,567 million years** on both globes, 1,500 positions: the first hundred by step 2's square law (the first fifty the fade's 2.6 million years), then straight between knots, one segment per era — measured 0.95 million years a position, inferred 1.7, fitted 2.3, guessed 7.5, invented 2.7, molten 0.67. **The guessed ages:** `globe.js`'s motion model — `runSim`, `cratonSim`, `simQuat`, `guessedMatrix` (as the quaternion), `modelVelocity`, `discsOf`, `soften`, `matToQuat`, `mulberry`, `gauss` and the quaternion helpers — copied line for line into `earth.js`, the pieces prepared as `prepare` prepares them, so the same seed is the same run in both engines (Moscow and Delhi at 3,000 agree to the sixth decimal for four seeds); one seed made by the page for both globes (`?seed=`), `seed()`, `setSeed`, `reguess()` with `globe.js`'s formula, the word *another guess* taking the 2D's new seed to the 3D; one quaternion per plate per frame past the reach; the soft look held whole. **The soft outline, properly:** the land's triangles carry the whole Chaikin curve, four points to a corner, as fans along each chord that are collapsed onto their corner at the hard end and open as the softening comes in; the rim follows the curve with a disc of ten at each point; 51,827 land triangles (13,909) and 242,256 rim (90,846). **The facing by the surface point**, not the winding: the land, island and rim meshes two-sided, a far-side fragment discarded in the shader (fans and slivers wound the wrong way had shown through as hairlines). **The blobs** (4,000–4,400): `blobSet` copied; each ring triangulated as a piece once per seed, shrunk toward its centre in the vertex shader by the square root of the crust curve's share (`makeBlobs`'s `shrunk`), the picture read at the shrunk point, the island composing the two shrinks, drawn by the same shaders with their rims and wash. **Before oxygen:** `paintSkin`'s near-black crust blending in from 2,300 to 2,500 in the skin shader; the Huronian ice from step 2's `ICEHOUSES`. **The molten Earth:** `paintMolten` as a shader on the sea's ball while the grade is none, `moltenState` copied, both crusts' thresholds as uniforms, the maps turned 137° and flipped for the second, the steam haze; a seam-free sampler (`texture().grad` with the gradient taken across the wrap) because the turned maps' dateline drew a line of the mip's mean; the Moon's impact two ways, bench only (*quiet brightening / no flash*, `?impact=melt`): the ball warming toward the melt's colour over `MOON_WARM` 5 million years either side with no white, or the first crust sinking into the melt over `MOON_MELT` 3 million years after it, last-cooled rafts first, cracks brightening, while the second crust begins; the 2D's white flash not drawn. **The grade line** under the stage: the word in copper and the sentence from `GRADE_WORDS` and `MOLTEN_WORDS`, copied into `earth.js` (`grade()`, `moltenPhase()` as `globe.js`'s). Measured: the cratons' run 114 ms cold at the first crossing of 1,000 (the 2D's 98), 52–65 warm; *another guess* 52–65 ms for the 3D plus the 2D's 48–60 on its next frame; a moving frame at full 8.9 ms at 1,000 (every old piece with rim, island and fringe), 2.25 at 3,000, 1.7 at 4,300, 1.25 at 4,500; the build 321 ms warm, 1.0–1.7 s cold in the pane; both backends the same picture. Open: the Moon's impact (Michael chooses), the sea's gradient, the gaps between pieces, the blobs' latitude band, the blobs appearing whole at 4,400, the rim's cost on the iPad, the two spans and the knots as constants. `earth.js` at `?v=2026-10-28d` on this bench; the stamp `2026-10-28 da958b6`.

**`js/3d/earth.js`, `js/cw-style.js`, `experiments/earth-3d.html` and `art/globe/earth-3d-still.webp`, 27 Oct 2026, afternoon — the Earth bench, step 2: the look by age** (`CWVault/claude/Spec-Earth-3D.md`, step 2 of *Getting there*; Michael's prompt `claude/Prompt-Build-Earth-Bench-02.md`; the report `CWVault/claude/Report-Earth-3D-Bench-02.md` with fifty pictures beside it in `CWVault/claude/Earth-3D-Look-Oct27/`; built in Claude Code on `15fe8e5`, not committed until Michael says so). Beside the Time Machine and not in it, as before: `globe.js`, `map.js`, the Time Machine and every story untouched; the Time Machine and the Sun bench open unchanged. **`earth.js`** rewritten so the pieces carry the 2D globe's look by age — `paintSkin`, `shelfRim`, `drownedBand`, `dissolvePieces` and `paintIce` as one fragment shader on the pieces, one on the sea, one on the shelf rims and one on a thin shell for the haze, every number `globe.js`'s, with the two changes the spec rules. **The photograph's sea:** a sea mask built once at load from each picture's own pixels at 2,048 × 1,024 (the old ground as `buildSeaMask` tests it — blue leads red by a fifth and leads green; Blue Marble the same test or the channels summing under 70 with blue at least red, because its land-only map paints the open sea one flat near-black but leaves JPEG blocks of other dark blues and grey sea ice round the Arctic, which a near-black test alone missed), and under a piece the picture's sea — an inland sea, a lake, the bloat's sliver past every coast — painted as the translucent shelf wash over the globe's sea, never the picture's colour: Blue Marble's black band is gone. **Photograph to paint by 2.6 million years:** the picture whole at today fading linearly to paint, gone at the seam; two paints as a pair of words, bench only — *photograph painted* (the picture taken down to 1,024 px from the land alone, the sea filled in 2° from the land beside it, blurred, desaturated 0.15 and lifted 0.12 toward a pale; built with the mask at load in 130–220 ms warm) and *green and rock* (one quiet green, `paintGreen` #9aa882 new in `cw-style.js`, a candidate, lit by the rock grain with a fifth of the rock under it); then bare rock blending in from 300 to 450 as before. **The islands, shelves and dissolves** on the 2D's ramp over the eight million years before the reach: the outlines soften (each vertex carries the corner where two Chaikin passes leave it; the vertex shader mixes), a shelf rim 2.2° out as quads and sixteen-segment discs displaced in the vertex shader and drawn opaque in the sea's colour mixed with the wash so overlaps paint once (90,846 triangles, visible only on the ramp), the drowned wash over the piece and the island as a second mesh on the same triangles shrunk in its vertex shader by the square root of the land's share from `crust-and-land.json`, a piece dissolving by mixing toward the sea's colour over the eight million years before its birth. **The deep ice:** `ICEHOUSES` and `iceStrength` copied; the feathered overlay by the latitude of the point at the age (the position carried back into the ball's frame), roughened by the grain, south only through the Antarctic age, white all over for a snowball; none this side of the seam, as the 2D (ICE-6G is step 4). **The rim:** the 2D's limb shading in every surface shader by the fragment's ray's distance from the centre, and the haze and the limb line on a shell 4% larger, in screen pixels at any zoom, nothing beyond four pixels, no `glow.js`. The bench: *photograph painted / green and rock*, `?paint=green`; the slider by a square law so the first fifty positions cover the fade; the still remade. Measured: a moving frame at full 2.9–5.8 ms on the M1's WebGPU (the rims and islands on at 1,000: 2.9); the build 90–115 ms warm, about 1 s cold in the pane; both backends the same picture; the phone at the floor tier. Open: lit or even, the sea's gradient, the gaps between neighbouring pieces in the plate data (visible close in, in both engines), the paint's numbers and the green, the cold load on the iPad. `earth.js` at `?v=2026-10-27g`, `cw-style.js` at `?v=2026-10-27b` on this bench; the stamp `2026-10-27 15fe8e5`.

**`js/3d/earth.js`, `js/3d/scene.js`, `experiments/earth-3d.html`, `art/globe/blue-marble-july-{8192,4096,2048}.webp` and `art/globe/earth-3d-still.webp`, 27 Oct 2026, late morning — the first Earth bench** (`CWVault/claude/Spec-Earth-3D.md`, step 1 of *Getting there*; Michael's prompt `claude/Prompt-Build-Earth-Bench-01.md`; the report `CWVault/claude/Report-Earth-3D-Bench-01.md` with fifteen pair pictures beside it in `CWVault/claude/Earth-3D-Bench-Oct27/`; built in Claude Code after the shelf's alignment commit `c87809e`, not committed until Michael says so). Beside the Time Machine and not in it: `globe.js`, `map.js`, the Time Machine and every story are untouched. **`scene.js`** gains three options and leaves the Sun as it was: `gesture: 'globe'`, the desk-globe turn of the deep-time ruling 3 (6 Oct) — north up at rest, the tilt about the camera's right stopping when a pole faces her, a drag to the right moving the surface east whatever the tilt because the spin is about the ball's own axis, the view a longitude and latitude at the centre as `globe.js`'s (`home`, `onTurn`, `view.turnTo(lon, lat)`, `view.turnOf()`), the inertia the trackball's unchanged, *Reset view* easing home the short way round; `phone: 'run'`, a phone running the page at the floor tier with every gesture instead of the still (the Earth's exception to the standard's phone rule, per the spec); and the texture limit (the audit's §9): `view.maxTexture` from the device (WebGPU's `maxTextureDimension2D`, WebGL 2's `MAX_TEXTURE_SIZE`) and `view.fitTexture(px)`, which halves a wanted size until the device allows it. **`earth.js`** (`cwEarth(view, opts)`) is the Earth on the shelf: from `stories/plates/continents.json` as it is, every ring of every piece triangulated once at load — projected onto the plane touching the sphere at the ring's centre (azimuthal equidistant, so Antarctica's ring round the pole and a ring across the dateline are plain polygons; the slit a ring makes running down the dateline to the pole and back is collapsed first), the outline carried outward by the same 0.26° as `globe.js`'s gap-closing stroke (`BLOAT_DEG`), ear-clipped by three's `ShapeUtils`, every edge longer than 4° split at its midpoint on the sphere so a shared edge splits the same on both sides and the piece hugs the ball (a 4° triangle sags 0.06% of the radius) — 13,909 triangles from the 797 rings' 5,058 points, built in about 30 ms on the M1 (two loads took 220 ms), the file arriving in 15–30 ms; texture coordinates are today's longitude and latitude, unwrapped within each triangle; the pieces of one plate are one mesh with the piece's birth and end as vertex attributes (`born`, `ended`: `from` and `to` are WGSL's reserved words), and each frame the mesh takes its plate's turn at the age read exactly as `plateMatrixAt` reads it (`quat`, `slerp` and the sample search copied from `globe.js`, as the quaternion rather than its matrix), so the two engines carry a city to the same place to the fourth decimal of a degree; the raster's order is kept — plates in the order of their first living piece in the file, pieces within a plate in file order — by `renderOrder`, with the land drawn after the sea with no depth test and no depth write, so overlaps paint in order and nothing fights (with a depth test and the sea a hair inside, WebGL 2 broke the land into blotches at 0.9999 of the radius and a hairline of land stood past the sea's edge at the limb at 0.9995); the far side goes by its facing; a piece not yet born or ended is discarded in the fragment shader. Under the pieces the sea is a ball of its own at the same radius in `globeSea` from `cw-style.js`. The ground two ways, both today's picture at every age (not honest, and the bench says so): the old ground, `art/maps/world.webp` multiplied by `world-vegetation.webp` as `globe.js` does, both read as display values and the product converted once (`sRGBTransferEOTF`), or NASA's Blue Marble at the tier's size (8,192 / 4,096 / 2,048, stepped down by `fitTexture`). Light two ways: one soft light from the upper left in the camera's frame (the night side at 0.38, a soft terminator) or even. The dozen cities of `stories/plates/cities.json` as HTML dots (3 px, `greyDot`) and names (14 px, the map's halo) over the stage, each carried by its own plate from the file and placed by projecting from the ball, hidden on the far side, fading over the twenty million years before its ground's birth. Ages 0 to 1,000 only. Every shader in TSL. **`experiments/earth-3d.html`** is the bench: two stages side by side at the same size on parchment, the 3D Earth on the left (`scene.js` with `gesture: 'globe'`, the camera at 4.9 radii with a 24° field so the ball fills the square as the 2D disc does), the 2D globe (`cwGlobe`, as the Time Machine mounts it, textures on) on the right, at the same age and the same longitude and latitude — turning one turns the other through `onTurn` both ways with a guard; one slider for the age, 0 to 1,000 million years, driving both; the words in a left column: *Blue Marble / old ground*, *Lit / even*, *Reset view* (the shelf's), *Keep this picture* (the still at 4,096 px with the age as its caption and the ground's credit); one line under the stage, *bench only: today's ground carried back in time*; the credit under the page (NASA Earth Observatory for Blue Marble; ETOPO, Copernicus and Merdith for the old ground); the bench-only readout in small grey type (backend, tier, frame rate, the triangles and their build time, the Blue Marble size and the device's limit). A phone runs it at the floor tier with the stages stacked; only a device whose 3D view cannot start gets the still (`art/globe/earth-3d-still.webp`, 1,600 px, made by the bench itself) and the line *This one needs a newer device.* — `?no3d=1` forces that for the bench. Bench only: `?ma=`, `?ground=blue`, `?light=lit`, `?log=1`, `cwBench(tier)` (the GPU's own cost of a frame with the age moving a million years a frame), `cwPair(px)` (the two stages as one picture with each engine's own city positions marked, for the report). **`art/globe/blue-marble-july-*.webp`**: NASA's *Blue Marble: Next Generation*, the land-only base map over a plain sea, July 2004 (a northern summer month, so the seasonal snow is least; Greenland and Antarctica stay white, which is true), from the 21,600 × 10,800 JPEG (21,125,326 bytes; the source lives in `_data/blue-marble/`, ignored, never committed) resized with Lanczos to 8,192 × 4,096 (1,936,084 bytes), 4,096 × 2,048 (555,966) and 2,048 × 1,024 (166,734), WebP quality 86. Credit *NASA Earth Observatory*, on the page and on the kept picture. **`art/globe/earth-3d-still.webp`** (94,966 bytes): the still for a device that cannot draw 3D. **Checked in the pane on the Mac** (M1 Pro): both backends draw the same picture; the GPU's own cost of a frame on WebGPU at the bench's 390 px stage 5.9 ms at full (780 × 780), 6.4 at middle, 5.3 at floor, the age moving every frame (the cost is the plates' turns and the draw calls, not the pixels); the desk-globe turn by synthetic pointers (lon falls as the surface moves east, the tilt stops at ±90, the pole stays on the vertical through the centre after a tilt, a drag at the pole still spins), pinch 4.9 → 1.5 and two fingers moving the view with the turn unchanged, a drag on the 2D disc turning the 3D; the two engines at 0, 100, 250, 540 and 1,000 million years at three views, the fifteen pairs beside the report, the carried cities agreeing to 0.000° (San Francisco apart: the 2D's `placeAt` finds no piece under it and leaves it at home, while the bench pins it to North America as `cities.json` says); the phone at 375 px running at the floor tier with Blue Marble at 2,048; the still with `?no3d=1`; the Time Machine and the Sun bench opening unchanged. **Not checked:** the iPad (the feel of the turn, the frame rate at full tier, the heat, the light, the photograph against the old ground are Michael's), any on-screen frame rate during a turn (the pane draws no frames while a script drives it). **Open, named in the report:** the sea mask (today's inland seas and shelves show as the picture's blue inside the pieces, where the 2D paints the shelf wash — step 2), the limb and the haze, the drag's gain against the 2D's, whether a bench may run on phones. **Michael's rulings the same day, after looking on the Mac** (committed and pushed): no halo on the cities' names (13 Oct stands); San Francisco the bench's way, pinned to North America, the Time Machine unchanged and the difference noted for the swap; July stays; `earth.js` is a shelf file (the spec says so); the drag turns 180° across the stage's shorter side as the 2D disc does (`scene.js`, the desk-globe turn only), to be judged on the iPad; lit or even still open; the zoom's limit fine for this bench. For step 2: Blue Marble's ocean is near-black, so the shelf each piece carries past the coast shows as a black band drifting with the continents and reads as night; the sea mask must treat the photograph's sea as the shelf wash. The page's stamp `2026-10-27 9066c9d`; the shelf imports at `?v=2026-10-27d`.

**`js/3d/`, `js/cw-style.js`, `experiments/sun-3d.html` and `experiments/shelf-3d.html`, 27 Oct 2026 — the shelf brought to the standard** (`CWVault/claude/Standard-Interactives.md`, on disk since 26 Oct; Michael's prompt of 27 Oct, his rulings of the same day: every colour from `cw-style.js`, one bench page for the shelf pieces; the report `CWVault/claude/Report-Revise-3D-Shelf-01.md`; the shelf imports at `?v=2026-10-27b`, `cw-style.js` at `?v=2026-10-27` on the two benches). **No idle turn** (§6): `scene.js`'s `turn` option defaults to 0 and the Sun passes none; the boiling still moves. **The ground** is `black` from `CW.STYLE`, the scene's default, no longer the bench's own `#140f0b`. **The Sun's colours** are one named group in `cw-style.js`, `sun` (the surface's three, the limb's tint, each zone's two stops, each zone's one name colour for the legend, the glow); the bench reads them through `cwRGB(hex)` from `scene.js`, as display values into `sRGBTransferEOTF`, never through `THREE.Color`; `glow.js` reads its colour the same way now (it went through `THREE.Color` before, which converted the sRGB hex to linear before the shader converted it again, so the glow drawn was redder than the colour named; the 25 Oct sketch's halo was the named colour). **The tapped zone is vermilion**, in the legend's bar and the word in the sentence (copper before). **The tier test** (§2, §7): the display's refresh is measured once before the first frame from empty animation frames and snapped to a common rate; the page must hold 60, or that refresh if lower; the first two seconds of drawing are timed (the first frame starts the clock), a tier dropped if the average frame runs more than 8% over the frame's time, and timed again; afterwards a second is a sagging one if ten or more frames were drawn and the clean ones ran 15% slow or nearly all were stalls, five sagging seconds running drop once more (and again after another five, to the floor); never up within a visit; sessionStorage remembers the settled tier; hidden-tab frames are not timed; a stall (one frame of 60 ms or more; three refreshes, 50 ms, is a slow frame and counts) is left out of an average; a stretch of fewer than ten frames says nothing. `cwTierTimer` is exported so `tools/check-3d-tiers.mjs` can feed it made-up frames (nineteen cases, all pass), because the browser pane runs a page's frames steadily only while it is being looked at. The GPU-cost readback that could pick a tier in one frame is not added (open). **`honest.js` rebuilt** (§5): `cwHonest(view, { notes, credit, keep })` draws each note on the picture — a short italic label beside the stretched thing, a thin drawn bracket (`span` world units wide, two ticks turned toward the words) and a leader out past the limb — on a 2D canvas over the stage, re-placed as the ball turns (anchors in the ball's frame, or the scene's) and hidden while the point's normal faces away; a note may carry `show()` for a thing true only sometimes; the words wrap onto two or three balanced lines where the margin is narrow, slant out over the limb with a halo of the ground where it is narrower than 150 px (a tablet held upright), and keep out of the page's own bands (`keep`); `draw(ctx, w, h, scale)` draws the same onto a picture of any size. The old block under the stage, its five notes and its square brackets are gone. A comment names the marks of knowing (§5) as this file's, not built: the Sun shows nothing by grade. **The Sun's notes** are two: *granules: drawn about fifty times too big* and, only while the boiling runs, *time: running a few hundred times fast*; the zones, the limb and the colours are to scale or true and say nothing. **`still.js`** (§8): `cwStill(view, { long, honest, caption, credit })` draws the notes on the picture where they sit on screen, then the caption and the small credit under it; the Sun's caption is *The Sun, cut open.* until Michael writes a better one. **`experiments/shelf-3d.html`** is the bench for every shelf piece on one page (§7). The bench-only flags `?slow=ms` and `?slowAfter=ms` slow the Sun's frames to show the drops. Checked in the pane on the Mac on WebGPU and `?gl=1`, and in the iPad Air (M4) simulator's Safari (iPadOS 26.5, WebGL 2), where the frames are real: the slowed page dropped full → middle → floor through the test, and through the sag check when slowed after nine seconds. **Open, named in the report:** the GPU-cost readback; versioning the shelf's module imports; WebGL 2's readback waiting on `requestAnimationFrame` while the page is hidden; the marks of knowing.

**`js/3d/` and `js/vendor/three-r186/`, 26 Oct 2026 — the shared 3D shelf, and the pinned three.js** (built to `CWVault/claude/Standard-Interactives.md`, Michael's prompt of 26 Oct; the standard and `Worknote-3D-Session-25Oct.md` were not on disk when this was built, so the shelf stands on the prompt and the Ideas Ledger's 26 Oct entries, and says so; committed 26 Oct on Michael's word after the ten-minute heat check passed on the iPad and the Mac; not pushed). **`js/vendor/three-r186/`** is three.js r186 (npm 0.186.1, tagged 24 Sep 2026; the release current on 26 Oct and the one the standard names), kept in the site and never loaded from a CDN: `three.webgpu.js` (2.28 MB, 447 KB gzipped), `three.core.js` (1.46 MB, 288 KB), `three.tsl.js` (37 KB, 8 KB) and the MIT `LICENSE` — only what the WebGPU renderer and TSL need; no minified build exists for the WebGPU renderer in the npm package and there is no build step here, so the files ship as the package carries them. A page reaches them through an import map (`three`, `three/webgpu`, `three/tsl`) and ES modules (`<script type="module">`); the shelf's own files import each other relatively, so a page bumps `?v=` on the shelf files it imports and the vendor folder is versioned by its name. **`js/3d/`** is the shelf, one small ES module each, every shader in TSL and no GLSL anywhere: **`scene.js`** (13.6 KB) — the WebGPU renderer with its automatic WebGL 2 fallback, the camera, the ball a page's objects hang on, the three tiers (full, middle, floor: the pixel ratio is the shelf's by tier, to 2, 1.5 and 1; everything else is the page's in its `onTier`) chosen by timing the page's own frames after a settling second and a half — slower than 48 a second on average over two seconds and it drops a tier, never climbing back in a session, the tier remembered in sessionStorage, frames while hidden and single stalls not counted — the gestures of the 26 Oct ruling (one finger turns the ball with a little inertia, pinch zooms, two fingers move the view, tap picks by raycast, *Reset view* eases home; a mouse drags, wheels and shift-drags), reduced motion (opens still; *Let it move* then *Hold still*), the phone's one frame at full tier with *This one needs a bigger screen*, and the test flags `?tier=`, `?gl=1`, `?reduce=1`; **`cutaway.js`** (3.9 KB) — a ball with a quarter out, closed by two half-discs, the page supplying the surface material and a TSL function of the face point `q` (and the side) for the cut faces, `setCut`, `rebuild` by tier, `radiusOf(hit)` for a tap; **`noise.js`** (2.5 KB) — the one noise library: `noise3` (three's MaterialX Perlin, scaled 1.4 to the sketches' simplex swing), `fbm3`, `hash3`, `cells3` (moving Worley cells in a TSL `Loop`, the granules); **`glow.js`** (2.6 KB) — the one glow, a camera-facing sprite with the sketch's three stops, additive, `transparent` false so it sits in the opaque list where `renderOrder` −1 is obeyed, depth test and write off: drawn first, so it cannot bleed onto the cut faces (the 25 Oct lesson; the transparent list is always drawn after the opaque one, whatever the order says); **`honest.js`** (2.8 KB) — *Honest about the picture* under the stage, each note read on as one sentence with its bracket in the quieter ink, Georgia and the inks from `cw-style.js`, and `lines()` for the still; **`still.js`** (4.1 KB) — the kept picture: one frame at full tier into a render target 4,096 px on the long side whatever the live tier, read back (rows flipped on the WebGL side, which reads bottom-up), the notes and credit written under it in Georgia, a PNG blob. **Left for later, on purpose:** `lens.js` — the Star lab chat will say what it needs. Checked in the pane on the Mac (M1 Pro) on both backends: the GPU's own cost of a frame on WebGPU 3.6 ms at full (1954×1044), 2.4 at middle, 1.4 at floor; on WebGL 2 the measure cannot see under a display refresh (its readback waits on `requestAnimationFrame`) and reads 16 ms at every tier, the readout 60 fps; the pane presents a WebGPU canvas slowly (2–7 fps on screen against 3.6 ms of GPU work), which is the pane's, not the shelf's, and is the first thing the iPad and Safari must answer.

**`js/glass.js` and the new `js/boards/`, 24 Oct 2026, late — the rebuild, step R4: the shell's interface, and the Wright window moved onto it** (`?v=2026-10-24h` for `glass.js` on the lab, Stained Glass Circles, the Wright window and the module bench; stamps `2026-10-24h 56b88f0`, built on R3's commit; Michael's yes to `CWVault/claude/Report-Rebuild-Glass-Geometry-R4.md`; the interface as written is `CWVault/claude/Spec-Glass-Shell.md`, to `20-SPECS/` on his read). **`js/boards/`** is new: one classic script per board on the shell's interface, each registering a factory under `CW.boards.<name>` that the shell calls once at mount with its services; the page loads it after `glass.js`. **`js/boards/wright.js`** is the first — the Wright window (built 19 Oct inside `glass.js`, gathered 24 Oct, T4): its panes and cuts off the shell's frame, the sides and the cuts offered as segments, a drag from one pulling a line across one pane on the grid, the pane around a point and its outline, the pulled line's readouts, the colour totals, its three tips; it holds none of the shell's state and asks for fourteen lent functions. **One mount word** (ruling 10): `cwGlass(host, { board, palette, open })` — `euclid` the lab, `circles` Stained Glass Circles (the measure the board's now), `wright` the Wright window, any `CW.boards` name; `level`, `app`, `measure`, `fill` and `fullscreen` are gone, an unknown name served as euclid with a console line. `euclid` and `circles` stay inside `glass.js` until R5. **One name for a pane:** its boundary points, vertices and the midpoint of every arc, rounded to a thousandth of a world unit, sorted and joined — fills, sheets and the tap share it, the engine's panes and a board's alike; derived, never stored. A fill names its pane as the engine's `vertices` and `edges` or a board's `pane` (the Wright rectangle in metres); `rect` is migrated to `pane` at replay, the demo log regenerated, its three older shapes replaying to the same model (Node). **The gesture vocabulary** (ruling 9) as code in one section, THE BOARD, after the record: the shell decides what was touched — a frame handle, a segment the board offers, a point, a pane, empty ground; two fingers the view — and calls the board's one hook, running the drag it hands back to the release; the tap on a pane is the shell's on every board (a pane already wearing the colour is left alone, the Wright rule now everyone's). The in-file boards' presses go through the old machine behind the dispatcher until R5. **Full screen a word** (ruling 2) after *Share* on every board where the browser allows it, *Full screen* then *Exit full screen* as the Time Machine's; the Wright window's first touch and its *Exit* word are gone, the page's placeholder sentence changed to say so. Visible, as named: the word on every page (the column a row taller); on the bench the left instance is Stained Glass Circles' board, since the lab at the circles level without the window profile had no page but the bench and no name under the one word. Checked by the walk against 56b88f0, the harness taught both mount vocabularies: Circles and the lab identical in every picture, record and export but for the word; the Wright window identical in every picture and export, its record `pane` for `rect`; the nine standard logs byte-identical through `tools/glass-log.js`, which builds the board from its file; the face tests; the page check; the bench running both boards with no errors. Not checked: going full screen itself (the pane refuses the API), the iPad, Safari.

**`plane.js` and `map.js`, 24 Oct 2026, afternoon — the pinch gain is 0.65** (`?v=2026-10-24-pinch` for `map.js` on the eleven pages that load it and for `plane.js` on the Drain the sea bench; stamps `2026-10-24-pinch 56b88f0`; Michael's numbers from the bench's sliders: wheel 0.10 kept, pinch 0.65, the same on every map). `CW.ZOOM_GAIN.pinch` 1.0 → 0.65 in `plane.js`, the same in `map.js`'s `ZOOM_GAIN_FALLBACK` for pages that do not load `plane.js`, and the bench's pinch slider starts there. The globe under a page's map takes no gesture of its own (22 Oct), so `map.js`'s pinch is every map's pinch; `glass.js`'s own pinch (exponent 1, the ground under the fingers) does not read the number and is unchanged, the word having been *map*. The tag sits outside the day's letter run because the rebuild's R4 session was bumping the Glass pages at the same time; those pages' `plane.js` query is not bumped (nothing in them reads the pinch gain; they take the new number on uncached loads). Checked in the pane, no console errors: the bench reads `CW.ZOOM_GAIN.pinch` 0.65 at load with the slider on it; the Time Machine, which does not load `plane.js`, fetches `map.js` at the new query with the fallback at 0.65.

**`plane.js` and `glass.js`, 24 Oct 2026, late — the rebuild, step R3: the grid given, with resolution** (`?v=2026-10-24g` for `glass.js` on the three pages and for `plane.js` on the seven pages that load it — the lab, Stained Glass Circles, the Wright window, Glass Multiplication, the module bench, Same Glass, Drain the Sea; stamps `2026-10-24g bb4b8dd`; Michael's yes to `CWVault/claude/Report-Rebuild-Glass-Geometry-R3.md`). **The metre** (ruling 8): `plane.js` declares `CW.METRE`, 200 world units, the 0-to-1 distance the lab has always had, so the nine standard logs count in metres unchanged; `plane.metre()`. **The step set directly:** `plane.setLatticeStep(step)` fixes the grid's step in metres and `latticeStep()` answers with it (the tied and frozen modes stay for any other consumer); every snap in `glass.js` asks for it — the frame's handles, the Wright cuts (a line settles on the grid, one step in from a pane's edges), lattice minting. **The grid shows from the start on every board** (the inventory's first ruling), at whole metres, in the plane's style; its tick numbers sit on the smallest 1–5–10 rung at least 40 px apart and no finer than the step, so halves and tenths do not crowd. The Wright window's numbers along the bottom and left are the plane's (its origin the frame's corner); its own went. **Finer**, one word on every board after *Glass only*, steps whole → halves → tenths and round; a change is a viewing entry `{ op: 'resolution', step }`, reproduced by a replay, skipped by Undo, not work; whole to start (the inventory leaves the child-or-story question open). The frame's and the Wright window's readouts take the `exact` rule (halves read 10.5, 105). **One unit:** a Wright step is a metre (56 world units became 200); the demo regenerated with no unit in its first entry; the 19 Oct and R2 shapes migrate at replay to the same model (checked in Node). **Kept to the lab until R5:** minting at a crossing and the pixel-floor readout, which `mapShown` alone had gated and would have reached Circles with the map. Visible, as named: the grid on every page, *Finer*, the Wright numbers the plane's; on the lab *Show map* reads *Hide map* at the start and the earned numbers wait under the map. **Not asked for, named:** the Wright window's postcard, share preview and thumbnail draw their came thinner, because the exports scale the lead's width with the world and the step grew; the screen's lead is pixels; the came's thickness in metres is the renderer step's. Checked by the walk against bb4b8dd (Finer states added): Circles and the lab differ by the grid, the Finer row and the resolution entries alone, their postcards and previews identical; a scripted tap at a crossing on Circles writes nothing; the standard logs byte-identical; the face tests; the page check. Not seen on the iPad or in Safari.

**`glass.js`, 24 Oct 2026, late — the rebuild, step R2: one frame** (`?v=2026-10-24f` on the three pages; stamps `2026-10-24f dbe2757`; `claude/Prompt-Glass-Geometry-Go-Ahead-02.md` under the rulings of `Prompt-Glass-Geometry-Go-Ahead-01.md`; Michael's yes to the report `CWVault/claude/Report-Rebuild-Glass-Geometry-R2.md`). **The frame is the shell's** (ruling 7), a section of the record: a rectangle on the plane in the board's unit (a Wright step, 56 world units, until R3), present or absent by board. In the record the board's first entry carries the opening frame and the unit (`init` with `board: 'wright'`, `unit`, `frame`); every move or resize appends a `frame` entry with the whole frame after it, so Undo steps back through them; `Lock` appends `{ op: 'lock' }`, so Undo unlocks. **Nine handles** while the frame is free and no demo plays: outside the middle of each side (as before), outside each corner (new; a corner moves two sides), at the centre (new; it moves the whole frame); whole units; the sides' limits 1 to 20; the width, height and area read out while a handle is dragged; a handle put back writes nothing. **Lock**, a word in the column under *Glass only · Undo*, present on a board with a frame while it is free; a cut locks as before (the board says what is built from the frame); a board without a frame has no row (an empty row took its margin — the walk caught it). **The home view fits the frame** with a margin of one unit, centred in the drawing box; *Reset view* returns to it. The Wright block keeps its panes and cuts and reads the shell's frame (`frameU`, `frameUnit`, `onFrame`, `builtFromFrame`); its sides are edges a line is pulled from as a cut is, nothing more. **Migration:** a record in the old shape (`init.wright`, `resize`) is rewritten in place at every replay, so the demo and any saved design open as before and are saved in the new shape; `models/logs/geo_wright.json` regenerated in the new shape by `tools/glass-wright-constructions.js` (its old file replays through the migration to the same 11 panes, 10 cuts and 5 fills, checked in Node). `tools/glass-log.js`: a resize writes the `frame` entry, `g.lock()` added. Visible changes, as named: on the Wright window the frame can be moved, the corner handles, the Lock word, the fit (zoom 0.93 for 0.72 at 1280 wide); nothing on Stained Glass Circles or the lab. Checked by the walk against dbe2757: Circles and the lab identical in every state; on Wright the share preview and the seeded postcard identical, the screen differing by the fit and the handles, the record by its first entry's shape; the nine standard logs byte-identical; the face tests; the page check. Not seen on the iPad or in Safari. Open, in the report: how the frame moves (a ninth handle, since ruling 9 has no slot for a drag inside a pane), where Lock sits, whether a moved or locked frame is work, the limits and the margin, the Wright tip words.

**`glass.js`, 24 Oct 2026, night — step R1: the straightedge board retired** (`?v=2026-10-24e` on the three pages that load it now — the lab, Stained Glass Circles, the Wright window; stamps `2026-10-24e e71159d`; Michael's ruling 1 of 24 Oct on the audit). Level `lines` is gone: the `linesBoard` block that T4 had gathered (its frame as geometry, the free point, the side drag, glass by hand and the sheets' drag, the faint construction outside the frame, its measure, its two tips), the `BOARD` flag, the `lines` entry in `LEVELS`, every call into the block, `strokeFrame`, and the formatter's `'exact'` rule (the frame of the rebuild, which snaps to the grid, will want it back). **Every `FRAMED` path is read as the Wright window's** (`WRIGHT`; the flag's comment names the rules the frame brings, which ruling 7 makes the shell's on every board). What stays that came in with the lines board: a fill with several panes (a sheet), because every reader of a fill goes through it and a saved record may hold one; and the replay of a board's entries by their shape. A record of the retired board (its init carried a frame) opens on an empty board now, where before R1 it opened as the board; without the guard it would have broken the lab, since the init carries no seeds. 6,302 lines to 5,923. With it: `experiments/geo-2-glass-lines.html`, `models/logs/geo_halves.json` and `tools/glass-lines-constructions.js` moved whole, in their folder layout, to `_CW/outdated-files/glass-lines-retired-2026-10-24/`; the Halves entry out of `models/constructions.json`; the harness's `board` option and `free()` out of `tools/glass-log.js`; the page's row out of the Experiments index; `_redirects` sends its old address to the Wright window; the two ideas kept as notes under Stained Glass in `CWVault/claude/Inventory-Glass-Stories.md`. **The two-instance bench is kept** (ruling 12): `glass-module-bench.html` restored to `experiments/` and its row to the index; the 16 Oct clear-out's copy in `outdated-files/experiments-retired-2026-10-16/` is that session's and was left. Checked as before: every visible hash identical on the three live pages; the standard logs and Wright byte-identical; the page check clean. Not seen on the iPad.

**`glass.js`, 24 Oct 2026, evening — the tidying, step T5: one readout, one formatter** (`?v=2026-10-24d` on the four pages; stamps `2026-10-24d ac3efdf`). The three formatters (the circle's, the lines board's frame's, the Wright window's) are one, `readoutText(word, v, rule)`, taking the board's rule for whole numbers and ≈: `'whole'` (the Wright window, whole steps always), `'approx'` (the circle's radius and area: whole where whole, else ≈ to two places), `'exact'` (the lines board's frame: exact to tenths or hundredths where it is, else ≈). The three drawings go through one label, `readout(c, text, x, y, align, baseline)` — 11px Georgia in Payne's grey at 0.85 — and one measuring line, `readoutLine` (the radius, the frame's diagonal); the Wright window's numbers along the bottom and the left take the same label. Checked with four states added to the walk, since every readout vanishes on release and none had been hashed: the circle held mid-drag with its measure, the Wright line held mid-pull with its length and the two panes it is making, the Wright handle held out with the frame's width, height and area, the lines board's side held mid-drag with its four numbers. Every visible hash identical on the four pages; the logs byte-identical; the page check clean.

**`glass.js`, 24 Oct 2026, later still — the tidying, step T4: the boards gathered** (`?v=2026-10-24c` on the four pages; stamps `2026-10-24c ff57ca1`). Every `BOARD` and `WRIGHT` branch — the frame as geometry and the Wright model that sat inside the record's section, the two boards' drawing inside the screen's, their gestures inside the press, the move and the release, their tips and fade rules inside the tip window's — is now in one of two blocks, `linesBoard` and `wrightBoard`, each a closure returning what the shell calls: `freshLog`, `reset`, `replay(op)`, the drawing (`draw`, `drawPaint`, `drawConstruction`, `drawMeasure`), the gestures (`down`, `move`, `up`, the tap, the empty tap), the tips with a `fades` rule each, and for Wright `leadLines`, `rectPolygon`, `visibleOps`, `mount`, `updateTotals`, `state` (the harness reads the model through it). The shell calls them where the branches were, behind the same flags, so nothing moved for a child: still flags, still one file. Two things stayed in the shell on purpose: **the shared frame** (`frame`, `inFrame`, `frameScreenRect`, `strokeFrame`, and every `FRAMED` branch — the crop of the thumbnail, preview and postcard, Save's level tag, Open's listing, the home view, two-finger and wheel panning, the demo list, the resize observer's re-homing), because under ruling 7 the frame becomes the shell's on every board and these are its rules, not a board's; and **the replay of a board's entries by their shape rather than by the flag**, because a record dropped from one board onto another has always replayed its entries and that bug is for the bug pass, not the tidying. **What the two blocks reach into** is written at the head of each (the record, the geometry, the shared frame and the plane, fills and the face walk, the gesture state, the demo, the palette, the drawing primitives, sound, the numbers, the window tap, the host): the first draft of the shell's interface for R4. The blocks sit between the record's section and the notes', inside the span `tools/glass-log.js` cuts, and the harness reads the Wright model through `wrightBoard.state()`; the logs come out byte-identical. Checked as before, the lines board now walked too (a free point, a side dragged out, Halves, a sheet dragged across the top quarters, Glass only): every visible hash identical on the four pages.

**`glass.js`, 24 Oct 2026, later — the tidying, step T3: one scene renderer** (`?v=2026-10-24b` on the four pages; stamps `2026-10-24b b1d2c8a`). The screen, the thumbnail, the share preview and the postcard each drew the glass and its came their own way; now one function, `drawScene(c, map, s, o)`, draws it for all four, over three primitives: `paintLead` (one pass of came: the fills' outlines or a sheet's outside, the lead lines, the frame), `strokeLeadLines` (a segment or an arc, snapped or not, one path or one at a time) and `drawConstruction` (the lines and circles, extended to the view's edge or spanning their points). The four callers' habits are its options, kept so nothing visible changed, and named in its comment for the renderer step of the rebuild to settle: fills largest-first or in the record's order (the thumbnail's), came after each fill (the screen) or after all the glass in passes (the exports; the postcard's shadow and highlight passes before its main one), the thumbnail without came, the screen's segment ends snapped to half-pixels, the Wright window's cuts stroked as one path (at a T the antialiasing differs from one at a time — found by the check, kept), the thumbnail's circles drawn before its lines (at its alpha the order shows where they cross). **The postcard's texture is one object, `POSTCARD_TEXTURE`** — the radial gradient and noise on each pane as it is laid, the warm light over all before the came — hooked into the scene as `glassTexture` and `beforeLead`, so that ruling 5 (what she shares is the framed window, plain) is one deletion when the rebuild reaches it; kept for now. `drawEmphasisPath` and the screen's own emphasized-segment loops went into the same pass; `fillPath` returns the mapped polygon. Checked as T1 was: every visible hash identical on the three pages, the postcard with its noise seeded included; the standard logs byte-identical; the page check clean. Not seen on the iPad.

**`glass.js`, 24 Oct 2026 — the tidying, step T1 of the audit's order: the dead code out** (`?v=2026-10-24` on the four pages that load it — the lab, Stained Glass Circles, the Wright window, the lines board; stamps `2026-10-24 f08417b`; Michael's rulings and go-ahead of 24 Oct on `CWVault/claude/Audit-Glass-Geometry-Oct23.md`). Gone, none of it reachable by a child: the drawing-guide tool (its catalogue of five SVG models and their inline copies, its column stack and the drag that pinned a stacked tool to the workspace, its picker mode, its layer, image and panel in the markup, its styles), `exportImage` and `toggleLines` and with them the `showLines` switch nothing flipped, the ghost layer, the "may I use sound?" markup and styles that had no script, and the palette file's craft row, which was loaded into a variable nothing read (the craft row on screen is built from two chips of its own). 6,562 lines to 6,203. **Sound is a setting, not a question** (ruling 6): `playSound` and `unlockAudio` read `localStorage` key `cw-sound` and stay silent when it says `off`; on otherwise; nothing writes it yet — the lab's intro page and the stories will. Checked: the three live pages walked through the same states on the committed tree and on this one — the opening, a circle from 0 through 1 (on Wright a line pulled off the top side), a demo or standard construction played to its end, a pane tapped, Show map, Glass only, the share preview and the postcard with its noise seeded — and hashed at each: the canvas bitmap, the visible markup, the column's words and their presence, the view, the record and the postcard are identical in every state; the full markup differs only by the hidden elements now gone. The walk is a harness page in the session's scratchpad that mounts the module from a served tree with the frame loop on timers (the app's browser pane stops drawing frames when hidden, and a canvas hash read there was a stale frame; headless Chrome ran the same walk until Chrome left the machine mid-session). The nine standard logs, Halves and Wright come out byte-identical from `tools/glass-log.js`; the face tests pass; `tools/check-deploys.sh` clean. Not seen on the iPad.

**`active/time-machine.html`, 22 Oct 2026, later — full screen is a word in the column, not the default** (stamp `2026-10-22d bfab86b`; Michael: put Full screen / Exit full screen as a command in the left column just above Cities, and do not default to it). Next brings the bench up and no more; the word that had stood fixed at the top right is a column word under Map, above Cities (`#wFull`, an `htw-action-word` in its own row), reading *Full screen*, then *Exit full screen* while the page is full screen, by the word, Escape or the system's own way out, as before; absent where the browser has no full screen. The narrow layout's 130 px of right padding for the fixed word is gone. Checked in the pane on the Mac: after Next the column reads Timeline, Map, Full screen, Cities, Graphs…; nothing is full screen; no errors. Checked in the iPad simulator (iPad Air 11-inch (M4), iPadOS 26.5, Safari, portrait): Next brings the bench up with Safari's chrome still there; the word takes the page full screen and reads *Exit full screen* in its place above Cities.

**`globe.js`, `map.js` and the Time Machine, 22 Oct 2026, evening — the pinch over the deep map, and the zoom to a deep event's place** (`?v=2026-10-22c` for both scripts on the Time Machine and the Drain the sea bench; stamps `2026-10-22c 8fa63d4`; the page's part and the bumps landed in 81dadf2, the full-screen commit, two sessions sharing one checkout; Michael on the iPad, 22 Oct: at Bangiomorpha the map zooms in on a pixelated image, draggable, but a two-finger zoom drags the whole window). **The pinch.** The flat deep map's canvas took the pointer (`touch-action: none`, pointer capture) and handed a one-finger drag back to the page as a pan (`onDrag`, 19 Oct); a second finger was nobody's — the canvas tracked one pointer, the map's stage never saw the press because the deep host stopped `pointerdown` and `wheel` from reaching it (since the join of Stage 4, for the disc's sake), and Safari scrolled the page. Now a page's view takes no pointer at all (`gestures: false`; `onDrag` is gone): the canvas is a painting under the stage, and the stage's own drag, pinch and wheel move the view it paints, as on the ground; the deep host stops events only when they come from the disc, which keeps its drag-to-turn. **The zoom.** The 2,000-km box an event's place is fitted to on the ground (`PLACE_BOX`, 11° by 6.5°) is 25 px per degree on an 800-px stage; the flat deep map's skin is painted at half the page's resolution from a 1,024-wide texture, about 2.8 texels to the degree, so each texel was a 9-px square — the pixels Michael saw. Past the seam the page now widens the box so the map is no deeper than `DEEP_PPD`, 6 px per degree, about the depth at which one texel is one skin pixel (2.84 × 2 ≈ 5.7); the box is widened, not the map's fit capped, so the names and the "stays" test still read the box that shows. At 25, 12.5 and 6 px per degree the pieces are stairs, stairs, and pieces with soft edges; her own pinch can go deeper, and then the texels show, as they must until the skin is sharper (an idea in the ledger). **A third thing, found on the way:** a tap on a deep event zoomed to today's coordinates of its place, not the carried ones. The bar sets the year and the map follows on the next frame, so the place was asked for before the map had gone deep, or at the age it still showed; and on the first deep year of a visit the plates had not arrived, and `placeAt` answered today's place as if carried — Bangiomorpha's zoom landed on open sea at 73° N. The page brings the map to the year first (`flushMap`); `placeAt` answers null until the plates are here (`ready()`, `onReady`), the map's `deepPlace` passes the null on and `deepReady(fn)` calls back, and the page's `placeDeep` waits and zooms then, if she still has the event; the placer skips a mark it cannot carry yet. Checked in the pane on the Mac at 1024 × 768: a fresh load, Next, Bangiomorpha tapped — the map at the carried place (about 165° E on the equator in this guess), 5 px per degree, the pieces readable, *Somerset Island* on the lit mark; a simulated two-finger spread over the deep canvas takes the map from 2.3 to 6.8 px per degree and the wheel on from there; a one-finger drag pans it once, not twice; the page never scrolls; on the disc a drag still turns the globe and leaves the map's view where it was; no errors. Checked in the iPad simulator (iPad Air 11-inch (M4), iPadOS 26.5, Safari, portrait, full screen after Next): Bangiomorpha tapped on the Earth line zooms to the carried place at the capped depth; a two-finger spread over the deep map zooms it about four times about the fingers, and the page stays where it was. The iPadOS 17.5 and 18.2 simulators take no touches from the panel.

**`active/time-machine.html`, 22 Oct 2026, later still — full screen on Next** (stamps `2026-10-22c 8fa63d4`; Michael on the iPad: can we go full screen when the user taps Next, with an exit full screen word, maybe top right — two modes, full screen and exit full screen). Next asks the browser for full screen on the tap itself (a browser grants it only inside her gesture) and shows the bench at once, or when the files arrive if she tapped before they had. **The page is the full-screen element, not the bench** (`document.documentElement`): the info panels and the More window build themselves on the body, and only the full-screen element and what is inside it shows. **One word at the top right of the bench** (`#wFull`, fixed, so it is there wherever she has scrolled) says what tapping it will do — *Exit full screen* while the page is full screen, *Full screen* once she has left it by the word, by Escape or by Safari's own way out (the page listens for `fullscreenchange` and its webkit twin); where the browser has no full screen (Safari on the iPhone, a page saved to the home screen, an embedding that forbids it) the word is absent and Next only brings the bench up, and a refusal is said in the console and that is all. The way the lines board goes (`js/glass.js`, 18 Oct), with the page's own word in place of its *Exit*. Nothing else changed: the bar, the map and the globe follow the size change through their own resize observers; on a phone-width screen the column keeps 130 px clear at its right for the word. Checked in the pane on the Mac, which refuses full screen ("Permissions check failed", as it did for the lines board): the bench comes up, the word reads *Full screen*, the refusal is logged, the bar and the map follow a resize to 1180 × 820, the narrow layout keeps the column's words clear of the word; no errors. Checked in the iPad simulator (iPad Air 11-inch, iPadOS 26.5, Safari, portrait): Next takes the page full screen — Safari's chrome gone, its own X at the top left and its "swipe down to exit" notice for a moment — with the bench filling the screen and *Exit full screen* at the top right; that word brings Safari's chrome back and reads *Full screen*; that word takes it full screen again; the Timeline panel opens over the full-screen page. Not checked: landscape on the iPad (the simulator could not be turned), the swipe-down exit (the word follows the change event, as Escape does on the Mac). The iPadOS 17.5 simulator took no touches from the panel, so the check is on 26.5 alone.

**`globe.js`, 22 Oct 2026, later — the earliest continents lose their outline** (`?v=2026-10-22b` on the Time Machine and the Drain the sea bench; stamps `2026-10-22b 35f1e03`; Michael on the iPad: "a black outline, which we don't need", and the plainer the pieces the better they say that their presence is guessed and their place is not; "they look much better than they did"). The hairline in the crust's tone that phase 2 stroked under the skin's edge to hide the raster's stair-steps (`crustEdge`) is gone, call and function; the pieces' edges are the skin's own, at its half resolution, the shelf rim beneath. Checked on the Mac at 2,600 and 1,500 Ma: no outline, the halos and the lighter hearts as before; no errors.
**`globe.js`, 22 Oct 2026 — the land vanished inside an ice window on the iPad** (`?v=2026-10-22` on the Time Machine and the Drain the sea bench; stamps `2026-10-22 d5be138`; Michael: at about 430 Ma the map showed white bars top and bottom and no continents, though they stood before and after). The ice of deep time (`paintIce`) shared the skin's offscreen canvas: the land was painted there and drawn to the page, then the ice overwrote the same canvas and was drawn over it in the same frame. Safari defers a canvas-to-canvas draw, so on the iPad the ice stood where the land had been; Chrome on the Mac copied at once and showed both. The ice has a canvas of its own now (`iceTarget`, `iceCanvas`). Checked by running on the Mac, where it had never failed: 445, 350, 680 (the snowball, white all over) and 2,300 Ma on the flat map and 445 on the disc draw land and ice as before; the iPad is the judge.
**`globe.js` and `map.js`, 22 Oct 2026, small hours — the earliest continents, phase 3 of three: the motion** (`?v=2026-10-21g` for `globe.js` and `2026-10-21e` for `map.js` on the Time Machine and the Drain the sea bench; stamps `2026-10-21g a837fc2`). The steady drift from a seed (`guessFor`, `DRIFT_DEG_PER_MA` as a rate) is gone; past the model's reach the pieces move by **a stepped motion model run from the seed** (`runSim`), so that *another guess* and a replay give the same world every time. A body is a plate with its living pieces (the cratons, 46 plates with a piece older than the reach, run from 1,000 to the oldest rock) or an invented blob (run from 4,400 forward to the oldest rock); its shape for touching is a few discs along each piece's long axis (`discsOf`: the vertices in the tangent plane, the axis by the spread, as many discs as the length holds widths, each a little over half the width; the area is the mass). Each body carries a turning velocity — a vector through the Earth's centre — that wanders from the seed (an Ornstein–Uhlenbeck walk: toward rest over 160 million years, a seeded nudge each step, a big cluster nudged less, capped at a plate's few centimetres a year, `OMEGA_MAX`); **at the reach a craton's velocity is the model's own**, from its last two samples (`modelVelocity`), and its position the model's last, so nothing jumps there. **The pieces never pass through each other:** at every step (two million years, `SIM_DT`) any two discs of different clusters that overlap push their bodies apart along the great circle between them, by their masses, and the bodies **stick** — one cluster, one velocity by their masses — for a seeded life of 150 to 600 million years, after which the cluster **breaks** along a random rift line through its centre, the halves kicked apart (`SIM_KICK`) and kept from sticking again for 60 million years (`SIM_COOL`). The positions of every body at every step are cached per seed as quaternions and slerped between steps (`simQuat`), so scrubbing is a lookup; the cratons' run costs about 75 ms once per seed on the Mac (`simMs()`), the blobs' less. **The blobs are made once per seed** (`blobSet`), at the size the curve gives at the oldest rock, placed clear of each other and within about 55° of the equator (a blob on a pole was a bar across the flat map), shrunk at each age to the curve's amount (`makeBlobs`), and moved by the same model (`blobMatrix`); the reshuffle every twenty million years (open since 13 Oct) is gone with it, and the grain rides with each blob. `map.js`: the second deep view now takes the first's seed whichever was made first (the flat map, made first, never handed its seed to the disc, so the two views drew different worlds). Checked by running, the pane hidden, from thumbnails and probes: at 1,500, 1,800 and 2,600 Ma the cratons gather in clusters and part, the disc at 3,000; the flat map and the disc place the same point at the same place at 2,000, 3,500 and 4,200 (one seed); *another guess* moves it and setting the old seed back gives the same world; play from 1,000 to 4,000 in steps of four million years, 751 frames, the skin 6 ms a frame on average and 23 at worst; the Drain the sea bench loads; no errors. **Open:** a blob or a cluster that wanders over a pole stretches across the flat map's top or bottom, as Antarctica does; the amount of contact (how often they stick, how long they hold) is five numbers at the head of the model, Michael's to judge on the iPad.
**`globe.js` and `cw-style.js`, 21 Oct 2026, night, later — the earliest continents, phase 2 of three: the outlines** (`?v=2026-10-21f` for both on the Time Machine and the Drain the sea bench; stamps `2026-10-21f 1040f05`). **The cratons are softened** when drawn as guesses: `soften(ring, t, passes)` cuts every corner to its quarter points (Chaikin), two passes, the points put back on the sphere; `pieceRings(p, age, how)` gives a piece's rings as drawn — today's outline at the model's ages, the softened one (cached, `p.soft`) at the guessed ages, and in between, over the FADE before the reach, the cut made by `t` from 0 to 1, so no shape jumps at 1,000. **The blobs** are made from ninety-six points and three gentle harmonics (0.2, 0.1 and 0.045 of the radius) where twenty-eight points and two strong ones made corners. **The islands and the drowned parts are paths now, not raster:** `drownedBand` fills each piece's outline and its island together, even-odd, with the shelf wash at `drownedWash` 0.3 over the skin (the band under shallow water) and lifts the island a touch lighter with `islandLift` at `islandLiftAlpha` 0.16; the raster's island flag and the per-pixel drowned wash of phase 1 are gone (`drownedAlpha`, `oldLand`, `oldLandGrey` with them), because the raster's stair-steps showed along every island's edge at the flat map's zoom. The raster's gap-closing stroke carries a piece's skin about a quarter of a degree past its outline (`BLOAT_DEG`): the edge hairline under the skin is now that wide plus a hairline, in the rock's mean tone blending to the old crust, so its smooth outer edge is the land's edge; and the dissolve cover's stroke reaches past it, which ends the ghost outlines of pieces being born. Checked by running, the pane hidden, from thumbnails: at 1,500 Ma rounded pieces with soft edges, lighter hearts and halos; at 2,600 dark rounded pieces, no ghosts; at 4,200 rounder blobs; 996 Ma half-softened; the disc at 2,600; the skin pass 18–28 ms on a first frame, 7–16 after; no errors. **Still to come:** phase 3, the motion.
**`globe.js` and `cw-style.js`, 21 Oct 2026, night — the earliest continents, phase 1 of three: the look** (`?v=2026-10-21e` for both on the Time Machine and the Drain the sea bench; stamps `2026-10-21e feb01db`; the brief `CWVault/claude/Prompt-Build-Earliest-Continents.md`, from the audit's §8, Michael's "Coming later" of 19 Oct and his ruling 4 of that day). The pale fills of the guessed and invented ages, with their dashed and dotted edges, are gone: **the guessed and invented pieces take the skin** like the model's ages. The id raster is built by body (`eachBody`, `bodyMatrixAt`: a plate at the model's or the guessed position, or an invented blob), and at the old ages each piece's island — the part above the sea, the crust-and-land curve's share — is flagged in the raster's blue byte. The skin then follows the age, not the grade (ruling 4): bare rock as before, **blending to the dark crust from 2,300 back to 2,500 million years** (`OXYGEN`, `DARK_BY`): near-black to dark grey by the grain (`oldCrust`, `oldCrustGrey` in `cw-style.js`), the island a touch lighter (`oldLand`, `oldLandGrey`), no rust. **The drowned part** of an old piece is the crust under shallow water: the shelf wash mixed into it (`drownedWash` 0.26) and the pixel a little see-through (`drownedAlpha` 0.92), so the texture shows through; today's inland seas fade out of the old pieces. **The shelf** round each piece (`shelfRim`): the land's outline enlarged by `SHELF_DEG` 2.2° — a wide round stroke of the union in the shelf wash at `shelfRimAlpha` 0.38, under the crust, whose inner half the crust covers (`pixelPath`: the unit path through a `DOMMatrix` into screen pixels, so the stroke is one width in every direction on the flat map too) — and a hairline in the drowned tone under the skin's edge (`crustEdge`) that cleans the raster's stair-steps at the coast. **The reach:** the old look — islands, wash, shelves — comes in over the FADE million years before 1,000 (`tg`), and the guessed positions begin where the model's end, so nothing switches at the reach but the knowing; the crossfade of the skin into the pale fill (13 Oct) is gone. A piece dissolving in at its birth is covered with the sea's own gradient now, not a flat mid-sea (no ghost), the cover four pixels wide to reach past the raster's edge. The grade sentences say "the lighter part of each is about how much stood above the sea; the rest lies under shallow water". Without the textures the flat fills stand in, as before. Checked by running, the pane hidden, from thumbnails the page posted to a local receiver: at 1,500 Ma bare rock with rusty patches, bluish drowned parts and shelf halos, flat and on the disc; at 2,600 dark pieces with lighter hearts; at 4,200 the blobs dark, with hearts and halos; 996 and 1,004 Ma the same places, the shelves faint at 996; the skin pass 7–16 ms on the flat map, 13 on the disc; no errors. **Still to come:** phase 2, the outlines rounded (the blobs' wobble, the cratons softened); phase 3, the motion — the pieces colliding, sticking and breaking apart, from the seed, cached per step. The blobs still reshuffle every twenty million years until phase 3.
**`map.js` and the Time Machine, 21 Oct 2026, evening — two things Michael saw on the iPad after step 10** (`?v=2026-10-21d` for `map.js` on the Time Machine and the Drain the sea bench; stamps `2026-10-21d 9cc0619`). Since the mark layer moved above the deep views (step 10), two things of the ground's had shown through the drifting world: **today's coast and shelf lines**, which the map's `drawLines` drew on every draw — now skipped while a deep view is up (the globe engine draws today's coast itself for the last five million years); and **the places of the deepest line's events**, some seventy grey dots on the Animals line, each carried on its plate, which read as moving noise over the snowball and the southern ice — the drifting world now shows the tapped event's place alone, lit, and the cities when they are on, as it did before step 10, while the ground map keeps all its places. And since the two views now show different marks, the page places them afresh whenever the drifting world comes or goes (the map's `onChange`), where before the list stood until the next tap. Checked by running: at 680 Ma on the Animals line no coast path and no dot; a tapped event's place alone; crossing to 20,000 years brings the ground map's lines and all its places back, and crossing out takes them away again; no errors.
**`deep-time.js` and the Time Machine, 21 Oct 2026, later — step 14 of the audit's order, the hand-over retired** (`?v=2026-10-21c` for `deep-time.js` on the Time Machine and the Drain the sea bench; stamps `2026-10-21b 0a2b3dd`; Michael's "go on to step 14"). The page no longer draws After the ice itself: Main and Detail (lane C of 9 Oct, on the September `timeline.js`), their Focus window, the copper handle, the "years after the ice" readouts, the arrival of the hand-over (`handoff`, `onHandoff`) and the page's own merge of the after-the-ice records, its label packing, its More and its curves on Detail are gone, and `timeline.js` is no longer loaded here (the five story pages keep it). The deep module draws After the ice like every other line, with the bracket — the store's after-the-ice records already carried `ma` and `line`, so they were drawn the moment the hand-over stopped — and carries what Detail did: **a soft stretch** under a mark whose date is a decade, a century or a millennium (`precision`; the tail stays the older kind of uncertainty), **the ladder's ticks** on the deepest open line (a step from the 1–5–10 ladder, forty-eight pixels apart at least, unlabelled as Detail's were), **a curve's `say` may be a function** (People's "about 5 million people" and Sea level's "the sea about 56 m lower than today" are the page's words, the function owning them), and **`opts.filter` / `setFilter`** for her line's *What I've seen*, which now thins the after-the-ice records on the line and the map to the ones she has opened (`addSeen` on a record shown, as before). People and Sea level are offered always, like the deep plots, and a tap opens the chain down to After the ice and draws the curve under it; the deep plots open the Earth line as before. The after-the-ice records' places join the map once the deepest line is The last ice age or deeper (above that they would crowd the Holocene's one pixel). Lines count ago only, as the ruling of 9 Oct (amended that night) has it — the readout is "After the ice 12 thousand years ago (12 ka) to today" — and the "years after the ice" count went with the page's line. Checked by running, the pane hidden: the chain to After the ice opens seven lines with seven brackets; the deepest shows 24 labelled of 44 marks, 24 stretches, 12 ladder ticks; a mark's tap shows Göbekli Tepe's words with More, puts it on her line and brings *What I've seen*, which thins the line to it; People and Sea level draw under After the ice with their own words; play walks the left marker with the map following; the Drain the sea bench loads; no errors. The page's header comment matches.
**`deep-time.js`, 21 Oct 2026 — the tool layer, the public scale and the bracket, steps 12 and 13 of the audit's order** (`?v=2026-10-21` on the Time Machine and the Drain the sea bench; stamps `2026-10-21 777b05d`; Michael's "go on to the tools"; his bracket ruling of 19 Oct, *Timeline graphics* 5, and the snapshot rule of that evening). **The tool layer:** `bar.addTool({ draw(t) })` is called on every draw with `t = { svg, layer, el, lines, deepest, handed, scale(depth), year, setYear, fmt, fmtShort, fmtLong, fullWords, detent, drag(ev, { start, move, end }), holdToExpand, fitText, small }`, and `bar.scale(depth)` gives any line's `{ xL, xR, from, to, x(ma), m(px), y, stripY, top, h, node, open, segs }`; one drag plumbing serves every tool (`beginDrag`, the svg's pointer events). **The bracket**, the first tool, drawn through that door: on every line two copper markers at the ends of a stretch (`brk[i] = { a, b }`) joined by a bar, the dates outside the markers in copper (inside near the line's ends), the span on the bar in a gap, above the bar when the markers come close; the marker she last touched is the current year, solid, the other hollow, a tap making it the year; the markers never cross, the other giving way. Tapping the bar opens the stretch beneath as a new line — a snapshot, `env[i]`, kept until she taps again (dragging a marker moves the map and the span, not the line beneath); a second tap while that line is the deepest closes it; a stretch with nothing in it (no event, no period, no point of the curve) opens nothing. Dragging the bar slides the bracket with its span. A tap on a period snaps the line's bracket to it and opens it beneath, the left marker the year at its start; a tap on an event brings the line's nearer marker to it; a press on the line below the band does the same and drags. `bar.bracket()`, `bar.setCurrent('a' | 'b')`, `bar.openBelow()`; `setYear` from outside (a mark on the map) brings the deepest line's nearer marker. The envelope of 10 Oct and the knob of 12 Oct are gone; the copper tick of the current year stays on every other line; every line now keeps the knob's room above its names. **The page:** play on the deep lines makes the bracket's left marker walk to its right one (`setCurrent('a')`, then the owner's year from a to b) and stops on arrival; the Timeline panel's words and the front page's say the bracket plainly (Claude's words, placeholders for Michael's). The page's own After the ice line keeps its Focus window until the hand-over is retired (step 14). Checked by running, the pane hidden: the Earth line opens with its bracket at both ends and today the current year; a period tap snaps and opens a snapshot; a 120 px drag of a marker moves the year and the span (580 million years) and not the line beneath; the bar's tap opens the stretch (a free span); the hollow marker's tap makes it the year; play walks the left marker (720 to 527 Ma in four seconds at speed 9) and stops; the Drain the sea bench loads with the bracket on its lines; no errors.
**`map.js`, `globe.js` and the Time Machine, 20 Oct 2026, evening — step 10 of the audit's order, one placer** (`?v=2026-10-20d` on the Time Machine and the Drain the sea bench; stamps `2026-10-20d 7c8921d`). The cities, the tapped place and the event places were drawn twice in two styles: the map's SVG placer on the ground map, the globe engine's own canvas text on the deep views (and the event places not at all past the seam). Now the map's one placer draws them over every view: the deep layer is inserted under the map's SVG rather than over it, the moving map's SVG lets a press through to the stage or the deep view beneath while each mark catches its own (`pointer-events`), and `P(lon, lat)` over a deep view first carries the place to where its ground was at the age (`placeAt`) and, on the disc, asks the globe for the pixel (`project`, null on the far side, which `drawMark` and the dots' list skip). The globe redraws the marks as it turns (`onTurn`), the map redraws them as the age changes past the seam, and a mark may carry `alpha` (a city fades over the twenty million years before its ground exists, as the engine had it). Gone: the engine's `drawCities`, `drawMarker`, `setCities`, `setMarker` and its own cities file; the map's `deepCities` and `deepMark`; the page's calls to them. The page's deep events show on a deep view at the event's own place (the crater before its evidence) carried on its plate, the tapped one lit, as the engine's marker did. Checked by running, the pane hidden: at 150 Ma on the flat deep map the nine cities whose ground exists are placed and the Animals line's places drawn (115 dots); on the disc the five on the near side show, offset into the disc, and a direct probe of `project` under a 40° turn keeps every y and shifts x as a turn should (the labels move to another side of their dot as crowding changes, which is the placer's job); no errors. Not done, and no longer needed: the engine's own label halo and size for cities (the map's `cw-city` style serves). **The shared-drawing pass (steps 8 to 11) is complete** with this: the globe shows the map's sea and ice this side of the seam (8), the flat deep map shares the map's projection whole (9), one placer (10), and the climate wash, graticule and frame are gone (11, done in steps 3 and 7). Still different between map and globe: the sea's own colour (the globe's gradient against the ETOPO blues) and the new shore's line on the globe.
**`globe.js` and `map.js`, 20 Oct 2026, later still — step 9 of the audit's order, one projection** (`?v=2026-10-20c` on the Time Machine and the Drain the sea bench; stamps `2026-10-20c a9106b4`). The flat deep map now shares the ground map's projection whole: its view is a centre, pixels per degree and the map's blend `k` from plate carrée toward Mercator (the map's `yw` and its 85° cap, copied as `fwY`), handed over with the view on every draw, so a ground map zoomed in and the flat deep map over it are one frame at any zoom; the flat view's own zoom factors (`fz.k`, `fz.ky`) are gone, and the per-pixel inverse does one inverse per row of the skin canvas rather than one per pixel. Checked by running, the pane hidden: the map fitted to Britain at 10 Ma (blend 1, 17 px per degree) puts land under London and Paris and sea under the North Sea and the Atlantic at the ground map's own pixels for those places; no errors.
**`globe.js` and `map.js`, 20 Oct 2026, later — step 8 of the audit's order, the globe this side of the seam shows what the map shows** (`?v=2026-10-20b` on the Time Machine and the Drain the sea bench; stamps `2026-10-20b 00ac1b5`; Michael's "push and go on"). The audit's plainest contradiction: at 20,000 years the map showed the ice sheets and the sea 116 m down while the globe beside it showed today's world. Now the map hands the globe, on every `setTime` this side of the seam and when the globe is made, the sea level and the ice (`deepGlobe.setGround({ sea, ice: { outlines, pairs } })`, the pairs the map's own `icePairs`, so the fade beyond 26,000 years is the same on both), and once the ocean floor's depth at the globe's texture size (`setFloor`: level 1's eight floor tiles drawn into a 1024 × 512 canvas, the depth's byte, decoded as the map decodes it). At the ground grade the globe's skin then paints a shelf the lowered sea has bared as land by its height above the new shore, with the map's own shore ramp (`shoreLand`), and the ICE-6G sheets at their strength from a mask of each outline filled once in texture space (`iceMask`), read between texels like the picture, never below the sea (the floor's depth against the sea's). The grade sentence for the ground says so. Checked by running, the pane hidden: at 20,000 years with the globe turned to Canada the sheets show (6,370 near-white pixels of 154,449 sampled) and the shelf's shore colour rises; the globe's default view over Africa shows no sheet, which is geography, not a fault. Not yet on the globe: the new shore's line, and the sea's own colour (the globe's gradient against the ETOPO blues), for the pass that follows.
**`globe.js` and `cw-style.js`, 20 Oct 2026 — step 7 of the audit's order: the ice of deep time, the land's look by age, the grid off** (`?v=2026-10-20` on the Time Machine and the Drain the sea bench; stamps `2026-10-20 6867f20`; Michael's "go on" after the seam looked right on the iPad; his rulings 3, 4 and 6 of 19 Oct). **The ice** (ruling 3, second part): the polar caps — bands of latitude filled hard at 0.8 and clipped to the land, with the dissolving pieces drawn over them — are gone; `paintIce` draws each cold age of `ICEHOUSES` (the Huronian, the two snowballs, the Andean-Saharan, the late Palaeozoic, the Antarctic, the Quaternary) as a per-pixel overlay over land and sea alike, after the land and under the cities and the marker: the latitude under the pixel at that age against the ice's reach, feathered over sixteen degrees and roughened by the grain, at `deepIceAlpha` 0.75 at its heart (a snowball, with no edge, white all over at 0.9), each cold age ramping up over its first tenth and down over its last. This side of the seam the map's ICE-6G sheets stay the ice; the globe at the ground grade still shows none (the shared-drawing pass). **The land** (ruling 4): the skin follows the age of life, not the grade — bare rock until plants at 450 million years (`rockGrey`, `rockTan` by the grain, `rockRust` where the cooling map runs high, lit by the grain, no green anywhere), then today's picture blending in over 450 to 300, the picture alone after; the one-tone brown grain of the inferred and fitted ages and the hard switch to the picture at the measured edge (200) are gone. The near-black crust before 2,400 million years is the guessed and invented pieces', which keep their pale fills until the invented-continents pass. **The grid** (ruling 6): the graticule every thirty degrees and the flat map's one-pixel frame are gone; the disc keeps its limb. Checked by running, the pane hidden: at 600 Ma no green pixel and no white; at 350 the first greens and the late Palaeozoic ice; at 150 the picture; at 300 the ice over the southern continents; at 2,300 the Huronian ice over the guessed pieces; the pass costs 8–18 ms a frame; no errors. The look is Michael's to judge on the iPad; the rock's three colours, the ice's strength and the plants' date are each one number.
**`map.js` and `globe.js`, 19 Oct 2026, night — step 6 of the audit's order, the seam** (`?v=2026-10-19d` for globe.js and `2026-10-19e` for map.js on the Time Machine and the Drain the sea bench; Michael's "go on" after the shelves looked right on the iPad). Three things changed size at once at 2.6 million years: the deep layer's 2.4× arrival transition of 6 Oct, the flat deep map drawn 16 px narrower and 2:1 against the ground map's fit, and the box grown to half its width for the flat map. Now **the flat deep map is a painting of the ground map's own view**: `cwGlobe` takes `fill: true` (the canvas is its host's size, the box), `setView({ lon, lat, ppd })` (centre and pixels per degree — the map's `view.lon`, `view.lat`, `view.S`; the flat projection gained a second zoom factor, `fz.ky`, so the height need not be half the width) and `onDrag(dx, dy)`, which `map.js` answers with `panBy`, so a drag on the flat deep map pans the map and the map's every draw hands its view back; the seam is a fade of 0.35 s between two paintings of one view, the scale transition and `growForFlat` are gone, and the flat view's own zoom (`zoomTo`, `zoomOut`, `deepZoom`) with them: a tapped event's place is zoomed to by the map's own `fit`, at the place carried to its position at the current age by the new `map.deepPlace(lon, lat)` (`cwGlobe.placeAt`), so the flat deep map follows. **The ice beyond the outlines:** past ICE-6G's oldest step (26,000 years) the map no longer holds that outline unchanged back to the seam; `icePairs` draws it at an opacity from the sea-level curve of the ice ages the page already gives the map (Spratt and Lisiecki 2016; Bintanja and van de Wal 2008) — 120 m down is the whole sheet, today's sea none — Michael's ruling on the ice of 19 Oct, first part, cited on the front page and in the Map panel. Checked by running (the pane hidden, so no picture): the flat deep map fills the box at the map's scale and centre (803 × 409 at 2.27 px per degree, no transform); a 50 px drag on it moves the map's centre 22° and the flat view with it; crossing to 2.4 Ma leaves the box's height alone and the deep layer off; the ice reads 247 of 255 at 20,000 years, 135 at one million (sea −52 m), 44 at 2.4 million (sea −15 m); `deepPlace` carries Illinois at 300 Ma to 16° S, 109° E. A first run threw on a loop index lost in the ice rewrite; fixed before the commit. **Still at the seam, for the shared-drawing pass:** the sea's colour (the globe's gradient against the ETOPO blues), the sea level and the ice this side of the seam on the globe, and the Mercator bend of a zoomed-in ground map, which the flat deep map does not share.
**`globe.js`, 19 Oct 2026, night — step 5 of the audit's order, the blue squares** (`?v=2026-10-19c` on the Time Machine and the Drain the sea bench, with `cw-style.js`; Michael's "go on" after play looked fine on the iPad): the squares were continental shelf — a piece of continent carries its shelf and its inland seas, which in today's picture are sea blue, and the skin copied that blue onto the land as pale patches along every old join; square because the pass snapped to the nearest texel at half resolution and a quarter while dragging, and jiggling because every frame of a drag snapped afresh. Now: **a sea mask** of today's picture is built once with the picture (a texel is sea where blue leads red by a fifth and leads green: Spec-Maps' sea ramp and never its land ramp), and under a piece a sea texel is painted as **shelf**, the new `shelfWash` of `cw-style.js` (`#7fb0cc`, Spec-Maps' ramp at −150 m) translucent at 0.55 over the globe's own sea, blended at the shore; **the picture and the grain are read between their four nearest texels** instead of snapped; and **the drag paints at the same resolution as rest** (the quarter-resolution drag of 14 Oct is gone). Cost: about a third more than step 4's pass (four reads per texel). Checked here only by running: the two passes draw without error at 150 Ma, flat and globe, and the pass's cost reads 27–42 ms on a first frame with the view cache to fill; the browser pane was hidden, so no picture could be taken and the molten pass could not be run — **the look is Michael's to judge on the iPad**, and if the shelf wash reads wrong it is one colour and one alpha in `cw-style.js`.
**`globe.js`, 19 Oct 2026, later — step 4 of the audit's order, the textures stay through play** (`?v=2026-10-19b` on the Time Machine and the Drain the sea bench, with `map.js`; Michael's go-ahead, no iPad baseline, he tests on the live site): the *fast* flag of 13 Oct (flat fills in place of the skin while the year ran, sent only to the deep views that existed when play started, so the same page went either way — the audit's problems 1a and 3) is gone from `globe.js` (`setFast`), `map.js` (`deepFast`) and the page. The skin is made cheap enough to paint in play: the view's own part of the per-pixel pass — whether each pixel of the skin canvas is on the world, the unit vector under it and that vector's texel — is kept in typed arrays while the view holds (`viewPixels`, keyed by projection, turn, tilt, zoom and size; the arrays refilled, not reallocated, while the size holds), so a frame of play does only each plate's turn and one texel lookup per land pixel; and the id raster (the plates filled by index) is built at half-million-year steps instead of at every age, a plate moving under a quarter of a degree in that time. Measured on the Mac from inside the frame (`skinMs`, which includes the raster): the flat deep map at 787 px went from 29 ms a frame to 6–14 in play, the globe at 393 px from 20 to 6–10; the first frame after a view change pays about 34 ms to fill the cache. Frame rates could not be measured here (the pane was a background page, its frames throttled to one a second); the iPad is the judge. Pixels at rest differ from before by rounding (the vectors are kept as 32-bit floats): the pictures at 150 Ma, flat and globe, look the same. The molten sequence shares the cache. The drag still paints at a quarter of the resolution (step 5's business).
**`cw-style.js` and `cw-time.js` (19 Oct 2026, Michael's rulings on the audit `CWVault/claude/Audit-Timeline-Graphics-Oct19.md`; his prompt `CWVault/claude/Prompt-Tidy-Timeline-Graphics-01.md`; the report `CWVault/claude/Report-Tidy-Timeline-Graphics-01.md`)** — the tidying's steps 1 and 2.
**`cw-style.js`** is the one style file for the timeline, the maps and the globe: `CW.STYLE`, the colours by role (ink, inkSoft, grey, parchment, halo, paper, window, rule, copper, vermilion, slate, payne, line, focus, the curves' and leads' colours, the earth's coast, shelf, shore and ice, the globe's seas, lands, graticule, limb and the molten palette), the type sizes (`size.label` 15, `minor` 13, `text` 13, `mark` 14, `readout` 16, `word` 12, `tiny` 11), the halo and the dots, and `S.alpha(hex, a)`; it also writes every colour to the page as `--cw-<name>`. The values are the ones the five scripts carried on 19 Oct, with two changes: **one copper, the marker's `#b5652b`, everywhere** (map.js's `lit` dot on the four story maps and the probe's ring and needle had `#b87333`) and the globe's marker on the map's vermilion `#c84830` (it had `#c8451f`; Michael confirmed it the same day on seeing both side by side). Near-twins are kept as they were under their own names (the map's halo `#f4f1ea` beside the parchment `#f4f1e8`; the window's figcaption `#6b625a` and the zoom reset's hover `#3d5266` stay literal in map.js), so nothing a child sees moved. **27 Oct 2026, afternoon:** one new name, `paintGreen` (#9aa882), the quiet green of the *green and rock* paint on the 3D Earth bench, a candidate for Michael's eye; nothing a child sees reads it.
**`cw-time.js`** owns the year once: `CW.THIS_YEAR`, `CW.maToYear`, `CW.yearToMa`, **`CW.curveAt(pts, x, k)`, the one curve reader in place of the five copies** (the page's, map.js's, deep-time.js's with its low/high columns, globe.js's `curveValue` and `crustFraction`), and **`CW.cwYear(opts)`**, the owner `{ get, set(year, source), ma, setMa(ma, source), listen }`. `deep-time.js` takes `opts.time` and sets it when she moves the marker (the source is the bar) and follows it when anything else does, clamped to the deepest line, redrawing at most every 120 ms while `'play'` runs on the page's own line (the Safari throttle of 13 Oct, kept); the Time Machine makes one, hands it to the bar, sets it from its own handle (`setLineYear`) and from play (`time.setMa(…, 'play')`), and its one listener pushes the year to `map.setTime` (throttled to 60 ms during play on its own line, as before) and says the passing event; `onYear` is still served for a page without an owner (the Drain the sea bench). `map.js`'s `setTime` is unchanged, so the eleven pages that load it needed nothing but the two tags.
**Both load before `map.js`, `timeline.js`, `globe.js`, `deep-time.js` and `probe.js`, which stop with a plain message if they are missing**; the eleven pages that load any of the five carry the two tags (`?v=2026-10-19`) and the five scripts' queries are bumped to `2026-10-19`: `active/time-machine.html`, `after-the-ice.html`, `geo-1-glass-circles.html`, `hokusai-the-great-wave.html`, `van-gogh-starry-night.html`, `vermeer-girl-with-a-pearl-earring.html`, `professor-neckers-drawing.html`, `have-you-thought-of-a-story.html`, `template-story.html`, `experiments/maps/sea-level-bench.html` and `drain-the-sea-bench.html` (stamps `2026-10-19 3726e69`).
**Step 3, the dead code (Michael's ruling 2):** out of `active/time-machine.html` the China and Egypt viewings, their chooser and the arrival sweep (`VIEWINGS`, `applyViewing`, `sweep`, `tween`, `stopAnim`, `?view=`), the *Climate* handler and the `#model` paragraph, and the CSS that hid the map's strip word and left bar (the page now asks `cwMap` for `resetWord: false, leftBar: false`, two new options); out of `globe.js` the climate wash (`drawClimate`, `interiorPoints`, the bands, `setClimate`, `CLIMATE_WORDS`, `opts.climate`) and the seven-copies `shift` argument of `landPath`; out of `map.js` `deepClimate`, `'both'` and its `.half` layer. The page's header comment matches the column again. **Checked:** the same six states of the Time Machine (opening; Animals at 720 Ma; 150 Ma flat; 20 ka with the ice; the globe at 20 ka and 150 Ma; After the ice open) hash identical before and after in every part — the deep lines' SVG, the page's overlay and Detail, the summary, the column, the tiles, the sea, the ice and the globe's canvases — and the other ten pages hash identical served side by side from the committed tree (the Necker page differs only by its own random star scatter); play on a deep line and on After the ice runs with the map and the ticks following; a fresh tab shows no errors. Not Safari, not the iPad. **The graticule and the frame stay for the bug pass** (ruling 6 is a visible change).
**`probe.js` (17 Oct 2026, Drain the sea)** — the probe on the sea floor, a shelf module for
later stories: `cwProbe(map, opts)` rides a moving map that carries the pyramid's data layers. A tap on
the sea enters it (the map zooms to a box 22° wide if it is wider; a tap on land does nothing); a ring
sits on the spot and a card beside it says how deep the floor is, how old it is in words, and, from the
age through `stories/plates/reversals.json`, which way a compass pointed when that floor cooled, drawn
as a needle; one finger drags it, the ground drifts under it near the map's edge at a capped speed,
two fingers pan (`opts.twoFinger`), *Done* or Escape ends it; `opts.onRead(reading)` is how a page
makes a timeline's handle follow the age. First used by `experiments/maps/drain-the-sea-bench.html`. **17 Oct 2026,
later:** the ring is the compass (48 px) with the needle inside; the words in a strip docked along the map's bottom
edge, Done at its right; nothing else beside the ring; the chron's name in `reading.chron` only. **18 Oct 2026:**
`opts.extra(reading)` adds a page's own words to the strip and `probe.refresh()` redraws it.
**`plane.js`, 18 Oct 2026 — the zoom gain:** `CW.ZOOM_GAIN = { wheel: 0.10, pinch: 1.0 }`, one named number for every
page (Michael: the pinch and the wheel were too sensitive), and `CW.wheelFactor(e)`, which gives a mouse notch its
whole step and a trackpad's small deltas a proportionate share, where the twitch was; `glass.js`'s wheel and
`map.js`'s wheel and pinch read it. The defaults are August's numbers and stay until Michael has picked others on the
Drain the sea bench's sliders; the labs' script queries are not bumped, so they take the shared number on uncached
loads only. **24 Oct 2026, afternoon: picked — pinch 0.65; see the entry at the head.** **`deep-time.js`, 18 Oct 2026** (`?v=2026-10-18` on the Time Machine and the bench): Ga for billions, not
the invented Ba; `fmtLong`; the page's first abbreviation once in full with the short form after it ("Earth 4.6 billion
years ago (4.6 Ga) to today", until she first acts); press and hold on a title, the knob's age or the readout shows
the full words in place; `bar.fullWords(on)` expands every label that has room, the short form staying where there is
none (a free span's title in the margin, "250 Ma to today").
**`map.js`, 17 Oct 2026 — Drain the sea** (`?v=2026-10-17` on the bench; no other page's query changed,
nothing they draw changed): the pyramid's `data` block (from `render.py --drain`) is read — `floor`, `age`,
`stripes`, 8-bit tiles whose value is a number; `setSeaLevel` goes past the shelf's 130 m to the bottom
by the floor layer; `map.drainStyle('land' | 'sea')` paints newly dry floor in the land ramp by height
above the new shore with relief from the depth, or as the floor's own picture under a parchment wash
(unset, a page keeps the shelf's painting within 130 m, so the Time Machine is as it was);
`map.setLayer('age' | 'stripes', on)` paints those two from their numbers through a colour table each,
at half the screen's resolution; `map.sample(lon, lat)` reads the three numbers under a point from the
tiles in hand (`pending` while one is arriving, `map.onData(fn)` when it has); `lonLatAt`, `pixelOf`,
`panBy`, `level`, `stage`, `onView` serve an instrument. **`map.js`, 17 Oct 2026, later — no ice below the sea
(Michael's ruling of that day; `?v=2026-10-17b` on the bench, the Time Machine keeps its query):** on the moving map the
time ice (`setIce`, `time.ice`) is drawn on a canvas of its own, over the sea and under the data layers and the marks, and
cut away wherever the floor layer says the ground is under the current sea level — so today's sea shows no ice over
Hudson Bay, the Barents Sea or the Baltic, and a lowered sea shows the ice on the shelf it exposes. A map with no floor
layer keeps the SVG rings. **The Time Machine relied on the old drawing:** at 20,000 years its sea is at −116 m and the
ICE-6G outlines run over the Barents and Kara shelves, which lie deeper, so that ice vanishes there when its `map.js`
query is next bumped; at 12,000 years, sea at −60 m, Hudson Bay's ice goes too. The stripes layer is now a two-tone split
at zero anomaly, ink and parchment, softened only within ±24 nT of the split. **`map.js`, 18 Oct 2026** (`?v=2026-10-18`
on the bench only): newly dry floor keeps its blues — the floor ramp by depth, pale on the shelves to nearly black in
the trenches, with the land's relief strength (Michael's rulings *deeper is darker* and *white means ice*); the
land/sea paintings are gone, `drainStyle(on)` only chooses the floor path, and `wetGlass(on)` films the water still
there; the wheel and the pinch read the one zoom gain, `CW.ZOOM_GAIN` from `plane.js` when it is loaded, the same
numbers as a fallback when not. **`map.js` (moved here 20 Sep 2026 from `experiments/maps/`, Michael's call, when
the Hokusai story called it; a second base, the globe past the deep-time seam, 6 Oct 2026 — see
`experiments/join-bench.html`)** — the map overlay: `cwMap`, `cwMapWindow`, `cwMap.load`, and
the projection pair `cwMap.toPixel` / `cwMap.toLonLat`. Described in full under
`experiments/maps/`, beside `render.py`, which makes the pictures it draws on. **`timeline.js`** gained the
dot and tail on 7 Oct 2026 (Plan-Deep-Time Stage 6): an event with `tail`, a year older than its own,
draws a one-sided fade from the tail to the dot instead of the symmetric stretch; no event on the
twelve-thousand-year line carries one yet. Loaded with a
version query by `active/hokusai-the-great-wave.html`, `active/vermeer-girl-with-a-pearl-earring.html` and `experiments/maps/map-bench.html`. 21 Sep 2026: one text block open at a time, and any other action — a press anywhere else, a key — closes it (Spec-Maps, *What a tap opens*); a path with `possible` draws dashed. 26 Sep 2026 (`?v=2026-09-26c` on all seven pages that load it): (27 Sep, `?v=2026-09-27`: the window's *close* is 13 px bold, was 11 px) the window's drag strip sticks on the window's top edge, not 18 px below it, so a tall scrolling window (the Darkness poem) no longer shows its words through a slit above the strip; the words fade under it. **`stories/world-events.json` and `stories/places.json` (22 Sep 2026; 2 Oct 2026: ten events and twelve places from The Glass Rose, 1079 to 1351 — Khayyam's calendar, Domesday, Shen Kuo, Cahokia, Abelard, Zhu Yu, Angkor Wat, Adelard, Xàtiva paper, blue-and-white; Isfahan to Cahokia, and five towns on Adelard's route)** — what the world owns,
shared by every story: one record per event (year, when, place, label, title, text, and since
27 Sep `weight`, 1 to 3) and one per place (name, lat, lon, `weight`). **`stories/sea-level.json`
(29 Sep 2026)** — global sea level in metres by years ago, 20,000 to today, read from Lambeck et
al. 2014 (PNAS 111:15296) and rounded, approximate, for maps that show time; its notes say to
check the paper's table before a story leans on a number. A story gives `timeline.js` a `pool` and a `placebook`, then picks events
by `ref`, sets each one's side, and may add `why` — its own last sentence. It never rewrites the
shared words. Seeded with 32 events and 17 places from the two painting stories. Separate from
`stories/after-the-ice-events.json` (27 Sep; it replaced `stories/events.json`), After the Ice's own
events, which `experiments/after-the-ice.html` merges with these two at load without writing to
them; its survivors join this list by copying, later. **`stories/timeline-events.json` (30 Sep 2026)** — GENERATED, never
edited by hand: `tools/events-from-vault.py` (outside this folder, in `_CW/tools/`) reads
`CWVault/claude/Events-Batch-01.md`, `Events-Batch-02.md` (arrived 30 Sep, 13:42: 21 events, 1500 to
now, outside Europe), `Events-Batch-03.md` (1 Oct: 15 events from the ice to the Great Pyramid, each
upgraded from a September record and naming it in a `Replaces` field — `replaces` in the JSON — which
the page retires, keeping the old id as an alias so her line still finds it), `Events-Batch-04.md`
(1 Oct: 15 events, Stonehenge to Aeschylus, retiring sixteen September ids — Nineveh's library
retires two; `iron` moves to Tell Hammeh, about 900 BC, the new record's year and place),
`Events-Batch-05.md`, `-06.md` and `-07.md` (8 Oct, loaded 9 Oct: 36 events, Anaxagoras to the first web
page, retiring 38 September ids — Tambora, Frankenstein and the Montparnasse train retire two each;
Issun-bōshi replaces none; nine moved in year or place to the new record's — Socrates to his trial,
399 BCE; Teotihuacan to about 400; Ibn al-Haytham to about 1030; the compass to about 1088 at
Zhenjiang; Galileo's telescope to 1610; decimal fractions to Stevin, Leiden, 1585; Galvani's frogs
to 1791; the first photograph to 1827; Impression, Sunrise to Paris) and
`Timeline-Samples.md` and writes the 109 events written to `Timeline-Stories.md`. Since 9 Oct
batches 1 and 2 and the samples carry Replaces lines too (the fifteen pairs the Time Machine page
held as `SAME`, and the worklist's two merges, `uruk` into Writing at Uruk and `lead-nineveh-2` into
Homer written down), so every retirement is in the markdown. A precision word's bracketed note
("exact (19 August 1839)", "decade (the Kanbun era, 1661–1673)") is `exactDate` for an exact
precision and `precisionNote` otherwise; a year's note ("−398 (399 BCE)") is `yearNote`; nothing on
a page reads them. Labels in batches
1 to 3 shortened 1 Oct (Michael: a word or two). A paragraph of a More that is a set-apart
quotation (a line beginning `> `) is `{"quote": text}` and the page draws it as
`css/story.css`'s blockquote: id, label, `year` (astronomers'), `precision`, `kind` (the closed list;
Eratosthenes's and Leavitt's `idea` is outside it and marked), `place` (name, `short` for the map
label — where the source names a stand-in after a colon, as the Moon landing names Kennedy Space
Center, the stand-in is the label — lat, lon; the eclipse has no coordinates in its source and says
so), the summary without its
trailing More, the More as paragraphs with its date line as parts (count, ordinary date, years
ago, each with `about`), references, the Pictures wanted line as data, and a `weight` (1 to 3)
proposed by the tool and marked `proposed`. Notes for us and the Checked paragraph never enter it. Folded whole
into `stories/deep-time-events.json` by `tools/deep-events-from-vault.py` (9 Oct), which is what
`active/time-machine.html` reads since 9 Oct, evening; no page reads this file now, and it stays as the
timeline batches' own output. **`stories/curves/` (30 Sep 2026)** — curves a timeline draws
along its span, points in astronomers' years with the source, the licence and how sure the
numbers are: `people.json` (world population, Our World in Data's long-run series — HYDE 3.3,
Gapminder, UN WPP — thinned to 73 points, CC BY 4.0) and `sea-level.json` (the readings of
`stories/sea-level.json`, Lambeck et al. 2014, converted from years ago to the store's year).
**Curves with a band (6 Oct 2026, Plan-Deep-Time Stage 5)** — GENERATED by `tools/curves-deep-time.py`
(outside this folder, in `_CW/tools/`), each point `[year, value, low, high]` by ascending year, with
`scale` ('linear' or 'log'), `unit`, `say` (the words at the marker, `{v}` the number), `howSure` and the
sources; a reader that wants only `[year, value]` takes the first two: **`sea-level-ice-ages.json`** (0 to
3 million years: Spratt & Lisiecki 2016's stack to 798 ka with its 95 % bounds, every 2 ka; Bintanja &
van de Wal 2008's modelled sea level from there, every 5 ka, its sign flipped from the file's
drop-in-level and a ±20 m band that is a judgment; both from NOAA's paleoclimate archive — the join
bench's map reads it, so the sea no longer clamps to the Lambeck curve's first reading past 20,000
years), **`oxygen.json`** (a fraction of today's, 4 billion years, log: the envelope of Lyons, Reinhard
& Planavsky 2014 figure 1, read off the figure, the band being the point; the last million years from
ice cores), **`day-length.json`** (hours: Williams 2000, Meyers & Malinverno 2018, Bartlett & Stevenson
2016, the first point from the moon-forming models), **`minerals.json`** (kinds of mineral by Hazen et
al. 2008's stages, kept on the 2008 scale), **`sun-and-inside.json`** (two series on one log axis in
W/m² of surface — the sun absorbed, from Gough 1981's brightening, and the heat from inside, a sketch
from Davies & Davies 2010, Korenaga 2008 and Zahnle et al. 2007 — so the crossing in the first stretch
can be seen; `second: { name, say, points }`), **`crust-and-land.json`** (7 Oct: the amount of continent, two
series as fractions of the earth's surface — the crust that existed, today 0.40, and the land above the
sea, today 0.29 — a sketch from the reviews with the disagreement as the band; the globe's invented land
takes its area from the first). Drawn by `js/deep-time.js`'s `setCurve`.
**`stories/deep-time-periods.json` (10 Oct 2026; all thirty since 11 Oct)** — GENERATED, never edited by hand: the words of the periods, written
by Claude.ai chats with Michael to `CWVault/claude/Prompt-Deep-Time-Periods.md` in three batches (`CWVault/claude/Periods-Deep-01.md`,
`-02.md`, `-03.md`; researched by agents and checked in round 4 by independent checkers, each entry carrying its Checked line;
batch 3 read by Michael 11 Oct, with his rulings folded in) and read by `tools/periods-from-vault.py`
(outside this folder, in `_CW/tools/`): one record per period, keyed by its name as the tree has it — the summary
(its trailing More removed), the More as paragraphs with its span line, the official name, known from, what opens
and what is inside, the references, the Pictures wanted line, the Checked line (the words in its brackets: when and by whom).
30 of the 30 periods on 11 Oct, every leaf and branch of `deep-time.json`, every span agreeing with the tree; a span
written in years ago (the last ice age and its three) is divided down to Ma. `tools/periods-from-vault.py --links` lists,
period by period, every name in italics that is not an event's label, heading or id, a plot or a period — the links the
page would need; the page does not yet make italics open anything (11 Oct). Read by `active/time-machine.html`.
**`stories/deep-time.json` (6 Oct 2026; rewritten 9 Oct, and again 10 Oct)** — the period tree of the one timeline, edited by hand.
**Since 10 Oct 2026 (`CWVault/claude/Prompt-Build-Timeline-Stack.md`, part 1; the tree agreed in `Periods-Deep.md`, which wins):**
thirty periods, plainly named so that a line's names read as its story — the Earth's five (Molten 4,600–4,000 million years,
Oceans 4,000–2,500, Oxygen 2,500–1,800, Big cells 1,800–720, Animals 720–now), Animals' four (Soft bodies, Trilobites, Dinosaurs,
Mammals), Trilobites' six (Shells, Crowded seas, Green land, Fish, Coal forests, One continent), Dinosaurs' three (First
dinosaurs, Giants, Flowers), Mammals' five (Recovery, Heat, Cooling, Grass, Ice), Ice's three (Lucy, Hand axes, Mammoths),
Mammoths' one (The last ice age, 130,000 years to now, the rest of its line a plain stretch) and its three (Hippos in London,
Ice sheets, After the ice, `line: 'after-the-ice'`). Each period: `name`, `from`, `to`, `official` (the specialists' name and
what it means), `colour` (a glass colour from `art/palette/palettes.json`, with its `palette`), `chunks`; a line the events'
`line` field names carries an `id` (`earth`, `animals`, `trilobites`, `dinosaurs`, `mammals`, `ice`, `mammoths`,
`the-last-ice-age`, `after-the-ice`). Every period is at least 5 % of its line. The root is 4,600 (the oldest grains at
4,567 draw inside Molten). What the 9 Oct tree had and this one does not: The young Earth, First life, Oxygen arrives,
Ancestors, In the sea, On land, The dinosaurs, After the dinosaurs, Humans, The ice ages, Our kind; the only name kept with
new dates is Animals (635 → 720). *The 9 Oct tree:*
**Since 9 Oct 2026 (lane B of `CWVault/claude/Prompt-Build-One-Timeline.md`, on Michael's rulings of that day,
Rulings-Sept-2026.md *The one timeline* 2):** Michael's five periods, plainly named — the young Earth (4,568–4,000
million years), First life (4,000–2,400), Oxygen arrives (2,400–1,800), Ancestors (1,800–635), Animals (635–now),
Animals dropping to In the sea (635–470), On land (470–252), The dinosaurs (252–66) and After the dinosaurs
(66–now), which drops to Humans (6–now), The ice ages (2.6–now), Our kind (0.3–now) and After the ice (0.0117–now,
`line: 'after-the-ice'`). Each period: `name`, `short` for a narrow segment, `knownFrom` (one line saying what the
stretch is known from, the fog in words, rewritten for the new cuts), `colour` (after Hazen's sequence, drawn as a
quiet tint), `chunks`. The root reaches 4,568 so the oldest grains draw. The 5 % rule (a segment narrower than
about five percent of its line is not a period) holds everywhere but the last rung: After the ice is 3.9 % of
Our kind and stays, as the door to the Time Machine; the ice ages, which would have been 3.9 % of After the
dinosaurs, ride inside Humans. The six chunks of 6 Oct cut where the evidence changed kind; these cut where the
story changes and keep the evidence in the knownFrom lines. The old `marks` (the sketches) are gone: the store
holds every event. Read by `js/deep-time.js`.
**`stories/deep-time-events.json` (7 Oct 2026; the one store since 9 Oct)** — GENERATED, never edited by hand.
**Since 9 Oct 2026 it is the one store of Deep Time, every event deep and after the ice** (Plan-Deep-Time
Stage 7's first step; Michael, 9 Oct: deep time supersedes the timeline, and the two sets of batches
merge into the events it uses, the new names and labels winning over old ones): 185 records, oldest
first, each with `ma` and `chunk` and a `line` saying which it is — 74 `deep` records as below; 109
`after-the-ice` records, the timeline batches 1 to 7 and the samples parsed by `tools/events-from-vault.py`'s
own parser (the same records as `timeline-events.json`, with `ma` added; their date line, since 17 Nov 2026, the ordinary date
and its year, one line on the page: see *Dates by Ruling-Dates-01.md* at the head); and the 2 September survivors of
`after-the-ice-events.json` that no record replaces (`jomon`, which Michael saved for deep time and
now sits on the ice-ages bar at 11,925 years ago, and `starry`, which links to its story), marked
`legacy`, their blurb after its plain year as the summary, no More. `aliases` maps all 86 retired
September ids to the record that stands for them; `cut` names the two dropped with no replacement
(`lead-socrates-2` Heraclitus, `lead-frank-3` Aldini). The tree's last two sketches (*The ice lets go*,
*Writing*) are replaced by the timeline's own records, so every sketch in `deep-time.json` is now
retired. One deep record, the oldest grains at 4567.3 Ma, lies 0.3 million years past the tree's root
(4567) and has no chunk, so no bar draws it — as before this change; open. **The deep records (7 Oct):**
written by a Cowork chat on Opus to `CWVault/claude/Prompt-Deep-Time-Events.md` in seven batches
(`CWVault/claude/Events-Deep-01.md` to `-07.md`, 6–7 Oct; researched by agents, checked by four
independent checkers each) and read by `tools/deep-events-from-vault.py` (outside this folder, in
`_CW/tools/`): 69 events from the oldest grains in a meteorite to the last glacial maximum, and the
beads, paint and flutes of the ice ages; and, since 11 Oct, the five new events the three period batches carry in the same
form (`CWVault/claude/Periods-Deep-01.md` to `-03.md`, the sections whose Kind is not period, read by the same tool and named
among its sources): *Fern spike* (66.0 Ma, Recovery), *Lystrosaurus* (251.8, First dinosaurs, above *The Great Dying*),
*Big footprints* (200.95, Giants), *Dimetrodon* (280, tail to 295, One continent) and *Lucy* (3.18, a maximum, kind object,
in the period *Lucy*; the page keys periods by name and events by id, so the two do not collide). The same day *Animals, fossils* took
the summary Periods-Deep-01's changes section gives, *Antarctica freezes* says the sea fell fifty-five to seventy metres and *Ice lets
go* 120 to 130 (Michael, 11 Oct: sea-level falls are ranges); and `tools/events-from-vault.py` reads a Place now written
"(about 11.17 N, 40.63 E; …)" as a coordinate, so *Lucy* and *Lystrosaurus* have places and five older records — Cells with nuclei,
Plants ashore, Tiktaalik, Coal, Oldest flowers — gained the coordinates their lines always carried. The same record shape as `timeline-events.json` plus the deep
fields — `ma`, `uncertaintyMa` and `precisionYears` (null where the Age line gave none), `ageHow`,
`tail` with its reason and `evidence` (earliest or dated), `knownFrom`, `placeNow` (where the evidence is
today), `replacesSketch`, `chunk`, the date line as `{ ago, tail, sure? }` (deep lines count ago only) —
with a weight proposed by rule. A later batch
revising an earlier event (batch 7's *Archaeopteryx*) wins. Read by `active/time-machine.html` (since 9 Oct,
evening: the only store that page reads — the after-the-ice records are Main's events, the deep records the
deep lines', `aliases` resolve her line's old ids) and by `js/deep-time.js` on the two benches; the More
opens in the map's window on the page and inline on the bar bench.
**`stories/ice-outlines.json` (12 Oct 2026)** — GENERATED, never edited by hand: the ice that existed then and not now, by years
ago, as filled rings of [lon, lat] (even-odd fill), 48 steps every 500 years to 21,000 then every 1,000 to 26,000; 526 KB. From the
PMIP4 copy of ICE-6G_C (VM5a) — the PMIP4 ICE-6G-C ice-sheet data page's 48 ten-minute files — by `tools/ice-from-pmip4.py` (outside
this folder, in `_CW/tools/`): each file fetched from the LSCE share the page links, checked against the md5 the page lists
(`tools/ice-from-pmip4-md5.json`), the ice mask reduced to the one-degree ice-area fraction, today's taken away, smoothed by half a
cell and traced at one half, rings under six points dropped; the same area as the 29 Sep trace from Peltier's own one-degree files
to a tenth of a percent (that trace, `prototypes/ice/`, is gone with its `.gitignore` line: Michael, 12 Oct, the PMIP4
redistribution is the source and the letter to Peltier is no longer waited on). Cite: Peltier, Argus and Drummond 2015 and Argus
et al. 2014, via PMIP4 (both in the file). Read by `active/time-machine.html`, which hands it to `js/map.js`'s `time.ice`.
**`stories/curves/ocean-volume.json` (18 Oct 2026, Drain the sea)** — the water taken out of the sea at each level,
every 10 m from today to 11,000 m, as cubic kilometres and as the diameter of a ball of that volume, worked out once
from ETOPO 2022 by `tools/ocean-volume.py` (an area-weighted histogram of depth over the world ocean, not area times
depth): 130 m lower is 45.2 million km³, a ball 442 km across; 2,500 m is 790 million, 1,147 km; fully drained is
1.337 billion km³, 1,367 km, a tenth of a percent from the published ocean volume. With a small table of straight-line
distances from Santa Fe for the strip's one comparison. Read by `experiments/maps/drain-the-sea-bench.html`.
**`stories/plates/reversals.json` (17 Oct 2026, Drain the sea)** — the geomagnetic polarity time scale, for the probe's
needle (`js/probe.js`): 189 chrons from today to 82.9 million years (GTS2020, Ogg 2020, chapter 5 of Geologic Time Scale
2020, the boundary ages as PmagPy tabulates them for GTS2020, BSD 3-clause) and the Cretaceous Normal Superchron to 121.4
million years (GTS2020's Aptian base); each its younger and older end, `n` or `r`, its chron and a familiar name where
there is one (Brunhes, Jaramillo, Olduvai …). **The M-sequence past 121.4 (to about 170 million years) is not in it:**
GTS2020's Table 5.4 wants copying in by hand. The floor's ages are on GTS2012 and this table on GTS2020, which the
file's `_about` says. Source and licence in the file.
**`stories/plates/cities.json` (12 Oct 2026)** — a dozen modern cities that ride the continents as they move (Michael, 12 Oct,
part 3 of the globe brief): each a point in today's coordinates with the plate of `continents.json` it is pinned to and the birth
age of the piece it stands on; chosen by hand, the plate by point-in-polygon on the pieces, except San Francisco (in no piece;
pinned to North America, fading at 150 Ma) — the file's `_about` says the rest. **Written, not yet read by anything** (the cities
draw in part 3, after Michael's look at the skin). **Read since the same night by `js/globe.js`** (`setCities`), the word
*Cities* in the Time Machine's column.
**`art/globe/` (12 Oct 2026)** — the globe's skin maps, 1024 × 512, made by `tools/globe-textures.py` (outside this folder) from
Michael's maps in `prototypes/globe-textures/` (his `molten.py`, 2048 × 1024, noise on the sphere, no seam, no pinch at the poles):
`cooling-order.png` (dark cools first, light stays molten longest), `cracks.png` (the seams between the rafts), and `rock-grain.png`
(the same noise recipe as the crust's grain, the neutral rock for the inferred and fitted ages). Read by `js/globe.js`. **27 Oct 2026:** `blue-marble-july-8192.webp`, `-4096.webp`, `-2048.webp` (NASA's Blue Marble: Next Generation, July 2004, land-only, for the 3D Earth's tiers; credit *NASA Earth Observatory*) and `earth-3d-still.webp` (the 3D Earth's still for a device that cannot draw 3D), read by `js/3d/earth.js` and `experiments/earth-3d.html`; see the 27 Oct entry under *Folders*. **27 Oct, afternoon:** `earth-3d-still.webp` remade from the bench with step 2's look (the wash on the inland seas, the limb shading, the haze; 94 KB). **28 Oct, late:** `blue-marble-sea-july-8192.webp`, `-4096.webp`, `-2048.webp` (NASA's Blue Marble: Next Generation with Topography and Bathymetry, July 2004: the sea floor's shape in its blues; for the 3D Earth's sea at today, bench only so far; credit *NASA Earth Observatory*), read by `js/3d/earth.js`; see the 28 Oct entry under *Folders*. **28 Oct, later:** those three removed on Michael's ruling (our sea at every age); they stay in git's history at `4719840`. The land-only files are the photograph again, read by `earth.js`. **28 Oct 2026, step 5:** `tiles/` — Blue Marble: Next Generation, July 2004, land surface, at 500 m, in the map's tiling (levels 0 to 6, 512 px WebP, `blue-marble.json` listing the tiles that exist, the all-sea ones not written), made by `tools/blue-marble-tiles.py` (outside this folder) from NASA's eight pieces in the ignored `_data/blue-marble/500m/`; read by `js/3d/earth.js` close in; see the 28 Oct, night entry under *Folders*. **25 Nov 2026, the Time lab's step 12d:** `lakes.png` (2,048 × 1,024, 255 where a lake of today's is), made by `CWVault/claude/Time-Lab-Bench-12d-Nov25/build-lakes.py`, read by `js/3d/earth.js` for a page that names `closeLakes`; see the 25 Nov entry at the top.
**`art/stories/deep/` (12 Oct 2026)** — the pictures for the deep-time Mores, pool pictures batch 1 (`CWVault/claude/Pictures-Deep-01.md`,
checked 12 Oct, Michael's answers applied 13 Oct): seventeen JPEGs, long edge 1,200 to 2,000 px, and `manifest.json`, written by
`tools/pictures-manifest.py` (outside this folder) from the batch file, never by hand. The manifest is keyed `period-<id>` and
`event-<id>` (Michael, 11 Oct), each key a list in the order the More shows them, an empty list where the answer is none
(*Mammoths*); each picture carries its file, source page, licence, author, caption and credit, and `held` with a reason where one waits
on Michael (none since 13 Oct); `period-lucy` and `event-lucy` share `lucy-skeleton.jpg`. Every licence is read from the
file's own data (Commons `extmetadata`, the NHM Data Portal record, the papers' own statements): CC0, CC BY, CC BY-SA, one US
government photograph and one CW map (`ice-sheets-map-20000.jpg`, from `js/map.js`, ETOPO 2022 and `stories/ice-outlines.json`,
the sea at −130 m). **Read, since 13 Oct 2026, by `js/deep-time.js`** (`cwDeepTime.pictures(url)` fetches the manifest once when `active/time-machine.html` builds its bar; `moreBody(key, paragraphs)` places the pictures in a More, `wirePictures(box)` makes a tap open one larger) **and so by `active/time-machine.html`**, whose period and event Mores draw them; the manifest also carries each file's `width` and `height`, read from the file by the tool, so the window does not jump as a picture loads.
*Batch 2 (13 Oct 2026, `CWVault/claude/Pictures-Deep-02.md`, checked, Michael's answers applied the same day):* sixteen files more — eleven JPEGs (long
edge 946 to 2,400 px; the larger photographs saved at 2,400), one PNG figure and three SVG drawings — for the nine periods of
Periods-Deep-01 and the events `fern-spike`, `lystrosaurus` and `big-thwack`; `period-dinosaurs` and `event-lystrosaurus` share
`lystrosaurus-skull.jpg`. New in the manifest: `near`, the word after whose paragraph a second picture sits; one photograph from
Flickr (`mammals-corral-bluffs.jpg`, CC BY 2.0, licence read from its own page); CW's own map of Pangaea
(`dinosaurs-pangaea-250.jpg`, from `js/globe.js` and Merdith and others 2021) and three house drawings (the whale and the fronds;
the Earth and the Moon; Theia and the young Earth). The folder is about 19 MB.
**`stories/plates/continents.json` (6 Oct 2026)** — GENERATED, never edited by hand: the continents
in motion, for the deep-time Time Machine (`CWVault/claude/Plan-Deep-Time.md`, Stage 1).
`tools/plates-from-gplates.py` (outside this folder, in `_CW/tools/`; needs `pip install pygplates
plate-model-manager`, and fetches the model once into `~/Library/Caches/cw-plate-models/`) reads
EarthByte's Merdith et al. 2021 model (a billion years, paleomagnetic frame, CC BY 4.0; citation and
licence in the file) and writes `pieces` — 795 outlines of continent as they are today, simplified to
three-quarters of a degree, each with its plate and the span of years it exists, its real birth age even
past the model's reach (7 Oct; a craton born at 2.6 billion years is drawn, placed at random, when the
year is older than the model) — `reach` (1000) — and `plates` — each
of 416 plates' finite rotation (pole lat, lon, angle) from today to every sampled age, every 5 million
years to 540 and every 10 to 1000, kept only while the plate has a living piece — with `ages` and
`grades` (how sure the positions are, in the words of knowing: measured to 200 million years, inferred
to 540, fitted to the reach, with the reason; the page adds guessed, invented and none). A page turns each living piece by its plate's rotation at the year,
interpolated as a rotation, and draws it: true motion, not stills (Michael, 6 Oct). 0.96 MB, 0.25 MB
gzipped. The tool checks its own file against pyGPlates (0.0065° worst) and draws proof pictures
with `--png`. Not yet read by any page; Stage 3 (the globe) will.
**`stack.js` (22 Sep 2026)** — one picture slot, several pictures, in a loop: `cwStack(figure, steps)`,
each step `{ src, w, h, alt, caption, name }`. A bold word under the caption names the next picture
("Next: the powder", "Back to the stone" on the last); the word moves the stack, never a tap on the
picture, since a picture may already have taps of its own. A step whose file will not load is dropped.
First used by the Vermeer story for the blue: stone, powder, turban.
**`necker.js` (25 Sep 2026)** — solids drawn in bare lines, the kind that turn inside out:
`cwNecker(host, { shape, size, letters, dots, fill, cycle, label })` and `cwNecker.url(shape)`,
the same drawing as a 412 × 256 image for a stack. Shapes: Necker's `box` (his rhomboid), the
`cube`, the `octahedron` in the cube's oblique view, `sugar` (an upright block, slanted depth),
Schröder's `staircase`, the three-line `corner`. One even line weight in story.css's `--cw-ink`,
no dotted hidden edges; `letters` sets Necker's A and X in copper at body-text size, regular weight,
drawn behind the lines and a little away from their corners (26 Sep; bold ones hid the corners); `cycle` makes a tap fill the front face, then the back, then neither, at once. Nothing
animates, nothing is recorded, nothing counted: the drawing does not change, the seeing does.
Each figure carries a description saying what its two readings are. First used by
`active/professor-neckers-drawing.html`. **`map.js`, 30 Sep 2026 — one year in** (`?v=2026-09-30` on
`experiments/time-machine.html`; the other pages keep their query): `map.setTime(year)` takes the
store's astronomer's year and turns on the layers that are true for it from what the page hands
it in `opts.time` — `{ seaLevel: [[year, metres], ...] }` sets the sea from the curve, `{ ice }`
blends the outlines as `setIce` does; a layer not given, or not rendered, stays as today's.
`map.time()` is the year last given. **`map.js`, 29 Sep 2026 — the ice:** `map.setIce(outlines, yearsAgo)` draws the ice that
existed then and not now, as soft filled outlines in the ice colour, cross-faded between the
two nearest time steps, over the ground and the lowered sea and under today's coast and the
marks; on any map. The outlines themselves — from ICE-6G_C, made by `render.py --ice` — are
**not** in this folder: they live in `../prototypes/ice/`, ignored by git, until Peltier's
group says yes to publishing them (Michael's email, 29 Sep). The prototype page that uses
them is `../prototypes/ice-bench.html`, run from the whole-folder server at
`http://localhost:8766/prototypes/ice-bench.html`. **`map.js`, 29 Sep 2026 — time on the map, the sea first** (Spec-Maps, *Time on the map*):
`map.setSeaLevel(metres)` and `opts.seaLevel` paint what a lower sea exposes, from the
pyramid's shallow-sea layer, on a canvas over the tiles and under the marks — the land
colour by height above the new shore, a hint of the old sea floor through it, the new
shoreline in the coast's own ink, today's coast still drawn over it. Full resolution, the
depth smoothed so the shore is a curve; about 9 ms a frame, so it follows a pan or a zoom
live. Zero is today and paints nothing. **`map.js`, 27 Sep 2026 — the world that moves** (Spec-Maps, *The world that moves*): given
`world-pyramid.json` as its region, `cwMap` is a view rather than a box — a centre and a
scale (since Michael's second look the same day: **Mercator at regional spans, fading to
equirectangular by a 120° span**, one pair of functions that tiles, marks and lines all go
through, a tile row stretched linearly between its own two latitudes and the marks using
the same knots, so they always agree; the first build scaled only the horizontal by the
cosine of the centre's latitude and a drag north changed the map's proportions), tiles arriving
for what is in view and dropped when it leaves (an older level's tiles stay under the new
ones until those have loaded, so the map never goes blank). Drag pans; pinch and the wheel
zoom by tenths, as Glass Geometry's do, but about the point under the fingers or the cursor
rather than the view's centre, because a map that zooms about its centre runs away from
what she is pinching. Labels keep the side they were given while a gesture lasts and are
placed afresh 120 ms after it ends. A strip along the bottom edge, the window's drag
handle turned to this use, resizes the height between 220 px and 85 % of the window; the
word at its right (`reset`, or `opts.reset`) returns view and size to what the story set.
`opts.fit` is that opening box; `map.centre(lat, lon)` slides there at her scale in 250 ms;
`map.fit(box)` fits a route with a twelfth of margin; `map.home()` is the word's own act;
`reset()` keeps its old meaning. A press that moves less than 6 px is a tap and reaches the
marks; a drag never ends in a click. **Weight** (1 to 3, 1 if unsaid) orders placement on
every map, still or moving: heavier first, so the heavier survives a collision. Wired to
`timeline.js` with `moving: true`: no far-away cards, a tap centres the map on the place,
a route fits itself, clearing moves nothing. The label placer reads the ground from the
visible tiles. **Michael's first look, 27 Sep, same day:** the horizontal correction fades
out as the view widens (full at a 20° span, gone by 120°), or the whole world came out
squashed; the view is clamped so the map always covers the frame and no edge of the world
comes inside it, which is also what stops a drag toward the pole from squashing the map;
a layer tile is hidden until its base tile has arrived, because the vegetation multiplied
over bare stage background was a grey-blue wash, seen on the live site where tiles come
slowly; a fresh press forgets any release that went astray and releases are heard on the
window, for a drag that died after a few zooms; the strip carries the picker handle's tint
so it reads as a handle, and its word is bold at 13 px. **Michael's second look, same
day:** the projection above; a bar down the left edge, outside the map, that widens it into
both margins at once (up to 240 px a side, never past the window) and back; and no text
selection anywhere on the page while a gesture lasts, since Safari selected the prose when
a drag ran off the map's bottom. **The stories, 27 Sep, same day, on Michael's word after his iPad:** every world
section moves — Hokusai, Vermeer, Van Gogh, Necker, Have You Thought of a Story — each
opening on the corners its regional crop had, its far-away cards turned into places on the
map; `template-story.html` is born with it. Hokusai's *Europe* card, a spread of six towns
standing for six events at a place called `europe` that never existed in `places.json`,
is gone: the six events sit in their towns in the shared file (Köping, Bath, Vienna,
Paris, London, Paris), which gains Vienna, Bath and Köping. **`weight`** is in both shared
files' schemas, every event and place given a provisional 1 to 3 for Michael to change.
The coast at the finest levels comes per tile column (see `art/maps/`). Region and
coastline fetches revalidate (`cache: 'no-cache'`) so a stale region JSON cannot hide a
new column file. First used by `experiments/maps/moving-bench.html`. The
six pages that load `map.js` had their version query bumped again (27b) after a bug in
this pass briefly made every still map recurse until its stack overflowed, caught by the
test that every story page still draws its maps. **`map.js`, 26 Sep 2026 — layers** (Spec-Maps, *The ground has layers*): `cwMap(container,
region, marks, opts)` and `cwMapWindow(region, marks, opts)` take an optional fourth
argument; `opts.layers` (`{ vegetation: false }`) turns a region's layers on or off by name
and everything unnamed takes the region's default; each layer that is on is an
`img.cw-layer` over the base and under the SVG with its blend, never a pointer target, and
label placement reads the ground with the layers composited in. No caller changed; the six
pages that load `map.js` had their version query bumped to 2026-09-26 (and their stamps),
so a cached copy does not show Greenland as bare high ground. **`map.js`, 25 Sep 2026:** the picker window is
now `cwWindow(content, opts)`, which `cwMapWindow` stands on unchanged; with `anything: true`
any other action (a tap on the content, a key, a scroll of the page) closes it. 26 Sep:
`opts.zoom` names a picture in the window that she can zoom and pan with the sampler's
gestures (pinch or ctrl-wheel to 6×, drag or wheel to pan, double tap, a *Reset* word);
touching that picture never closes the window. The Necker page asks for `map.js?v=2026-09-26b`. Built for the letter in the
Necker story (a picture in a window, per the Rulings). The Necker page loads `map.js?v=2026-09-25`;
the painting pages still ask for `?v=2026-09-22`, and nothing they call changed.
**`remember.js` (25 Sep 2026, on Michael's yes)** — "I want to Remember this" and the practice
list it fills: `cwRemember(word, item, { ref, list })`, `cwRemember.all()`, `cwRemember.remove(id)`.
An item is `{ id, title, from, href }` (href from the site's root). Stored on her device only, in
`localStorage` under `cw.practice.queue`, the key the star story and *Three at a Glance* already
write; their bare ids (`mirror-star`, `three-at-a-glance`) are read and given titles, so nothing
kept is lost. With Maya absent the word is invisible until `ref`, the paragraph naming it, comes
near, fades in over its last 300 px of climb, and then stays (the star story's behaviour); with
Maya present it is always there. A note under it, "In your practice list", links to the list.
It asks `navigator.storage.persist()`; Safari mostly ignores that and may clear the list after
about seven days without a visit unless the site is on the home screen. No dates, no counts.
First used by `active/professor-neckers-drawing.html`; the two older stories still carry
their own inline copies.
**`stories/world-events.json` and `places.json`, 25 Sep 2026:** four events added for *Necker's
World* — `kaleidoscope-1817`, `great-wave-1830`, `beagle-1831`, `stereoscope-1838` (40 in all) —
and four places, `geneva`, `edinburgh`, `plymouth`, `portree` (28). Three older events are filed
under `europe`, a card for stories set far away; the Necker page pins them to their towns on its
own map (`place: 'geneva'`, `'london'`, `'paris'` in its picks) and leaves the shared record alone.
**The same files, 26 Sep 2026:** nine events added for *Mary's World* — `galvani-frogs-1791`,
`volta-pile-1800`, `aldini-newgate-1803`, `waterloo-1815`, `ada-born-1815`, `darkness-1816`,
`running-machine-1817`, `vampyre-1819`, `frankenstein-stage-1823` (49 in all; `waterloo-1815` and its place taken out again 27 Sep, when Waterloo came off Mary's World and no page used it: 48 and 31) — and four places,
`bologna`, `como`, `waterloo`, `mannheim` (32). Where the story's panel text ended on a line of
its own ("Mary was five and lived in the city"), that line stayed on the page as `why` and the
shared record kept what happened. `frankenstein-1816` now sits at `geneva`, not `europe`; Hokusai,
whose map has Europe as a card, pins it back with `place: 'europe'` in its pick.
`art/stories/vermeer/lapis-stone.jpg`, `art/stories/vermeer/ultramarine-powder.jpg`, `art/stories/vermeer/vermeer-turban-detail.jpg` — that stack's
three pictures (the stone from Sar-e-Sang, James St. John, CC BY 2.0; the powder, Commons, public
domain; the turban cropped from our own scan).
**`css/htw.css` (29 Sep 2026)** — the left column's words as Glass Geometry draws them: the *How
this works* heading, the bulleted items, the italic action words and their `.absent` fade. Lifted
verbatim out of `active/glass-geometry.html`'s inline style so Wordplay's column is Geometry's and
the two cannot drift; both pages load it. Where the column sits stays each page's own rule.
**`css/story.css` (22 Sep 2026)** — how every story page looks: the shell, the reading
column, the left column (margin pictures and the tools' words), full-width pictures, the colour
readout, the phone and tablet rules. A page sets only `--aspect` (its main picture's shape) and
`--pic` on any full-width picture's frame. Pulled out of the Vermeer page when Hokusai was brought
into line, so a change to the look is made once. Loaded with a version query by both paintings.
**27 Sep 2026: a tall picture** (`?v=2026-09-27`, on *Have You Thought of a Story?*; the other pages keep
their older query, since nothing they use changed): `figure.tall` with `<figcaption class="tools"
id="toolwords">` puts the left-column block (note, caption, word) at the middle of the picture's
height instead of its foot, and under the picture where the column folds. `.word.say` is a word that
is an instruction until there is something to do: bold, no pointer. Whether the middle-of-the-height
rule becomes the Pattern's for every portrait picture: **yes, Michael, 27 Sep** — it is now the standard
for a portrait picture (Story-Pattern, the template's comment). Also 27 Sep: `figure.poem` (a poem in a
window at the More text's 17 px, the window as narrow as its longest line, a wrapped line indented) and
.tools.hang (between 990 and 1067 px, where the column has folded but the page has a margin, a short word
stays to the left of its paragraph instead of moving above it).
Also 27 Sep (`?v=2026-09-27b`, all story pages restamped): where the left column folds, a margin
picture keeps its 300 px width, centred, instead of growing to the text's width (Michael: they "go to
the middle column and get bigger"); Vermeer's opening painting is `figure.tall`, its caption at the
middle of the painting's height, and under it when *Sample colours* moves the painting down.
**`cw-panel.js`, 1 Oct 2026 (`?v=2026-10-01b` on the five pages that load it: Geometry, Multiplication, Wordplay, Time Machine, the glass bench)** — both panels took pointer capture on pointerdown over their whole surface, so a click on a word inside the info panel (Play, the arrows, Start over) was delivered to the panel and never to the word; Michael found it on his first look at the module and it was there on the committed Geometry too. Now a press is not yet a drag: capture waits for the pointer to move four pixels, a slider keeps its own pointer, and nothing is prevented (the panel's user-select and touch-action already stop selection and scrolling). The choice panel got the same rule, one rule in one file. **`glass.js` (1 Oct 2026)** — **Glass Geometry as a shelf module**, served to stories as the map and the sampler are (Rulings-Sept-2026, *A lab is a place*, *Capability levels*; the prompt, `CWVault/claude/Prompt-Extract-Glass-Module.md`): `cwGlass(host, { level, open, palette, base })` → `{ el, level, replay(), focus(), resize(), destroy() }`. Extracted whole from `active/glass-geometry.html`, which is now a thin page over it; the lab's 4,600 lines of script moved into the factory unchanged in behaviour, which makes every one of its 264 top-level declarations per-instance. What was scoped: the CSS (every rule under `.cw-glass`, every `#id` a `.g-id` class looked up from the host, the column's words from `css/htw.css` carried as a scoped copy so the module needs no stylesheet — Wordplay still loads the file); the 18 fixed positions, now absolute inside the host, which fills the viewport on the standalone page so nothing visible changed there and in a story page nothing floats over the column (the one design decision, taken as the prompt said); the shared info and choice panels, which build themselves fixed on the body and are adopted into the host (the choice panel re-centred on the host each time it opens; `cw-panel.js` untouched); the eight window-size reads, now the host's size, with a ResizeObserver on the host beside the window's resize; the drags bound on the document, recorded so `destroy()` removes them; the keys (Cmd-S, Cmd-O), bound on the focusable host so they fire only in the lab last touched; the fetches, resolved from the script's own address (`base` overrides). **Levels:** `circles` (the straightedge gesture is absent, not greyed, and nothing says so) and `both` (the lab as it always was); `lines`, `grid`, `rectangles`, `regions`, `plots` are named, not built, and are served as `both` with a console warning, as is an unknown name. A level is a floor, not a ceiling, but nothing in the browser records what she has earned (only her library, the replay speed and the How-this-works flags), so the level asked for is the level served. `open` names a library construction to have ready behind the story's own word; `replay()` plays it through the same guard as Open. Her library keeps its keys (`cw-cx-index`, `cw-cx-<time>`, `cw-cx-builtin-png-v2-*`, `cw-replay-duration`, `cw-htw-geometry-v1*`), so a construction saved before the extraction opens after it (checked: one saved by the committed page, opened by the module). Two instances on a page share the library and nothing else (checked on the bench). Loaded with a version query by `active/glass-geometry.html` and `experiments/glass-module-bench.html`. **The Wright window, 19 Oct 2026 (`?v=2026-10-19c` on the four pages that load it; Michael's brief, `CWVault/claude/Prompt-Build-Geo-2-Glass-Wright-Window.md`; the board is `experiments/geo-2-glass-wright-window.html`):** the window profile's third level, `cwGlass(host, { app: 'window', level: 'wright' })`, built inside the module rather than beside it (the column, the palette, Glass only, Save, Share, the demo replay and the plane are all the module's, and nothing of it is exposed for a module beside it to borrow); everything it changes is behind one flag, `WRIGHT`, or behind `FRAMED` (`BOARD || WRIGHT`) where the two framed boards share a rule — the library's level tag and `entryFits`, the crop of the postcard, its preview and the thumbnail to the frame, two-finger and trackpad panning, the home view, the Demo list's filter, *Show lines* — so Stained Glass Circles, the lines board and the lab are untouched (checked: all three load clean with their own demos listed). **The model is its own:** the frame `{ left, bottom, width, height }` in whole steps (`wrFrame`), the panes it is divided into (`wrPanes`, rectangles in units) and the cuts that divided them (`wrCuts`); the lab's points, lines and circles stay empty. **The log:** the init op carries `wright: { unit, left, bottom, width, height }` (the unit 56 world units; 10 by 10 at left −5, bottom −5); a `resize` op per drag of a side, the whole frame after it, so Undo steps back one resize (the lines board rewrote its init op in place; here a resize is hers to take back); a `cut` op per line pulled, `{ pane: { x0, y0, x1, y1 }, dir: 'h' | 'v', at }`, the pane it crosses and where it settled, in units; and the lab's own fill ops carrying `rect`, the pane's rectangle, in place of vertices — `expandFillToPolygon` and `fillPanes` read it, so every reader of a fill (the renderer, the postcard, its preview, the thumbnail, the hit test, the area) works unchanged. Replay (`wrReplayOp`) rebuilds panes and cuts in order; a cut whose pane is not there, or has no room, is nothing; **a cut through a pane that holds glass cuts the glass with it** (the fill gives way to two, named `<id>/a` and `<id>/b`, so a later repaint or dissolve of a half replays the same); before the first line a resize carries the one pane's glass with the frame. `computeStepGroups` counts a cut and a resize as visible steps, so the demo plays them one by one. **Resizing against pulling:** both begin at a side, so they are told apart by where the press lands — a handle 28 px outside each side's middle (a copper dot with a halo, hit within 18 px) resizes, the side moved keeping the handle under the hand and the opposite side staying, in whole steps from 1 to 20; the side itself, or any line already drawn, pulls a line. The handles are drawn until the frame locks at her first cut (`wrLocked`), and while one is dragged it alone is drawn. **The pull** (`wrDown`, `wrMove`, `wrUp`): the nearest edge within the line's hit radius (`wrEdgeAt`: the four sides and every cut, as segments); the pane is the one on the side of the edge the hand is on, at the press's position along it, re-read as the hand crosses back, so an inside line between two panes goes into whichever she drags toward and a side of the frame only inward; `at` is the hand's coordinate rounded to a whole step and held one step inside the pane's own edges, null where the pane is one step across; the release appends the cut, or nothing. Readouts while she drags, in the circle measure's style and gone on release: a resize shows width above the top, height beside the right (past the handle), area inside; a pull shows the settled line at half strength, its length beside its middle, and in each of the two panes it is making their size (*4 by 6*) and area, the two lines of text folding into one, or vanishing, where the pane is too small for them. **Drawn (`wrRender`):** every cut and the frame in lead from the first (there is no scaffolding on this board, every line is one she chose; of the two the brief offered, "always"); unless Glass only, the numbers at each whole step along the bottom and up the left, no axis lines, thinned to every second or fifth where a step is under 16 or 8 px, the last always drawn. **Colour:** a tap on a pane (`wrTap`, which `windowTap` hands to) lays the chosen colour, clear glass with none, repaints a pane that has glass (the same colour again is no op), and the first chip dissolves it; a tap on empty board is nothing (Undo is the word). **The totals** (`wrUpdateTotals`; a `g-wr-totals` line under the drawing area, right of the column, hidden in Glass only): a swatch and the area of each colour in use in the order it came, *empty n* for the panes with no glass, *= n* the frame's area, which they add up to; built from nodes, since a colour string comes from a saved or shared file. **Panning:** two fingers pan and pinch, the trackpad's scroll pans, a mouse drag on the board outside the frame pans, one finger outside the frame does nothing. **How this works:** *Frame*, *Lines*, *Colors* (`wr-frame`, `wr-lines`, `wr-color`), plain words for Michael to rewrite; the Frame tip fades at the first cut, Lines at the second, Colors at the second repaint. **The demo:** *Wright* (`models/logs/geo_wright.json`, 17 ops: ten cuts that leave eleven panes — a 7 by 7, two 8 by 1 strips, a 1 by 7 and a 2 by 5, two 2 by 2 and two 1 by 1 squares, a 2 by 1 and a 6 by 1 — then two squares in amber, two in red and the upright strip in cobalt, then Glass only), written by `tools/glass-wright-constructions.js` through `tools/glass-log.js`, which now takes `create({ wright: true })`, `resize()`, `cut(x, y, dir, at)` and `wrPane(x, y, colour)` and runs the board's own model, so a cut with no room throws there and not in the browser; listed in `models/constructions.json` with `level: 'wright'`. **Found on the way, fixed for every mount:** the built-ins' preview pass saved the view while the host still had no size (a pane still opening) and restored a zoom of 0, which the plane's clamp made 0.05 — the board opened as a thumbnail on its first load in the pane; the pass now goes home instead when the saved zoom is 0. `root._glass` adds `panes()` and `cuts()`. Not seen on the iPad or in Safari; full screen not seen working in the pane. **The lines board revised, 18 Oct 2026 (`?v=2026-10-18` on the three pages that load it; Michael's revision brief after his first try, `CWVault/claude/Prompt-Revise-Geo-2-Glass-Lines-01.md`):** five changes, all behind `BOARD` or a new mount option, so Stained Glass Circles and the lab are untouched (checked: both load clean, Top plays with its glass and lead). **No circles:** `LEVELS.lines` has `circle: false`; a drag from a dot is nothing here; How this works lists *Lines* and *Colors*; the hidden-crossings work of 17 Oct is removed (`regX` is as it was). **Full screen** is a mount option, `fullscreen: true`: where an element may go full screen (Mac, iPad; not iPhone Safari), her first touch on the board is spent on asking for it — the request goes on the release, which is the gesture browsers count — and a small *Exit* word at the bottom right, present only while full screen, or the Escape key, brings the page back; on `fullscreenchange` the canvas is resized and the view re-homed while nothing has been made; a refusal is a console warning and nothing more. *Not seen working in the desktop app's browser pane, which refused the request without a reason; to be seen on the Mac and the iPad.* **Sheets:** a fill op may carry `panes: [{ vertices, edges }, …]` in place of one pane — a sheet. Every reader of a fill goes through `fillPanes`, `fillPolygons`, `fillArea`, `fillBoundary` and `strokeFillLead` (the renderer, the postcard, its preview, the library thumbnail, the hit test, `fillWithFace`), so a sheet draws as the union of its panes and its lead runs round the outside alone: an edge (a pair of point ids) that two of its panes share is inside the sheet and is not lead, while the same line is still lead where it bounds the sheet or another fill, and still construction everywhere. On replay a sheet takes its panes from whatever glass held them — an older fill loses those panes, and one left with none is gone — so the record is one op per drag and Undo takes the whole drag back. A tap on a sheet speaks to the whole sheet (recolour, or the clear chip dissolves it, which breaks it back into its panes); a tap on a bare pane is one pane with lead round it, as before. **The drag:** a press inside the frame waits (`paintPending`); moved past the tap threshold it becomes `paint`, which walks the finger's path in six-pixel steps and gathers the pane around each step once (`paintAlong`, by `findFaceAround`; a step already inside a gathered pane is skipped), drawn lightly as it grows; the release joins two or more into one sheet, or treats one as a tap (`commitPaint`). **Panning:** two fingers pan as well as pinch (`pinchBaseMid`, `pinchBasePan`); the trackpad's two-finger scroll pans (a wheel without ctrl), a pinch zooms (Safari's gesture, Chrome's ctrl-wheel); with a mouse a drag outside the frame pans, as before; a one-finger drag inside the frame is the glass. **Also:** the board re-homes its view after a change of the host's size while nothing has been made (the host's size can shift as the page settles); `root._glass` reads the view, the frame, the log and the fills for a session checking the board in a browser. **Halves** is rewritten (20 ops): the thirteen lines, then the four quarters as four sheets of 11, 8, 7 and 5 panes in cobalt and amber, then *Glass only*, so the demo ends on a clean four-pane window; `tools/glass-log.js` gained `sheet(spots, colour)` and `glassOnly()`.  **The lines level, 17 Oct 2026 (`?v=2026-10-17` on the three pages that load it; Michael's brief, `CWVault/claude/Prompt-Build-Glass-Lines.md`; the lines board is `experiments/geo-2-glass-lines.html`):** the window profile takes a level of its own, `cwGlass(host, { app: 'window', level: 'lines' })`; `circles` stays its default, so Stained Glass Circles and the lab are untouched (checked: both load clean, the Rose plays, Open lists what it did). `LEVELS.lines` is built — lines and circles, tap to fill, the measure, How this works *Lines*, *Circles*, *Colors* — and everything the board changes is behind one flag, `BOARD`; asked for by any other mount, `lines` is reported on the console and served as `both`, as before. **The frame:** the init op carries `frame: { unit, left, bottom, width, height }` instead of two seeds (the unit 240 world units, a fifth more than the lab's 0-to-1 distance, so the frame fills about a third of the box; the sizes in the board's own unit); replay makes its corners points `fr:bl`, `fr:br`, `fr:tr`, `fr:tl`, drawn like 0 and 1, and its sides lines at the indices −1 to −4, below the log's own, so her lines cross them and mint dots exactly as they cross each other; the plane counts from the bottom-left corner. **Resizing:** before her first line (a circle locks it too), a press on a side drags it, the opposite side staying; it is the *size* that snaps to tenths (the frame opens at bottom −0.75, so snapping the sides would move the still one); the init op is rewritten in place, as a note's drag rewrites its op, so the record holds the final frame, a replay opens on it, and Undo does not step back through resizes; while she drags, width, height, diagonal and area are drawn in the circle measure's style, exact where exact (tenths, and an area to hundredths), ≈ to two places where not. **The free point:** `{ op: 'free_point', u, v }`, hundredths of a unit from the origin; a tap on empty board outside the frame places it once (`free:0`, drawn like a corner); a drag moves it while no line or circle uses it, rewriting the op in place; it cannot enter the frame, and a resize that would swallow it stops short. **Lines** draw twice: faint (0.4) everywhere, then full clipped to the frame, the frame's own rectangle once more at 1 px. **Hidden vertices:** on the board every crossing a circle makes (`lc:`, `cc:`) is a point of type `hidden` — in the arrangement, so `findFaceAround` sees the pane a circle cuts in two, but not drawn, not hit, not snapped to; a line drawn later through one brings it into view as a dot. **Glass** only inside the frame (`windowTap` returns false outside); a tap on empty board never undoes here (Undo is the word); outside the frame with no free point yet it places one. **Glass only** draws the frame in lead; **Share** and its preview crop to the frame (a 4% margin) and lead it; the library thumbnail is the window alone. **The library:** a design saved on the board carries `level: 'lines'` (in the entry, the index and the shared file) and only the board lists it; every other mount lists the rest (`entryFits`), since a record that opens on a frame would show no 0 and 1 elsewhere, and the one library is shared. **Demos:** the Demo list offers constructions whose `level` is the board's; `models/constructions.json` entries may carry `level`, and the picker's standard set and the preview pass skip another level's. The first is *Halves* (`models/logs/geo_halves.json`, 46 ops: the free point at (−1.6, 1.3), thirteen lines, thirty-one panes coloured by quarter in Chartres), written by `tools/glass-lines-constructions.js` through `tools/glass-log.js`, which now takes `create({ board: true })`, `free(u, v)` and `pane(x, y, colour)`, and stubs `APP`, `BOARD`, `showGlass` and `homeView` (it had thrown on `APP` since 8 Oct; `tools/glass-face-tests.js` passes again). **The home view** on the board puts the frame under the middle of the drawing box rather than the canvas (`homePan`), and Reset view measures from there. New child-facing strings, placeholders for Michael's rewrite: the three tips, *Colors*, *Show lines*.  **The window profile, 7 Oct 2026 (`?v=2026-10-07` on the four pages; Michael's prompt of 7 Oct, built as a profile of the one module rather than the new file it asked for, so the main lab is untouched):** `cwGlass(host, { app: 'window' })` is the lab seen entirely as a tool for stained-glass designs made of circles. Level `circles`, tap to fill, no measure; a tap inside a shape with no colour chosen fills it pale green (Michael's new rule, to try); the palette's first chip takes a pane's colour away, lead and all (a dissolve); the column is *How this works* (Circles, Color), *Glass only · Undo*, *New Open Save*, *Share*, a small right-set *Reset view* present only while the view is away from home with its space always kept, and *Demo*, the standard set this level can make in two columns up to eight (the Rose for now). A demo plays as it loads; its name again plays it from the start; her first mark during one ends it there and what has played is hers. *Save* keeps her own file: the first save asks a name, after that it quietly overwrites; a demo or anything started from one always asks a new name. *Open* lists only her designs and is present only when she has some. *Glass only* ↔ *Show circles* (Michael, 7 Oct: *Glass only* in place of *Just the glass* for this profile; the lab's *Color* spelling kept). New strings for the voice pass: *Glass only*, *Show circles*, *Undo*, *Reset view*, *Demo*. **Michael's rulings on the window profile, 8 Oct 2026 (`?v=2026-10-08` on the four pages and the experiments index):** the nine items of 7 Oct answered — the remove chip kept, both demo taps kept, no Bird until he saves one, the counts his, the slips corrected, the new strings fine, the phone width left (geometry on a phone is probably not practical), the stamps bumped, sound not raised. Five rules of the board, all behind `APP`: **colour goes to the smallest shape enclosing the tap, whatever was coloured before** (`windowTap`, by `findFaceAround`: a circle drawn across a coloured pane changes the pane's shape; a shape with glass of its own is repainted; a shape inside older glass gets glass of its own on top, the record's compositing doing the rest). **Remove takes glass away the same way, to the edges of the shape:** a shape with its own glass is dissolved; a shape inside older glass gets a pane of the board's own parchment with lead round it, so the glass under it is gone to the shape's edges and the fill op, the renderer, the postcard and the harness are unchanged; a remove tap with nothing under it does nothing, and never undoes. **A gesture starts only inside the drawing area**, a box inside the workspace drawn with the column's own line (`drawingBox`, 12 px in from the column and the edges, 32 px from the right); the column takes its own pointer events now, so a drag that starts over it draws nothing, and the strip at the right (`g-scroll-margin`) and the column are `touch-action: pan-y`, so a finger there scrolls the page. **The palette window's header is a strip tall enough to take hold of** (42 px, tinted; the lab's header is a line of text). **Arcs do not respond to a tap:** at tap-to-fill `onDown` already started nothing on an edge (2 Oct), but the release still emphasized it and laid lead; the release now does nothing at tap-to-fill, which touches `glass-circles.html` too and not the main lab. **Michael's first try, 8 Oct, later (`?v=2026-10-08b`):** he saved, pressed New, and 0 and 1 were gone, the Rose playing unseen — `replayLog` never reset *Glass only*, so a viewing from the last log carried into New and into a demo. In the window profile a replay now starts with the glass view off and the log says the rest; the main lab has the same habit and keeps it until Michael rules. (New absent on an empty board is the rule, not a loss: an empty board shows only Open.) **Michael's third look, 2 Oct (`?v=2026-10-02d`):** **Share is a word of its own** in the column, two lines under *Just the glass*, present only when there is something to send; it opens the postcard's preview and note box and OK sends it (the share sheet, or a download where there is none). *Postcard* left the Save panel, which is now *Save construction* and *Full sheet*. **Save construction** keeps the construction in the library and says so, then offers — only where a share sheet exists — *Share the file* (someone can drop it on their own window to open it) or *Not now*; the sheet no longer opens by itself unexplained. **Just the glass takes colour and nothing else:** a tap on glass with a colour chosen colours it; any other tap pans; no line starts, no lead is laid, no note, no undo. **Previews** are drawn from the construction's lines and circles when it has no glass (the Rose; anything she saves before leading it), and the built-ins' preview cache is keyed by the log's length as well as its name, after four previews stayed blank in Michael's browser from a stale log. **The data files are fetched with `cache: 'no-cache'`** — the site's `_headers` already revalidates everything, but Safari kept a local server's old `geo_squares_nested.json` and showed Michael the March vesica under the name Square. Four new child-facing strings for the voice pass: *Share* (the column word), *Share the file — someone can drop it on their own window to open it*, *Not now — it is in your library*. **The standard set, 2 Oct 2026 (`?v=2026-10-02b`):** Michael's list, nine constructions in the geometry spine's order, each ending in glass so a replay has somewhere to arrive, written as gestures by `tools/glass-constructions.js` through `tools/glass-log.js` — a harness that lifts the lab's own geometry code out of this file (the operation log, the helpers, fills and region detection; no DOM) and runs it in Node with stubs, so every id in a log is the lab's own and a log written there replays exactly as one the child drew. The nine, in `models/logs/`: Rose (`geo_rose.json`, the compass alone, no glass: the lead and glass are hers in The Glass Rose) · Equilateral Triangle (`geo_nested_triangle.json`, I.1) · Hexagon (`geo_hexagon_triangle.json`, IV.15 by the rose) · Perpendicular Bisector (`geo_bisector.json`, I.10, the vesica in four) · Square (`geo_squares_nested.json`, I.46 with I.11 for the right angles; file name kept) · Hexagram (`geo_hexagram.json`) · Pentagon (`geo_pentagon.json`, IV.11 by Richmond's half-radius construction) · Pentagram, nested (`geo_pentagram.json`, the pentagon's diagonals, then the inner pentagon's — eleven pieces of glass, the pattern going on as she zooms) · Pythagoras (`geo_pythagoras.json`, I.47 on a 30-60-90 triangle, squares on the three sides, no letters and no inner grids). `models/constructions.json` lists them in that order; the picker shows two sets, *My constructions* above *Standard constructions* (Michael's words, 2 Oct), a heading present only when its set has something in it. **Michael's own designs join the set at the end (9 Oct 2026):** Top (`geo_top.json`), saved from the window profile and shared as a file, his log as Save wrote it with the lab's own ids, listed under `_builtin_top` so the Demo list of Stained Glass Circles and the picker find it; it plays through to the finished glass (checked). Penguin to follow when the file reaches the disk. **Michael's second look, 2 Oct (`?v=2026-10-02`, both pages restamped):** the Equilateral Triangle's log stopped at the lead and never recorded the glass, so its replay ended with lead and no fill — the fill and the lead's lifting are appended, as the lab records them when a loop closes; the Hexagon's log drew a vesica with two triangles in it (March), and is rewritten as Euclid IV.15 by the rose's seven circles, the six sides, lead and glass (`models/logs/geo_hexagon_triangle.json`, file name kept so the manifest and the preview key stay put); the picker's preview cache key is `v3`, so previews drawn before the logs had glass regenerate. Nested Squares is the same March vesica with the two triangles and is not squares either — left for the canonical set Michael asked for (board). **Michael's first look, 1 Oct night, folded in:** the column is 160 wide (it was 220, sized for the palette that no longer lives in it); the palette window is 160 wide, its chips a third narrower; the palettes picker shows its fifteen at half size, 100 px thumbs in a 3 × 100 grid, and the window is measured rather than assumed 660 wide; *Save construction* keeps the construction in the browser and offers the share sheet where there is one (Mail among its doors on an iPad) and **never writes a file to the disk** — the download fallback is gone; Remember and its hint are not on screen while `CW.flags.maya` is false (Rulings, the Maya flag). **The circles level is Glass 1: Circles**, Michael's name: its column is *How this works* → *Circles*, *Color*; *New Open Save*; *Just the glass* ↔ *Show lines*; no *Cutting Shapes*, *Hiding Lines* or *Show map*. The *Circles* stage's words are the construction stage's with the lines taken out, nothing added (voice gate: *All your beautiful patterns begin with circles and two points. · To make a circle, tap a point, then drag to another. · Where circles intersect, new points appear. · Use those to make more circles. · Tap any empty space to undo.*); it has its own id and seen-flag so `text/geometry-v1.json`'s copy does not overwrite it. The level's `htw`, `map` and `madeWord` fields in `LEVELS` say which items a level serves; the column's items are rebuilt from them at mount. One consequence of ids becoming classes, found here: an id used to outrank any class rule, so the palette window's width beat `.workspace-tool`'s 188 px minimum; as class rules of equal weight the later one won, and the palette rule now carries one more class to stay in front — a thing to check whenever a rule in this file stops winning. **Found in the extraction:** Play, the arrows and Start over in the replay panel did not take a click, on the committed page as on the module — fixed the same night in `cw-panel.js` (below); the built-ins' picker thumbnails are blank parchment, because the preview is drawn from fills alone and the built-in logs have none, and the SVG thumbnail is only used when no preview exists; `#sound-permission` is markup with no script; the model tool's choice of picker is reachable only from a panel nothing summons. **`sampler.js` (21 Sep 2026)** — the magnifier and the colour sampler for any picture, `cwSampler(frame, anchors, opts)` → `{ arm, fit, drop, repaint }`; the Colour and Pixels shelf's first tool (Ruling-Labs-and-the-Plane, proposed). Pulled out of the Hokusai page, which still carries its own inline copy until it is converted to *Hokusai's World*. The page gives it the picture's own colour anchors (`{rgb, m, name, chem}`, measured off that scan) and wires its own words and readout; the script owns the gestures — tap puts the magnifier there wherever the tap lands (on the magnifier or off it), a drag that starts on the magnifier slides it (the circle alone is `touch-action: none`, so a finger elsewhere still scrolls the page), pinch or ctrl-wheel zooms to 6×, one finger pans once zoomed. Two anchors of one material are never offered as a choice; two of different materials within ΔE 4.5 are named together. Loaded with a version query by `experiments/vermeer-girl-with-a-pearl-earring.html`. **`timeline.js` (21 Sep 2026)** — a timeline over a map, *‹Name›'s World*, per `CWVault/claude/Spec-Timeline-and-Map.md`: `cwTimeline(svg, o)` for the two-sided line alone and `cwWorld(host, data)` for the whole pair — the line, the map (through `map.js`, not a second map engine), far-away cards and the panel. The person's events above the line in ink, the world's below in slate, the focus in copper, the selection in vermilion on both; labels pack into the nearest free row; nearest-mark picking at 20 px for a mouse and 32 for a finger, a label scoring ten worse than a dot; tapping a place lists all its events, oldest first; tapping what is selected or empty ground clears; a route draws only while its own event alone is selected; a far place is a card on the side where it lies (under the map on a phone, where over it the card hid the places that matter), and tapping it opens the world map in `cwMapWindow`. 22 Sep 2026: a `spread` place is one card standing for several towns (Europe in *Hokusai's World*) — its window shows the towns rather than a dot of its own, and tapping the card lists all its events; year labels thin to every twenty when ten would crowd; two dots that would sit on top of each other part, the person's above the line and the world's below. Widths come from `getBoundingClientRect`, per the spec's warning. The spec named `experiments/maps/timeline.js`; it is in `js/` beside `map.js` so a story can be hung without its path breaking. First used by `experiments/vermeer-girl-with-a-pearl-earring.html`; the Frankenstein bench and the Hokusai conversion are still to come. **27 Sep 2026, After the Ice** (`?v=2026-09-27-ati` on `experiments/after-the-ice.html` only; the story pages keep their query and draw byte-identical timelines, checked): all opt-in, so a story that says none of it is unchanged — `line: { rows, ladder, yearText, stretch }` caps the label rows a side (a label with no room is dropped and its dot stays tappable; heavier `weight` first, then the `kind` scarcest among labels already placed, the selection always labelled), puts ticks and year labels on the plane's 1–5–10 ladder so they relabel as the span changes, and draws an uncertain date (`precision` decade, century, millennium) as a soft stretch under its dot; `windowed: true` keeps only events inside `from..to` on the line and the map, a place standing on the map while one of its events is on the line and weighing what its heaviest there weighs; `onPick(id)` hears every selection; `cwWorld` returns `span(from, to)` and `only(ids | null)`, the second a filter held until cleared, and an event that leaves the line is let go. `cw-flags.js` (15 Sep 2026) — feature flags, `CW.flags = { maya: false }`, loaded first on every `active/` page with a version query; the Maya flag is all it holds, because nothing else about Maya exists yet, and Remember on story pages reads it (visible always with Maya; fades in as the text's reference nears without her). **`cw-number.js` — how a number is written, everywhere** (extracted
2 Sep 2026 on Michael's instruction that the benches and labs all write numbers
the same way; the third shared file, and the first added since Phase 4). Until
it existed there were four dialects: plane.js grouped thousands for tick labels,
the Multiply bench had its own decimal trimmer derived from that, the Ruling
bench had its own stacked fractions, and Glass Multiplication wrote `String(n)`
on a pane with no grouping at all. It gathers the rules already settled
elsewhere and cites them — stacked fractions never slashes (walk step 3), never
more precision than the act showed (Controls-Aug12 §6), trimmed and grouped
(plane.js's own labels), and **the math axis**: every term on a line sits on the
line where a fraction bar and the middles of × = − live, which is not the
baseline. It serves both the DOM (`CW.num.html`, and a stylesheet it injects
itself so markup cannot be adopted without the alignment) and canvas
(`CW.num.draw` / `drawText` / `measure`, where the y passed is always the axis).
**Load it before `plane.js`**, which uses it. Adopting it re-rendered nothing
except one fix, verified across 480 000 label values: sub-unit lattice steps
used to skip thousands grouping, so at a step of 0.5 the label at 1000 read
`1000` while at a step of 1 it read `1 000`; both group now.
`plane.js` — the coordinate space both labs stand on (view state,
transforms, one zoom clamp, the ambient lattice, the pixel floor); extracted
in Phase 4 so the labs cannot drift apart. Its tick labels were the seed of
`cw-number.js` and now come back from it. `cw-panel.js` — the canvas panels
as components: the info window (draggable, closable, fading — Geometry's
tip-window pattern; used by Multiplication's number description) and, since
the controls build (13 Aug), the **choice panel** — an occasional act's
outcomes as words with recipe lines, taking one choice and fading; used by
both labs for Save, and by Geometry for the WIP guard and replay Cancel. Since 29 Sep 2026 it also holds
`CW.setWordPresent` — a column word present only when it can act, fading in and out and giving
its space back — lifted verbatim from Geometry so Wordplay's commands behave as Geometry's do;
Geometry's own `setWordPresent` now calls it. Both labs load it at `?v=2026-09-29`; Wordplay too, for
the info window (its Compose and Save and Share panels) and the fading words.

**`art/` `models/` `stories/` `text/`** — assets, at the root of this folder.
Pages in `active/` and `experiments/` reach them with `../` —
`../art/palette/palettes.json`, `../models/logs/geo_hexagon_triangle.json`.
A page that moves between folders must have those paths checked.
`models/logs/theo_*.json` (5 Nov 2026) are the six demos of Glass 900 years ago, written by
`tools/glass-demos-theophilus.js` and offered on the board `theophilus` alone (`board` in `models/constructions.json`).

**The shape of `art/` (26 Sep 2026).** It was one flat folder of about seventy files until
the Frankenstein pictures arrived; `tools/reorganise-art.py` moved it into folders by kind
and by story and rewrote every reference (the script prints its plan without `--apply`).

```
art/
  icons/            every *-icon-256.png and *-icon-256.svg (the browser-tab icons)
  gallery/          every *-gallery.jpg and *-gallery.png (the pictures hung on the wall)
  maps/             the base pictures for maps, as before
  palette/          the sixteen paintings from March that palettes.json was made from, and palettes.json;
                    since 30 Oct 2026 the three Gaudí photographs the palettes of twelve were drawn from (glass-gaudi-*.png)
  stories/<slug>/   everything else, by the story page that names it
  shared/           a picture named by more than one story (none yet)
```

Story folders: `vermeer`, `hokusai`, `van-gogh`, `necker`, `three-at-a-glance`, `frankenstein`
(its pictures arrived before its page). Which story a picture belongs to is decided by
which page names it, not by its name: `brain-cutaway.jpg` and `brain-outside.jpg` are in
`stories/necker/` because Professor Necker's Drawing is the page that shows them. The
palette paintings took plain names as they moved (`Vermeer Girl with Perl Earring.jpeg` is
`palette/vermeer-girl-with-a-pearl-earring.jpg`); Glass Geometry's palette picker builds
their path from `palettes.json`'s `source` as `../art/palette/<source>`. One file is still
loose at the top: `crystal-fluorite.jpg`, which the Necker story names in its frontmatter
but its page does not show. `art/_incoming/` is an empty drop folder.
`stories/gallery.json` — **what hangs in the gallery** (20 Sep 2026; `CWVault/20-SPECS/Spec-Gallery.md`):
a plain array, one entry per work, `{slug, title, href, picture, frame, frameWidth, size}`
(`icon` was the field's name until 21 Sep and the page still reads it), hrefs and pictures
relative to the site root. **A picture hangs whole, at its own proportions** (21 Sep): the two
paintings point at their `-gallery.jpg` files, large; the three drawn marks are square and hang
as they are. `index.html` and `saved.html` read it; nothing else does.
Adding a story to the gallery is adding its line here (Publishing-a-Story, stage 4), no other
edit. Three works today: The Man Who Learned Without Knowing (the star SVG, copper, medium),
Three at a Glance (the three dots SVG, near-black, small), About Your Brain (the watercolour
PNG, warm grey, medium), and since later the same day Glass Geometry, **titled *Stained Glass* on the wall since 22 Sep**
(deep blue frame 14 px, large — the labs hang large; `art/gallery/glass-geometry-gallery.jpg`, since
22 Sep one of its own constructions, whole), then Hokusai: The Great Wave (20 Sep; since 21 Sep the whole print
`art/gallery/hokusai-the-great-wave-gallery.jpg`, large, in the print's deepest blue `#2e4a63`). Frame colours are the salon mock's; no story
frontmatter declared one. **Left out for want of an icon:** Glass Multiplication (no icon yet;
the check has warned since 15 Sep) and The Necker Cube. The lab is reachable from `labs.html`;
the Necker Cube from the experiments index.
`stories/after-the-ice-events.json` — **RETIRED 16 Nov 2026** on Michael's ruling of 15 Nov ("The after the ice can go"): now `../outdated-files/after-the-ice-events-retired-2026-11-16.json`, still read by `tools/deep-events-from-vault.py`. As it was: After the Ice's own events and places (27 Sep 2026),
written from the September `stories/events.json`, which it replaced (removed the same day; its
only reader, `experiments/timeline-bench.html`, was repointed). The same 65 world events and
25 lead-up events (each tagged `leadup` with the destination it came from), `year` now the
astronomer's year — the September after-the-ice year minus 10 000, exactly, so every BC year is
one earlier than the true astronomer's year (the file's `_about` says so; Michael to rule) —
plus `precision` (exact, year, decade, century, millennium), `kind` (closed: sky, earth, crop,
craft, object, place, person, text), a provisional `weight`, `place` as an id, `same` on the 11
records that are one happening with another (8 with the shared list: Tambora, Frankenstein,
Faraday, Galvani, Volta, Aldini, photography, the Eiffel Tower; 3 within the file), and
`guessed` naming the fields that are judgements. Its own 60 places in a `places` block, not in
`places.json`. **28 Sep (Michael): the true astronomer's year** — 500 BC is −499 — so the 47 BC
records moved one year later (Socrates −469, Thales −584); the ice stays at −10 000, After the
Ice's year 0 by definition. A holding place: the survivors join the shared list by copying, and it goes.
Blurbs are still unsourced first drafts; images unfilled.
`art/icons/after-the-ice-icon-a-256.png` and `-b-256.png` (28 Sep 2026) — **RETIRED 16 Nov 2026** on Michael's ruling of 15 Nov ("The after the ice can go"): all four files now in `../outdated-files/` with `-retired-2026-11-16` in their names. As they were: two candidates for After the
Ice, SVG beside each PNG, drawn in the house line on parchment: (a) the line in Payne's grey with a
copper dot on it, (b) the line with the pale blue window on it. (a) is the page's tab icon and, since 28 Sep, its gallery picture (Michael: pick one, hang it). PNGs drawn with PIL at four times the size and reduced, since no SVG renderer is installed.
`art/icons/brain-icon-256.png` — the watercolour brain at 256 px (13 Sep 2026), the main
index's icon for About Your Brain; the first icon-as-link on the site. The page's own tab
icon reads the same file (Safari on iPad ignores data-URI favicons, tested 13 Sep, so
the page points here rather than carrying the icon inline).
`art/icons/star-icon-256.svg` — the star with a copper dot (14 Sep 2026), the main index's
icon for The Man Who Learned Without Knowing; the second icon-as-link.
`art/icons/star-icon-256.png` — the same star rasterized (15 Sep), the story's tab and
home-screen icon, because Safari wants a PNG there.
`art/icons/three-dots-icon-256.png` — three ink dots in a loose scatter on cream, one copper
(16 Sep 2026), from *Three at a Glance*'s frontmatter; the story's tab and home-screen icon.
`art/icons/three-dots-icon-256.svg` is the same mark as vector, the main index's tile for the story
since it was hung on 16 Sep (the star's pattern).
`art/icons/two-eyes-icon-256.png` — the two-eyed creature of *Two eyes, two oars* on dark water, heading for the light, its wires crossed (12 Nov 2026); the tab and home-screen icon of `experiments/two-eyes.html` and `experiments/pond.html`. Drawn with PIL at four times the size and reduced, in the page's own colours; a placeholder until Michael names another.
`art/icons/geometry-icon-256.png` — **Glass Geometry's tab icon** (20 Sep 2026; recut 22 Sep): the
central 1158 px square of the same construction that hangs as `glass-geometry-gallery.jpg`,
resized to 256, so the tab and the wall show one work. The 20 Sep cut was from the
Abstraction 1 postcard.
`art/stories/van-gogh/van-gogh-starry-night.jpg` — Vincent van Gogh, *The Starry Night*, 1889 (23 Sep 2026).
MoMA, New York, 472.1941; the Google Art Project scan as published on Wikimedia Commons, public
domain; 1800 × 1425. The painting on `active/van-gogh-starry-night.html`; the sampler reads its
pixels, so it must be served same-origin.
`art/gallery/van-gogh-starry-night-gallery.jpg` — the same painting whole for the gallery, 600 × 475.
`art/icons/van-gogh-icon-256.png` — the story's tab icon, a square detail of the painting.
`art/stories/van-gogh/hiroshige-sudden-shower.jpg` — Utagawa Hiroshige, *Sudden Shower over Shin-Ōhashi Bridge
and Atake*, 1857, public domain; recut 23 Sep at 1000 × 1515 (was 900 × 1364). First picture of
the Van Gogh story's stack of the prints he copied (`js/stack.js`), with these three:
`art/stories/van-gogh/van-gogh-bridge-in-the-rain.jpg` — Van Gogh, *Bridge in the Rain (after Hiroshige)*, 1887,
1000 × 1376; `art/stories/van-gogh/hiroshige-plum-park.jpg` — Hiroshige, *Plum Park in Kameido*, 1857, 1000 × 1470;
`art/stories/van-gogh/van-gogh-flowering-plum.jpg` — Van Gogh, *Flowering Plum Orchard (after Hiroshige)*, 1887,
1000 × 1192. All four public domain; the page's References credit the Van Gogh Museum's and the
Rijksmuseum's photographs. Added 23 Sep with the stack; a step whose file will not load is
dropped, so the site would have shown a shorter stack, not a broken page, had they been left out.
**Professor Necker's Drawing (25 Sep 2026)** — `art/icons/necker-cube-icon-256.png`, the tab icon, and
`art/gallery/necker-cube-gallery.png`, 600 × 600, the gallery picture: the Necker cube drawn as a mark,
twelve ink lines on parchment (the copper dot on one corner taken off 26 Sep, Michael: simply the cube). `art/stories/necker/necker-letter-1832-pp336-337.png`
— Michael's scan of the letter, pp. 336–337 of the *Philosophical Magazine*, November 1832,
opened in a window. `art/stories/necker/crystal-calcite.jpg` and `art/crystal-fluorite.jpg` — Michael's
photographs (fluorite is not on the page). From Wikimedia Commons, 1200 px on the long side,
JPEG 85: `art/stories/necker/crystal-salt.jpg` (Hans-Joachim Engelhardt, CC BY-SA 4.0),
`art/stories/necker/crystal-alum.jpg` (Maxim Bilovitskiy, CC BY-SA 3.0 EE), `art/stories/necker/crystal-diamond.jpg`
(James St. John, CC BY 2.0; 1168 px, its original size), `art/stories/necker/crystal-sugar.jpg`
(Nachovfranco, CC BY-SA 4.0). `art/stories/necker/duck-rabbit-1899.png` — Jastrow's duck and rabbit from
*Popular Science Monthly*, 1899, public domain, recoloured to ink on transparent.
`art/stories/necker/rubin-vase.svg` — a vase-or-faces after Ian Remsen's CC0 drawing, filled in the story ink.
`art/stories/necker/brain-cutaway.jpg` — About Your Brain's cutaway painting, saved as a file (1254 px) so a
story can show it without carrying the base64; `art/stories/necker/brain-outside.jpg` (26 Sep), its outside
painting the same way (886 px), for the whole brain a story shows first. Maps: `art/maps/switzerland.*`
(5.6°E–10.8°E, 45.6°N–48°N) and `art/maps/britain-and-geneva.*` (19°W–20°E, 45.2°N–58.4°N since 26 Sep, wide and shallow; it was
8°W–12°E, 44°N–59°N, portrait, and about twice too tall on an iPad),
rendered with `experiments/maps/render.py`. Full sources in the story's `images:` frontmatter.
`art/maps/france-and-the-low-countries.*`, `art/maps/france-to-the-north-sea.*` — two regions
rendered 23 Sep 2026 for the Van Gogh story, the usual three files each (picture, JSON with
contours, height grid), from `experiments/maps/render.py`.
`art/maps/london-to-bologna.*` — 14°W–27°E, 43.7°N–52.4°N, 2000 × 635 (26 Sep 2026, *Mary's World*):
cropped wide and shallow on purpose, about 3.15 to 1, so that on an iPad the timeline, the panel
under it and most of the map fit on one screen (67% of the map on a 1024 × 768 iPad in landscape,
79% at 1180 × 820, all of it in portrait). The picture, the vegetation layer, the JSON with
contours and the height grid; no ice at this scale.
**Wordplay (27–28 Sep 2026)** — `art/stories/limericks/`: eighteen of Edward Lear's own drawings, public
domain, each the drawing only (verse left off), greyscale, levels set so the paper is white, at most 1200 px
wide; the page and the postcard multiply them onto the parchment. `lear-old-man-with-a-beard.png` is the
Opening's; the other seventeen are named in `stories/limericks.json` under `picture`. Ten are from the NYPL
copy of a Warne printing of *A Book of Nonsense* (Internet Archive `bookofnonsense00lear`), eight from the
first edition of *More Nonsense*, 1872 (University of California copy, `morenonsensepict00learrich`).
Originals and sources, page by page, in `_CW/art-originals/limericks/` (`SOURCES.md`), outside git.
`art/gallery/wordplay-gallery.svg` — the gallery picture, a drawn mark, 400 × 400: five lines of Lear's
beard limerick (the Opening's, not one of the puzzles) in Georgia on parchment in the limerick's shape (long,
long, short and indented, short and indented, long), the last half typed with the cursor; chosen over plain
strokes, which read as Morse at wall size. `art/icons/wordplay-icon-256.png` — the same mark at 256 px,
drawn with PIL from the system Georgia. (Made 27 Sep as `limericks-*`; renamed with the page, never committed.)
`stories/limericks.json` — **Wordplay's pool** (28 Sep 2026): forty limericks, one record each (`id`, `lines`,
`credit`, `ease`, and where given `intro`, `swap` as two line numbers counting from 1, `picture`
from the site root). The only home of the texts: a limerick is added by adding a record, and the page
needs no change. `CWVault/claude/Limericks-Puzzle.md` keeps the decisions, sources and checks, not the words.
`art/gallery/hokusai-the-great-wave-gallery.jpg` — **the Great Wave, whole, for the gallery** (21 Sep
2026; Spec-Gallery's *A work on the wall* as changed that day: a painting or print hangs whole,
never cropped): the Met's scan `art/stories/hokusai/hokusai-great-wave.jpg` resized to 600 × 414, quality 88,
76 KB. The gallery's picture for the story; the tab icon stays the square crest crop.
`art/gallery/deep-time-gallery.png` — **Deep Time's picture on the wall (7 Oct 2026):** the earth from
space at 150 million years, Pangaea splitting, rendered from `stories/plates/continents.json` by the
file's own arithmetic (a scratch script in the session, the plate pipeline's rotation code) at 1400 px,
the globe's own colours and graticule. Not a photograph of anything; the page says what it is.
`art/gallery/glass-geometry-gallery.jpg` — **Glass Geometry's picture on the wall, hung as *Stained
Glass*** (22 Sep 2026): a construction Michael made in the lab — five circles, the vesica
in rust, the petals in blue, green and olive on the paper — whole, 600 × 515, quality 88,
19 KB, from the 1350 × 1158 render he handed over that day (not in `art/`). It replaced the
Abstraction 1 postcard of 21 Sep, which had hung with its own mount and printed title.
`art/icons/enso-icon-256.png` — **Practice's picture, for now** (20 Sep 2026): a square from
Michael's photograph of a brushed ensō on a sunlit wall, the circle centred and the stone
left out, resized to 256. Temporary on his word; the copper ensō drawn in the salon mock is
the mark the spec describes and is what this stands in for.
`art/stories/three-at-a-glance/jevons-1877.jpg` — the engraved portrait of William Stanley Jevons from *Popular Science
Monthly* volume 11, 1877 (Wikimedia Commons, `PSM V11 D660 William Stanley Jevons.jpg`, public
domain, author unknown), greyscale, resized to 760 px wide, 184 KB. Read by
`active/three-at-a-glance.html` beside the paragraph that introduces him; nothing else uses it.
`art/stories/hokusai/hokusai-great-wave.jpg` — Katsushika Hokusai, *Under the Wave off Kanagawa*, about
1830 (19 Sep 2026). The Metropolitan Museum of Art, accession JP1847, image DP141063, open
access / CC0; the museum's 3 863 px scan resized to 1 800 px wide at quality 85, 452 KB. A
strong impression with its paper margins, so the unprinted paper is part of what can be
sampled. Read by `active/hokusai-the-great-wave.html` and by nothing else; the colour
sampler reads its pixels off a canvas, which is why it must be served same-origin.
`art/icons/hokusai-icon-256.png` — the story's tab and home-screen icon (19 Sep 2026): the crest
and its claws, cut from the print at 330,150–930,750 and resized to 256 px, per the Rulings'
"a story's icon is a detail of the story itself".
`art/maps/japan.webp` — Japan, 123°E–147°E, 29°N–46°N, standard parallel 37.5, 2000 × 1786, 150 KB
(20 Sep 2026, for the Hokusai story), with `japan.json` and the unused `japan-height.png` beside
it as the other regions have. Cropped west as far as the Chinese coast for two reasons: so
Nagasaki's name is not against the picture's edge at 300 px, and so the mainland the Chinese
ships came from is on the map.
`art/stories/vermeer/vermeer-girl-pearl-earring.jpg` — Johannes Vermeer, *Girl with a Pearl Earring*, about 1665
(21 Sep 2026). Mauritshuis, The Hague, inventory 670: the museum's own scan as published on
Wikimedia Commons (public domain), taken from Commons' 1920 px rendition — Commons now serves
only its standard thumbnail widths, and 2400 px returned an error page — and resized to
1400 × 1658 at quality 86, 640 KB. The post-2018 cleaned state. Read by
`active/vermeer-girl-with-a-pearl-earring.html`; the sampler reads its pixels, so the page
must be served same-origin. The Mauritshuis's own download terms ask for non-commercial use and
the credit *Mauritshuis, The Hague*; the caption carries it.
`art/icons/vermeer-icon-256.png` — the story's icon (21 Sep 2026): eyes, lips, the blue and the pearl,
cut at 440,500–1000,1060. A crop of the pearl alone was tried first and read as a white blob
at 256 px.
`art/maps/netherlands.*` — 2.5°E–7.5°E, 50.7°N–53.7°N (21 Sep 2026, the Vermeer story's margin map).
`art/maps/lapis-road.*` — 2°W–76°E, 24°N–56°N, exaggeration 2 (21 Sep 2026): the Channel to the
Hindu Kush, so Delft, Venice and the Afghan lapis mines fit one picture. Full width in the story;
it was tried in the margin first and was a sliver.
`art/maps/north-sea.*` — 4°W–10°E, 50°N–55°N (21 Sep 2026): the first map under *Johannes Vermeer's World*;
replaced the same day by `north-sea-and-paris` and no longer used by any page.
`art/maps/japan-and-china.*` — 110°E–146°E, 20°N–42°N (22 Sep 2026): the map under *Hokusai's World* —
Edo, Nagoya, Kyoto, Nagasaki and Zhapu; the far places are cards.
`art/stories/hokusai/egyptian-blue.jpg` — a heap of Egyptian blue powder, Wikimedia Commons ("Egyptian blue.jpg"),
public domain, 456 px. Margin picture in *Hokusai: The Great Wave*, beside the Egyptian paragraph.
`art/maps/north-sea-and-paris.*` — 3°W–12°E, 48.3°N–54.6°N (21 Sep 2026): the map under
*Johannes Vermeer's World* — London, Woolsthorpe, Delft, Amsterdam, Utrecht and Paris.
`art/stories/vermeer/rembrandt-night-watch.jpg` — Rembrandt, *The Night Watch*, 1642, Rijksmuseum SK-C-5; public
domain, via Wikimedia Commons, 1200 px wide. Margin picture in the Vermeer story's *More*.
`art/stories/vermeer/leeuwenhoek-flea.jpg` — Leeuwenhoek's flea, figure 7 of the plate Wellcome Collection
M0016633 (CC BY 4.0, credit in the page's References), cropped, 900 px. Margin picture in the
Vermeer story's *More*; replaced the bacteria figures of 21 Sep, which read as too bare.
`art/stories/vermeer/vermeer-view-of-delft.jpg` — Vermeer, *View of Delft*, Mauritshuis inv. 92, public domain,
1920 px. Opens full width in the Vermeer story when the Delft map is tapped.
`art/stories/vermeer/delft-plan-blaeu-1649.jpg` — Blaeu's plan of Delft from the *Toonneel der steden*, 1649,
Atlas Van Loon copy via Commons, public domain, 2400 px (for the magnifier). With the above.
`art/icons/map-icon-256.png` — the map bench's tab icon (18 Sep 2026): a square of the world
picture, 30°W to 30°E and 25°N to 85°N, cut from `art/maps/world.webp` and quantised to 96
colours, 30 KB. Nothing drawn; the earth is the icon.
`art/maps/` — **the base pictures for maps** (18 Sep 2026; `CWVault/claude/Spec-Maps.md`):
one earth, many crops, rendered once by `experiments/maps/render.py` from ETOPO 2022 (NOAA
NCEI, ice surface, public domain) and never touched at runtime. Per region three files:
`<region>.webp` (2000 px wide, quality 85, colour is height and nothing else — the map's
own ground ramps (Spec-Maps, *The ground colours*; the colour ruling of 18 Sep), a faint
north-west shade on the land, nothing drawn on it); **the layers** (26 Sep 2026, Spec-Maps
*The ground has layers*): `<region>-ice.webp`, half the picture's width, RGBA lossless, the
ice ramp by surface height with the base's relief, opaque where ice thickness (ETOPO
surface minus bedrock) is above zero and transparent elsewhere, written only where there
is ice (today: `world`, 19 KB); `<region>-vegetation.webp`, half width, RGB lossy, one quiet
green `#66905a` mixed toward white by tree cover so that multiplied over the base white is
nothing and full cover is the green at 55 % — from the Copernicus Global Land Cover 100 m
tree-cover fraction for 2019 (Zenodo 3939050, public, 5.65 GB in `_data/`, read in a window
through rasterio), 21 KB for the world and 32 to 158 KB for a region (Switzerland is the
heaviest: woods and fields at 1 km are fine texture). The JSON's `layers` list names each
with its file, blend (`normal` for ice, `multiply` for vegetation) and whether it is on by
default (both are); `map.js` stacks them and a story can leave either off. `<region>.json`
(name, the four corners, the standard parallel, pixel width and height, the vertical
exaggeration, the picture's filename, and **the contours** — what `map.js` reads); and `<region>-height.png` (the same crop 512 px wide,
height in metres plus 11 000 as a 16-bit value, high byte red, low byte green; **nothing
reads it** — it is the sea-level slider's food, written and left). Regions so far: `world`
(180°W–180°E, 90°S–90°N, standard parallel 0, 2000 × 1000, 153 KB, from the 60 arc-second
grids, exaggeration 3), `western-europe` (11°W–20°E, 42°N–58°N — the prompt's 40°–60° trimmed by two
degrees each side so the picture runs landscape in a column instead of square; standard
parallel 50°, 2000 × 1606, 193 KB, from the 30 arc-second grids, exaggeration 1) and `japan`
(above; 176 KB, exaggeration 1). A new region is one line:
`python3 experiments/maps/render.py <name> <west> <south> <east> <north> [--exaggeration 1] [--levels 0,-200]`,
about fifteen seconds. **`world-pyramid.json` and `world-tiles/`** (27 Sep 2026, Spec-Maps *The
world that moves*): the whole earth as 512-pixel tiles at six scales, `world-tiles/<z>/<x>/<y>.webp`,
level 0 two tiles and level 5 sixty-four by thirty-two, about 1.2 km a pixel at the equator —
equirectangular, height alone, the exaggeration stepping down from 3 at level 0 to 1 at level 5
(3, 2.5, 2, 1.6, 1.3, 1). Beside each tile that has any, `<y>-ice.webp` and `<y>-vegetation.webp` at
256 px; the JSON lists which tiles have each layer. 2 730 base tiles, 19.9 MB; 472 ice tiles,
4.7 MB; 1 146 vegetation tiles, 5.3 MB; 29.7 MB in all, 4 348 files. Per level the base is 0.1,
0.2, 0.5, 1.4, 4.5 and 13.2 MB. The coast and the shelf edge as vectors, `world-tiles/contours-<z>.json`,
exist for levels 0, 1 and 2 as one file each (76, 188 and 532 KB) and for levels 3, 4 and 5
**per tile column** (since the stories' conversion, 27 Sep): `contours-<z>-<x>.json`, each
holding every line that touches its column — 16, 32 and 64 files, 2.7, 7.3 and 18.4 MB in
all, the biggest 305, 524 and 667 KB — and the map fetches only the columns in view, so a
level-5 coast is the tiles' own coast. `render.py --contours` makes them (16 minutes). The
JSON names a level's contours either as a file or as `{ perColumn, cols }`. The folder is
65 MB on disk with the coastlines. **The shallow-sea layer** (29 Sep 2026, Spec-Maps *Time
on the map*): `<z>/<x>/<y>-shelf.png` beside every tile at levels 0 to 5 that has continental
shelf in it, 256 px greyscale — 0 for land and for water not joined to the world ocean, the
depth in metres (1 to 130) for ocean up to 130 m deep, 255 for deeper — 1 306 tiles, 5.0 MB,
listed in the pyramid JSON's `shelf`. Made by `render.py --shelf` (9 minutes); the ocean is
the largest connected body below sea level on the 60 arc-second grid, so the Caspian and the
Dead Sea never drain, and the Black Sea, whose strait is narrower than a cell, counts as a
lake — as it roughly was at the ice-age low. **The data layers** (17 Oct 2026, Drain the sea): beside
every tile at levels 0 to 4, 256 px, 8-bit, the value a number and not a colour, listed in the
pyramid JSON's `data` with each one's encoding, source and licence — `<y>-floor.png`, the world
ocean's depth to the bottom, square-root coded so a step is 10 m at the shelf edge and 50 m on the
plain, 0 for land and for water not joined to the ocean (ETOPO 2022; 599 tiles, 9.5 MB: 0.05, 0.17,
0.60, 2.05 and 6.65 MB by level); `<y>-age.png`, the floor's age in millions of years, RGB, the whole
millions in red and the fraction in green, red 255 where there is no age (Seton et al. 2020, the
EarthByte grid at 2 arc-minutes on GTS2012 ages; 532 tiles, 18.3 MB: 0.12, 0.42, 1.38, 4.21 and
12.12 MB — the fraction byte is what makes these heavy); `<y>-stripes.png`, the magnetic anomaly at
sea level, 127 the zero, ±127 at ±300 nT, 255 off the ocean (EMAG2v3, NOAA NCEI, averaged down to
each level's pixel first; 599 tiles, 10.4 MB: 0.06, 0.21, 0.75, 2.35 and 7.00 MB). 38 MB in all,
1 730 files; the folder is 113 MB on disk. Level 4 (4.9 km a pixel) is about the two grids' own
resolution, so level 5 is not written and `map.js` stretches level 4 past it. Made by `render.py
--drain` (5 minutes) from `_data/agegrid/` and `_data/emag2/`, downloaded, never committed. Rendered by `render.py --pyramid`
in 41 minutes, one tile row at a time so no level sits whole in memory, the tree cover read
once at the finest level and averaged down. Made for the map that moves; no still map uses it.
**Contours, as vectors** (third pass, 20 Sep): the coast (0 m) and the
shelf edge (−200 m) are traced from the sampled height grid with contourpy (marching squares,
the engine matplotlib uses), simplified with Douglas–Peucker to half a pixel, rings shorter
than six pixels dropped, converted to longitude and latitude rounded to a tenth of a pixel's
worth of degrees, and written into the region's JSON as `"contours": {"0": [...], "-200": [...]}`,
one line per polyline. They made the JSONs the largest files of the set: `world` 189 KB
(252 coast lines, 6 975 points from 36 795; 232 shelf lines, 5 749 points), `western-europe`
231 KB (473 coast lines, 11 856 points from 53 240; 24 shelf lines, 1 363 points), `japan`
210 KB (333 coast lines, 8 087 points; 118 shelf lines, 3 418 points). Netlify serves JSON
compressed, so the wire cost is roughly a third of that; if the size matters later, a
coarser rounding or a higher ring floor are the two knobs. Other heights are `--levels`;
nothing renders them yet. The sea is `#22415f` at −9 000, `#33699a` at −4 000, `#5793b4` at
−800, `#7fb0cc` at −150, `#93bed7` at the shore (the spec's *the sea stops short of paper*:
the second pass ran almost to white at the shoreline and met the paper-coloured beach; Japan
showed it). Shading is 0.35 over land and ice and half that over water, the heights
multiplied by the region's exaggeration before the slope is taken. **Ice is its own layer** (second pass, 18 Sep, painted into the base; a file beside it
since 26 Sep): each resolution needs two source grids, ice surface and bedrock; the script
checks they share one registration and refuses otherwise. `python3 render.py --all`
re-renders every region from its own JSON. The five source grids (10 GB with the tree
cover) live in `cw-deploys/_data/`, which `.gitignore` excludes; they are downloaded once
and must never be committed. ETOPO's bedrock differs from its surface only under the two
ice sheets, so Alpine glaciers do not appear as ice; and the tree-cover grid stops at 80°N
and 60°S, which costs nothing because nothing grows past either.
`stories/necker-cube/` — **The Necker Cube**, the first story (28 Apr 2026, commit
`bec6b4f`), a single-file page at `index.html`: the cube on a canvas that flips as you
look, narrative paragraphs from `narrative.json` beside it, Web Audio, the watercolour
brain `brain-watercolor.jpeg` (also read by `experiments/necker-brain-map.html`). Public
since April but linked from nowhere until 15 Sep, when the page standard's check found
it as the one page without a stamp; stamped that day and listed at the foot of
`experiments/index.html` as the record of the first story. Folder also holds the
plan and narrative drafts it was built from, and a stray `.DS_Store`.
`models/constructions.json` — the construction library's manifest (controls
build, 13 Aug): Geometry's picker reads it at load, so library growth is a
log file plus a line here, no code. An entry may carry `speed` (seconds) to
open at a chosen playback duration.

## Page standard (standing method, 15 Sep 2026; the version stamp since 13 Aug)

Every `.html` file under this folder opens with the same five lines, whatever else it
is, because a page that arrives without them ships broken in ways nobody notices until
an iPad shows it — the story page of 14 Sep arrived with none of them:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" type="image/png" href="../art/icons/<its-icon>.png">
```

- **Doctype and charset**, or the em-dashes depend on the server's header and a local
  server shows mojibake.
- **Viewport**, or Safari lays the page out 980 px wide and shrinks it — and the page's
  own `@media` rules can never fire on an iPad.
- **A tab icon that is a file in `art/icons/`, never a `data:` URI** — Safari ignores inline
  icons (proved 13 Sep), and wants a PNG. The same file serves `apple-touch-icon`. The
  home page tile may use an SVG; the tab may not.
- **Centred, at every width.** A page's content centres in the window — the reading
  column at 700 px, and anything wider than it (a map, a bench) centred under it, the
  notes centred below. Nothing hangs from the left edge of a wide window. Not a line
  the check can read; it is a thing to look at once in a window wider than the content
  (About Your Brain shipped for six days with its map pulled left by an unclosed div,
  found by Michael on 19 Sep).
- **A `CW_VERSION` constant** (date + short commit hash) logged to the console on load,
  as the first line of the page's main script — updated in the same commit as the
  change, like this file. Shared scripts are referenced with a version query
  (`plane.js?v=...`), bumped when the script changes. `_headers` makes HTML revalidate
  on every load. It does not help to test yesterday's work.

**The check:** `tools/check-deploys.sh` reads every page here (or the ones named on its
command line) for the five lines, errors on a data-URI icon, warns on an `active/` page
with no icon, and lists untracked files under `cw-deploys/` — public if ever added.
`.githooks/pre-commit` runs it over the staged pages; enabled once per clone with
`git config core.hooksPath .githooks`. A page that fails does not commit. A chat session
that builds a page cannot run the hook, so the five lines are its brief; the hook is the
backstop for the Claude Code session that lands the file.

## Pages

### the root
- **`index.html`** — **the gallery**, the child's home page (20 Sep 2026; since 26 Sep with a
  subtitle under the title, *for tomorrow's best minds*, centred, lowercase, italic, on Michael's word; `Spec-Gallery.md`,
  the Rulings' *The gallery*; built from `experiments/gallery/home-mock-salon.html`, not
  redesigned). Reads `stories/gallery.json`, shuffles it (Fisher–Yates, a new hang every
  visit), and hangs every work in the pool (the spec's *about nine* was the cap until 29 Sep 2026,
  lifted on Michael's word for testing and demos; `WALL_SIZE` in the script, set back to 9 to restore it): each a link holding a coloured frame (`frame`,
  `frameWidth`; 10 px default), an 8 px mat (off-white, or the wall colour when the picture is
  an SVG, i.e. a drawn mark), the picture **whole, at its own proportions** (21 Sep: no
  height, ratio or crop is set on it; a print hangs wide, a portrait tall, and the frame
  follows), and the title centred below, 15 px Georgia, one
  type for all. `size` sets the width in its column: large 100 %, medium 80 %, small 56 %.
  The wall is four columns wide, two below 900 px; **the script deals the works into the
  columns in hang order** rather than letting CSS multi-column balance them, because with
  three works balancing left a column empty and the wall left-heavy, against the page
  standard's *centred at every width*; the columns are re-dealt only when their count
  changes on resize. Below a hairline: **Practice** centred, an ensō in a copper
  frame at 140 px with no visible title (the mark is the name; "Practice" is there for a
  screen reader) — since later on 20 Sep the photograph `art/icons/enso-icon-256.png`, temporarily,
  in place of the mock's drawn copper mark, linking to `experiments/trace.html` until the practice queue exists; at
  the right three plaques of one size, Saved Stories (`saved.html`), Labs (`labs.html`),
  Experiments (`experiments/index.html`), no pictures. **What comes and goes:** a slug in
  `localStorage` `cw.gallery.finished` comes down unless it is also in `cw.gallery.kept`;
  the gallery reads both and writes neither. Today no page writes either key, so nothing
  comes down; the story page's end-of-text record and the *keep this* control are later
  steps. Tab icon: the star PNG, because the site has no mark of its own yet.
- **`saved.html`** — **Saved Stories**: the works whose slugs are in `cw.gallery.kept`, as a
  plain centred list of titles from `gallery.json`; "Nothing here yet." when there are none
  (no promise of how to keep one, since the control does not exist). Back link to the gallery.
- **`practice.html`** — **Practice**: what she has asked to remember, as a plain list in the
  shape of Saved Stories (25 Sep 2026), read through `js/remember.js`. Each line leads back to
  the story it came from, with "take it off the list" under it. The practice itself (the tapping)
  comes later. The gallery's ensō opens it (25 Sep, Michael; it went to Trace before), and so does
  the note under a story's Remember word. Tab icon `art/icons/enso-icon-256.png`.
- **`labs.html`** — **Labs**: Stained Glass (the word for Glass Geometry since 22 Sep, on
  Michael's word; the file, its URL and its page title are unchanged) and Glass Multiplication as words with their
  one-line labels from the old home page; no pictures. About Your Brain is an official app
  beside the labs but hangs on the wall as a work, so it is not listed here (open for
  Michael). Back link to the gallery.

### active/
- **`geo-1-glass-circles.html` (hung 10 Oct 2026)** — **Glass 900 years ago** since 29 Oct 2026 (Stained Glass Circles until then; the words Michael's text of 4 Nov 2026, `Story-Glass-900-Years-Ago-02.md`, replacing the 8 Oct draft whole, with the double rose and hexagon drawn in the flow and, since 5 Nov, Michael's own drawing of the compass at work on the chalked board where the text names a compass (the Oxfordshire photograph stood there for a few hours that morning) — the entries of 4 Nov, evening, and 5 Nov; board `theophilus` since the same day; since 5 Nov 2026 (revision 7) no table on this board, 1/2 at the centre, the Color box open from the start, Chartres by default, swatches with one dark edge and six demos from `Demos-Glass-900-Years-Ago-01.md`, each framed whole — the `js/glass.js` entry of 5 Nov; since 31 Oct 2026 (revision 5) the figure edge to edge with the board's column where the page's is, the table 6 m by 4 m centred on 1, Save New Open and sunlight — the `js/glass.js` entry of 31 Oct; with the table, the numbers under and beside the axes and palettes of twelve since 30 Oct, the table free until the first circle or line and lead at its edges since the 30 Oct revision 3, its corners and the crossings on its edges points she builds from since revision 4 the same evening; the dated entries at the head say what), in the gallery on Michael's word
  (Publishing-a-Story, stage 4): moved from `experiments/`, both old addresses (`the-glass-rose`, `geo-1-glass-circles`)
  redirected to here in `_redirects`, its line in `stories/gallery.json` (slug `stained-glass-circles`, a blue
  frame `#2f4a8a`, medium). The gallery picture is his Rose II made on the board, whole
  (`art/gallery/stained-glass-circles-gallery.png`, 580 × 600), and the tab icon a square of it
  (`art/icons/stained-glass-circles-icon-256.png`); the rose-mark icon and gallery mark of 2 Oct stay in the
  folders unused. **Later the same day (stamp `2026-10-10 4ef91c7`):** a line of Michael's above "Give it a
  try." (zoom and pan the workspace: pinch to zoom, click and drag to pan); each stack's pile is as tall as its
  tallest picture plus the spread, set by the script from the pictures' own sizes, so the caption sits close
  under it; and where the left column stands, the lead stack and the examples stack are lifted together so the
  examples end level with that last line before the board (the first float's top margin, measured at load and
  on resize, never above the book stack). The entry as it stood in `experiments/` follows.
  *Before the hang:* **story: Stained Glass Circles**, Geo-1-Glass-Circles, the first of the
  geometry series (Michael's names, 8 Oct 2026: the series name is the file's, the gallery name is the
  page's title; `the-glass-rose.html` until then, the old address redirected in `_redirects`; the pictures
  moved with it to `art/stories/geo-1-glass-circles/` on 8 Oct, later; the icon and the gallery mark keep
  their `glass-rose` file names). Built 2 Oct 2026 from `template-story.html`, per
  `CWVault/claude/Prompt-Build-The-Glass-Rose.md`; Publishing-a-Story stage 2, at its own address and hung
  nowhere. **8 Oct 2026, Michael's rulings on the 7 Oct build (`glass.js?v=2026-10-08`, stamp `2026-10-08
  5ffb77e`):** the text is his draft of 8 Oct (`_mscVault/0. Current/Designing Glass with Circles.md`),
  which puts the board after "Give it a try." and the counts after the board, adds the pale-green clear
  glass and why (sand, wood ash, iron), and names the leaded-glass picture on the left; the same slips of
  the pen corrected as on 7 Oct (he thanked the correction), plus "so thin, that" → "so thin that", "it had
  a built-in eraser" → "has", "laid it out" → "laid out", "click" → "tap"; the numbers left as he wrote
  them, on his word (they give a sense of how fast the options grow). *Theophilus's World* is back below
  the counts, the 2 Oct build's data unchanged, because he says a timeline and map come below; a *More*
  on each event is not built (`timeline.js` has no More; the Time Machine's is its own page's). The
  board's new rules are the module's (the `js/glass.js` entry, 8 Oct). Theophilus's World's event texts
  are the 2 Oct build's, not his. **8 Oct, later — the left column (Michael's asks of 8 Oct; built, uncommitted):**
  two picture stacks (`figure.margin.stack`: pages piled with their edges showing, a tap sending the top one to
  the bottom, the caption following the top; the pile's shape per stack in `--pile`; one script serves every
  stack). *The book itself*, beside the first paragraph: five pages from the three oldest copies, read off
  their red headings against the Latin (Bibliotheca Augustana's text) — Wien ÖNB Cod. 2527 f. 1r (the
  "Theophilus, who is also Roger" line; the Augsburg scan, 480 wide, the codex not digitised), Wolfenbüttel HAB
  Cod. Guelf. 69 Gud. lat. 2° ff. 86r and 89v (the library's own scans, Public Domain Mark, 1024 wide, cropped
  to the page: images 00179 and 00186), London BL Harley 3915 ff. 9v and 19r (the Augsburg scans; the BL's
  images offline since 2023). *Examples*, beside "For your design, all you need are circles": Michael's three
  windows made on the board (`made-rose-ii.png`, `made-bird.png`, `made-candle.png`, his postcards cropped to
  600 px). *The lead*, a stack of two: real came on top (`canterbury-came-1200s.jpg`, a Canterbury Cathedral panel of
  the 1200s lit from inside with flash so the cames, the soldered joints and the iron rods show; Wikimedia
  Commons "Canterbury Cathedral 012 window showing leading and support", TTaylor 2005, public domain; 1200 ×
  1600 served at 900), and under it his photograph of a stained-glass bird (`bird-copper-foil-and-solder.jpg`,
  copper foil and solder, said so in the caption). The Five Sisters was too far away to show a join; its file
  stays. The captions are drafts for Michael's voice pass. The World's eighteen events are listed with their
  full texts for the story-writing chat in `CWVault/claude/Events-Theophilus-World-To-Write.md`. **Rewritten 7 Oct 2026 to Michael's new draft**, a story about making windows and not about
  geometry: the board is the module's window profile (`app: 'window'`) where the story says "Your board is
  below", three-quarters of the window's height; one margin picture, leaded glass (the Five Sisters); no
  More and no World in this draft, so the Notre-Dame rose and Villard's page are not on the page (the files
  stay in `art/stories/geo-1-glass-circles/`, the folder `glass-rose/` until 8 Oct) and *Theophilus's World* is out, its data still in the story file and
  the shared lists. Slips of the pen in the draft corrected and listed in the session report; the story's
  count of 6,548 locations is the draft's — the lab's own crossing rules give 3,954, reported, not changed.
  Stamp `2026-10-07 cf25ae5`. *The 2 Oct build, for the record:* The first story of the geometry series and the door to the circles level of Glass Geometry
  (`Geometry-Spine.md`, step 1). `placement: across`: the table is `js/glass.js` mounted at level `circles`
  with the rose ready (`open: 'Rose'`, Chartres palette), in a host at the shell's width and three-quarters of the
  window's height (full height was asked, but the lab takes the wheel and the finger, and with the table
  filling the window the page could not be scrolled at all), directly under the date line; the lab's own column and words are the lab's and the page adds
  none; no left column on the page. The words are Draft 10's, word for word (the Save paragraph still
  names *Postcard*, which left the Save panel the same day — reported, not changed). Pictures, each with its
  source beside it in the page: the north rose of Notre-Dame at full width as a `still` (Wikimedia Commons,
  Ibex73, CC BY 4.0, 1920 wide, 742 KB; the caption says it is not sixfold), Villard de Honnecourt's geometry
  page as a margin picture (BnF, public domain, 1280 wide), the Five Sisters window as a margin picture
  (Wikimedia Commons, Stch2022, CC0, 900 wide). The York floor stack is left out for want of a licensed
  file and named in a comment where it would go; the story's sentence about it stands. *Theophilus's World*
  on the moving world, 1079 to 1365, the craft above the line and the world below, no far-away cards;
  Adelard's route draws solid, because `timeline.js` has no dashed route. Pictures in
  `art/stories/geo-1-glass-circles/` (`glass-rose/` until 8 Oct); the gallery mark `art/gallery/the-glass-rose-gallery.png` and the tab icon
  `art/icons/the-glass-rose-icon-256.png` are the rose drawn as a mark (seven circles, copper dots), not
  in `gallery.json`. Stamp `2026-10-02 cf25ae5`.
  **14 Oct 2026:** the circle measured again while it is drawn — a thin radius with *radius ≈ n* beside it and *area ≈ n* inside near the bottom, gone on release. The window profile in `js/glass.js` had forced the measure off; it now follows the mount's `measure` option, and this page passes `measure: true` (`glass.js?v=2026-10-14`). CW_VERSION 2026-10-14.
- **`deep-time.html` (hung 7 Oct 2026; retired 9 Oct 2026)** — **Deep Time**, the Time Machine's deep page for two
  days: see the entry under `experiments/` for `join-bench.html → active/deep-time.html`, where it was built and
  is described. **On 9 Oct 2026 it folded into `active/time-machine.html`** (the one timeline, lane C of
  `CWVault/claude/Prompt-Build-One-Timeline.md`): the file moved to `../../outdated-files/deep-time-2026-10-09.html`,
  its address and the join's old addresses redirect to the Time Machine in `_redirects`, and its gallery line is
  gone (`art/gallery/deep-time-gallery.png` stays on disk for Michael's choice of the one painting's picture).
  `CW_VERSION 2026-10-07 0042379`.
- **`wordplay.html`** — **puzzle: Wordplay** (28 Sep 2026; Claude Code, from
  `CWVault/claude/Prompt-Build-Limerick-Puzzle.md`). Read at its experiments address and **hung 28 Sep 2026**
  on Michael's word (stage 4): moved to `active/`, the old address redirected in `_redirects`, in
  `gallery.json` as **Wordplay**. A gallery puzzle, not a story page: no `template-story.html`, no
  `check-story.sh`. Built from the composing mockup Michael used and said yes to
  (`CWVault/claude/mockups/limerick-compose-mockup.html`). Reads `../stories/limericks.json`, the one
  home of the limericks' texts (add a record to add one); the spec keeps decisions, sources and checks, not the words.
  **The Opening**, a page of its own the first time on a device: the Lear text as the spec gives it,
  his beard drawing, the beard limerick, the line about *Ideas*, and *Next*, which brings Niger.
  **Each limerick:** its `intro` at the top in the faded type, a line kept for the title, the poem,
  the credit; the five lines under IDEAS at the bottom right, smaller and italic, dealt so that no
  line starts at its own place and neither line of a swap pair at either of the pair's places (44
  of the 120 orders; 24 with a swap pair), with "(tap the line you think comes next)" beside the
  label for her first three. She taps the next line; it fades and is typed in with the cursor and
  synthesized keys, one line at a time, lines 3 and 4 indented. A wrong tap does nothing
  (`wrongTap()` is the empty place for a possible shake); a `swap` pair goes in either order, and a
  reversed pair gets the mockup's note. Whole: the bell after the last line is typed, the credit,
  the title (the poem's, or *Give it a title*, a plain field saved as she types, whose words vanish
  when she taps it and come back if she leaves it empty). *Next* at the bottom right.
  **The column (29 Sep 2026, *The column and her poems*):** a pale strip down the left edge
  (`#f7f4ec`, hairline `#d6c9ad`), a band across the top on a phone: **The Curious Woods** (bold, to
  the gallery), *How this works*, the items **Compose** and **Save and Share** (each opens Geometry's
  tip window, `CW.createInfoPanel`, with Michael's text; drag and close), and the commands *Share*,
  *Add to my list*, *Show my poems*, *Go to previous*, each present only when it can act
  (`CW.setWordPresent`), in Geometry's look (`../css/htw.css`). *Add to my list* keeps the poem as
  she composed it and then reads *On my list*, greyed (the one grey word; Michael's choice).
  **Her poems:** *Show my poems* becomes *Show new poems* and the page shows only her poems, whole,
  as composed, with her title (editable), no ideas, **Notes:** and a box kept with the poem, and
  *Remove from my list*; the last removed returns to new poems. *Next* there is her next poem.
  **Go to previous** walks back through this visit's trail (the Opening, and each limerick with her
  arrangement if she finished it): a finished one comes back whole with her title, an unfinished one
  freshly scrambled. The trail is never stored. Gone on 29 Sep: the ← arrow, *My list* and its window,
  *Keep on my list*, *Share Postcard*, *Write it again*, *Another one*, *Next line, please*.
  **Order:** after the Opening and Niger, a fresh shuffle each visit with the six she saw last at the
  back, never the same twice in a row; while she has finished fewer than five, the next is an easy one
  three times in four. **Share** is the postcard: Geometry's model (share sheet, download where there
  is none or it is refused, quiet on cancel), kept in the page; the card from the top: her note, the
  limerick's picture if she added it (only a record with a `picture` offers *Add the picture*), the
  title, the poem as she composed it, its credit. **Her device:** five `localStorage` keys,
  `cw.wordplay.openingSeen`, `.done`, `.recent`, `.kept` (her poems: id, order, notes; the bare ids of
  28 Sep are read as the poem's own order), `.titles`, every call wrapped; with storage blocked it
  works and remembers for the visit only (tested). No Remember (`maya: none`), no on-page keyboard,
  no *Say it*. Tab icon `art/icons/wordplay-icon-256.png`; gallery picture
  `art/gallery/wordplay-gallery.svg`, frame `#5a4632`, 8, small, on the wall.
- **`have-you-thought-of-a-story.html`** — **story: Have You Thought of a Story?** (26 Sep
  2026). Built and read at `experiments/`, **hung 26 Sep 2026** on Michael's word (stage 4): moved
  to `active/`, the old address redirected in `_redirects`, in `gallery.json` as **The Birth of
  Frankenstein** with the notebook page, frame `#453d34`, 10, medium. Mary Shelley
  and the night she saw Frankenstein, from `CWVault/claude/Story-Have-You-Thought-of-a-Story.md`,
  copied from `template-story.html` onto the Vermeer arrangement (across, with a left
  margin) with no new machinery. The object first: `art/stories/frankenstein/frankenstein-draft-21r.jpg`
  (Bodleian, MS. Abinger c. 56, fol. 21r, CC BY-NC 4.0, credit in the caption), with the
  magnifier and pinch from `../js/sampler.js` and no colour reading (the Delft pictures'
  mode), control words *Magnifier off* and *The whole picture* under it. Four margin
  pictures from the same folder: Finden's Diodati, Galvani's Tav. 3 and Aldini's Pl. 4 as a
  stack in one slot (`../js/stack.js`, because one paragraph names both), the 1818 title page (sources in `_CW/art-originals/frankenstein/SOURCES.md`). *Mary's World*
  on `../art/maps/london-to-bologna` (made for it, wide and shallow for the iPad), 1790–1832,
  Tambora a card at the east edge; nine new shared
  events went into `stories/world-events.json` and four places into `stories/places.json`
  the same day. Tab icon `art/icons/frankenstein-icon-256.png`: a 700 px square of the full
  scan at line 22, Mary's *Handsome* struck and Percy's *Beautiful* above it. Gallery
  picture ready at `art/gallery/frankenstein-draft-21r-gallery.jpg`, frame `#453d34`
  (the ink, measured), 10 px, medium; titled on the wall **The Birth of Frankenstein**, not the page's (Michael, 26 Sep: the story takes a while to
  reach the night, and the name says it is worth it). No Remember (`maya: none`).
  **Later, 26 Sep, on Michael's read:** *Darkness* is its own More entry, and *Read the poem*
  opens Byron's poem in the window Necker's letter uses (`cwWindow`), the text of the first
  printing (*The Prisoner of Chillon, and Other Poems*, 1816), checked line by line against
  the Duke University copy's page images on the Internet Archive and kept in a `<template>` in
  the page. The line lost six events (Leaves for France, Waterloo, "Darkness", Marries Shelley,
  The book is finished, The Vampyre) and is 181 px tall on an iPad instead of 307, so the
  whole map shows under the line and the panel even at 1024 × 768.
  **27 Sep, revisions (Draft 2.3):** the opening picture is `figure.tall`: its caption and one word,
  *Tap the page to see a magnifier* / *Put the magnifier away*, sit in the left column at the middle
  of the page's height (under it on a phone); *Magnifier off*, the tap sentence and the heading
  *The page* are gone. More reordered and reworded from the story; *Darkness* after *Ada*, its word
  *Read Darkness* (renamed on Michael's word so it fits in the margin of an iPad on its side),
  level with its paragraph; the poem at the More text's size, in a window as narrow as its lines.
  The 1818 title page is an ordinary margin picture again, 300 px at every width, once margin pictures stopped growing where the column folds (`figure.margin.half` stays in `css/story.css`, unused). Michael's opening (Draft 2.1: "The book Mary wrote began with a student…", three paragraphs) now sits between the date line and the notebook page; the body takes Draft 2.1's wording (twelve paragraphs, the readers' edits), so page and story match word for word, on Michael's word.
- **`professor-neckers-drawing.html`** — story: **Professor Necker's Drawing** (25 Sep 2026;
  text: `CWVault/claude/Story-Professor-Neckers-Drawing.md`, Draft 2.3). Built and read at
  `experiments/`, **hung 25 Sep 2026** on Michael's word (stage 4): moved to `active/`, the old
  address redirected in `_redirects`, in `gallery.json` with the cube mark
  (`art/gallery/necker-cube-gallery.png`), a slate frame `#4a5866` (the story asked for "a grey-blue,
  close to the ink"; Claude's hex, Michael's yes), width 10, medium. From
  `template-story.html`, on `css/story.css`, `placement: beside`: every picture in the left
  column level with the paragraph that names it. The drawings are `js/necker.js` (new): the cube
  at 225 px beside the opening (his box until 26 Sep), his lettered box, the filled cube (tap
  cycles; it was the box, and the plain cube beside *The Necker cube* went with that change),
  the cube with two copper dots. The crystals are a stack (`js/stack.js`), drawing above photograph,
  salt, alum, diamond, calcite, sugar. *See the letter* opens Michael's scan in `cwWindow`, which she can zoom and pan (26 Sep). A
  margin map of Switzerland, Geneva in copper. In *More*: the brain (26 Sep: the whole brain first; a tap takes the near half away and
  lights the VTA and hippocampus, with Lisman and Grace's loop between them, *again* only; both
  placed by eye on the painting — the atlas has no VTA, and its hippocampus sat too far forward
  and tilted the wrong way), a stack of four other drawings, the alum photograph. *Necker's
  World*, 1812–1852, through `js/timeline.js` on the shared lists, on `britain-and-geneva`, Edo
  and Tambora as cards. Remember (`js/remember.js`) fades in beside the last paragraph and puts
  the cube in the practice list (`practice.html`). Its opening
  is a drawing, not a painting, so it marks `#plate` with `data-opening="drawn"`, which
  `tools/check-story.sh` now reads as "no magnifier block to check".
- **`van-gogh-starry-night.html`** — story: **Van Gogh: Starry Night** (23 Sep 2026;
  `CWVault/claude/Story-Van-Gogh-Starry-Night.md`), the third of the paintings series, built
  on the Vermeer page and Story-Pattern. Michael's ruling on the page: plainly, in his own
  terms, no drama — no diagnosis, no myth, no ear; three letters set apart carry it. Written
  straight into `active/` on his reading, so it had no experiments address and needs no
  redirect; **hung 23 Sep** with its line in `stories/gallery.json` (the whole painting
  `art/gallery/van-gogh-starry-night-gallery.jpg`, 600 × 475, frame `#2a4192`, 12 px, large).
  `placement: across` with the left margin, on `../css/story.css`. The painting
  `art/stories/van-gogh/van-gogh-starry-night.jpg` with the magnifier and colour sampler from `../js/sampler.js`,
  anchors measured off this scan where the MoMA / RIT pigment maps name the paint. Maps through
  `../js/map.js`: `france-and-the-low-countries`, `france-to-the-north-sea` and `world`.
  Its timeline through `../js/timeline.js` on the shared `stories/world-events.json` and
  `stories/places.json`. One margin picture, Hiroshige's *Sudden Shower*, for the Japanese
  prints he copied. Stamped `2026-09-23 e7778e4` when hung; the stylesheet's version query
  bumped to `2026-09-23` on all three painting pages because `story.css` changed the same day.
- **`vermeer-girl-with-a-pearl-earring.html`** — story: **Vermeer: Girl with a Pearl Earring**
  (21 Sep 2026; `CWVault/claude/Story-Vermeer-Girl-with-a-Pearl-Earring.md`), the second of the
  paintings series. **Hung 22 Sep 2026** (Publishing-a-Story stage 4): moved here from
  `experiments/`, `_redirects` keeping that address, and given its line in `stories/gallery.json`
  from the story's `gallery:` block — the whole painting `art/gallery/vermeer-girl-with-a-pearl-earring-gallery.jpg`
  (600 × 711, tall), frame `#3d6e92` (the ultramarine off the turban), 12 px, medium. The first
  built to `Spec-Timeline-and-Map`: a date line at the head (the
  subtitle, as Hokusai's), no timeline in the story, and *Vermeer's World* written as data in the
  story file for when the timeline component exists. `placement: across` with the left margin.
  The painting at its own shape, never taller than 78 % of the window at rest and 88 % in the
  tool. The magnifier and sampler are `../js/sampler.js`, with fifteen anchors measured off this
  scan at places where the 2020 Mauritshuis study named the paint — so the names are the study's,
  and only *which part she tapped* is inferred from colour. The pearl has its own anchor (lead
  white laid thin over the dark); without it the story's first tap came back wrong. Maps through
  `../js/map.js`: `netherlands` in the margin (Delft `lit`), `lapis-road` full width in the flow,
  named by the text. **Johannes Vermeer's World** after *More*, through `../js/timeline.js` on
  the `north-sea-and-paris` map, sixteen events, 1630–1680, China as a card. Revised 21 Sep: a
  dashed possible route for the lapis (`map.js` path `possible`), Rembrandt, Newton born and
  Molière added to the World and to *More*, two margin pictures in *More*. Checked at 1440, 1100, 834 and
  390 px — no horizontal scroll, no clipped labels, no console errors. Seen by Michael 21 Sep; **not
  yet read on an iPad.**
  **14 Oct 2026:** the opening rewritten on Michael's text — the magnifier can be turned off in the sidebar, the picture zooms and drags; the pearl-without-a-hook paragraph gone; "one of the most famous paintings in the world" added. CW_VERSION 2026-10-14.
- **`hokusai-the-great-wave.html`** — story: **Hokusai: The Great Wave** (19–20 Sep 2026;
  `CWVault/claude/Story-Hokusai-The-Great-Wave.md`), the first of the paintings series.
  **Hung 20 Sep 2026** (Publishing-a-Story stage 4): moved here from `experiments/`, where
  Michael read it, with `_redirects` keeping that address, and given its line in
  `stories/gallery.json` — the crest-and-claws icon, frame `#2e4a63` (the deepest blue in the
  print), 12 px, medium, on the off-white mat a photographic crop takes.
  `placement: across` **with a left margin** (the 20 Sep ruling): reading column 700 px, a
  300 px margin to its left with a 28 px gap, 1028 px shell, and everything wider than the
  column centred on that shell rather than on the column — which is the one sum to get right,
  because a breakout centred on the reading column hangs off the right of the screen.
  Below 1068 px the margin collapses and its pictures drop into the flow. Three things in it.
  **One timeline**, static, at the head of the page: 1815 to 1855, nine events and the print's
  own marker in copper at 1830 (the long 12 000-year line was built on 19 Sep and cut on 20 Sep
  on Michael's word — it distracted from the story). Labels hang below the rail on thin leaders
  and pack into as many rows as they need, lowest row that does not touch a neighbour, each row
  as tall as its tallest label, so the arrangement survives any event list. **Three maps**
  through `../js/map.js`: `japan` and `western-europe` in the margin, `world` full-shell after
  *More*. The marks name the places the story names, with the one the story is about `lit` —
  Nagasaki on Japan, Berlin on the other two — and a `side` hint on each. **A note on the
  record (20 Sep, hanging session):** an earlier version of this entry said the marks had been
  reworked to the third pass's `minor` and `water` labels with every `side` hint dropped; the
  file on disk when it was hung carried fourteen `side` hints and none of the new words, so
  that rework was described and not done. The page still gets the third pass's lines, halos
  and placement, because those are `map.js`'s; the lesser places and water names are a later
  edit to the story's map blocks. **The print**, with a
  magnifier and a zoom. Tap it anywhere and a 148 px circle sits there showing the print at
  four times the size, with a crosshair; drag the circle, or tap elsewhere to move it; *Put the
  magnifier away* removes it. Pinch (two pointers, or ctrl-wheel and `gesturechange` on a Mac
  trackpad) zooms the print in place to 6×; once zoomed, one finger pans and `touch-action`
  goes to `none`, with *The whole print* to get out. **The magnifier is the colour sampler**:
  before *Sample a colour* it only magnifies, and after it the print moves down the page, widens
  to the shell, and the same circle also reports the colour under its crosshair — a 5 × 5 pixel
  average, its hex and `rgb()`, and the nearest of nine pigment anchors with a sentence of
  chemistry. The anchors are measured off this scan, not taken from a swatch book, because the
  sheet has faded; match is nearest neighbour in CIE Lab, and where two anchors of **different
  materials** fall within ΔE 4.5 the tool names both and says the colour alone cannot separate
  them — which is what happens across most of the sky. Two things worth keeping: the print must
  carry `draggable="false"` and `-webkit-user-drag: none`, because a native image drag fires
  `pointercancel` and kills a pan one move in (found on the bench, 20 Sep); and the ctrl-wheel
  delta is clamped to ±40 so one flick of a trackpad does not jump straight to 6×. Reads
  `../art/stories/hokusai/hokusai-great-wave.jpg`, `../art/icons/hokusai-icon-256.png` and `../art/maps/`. The sampler
  needs the image same-origin, so the page must be served, not opened from disk. No Remember:
  Maya is absent and the practice queue does not exist. Checked at 1440, 1100, 834 and 390 px —
  no horizontal scroll, no console errors. **`maps/map.js` must move to `js/` before this page
  is hung in `active/`**, which is the call Spec-Maps reserved for Michael; the relative path
  breaks on the move. **Not yet read on an iPad.**
- **`glass-geometry.html`** — **Glass Geometry** (its name since 29 Oct 2026, on the Labs page; *Stained Glass* in the gallery 20 Sep to 29 Oct) — compass-and-straightedge construction environment;
  constructions become stained glass. **Hangs in the gallery since 20 Sep 2026** by
  `art/icons/geometry-icon-256.png`, a cut from one of its own postcards, which is also its tab
  icon (the first it has had; stamp bumped the same day, nothing else in the file changed). Reads `../text/geometry-v1.json` for its
  copy, `../art/palette/palettes.json` for palettes, and `../models/` for the built-in
  constructions. **Stands on the shared plane** (`../js/plane.js`, Phases 1–4):
  view state behind the plane's API, world y up, one zoom clamp, the emergent
  numbering's unit declared to the plane, the ambient lattice behind a Numbers
  control cycling map · points · off — and, since Phase 4, lattice-click
  minting: with the map showing, tapping a lattice intersection records a
  point (`lattice_point` op, unit-coordinate address). Saved logs replay
  unchanged but render mirrored across the seed axis relative to the retired
  y-down view. **Controls build (13 Aug):** occasional acts open choice
  panels (Save construction / Postcard / Full sheet — Postcard shares at
  1200×800, Full sheet keeps the 3000×2400 print render; the WIP guard also
  fronts the `.json` drop); **replaying opens the replay panel** (13 Aug
  afternoon, ledger §15): step arrows, Play with a 0–15s duration saved per
  construction (0 instant; last-used is the local default), Start over,
  tap-skips-ahead, close-as-fork — and the built-ins come from
  `models/constructions.json`; the action row is conditional
  (empty canvas shows only Open); the color panel is summoned by Color and
  closable; Numbers became Show map ↔ Hide map (old logs migrate at replay);
  the lattice tie is gone (grid keeps its step); Just the glass ↔ Show the
  making wires the `show_glass` viewing op. **The colour palette is a workspace
  window (1 Oct 2026):** Color opens it over the workspace at the top right, outside
  the column, dragged by its header (pointer events, so a finger on an iPad moves it)
  and closed by its close word, reopening where the child last left it; its contents,
  recipe line and swatch choice are unchanged, and the dragged-off clone it used to
  grow is gone. The model tool still stacks in the column. **A thin page over `js/glass.js` since
  1 Oct 2026** (the extraction, see `js/` above): the file is forty lines — the head standard, a host
  that fills the viewport, the five scripts, and `cwGlass(host, { level: 'both' }).focus()`. Everything
  the lab is lives in the module; nothing a child could do here changed, and what she saved before
  opens after (checked). It no longer loads `css/htw.css`; the module carries those rules scoped.
  Stamp `2026-10-01 3d3b607`. Ledgers:
  `CWVault/01-ACTIVE/Decisions-Phase{1,2,3}-Aug07.md`, `…Phase4-Aug08.md`,
  `…ControlsBuild-Aug13.md`.
- **`glass-multiplication.html`** — the times table as a window onto the number
  plane: every product a rectangle, prime factors in colour and sound.
  **Rewritten on the plane** (Phase 4, 8 Aug 2026): the map is a canvas
  viewing of the shared coordinate space (`../js/plane.js`) — panes are
  regions keyed by number, revealed everywhere they live including panes
  panned into later; pieces stack smallest prime first, identically
  everywhere (no mirror); colours are the `aslab` workshop's resting and lit
  palettes; primes reach 19 in sound and render as clear glass beyond the
  workshop's six; keyboard access via a pane cursor on the one tabbable
  canvas. Defaults to the map shown. Live since 8 Aug (that push's copy was
  approved via the printed-strings scan; the full read-aloud pass with Eileen
  comes later). **Controls build (13 Aug):** a conditional Save word (present
  when anything beyond 1 is on the glass) opens the choice panel — Postcard
  shares the window at 1200×800, Full sheet downloads the 3000×2400 print
  render (no construction save: this lab keeps no operation log, reported to
  the board); Numbers became Show map ↔ Hide map. Ledgers:
  `CWVault/01-ACTIVE/Decisions-Phase4-Aug08.md`,
  `…ControlsBuild-Aug13.md`; Michael's sorted post-Phase-4 review:
  `CWVault/01-ACTIVE/Review-GlassMult-Aug09.md`.
  **What `active/` carries is the 13 Aug build** (`CW_VERSION 2026-08-13 b32d541`),
  restored 1 Sep after the 24 Aug panel build was frozen unshipped to
  `../prototypes/glass-panel-build-aug24.html` — see the prototypes note at the foot
  of this file. Nothing deployed changed. The rebuild runs bench-first on the plane
  (`CWVault/01-ACTIVE/Walk-Glass-Aug26.md`), and this lab stays live throughout.
- **`about-your-brain.html`** — **About Your Brain.** An official app beside the two labs
  (Michael's ruling, 13 Sep 2026), and **the first card on the main index to link by icon**:
  the watercolour brain at `../art/icons/brain-icon-256.png`, icon and title one link. A short
  reading (neurons, eighty-six billion of them, a hundred trillion connections, a brain
  the weight of a large cantaloupe) and then a map: Michael's two brain watercolours —
  the outside view and the inside view, reached by the words *inside* / *outside* — with
  twelve named places (*conscious thought*, *where seeing starts*, *how many*, …, each
  with a sentence when tapped; *all of them* lights the lot), and beside them **Ten
  Things It Does** — seeing three triangles, reading a word, hearing a beat, tracing a
  star in a mirror, remembering, touching something hot, playing ping-pong, seeing a
  chess position, hearing an old song, drawing a friend's face — each a signal
  travelling the brain as a comet along a road, with *step*, *real speed*, a slow-to-real
  slider and a counter of brain-time in ms; starting one stops the one before. Region ids
  and coordinates match `Spec-Brain-Bench.md`; this is the atlas, not the bench (no
  *earn*, no deposits, nothing stored). **Self-contained but for its icon**: both
  paintings are base64 in the file (4.1 MB), no shared scripts; the one `../` path is
  the tab icon, `<link rel="icon">` and `apple-touch-icon` both pointing at
  `../art/icons/brain-icon-256.png`. **19 Sep:** one `</div>` added to close the map row —
  it had been open since the 13 Sep revision, so the footnote sat in the row as a fourth
  column and the brain and its word columns hung left in a wide window; now the row and
  the note centre under the reading column at every width. Later the same day, on Michael's second report: below
  1048 px, where the three pieces no longer fit in one row, the brain now comes first and
  the two word lists sit side by side beneath it (one media rule; before, the lists
  stacked above and below the brain). Nothing else changed. The
  revision arrived with the icon inline as a `data:`
  URI, and **Safari on iPad ignores data-URI favicons** — tested 13 Sep on the iPad
  (10th generation) simulator, iOS 18.2: a placeholder letter in the tab, while a
  two-page control on the same Safari showed the identical PNG as a file at once
  (Chrome honours both). Repointed to the file on Michael's word the same day, and the
  brain shows in the tab. Stamped the same day, per the standing method. A page that
  moves must have that one path checked. History: built as `experiments/brain-atlas.html` (never listed in
  `experiments/index.html`), moved to `active/brain-atlas.html` as *A Small Brain Atlas*
  and pushed as a demo on 12 Sep (`CW_VERSION 2026-09-12 82033fa`, now
  `../outdated-files/brain-atlas-20260912.html`); renamed here with the ten-pathway
  revision on 13 Sep, `_redirects` keeping the day-old URL alive. Its workbench —
  the paintings, the overlay, the checks, `make_overlay.py` — is `../prototypes/brain/`,
  moved out of the publish directory the same day; see the prototypes note at the foot. **1 Oct 2026 — the palette is a workspace window** (a chat session's change, checked and committed by Claude Code the same day): the colour palette no longer sits in the column's tool stack; *Color* opens it over the workspace at the top right, it drags by its header with pointer events (a finger on an iPad as well as a mouse), closes by its word, and reopens where the child last left it; the swatch grid keeps its width. Checked in the built-in browser at 1024 × 768: open, drag, close, reopen in place, no console errors. `?v=2026-10-01`.

- **`the-man-who-learned-without-knowing.html`** — story: **The Man Who Learned Without
  Knowing** (text: `CWVault/claude/Story-The-Man-Who-Learned-Without-Knowing.md`), on the
  home page beside About Your Brain since 14 Sep 2026, linked by its icon
  (`../art/icons/star-icon-256.svg`, the star with a copper dot). The finished story page,
  self-contained: the two-panel layout of UI-Language §1 — the narrative on the right,
  the **context membrane** on the left carrying the star, then the brain, then the
  inscription. The star (380 px stage, mirrored left-right, the road 6% of the star's
  width, one bump per excursion, a trip counts when 80% of the road is travelled and the
  dot is back at the start; lifting the finger abandons the trip) runs ten trips, then
  *again* / *without the mirror* / *show the star* / *the graphs*. Scrolling to *Henry*
  brings the outside brain in, with *tap the brain to see what the surgeon removed* —
  the word or the picture turns it to the inside view and marks the hippocampus,
  *removed, 1953*. Scrolling to *Two memories* brings the brain back with *your brain,
  tracing the star* and *Henry's brain, tracing the star*, each a signal along the
  atlas's roads with step, again, clear and a slow-to-real slider. The inscription puts
  `mirror-star` in `cw.practice.queue`; trips live in `cw.mirror-star.v2`. **Nothing
  else on the site reads either key yet.** Both paintings are inline base64 (4.1 MB of
  the file). **Tested 14 Sep on the iPad (10th generation) simulator, iOS 18.2**: a finger
  drives the dot round the whole road; Henry brings the brain and both tap targets
  reveal the surgery; Two memories brings the second brain with both words. Copied from
  `experiments/trace-prototype-star-story.html` byte for byte on 14 Sep; **the page
  standard added on Michael's word, 15 Sep** — the file had arrived opening with
  `<title>`: no doctype, no charset (its em-dashes are raw UTF-8 and showed as mojibake
  on a local server), no viewport, no icon, no stamp. Now: the five lines, the icon as
  `../art/icons/star-icon-256.png` (rasterized from the SVG, because Safari wants a PNG), and
  `</body></html>` at the foot; the narrative and script are untouched. **One
  consequence of the viewport line, reported:** the page's own rule stacks the panels
  below 800 css px, which could never fire while Safari laid it out at 980 — now an
  iPad narrower than 800 points in portrait (mini; the 2017-era 768-point iPads) shows
  the star *above* the story, where the text says *on the left*. The 10th-generation
  iPad (820) keeps two columns. The source copy in `experiments/` and a stray re-export
  of the atlas were removed 15 Sep on Michael's word; the story's original bytes are
  commit `fa56905`. Not the story-door route: `experiments/story-learned-without-knowing.html`
  (11 Sep, calling `trace.html`) stays as the record of that route; this page carries
  its own star engine and its own brain.

- **`three-at-a-glance.html`** — story: **Three at a Glance** (text:
  `CWVault/claude/Story-Three-at-a-Glance.md`, Draft 5, which matches the page), built 16 Sep
  2026 on the model of `active/the-man-who-learned-without-knowing.html` — stage 2 of
  `00-PUBLISHING-A-STORY.md` — then changed the same day on Michael's reads, read by him on
  the Mac and the iPad, and **hung on the home page 16 Sep** (stage 4): moved from
  `experiments/Three_at_Glance.html`, which `_redirects` sends here, and given the third icon
  tile beside the star, `../art/icons/three-dots-icon-256.svg` with its title and no subtitle, as the
  story's frontmatter says. The story's text through
  *More*; the notes are not rendered.
  **Layout (Michael, 16 Sep; amends the Pictures-in-a-story ruling for this page):** the left
  column scrolls with the story, and each block is placed level with the paragraph that names
  it, pushed down only if the block above would overlap: **Experiment 1** (*tap on 3*,
  *preview*) beside "There's an experiment on the left"; **Experiment 2** (two columns: *the
  graphs* · *stop*, *tap on 2* to *tap on 7*, the flash knob under its graph) beside "This is
  a different version"; **Experiment 3** (*two colours*) beside "Tap two colours"; **Experiment
  4** (*a red one*, *a triangle*) beside "Tap a red one"; the brain beside "Tap the brain on
  the left". (The repeat of Experiment 2's graph beside the last Jevons paragraph was removed
  16 Sep with that paragraph's new ending.) Every experiment is available from the start; one runs at a time, and starting
  one stops another. Blocks are built by the script; placement reruns on resize, font load
  and any block's change of size (ResizeObserver). At 800 css px or less each block moves into
  the story just before its paragraph. Experiment 1 keeps its own record: its *tap on 3* runs
  never appear on Experiment 2's chart. The text names Experiments 2 to 4 where it sends her to
  them (16 Sep, Michael's yes).
  **Each round** (the Flash bench, inline; the story's notes are its spec): *Ready* at the
  field's left edge, halfway down, the moment she presses the word → 1 s → the dots, about
  200 ms, *Ready* going with them → 2 s blank → **the reveal**, the same dots on a canvas over
  the field for 600 ms → a 400 ms fade, the end of the round (17 Sep: the lead-in went and the
  reveal came down to a second, because a run felt too long). A press anywhere but on a word counts (Space or Enter too), one a round,
  from the dots until the reveal. Dots Payne's grey (#536878), all one size (r 14 counting, 8.5
  in Experiment 4, squares and triangles of equal area), never over *Ready*, never
  overlapping. *Preview*: three rounds, nothing recorded. *Stop* shows only on the running
  experiment and, since 17 Sep, **counts as finishing**: the rounds already seen are recorded,
  so a run stopped in its first round still has graphs. Rounds: 12 (4 targets) in Experiments 1–3, 12 in Experiment 4, whose set sizes are 4, 10 and
  20 since 17 Sep, drawn at radius 11;
  every *tap on n* uses groups of 2 to 7. Graphs only when asked: taps by n (or set size)
  against the chances there were, and seconds after the dots with each tap a dot and the
  median a line, with the story's captions; for Experiment 2 one chart above the number she
  looked for — copper for a tap when it was that number, a circle beneath for a tap when it
  wasn't, height the time, misses not shown (latest run per number). **The brain** (rebuilt 17 Sep): the
  outside painting (inline, 354 KB of the file) and five words — *The regions* (IPS, the colour
  patch and V1 lit together, as before), *Recognising 3*, *Counting*, *Noticing red*,
  *Recognising shapes* — each a signal travelling roads drawn as splines, a comet along each leg
  at a twelfth of life's speed, a line of words as each leg lands, and *Again*. The engine, the
  region coordinates and the *Recognising 3* pathway are About Your Brain's; the other three
  pathways are written for this story and their times are set out in the story's notes for
  Michael to check. Beside the Jevons paragraph, the engraving `../art/stories/three-at-a-glance/jevons-1877.jpg`.
  **Words** are bold and capitalised, and headings in the story are bold and half a line closer
  to their text (17 Sep); each experiment carries a 0.5 px border. **Graph labels** follow one
  convention: the vertical label rotated beside its axis and centred (*taps*, *time in
  seconds*), the horizontal label centred under it (*number of dots*, *number of shapes*,
  *number you looked for*), and the legend only on the upper graph of a pair. **Nothing is stored.** Remember
  obeys the Maya flag and, since the text never refers to it, stays invisible while `maya` is
  false. **No References section**: the story has none yet. Reads `../js/cw-flags.js` and
  `../art/icons/three-dots-icon-256.png`. `CW_VERSION 2026-09-17 bf0397a`.
  Tested in Chrome (desktop app pane): round timing measured (Ready → dots 1.009 s, dots
  0.20 s, reveal 2.01 s later, fade 2.01 s after that, 0.61 s fade); preview and stop; full
  runs of *tap on 3* and *tap on 4*; every block level with its paragraph at 1280 wide, none
  overlapping; Experiment 2 run before Experiment 1; the by-number chart, the knob, the
  closing graph; all six blocks inside the story at 700 wide with no sideways scroll. **Not
  tested on an iPad, or in Safari by this session.**

### experiments/

- **`brain-bench.html` (15 Nov 2026)** — *The brain bench*, for the Brain lab: the Allen brain (283 named parts, `models/brain/`) as glass, turned with a finger; two sets that light (the basal ganglia, the thalamus) and one amber signal from the right eye along the model's own chiasm, tracts and radiations. Its words are for Michael. The eyes, the optic nerve and the dotted stretches are placed by hand; the region colours are placeholders. three.js r186, WebGL build. Not tried on an iPad.
- **`two-eyes.html` (12 Nov 2026)** — *Two eyes, two oars*, a sketch from a chat, the first bench of *Evolution of neurons*: one glassy creature with two eyes and two tails swims after a light she drags; each eye is wired to one tail and the light it catches drives that tail, so with the wires crossed it turns toward the light and uncrossed it turns away (pulses run along the wires). *Uncross the wires* / *Cross the wires*; *Slow down* / *Speed up* (slow from the start under reduced motion). One file, no shared scripts, not built to the interactives standard. Icon `two-eyes-icon-256.png`. Stamp `2026-11-12 5a16f88 · a sketch from a chat`.
- **`pond.html` (12 Nov 2026)** — *The pond*, a sketch from the same chat, the second bench of *Evolution of neurons*: 75 small creatures of three kinds (crossed wires, straight wires, no wires); light is food; a creature that has eaten enough splits, the young one keeping its parent's wiring 95 times in 100; the band at the top keeps each kind's share, the counts under it. The light wanders unless dragged. *Make the light burn* / *feed* (burning: the food is shared evenly and the light hurts, and the straight wires win), *Faster* / *Slower* (four steps a frame), *Start over*. The crossed wires take the pond in about a minute: Michael's ruling, not to be tuned. One file, no shared scripts, not built to the interactives standard. Icon `two-eyes-icon-256.png`. Stamp `2026-11-12 5a16f88 · a sketch from a chat`.
- **`the-day-the-moon-was-made.html` (12 Nov 2026)** — *The day the Moon was made*, a sketch from a chat: a small planet (Theia) strikes the young Earth in a flat slice of about 800 lumps (776 at the defaults), every lump pulling on every other; sliders for Theia's size and head-on to glancing; *Colours show heat* / *where it came from*; one finger slides the view, pinch or wheel zooms; the line at the top right names the biggest piece left circling the Earth in Moons. The two sizes are right and the numbers are not to be quoted; the page's note says so. One file, no shared scripts, not built to the interactives standard. No icon. Stamp `2026-11-12 47fb78b · a sketch from a chat`.
- **`two-galaxies-meet.html` (12 Nov 2026)** — *Two galaxies meet*, a sketch from a chat: two discs of stars swing past each other and, with *They join*, merge; the stars feel the two centres but not each other, and the slowing that lets them join is put in by hand (the page says so); *Stars circle with* / *against the visitor*, *They join* / *They pass*, sliders for the visitor's weight and how near they pass; one finger turns the view, pinch or wheel zooms. One file, no shared scripts, not built to the interactives standard. No icon. Stamp `2026-11-12 47fb78b · a sketch from a chat`.
- **`construct-coordinates-v2.html` (28 Oct 2026)** — *Construct Coordinates, second bench*: v1's page
  (`construct-coordinates.html`, left byte for byte as it was) with the six things of Michael's prompt
  `CWVault/claude/Prompt-Build-Construct-Coordinates-v2.md`; the report `CWVault/claude/Report-Construct-Coordinates-v2.md`,
  fifty-five pictures beside it in `Construct-Coordinates-v2-Oct28/`. Every construction is still a log of steps, drawing
  apart from the log; `glass.js` not touched. Numbers written the moment their point is minted; a hold at (0, √3) before the
  y axis is drawn (knob, 0.5 s); the first grid lines at full weight, each followed by a hold (knobs: how many, 3; how long,
  0.4 s), the holds added to the run; the words *x axis* and *y axis* at their screen edges, riding the axis on pan and zoom,
  gone when it is, sliding along the axis clear of every line, circle, point and number drawn that frame (and to the spot that
  covers least where nothing is clear); a tap on a crossing of the main grid constructs its fraction f = |y| / |x| — the line
  through the origin, the crossing with x = 1, the circle on (1, 0), then the length carried along both axes by *walk from 1*
  or *carry to 0* (a word in the panel; Michael to choose by looking at 2/3), the circles fading, the marks staying, the
  fraction stacked by `js/cw-number.js` left of the point, as tapped and then in lowest terms — all in the one copper of
  `js/cw-style.js` (the prompt said `palettes.json`, which has no copper); *clear fractions*; replay rebuilds the grid and
  then every standing fraction. Drag pans, two fingers pinch (v1 had no pan). A fraction takes 3 s (knob), half of it the
  three opening steps. Bench only: `window.cwConstruct` (the log and a clock that can be held, for the checks). Icon: the
  geometry lab's. Stamp `2026-10-28 da958b6 · construct-coordinates v2`. Checked in the pane on the Mac: the opening at the
  defaults, the pause, the three slow lines, the labels zoomed in, out, and with each axis pushed off, the five fractions of
  the prompt under both methods, skip, clear, replay; not the iPad. **v1 had been untracked** since the 16 Oct clear-out — its
  rename from `map-reveal.html` was never committed — so the rename, and `sound-benches/sound-workbench.html`'s move with its
  index line, landed in v2's commit; the clear-out's other deletions are still uncommitted on disk.
- **`time-lab.html` (4 Nov 2026, `ed18d0bb`)** — *Time Lab*, the Time lab bench, step 1: the 3D Earth (`js/3d/earth.js` on
  `scene.js`), small, above the mosaic and the timeline of `earth-3d-window.html` (7c), the timeline carrying the store's
  events as the Time Machine's deep line draws them and a year handle that is the lab's year; a tap on a period lights the
  span, brings the timeline up and puts the Earth at the span's older end; the handle moves the Earth. Loads `cw-style.js`,
  `cw-time.js`, `cw-panel.js`, `map.js` (for `cwWindow`), `deep-time.js` (for the More), and the 3D shelf as a module. The
  dated entry at the top of this file says the rest; the report `CWVault/claude/Report-Time-Lab-Bench-01.md`. Later the
  same day the 12,000 row gained its eight named periods (`PERIODS_12`), the names under the row in small capitals. Step 3 (5 Nov 2026): the page after Michael's first use — the commands under *How this works* with *Map* / *Globe* (the flat world) and *Full screen*, one fixed block of text under the Earth with the word of knowing, the mosaics centred with their labels reworked, the last million's placeholder periods, three bench switches made rulings; `Report-Time-Lab-Bench-03.md`. Step 4 (6 Nov 2026, `9eed2d35`): the timeline there from the start, the plaque gone, the year on the handle with its word of knowing, line one the thing touched over two six-line columns, the last million without numbers, a mark's stem tappable and *focus*/*back* in the gutter; `Report-Time-Lab-Bench-04.md`.
- **`earth-3d.html` (27 Oct 2026)** — *The Earth, in 3D*, the first Earth bench (Spec-Earth-3D, step 1): the 3D Earth **Step 2, 27 Oct afternoon (not committed):** the look by age — the picture's sea as the shelf wash on both grounds, the photograph fading to paint by 2.6 million years with two paints to choose from (*photograph painted / green and rock*, bench only), bare rock before plants, the islands, shelf rims, drowned band and dissolves before the model's reach, the deep ice, the limb shading and the haze; the slider by a square law. The report `CWVault/claude/Report-Earth-3D-Bench-02.md`. **Step 3, 28 Oct (not committed):** the slider to 4,567 million years by knots, the guessed ages by `globe.js`'s motion model with one seed for both globes and *another guess*, the blobs as meshes, the dark crust before oxygen, the molten Earth on the whole ball with the Moon's impact two ways (*quiet brightening / no flash*, bench only), the grade's word and sentence under the stage; *photograph painted* and *Lit* gone on Michael's rulings. The report `CWVault/claude/Report-Earth-3D-Bench-03.md`. **Step 4, 28 Oct evening (not committed):** this side of the seam — the ice-age sea from the Time Machine's curve and what it uncovers from ETOPO's floor, the ICE-6G ice with no snap at the seam, the sea's colour two ways (bench only), today's coasts and their word, honest.js's block under the stage and the kept picture through still.js with the block on it; the Moon's impact no flash only, on Michael's ruling. The report `CWVault/claude/Report-Earth-3D-Bench-04.md`. **Step 5, 28 Oct night (committed and pushed):** close in — the old globe behind a word and the Earth larger, pinch to Blue Marble's level 6 (500 m) with the turn slowing so the ground stays under the finger, the tiles of the picture and the data laid on the ball by the pieces' own shader, the coast and the ice at the view's detail, today's ground under the pieces near today, the cities and the map's places by the map's placer; and 4d's fine window and land lighter to 200. The report `CWVault/claude/Report-Earth-3D-Bench-05.md`. **Step 6c, 30 Oct (committed and pushed):** the stretch on the age line itself (flags, *stretch*, *back*, one pixel), the stand at every zoom, Blue Marble and the whole globe at the start, a zoom out about the centre, the new layout (*How this works* and *Current year* panels, the commands in order, the slider, the title line and the text box under the globe in a column the window's width), the window's size by one rule, full screen with margins and every command. The report `CWVault/claude/Report-Earth-3D-Bench-06c.md`.
  (`js/3d/earth.js` on `scene.js`) beside the 2D globe the Time Machine runs on, both at the same age and view, a slider for
  the age to 1,000 million years, *Blue Marble / old ground*, *Lit / even*, *Reset view*, *Keep this picture*; the dozen cities
  riding their plates. Bench only: today's ground at every age, and the line under the stage says so. See the 27 Oct entry
  under *Folders* for what it does and what was checked. Runs on phones at the floor tier.
- **`shelf-3d.html` (27 Oct 2026)** — *The 3D shelf*, one bench for every piece of `js/3d/` (Standard-Interactives §7:
  every new shelf piece gets a bench that shows it alone; Michael's ruling of 27 Oct: one page, not six). A word in the
  left column picks the piece, and the stage shows that piece alone on a plain ball (a quiet grey-brown from
  `cw-style.js`, lit from the upper left, a hairline grid every thirty degrees so a turn can be seen): *Scene and
  gestures* (turn, pinch, two fingers, tap — the readout says what was hit — Reset view), *Cut-away* (the quarter out,
  the faces drawn by radius with a ring every quarter, *Cut open* closes and opens it), *Noise* (noise3, fbm3 or cells3
  on the ball in grey, drifting with time), *Glow* (the one glow behind the cut ball, stronger than the Sun's so the piece
  shows, the faces clean), *Scale notes* (two sample notes with their brackets, turning with the ball, hidden on the far
  side), *Kept picture* (*Keep this picture*: 4,096 px on the long side with the notes, a caption and the credit). A line
  under the stage says what each piece is. Bench only: the corner readout (backend · tier · fps · the rate it must hold ·
  the tap), `window.cwView`; `?piece=` opens on a piece and the last piece is remembered for the session. Georgia, on
  parchment, the stage on `black`; the column stacks above the stage under 700 px; the phone gets the one frame and its
  line. Icon: the star's. Stamp `2026-10-27 34be853`. Checked in the pane on the Mac (WebGPU): each piece alone, the turn
  and the tap, the still 4,096 × 3,001.

- **`sun-3d.html` (26 Oct 2026; brought to the standard 27 Oct)** — *The Sun, Boiling (3D)*, the first bench on the shared 3D shelf: the 25 Oct
  sketch (`prototypes/3d-sketches/sun-boiling.html`, three r147 from a CDN, GLSL) rebuilt on `js/3d/` — three.js
  r186's WebGPU renderer with the WebGL 2 fallback, every shader in TSL. Granules (moving cells, warped, each
  brightening and fading, a fine grain at full tier), limb darkening, the cut-away with the core to 0.25, the
  radiative zone to 0.70 and the convection zone to 1 at true scale, the shimmer in the radiative zone that Michael
  liked, rolling columns in the convection zone, hairlines at the boundaries, the glow drawn first; the stage on `black`
  from `cw-style.js` in a parchment page, and every colour of the Sun from the `sun` group there (27 Oct). **Nothing
  spins when the page opens** (27 Oct); the boiling moves. Words: *Boiling*, *Cut open*, *Reset view*, *Keep this picture*
  (the still appears under the stage with *Save the picture*: 4,096 px on the long side, the two scale notes drawn on it
  where they sit on screen, the caption *The Sun, cut open.* and the credit under it; about 4 MB), and *Let it move* under
  reduced motion. A tap names the zone under the finger in the sentence and marks it in the legend, both in vermilion
  (27 Oct). **The scale notes are on the picture** (27 Oct, §5): *granules: drawn about fifty times too big* beside a patch
  of granules with a thin bracket, and *time: running a few hundred times fast* while the boiling runs; both turn with
  the ball and hide on the far side; the zones, the limb and the colours are true and say nothing. The credit sits under
  the legend. **Bench only:** the corner readout (backend · tier · fps · the rate it must hold and the display's refresh),
  `window.cwView`, and `cwBench(tier)` in the console, which draws twenty frames off-screen and waits for the card to
  finish each; `?log=1` writes every console error and warning under the stage (for Safari in the simulator, whose
  console cannot be reached); `?face=flat` and `?face=zones` stand in for the face shader when bisecting; `?slow=ms`
  busy-waits that long in every frame and `?slowAfter=ms` starts it that long after the page opens, to see the tier
  drops. Tiers: full adds the
  fine grain and the warp, middle drops the grain, floor drops the warp, the core's shimmer and the rising columns and
  draws the ball at 96 × 48 — the boiling, the cut and the true-scale zones survive the floor. Icon: the star's, until
  the Sun has one. Stamp `2026-10-27 34be853`. Committed 26 Oct on Michael's word after the ten-minute heat check passed on the
  iPad and the Mac; pushed the same day. Seen in the iPad Air (M4) simulator's Safari, iPadOS 26.5: WebGL 2 (the simulator has
  no WebGPU), 60 fps, the faces and the shimmer drawn, a tap naming the zone; on 27 Oct the notes slanting out over the
  limb in portrait, and the slowed page dropping to the floor.

- **`geo-2-glass-wright-window.html` (19 Oct 2026)** — *Wright Window*, the Wright window board (Geo 2: Glass
  Wright Window): a stained-glass window built by dividing a frame with parallel lines, the idea of
  `CWVault/claude/Worknote-Parallel-Window.md` after the straightedge board below did not feel right; an experiment
  page, to see how the board works and feels (Michael's brief, `CWVault/claude/Prompt-Build-Geo-2-Glass-Wright-Window.md`).
  A title, two placeholder paragraphs for his words, the board at 72vh and the window's full width
  (`figure.breakout.board`, as the lines board), one line naming the demo, nothing else. The board is `js/glass.js`
  as its window profile at level `wright` (palette Chartres, `fullscreen: true`); what it does is the level's,
  recorded under `js/glass.js` (the 19 Oct entry): a 10 by 10 frame of whole steps, numbered along the bottom and
  the left with no axis lines, resized by handles outside its sides until the first line, 1 to 20 each way, width,
  height and area shown while a side is dragged; a line pulled off any edge, a side of the frame or a line already
  drawn, parallel to it, across the one pane the hand moves into, settling on a whole step and never on the pane's
  own edges, lines meeting in T's; a tap colours a pane; every line lead from the first; the colour totals under
  the drawing area; Undo a word only; Glass only and Share the window alone; one demo, *Wright*. Tab icon
  borrowed from Stained Glass Circles until the story has a picture. Checked in the pane at 1280 × 900: the
  resize and its one op, two pulls and their T, a pull with no room doing nothing, colour, remove, the totals,
  Undo, Glass only, Share's preview, Save with its level, Open's guard, the demo to its end, a mouse pan outside
  the frame; not on the iPad, not Safari; full screen not seen working in the pane. `CW_VERSION 2026-10-19c`.
  Listed in `experiments/index.html`. Nothing in the gallery changes; `geo-2-glass-lines.html` is as it was.

- **`geo-2-glass-lines.html` (17 Oct 2026; revised 18 Oct; retired 24 Oct 2026)** — **Retired** on Michael's ruling 1 of 24 Oct 2026 (the audit's R1): the page, its demo log `models/logs/geo_halves.json` and its harness script `tools/glass-lines-constructions.js` moved to `_CW/outdated-files/glass-lines-retired-2026-10-24/` in their folder layout; its row left this index; `_redirects` sends the old address to the Wright window; level `lines` is gone from `js/glass.js` (the R1 entry under `js/`); two of its ideas are notes under Stained Glass in `CWVault/claude/Inventory-Glass-Stories.md`. As it was: *Stained Glass Lines*, the lines board: the second of the
  geometry series (Geo-2-Glass-Lines, after `active/geo-1-glass-circles.html`), the tool behind *Wright's
  Light Screens*, a story not yet written; an experiment page, to find out how the board feels (Michael's
  brief, `CWVault/claude/Prompt-Build-Glass-Lines.md`). A title, a few literal sentences, the board at 72vh
  (`js/glass.js` as its window profile at level `lines`, palette Chartres, the circle measured as it is
  drawn), one line naming the demo, nothing else — no story, no World, no pictures. What the board does is
  the level's, recorded under `js/glass.js` (the 17 Oct entry): the 2 × 1.5 frame in place of 0 and 1,
  resizable by a side until the first line, its width, height, diagonal and area shown while it is dragged;
  one free point outside the frame; lines across the whole board, fainter outside it; circles kept, their
  crossings hidden vertices; glass inside the frame only; Undo a word only; Glass only and Share showing the
  window alone; How this works *Lines*, *Circles*, *Colors* in placeholder words; one demo, *Halves*. Tab
  icon borrowed from Stained Glass Circles until the story has a picture. Checked in the pane at 1280 × 900:
  the resize and its numbers, the free point placed and moved, lines and their dots, a circle with no dots,
  a pane filled and one outside refused, Glass only, Undo, the demo, Share's preview, Save and Open; not on
  the iPad. `CW_VERSION 2026-10-17`. Listed in `experiments/index.html`. Nothing in the gallery changes.
  *Revised 18 Oct 2026 (Michael's first try; `claude/Prompt-Revise-Geo-2-Glass-Lines-01.md`):* the board
  takes the window's whole width at every width (`figure.breakout.board`, 100vw, centred, overriding
  story.css's fold back into the column below 760 px; the standing rule from that prompt: a board is never
  confined to the story column); it goes full screen on her first touch where the browser allows, *Exit*
  at the bottom right or Escape out (`fullscreen: true`); no circles; colour dragged across panes joins them
  into one sheet with lead round the outside alone, a tap still colours one pane; two fingers pan and
  pinch, the trackpad scroll pans, a mouse drag outside the frame pans. Halves ends with the four quarters
  as four sheets and Glass only. All of it the level's (`js/glass.js`, the 18 Oct entry). Checked in the
  pane at 1280 × 900 and at tablet width; full screen not seen working in the pane. `CW_VERSION 2026-10-18`.

- **`same-glass-bench.html` (15 Oct 2026; revised the same day on Michael's first impressions)** —
  *Same Glass*: a bench. Five literal instructions head the column. She makes a number as a
  rectangle from the 1 at the current resolution, taps *Fix* beside the readout to hold its area
  (*Fixed* lets go), and drags the corner along xy = N; it stops only at exact stops (width and height
  multiples of 1/q, area exactly N), and **every stop it passes or comes to rest on stays** as a
  rectangle. Outlines only, no glass yet: each in its resolution's colour (the strong version of
  that resolution's faint grid), half see-through so overlaps darken, labelled "w × h" just outside
  its upper-right corner; a label that would overlap one already placed is left out (zooming in
  brings it back), never shrunk. The area appears once, in the readout. Fraction or decimal by a
  tap on any number, kept in `localStorage` `cw-number-form`. *Color* opens Geometry's palette
  window (Chartres from `art/palette/palettes.json`); with a colour chosen, a tap on a key entry
  gives that resolution the colour, grid, rectangles and labels; with none, the entry's dot shows
  or hides them. *Clear* removes every rectangle, lets go of every held number and empties the key
  (its colours return to their own); the dial stays. The **resolution dial** (1, ½ … ⅒, 1/100,
  1/1000, 1/10 000) is its own `<script>` in the page, `CW.resolutionDial(host, {steps, index,
  isDim, onChange})`, kept separate to lift into `js/` when ruled a general tool. Several held
  numbers at once, each with its own corner colour (9 and 10 is the test). All arithmetic in BigInt
  fractions. Stands on `js/cw-number.js` and `js/cw-flags.js`; **not on `js/plane.js`**, whose zoom
  clamp (0.05–10) spans 200 where this needs ~10⁷ (a 9 m² strip at 1/10 000 is 90 km by 0.1 mm),
  so it carries its own view with plane.js's conventions. Tab icon
  `art/icons/stained-glass-circles-icon-256.png`. Listed in `experiments/index.html`.
  *Second revision, the same evening:* *Near* (the 1 in the lower-left quarter) and *Whole* (every
  rectangle, small margin) glide the view; labels read "9 = 1½ × 6"; *Fill* (off by default) gives
  each rectangle multiplied half see-through glass in its resolution's colour; while *Fixed* a
  one-finger drag anywhere moves the corner by doubling (`DOUBLING_PX` = 100 px of travel doubles
  or halves the width, the larger direction counts, right and down wider), landing only on the stop
  nearest by ratio and keeping every stop passed, the camera following; two fingers pan and pinch;
  her own zooming stops at *Whole* going out. *Then, on his word:* a drag from the 1 always makes a
  new number, held or not, so 9 and 10 can be held side by side again; *Fill* means no outlines, the
  glass's own edges standing for them. *Third revision, the same night:* *Join* draws straight
  pieces between the reached corners of each number at each resolution, tallest to widest, in the
  resolution's colour (never the curve; hidden with its resolution's dot); the camera moves by
  itself only outward and only when a rectangle would leave the visible plane (during a drag, after
  it until caught up, and during the glides after *Fix* and the dial), never inward; the readout
  reads area first, "9 = ⅕ × 45"; `FILL_ALPHA` 0.035; every word that acts is bold italic for now.
  *16 Oct:* under each held number, **Glass used**, the exact area its rectangles cover together
  (every resolution, overlaps once, hidden ones counted; narrowest whole, then each next's strip
  past the one before), climbing live; checked against Michael's values (9: 21, 34½, 60.9, 100.395;
  2: 3, 5). **Axes** solid and darker than any grid, over the glass, numbered in whole metres by
  `CW.axisNumbers` — its own `<script>` in the page (step 1, 2, 5, 10 … the smallest that leaves
  room; no labels when no whole number is on screen; 0 at the origin; a `negative` option for the
  other quarters without minus signs), kept separate for other benches to lift into `js/`.
  *16 Oct, later:* **How many ways** — each key row counts the stops its resolution has laid down
  for the selected number (dimmed, not dropped, when its dot is off), and *Total: n ways* counts
  distinct corners among the rows still showing; live, reset by *Clear*. The counted number is the
  newest fixed one; a tap on a held number's area selects another, shown by a quiet underline under
  its area when more than one is held (Michael to rule). Checked against his values for 2 (2, 4, 6,
  6, 6, 12, 6, 8, 10, 12, 30, 56; halves and thirds together 8; metres to tenths 32, matching an
  independent count). *Then:* the counts sit just right of their fractions under a centred title,
  *Number of / Rectangles*; and a **new resolution lays down all its stops by itself** — the corner
  glides to the widest, then walks to the tallest one stop at a time, `AUTO_STEP_MS` (500) between
  landings — stopped by her own drag, *Fixed* or *Clear*. `CW_VERSION 2026-10-16c e0db3ba`.
  *16 Oct, trials:* **Every cut** sweeps every cut from whole metres to the dial's (1, ½ … 1/q),
  each corner once, for the selected number, as one key row "every cut to q" with its own colour
  (2: to 10, 32; to 100, 498, 117 between ¼ and 4 m; to 1000, 6 832). **Pace**: a sweep aims at
  `SWEEP_MS` 3 000, one rectangle every 3 000 ÷ n ms, clamped to `DELAY_MAX_MS` 500 and
  `DELAY_MIN_MS` 15. **Sound** (Web Audio, generated, woken by her first tap): slower than
  `TICK_LIMIT_MS` 80 a 20 ms filtered-noise tick per rectangle, faster a shush following the rate,
  fading in about half a second; *Sound* toggles it, on by default (Michael to rule), held for the
  visit. Drawing: outlines are each rectangle's two edges off the axes, culled to the screen, one
  path per key row — 0.4 ms a frame at 498 rectangles, 1.3 ms at 7 386 on a Mac (iPad not
  measured). Glass used is summed over one common denominator (37 ms at 6 889 rectangles, was 425)
  and written from the BigInts; a fraction past 12 digits folds to "21 and a fraction 40 digits
  long", a tap opening it. The view recovers if the page opened with no size.
  `CW_VERSION 2026-10-16d 05ccc2c`.
  *16 Oct, later:* **Tiles that flow** — the glass shown being cut: the source (N × 1, or the stop
  nearest square for an N not whole) is cut at the rectangle's cut, and its N × cut² tiles move one
  at a time, reading order to reading order, into the rectangle, then fade into it and its label
  (`TILE_CUT_MS` 400, `TILE_FLOW_MS` 2 000, `TILE_MOVE_MS` 350, `TILE_FINISH_MS` 450). Played once
  for the first rectangle of each new cut in a sweep (the sweep waits), and on a tap on a label;
  never above `TILE_LIMIT` 200 tiles (a tapped label there flashes its rectangle) nor for Every cut.
  The flow shushes like a sweep. A tap on the plane pauses a sweep and the next goes on (only a
  real drag of the corner ends one). **Mirror**, never briefed to Claude Code ("revision 4"),
  built on the bench's own reading: every rectangle, its fill and its Join drawn in all four
  quarters, the axes numbered on every side without minus signs, *Whole* framing all four; the
  1, the corner, labels and tiles stay upper-right. **The column** is now the working parts only,
  in parts spaced by two CSS variables and ordered by `order` (How this works; the numbers; the
  dial with *Every cut*; the key; Near Whole Mirror; Join Fill Color; set apart, Sound Clear);
  the instructions moved into **How this works**, Geometry's movable window, six ideas each
  opening its explanation in Michael's words. Only the words that act are bold.
  `CW_VERSION 2026-10-16e 6f826b1`.
  *17 Oct:* a **new number starts at whole metres** (dragging from the 1 sets the dial to 1, no
  sweep; earlier numbers keep their rectangles). **Clear is the opening state**, and the bench now
  opens in it: rectangles, numbers and key emptied, dial at 1, view at *Near*, Mirror, Join and Fill
  off, every panel shut, then 2 made and fixed; only *Sound* is kept. **Share**, Glass Geometry's
  (`js/glass.js`: `sharePostcard`, its preview and name-and-note box, `doSaveImage`,
  `renderPostcardPNG`, then `navigator.share` or a download), rebuilt in the page because those
  functions are private to Geometry's module: the picture is the current view at its pan and zoom
  (not the glass's bounds), on Geometry's postcard mat, 1 200 px wide, with *Labels*, *Grid lines*
  and *Axes* chosen at sharing, all off by default; nothing from the column; made on her device.
  `CW_VERSION 2026-10-17 b6cae21`.

- **`join-bench.html` → `active/deep-time.html` → `active/time-machine.html` (9 Oct)** — *The join*, built 6 Oct 2026 and **hung 7 Oct on
  Michael's word as Deep Time**, beside the Time Machine in the gallery (`stories/gallery.json`, slug
  `deep-time`, picture `art/gallery/deep-time-gallery.png`, a slate frame), the bench retired to
  `../../outdated-files/join-bench-2026-10-07.html` and its addresses redirected in `_redirects`
  (`/experiments/join-bench.html`, `/experiments/join-bench`, `/experiments/deep-time-join` → the page).
  The page's own words replace the bench's; everything below still describes it. The nested bar driving the Time Machine's map,
  Stage 4 of `CWVault/claude/Plan-Deep-Time.md`, and the one engine change the thread needs. **In
  `../js/map.js` (that day): a second base.** `opts.time.deep = { seam, plates, coast, onChange }`;
  past the seam in years ago (2.6 million unless said) `map.setTime(year)` shows the globe
  (`../js/globe.js`, which the page loads; absent, the map says so on the console and shows today)
  in the stage over the tiles, the sea and the marks — a `.cw-deep-base` host, parchment, the globe
  centred and sized to the stage's shorter side — and this side of it the pyramid with the sea and
  the ice as before. The globe opens centred where the map was looking; it arrives pulling away
  from the ground (opacity and a scale from 2.4 to 1 over half a second; reduced motion, a fade)
  and leaves coming down to it. Over it nothing of the map responds: its host stops pointer, wheel
  and click; its own drag turns it. `map.deep()` says whether it is on and how sure the positions
  are; `onChange(on, grade, why)` tells the page. **Globe, map or both (7 Oct):** `opts.time.deep.view` and `map.deepView(v)`,
  held across the whole span — past the seam the host shows the chosen view(s) of the pieces, two
  instances side by side for *both* sharing one seed; this side of it *map* is the pyramid alone,
  *globe* the globe with today's coast over the pyramid, *both* the globe in the right half beside the
  pyramid (`.half`). `map.deepReguess()` is the word *another guess*; `map.deepClimate(on)` the word *Climate*, on both
  views. The bench's words *See it as: Globe · Map · Both · Climate*. The bench: the bar, the words (the year, the
  grade, its sentence), the map with the Time Machine's opening box and, since Stage 5, the ice-age sea-level curve
  (`stories/curves/sea-level-ice-ages.json`) and the curve words under the bar.
  Lesson: the globe must measure its host's layout width, not its drawn width, or it sizes itself
  to the scaled-up arrival. Reads `../art/icons/time-machine-icon-256.png`. **9 Oct 2026 — the one
  store:** the page's events file now holds every event, deep and after the ice (see
  `stories/deep-time-events.json`); the After the ice bar draws the 109 timeline records as its marks,
  labels heavier first, and a tap on one opens its More with the stepped three-line date (the
  Time Machine's), a September survivor's summary without the word More. `js/deep-time.js?v=2026-10-09`
  on this page and both benches (`globe-bench.html`, `deep-time-bench.html`, restamped). `CW_VERSION 2026-10-09 20ce31e`.
  **9 Oct 2026, later — Michael's five points, four built (`CW_VERSION 2026-10-09b 924933f`; `map.js`, `globe.js`
  and `deep-time.js` at `?v=2026-10-09b` here and on the two benches):** (1) the flat map alone fills its area —
  in `../js/map.js` the deep base, past the seam with *Map* chosen, grows the box to the map's 2:1 at its full
  width within the window's cap (`STAGE_MAX_FRACTION`) and brings it back when the globe returns or the ground
  does, and `.cw-deep-base` clips so past the cap the poles crop evenly, as the pyramid crops them; in
  `../js/globe.js` the flat projection takes its host's whole width, only the disc capped at 560 px. (2) The
  map's words — the grade, its sentence, *See it as*, Climate, another guess — sit below the map in `#mapwords`;
  above it only the year and the event's summary. (3) **The passing line**, an experiment, his to keep or cut:
  as the marker passes an event on the deepest open bar the page posts its name and summary marked *just
  passed*, with More, the one nearest where the marker now is when a jump crosses several; `js/deep-time.js`
  gives `events()` and `span()` for it. (4) A mark is a short vertical bar under the body, not a dot, the tail
  running older from it. The fifth point, the graph tool, is lane D of `CWVault/claude/Prompt-Build-One-Timeline.md`,
  the Stage 7 brief. Checked on the Mac: *Map* at 300 million years grows the box from 397 to 505 px and the
  map is 961 wide; *Both* and *Globe* bring it back; the ground at 10,000 years brings it back and the tiles
  redraw; a walk across the dinosaurs' bar posts the Great Dying, Dinosaurs, Triassic ends, Archaeopteryx,
  Flowers in turn; 179 bars drawn (the oldest grains still past the root); no console errors.
  **9 Oct 2026, later — lane C: this page retired into `active/time-machine.html`** (see that entry).
  **9 Oct 2026, evening — lane B, the line in the Time Machine's form (`CW_VERSION 2026-10-09c 966da51`;
  `js/deep-time.js?v=2026-10-09c` here and on the two benches):** `../js/deep-time.js` rewritten — every level is
  a line, the periods on it quiet tinted segments with their edges ticked and their names on them (the short
  name, or none, where it does not fit), the blue envelope over the chosen period with the funnel down to the
  next line (the Time Machine's Focus window at every level), the marker on the deepest line and a copper tick
  on every line above, the marks as short bars under the line with their tails, the curve band under the
  deepest line as before. Tap a period: the envelope settles on it and it opens beneath; tap it again and it
  closes. Drag an end of the envelope (or its body): the line below follows, any deeper line closes, and near a
  period's edge the end clicks into place (a detent, 9 px); snapped, the envelope and the funnel's edges are blue
  and the funnel's space says the period's name; free, the envelope is white and the funnel says the span
  ("about 133 million years"), and the line below is "part of" its period, its segments clipped. A line's left
  end reads **0** over the years ago, its right end the duration over the years ago (or *now*). A crowded line
  thins its marks, heavier first, so no two sit within 3 px (the rest show on the line that has room; the
  landmarks of lane E are the real answer). The filled bars, the piecewise stretch of a thin chunk and the
  twitch are gone: a hairline is a hairline, a thin segment keeps its finger-sized hit area, and any segment
  opens (a leaf opens as a line of its events alone). New in the api: `focus(a, b)` sets the deepest envelope to
  a span; `path()` names a free span as its length. The page's words rewritten for the window. Checked on the
  Mac and at 375 px: Animals then The dinosaurs open as three lines (396 px high); the whole chain to After the
  ice is seven lines (868 px) with 51 of its 111 marks drawn and 17 labelled; a drag of the dinosaurs' younger
  end turns the envelope white at "about 133 million years" and snaps blue again at 66; the phone shows
  First life, Oxygen, Ancestors and the short names, the young Earth and Animals too narrow for a name; no
  console errors. Screenshots `Claude outputs/deep-time-lane-b-lines.jpg`, `-phone.jpg`.

- **`globe-bench.html` (6 Oct 2026)** — *The earth from space*: the nested bar of deep time over a
  globe, Stage 3 of `CWVault/claude/Plan-Deep-Time.md`. **`../js/globe.js`** (new that day; 12 Oct 2026: through Molten the
  ball fades with the age, magma at 4.6 billion, black by 4.4, the sea's blue by 4.0; **12 Oct, evening — the skin:** the globe
  and the flat deep map are drawn per pixel, the projection inverted to the sphere, an id raster of the plates for the age, the
  plate's rotation inverted, the skin read where the point is today — today's ground picture (`../art/maps/world.webp` with its
  vegetation) for *measured* and this side of the seam, the rock grain of `../art/globe/` for *inferred* and *fitted*, no skin for
  *guessed* and *invented*; the passes at half the CSS resolution, scaled up; the flat fills stand in while the globe itself is
  dragged; a limb shading and a haze at the rim; **Molten to black, twice** from Michael's maps in `../art/globe/` — crust where
  the cooling value is below a threshold rising with the age, the cracks glowing and dimming, the Earth assembled molten at 4,567,
  crust by 4,558, a faint uncertain sea from 4,548, the white flash at 4,510 (Moon forms), molten again with the maps turned 137°
  and flipped for a different crust, crust by 4,480, the sea's blue by 4,400 — each phase with its own sentence (`MOLTEN_WORDS`),
  `onMolten(phase, ma)` and `moltenPhase()` the hook for the stories; `skinMs()` for checking; `textures: false` keeps the flat
  fills; **the cities**, later that night: `cities` (the file), `citiesOn`, `setCities(on)`, `cities()`, drawn after the land and
  the wash, each pinned to its plate, fading over twenty million years before its piece's birth) —
  `cwGlobe(host, opts)`: a canvas disc, orthographic; reads `../stories/plates/continents.json`
  and, for a year, turns every living piece of continent by its plate's rotation (slerped between
  the file's samples, precomputed to a 3×3 per plate per draw) and draws them as one fill, never
  the pieces outlined one by one (the model's terranes would show as lines), with a thin stroke
  in the land colour closing the hairline gaps between neighbours. **The five words of knowing (7 Oct 2026; Ideas-Ledger *Invented land,
  honest about it*)**, by age: *measured* below 200 million years, drawn solid; *inferred* to 540,
  the land drawn seven times shifted in longitude at low alpha, firm north–south and smeared
  east–west; *fitted* to the model's reach (a billion years), a wider smear; *guessed* past the reach
  while cratons exist, to 4 billion — the pieces' real birth ages are in the file now, and each is
  placed by the model's last position plus a random slow drift from a seed (about half a degree per
  million years), so that going back the accuracy falls to chance; drawn pale with a dashed edge
  round the union; *invented* before the oldest rock, to 4.4 billion — random blobs whose total area
  is the crust series of `stories/curves/crust-and-land.json`, shapes and places from the seed, drawn
  paler with a dotted edge; *none* above 4.4 billion, a dark red ball; and this side of the seam
  *ground*, today's coast and the shelf's edge as lines over pale land. The seed holds while the
  marker moves; `reguess()` draws a new one (the word *another guess*, present in the guessed and
  invented grades) and every visit begins with its own. `setProjection('flat')` draws the same rings
  equirectangular on a 2:1 canvas, each ring unwrapped and drawn three times a world apart so one
  across the seam shows whole, a drag panning east–west; the bench's words *Globe* and *Map*. Each
  grade has its sentence (`cwGlobe.GRADE_WORDS`). **The island and the climate (7 Oct, later):** inside
  each guessed or invented piece, the part that probably stood above the sea — the land series of
  `crust-and-land.json` over its crust series, the ring shrunk toward its centre by that share — in
  the land colour inside the pale drowned crust. `setClimate(on)` (the word *Climate*) washes the land
  by a MODEL, said so in `cwGlobe.CLIMATE_WORDS`: green everywhere, dry in the belts 15° to 35° either
  side of the equator and in the middle of a big continent (the land drawn flat into a 180 × 90
  raster and eroded five times, two degrees each, the survivors washed dry), white at the poles down
  to a latitude in the cold ages (the Huronian, the Ordovician, the late Palaeozoic, the Cenozoic from
  34 million years in the south and 2.6 in the north) and white all over in the snowballs. Not yet the
  rocks: the climate atlases can replace the rules later. Today's coast (the world pyramid's `contours-0.json`) is
  drawn as a line for the last five million years, fading. A point behind the globe goes to the
  limb, and between two hidden points the path walks the limb's arc, not a chord (a chord filled
  wedges across the disc); a ring with no point facing us is left out altogether (traced, it looped
  the limb and wound the whole disc inside out — the sea-and-land swap of Michael's iPad test).
  **Drag turns the globe** in Michael's standard view (the ruling of 6 Oct, amended that evening):
  north up at rest, east–west about the pole without limit, north–south by tilting until a pole faces
  us, a right drag moving the surface east whatever the tilt; drawing on it waits for a drawing tool. `setTime(ma)`, `turn(lon,
  lat)`, `grade()`, `destroy()`. Driven here by `../js/deep-time.js` (`onYear`). Measured on the Mac
  in the desktop app's pane at 520 px: a draw averages 6 ms, worst 25, and a sweep of the year
  runs at the display's frame rate; **not yet seen on an iPad**. Reads `../art/icons/time-machine-icon-256.png`.
  `CW_VERSION 2026-10-07 2bfb1fc`. Short addresses while Michael tests on the iPad, in `_redirects`
  (302, not a move): `/experiments/deep-time` and `/experiments/deepTime` open this bench,
  `/experiments/deep-time-bar` the bar alone, `/experiments/deep-time-join` the join.
- **`deep-time-bench.html` (6 Oct 2026)** — *Deep time, in sections*: the nested bar alone, Stage 2
  of `CWVault/claude/Plan-Deep-Time.md`. **`../js/deep-time.js`** (new that day; 12 Oct 2026: events on the deepest line only, the Earth's title from the tree,
  the bands 12 px in the line's colour, one-line margin titles "Animals 720 Ma", no dates row, the knob above the band with its
  age, the range readout — see `active/time-machine.html`, 12 Oct; **13 Oct 2026: the pictures in the Mores** — `cwDeepTime.pictures(url)`,
  `pictureHTML(p)`, `moreBody(key, paragraphs)` and `wirePictures(box)`, reading `art/stories/deep/manifest.json`; `moreHTML(rec)`
  now places an event's pictures by `event-<id>`; the `.cw-pic` and `.cw-pic-large` styles) — `cwDeepTime(host,
  opts)`, a shelf module mounted into an element as `glass.js` and `map.js` are: one SVG; the top
  bar is the whole of Earth from `../stories/deep-time.json`; tap a chunk and it comes down as a
  bar of its own at three-quarters width, attached by two lines and a pale trapezoid to the gap it
  left (the Time Machine's Focus window, repeated); tap it again and it goes back up; a chunk with
  nothing underneath comes down as a leaf bar and its body twitches when tapped. Widths are honest
  (6 Oct, evening, after Michael found the ice ages and After the Ice drawn alike): a chunk is as wide
  as its years down to a three-pixel floor, so After the Ice is a hairline and the lines fan out from
  it; a chunk thinner than a finger gets an invisible 28 px hit area over its neighbours, the thinnest
  on top; the bar's time scale runs piecewise through the boxes so marks stay inside their chunks. Chunk names fit
  or fall back to `short` or to nothing (the colour carries it; on a phone most do). Every bar has
  its name and span above it; the deepest bar's `knownFrom` line sits under the readout, cut to
  fit by words. Marks: a dot at the oldest evidence, a faint gradient tail older for `tail`, labels
  in two rows dropped where they collide; tap one and the marker goes there (`onMark`). The copper
  marker lives on the deepest bar, a knob to drag and a strip under the bar to tap, and shows as a
  tick on every bar above; the readout counts *ago* only — billions, millions, thousands of years
  (the ruling of 6 Oct). `onYear(ma, storeYear)`, `onBar(bar, path)`, `setYear`, `open(names)`,
  `destroy()`. **A curve under the bar (Stage 5, 6 Oct):** `setCurve(curve)` draws a curve file along the
  deepest bar's span as a band (low to high, soft) with the value as a line, a second series if the
  file has one, the unit and the scale at the left, the first sentence of `howSure` at the right, and
  the value at the marker in words (`say`; a tiny fraction becomes 'a millionth'); the axis never zooms
  into a sliver, so a tight band stays thin rather than filling the box. The words under the bar on
  this bench and the join's — *Sea level, Oxygen, Day length, Minerals, Sun and inside* — turn one on
  at a time. Checked at desktop width and at 375 px. **The marks from the store (Stage 6, 7 Oct):** given `events`, a bar's marks are the
  store's events whose age falls in its span, labels placed heavier first; `onMark` hands over the
  record; `cwDeepTime.moreHTML(rec)` renders the More as the Time Machine page does, with a
  known-from line and the place of the evidence. The hand-over to the Time Machine's own line
  at the bottom rung is an event here, the mounting into `active/time-machine.html` is Stage 7.
  Reads `../art/icons/time-machine-icon-256.png`. `CW_VERSION 2026-10-07 2bfb1fc`.
- **`time-passing-bench.html`** — bench: **Time-passing, in operation** (30 Sep 2026; Michael asked to
  see Naomi Devil's *Idő-töltés* work and is wondering about a page). A simulation of the
  sculpture's mechanism from the artist's own description (no film was found): two radial
  gratings over a blue-violet light, drawn once each to an offscreen canvas and composited
  with `screen`, one turning at a motor's pace, with a few more spokes than the other — the
  difference in spoke count is the number of lobes in the moiré, so *two more* gives the figure
  of eight the artist calls the infinity sign; the moiré turns N/d times faster than the disc.
  Schöffer's hourglass sits on a square mount that turns once every fifty seconds, its sand
  running into whichever bulb is lower and turning over with it. Words, not buttons: Turning /
  Turn, the spoke count (48, 60, 90), the other disc's surplus (the same, one, two, three more),
  the motor (slow, medium, fast), *Just one disc*; a drag on the picture turns the disc by hand.
  Credit and licence in the page's note. **Pictures:** `art/icons/time-passing-icon-256.png`
  (the tab icon, Michael's crop of the photograph, squared on the disc) and
  `art/stories/time-passing/devil-time-passing-2016.jpg` (the crop as he sent it, in a folder by story like the others), both from Darabos György's
  photograph on Wikimedia Commons, CC BY-SA 4.0, uploaded by the artist; the crops carry the same
  licence and credit. The sculpture is the artist's copyright; the simulation draws the
  mechanism, not the work. Seed: `CWVault/03-SEEDS/time-passing-moire.md`. Tested on the Mac in
  the built-in browser. Not hung.
- **`time-machine.html` → `active/time-machine.html`** — **Time Machine**, the new After the Ice (30 Sep 2026; built here as a bench and **hung the same day on Michael's word, beside After the Ice**, which stays on the wall for now: `stories/gallery.json` slug `time-machine`, picture `art/gallery/time-machine-gallery.jpg` (800 px), frame `#4a4e9e` (the stripes' blue-violet, Claude's choice), width 8, medium; `_redirects` from the experiments address. The picture and the tab icon `art/icons/time-machine-icon-256.png` (shared with `experiments/time-passing-bench.html`) are Michael's crop of Darabos György's photograph of Naomi Devil's *Idő-töltés*, Wikimedia Commons, CC BY-SA 4.0, uploaded by the artist; the crops carry the licence, and the introduction page carries the credit. The original crop is `art/stories/time-passing/devil-time-passing-2016.jpg`. Built from the Time
  Machine mockup in `CWVault/claude/mockups/` and the prompt of 30 Sep; the worknote the prompt
  names, `Worknote-Time-Machine.md`, was not on disk when this was built, and the mockup and the
  prompt were the brief). An introduction page (kicker, title, the first paragraph of
  `Story-After-the-Ice.md`, *Next*), then two lines and the map. **Main** is the whole span and
  never rescales; the **Focus window** on it (drag the band, drag either end, tap the line to
  jump) sets the span of **Detail**, two-thirds of Main's width and centred, lines running from
  the window's ends to Detail's ends, the years after 0 and the years ago in bold at each end.
  Detail is `js/timeline.js` (its packing, at most `DETAIL_ROWS` = 4 label rows and the lightest
  lose their label, not their mark; the soft stretch of an uncertain date; the shared picking;
  the plane's 1–5–10 ladder for its ticks, unlabelled — the ends say the years). The copper
  **Year handle** lives on Detail: tap empty Detail to move it, drag it, tap a mark to select
  and move it there; the Focus window carries it along. Under Main at the left, the handle's
  year in after-the-ice years, and a copper tick on Main. The **summary block** under Detail,
  Detail's width, reserved space: the label in bold, the summary, *More*; More opens the
  stepped date line (CSS, `Timeline-Stories.md`), the paragraphs and the references in
  `cwWindow`, Glass Geometry's window as `map.js` carries it. The **map** is the world pyramid
  on the whole earth, the timeline's width to start, one line under the summary block, nothing
  below it; bars at its left and right edges (the page's, in place of `map.js`'s left bar) and
  `map.js`'s own strip at the bottom stretch it, the left bar over the column to the page's
  edge; *reset* puts it back. A tap on an event centres the map at her zoom; a tap on a place
  selects its event (several at one place: the one in the window nearest the handle). The map
  takes the handle's year through `map.setTime(year)` (new in `js/map.js`, 30 Sep): the sea
  follows `stories/curves/sea-level.json`; **no past ice or vegetation layer is rendered in
  `art/maps/`** (the pyramid has today's `ice` and `vegetation`, and the shallow-sea layer), so
  those show today's ground and say nothing; the console says so once. The **column** is
  `#htw-panel` in `../css/htw.css` (Glass Geometry's, shared with Wordplay since 29 Sep — no new
  shelf file was needed): *How this works*, Timeline and Map (each a `CW.createInfoPanel`
  with the mockup's words, over the stage or the map, one at a time), *What I've seen* (filters
  to the events she has tapped, stored under `cw-after-the-ice` as After the Ice does; the word
  is present once she has seen something and turns copper while on), the curve words *People*
  and *Sea level* (one at a time; tap again to hide), and *When were there a billion people?*
  **Curves:** a soft filled silhouette above Detail along its span, no axes, one number at the
  handle said with "about"; People scales to the largest value in the Focus window, Sea level
  keeps one scale for the whole span. **The recorded question** replays three steps from data
  in the page (`QUESTIONS`: a list of actions with durations and a line each — the bench's own
  shape; Glass Geometry records an operation log with one speed, not steps): open the window
  to the whole span, show People, drag the handle to a billion; then it says what was found
  (about 1805). A tap anywhere stops it, and the arrival run (the Focus window sweeps from the
  ice to now, then settles on 4 000–7 500). **Data:** `../stories/after-the-ice-events.json`
  and `../stories/timeline-events.json`, merged at load — where a new event covers the same
  thing as a September one the September one is dropped: the record's own `replaces` field names
  it (30 Sep to 9 Oct the page held 15 pairs as `SAME`, in neither file; since 9 Oct those are
  Replaces lines in batches 1 and 2 and the samples, and `SAME` is gone — every retirement is in
  the data, 86 ids by batch 7), and `CUT` in the page drops the two September records Michael cut
  with no replacement (`lead-socrates-2` Heraclitus, 1 Oct; `lead-frank-3` Aldini, 8 Oct), no alias.
  **9 Oct 2026, batches 5 to 7 loaded:** 111 events on the line (109 from the batches, plus `jomon` and
  `starry`, the last September records standing); `CW_VERSION 2026-10-09 20ce31e`. **9 Oct 2026, later — the
  one timeline (lane C of `CWVault/claude/Prompt-Build-One-Timeline.md`, on Michael's rulings of that day;
  `CW_VERSION 2026-10-09d 35d25b0`; `js/deep-time.js?v=2026-10-09d`, `js/globe.js?v=2026-10-09b`,
  `js/map.js?v=2026-10-09b`):** this page opens on the Earth line and Deep Time folded into it. Above Main sit
  the deep lines (`#bar`, `../js/deep-time.js`, `../stories/deep-time.json`); when she opens the last period,
  After the ice, the module lays that line out but does not draw it (`handoff: { line, gap }` →
  `onHandoff`), its funnel ends on Main — the `#lines` block is placed at the funnel's foot
  (`margin-left`, `width`) with Main's line `MAIN_Y` below the bar's svg — and the copper handle takes over
  from the marker: the handle drives the map and sets the deep marker so the ticks on the lines above follow.
  The arrival run sweeps once, the first time After the ice opens in a visit (the descent is deferred). Close
  After the ice and `#lines` hides (`.off`), the marker returns, and the summary block shows the deep event
  tapped or *just passed* (the passing line from Deep Time; only the deepest open line's own events). **The
  one store:** this page reads `../stories/deep-time-events.json` alone — Main's events are its
  `after-the-ice` records (a `legacy` one keeps its blurb and has no More), her line's old ids resolve through
  its `aliases` — and no longer reads `after-the-ice-events.json`, `timeline-events.json` or `places.json`
  (`SAME`, `CUT`, `plain()`'s callers are gone). **The map** takes `time.deep` (the globe past the seam, the
  five words, the climate wash), with `view: 'map'` as this page's default — the ground this side of the ice
  ages, the flat deep map past them; Globe and Both are hers — and the sea from `sea-level-ice-ages.json`;
  the grade word and its sentence sit under the map in `#mapwords` (Michael, 9 Oct). **The column** gains
  Globe · Map · Both, Climate, *another guess* (present only when the word is *guessed* or *invented*), and
  the deep curves Oxygen, Day length, Minerals, Sun and inside (fetched from `../stories/curves/` on first
  use, drawn under the deepest deep line; one curve at a time across both kinds; lane D makes a tool of
  them). Detail's ends say "years after the ice" (the viewing's `name`), not "years after 0" — one phrase.
  The intro's first viewing is *The whole of time*; the China and Egypt viewings open as before, with no
  deep lines (a fixed viewing of its own). The Timeline and Map panels' words rewritten. Checked on the Mac:
  Main's ends land on the funnel's foot to the pixel; the sweep runs once; Socrates selects and the map
  follows; `gobekli` resolves to Göbekli Tepe and a cut id to nothing; closing After the ice restores the
  marker; no console errors. **9 Oct 2026, night — lane D: labels, the measurer, collapsing** (`CW_VERSION
  2026-10-09e 05aa2bd`; `js/deep-time.js?v=2026-10-09e` here and on the two benches; from Michael's second
  chat of the day, `CWVault/claude/Prompt-Build-Timeline-Labels.md`, restated as lane D of the brief; his ruling
  of the same night in Rulings, *The one timeline* 4, amended): in `../js/deep-time.js` every line has one label,
  centred above it on a line drawn out to both ends with end ticks, as on a drafting drawing — the period's name
  and its length when the envelope above is snapped ("The dinosaurs, 186 million years"), "about" and its length
  when free, "The Earth, 4.6 billion years" at the top with no dates — and every other line its two dates in
  years ago at its ends; the 0 at the left edge, the name at the left and the funnel's label are gone; a label
  wider than its line stays centred and never leaves the svg. Main, the last rung, gets its label above it the
  same way ("After the ice, 12,000 years") from the module, and keeps the Time Machine's readouts below. **The
  measurer** is the envelope: a free envelope's two ends are the markers and the line below reads the length
  ("about 132 million years"); no markers of their own were built (Michael to say if he wants a measurement that
  opens nothing). **Collapsing:** once more than two lines show, *Collapse* at the top right of the lines folds
  every line but the top and the bottom into strips (`STRIP_H` 64: the label in line above, a 30 px bar of the
  periods with 42 px hit areas, the envelope's outline over the open one, the copper tick, *Show* at the right);
  the top line keeps everything but its events; *Show all* unfolds; a tap on a period of a strip opens it (the
  tap rule as it is). **Collapse by itself**, a word in the column for Michael to compare (`bar.autoCollapse`):
  going a level deeper folds every line above the parent, so two whole lines always show, the strips the way
  back. Checked on the Mac: the three-line stack 350 px high (396 before); collapsed 264; the whole chain to
  After the ice with collapse by itself 492 px (868 the night before) with Main whole beneath; the free
  envelope reads "about 132 million years" with its dates 252 and 120 million years ago; no console errors.
  Screenshots `Claude outputs/time-machine-lane-d-*.jpg`. **10 Oct 2026 — the timeline stack** (`CW_VERSION 2026-10-10
  a8a4323`; `js/deep-time.js`, `js/globe.js`, `js/map.js` at `?v=2026-10-10` here and on the two benches; from
  `CWVault/claude/Prompt-Build-Timeline-Stack.md`, Michael's second chat of 10 Oct with Claude Code's amendments of the same
  afternoon at its foot; it supersedes lane B's blue envelope, lane D's centred labels and collapse words, and lane E's
  panel): **(1)** the tree is `Periods-Deep.md` (see `stories/deep-time.json`); five Earth-line events renamed in the
  `Events-Deep` files (Moon forms, Oceans form, Oxygen alone, Rust, Animals, fossils) and the twelve of the Earth line
  carry `**Line:** earth`, which the generator writes as `line` and `weight` 3; a period tapped behaves like an event
  tapped — its summary in the block from `stories/deep-time-periods.json`, More in the window (the official name
  small, the span line, the paragraphs, known from, the references), the marker to its beginning, its line opening
  beneath; **(2)** each period a band 6 px high in its glass colour with its name above in italic (dropped where it
  does not fit); the window a clear lens — a 1 px ink edge, a faint white wash, an ink grip at each end; titles in a
  left margin, right-aligned, the name over the span in grey (a free span its length alone, "about …"), the Earth's
  centred above its line; the two dates in years ago at an open line's ends; each event a 0.8 px ink line from the
  strip to its label, an unlabelled one a short line; a line is a box measured after its labels are placed (the
  dates row, the names row, the strip, the event lines, up to four label rows, a gap) so nothing collides, and the
  cone is drawn behind; which events get labels: those whose `line` is this line or a wider one first, then by
  weight, room permitting; **(3)** the stack: a line is open or closed (a tap on its title), lines beneath a tap are
  removed; the opening scene is every line down to After the ice, closed, no cones, the After the ice line beneath
  with the close-up (the arrival run sweeps once there); a period tapped opens its line beneath and closes every
  line above its parent (the amendment); tapped again, its line and everything beneath go, the marker staying; a
  window dragged opens the next line; a cone appears at a junction once she has acted there; **(4)** the column:
  *Globe* under Map, one word that reads Map while the globe is up; Both, Collapse by itself and *When were there a
  billion people?* are gone; **(5)** no place names on the map at rest — a tapped event's place is named and the map
  goes to it (the globe turns to face it, no zoom), then the places with events inside the selected period are named
  until another period is chosen; the map at the marker's year always; the smear is gone (`js/globe.js`: between a
  billion and two hundred million years the model's position once, graded *inferred*); **(6)** *Graphs*, with the six
  curve words under it, each present only when the selected period holds the curve (the files' `from`, `to`,
  `minPoints`, or a range covering the period whole); a deep curve draws beneath the selected deep line, its name and
  unit in the margin, the marker's line down through it, the value "about …"; People and Sea level draw on the
  close-up of After the ice as before. Checked on the Mac and at 375 px: the opening scene 384 px high; Dinosaurs
  tapped on the Animals strip (Animals opens, Dinosaurs beneath with its words, the After the ice line gone, the map
  at 252 million years); tapped again, gone; the Earth's title opens its line with the twelve labels first; a free
  window reads "about 137 million years"; Globe turns; Oxygen plots under the Oxygen line; no console errors.
  Screenshots `Claude outputs/time-machine-stack-*.jpg`. **Later the same day (`CW_VERSION 2026-10-10b ccff78b`, `deep-time.js?v=2026-10-10b`):**
  an event's tap area begins below the band, not at its middle (Michael: with the lines reaching the band's middle
  the period was hard to tap where events crowd toward now); the band and its name are the period's, the space
  below the band the event's; the drawn line still reaches the band's middle. The drawn lines and labels pass the
  pointer through, and the window's own tap area is the band and its name, not the event feet beneath, so under the
  window too a tap on the band is the period's and a tap below it the event's. And the tap rule: a tap on a period already
  open beneath shows its line when that line is a closed strip (a tap says "show me this"); only when the line is
  open is the tap the undo that removes it and everything beneath (Michael's yes, 10 Oct). **11 Oct 2026 (`CW_VERSION 2026-10-11
  116f2b7`):** a period's official name is drawn through `cwDeepTime.prose`, so the Greek roots batch 3 writes in asterisks (*holos*,
  *kainos*) are italic on the page, not starred; the periods store is 30 of 30 and the events store 185 (see both under `stories/`).
  Checked on the Mac: Mammals, Ice, Mammoths and The last ice age opened in turn, the twelve new periods' summaries and Mores read,
  Hippos in London tappable, the five new events found on their lines and their Mores opened, Cooling and Antarctica freezes
  reading fifty-five to seventy; no console errors. Screenshots `Claude outputs/time-machine-periods-ice-line.jpg`, `-last-ice-age.jpg`.
  **12 Oct 2026 — Michael's changes (`CW_VERSION 2026-10-12`; `js/deep-time.js` and `js/globe.js` at `?v=2026-10-12` here and
  on the two benches):** *the bug* — events on the deep lines had stopped answering a tap since the opening scene of 10 Oct
  left After the ice open from the first moment, because this page's `onMark` dropped every tap while the hand-over was on
  (`!handed`); the commit of 11 Oct (`7c522d7`) touched no handler, and the shared id `lucy` was not it (periods are keyed
  `period:` on the page). Now `js/deep-time.js` draws events on the deepest line only, so a period opened beneath hides the
  events of the lines above (Michael's first change), the deepest line that draws them is never the page's own, and the
  guard is gone; a tap on a period already open higher in the stack makes its line the deepest (the 10 Oct "show me this"
  tap, which showed nothing once events left the upper lines, is retired; the undo tap on the deepest stays). *The look:*
  every band 12 px high in its line's colour (Oceans and every leaf coloured, not a hairline), its periods' bands over it;
  the title one line in a wider margin, "Animals 720 Ma" (the age a line begins at, in Ba, Ma or ka; a free span its two
  ages), the Earth's "Earth 4.6 Ba" the same way and its centred dimension label gone, every line one width; the dates
  row above a line gone; an event's line starts at the band's bottom; the knob above the band, its line down to the band's
  top, its age beside it ("345 Ma"), the marker's line through a plot drawn by the plot; the readout at the top left is the
  deepest line's range, "Earth 4.6 Ba to today". *The page:* no arrival run (the sweep) on the one timeline; a tapped
  event's place is a `map.fit` box about 2,000 km across on the flat map (the globe only turns); the intro and the Timeline
  panel reworded. *The globe (`js/globe.js`):* through Molten the ball's colour follows the age — magma at 4.6 billion,
  black by 4.4, the sea's blue by 4.0 (`mix`). Checked on the Mac and at 375 px: Mammals tapped on the Animals line becomes
  the deepest line with its events, the Earth's and Animals' put away; Hot spike tapped gives its summary and the map at 56
  million years; Molten at 4.45 billion near-black, at 4.15 slate-blue; no console errors. Screenshots `Claude
  outputs/time-machine-12oct-mammals-events.jpg`, `-phone-molten.jpg`. Not built, Michael's to say: textures on the globe
  and the drifting pieces (ruled out for now on 9 Oct; asked for again 12 Oct); what the map shows after it zooms to a
  place (his line ends "and show"). **12 Oct 2026, evening — the globe's skin, the molten sequence, the zoom finished, the ice, the
  rename (`CW_VERSION 2026-10-12b 748def3`; `js/globe.js`, `js/map.js`, `js/deep-time.js` at `?v=2026-10-12b` here and on the two
  benches; from `CWVault/claude/Prompt-Build-Globe-Cities-Ice.md` parts 6, 4, 2, 1 and 7 on Michael's answers of 12 Oct late; the
  cities, part 3, and the Edge of Knowing plan, part 5, wait on his look):** *the rename* — the tree's root is `Earth`
  (`Periods-Deep.md` too), the module no longer strips an article. *The ice* — `../stories/ice-outlines.json` (ICE-6G_C via PMIP4,
  see under `stories/`) is loaded with the page and handed to the map's `time.ice`, so the ground shows the ice where it reached as
  the marker moves through the last 26,000 years; the Map panel carries the citation. *The zoom, finished* — once a tap has zoomed
  the map (the box about 2,000 km across), the other events of the open line whose places fall inside the box show with their
  names (the map's placer thins the names, every mark stays tappable; 26 events in the worst box, round Ötzi); a tap on one makes it
  the event and the map moves only if the place is in the outer 15 % of the box or off it (`map.bounds()`, new in `js/map.js`);
  the deepest deep line's events mark the ground map too, by where their evidence is today (`placeNow`); a period chosen or the
  map's *reset* ends the zoom. Past the seam the deep view takes no marks: engine work, later. *The skin and the rim* — see
  `js/globe.js`: today's ground picture on the drifting pieces for the *measured* ages and this side of the seam, a neutral rock
  grain for *inferred* and *fitted*, the pale dashed and dotted fills unchanged for *guessed* and *invented*; a limb shading and a
  haze at the rim. Measured on the Mac at a device ratio of 2, the passes at half resolution: the flat deep map (818 px wide)
  33 ms a draw, the globe (300 px disc) 14 to 20 ms, Molten on the flat map 40 to 50 ms, on the globe 4 ms, at phone width 8 ms;
  the id raster (the plates filled by index once per age) is about half of each. *Molten, twice* — the sequence of part 7 from
  Michael's maps (`art/globe/`), with its own sentence under the map for each phase (crust, first sea, moon, molten again, crust
  again, sea); the 12 Oct fade from black to blue over 4,400 to 4,000 is superseded: blue by 4,400. Checked on the Mac and at 375
  px: Giants at 160 million years on the globe and the flat map, Fish at 400 (rock), Molten at 4,560, 4,535, 4,510, 4,500 and
  4,430, The last ice age at 20,000 years with the ice drawn; no console errors but the one 404 of the ice file before it existed.
  Screenshots `Claude outputs/time-machine-12oct-globe-skin-160ma.jpg`, `-flat-skin-150ma.jpg`, `-molten-*.{jpg,png}`,
  `-ice-20ka.jpg`, `-phone-molten-again.jpg`. **Later the same night — the cities, part 3 (`CW_VERSION 2026-10-12c d90d4d4`; the
  three scripts at `?v=2026-10-12c` here and on the two benches), on Michael's "go ahead" after his look:** *Cities*, a word in the
  column under Map, off by default, puts the dozen cities of `../stories/plates/cities.json` on the drifting pieces (globe and
  flat), each turned with its plate exactly as the plate's outline is, a dot and its name with the halo; a city fades over the
  twenty million years before the piece it stands on was born and is absent earlier; on the guessed ages it goes where the guessed
  piece goes; none on the invented land or the melt. The Map panel says so in one line, with the paleomagnetic caveat and San
  Francisco's (on North America, east of the San Andreas, fading at 150 million years; the ground under it a story for later).
  `map.deepCities(on)` in `js/map.js`, `setCities(on)` and `cities()` in `js/globe.js`. Checked on the Mac and at 375 px: Giants at
  160 million years on the flat map (Moscow, Montreal, Paris, Mexico City, Riyadh, Nairobi, Delhi, Buenos Aires on the one land, San
  Francisco rightly absent) and on the globe; Fish at 400; Animals at 700 (fitted); no console errors. Screenshots `Claude
  outputs/time-machine-12oct-cities-*`. **And part 5, the plan, not the build:** `CWVault/claude/Plan-Edge-of-Knowing.md` — the
  stripes interactive (the ruler that clicks, the continents closing, the speed read once), what she does, the data (the reversal
  timescale, Müller et al.'s seafloor age grid, the plate rotations as the check), where it sits (behind the globe's *measured* word,
  and in the gallery as the story's tool), and what the story's words must carry. **13 Oct 2026 — pictures in the Mores (`CW_VERSION 2026-10-13 66ff710`; `js/deep-time.js?v=2026-10-13` here and on
  the two benches; `CWVault/claude/Prompt-Build-Pictures-in-the-Mores.md`):** a period's More (`showPeriod`) and an event's
  (`cwDeepTime.moreHTML`, from `showRec`) draw the pictures of `../art/stories/deep/manifest.json` (pictures batches 1 and 2), through
  one function on the shelf, `cwDeepTime.moreBody(key, paragraphs)`: the first picture directly below the span line, a second
  directly after the first paragraph holding its `near` word; the picture at the window's width, a tall one 340 px high and
  centred, never cropped; the caption at 14 px in the ink, the credit in the references' size and colour; `width` and `height` on
  the `img` from the manifest; a tap opens it larger in its own `cwWindow` with the sampler's zoom (`opts.zoom`). The manifest is
  fetched once in `buildBar`; if it does not load, or a key is missing, the More is drawn as before and the console says why
  once; a file that fails leaves only its caption and credit. The After-the-Ice events' Mores (`openMore`) are untouched. Checked
  on the Mac at 1024: all twenty-one periods and the four events of both batches, each picture in order with its caption and
  credit, second pictures after their paragraphs (*Heat*'s and *Cooling*'s name their second picture in the first paragraph, so
  it sits right under the first); *Mammoths*, *Shells*, *Flowers* and *Jericho tower* unchanged; the Badlands, Lucy and the
  *Ice sheets* map opened larger, zoomed, panned, reset and closed; at 375 px *Grass* and *After the ice* fit with no caption
  clipped; no console errors. Screenshots `Claude outputs/pictures-more-grass.jpg`, `pictures-more-lucy.jpg`,
  `pictures-larger-lucy.jpg`, `pictures-more-after-the-ice-phone.jpg`. Open: *Fern spike* and *Lystrosaurus* cannot be tapped
  on their lines at 1024 (thinned out within 3 px of *The asteroid* and *The Great Dying*; their Mores were checked through the
  same function). **13 Oct 2026, later — Michael's timeline changes, Job 2 (`CW_VERSION 2026-10-13c 66ff710`; `js/deep-time.js`, `js/map.js` and
  `js/globe.js` at `?v=2026-10-13c` here and on the two benches; the story pages keep their `map.js` stamp, nothing they draw changed):**
  *The opening state:* the Earth line alone, the knob at today, the same every visit (`scene: []`; the 12 Oct chain down to After the
  ice is retired; a story's `?view=` still opens its own line). *The map's controls* (`#mapbar`, above the map): *play* at the left edge with
  a speed slider beside it (a crossing of the open line in 60 s at 1 to 6 s at 10; the word reads *stop* while it runs; any tap stops it;
  it drags the marker across the deepest deep line, or the Focus window once After the ice is open, and the map follows), *Globe/Map* in the
  middle (moved out of the column), *reset* at the right edge (re-homes the map and clears the page's zoom, as the strip's word did; that
  word is hidden), all in the ink. *Climate* is withdrawn from the column until Michael can explain it (the handler stays, guarded).
  *Graphs:* the word opens the shared info panel with three sentences, and the panel closes on any other tap; the plot words sit 30 px in
  and 2 px apart; *Sun and inside* is *Energy source*; the four deep plot words are always offered, and a tap opens the Earth line and
  draws the plot. *Events:* a tap on an event's label is a tap on the event, and the hit strip is 22 px (`deep-time.js`); a tapped event
  always goes through to the zoom and the names (`showRec` no longer returns when the passing line had just shown the same record);
  the names inside the box are placed from the box the zoom was asked for (`zoomBox`), not the bounds mid-slide; the red dot is the
  tapped event's only (`tappedId`), and `showPeriod` clears the ids before it redraws the marks, so no red dot outlives its period.
  *The map engine* (`map.js`, `globe.js`): the flat sea is the colour of the deep water the skin brings with the pieces (`SEA #5793b4`,
  `SEA_DEEP #33699a`); the polar ice draws whatever Climate says (`drawPolarIce`), so the ice does not vanish past the 2.6 Ma seam;
  fitted ages (540 to 1,000 Ma) draw once like inferred, the six shifted ghosts gone (the "fuzzy shapes"); the flat map alone fits the
  box whole, poles and all (`deepSize`), and the ground map's `FIT` is the whole world (90 S to 90 N); the cities draw on the ground map
  too, where they are today (`markMap`, from `stories/plates/cities.json`), and on both maps their names are 14 px with no halo. Checked
  on the Mac at 1024 and at 375: the opening state; play and stop on a deep line and on After the ice; Graphs open and close; Energy
  source from Mammals opens Earth and draws; Homo sapiens tapped zooms to Jebel Irhoud with its name; reset; cities at 0.8 Ma and
  3 Ma; the whole world at the start; 700 Ma without ghosts; no console errors. Screenshots `Claude outputs/time-machine-13oct-*.jpg`.
  **Open, engine work, not done:** east–west wrapping on the ground map (the pyramid clamps longitude and its tiles, lines and marks
  are drawn once; the deep flat map wraps); the flashes at plate-age boundaries (pieces appear whole at their birth age, many share
  one, and the skin switches method at 200, 540 and 1,000 Ma without a blend; a crossfade as the cities have is the fix); a marker for
  the asteroid on the drifting map (the record's place is Gubbio, the clay, not the crater; Chicxulub with a plate id is a batch
  change, and the globe has no marker API yet, `drawCities` is the model); the ground map's ice outline is the 26,000-year one held
  unchanged back to 2.6 Ma; the deep seam's half-second scale-and-fade. The event stories for the five plots are not written. **13 Oct 2026, night — two bugs and the engine items (`CW_VERSION 2026-10-13d 4b76e41`; the three scripts at
  `?v=2026-10-13d` here and on the two benches):** *Play on After the ice stepped* (Safari): every frame rebuilt the seven lines above
  and the ground; now while play runs the handle moves every frame and the lines and the map follow a few times a second
  (`timeToMap`), and on a deep line the drifting map draws its flat fills without the per-pixel skin until play stops
  (`map.deepFast`, `globe.setFast`). *White patches in Europe under the pointer* (Safari): the ice outlines carried an SVG blur
  filter whose region was the whole north, and Safari repainted it white; the filter is gone, the soft edge is a wider, fainter
  stroke. *The flashes* (`globe.js`): a piece dissolves into the sea over the eight million years before its birth age and after its
  end (`dissolvePieces`, `FADE`); across the measured edge at 200 Ma the picture blends into the rock grain pixel by pixel
  (`paintSkin`); toward the model's reach at 1,000 Ma the skin fades out and the guessed look (pale, dashed) fades in. *The asteroid:*
  the batch entry (`CWVault/claude/Events-Deep-05.md`, §3) has a **Place then** line, Chicxulub (21.3 N, 89.5 W), which
  `tools/deep-events-from-vault.py` reads into a new `place` field of `stories/deep-time-events.json` (null elsewhere; the store
  regenerated, which also took up batch 2's *Moon forms* pictures line); a tapped event past the seam puts a marker on the drifting
  map where it happened, carried on its plate (`globe.setMarker`, the plate found under the place today, `map.deepMark`), and the
  flat map zooms to it four times (`globe.zoomTo`/`zoomOut`, `map.deepZoom`; the drag pans the zoomed map; reset and a period tap
  zoom out). *The wrap* (`map.js`): the ground map's longitude is free, so the world wraps east–west at every zoom: tile, shelf and
  contour columns run past the edges to the wrapped source column, lines and the ice are drawn once per copy of the world in view
  (`worldCopies`), a point at its nearest copy (`wrapLon`); the page judges a place against a box that may run past 180. Checked on
  the Mac: play from 4 Ba with the skin off and back; the asteroid at 66 Ma zoomed to Chicxulub on North America with its marker;
  reset zooms out; 996 Ma blending to the guessed look; the whole-world map dragged 150° east with no gap and the cities at their
  nearest copy; a 60° box across the antimeridian at a finer level continuous; no console errors. Screenshots
  `Claude outputs/time-machine-13oct-wrap*.jpg`, `-asteroid-chicxulub.jpg`, `-fitted-to-guessed-996ma.jpg`. Still open: the
  invented land reshuffles every 20 Myr (`makeBlobs`); pieces freeze where their plate's samples run out; the seam's half-second
  scale-and-fade; the ground map's ice outline held at 26 ka back to 2.6 Ma; the zoomed flat map is blocky (its skin is half the
  host's width). A September record that stands aside for the shared list (`same`) is kept,
  since this page does not read the shared list; `../stories/places.json` is read for the
  coordinates the September file names by id; `../stories/curves/`. An old event shows its
  September blurb, with its plain year in front, and has no More. Tested on the Mac in the
  built-in browser at 1024 × 768: the run and its stop, the Focus drag and both ends, the jump,
  the handle by knob, by empty Detail and by a mark, the More window, both curves over the
  whole span and a narrow window, the replay, What I've seen, the bars, the panels; every story
  page and After the Ice open unchanged with no console errors. iPad: see the board. Tab icon
  `art/icons/time-machine-icon-256.png`. Hung 30 Sep. **1 Oct 2026 — the first page, and viewings
  (Michael):** the introduction page now says what the thing does, briefly and for now, and
  carries the words that choose a **viewing** — a zero, a name, a span and a focus
  (`CWVault/claude/Time-Machine-Shape.md`), held as data in the page (`VIEWINGS`): *After the
  Ice* (zero −10 000, to now, the window on 4 000–7 500), *China, with the Song in the window*
  (zero 2070 BC, the traditional Xia, to now; the window on 960–1279), *Egypt, from the Sahara to
  Cleopatra* (zero 5500 BC, to 30 BC; the window on the pyramid centuries, 2700–2100 BC). A story
  names one with `?view=<id>` in the address. Main runs the viewing's span, its right end carries
  the viewing's end name, the count under Main says the viewing's name, and *years ago* counts
  from today whatever the end. The zeros and names are Claude's choices, to be ruled on.
  **14 Oct 2026:** the summary block above the map is a fixed height (5.8em; 7.25em under 760 px) and scrolls inside itself, so a new line no longer grows it and moves the map. CW_VERSION 2026-10-14.
  **15 Oct 2026:** the drifting map and globe keep their textures while dragged (Michael: they went to the brown fills under the hand). `js/globe.js` paints the skin at a quarter of the CSS resolution during a drag, sharp at half again on release, and caches the plate id raster per age (a drag only turns the view), so a frame stays near 8 ms in Chrome; play still draws the flat fills. `globe.js?v=2026-10-15` here and on `experiments/globe-bench.html`. CW_VERSION 2026-10-15.
  **16 Oct 2026 — new words (Michael's text, written with Claude in Cowork; a words job, no behaviour changed):** the front page (`#intro`) is now Michael's text — the heading *Time Machine*, no kicker, then the timeline, map and graphs sections — with a small picture after the first paragraph, `art/maps/time-machine-250ma.jpg` (720 × 360, 30 KB; the page's own flat map at 250 Ma, Pangaea, no labels, recentred on Pangaea, shown 360 px wide and the column's width on a phone, captioned *The Earth 250 million years ago*; not a button). The *Open on* chooser (After the Ice · China · Egypt) and `#introHow` are gone; `VIEWINGS` and `?view=<id>` are kept and still work, but a viewing no longer writes its title and text onto the front page (nothing else read `VIEW.text`). Next opens the default, the one timeline (`after-the-ice`: the Earth line, 4.6 Ba to today). At the foot, in the credit's 12 px type: *Sources:*, one line per data set the page loads (continents, the land before the oldest rocks, the ground, the ice, both sea levels, people, oxygen, day length, minerals, energy source), the line on this being the master record behind the stories' maps and dates, then the Naomi Devil credit; Next now sits right-aligned above them, in the flow, since the text runs longer than a screen. The three How this works panels carry the same sections word for word (Map keeps its `p.refs`). CW_VERSION 2026-10-16 6f826b1.
  **16 Oct 2026, later — four sentences corrected on Michael's word ("Correct 1-4"), front page and panels alike:** the bars now read "drag them together for more detail or apart for less"; the Globe sentence "Drag it as far as you like" (the globe does not zoom); past 200 million years "the land turns to plain rock, then to pale shapes with dashed edges" (was "blurry, then ghostly"); Graphs gains *Oxygen* and *Minerals*, one line each, after Day length. "In the column on the left" stays: the page is not meant as a phone tool (Michael). CW_VERSION 2026-10-16b 558abad.
- **`index-old.html`** — the home page as it stood from 13 to 20 Sep 2026 (two labs as
  words, three round icons, Experiments as a line), retired when the gallery took
  `index.html`. Recovered from git with its links rebased one folder up, given a tab icon
  and a fresh stamp, its footer saying what it is and linking to the gallery. Listed on the
  experiments index. No redirect: its old URL is the gallery's.
- **`gallery/`** — the three home-page mocks from the 15–20 Sep chat sessions:
  `home-mock-salon.html` (19–20 Sep, the salon hang Michael approved and the gallery was
  built from; sixteen paintings from `art/palette/` with placeholder titles), `home-mock-gallery.html`
  and `home-mock-scatter.html` (15 Sep, the two hangs it was chosen over; given viewport,
  icon and a `2026-09-15 mock` stamp on 20 Sep so the check passes). Linked from the
  experiments index's Old Home Page entry.
- **`bead-string.html`** — bench: **Pull a Bead** (18 Sep 2026), the first bench of the
  Bead Lab (`CWVault/claude/Bead-Lab-Ideas.md`). One file, no dependencies. A string of
  beads pinned at both ends; each bead is joined to its two neighbours by a spring and
  follows one rule. Drag, release, pin by tapping. Controls: tension (×¼ to ×4, an octave
  each way), friction, bead count (3 to 40 — length and total weight stay fixed, so more
  beads means a truer string, not a lower note), slow motion, the pulls as arrows, a trace
  of the released bead, gravity (a hanging chain). **Listen** runs the same model in the
  audio thread, 158 to 1 261 times faster, and sends one bead's motion to the speaker;
  Pitch snaps to 110/220/440/880 Hz; friction is the only thing that fades the sound.
  Step count in the audio loop is chosen from the stiffness so the worst case (40 beads,
  ×4, 880 Hz) stays stable. Pitch checked against the beaded-string formula in a script
  (110 Hz at 12 beads; 220 at 40 beads ×4). Origin: a projected piece in the Denver Art
  Museum children's area; footage and a timestamped catalogue in `_CW/Beads Analysis/`
  (outside the deploy). Tab icon `art/icons/beads-icon-256.png`. Not yet heard on an iPad.
- **`maps/drain-the-sea-bench.html`** — bench: **Drain the sea** (17 Oct 2026; Michael's brief of 17 Oct,
  for `CWVault/claude/Spec-Drain-the-Sea.md`, which was not on disk when it was built, so the three
  paragraphs above the map are stand-ins in the voice). The Time Machine's map and its deep-time
  timeline, Georgia, one column; under the map a slider that lowers the sea from today past the
  ice-age low to the bottom, the pyramid's `floor` data layer feeding it, and newly dry floor painted
  two ways, switchable on this page only (*land colours*: the land ramp by height above the new shore
  with its own relief; *sea colours*: the floor's own picture under a wash); two layers off by default,
  *Age* and *Stripes*, painted from the `age` and `stripes` data tiles; and the probe (`js/probe.js`),
  entered by a tap on the sea, whose reading of the age moves the timeline's handle (reopening the Earth
  line when the age lies outside the open one); *two fingers pan* is a switch here too. Her own drag of
  the handle moves the sea through the ice ages (`sea-level-ice-ages.json`); the probe's does not.
  Sources and licences at the foot and in the pyramid JSON. Checked on the Mac in the browser pane:
  the drain at 130, 3 000 and 11 000 m in both paintings, the two layers, the probe entering, reading,
  dragging and ending, a tap on land doing nothing, no console errors. **Not tested on an iPad:** the
  one-finger drag of the probe against the page scroll, the two-finger pan and the ring's lift above a
  finger wait on Michael's own iPad. **17 Oct 2026, later — the picture gets the screen (Michael's
  prompt; `CW_VERSION 2026-10-17b`; `map.js` and `probe.js` at `?v=2026-10-17b`):** under the ruling of
  that day the map breaks out of the column to the window's width less 14 px a side and opens at
  three-quarters of the window's height (the resize strip stays), the deep-time timeline drawn over
  its top edge on a translucent paper band (78 %), the paragraphs above in the column, the bench's
  words and the slider below; the probe's ring is the compass, 48 px, the needle inside it, its words
  in a strip along the map's bottom edge with *Done* at the right, the chron's name only in the
  bench's own line under the slider; the ice layer off here and no past ice handed to the map; the
  stripes two-tone; the probe's zoom one level closer (a box 11° wide). Checked at 1024 × 768 and
  768 × 1024: the band's labels legible over sea, land and drained floor because the band carries the
  contrast; the Earth line's last label runs a few pixels past the band's right edge in portrait.
- **`maps/sea-level-bench.html`** — bench: **The sea, lower** (29 Sep 2026; Spec-Maps *Time on
  the map*, the first bench of it). The moving map on the North Sea and a slider from 20,000
  years ago to today; one line says how far down the sea was, from `stories/sea-level.json`.
  At 12,000 years ago Doggerland joins Britain to the continent; at 20,000 the North Sea is
  dry but for the Norwegian Trench. The ice is not on it yet, so ground that lay under the
  ice sheets at the low shows as bare land. Tested on the Mac and in the iPad simulator's
  Safari. Since Michael saw no map the same day: the map draws as soon as the world has
  loaded and the curve wakes the slider after, and a failure of either says so in words
  instead of leaving an empty space.
- **`maps/moving-bench.html`** — bench: **The world that moves** (27 Sep 2026; Spec-Maps
  *The world that moves*, the bench its prompt asked for). Six of Hokusai's events, hand-
  written with places and weights, on a `timeline.js` timeline over the world pyramid,
  opening on the corners of `japan-and-china`; a tap on the line slides the map to the
  **18 Oct 2026 — on the Time Machine's model, under five rulings of that day (Michael's prompt; `CW_VERSION
  2026-10-18`; `plane.js`, `map.js`, `deep-time.js`, `probe.js` at `?v=2026-10-18`):** two pages — the words ending
  in a bold *Next*, then the working parts with Glass Geometry's column (Timeline and Map panels, *Age*, *Stripes*,
  *Full words*, *Story* back to the words), the deep-time timeline above the map, the map below it with *Globe* and
  *reset* and the Time Machine's bars on its left and right edges. At reset the map is as large as it can be while
  showing the whole world, poles included, beside the column and under the timeline: 818 × 409 at 1024 × 768 (the
  Mac's pane and an iPad landscape), 562 × 281 in iPad portrait. The sea by a vertical gauge down the map's right
  edge, today at the top and the deepest trench at the foot, on an uneven scale (the top 130 m a fifth of the pole;
  marks at the ice-age low, ridge tops, the average floor, the deepest trench), the water line dragged by finger or
  mouse, the probe's floor marked on the same pole; the sea's sentence moved into the readout strip. Dry floor keeps
  its blues by depth with the land's relief (the land/sea toggle gone); *wet glass*, bench-only, films the water
  still there. The water taken out as a ball on Santa Fe at true scale, from `stories/curves/ocean-volume.json`, with
  one line in the strip and a distance from the table when one is within 15 %. The timeline's window follows the
  probe (the last 250 million years, or a span round the age — a bench toggle) and the handle follows the age. The
  zoom gain's two sliders, bench-only, set `CW.ZOOM_GAIN` live. Checked on the Mac at 1024 × 768 and 768 × 1024:
  no errors; in portrait the gauge's labels cover a quarter of the narrow map. **Needs Michael's finger:** the gauge
  and the bars by touch, the probe's one- and two-finger gestures, the zoom gain by pinch.
  place, the road to Kyoto fits itself, the strip resizes, the word resets. Nothing else on
  the page. Tested on the Mac in the built-in browser: pan, wheel zoom, resize, reset, the
  slide and the fit, tiles arriving without a blank, labels holding still during a pan,
  a zoom to level 5, and every story page still drawing its still maps. **Not tested on an
  iPad:** the simulator would not take injected touches this session, before or after a
  reboot — a tap on Safari's own new-tab button did nothing either — so the one-finger drag
  against the page scroll, the risk the prompt named first, is untested and waits on
  Michael's own iPad. The bench's marks carry their weights; the shared events and places
  files are untouched.
- **`maps/`** — bench: **Maps** (18 Sep 2026; `CWVault/claude/Spec-Maps.md`, the bench of
  its build prompt). A map is a still picture of the ground with the story's marks on it,
  and nothing else. Two files here since 20 Sep, when `map.js` moved to `js/` (below, under
  *Folders*) because the Hokusai story called it — Michael's call, made that day. **`render.py --drain`** (17 Oct 2026) writes the
  three data layers of Drain the sea beside the pyramid's tiles (see `art/maps/`, *the data layers*). **`render.py`** makes one base picture into `art/maps/`
  (see the entry there): equirectangular with the standard parallel at the region's
  mid-latitude, three colour families as named constants at the top, none red and none
  green, warm at the bottom and cool at the top (the second pass of 18 Sep; the first was
  Hokusai's ramp, which painted Greenland the colour of desert and hid the vermilion in the
  mountains) — **land** `#e6dfcb` at the shore (one step under the page's `#f4f1e8`),
  `#d8cdaa` at 250 m, `#c3ab80` at 800, `#a89a80` at 1 600, `#8f8d90` at 2 400, `#aeb0b8`
  at 3 200, `#e8ecee` at 4 800, `#f2f5f6` at 6 000 (the spec's 4 200 and 5 400 lifted by
  600 m, because at 4 200 the whole Tibetan plateau came out white and read as an ice
  sheet); **ice**, by surface height, `#dfe7ec` at 0, `#eaf1f4` at 1 200, `#f6fafb` at
  3 000; **sea**, Hokusai with the floor lifted and, since the third pass (20 Sep), stopping short
  of paper: `#22415f` at −9 000, `#33699a` at −4 000, `#5793b4` at −800, `#7fb0cc` at −150,
  `#93bed7` at the shore; hillshade from 315° at 45°, multiplied at
  `HILLSHADE_STRENGTH = 0.35` over land and ice and half that over water, flat ground left
  exactly its colour, heights times the region's `--exaggeration` before the slope (3 for
  `world`, 1 otherwise; recorded in the JSON). Contours at `--levels` (0 and −200 by default)
  traced with contourpy, simplified, and written into the JSON — see `art/maps/`. The
  longitude/latitude-to-pixel conversion is one named pair, `to_pixel` and `to_lonlat`, the
  seam a map lab with a globe would replace; `map.js` carries the same pair as
  `cwMap.toPixel` and `cwMap.toLonLat`. Needs numpy, scipy, h5py, Pillow and contourpy;
  reads the netCDF through h5py so the whole grid never sits in memory. **`../../js/map.js`** (was beside the bench until 20 Sep) — `cwMap(container, region, marks)` puts
  the WebP in the box and an SVG over it; the SVG's viewBox is kept equal to the box's
  rendered size (a ResizeObserver redraws), so everything drawn is in screen pixels
  whatever the picture's width. **The lines** (third pass, 20 Sep): the region's contours
  are drawn on every map, under the marks and over the picture, the coast `#4a4336` at
  55 % and the shelf edge `#2f5c78` at 30 %, one pixel with `vector-effect:
  non-scaling-stroke`, so a window map at 380 px has the same crisp coast as the flow map
  at 700. Not an option; the earth's, not the story's. **The labels** (same pass): ink
  `#2a241c` everywhere; under every label a translucent halo, `#f4f1ea` at 70 %, three
  pixels, round join — built as a separate layer of stroked text under all the glyphs, not
  an opaque stroke, so one label's halo never fogs its neighbour and it reads as air, not a
  slab. 15 px for a place the story names (4 px vermilion dot), 13 px for a lesser one
  (`minor: true`; 3 px `#8a8378` dot), 15 px italic for water (a `note` with `water: true`);
  `lit` keeps the copper dot. **Placement:** each label tries eight positions round its dot
  (a note nine, centre first), throws out any that overlap a placed label or the map's edge,
  and of the rest takes the calmest ground — the standard deviation of the picture's
  luminance under the box, read once from a 400 px canvas copy — with crowding by other dots
  and the preferred order as tie-breaks; a mark's own `side` wins whenever it fits (the
  story chose it), and a label that fits nowhere is dropped rather than overlapped (Lake
  Biwa beside Kyoto, in the session's test). Places the story names are placed before
  lesser ones. Four marks and no others:
  `place`, `path`, `region` (a wash at 18 %, `wash: 'grows'` green `#33663f` or `wash:
  'made'` violet `#5a4a8c`, no third; green if the mark does not say), `note`; a path is
  `#c84830`. A place
  with text toggles a paper-ground block on tap; with a story, navigates; with neither,
  nothing — no cursor change, no hover, no animation. `reset()` hides the blocks.
  `cwMapWindow(region, marks)` opens the same map at 380 px (the story stage width) in
  Glass Geometry's picker window copied line for line — invisible backdrop that closes it,
  the drag handle with *close* at its right, the 200 ms fade — except that the handle
  listens to pointer events so a finger can drag it too. `cwMap.load(url)` fetches a
  region's JSON and resolves the picture beside it. **`map-bench.html`** — the three cases:
  the world in the flow with Tambora, western Europe in the flow with London, Lake Geneva
  and the road between (by Dover and Strasbourg), and the name Tambora in a sentence
  opening the window. Tested in the built-in browser at 700 and 375 wide: text blocks
  toggle, the window drags and closes, no console errors. **Not tested on an iPad.**
  The third pass was looked at on all three regions at 700 px, in the window at 380, and on
  the Hokusai story's own Japan map: the coast is visible at both sizes; the shelf line on
  the world map reads as the drowned edge of each continent rather than a mess, though it
  is busiest round the Arctic shelves and the Sunda shelf, where it is also true; every
  label read over land and water; Japan's coast reads against its shelf.
  Decisions the spec left to the session, taken and named: a tap target of 14 px round
  each dot that has something to give (a 4 px dot is not a finger's target); a path's
  waypoint that is not a marked place is written as a `[lat, lon]` pair (the gazetteer
  belongs to the story build); the caption line under a flow map is the page's prose,
  not `map.js`'s; `map.js` stayed beside the bench until a story called it, and moved to
  `js/` on 20 Sep on Michael's call. Consequences of the source, not fixed: lakes are land
  (the grid carries their surface height, so Lake Geneva is a dot on paper, not water —
  Natural Earth would draw it, per the spec's *if we ever want them*); the Ross and Ronne
  shelves are white over water, which is what they are; Greenland's coast is speckled
  where 20 km pixels average ice-free fjord mountains with the sheet; the Tibetan plateau
  is pale grey-white at 4 500 m even with the white stops lifted, because it is as high as
  an Alpine summit and the ramp says so.
- **`trace.html`** — bench: **Trace.** A road on parchment, a copper dot that follows her
  hand through a transform, a rule for what counts as a mistake, and a counter that says
  nothing until asked (`CWVault/20-SPECS/Spec-Trace-Bench.md`; v0 of it, 11 Sep 2026).
  One file, two doors. **Lab door** (`trace.html`): words in the left panel by the
  Marauder's Map rule — road (square · Z · O · H · star), rule (channel · path), mirror
  (off · left-right · up-down · both), trails on/off, clear (only while there are trails),
  graph (only once there is an attempt), again (only from the graph). **Story door**
  (`trace.html?door=story`, or a page holding the file in a frame and calling
  `frame.contentWindow.CW.trace.open({road, rule, mirror, attempts, words, line,
  onattempt, onreveal})`): no panel, the set counted as "trip 3 of 10", graphs hidden
  until the set is done, then only the words the story exposes; the page posts its height
  to the parent so the frame fits. An HTML file can be included by another page no other
  way; the alternative — the engine as `js/cw-trace.js` — is Michael's call and is not
  taken. Roads are data in a unit square mapped onto the prototype's 316 px star, on a
  380 css px stage kept exactly so the prototype's finger evidence carries. An outline
  road's channel is the band between two inward-offset outlines (Milner's star; the
  square); a path road's is a band about its strokes (Z, O, H). Closed roads finish when
  80% of the length is travelled and the dot is back at the start (the prototype's rule);
  open roads (Z, H) when every sample of the road has been passed within a track width —
  a rule the spec does not give and this build chose. One collision per excursion. Trails
  in Chartres glass colours, one per attempt. Three graphs — bumps, seconds, length in
  roads — blue line, copper points, a copper series for attempts under a different
  transform, a hollow point at 0 for the last attempt of another day. Record
  `cw.trace.v1.<road>` in localStorage, `{date, attempts:[{collisions, ms, length,
  mirror, rule}]}`; the prototype's `cw.mirror-star.v1` is translated once if found.
  Calibration numbers, and what has and has not been tested, are in the header comment:
  **not yet run with a finger on an iPad** (the building session had no device); every
  road, mirror and rule verified by synthetic pointer drives in Chrome, including the
  reveal, the copper series and the hollow point. Track width unchanged at 6%.
  Standalone; does not stand on the plane. `CW_VERSION 2026-09-11 51d9bb0` (first
  commit 11 Sep; stamped per the standing method).
- **`story-learned-without-knowing.html`** — story: **The Man Who Learned Without
  Knowing**, the story-door route (text: `CWVault/claude/Story-The-Man-Who-Learned-Without-Knowing.md`).
  **Superseded on the home page 14 Sep** by `active/the-man-who-learned-without-knowing.html`,
  which carries its own star and brain; kept here, noted on the experiments index. Was
  the first story page in the deploy and the first caller of Trace's story door: the star in
  a frame in the left panel, ten trips, then *again* / *without the mirror* / *show the
  star*, and the word *Brain* arriving only after the reveal. Ported 11 Sep from the star
  prototype, which is retired to `../outdated-files/trace-prototype-star-story-20260911.html`
  (built 11 Sep by a chat session; never committed, never served). The Brain block is the
  prototype's inline drawing — the outside painting as base64, most of the file's 369 KB —
  until the Brain bench (`Spec-Brain-Bench.md`) replaces it with `CW.brain` calls.
  Narrative unchanged. `CW_VERSION 2026-09-11 51d9bb0`.
- **`timeline-bench.html`** — bench: **the Timeline Intro.** Every dated story's title
  card: a copper dot leaves year 0 ("after the ice", 10 000 BCE) and rolls up to the
  story's year in about ten seconds, leaving events behind it. Three tiers — a fixed
  full-span line that never rescales, with an odometer above it; a road drawn in
  perspective in four passes whose year-scales are computed from the destination
  (8:4:2:1) and which take as many events as they have room for; and the story's own
  lead-up strip, drawn after the landing. Tap the road to pause, tap any event for its
  paragraph (beside the far passes on a wide screen), *run it again* for a fresh draw,
  *your line so far* for everything it has ever shown her (localStorage). Five
  destinations. **Reads `../stories/after-the-ice-events.json` (since 27 Sep; it was
  `stories/events.json`) and adds 10 000 back to its astronomer's years — the page holds no
  events**; since 28 Sep a BC year is 10 001 less the year after the ice. `CW_VERSION
  2026-09-28 ffd1c54` (the 27 Sep commit carried a placeholder stamp, `ati-data`). Retired except for the run, the odometer and
  the road, which `after-the-ice.html` took over; the pool
  and the story graph are to be one database. Dates written `11 752 after the ice (1752)`
  with commas for now — the March date convention and `Spec-Timeline-Graph.md` §2 disagree
  and the spec reports it; adopt `js/cw-number.js` before this leaves experiments.
  First commit 8 Sep (`433c148`). Spec:
  `CWVault/20-SPECS/Spec-Timeline-Intro.md`. Stands on nothing shared; standalone.
- **`after-the-ice.html`** (27 Sep 2026) — **RETIRED 16 Nov 2026** on Michael's ruling of 15 Nov ("The after the ice can go"): the page is now `../../outdated-files/after-the-ice-retired-2026-11-16.html` and every old address lands on the Time Machine. As it was: bench: **After the Ice on the moving world.** **Hung 28 Sep 2026 on Michael's word: now `active/after-the-ice.html`**, with a `_redirects` pair from this address and a line in `stories/gallery.json` (the drawn mark `art/icons/after-the-ice-icon-a-256.svg`, frame Payne's grey `#3C5C83`, width 8, medium; the frame colour is Claude's choice, the Story's frontmatter left it TBD); `CW_VERSION 2026-09-28 8cf4513`. The entry stays here with the other benches' record.
  Twelve thousand years and the whole earth, no story text. Three lines and the map, per
  `CWVault/claude/Spec-Maps.md` *After the Ice, on the moving world*: the top line is the
  whole span, never rescaled, with a **window** on it — a pale band she drags, or drags by
  either end (a pointer gesture on that line only; nothing else there answers) — and the
  September odometer above it reading the window's left edge, a plain year beside it in grey
  once the window is 1 000 years or narrower; the September road redrawn to the window's
  span, a picture and not a control, each pass taking as many events as it has room for,
  heavier first and then the scarcest kind; the World line from `js/timeline.js` with the
  world pyramid from `js/map.js` under it, span bound to the window, opening on the whole
  world, every event in the store (127 after merging), at most three label rows. Opens with
  the September run (ten seconds, tap to stop), then the window appears over the whole span.
  The other two openings are words in the page's data, unused. `ICE = 10000` is the line's
  zero, one named constant. Reads `stories/after-the-ice-events.json`,
  `stories/world-events.json` and `stories/places.json`, merged at load, writes none; a
  shared record with no `precision` counts as `year`, and a record marked `same` stands aside
  for the one it names. Her line: the September bench's `cw-after-the-ice` ids plus every
  event she taps here; *what I've seen* filters the World line and map to them and back.
  Layers by year: no last-glacial-maximum layer exists in `art/maps/` yet (the pyramid has
  today's ice and vegetation), so the map keeps today's ground; the page looks for a layer
  named `ice-lgm` and notes its absence in the console.
  **28 Sep, Michael's first use:** called *After the Ice* (title and index); the introduction
  from `CWVault/claude/Story-After-the-Ice.md` above the lines as story text, in the 700 px
  column ("mark" is written *dot*, what the bottom line draws; "between the line and the map"
  kept, since the panel sits there); the count 22 px bold on one line with *years after the
  ice*, and the gaps above and below the road closed up (road 232 px); each end of the window
  has its own hold reaching 16 px past the window's edge and past the line's end, so the right
  end can be taken with the window at full span, and at least 12 px of middle moves it however
  narrow; *What I've seen* is a word at the right-hand end of the panel's date line (or of the
  hint while nothing is selected), put back each time `timeline.js` rewrites the panel; the
  panel has no heading, the label is its first sentence; dates known to a decade, century or
  millennium are written round on both sides (*about 3,000 (7000 BC)*). Tab icon
  `art/icons/after-the-ice-icon-a-256.png`. `CW_VERSION 2026-09-28 ffd1c54`. Listed in
  `experiments/index.html`, pointing at its `active/` address since it was hung.
- **`ruling-bench.html`** — bench: **does multiplication care how the grid is
  ruled?** The second of the review's step-3 benches, companion to
  `multiply-bench.html`, which stays the authority for everything the two share.
  A rectangle on the shared plane and, under it, a ruling she **steps**: each
  axis shows one word with a step to either side — ‹ Thirds › — walking Units,
  Halves, Thirds, Fourths, Fifths and on without end, the words becoming 11ths,
  12ths past Tenths. **Nothing is special about ten**, which was the last place
  base ten was privileged here. **Split** unlinks the axes; the finer step
  stands down at the pixel floor, which moves with the zoom, so the answer is
  always *zoom in and there is more*.
  **The rectangle is a true size, not a count of pieces** — two exact rationals
  that do not change when the ruling does. That separation is the whole design:
  the ruling is a lens laid over a thing rather than the terms the thing is made
  of, which is what lets a ruling fail to measure it. **Any ruling is settable
  and the fit is something she sees**: when the ruling does not measure a side,
  the pieces at the far edge are **cut short — real glass cut at the boundary,
  filled and leaded, never a thin line** — and the count along that side does not
  come out whole. Nothing is disabled, nothing announced.
  **The readout is one line, on release:** `10/3 × 6/4 = 60/12` — **x before y**,
  matching the pane address (column, row); the sides as their rulings counted
  them, unreduced. It is absent while a finger is down and
  absent while the ruling cannot count both sides — there is no whole-number
  multiplication to state and a rounded one would break *never more precision
  than the act showed*.
  **The restack is division as regrouping, and it happens IN PLACE.** The wholes
  are already standing in the rectangle, so it finds them rather than rebuilding
  them: the ⌊w⌋ × ⌊h⌋ unit squares grid-aligned from the origin outline where
  they are, one seam a beat, **nothing moving**. Only then do the leftovers
  travel — the top strip, the right strip and the corner gather and pack into
  new squares laid along the top edge for ↑ and the right edge for →, each
  closing as its pieces complete it, plus a partial whose seam stays so its
  missing pieces are plainly absent. `10/3 × 6/4`: three wholes stand in the
  bottom row, 18 + 4 + 2 leftover pieces close two more along the top, and the
  line reads `60/12 = 5`. Only when the regrouping finishes does the second line
  appear, and it performs no arithmetic — the count is exact by construction,
  since ⌊w⌋⌊h⌋ + ⌊leftover/Q⌋ is ⌊area⌋ for every rectangle. **Both directions
  land on the same answer**, which is the point of there being two.
  **The camera** follows only when the composition outgrows the view — a picture
  already in front of her is left where she put it — marks the answer above the
  composition, holds it long enough to read, and then goes Home. The mark is
  **sized against the unit square, not the composition** — a mixed answer comes
  out almost exactly one unit wide at any zoom, in the plain face rather than
  bold; a short answer caps instead, since stretching a lone digit to a full unit
  would want a 180px face. No restack
  finishes off screen. Her hand outranks it: a touch stops the follow. The arrows stand down when the ruling does not fit
  (a cut piece cannot become part of a whole square) and past 600 pieces
  (the animation is the counting, and nobody counts six hundred of anything).
  Dragging from the 1 at any time starts over.
  Numbers throughout are `CW.num`'s. Its six bench questions are at the top of
  the source, along with the three readings the prompt left to the build.
  Stands on `js/plane.js` and `js/cw-number.js`; shares no other code with the
  Multiply bench, and the header names what to extract when a third bench wants
  it.
- **`multiply-bench.html`** — bench: Multiply, alone, on the plane. Step 3 of
  `CWVault/01-ACTIVE/Review-Glass-Aug26.md`'s order of work — one file per tool,
  standing on `js/plane.js` and nothing else, with **no table code**: no panes
  keyed by number, no modes, no Build, no Properties, no Fill, no prime colour,
  no sound, no log. The opening state is the plane as Geometry draws it plus one
  white unit tile at the origin, the 1, with its numeral. The grammar is the
  walk's (`01-ACTIVE/Walk-Glass-Aug26.md`, steps 1, 2 and 6): touch the 1 and
  drag to multiply, touch anywhere else to pan, pinch or wheel to zoom, and
  **tap a placed tile to see the rectangle that minted it** — the still half of
  *the mark is the memory*; the animated replay waits for the operation log.
  During the drag the 1's glass stretches — outline and transparent fill — with
  the twin riding across the diagonal at `TWIN_FAINT`, the live width and height
  centred on their own sides inside both rectangles so the twin reads the same
  two numbers exchanged, and no product anywhere. On release only the far-corner
  tile of each rectangle remains, with the product written on it at the moment
  of placing: one tile on the diagonal, two off it. Tiles persist; a place gets
  a tile once; **Undo steps and Clear sweeps**, and **Home** returns the view to
  the greeting; each word fades when it has nothing to do. **Hide duplicates
  keeps the lower tile** — width ≥ height, whichever rectangle her stroke drew —
  so what is left is one tile per unordered pair of sides, 55 of them in a
  10×10, and a stroke above the diagonal leaves its mark mirrored below it.
  Colour says one thing and it is **which side of the crease**: squares keep the
  unity white, everything else is grey on the declared base `#DCDCDC`.
  Resolution is zoom and there is **no grain control** —
  the finger snaps to whatever rung of plane.js's 1–5–10 ladder is on screen,
  and products are carried as exact integer-over-power-of-ten, so 1.3 × 2 reads
  2.6 and never 2.6000000000000005.
  **The four questions it was built to be looked at for are at the top of the
  source**, with the constant that moves each one named beside it. A fifth
  arrived unbidden on the first drive and is recorded, not patched: plane.js
  draws a lattice rung only above 40px spacing, so **tenths exist only above
  ~400px per unit**, and at that zoom a stroke from the origin reaches x ≈ 2 on
  an iPad. The walk's own illustration, 6.3 × 2, needs ~2 500px of run and is
  unreachable on any targeted screen — reach and refinement pull opposite ways,
  and the walk's step 3 already says it is *division*, not multiplication, that
  puts tiles between the lines.
  **Second pass, 1 Sep, from Michael's own bench pass** — six changes, three of
  them reversals, all recorded in the file's header and in that commit: hiding
  duplicates now keeps the lower tile rather than the one she drew; the tiles
  split into white on the crease and grey off it; the reserved tap gained its
  still body; and Home, Clear and newest-numeral-under-oldest arrived. Two
  things the pass did not foresee are left standing rather than patched: with
  duplicates hidden, tapping a mirrored mark shows a rectangle she never drew
  (changes 1 and 6 meeting), and Clear takes the undo ledger with it, so it is
  the one act here with no way back.
  **Third pass, 1 Sep** — Michael found a coarse-grain tile swallowing the taps
  of the fine tiles inside it, and only their numerals showing through, not
  their outlines. Both were the same cause: paint order and hit test were keyed
  to *when* a tile was made, when what she can see and aim at is decided by
  *how big it is*. **One comparator now drives both — largest first, and among
  equals newest first, so the smallest and the oldest finish on top** — which
  keeps his newest-under-oldest rule where it applies (equal-size numerals
  crowding at zoom-out) and extends it to nesting. Glass and came travel
  together, so a buried tile keeps its cell and not only its name. Two more from
  the same pass: **a tap inside the 1 now reaches the tiles she has built there**
  at a finer grain — the multiply gesture claims that whole square, so a
  zero-length drag on it falls through to the tap, while the 1 itself still
  answers nothing — and **the two side numerals moved to the top and right
  sides, bold, at the size the product will be written at on the corner cell**,
  because on the bottom and left they sat against the plane's own axis labels
  and were read as those. Standalone otherwise; deliberately not deployed into
  `active/` and not linked from the main index.

- **`number-theory-v1.html`** — multiplication and division as rectangles on a
  pannable number plane. **The behavioural reference for the extracted plane** — y-up,
  `viewW/viewH` caching, and a single `labelStep()` driving both labels and grid lines,
  which is why its texture stays coherent under zoom.
- **`canvas-panes.html`** — bench: can canvas carry leaded panes of layered glass while
  panning and zooming? Pane counts 10/16/24/32, glass detail full / flat / came-only,
  auto-stress. **Passed** — 32×32 is 1024 panes and 3840 pieces at 2.4 ms p95, 14% of
  the frame budget. It reports *draw time against the budget*, not frame rate: frame
  rate is vsync-clamped and reads 60fps until it reads 30, so it cannot fail and is
  useless as a gate. Any future performance bench should measure the same way.
- **`fills-and-light.html`** — bench: two declared palettes, a resting one and a lit one,
  rather than one degraded. Both derived from the workshop's declared colour in OKLCH so
  hue never moves, with out-of-gamut results flagged rather than silently clipped. All
  fifteen palettes from `../art/palette/palettes.json` are imported, plus the colours the lab
  ships today. Showing a set — or selecting a pane — moves those panes to the lit palette;
  nothing is dimmed. Glass is flat with directional striations and seeds; inner cames and
  the pane frame carry separate colour and weight; highlights are elliptical, brighter
  when smaller, and only some pieces catch them. Results in
  `CWVault/01-ACTIVE/Decisions-Fills-Aug06.md`.
- **`prime-glass.html`** — bench: prime colours across four workshops with ordered
  stripes and a monochrome toggle. With colour off and order the only channel, 6, 10 and
  14 render identical — so colour currently carries information rather than delight, and
  a second channel is required. Two candidates are in the bench. In progress.
- **`glass-circles.html`** — experiment: **Glass 1: Circles** (2 Oct 2026, from the prompt Michael's chat wrote;
  awaiting his look). The one `js/glass.js`, mounted at level `circles` with two powers no level owns yet:
  `fill: 'tap'` and `measure: true`. **Tap to fill:** with Color open and a colour chosen, a tap inside a
  closed shape colours it, lead round it, as one `fill` op in exactly the record `checkAndFill` writes, so
  the renderer, replay, save, the picker and the harness read it unchanged; no lead is laid and nothing
  lifted. A tap inside a pane recolours it; a tap in open ground undoes, as it always did, so a wrong pane is
  one tap away from gone; a tap on an arc at this page lays no lead and starts nothing (an arc belongs to two
  shapes); a tap on a point starts a circle. The shape under the tap is found by `findFaceAround`, beside
  `findClosedRegionEdges`: a walk of the arrangement's arcs and segments keeping the shape on the left, the
  edges at a vertex in tangent order with curvature breaking a tie, the nearest edges tried in turn; a
  circle nothing crosses is its own candidate (one arc, sweep 2π); the smallest shape holding the point wins.
  Checked in Node through the harness (`tools/glass-face-tests.js`): the rose's six petals and six curved
  triangles, a tap just off the centre with its twelve arc ends, a lone circle, open ground, the vesica, two
  touching circles, a ring and a square of segments. A ring's fill covers the inner disc and the smallest-on-
  top order hides it, the same temporary fix as overlapping fills; no region subtraction. On a pointer
  device with a colour chosen the cursor is `art/icons/ring-cursor.png` (17 px, hotspot 8 8), falling back to
  the crosshair. **The circle measured as it is drawn:** a thin radius from the centre towards the hand, the
  snap point once snapped, with *radius ≈ 0.87* beside it (*radius: 1* for a whole number of units) and
  *area ≈ 2.36* inside near the bottom when there is room; units are the plane's; numbers through `CW.num`,
  rounded only at the ≈; render hints like the ghost, gone on release, never in the log. The two tips say
  so (candidate words, voice pass): Circles gains *To colour a shape, tap Color, choose a colour, then tap
  inside the shape.*; Color's first line is *To colour a shape, tap a colour, then tap inside it.*
  Opening Color chooses no colour, so the tip says choose. `?v=2026-10-03` on the four pages that load the
  module; `?v=2026-10-03b` the same day: a trackpad pinch in Safari arrives as a gesture event and zoomed the
  page whole, plane and window together (Michael's look; the committed lab did the same) — the canvas now
  claims it and zooms the plane by its scale, ignoring the wheel while the gesture lasts. Stamp `2026-10-03 cf25ae5`.
- **`glass-module-bench.html`** — **kept (Michael's ruling 12, 24 Oct 2026):** the 16 Oct clear-out had marked it for retirement in the working tree; restored to `experiments/` with its row in the index, since a rebuilt shell will want the two-instance proof again. Bench: **Glass Geometry as a module, mounted twice** (1 Oct 2026; the
  extraction prompt's proof). Two boxes of ordinary size on one page, `js/glass.js` in each: the left at
  level `circles` with the rose ready behind a word of the bench's own (*Play the rose*), the right at
  `both` with the Gaudí palette asked for. What it shows, checked headless at 1440 × 1100 and 390 × 844: the
  two do not interfere — separate canvases, logs, undo, panels; the tip window, the picker, the colour
  window, the replay panel and Remember stay inside their box; Cmd-O raises the picker only in the box
  last touched; the page's own type and colour below the boxes are untouched; both read one library. The
  construction sits small in a 640 × 480 box because the plane keys its default zoom to the host's
  size, as it does to the screen's. Listed in the experiments index. Stamp `2026-10-01 3d3b607`.
- **`map-reveal.html`** — bench: the map reveal. The grid of the visible window
  constructed by compass and straightedge — full circles only, the lab's own
  vocabulary — with knobs for duration, legible opening and acceleration, tap-skip,
  and a deep-zoom mode where the tenths construct themselves. Settles the reveal's
  tempo by looking (`CWVault/01-ACTIVE/Decisions-Controls-Aug12.md` §8, §11, §15:
  content is never compressed, only time). Standalone; does not stand on the plane.
- **`fog-map.html`** — sketch: every pane shaded by the rank of its largest prime
  factor, white at 2, saturating at the 256th, panning to a million. A *magnitude*
  viewing rather than a factor-reading one — it asks how big, not which. Standalone: it
  does not stand on the plane and is not the port. Listed in `experiments/index.html`.
  Seed: `CWVault/03-SEEDS/smoothness-fog.md`; ruling it provoked:
  `CWVault/01-ACTIVE/Decisions-Fog-Aug12.md`.
- **`pi-beads.html`** — how many beads fit around a circle; circumference ÷
  diameter, with past measurements kept.
- **`prime-tones.html`** — listening bench for the primes 11 and 13: four candidate
  schemes played against the four the lab already has. Settled the octave question
  (`CWVault/01-ACTIVE/Decisions-GlassMult-Aug03.md`). Whether it belongs to the Sound
  Series or stays interface work is open.
- **`clinks-triangular.html`** — triangular numbers as people arriving, leaving,
  and clinking glasses.
- **`necker-brain-map.html`** — the path a Necker cube flip takes through the
  brain, drawn as a station map. Uses
  `../stories/necker-cube/brain-watercolor.jpeg`.
- **`sound-workbench.html`** — bench for auditioning gesture sounds, feedback
  sounds, pitch and ratios.
- **`cursor-modes.html`** — what the pointer becomes for each gesture.

#### experiments/sound-benches/

The Sound Series, kept together since 31 Aug: three benches on one idea — that a note
is a fast rhythm — sharing a vocabulary, each correcting the one before it. Listed from
`experiments/sound-benches/index.html`, which the main experiments index links as a
single entry. **A bench belongs here** if it stands on that idea and shares the
vocabulary; anything else stays a level up. The three moved with `git mv` from
`experiments/`, where they had been live, so `_redirects` keeps the old URLs working.

- **`strobe-and-stars.html`** — bench: a loudspeaker edge-on under a strobe. The cone is one
  bar between `{` and `}`; the strobe runs at the bottom note, so that note freezes and is the
  reference. A voice at `n/d` visits exactly **d** phases and the flashes joined in order draw
  a polygon or star polygon `{d/(n mod d)}` — 7:5 is a pentagram, 45:32 is a mess.
  **Above each window is the circle the bar is the shadow of**, with drop lines: circular motion
  projected, which is a sine wave's content with no sine wave drawn. The shadow loses phases
  that `sin` maps together, so captions read "4 places · 3 shadows" — the even-denominator
  collapse is labelled rather than hidden. A tuning switch (true fraction ↔ equal temperament)
  **fills the gap that has been open since 25 Aug**: on a true ratio every figure closes and
  freezes; on the keyboard's version nothing closes and the figure creeps at `|q·f − p·S|`
  per second, which is the beat rate — 0.68/s for a tempered fifth at 200 Hz, matching the
  audible throb to two decimals. Additive tones (5 harmonics per voice) so the beat is audible
  while the drift is visible. Two or three voices; the triad shows the collapse plainly.
  **Carries its own warning in the reading**: this is a picture of the arithmetic, not of the
  sound — 7:5 and 45:32 look nothing alike and are indistinguishable by ear. Standalone.
  Design: `CWVault/01-ACTIVE/Sound-Counting-Bench-Aug25.md`.
- **`scale-from-a-rhythm.html`** — bench: a whole major scale as one rhythm. Eight click
  voices at **24 : 27 : 30 : 32 : 36 : 40 : 45 : 48** — the just major scale over a common
  denominator — with a speed knob, per-voice toggles, the brightness and click-pitch controls
  shared with `six-against-five.html`, and a walk mode stepping one voice at a time so the
  scale sounds as a scale. Presets isolate the three 4:5:6 triads (24·30·36, 32·40·48,
  27·36·45), which between them use all eight numbers and nothing else: **the scale is one
  chord planted three times.** A sieve strip of 24–48 marks which numbers are built from only
  2s, 3s and 5s; nine survive, and dropping 25 (under a semitone from 24, crowding it) leaves
  the scale exactly — **a sieve, not a list.** Two findings that were not designed in: the
  **floor readout** (gcd of the active voices × the unit) is a real note under any one triad
  and falls to ~8 per second under all eight, which is *a chord has a floor and a scale does
  not*; and with the bottom voice tapped onto a real key, the three scale notes containing a 5
  (5/4, 5/3, 15/8) are exactly the three that miss the keyboard by more than 10 cents while
  the 3-limit ones land within 2 — at the 15-cent lighting tolerance five keys light and three
  do not, so the argument draws itself. Lane colours are the odd primes of each ratio; the
  piano strip is shared with the sound bench and is **designer-facing**, the letter names
  deliberate and not the child-facing scheme. Standalone; does not stand on the plane. Design:
  `CWVault/01-ACTIVE/Sound-Counting-Bench-Aug25.md`.
- **`six-against-five.html`** — bench: does the ratio material survive being delivered as
  *counting* rather than as waves? Two click tracks at a fixed whole-number ratio, one speed
  knob from 1.5 to 330 per second. Below ~8 it is a countable rhythm, above ~20 a pitch, and
  the two numbers are the same the whole way; the track is ticked at both boundaries because
  the flutter between them is the finding. **Both voices lay down one identical click** and
  differ only in rate, so the tone at the top was never introduced — it assembles itself out
  of repetition. Seven ratios, 2:1 through 45:32. Three knobs: speed, **brightness** (a
  lowpass — now understood as the *roughness* control rather than a comfort control), and
  **click pitch** 400–4200 Hz, which was a buried constant at 1850 and is now choosable.
  A **piano strip** under the dot rows carries a continuous marker at each voice's exact
  pitch, lights the nearest key only within 15 cents, and reads both notes with cents
  deviation; tapping a key sets the slower voice and the faster follows by ratio. It is
  **designer-facing** — the letter names are deliberate and are not the child-facing scheme.
  Audio is a looping buffer rebuilt one full pattern long on every change, so nothing is
  resampled and no scheduler runs. **Carries its own reading below the bench** — the first
  extended sample of the child voice for this material, which is why this is one page and
  not two. Two short pieces sit directly under the instrument (*what note is that*, *what
  the picture is showing*); the long reading follows. Standalone; does not stand on the
  plane.
  **Revised the same day after a listening pass** (25 Aug) which disproved three claims the
  page had made with confidence: 7:5 and 45:32 are one sound about 8 cents apart, so simple
  fractions are *where* the sweet intervals are and not *why*; consonance is not the pair
  fusing into one note; and roughness lives in the partials, which is what brightness moves.
  A ringing at high brightness was a real defect — the click was truncated at the loop seam —
  and clicks now wrap around the buffer end. The reading was rewritten to match. Design:
  `CWVault/01-ACTIVE/Sound-Counting-Bench-Aug25.md`, `…/Sound-Rhythm-Roll-Aug21.md`,
  `…/Sound-Series-Aug08.md`.
  Open: no tapping, and whether 3:2 stays clean at full brightness on the fixed build.

## When a page is superseded

Move the old file to `../outdated-files/` and **keep its dated or versioned
filename** — that name is the archive record of when it was current. The
replacement takes the plain name in `active/`.

So `geometry-v1-20260325.html` stays `geometry-v1-20260325.html` in the archive,
while the version that replaced it lives as `active/glass-geometry.html`.

`glass-lines-retired-2026-10-24/` (24 Oct 2026, Michael's ruling 1 on the Glass Geometry audit) — the
straightedge board whole, in its folder layout: `experiments/geo-2-glass-lines.html`,
`models/logs/geo_halves.json`, `tools/glass-lines-constructions.js`. Not served; its old address redirects
to the Wright window; what it taught is two notes under Stained Glass in the inventory.

`../prototypes/` is staging — work that has not yet earned a URL. A prototype
becomes an experiment by moving into `experiments/` with a descriptive name.

Staged there now (9 Aug 2026): the Sound Series' two Jankó instruments,
`janko-lattice.html` (touch — twelve notes on two tiers, all one colour, home
chosen and marked) and `janko-midi.html` (the same lattice lit by Web MIDI,
Chrome only). Built 8 Aug, deliberately **not publicly reachable** until the
Series decides its opening; both are self-contained. Design and reasoning:
`CWVault/01-ACTIVE/Sound-Series-Aug08.md`.

`star-in-a-mirror.html` (moved here 15 Sep 2026, from `experiments/`, where it sat
untracked) — **Star in a Mirror**, the practice version of the story's puzzle: the star at
480 px, mirror left-right or up-down as words, a *turn* slider, trips and the two graphs.
Waiting for a practice area; the story's inscription already queues `mirror-star` for
one. Not served. Carries doctype, charset and viewport; no stamp and no icon yet — the
check will say so when it moves into `cw-deploys/`.

`brain/` (moved here 13 Sep 2026, from `experiments/brain/`) — About Your Brain's
workbench: `brain-outside.jpg` and `brain-inside.png` (Michael's two watercolours),
`brain-views.svg` (the overlay the atlas embeds), `check-outside.png` /
`check-inside.png` (the render checks), and `make_overlay.py` (edit the REGIONS tables
and re-run to move a region). Source material for a shipping app, so it lives outside
the publish directory; the icon it produced is `cw-deploys/art/icons/brain-icon-256.png`.
`build-sept12/` holds the 12 Sep cloud build scratch (`build.py`, the two page
templates) found 5 Oct still sitting public and untracked in `experiments/brain/src/`
— the 13 Sep move missed it; moved here, superseded by the shipped pages.

`glass-panel-build-aug24.html` (frozen 1 Sep 2026) — the 24 Aug panel build of
Glass Multiplication, `CW_VERSION 2026-08-24 e4cd030`, which sat uncommitted in
`active/` for a week and was never deployed. Frozen here rather than shipped:
`CWVault/01-ACTIVE/Review-Glass-Aug26.md` found it standing on two substrates at
once — the plane's tools (Multiply, Divide, Make a square, tiles from the origin)
on top of Phase 4's table rendering — and the 26 Aug ruling is **plane, table as a
viewing**, so the file as a whole does not port. What does port, and is the reason
to keep it: the **Building Numbers** rail on Geometry's *How this works* pattern,
the movable/resizable/closeable window component, the story windows with the
verbatim text of `01-ACTIVE/Stories-First-Set-Aug24.md`, the choice panel, and the
leftover grammar of Divide and Make a square. **It is not served** — `prototypes/`
sits outside `cw-deploys/`. Read it with `01-ACTIVE/Walk-Glass-Aug26.md` beside it,
which is what replaces it.

## The story template and its check (23 Sept 2026)

`template-story.html` is a CW story page with the words taken out: the shape, with comments
saying what to type and `DELETE` markers on everything to replace. Copy it to
`active/<slug>.html` and fill it in. Do not edit it in place, and do not build a story page
from scratch — formatting is meant to be inherited, not described. `Story-Pattern.md` says
why each part is the way it is; the template says what to type.

`tools/check-story.sh` checks the story standard, as `tools/check-deploys.sh` checks the
head standard. With no arguments it checks every page in `active/` that links
`css/story.css`; name a file to check one. It fails on: no `story.css` or no `--aspect`,
more than one `<style>` block, a missing title block, date line, opening picture, left-column
block or References, References before More, the left-column block not level with the
caption (a `tall` figure's block holds its caption, 27 Sep 2026), a tool's word not immediately before the paragraph that names it, a shelf copied
into the page, a World that does not use the shared event list, a picture or map file that
does not exist, and anything left over from the template.

25 Sep 2026: an opening that is a drawing rather than a painting (`data-opening="drawn"` on
`#plate`, first on Professor Necker's Drawing) has no magnifier, so the left-column block,
the note and the *Reset* / *Magnifier off* words are not asked for. A page without a sampler
still gets the `no-sampler` warning, which is true and harmless.
