---
status: Report, 9 Dec 2026, by a Claude Code session, on Michael's prompt `Prompt-Clear-The-Checkout-01.md` (from the third "time band" chat, on his word "Please do"). Part 1: looked, sorted, reported, changing nothing. Part 2 on Michael's word "Yes, with fixes", 9 Dec: the clear-out committed by itself (`f2ec8b3c`), with the two fixes; pushed on his word "Yes, push", the same day, and checked on curiouswoods.org.
role: Everything uncommitted in `_CW` on 9 Dec, sorted into four heaps, and whether the 16 October clear-out can be committed by itself.
related: Prompt-Clear-The-Checkout-01.md, Report-Time-Band-Bench-06.md, Report-Loose-Ends-01.md, ../../cw-deploys/MANIFEST.md
updated: 2026-12-09
---

# Report: clear the checkout, part 1

**A, the 16 Oct clear-out: 45 items. B, other sessions' live work: 62. C, vault files never committed: 562. D, strays: 12.**
**A is safe to commit by itself.** Nothing from B, C or D is mixed into its files. But before it goes live, two small things need your word: three short web addresses would stop working, and *Glass, as a module* is on the retired list though it was never retired.
The October prompt files the prompt expected in A turned out to be December's: they belong to the time band chat (B).
`time-lab.html` and `earth.js` are no longer uncommitted; that work went in long ago.

A word on terms. *Committed* means saved into the project's history. *Pushed* means sent to GitHub, and from there to curiouswoods.org. Until the clear-out is committed **and** pushed, the 21 retired pages are still on the live site. I checked: `curiouswoods.org/experiments/globe-bench.html` still answers.

There is one repository, not two. `CWVault/` and `cw-deploys/` both sit inside `_CW`, on `main`, level with GitHub (nothing waiting to push). Nothing was staged when I looked.

## A. The 16 October clear-out: 45 items

| What | Count |
|---|---|
| `cw-deploys/MANIFEST.md`, changed | 1 |
| `cw-deploys/experiments/index.html`, changed | 1 |
| Retired experiment files, deleted from `cw-deploys/experiments/` | 21 |
| Their copies in `outdated-files/experiments-retired-2026-10-16/`, never committed | 22 |

**The deleted files.** Every one of the 21 has a copy in `outdated-files/experiments-retired-2026-10-16/`, in the same folder layout. Each copy is identical, byte for byte, to the version last committed. `outdated-files/` is itself committed: After the Ice went there on 16 Nov. So I would commit the copies with the deletions, and the history would record a move, not a loss. The folder holds a 22nd copy, `glass-module-bench.html`; see *Glass, as a module* below.

**Does any page still link to them?** No. I searched every page, script and data file under `cw-deploys/`. Four retired names turn up, all in comments inside code that say where an idea came from, never as links:
- `fills-and-light` in `active/glass-multiplication.html`;
- `home-mock-salon` in `index.html`;
- `prototype-frankenstein` in `js/timeline.js`;
- `number-theory-v1` in `js/plane.js`.

**But three short addresses point at them.** `cw-deploys/_redirects` still sends two short addresses to retired benches:
- `/experiments/deep-time` and `/experiments/deepTime` go to `globe-bench.html`;
- `/experiments/deep-time-bar` goes to `deep-time-bench.html`.

They were made on 6 Oct so you could test on the iPad. Once the clear-out is live, all three would land on "page not found". The fix is three lines in `_redirects`: send them to the Time Machine, as the other old deep-time addresses already go, or drop them. `_redirects` is not part of the clear-out as it stands, so I have left it alone.

**The lines dropped from the Experiments page (`index.html`).** 23 entries go and one moves. Every page they pointed to is either gone or still reachable some other way:

- **17 point to retired files, now gone:** The Old Home Page, Maps, The world that moves, Timeline Intro, Deep time in sections, The earth from space, Glass 1: Circles, The Man Who Learned Without Knowing (story-door version), Ruling, Multiply, Canvas Panes, Fills and Light, Prime Glass, Prime Tones, Number Theory Lab, Necker Cube Brain Path, Cursor Modes. The Old Home Page's entry also carried links to the three gallery mocks.
- **3 point to pages in the gallery on the home page, which stay:** Time Machine, Vermeer, Stained Glass Circles. That is the rule the MANIFEST note states: the index no longer lists pages already hung.
- **2 point to pages that are already gone and redirect to the Time Machine:** Deep Time (the join) and After the Ice. On the page as committed today, those two lines go through a redirect, so dropping them is a small repair.
- **1 points to a page that stays and is hung nowhere:** *The Necker Cube* (`stories/necker-cube/index.html`), the first story, from April. The index listed it "as the record of where the stories began". Once it is off the index, nothing on the site links to it. It stays public at its address. Your call (below).
- **1 does not go, it moves:** *Glass, as a module* moves up the page, above Same Glass. It stays listed.

