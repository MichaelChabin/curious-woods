---
status: Live — the single place threads are parked
role: The board. One entry per thread, a few lines each. Read first, written last.
updated: 2026-12-24 (editor pass 20, unattended: the fifteen daily events of 21, 22 and 23 Dec read, all fifteen passed, every one changed in a word or more; loaded as `claude/Events-Batch-17.md` into `stories/timeline-events.json` (218 to 233) and `stories/deep-time-events.json` (300 to 315); reported in `claude/Editor-Pass-20.md`, whose prompt commits pass 19 as well; loaded by the editor pass; not yet committed); 2026-12-21 (editor pass 19, unattended: the ten daily events of 17 and 20 Dec read, all ten passed, every one changed in a word or more, one unconfirmed sentence cut from *Ventnor wreck*; loaded as `claude/Events-Batch-16.md` into `stories/timeline-events.json` (208 to 218) and `stories/deep-time-events.json` (290 to 300); reported in `claude/Editor-Pass-19.md`; loaded by the editor pass; not yet committed); 2026-12-17 (editor pass 18, unattended: the fifteen daily events of 14, 15 and 16 Dec read, fourteen passed, eleven changed in her words, *Lucy* dropped as a duplicate of the deep store's; loaded as `claude/Events-Batch-15.md` into `stories/timeline-events.json` (194 to 208) and `stories/deep-time-events.json` (276 to 290); reported in `claude/Editor-Pass-18.md`; loaded by the editor pass; committed b7935468); 2026-12-17 (Every Way to Write Your Name hung in the gallery, committed 8935c095); 2026-12-15 (the cart rethink begun, thread 3); 2026-12-14 (editor pass 17, unattended: the five daily events of 10 Dec read, all five passed, four changed in her words, and loaded as `claude/Events-Batch-14.md` into `stories/timeline-events.json` (189 to 194) and `stories/deep-time-events.json` (271 to 276); reported in `claude/Editor-Pass-17.md`; loaded by the editor pass; committed b89a6223); 2026-12-13 (The Wrong Spring built, thread 3); 2026-12-10 (the experiments page: the Anomalocaris in, seven experiments retired to `outdated-files/experiments-retired-2026-12-10/`, the trilobite added from Michael's artifact; the "strange shrimp" intro on the Anomalocaris entry; the Geometry front page rebuilt, thread 6; the vault sorted into Stories, Labs, Foundations, Ideas, claude and Archive; the board cut from 2,900 lines to this page. Everything it said before 10 Dec is in `Archive/Board-History-to-2026-12-10.md`, word for word.)
---

# The Board

Every thread in Curious Woods lives here, whether or not anyone is working on it.
A thread with a **next action** written down is parked. A thread without one is
still taking up room in Michael's head, which is the scarce resource this file exists
to protect.

**Rules**
1. Three threads in Moving at a time. A fourth means one drops to Parked.
2. Every thread has a next action, or it is not really parked.
3. Claude reads this file at the start of a session and writes the delta at the end.
4. Anything that produces a file updates `cw-deploys/MANIFEST.md` **and** this board in
   the same commit. Three benches sat unregistered for a day because this rule did not
   exist.
5. Parked is not lost. That is the whole point.

**The vault root holds two files, and they do different jobs.** This board says what is
**moving**; it goes stale by design and is rewritten every session. `Foundations/Decisions.md`
(new, 22 Aug 2026) says what was **settled, and why** — append-only, never edited, never
reordered, one line per question. It cannot conflict with anything, because it does not
describe how the world is. It carries two things this board deliberately does not: a
standing table of **which document to believe** when two disagree, and a **Corrections**
section that keeps a wrong claim visible beside what replaced it, on the ground that the
wrong version is often the memorable one. When you have forgotten *why* something is the
way it is, look there before here.

> **Correction, 5 Aug evening.** The morning version of this board had "write the
> Glass Multiplication v2.2 handoff" as its top action. That was wrong and is struck.
> There is no v2.2. The active work is plane extraction, and `Plan-Plane-Extraction.md`
> says plainly: *larger maps arrive for nothing; there is no Map Size feature to build.*
> The board was built from a folder listing rather than from the plan sitting in it.

---


**Keep it short.** Each thread gets its state, its next action and who holds it, in a
few lines. A session's full account goes in its report, not here. When an entry grows
past ten lines, its history moves to the lab's front page or to Archive.

---

## Moving

Stories are the main interface; the labs serve them (Michael, 10 Dec 2026).

