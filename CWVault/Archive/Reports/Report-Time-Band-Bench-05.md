---
status: Report, 8 Dec 2026. Step 5 of the time band bench, built on `2d1d5a09` (step 4 committed as `83d57654` and pushed). Checked in the pane at 1,024 × 768, 768 × 1,024, 1,180 × 820, 820 × 1,180 and 600 wide with a mouse, and with real taps on the iPad Air simulator. Reported first, as the prompt asks; committed and pushed on Michael's word "Yes please push it", 8 Dec.
role: What step 5 did to the bench: the tidy, a class's dates kept and widened, the data check, a tap on nothing, a short text for a kind, and one rule for where a name sits. What moved, what did not, and what needs Michael's eye.
related: Prompt-Build-Time-Band-Bench-05.md (Michael's prompt, as it arrived), Prompt-Revise-Time-Band-Bench-05-01.md (the chat's copy of it), Report-Audit-Time-Band-Bench-01.md (the audit this step works from), Report-Time-Band-Bench-04.md (step 4)
updated: 2026-12-08
---

# The time band bench, step 5: ready for more kinds

## The answer first

All six parts are done. With today's data, nothing Michael sees has changed except the two things the prompt asked to change: a tap on the empty band now closes the panel, and a kind can carry a short text. There is one exception, and it goes beyond what the prompt allowed:

- **Part 6 moves some brackets by up to 2.8 px, not "a pixel or two".** The name rule now leaves room for the bold name. Bold is 4 to 10 px wider than plain, so a bracket set by a long name moves left by up to 2.8 px. In return, a name no longer jumps into its ribbon when it is read. The table and the trade are in part 6.

Two more things are worth knowing:

- No class date moves with today's data. The page's widening is tested with a three-deep test copy.
- The data check found no faults in either band file. A test copy with three planted faults shows the copper line, its panel and the `check-deploys` output.

Step 4 was committed (`83d57654`) and pushed before I began. Nothing in the prompt disagrees with the audit.

What changed:

- `cw-deploys/experiments/time-band.html`
- `cw-deploys/stories/band-life.json` (header only)
- `tools/check-deploys.sh`
- `tools/check-bands.mjs` (new)

`experiments/time-lab.html`, `stories/band-composers.json` and every shared script are unchanged (`git diff` empty). `CW_VERSION` is `2026-12-08 2d1d5a0 · time-band step 5`.

## 1. Tidy

- **The head comment** is new and shorter: about 18 lines on what the page is now. Its history is in Reports 01 to 05.
- **Stale comments corrected.** The two that said "a third band is only more data" now say what the audit found: a third band also needs its shape and words in the page (audit, section 3). The four about "a marked stretch" are gone or rewritten; the sideways marking left at step 4.
- **Removed:**
  - `EPS`
  - `earthBox`
  - the words `back` and `show` in WORDS (never used)
  - the `depth` stored on every kind (and on every composer)
- **One name for one thing:**
  - `GL()` only. The hooks still offer `G`, as `G: GL`, so the check scripts keep working.
  - `agoWord` only; `yearWord` and `yearPhrase` are gone.
  - `yearSpan` only; `spanName` is gone.
- **The header fields.** I removed all three of `unit`, `colourBy` and `id` from `band-life.json`; the page never read them. `id` lives in the page's `BAND_DEFS`. If the audit's item 7 is done (a band described wholly in its file), `id` and probably `unit` come back as fields the page reads. The file's `_about` no longer names them.
- **Left alone:** the check hooks, the name-in-a-gap fallback, the composers' wars and the timers.

## 2. The page keeps a class's dates

The page works out a class's ribbons when it builds the tree, from the bottom up, at every depth:

- In each place, a class's ribbon runs from the oldest of its own date and its children's to the youngest of them. It is widened, never narrowed. *(the chat's default)*
- A class with no dates of its own in a place is drawn from its children.
- A ribbon goes on to now if the class says so or any child does.
- A ribbon exists in a place if the class has one there or any child does.
- The years under an open class's name and the panel's "Fossils in …" lines use the worked-out dates.

The file's class dates are left as they are. The page keeps a list of every ribbon it widened (the hook `widened()`).

**With today's `band-life.json` the list is empty: no date moves.** Step 4 had already made the classes span their children by hand.

To show the widening, I used a test copy, `test-copy-three-deep.json` (in the pictures folder). It adds *Test gliders* under Synapsids: land 330 to 250, air 340 to 250. The page widened:

| Class | Place | File | Drawn |
|---|---|---|---|
| Synapsids | land | from 312 | from 330 |
| Synapsids | air | from 52 | from 340 |
| Backbones | air | from 228 | from 340 |
| Animals | air | from 325 | from 340 |

Synapsids' stripes now put air first, because its air ribbon became its oldest. Pictures 04 and 05.

## 3. A check of the data

The rules are written once, in a script in the page marked `band-check`. The page runs it on each band file as it loads. `tools/check-bands.mjs` reads that same script out of the page and runs it in node, so the page and `check-deploys` cannot disagree.

For The Fossil Record it checks that:

- every id is used once;
- every kind has a ribbon, or kinds inside it that do;
- each ribbon's *from* is older than its *to*, and its place is one the band knows;
- every event a kind names is in the store;
- no class is left with nothing inside it and no ribbon.

For the composers it checks the matching things: each life has a birth and a death, in that order, and a place the band knows; each war runs forward; each event has a year and belongs to a life that exists.

**On the page:**

- A fault never stops the page. The kind at fault is left out (with the kinds inside it, if it is a class), and the rest is drawn.
- One copper line sits under the key: *The data has 3 faults*. A tap opens a panel that lists them under the band's name and file.
- With no faults there is no line.

**In `tools/check-deploys.sh`:** one `ERROR` line per fault, in a plain sentence that names the kind. The script fails. If node is missing it warns instead.

The three planted faults (`test-copy-three-faults.json`), as both the page and `check-deploys` say them:

- “Ferns” has the id “mosses”, which “Mosses” already has. The second is left out.
- “Trilobites” names the event “first-trilobitez”, which is not in the store. It is left out.
- “Sharks”: its sea ribbon runs from -5 Ma to 10 Ma, the wrong way round. It is left out.

I tested every other kind of fault with a scratch script, and each gives its sentence. A class whose only child falls keeps its own ribbon and is drawn as a single kind.

**Today's files:** `check-bands: no faults in the bands’ data (2 file(s))`.

`check-deploys` still ends with 2 errors, but neither is this step's. They are the two untracked dragon benches in `experiments/simple_rules/` (no stamp), which belong to another session.

Pictures 06, 07, 08 and 21.

## 4. A tap on nothing

A tap on the empty band, below the rows or in a gap, lets the copper name go and closes its panel. There was already one function for "she is reading nothing", `dropRead()`, used by *close all*, *the opening view* and *All*. The tap on nothing now uses it too, so the repair went all the way: one function in all four places.

A tap on nothing while a fault list or *How this works* is open leaves that panel alone, since those panels do not belong to a name.

Pictures 09 and 10 on the Mac; 19 and 20 with real taps.

## 5. A short text for a kind

- A kind may carry `text`. The panel shows it under the kind's name, above the "Fossils in" lines, in the type of the store's summaries (the panel's `.body` type, through the store's own prose formatting, so *italics* work).
- With no text, the panel is exactly as before.
- I wrote no texts. The test copy `test-copy-text.json` gives Trilobites one, marked as not Michael's.

At 1,024 × 768 and on the iPad, a long text makes the panel scroll inside itself, because step 4 caps a kind's panel above the band. The "Fossils in" line and the source are then below the fold. Pictures 11 and 22.

## 6. One rule for where a name sits

A single function, `nameBox()`, says how much room a name needs, and `nameFits()` says whether it has that room. Both the layout and the drawing use them.

The room is the wider of the plain and the bold name, plus the pin's dot when the kind is pinned. The class's bracket stands at least 6 px left of the widest name it holds.

**What moved.** I compared the step 4 page and this one in two frames, state by state, and diffed the band's pixels and the brackets' x. Negative means left.

| Width | State | Brackets that moved |
|---|---|---|
| 1,024 × 768 | arrival | Animals +2.6 |
| | Backbones open | Backbones −0.2, Animals −0.3 |
| | Backbones and Shells open | Shells −2.8, Animals −2.7 |
| | every class open | Clams and snails +1.7, Joints −2.1, Shells −2.1, Synapsids −1.8, Dinosaurs −2.5, Backbones −0.2, Animals −2.1 |
| | Dinosaurs focused; Sharks pinned with Dinosaurs focused | none (0 px differ) |
| | composers at 1787; Mozart read | none (0 px differ) |
| 768 × 1,024 | Backbones and Shells open | Animals 0.2, Shells −2.8 |
| 1,180 × 820 | | as at 1,024 |
| 600 × 900 | | Shells −2.8; the rest under 2.5 |

Nothing else in the picture moved: the ribbons, the rows, the line and the panel are identical. The largest move, 2.8 px, is over the prompt's "a pixel or two".

The move comes from leaving room for bold. Bold is 4.4 to 9.8 px wider than plain for the names that set brackets. The other way is to lay out with the name's present weight. That keeps today's picture exactly, but the bracket then jumps by up to 10 px each time the leftmost name is read. I chose the steady bracket. It is in *Needs Michael's eye*.

**What it mended.** At step 4, reading *Clams and snails*, *Long-necks* or *Sail-backs* made the name too wide for its room. The name then fell into or after its ribbon. They now stay put when read.

**Seaweeds** still falls inside its ribbon with Plants open, because Plants' own label holds the bracket where it is. The fallback is kept.

## Checks and pictures

The pictures are in `Time-Band-Bench-05-Dec08/`. The page was served locally, checked in the pane with a mouse, and with real taps in Safari on the iPad Air 11-inch (M2) simulator. No console errors on the band or on the lab.

| What the prompt asked to see | Picture |
|---|---|
| the arrival | 01 (1,024), 14 (768 × 1,024), 16 (1,180 × 820) |
| Backbones and Shells open | 02, 15, 17 |
| Dinosaurs focused with Sharks pinned | 03 |
| the three-deep widening copy | 04, 05 |
| the three-faults copy: the line, its panel, check-deploys | 06, 07, 08 (text); 21 by a real tap |
| Quilted read, then a tap below the rows | 09, 10; 19, 20 by real taps |
| a kind with a text, read | 11; 22 by real taps |
| the composers at 1787 with a life read | 12 |
| the lab's own page, unchanged | 13 |

The three test copies are kept beside the pictures (`test-copy-*.json`). To open one, put it in `cw-deploys/stories/` and add `?life=` with its name to the page's address. The page accepts only a plain `.json` name there.

### Found on the simulator

- **The first tap after a page loads, while the Earth is still coming, did nothing at first.** It may have arrived late: in one run, a later tap opened a different row than the one aimed at. A mouse click on the same rows did the right thing, and every tap after the Earth appeared landed where aimed. I did not check whether step 4's page does the same, and I did not chase it. Picture 18.
- **With Animals, Shells and Clams and snails open on the iPad (820 wide), *Animals* runs into Shells' years**, "540 Ma to now". Step 4 does the same at that width (picture 24), so it is not this step's, and I did not change it. A deeper tree will make it more common: three open levels at 820 wide leave too little margin. Picture 23.
- After one tap, a screenshot showed the band without the Earth; the next showed it back. It was a passing frame.
- The composers' Earth faces Prague in picture 12. Step 4's picture 15 showed the Americas. The committed step 4 page, opened the same way, also faces Prague, so the difference is in how step 4's picture was reached, not in the page.

## Choices I made where the prompt left one

- The faults line sits under the key, centred, in copper. Its words: *The data has N faults* (*1 fault* for one). Its panel ends: *A kind at fault is left out, and the rest is drawn. tools/check-deploys.sh finds the same faults.*
- The faults panel may reach down over the band, so a long list is not cut off.
- A class at fault takes its kinds with it. A kind naming an event that is missing is left out, rather than drawn without the event.
- The check is written once in the page and run by node for `check-deploys`. If node is missing, `check-deploys` warns and does not fail.
- `?life=name.json` loads a test copy of The Fossil Record from `stories/`.
- The bracket sits at least 6 px left of the widest name it holds (`LOOK.bracket.toName`).
- A tap on nothing closes a kind's panel, not the faults panel or *How this works*.
- `id` was removed with `unit` and `colourBy` (see part 1).

## Needs Michael's eye

1. **A class's own dates are kept and only widened** by its children, never narrowed. Today it moves nothing.
2. **The fault line and its words:** *The data has 3 faults*, copper, under the key; the panel's list and its last line.
3. **Where the text sits:** under the name, above "Fossils in", in the summaries' type. A long text makes the panel scroll at 1,024 × 768 and on the iPad.
4. **The picture moved by up to 2.8 px:** brackets only, mostly Shells and Animals (part 6's table). This is over the prompt's limit. The alternative keeps the picture but makes the bracket jump when its longest name is read.
5. **The header's fields:** all three removed. `id` may come back if bands are ever described wholly in their files.
6. **The part-4 repair went all the way:** one `dropRead()` in all four places.
7. **The choices above**, each made where the prompt left one.
8. **Two things seen, not changed:** *Animals* running into Shells' years at iPad width with three levels open (step 4 too), and the first tap while the Earth loads (not checked on step 4).

## Committed

Committed and pushed on Michael's word "Yes please push it", 8 Dec, by path, these only:

- `cw-deploys/experiments/time-band.html`
- `cw-deploys/stories/band-life.json`
- `tools/check-bands.mjs`
- `tools/check-deploys.sh`
- `cw-deploys/MANIFEST.md`, this step's hunk only. The 16 Oct clear-out's hunks are another session's and stay uncommitted.
- `CWVault/00-BOARD.md`
- `CWVault/Archive/Reports/Report-Time-Band-Bench-05.md`
- `CWVault/claude/Archive/Prompt-Build-Time-Band-Bench-05.md`
- `CWVault/claude/Archive/Prompt-Revise-Time-Band-Bench-05-01.md`
- `CWVault/Archive/Reports/Time-Band-Bench-05-Dec08/`