The new page passes the page check. It leaves runs of empty lines where the entries were; they don't show on the page.

**`tools/check-deploys.sh`, run today:** 2 errors, both in heap B (the dragon pages), none in heap A.

### Glass, as a module

The MANIFEST note of 16 Oct names `glass-module-bench` among the pages moved out. It was not moved. The file is still in `experiments/`, the index keeps it, and since 30 Oct it has been the working bench for *Glass 900 years ago*, revisions 4 to 7 and the plane rules, last committed 12 Nov. The copy in `outdated-files/` is the 16 Oct version and differs from the live one.

So, as written, one sentence of the clear-out's MANIFEST note is wrong. I would strike `glass-module-bench` from its list, and not commit the stale copy. That changes the clear-out's own wording, so it is yours to say.

## Does anyone else have uncommitted lines in `MANIFEST.md` or `index.html`?

**`index.html`: no.** Every changed line is the clear-out's. The 17 Nov dates session also edited this page, but its lines were committed (`ae9fc52c`).

**`MANIFEST.md`: no live work of anyone's, but one old repair rides along.** The file has three changed places.

1. The clear-out note itself (13 lines, under the 15 Oct entries).
2. and 3. These two belong together. They fix an accident of 18 Oct. That day's Drain-the-sea session committed its MANIFEST paragraph piece by piece, to step around the clear-out, and the piece landed in the wrong place. In the committed MANIFEST, the 18 Oct paragraph cuts the 27 Sep entry for *The world that moves* in half, mid-sentence ("…a tap on the line slides the map to the" / **18 Oct 2026 —** … / "place, the road to Kyoto…"). The working copy has the paragraphs whole and in the right order.

These are the only changes in MANIFEST. Every session since has committed its own lines, so nobody's December work is waiting there. Committing MANIFEST whole puts the 18 Oct paragraph back where it belongs. I would do that.

## What the clear-out would break on the live site

Once committed **and pushed**:

- 21 pages leave curiouswoods.org. Nothing on the site links to them, but anyone with an old bookmark gets "page not found". No redirects were planned for them (the MANIFEST note says so).
- The three short addresses above break, unless `_redirects` is changed first.
- The first Necker Cube story stops being linked from anywhere, though it stays at its address.

Nothing a child reaches from the home page changes.

## B. Other sessions' work: 62 items

**The time band chat: 32 items, last touched today at 12:01.** These are what the prompt expected as October's prompt deletions. They are the time band chat moving its own prompts into `Archive/` as it goes, and that move is half done:
- `Prompt-Build-Time-Band-Bench-01.md` (moved 1 Dec) and `Prompt-Revise-Time-Band-Bench-02-01.md` (moved 2 Dec) are deleted from `claude/`. Their `Archive/` copies are identical to what was committed, but never committed.
- `Prompt-Revise-Time-Band-Bench-04-01`, `-05-01` and `-06-01` are committed in `claude/`, with identical uncommitted copies in `Archive/`.
- `Prompt-Audit-Time-Band-Bench-01` and `Prompt-Revise-Time-Band-Bench-03-01` were never committed, and sit in both places, identical.
- The bench's working files, 3 to 8 Dec, never committed:
  - `Handoff-Time-Band-01`, `Worknote-Time-Band-03`, `Review-Time-Band-Cold-01`, `Report-Audit-Time-Band-Bench-01`;
  - `Draft-Fossil-Record-Kinds-01` to `-04`;
  - the sketch folders `Sketches-2026-12-03` to `-08` (13 pages: ribbon-opens, replace-and-pin, focus-and-roll 1 to 10, triangle).

**The nightly events routine: 27 items, last touched today at 02:49.**
- `Events-Daily-Ledger.md` holds the lines of 8 and 9 Dec, not yet committed.
- 26 `Events-Daily-*.md` files, 16 Nov to 9 Dec, 1.3 MB. None of the daily files has ever been committed. The editor passes read them and load the stores, and the stores are committed.

**The dragon curve, from the "simple rules" chat: 3 items, last touched 11 Nov.**
- `cw-deploys/experiments/simple_rules/`: `dragon-dots-bench-01.html`, `dragon-folds-bench-01.html` and a handoff, `claude_Handoff-Dragon-Curve.md`.
- They are the two pages that fail the version-stamp check.
- They are not committed, so not on the site, but they sit in the public folder.
- Nothing has happened to them in four weeks, so "alive" is generous.

## C. Vault files never committed: 562 items