**1. The time band** (`experiments/time-band.html`, Labs/Time). Step 6, the first branch,
committed and pushed 9 Dec (`a2d4df93`); report `Archive/Reports/Report-Time-Band-Bench-06.md`.
**Next:** Michael writes the short texts for the kinds; the next step comes from the
"time band" chat. Holder: Michael.

**2. Events, five a day** (Labs/Time; the routine in `claude/Routine-02.md`). Daily
files and the ledger in `claude/`. Editor pass 16 (10 Dec, unattended) read fifteen
events of 7, 8 and 9 Dec and loaded them as `claude/Events-Batch-13.md`: timeline store
174 to 189, deep store 256 to 271; report `claude/Editor-Pass-16-02.md`; committed `a9af9ad4`, not yet pushed.
The events of 10 Dec wait for pass 17.
**Next:** editor pass 17. Holder: the scheduled editor pass, then Michael.

**3. Stories, the next set** (Stories/00-Stories.md). *Red Metal* has its words approved
(23 Nov), not built. Michael's list of 10 Dec is on the Stories front page.
**Next:** a build prompt for *Red Metal* on Michael's word; drafts from the list.
Holder: Claude chats, then Michael.
*The Wrong Spring* (Leonardo's cart, card 1 of Leonardo's machines) is built, 13 Dec, at
`experiments/the-wrong-spring.html`, not committed, not hung; the cart is on the 3D shelf as
`js/3d/cart.js`; report `Archive/Reports/Report-Build-Leonardo-Cart.md`. Live since 13 Dec at its own
address, not hung. **15 Dec: Michael is rethinking it from scratch around the physics** (a wound wheel,
force and friction by their real names, no length limit); the working note is
`Stories/Project-Notes/Leonardo/Cart-Rethink-Physics.md`. The bench is built, 15 Dec: `prototypes/wound-wheel.html`
(not served). The version before the rethink is tagged `the-wrong-spring-2026-12-13` in git. **Next:** Michael
tries the bench; then the regulator (Leonardo's way) beside the bare spring.
*Vermeer* and *Starry Night*, 18 Dec: the colour sampler now stands in the text as a second,
full-width copy of the painting with no magnifier; a tap anywhere samples (the *Sample colours* word
was never seen). Committed and pushed on Michael's word.

**4. The Brain lab and the neurons** (Labs/Brain). Four views ruled 13 Nov; the brain
bench and the two neuron benches (`two-eyes`, `pond`) are under Experiments.
The Anomalocaris and the trilobite are under Experiments since 10 Dec (`experiments/anomalocaris.html`, `experiments/trilobite.html`).
**Next:** the neuron series, starting with how Anomalocaris's eyes might have worked.
Holder: Claude chat, then Michael.

**5. The vault itself.** Sorted 10 Dec (`a4c714bc`), pushed on Michael's word, "Push it". A 20-file copy of the front pages and living files went to the project's file folder the same day. On 11 Dec, before the move to the new Mac, everything left in the checkout was committed in labelled commits (`46ecb4ae` to `e1bf5b6a`); the Beads videos and the raw picture downloads stay on disk, ignored, and the push waits for Michael's word. On the new Mac the root is `/Users/msc/cw/`; every old path (`_CW`, `/Users/michaelchabin`) in tracked files was rewritten to match (241 lines, 92 files). **Next:** a fresh, smaller copy of the front
pages and living files for the project's file folder; Michael replaces the old copy.
Holder: Claude, then Michael.

**6. Geometry: the plane** (`Labs/Geometry/00-Geometry.md`). The front page rebuilt 10 Dec
from Michael's talk that day: stories lead, she may wander anywhere and always get back,
one plane, numbers as areas, functions as the trail of a question, negatives a later step
prepared by stories. Claude's proposals (negatives as direction, stretch-and-turn, *i* as
a quarter turn, Mandelbrot) are marked as proposals. **Next:** Michael tears the page up;
then Same Glass onto the shared plane (its bench left the experiments page 10 Dec; the file is in `outdated-files/experiments-retired-2026-12-10/`). Holder: Michael. *This is a sixth Moving thread
against the rule of three; one should drop to Parked on his word.*

## Parked — warm

- **The mesa above the Pecos** (`cw-deploys/active/mesa-above-the-pecos.html`, 1 Jan 2027; see `cw-deploys/MANIFEST.md`). A 3D geologic map at a lasting address, for Michael to send to friends; not hung, not linked. **Next:** the geology talk, Wednesday 6 Jan: one shared look for the geology pages (open on the whole Earth, words as buttons, How this works), at the same addresses. Holder: Claude chats, then Michael.
- **Salt Spring Island, drained** (`cw-deploys/active/salt-spring-island.html`, 1 Jan 2027; see `cw-deploys/MANIFEST.md`). A 3D geologic map at a lasting address, for Michael's friends on the island; not hung, not linked. **Next:** geology stories that open it, with Kirt Kempter as consultant; Michael wants them. Holder: Claude chats, then Michael.
- **Four geology benches** (`cw-deploys/experiments/geology-diablo-canyon.html`, `geology-red-wash-canyon.html`, `geology-nm-precambrian.html` and `geology-abiquiu-map.html`, 30 Dec 2026, from the project thread *Add geology pieces to Curious Woods*; see `cw-deploys/MANIFEST.md`). Listed under Experiments, not hung; committed and pushed on Michael's word, 30 Dec. **Next:** corrections from Kirt Kempter, a geologist, who has the originals. Holder: Michael.
- **Eruptions as cubes** (`cw-deploys/experiments/eruptions-as-cubes.html`, 27 Dec 2026, from the project thread; see `cw-deploys/MANIFEST.md`). The rock from giant eruptions as cubes on the Rio Grande valley, listed under Experiments, not hung. **Next:** Kirt Kempter, a geologist, looks at it; the question for him is which volumes are dense-rock equivalent. Holder: Michael.
- **Montparnasse, the stopping train** (`cw-deploys/experiments/montparnasse-1.html` and `montparnasse-2.html`, two separate builds, 27 Dec 2026, from the project threads; see `cw-deploys/MANIFEST.md`). Benches on energy, friction and brakes, listed under Experiments, not hung. **Next:** Michael shares it with readers who know physics; their corrections, and the figures marked as guesses, come before the accident itself. Holder: Michael.
- **The palette maker** (`active/palette.html`, `js/cw-palette.js`, placed 23 Dec 2026 from the project thread *Build a shared palette maker*; see `cw-deploys/MANIFEST.md`). Her palettes live in her browser and any page can read them. Today's Picture's *Pick its colours* door opens it. Placed, not committed. The share link and the chooser any story or tool can show (`cwPalettes.chooser`, tried on `experiments/palette-chooser-bench.html`) were added later on 23 Dec, also uncommitted. **Next:** Michael commits; then the chooser goes into the gears and, on his ruling, Glass; *Keep this colour* beside the sampler in the painting stories; the hiding circle.
- **Today's Picture** (`active/todays-picture.html`, built 23 Dec 2026 from the project thread *Plan a picture of the day*; see `cw-deploys/MANIFEST.md`). A picture a day for the whole site, hung first on the gallery wall; thirty days banked and approved by Michael. Hung and committed 23 Dec. **Next:** hang the colours and map doors when the palette tool and the Time Lab's globe have addresses, and add seven days a week to `js/picture-days.js`. Since then (all live): a calendar any app can subscribe to (`todays-picture.ics`, each picture at nine), *Send it to a friend*, and, 25 Dec, picture events: 24 of the 30 days open the Time Lab at their own event (*See it in the world.*); the 21 new records are in `claude/Events-Pictures-01.md`, **drafts no editor pass has read**. A weekly run (Wednesdays) drafts seven new days for Michael's review; week one awaits him.

Each of these has its full history in `Archive/Board-History-to-2026-12-10.md`; search it
by name.

- *A Party with a Strange Rule* (`active/a-party-with-a-strange-rule.html`) — the clinking party, triangular numbers and the doubled rectangle, hung 17 Dec, committed. **Next:** his read of the voices on the iPad.
- *Every Way to Write Your Name* (`active/every-way-to-write-your-name.html`) — the factorial name tool, hung 17 Dec, committed 8935c095. **Next:** a sourced pass on the 109 names' lines. Then the bells story and the calculator story from the same thread.
- *Glass 900 years ago* — hung; Michael's own words on the page since 4 Nov; his read on the iPad is next.
- The Time lab bench (`experiments/time-lab.html`) — step 13, Places, pushed 25 Nov.
- The Earth bench and the 3D shelf — off the experiments page 10 Dec, files in `outdated-files/experiments-retired-2026-12-10/`; the Time lab carries their Earth and mosaic. So do Trace, Time-passing and The sea, lower.
- Drain the Sea — an instrument of the Time lab now, not a page; `Labs/Time/Notes-Drain-the-Sea-Held.md`.
- The Elements lab — batch 01 and the told-aloud voice; `Labs/Elements/`.
- Perception and S3, the reading store — now the *You* view of the Brain lab.
- Sound series and the sound benches — `Labs/Sound-and-Physics/`.
- Map tools, T8 and T9 waiting on Michael's read of the voice paragraphs.
- Wordplay (the limerick puzzle) — hung; *The next 28* await Michael's yes.
- The Frankenstein constellation — the hub waits on Michael's read.
- The dragon curve — two unfinished benches (dots, folds) and a handoff, unstamped; moved out of `cw-deploys/experiments/simple_rules/` to `prototypes/simple_rules/` on 11 Dec so they are kept and not public.
- Continued fractions; random walks on a lattice (*The Drunk Man and the Drunk Bird*); the Shortest Paths constellation; story panels; Maya's unasked-for door.