| Group | Files | Size | Dates |
|---|---|---|---|
| Vault writing: worknotes, prompts, handoffs, reports, plans, rulings, `Pool-Desk`, `Routine-01/02`, `Ideas-Pending-2026-11-30`, the 21 Oct brief, the `long-chat-nudge` skill (7) | 55 | 0.45 MB | 17 Oct – 3 Dec |
| Vault sketches: `Sketch-Powers-in-Glass-01` to `-06`, `Sketch-Folding-Time-01/02`, `Sketch-Story-Strip-01` | 9 | 0.2 MB | 4 – 9 Nov |
| `Survey-Plane-Tools-01/` pictures | 53 | 1.8 MB | 9 Nov |
| `Life-Drawings/` (6) and four `Window-Mockups-Nov01` pictures | 10 | 0.5 MB | 19 Oct – 2 Nov |
| `Claude outputs/`: drain-the-sea and time-machine pictures (51), `ledger-insert-nov01` to `nov03` (6) | 57 | 5.4 MB | 13 Oct – 3 Nov |
| `prototypes/pictures-batch-01` (276), `pictures-batch-02` (74), `globe-textures` (9), `3d-sketches` (2) | 361 | 591 MB | 11 – 26 Oct |
| `Beads Analysis/` (13) and `Beads Cropped.mov` | 14 | 367 MB | 16 Sep |
| Committed files changed and never committed: `Ideas-Ledger.md` (two ideas merged 28 Nov: *How long a change takes*, *The ants that collect fossils*), `Prompt-Pool.md` (one line, 17 Nov: the reading list names Prose-Standard instead of Story-Voice), `Report-3D-Shelf-Oct26.md` (a section of 26 Oct, "Read against the standard") | 3 | — | 26 Oct – 28 Nov |

Two files can't go to GitHub as they are. `Beads Cropped.mov` (255 MB) and `Beads Analysis/Beads Enhanced.mp4` (107 MB) are each over GitHub's limit of 100 MB a file, so a push carrying either would be refused. The `prototypes/` picture batches, 591 MB, would also make every copy of the project heavy.

## D. Strays: 12 items

- `CWVault/claude/cw-events-tmp-20261207-k7q.md`: a temporary file, identical to `Events-Daily-2026-12-07.md`.
- `CWVault/Archive/Odds/_to_delete/arch-tmp.md` (7 Oct): already set aside for deletion by whoever made it.
- `tools/__pycache__/`: Python's own cache, made when a tool runs. Not ours to keep.
- Three Gaudí originals in `cw-deploys/art/palette/`: `Gaudi Full.jpeg`, `Gaudi Sea and Forrest.jpeg` and `Gaudi Fire and Sunlight.heic` (30 Oct). The palettes made from them (`glass-gaudi-*.png`) are committed. The originals belong in `art-originals/`, which git ignores. Where they are, a careless "add everything" would publish them.
- `Claude outputs/tmp/` (3 files, 21 Sep).
- Three spent copies of the Ideas Ledger:
  - `Ideas-Ledger-02.md`, a whole second copy, merged into the ledger 25 Nov;
  - `Ideas-Pending-2026-11-02.md`, merged 25 Nov;
  - `outdated-files/Ideas-Ledger-2026-11-28-before-merge.md`, the ledger as it was before the 28 Nov merge.

## What I would do

- **A:** commit it by itself, with the 22 copies in `outdated-files/` so it reads as a move. Before that: strike `glass-module-bench` from the MANIFEST note and leave its stale copy out, and fix the three short redirects. Then push, on your word.
- **B:** leave it to its owners. The time band chat can finish its own move into `Archive/` when it next commits. The dragon pages need a decision (below).
- **C:** commit the vault writing, sketches and small pictures in one "vault backlog" commit. Tell git to ignore `prototypes/pictures-batch-*`, `Beads Analysis/` and `Beads Cropped.mov`, or move them out of `_CW`.
- **D:** delete the temporary file and `_to_delete/`, tell git to ignore `__pycache__`, move the Gaudí originals to `art-originals/`, and move the three spent ledger copies to `Archive/`.

## Needs Michael's eye

**1. The retired experiments. Do you still want each one gone from the site?** (Copies stay in `outdated-files/`.)