## Parked — cold

Real, wanted, not soon.

- Van Gogh pigment cluster (M6) — chemistry written, needs art rights
- Biomorphs (M7) — keep as a **tone reference** as much as a project; the one old
  artifact that does not talk like a teacher
- Hieroglyph builder (M8), stroke-order tracing (M9) — making tools in lesson clothes
- Planetary scale (M11) — nearly free once the plane exists
- Figure and proportion (M10) — only the Daumier caricature control is live
- Large Number Plane — not a separate item; it is the plane, further out
- Tiles / girih / quasicrystals; Cities and Buildings; Sets; Euclidean Proof
- Codes, Bases, Modulus — third Lab, confirmed direction, unspecced
- Scale Beam tool — spec predates the Redesign thesis; reread before touching
- Reference Atlas siblings — timeline-deep, temperature, size
- Maya integration (Layer 2) — spec complete, deliberately blocked
- Demo gallery (T4); tappable doors (T5)
- Remember / inscription — unbuilt, not broken; `#remember` captures nothing
- Netlify redirects for old bookmarked paths

---

## Standing method

**Read `MANIFEST.md` before reading any deploy file.** A stale copy at an old path once
cost a full day specifying something already shipped.

**A perceptual question gets a bench, not an argument.** Build the smallest thing that
can be looked at or listened to, keep it outside the lab, decide from it, leave it in
`experiments/` as the record of how the decision was made.

**Four things are often one thing.** The manager's first question about any new thread is
whether it shares a substrate with something already moving. Colour, pitch and rhythm are
one lab. T1 and T3 are probably one project. M12 is T1 at another zoom.

**An instrument is a different species from an interactive.** It keeps its readings, so a
child can say *I know this now and did not before.* The comparison must be hers to make,
never a verdict delivered to her.

**Diagnostic tells of school material** — every old artifact has at least three: it
announces what you are about to learn; it asks questions it already knows the answer to;
it congratulates; and it does one thing correctly and then stops, leaving nothing to mess
with. The mathematics is a property of the material, not a lesson wrapped around it.

**Every deployed page carries a version stamp.** A `CW_VERSION` constant (date +
the short hash of the commit it was built on top of) logged to the console on load;
shared scripts referenced with a `?v=` query; `_headers` makes pages revalidate.
Bumping `CW_VERSION` rides every commit that touches a page — the same rule as
MANIFEST. It exists because it does not help to test yesterday's work.
Established 13 Aug 2026.

**Child-facing copy prints in full at review.** Any commit that adds or changes a
child-facing string prints the complete current list — every string, both labs — in
the review summary, so Michael reads the whole voice at once, never a diff of it.
Established 8 Aug 2026 at the Phase 4 iPad review.

**Every session ends with a `git status` check, and reports anything untracked** —
whether or not that session created it. On 2 Aug five vault documents turned out to have
no recovery path; on 5 Aug the whole vault restructure, this board included, sat untracked
for a day. Both were found by accident. For any named file the verification is
**`git ls-files`, not `git log`** — `git log` on a directory returns commits and reads as
reassurance while the named files are absent from every one of them. Noticing without
reporting does not count. Established 12 Aug 2026.

**Every deployed page carries a version stamp — benches included.** A `CW_VERSION`
constant (date + short commit hash) near the top of the file, logged to the console,
updated in the same commit as the change, like MANIFEST. Shared scripts are referenced
with a version query (`plane.js?v=...`) so caches cannot serve a stale one. It does not
help to test yesterday's work. Established 13 Aug 2026, after a Safari cache muddied a
deploy check.

**Not now is a complete sentence.** Claude says it; the board catches what it was said to.