1. The Old Home Page (`index-old.html`), the home page of 13 to 20 Sep
2. The salon hang (`gallery/home-mock-salon.html`), the mock the gallery was built from
3. The gallery hang (`gallery/home-mock-gallery.html`)
4. The scatter hang (`gallery/home-mock-scatter.html`)
5. Maps (`maps/map-bench.html`), still pictures of the ground
6. The world that moves (`maps/moving-bench.html`), Hokusai's events on the moving map
7. The Frankenstein prototype (`maps/prototype-frankenstein.html`), the timeline's first prototype
8. Timeline Intro (`timeline-bench.html`)
9. Deep time, in sections (`deep-time-bench.html`)
10. The earth from space (`globe-bench.html`)
11. Glass 1: Circles (`glass-circles.html`)
12. The Man Who Learned Without Knowing, story-door version (`story-learned-without-knowing.html`); the hung story stays
13. Number Theory Lab (`number-theory-v1.html`)
14. Prime Glass (`prime-glass.html`)
15. Prime Tones, 11 and 13 (`prime-tones.html`)
16. Necker Cube Brain Path (`necker-brain-map.html`)
17. Cursor Modes (`cursor-modes.html`)
18. Canvas Panes (`canvas-panes.html`)
19. Fills and Light (`fills-and-light.html`)
20. Ruling (`ruling-bench.html`)
21. Multiply (`multiply-bench.html`)

**2. Glass, as a module.** It is on the clear-out's list but was never retired, and is in use. Strike it from the MANIFEST note? (I would.)

**3. The three short addresses** (`/experiments/deep-time`, `/deepTime`, `/deep-time-bar`): send them to the Time Machine, or drop them?

**4. The first Necker Cube story** (`stories/necker-cube/`): fine to leave linked from nowhere, or list it somewhere?

**5. The dragon curve** (`experiments/simple_rules/`, quiet since 11 Nov): keep building it, move it to `prototypes/` so it isn't in the public folder, or let it go?

**6. The daily events files:** none has ever been committed. Should they be, from now on?

**7. Heap C:** commit the vault backlog? And may git ignore the big picture batches and the Beads videos?

**8. Heap D:** may I delete the temporary file and `_to_delete/`, and move the rest as above?

The board is not updated. It will be, with what was done, if part 2 goes ahead.

## Part 2: committed, 9 Dec

On your word, "Yes, with fixes".

**Checked first.** `tools/check-deploys.sh` found nothing wrong in heap A. Its two errors are still the dragon pages (heap B). Nothing was staged before I began.

**The two fixes.**
- **Glass, as a module.** `glass-module-bench` is struck from the MANIFEST note's list of pages moved out. Its 16 Oct copy in `outdated-files/` is left out of the commit, and stays on disk, uncommitted.
- **The three short addresses.** In `_redirects`, `/experiments/deep-time`, `/experiments/deepTime` and `/experiments/deep-time-bar` now go to the Time Machine, as the other old deep-time addresses do.

The MANIFEST note now says the clear-out was committed on 9 Dec, with these two fixes, and that *The Necker Cube* leaves the index but stays at its address.

**Committed, by naming each path:**
- the 21 retired experiments, as moves into `outdated-files/experiments-retired-2026-10-16/` (21 copies, all identical);
- `cw-deploys/experiments/index.html`;
- `cw-deploys/MANIFEST.md`, whole;
- `cw-deploys/_redirects`;
- `CWVault/00-BOARD.md` (this session's line only; nothing else in the board was uncommitted);
- this report and its prompt, `Prompt-Clear-The-Checkout-01.md`.

**Not touched:** heaps B, C and D. Of the decisions above, I took your go-ahead on item 1 as "retire all 21", and items 2 and 3 are the two fixes. Items 4 to 8 are still open; on item 4, the Necker Cube is left as the clear-out had it.

**The commit: `f2ec8b3c`**, on `main`. Pushed on your word, "Yes, push", 9 Dec.

**What `git status` shows now:**
- **Nothing left of the clear-out.**
- **6 changes, all other sessions':**
  - the time band chat's two prompts moved into `Archive/` (B);
  - `Events-Daily-Ledger.md` (B);
  - `Ideas-Ledger.md`, `Prompt-Pool.md` and `Report-3D-Shelf-Oct26.md` (C).
- **185 untracked entries** (whole folders count as one): heaps B, C and D, and the stale `glass-module-bench.html` copy in `outdated-files/experiments-retired-2026-10-16/`.

**Can the next step stage `MANIFEST.md` whole? Yes.** It has no uncommitted lines now. So the next session can add its own lines and stage the file as it stands, with nothing to step around. The same holds for `experiments/index.html`.



**Checked on curiouswoods.org after the push:**
- Netlify deployed within about 20 seconds.
- The retired pages now answer "not found". I tried `globe-bench.html` and `timeline-bench.html`.
- The Experiments page no longer names any of them.
- `/experiments/deep-time`, `/deepTime` and `/deep-time-bar` land on the Time Machine.
- *Glass, as a module*, the Time Machine and the first Necker Cube story all still open.
