---
status: Michael's prompt for step 5 of the time band bench, 8 Dec 2026, from the third "time band" chat. On his word of 8 Dec ("I'm happy with your defaults"), after reading the audit. Needs step 4 committed (`83d57654`). Written with sight of Report-Audit-Time-Band-Bench-01.md and Report-Time-Band-Bench-04.md, without sight of the code. Points marked *(the chat's default)* are not yet Michael's word.
role: Make the bench ready for 60 to 80 more kinds. Tidy what the audit found, let the page keep a class's dates, check the data so a mistake cannot pass in silence, close the panel on a tap on nothing, give a kind a place for a short text, and make one rule for where a name sits. No new kinds in this step.
related: Report-Audit-Time-Band-Bench-01.md (why each part exists; its section 5 is the list this step works from), Report-Time-Band-Bench-04.md (the page as it stands)
updated: 2026-12-08
---

# The time band bench, step 5: ready for more kinds

`cw-deploys/experiments/time-band.html` and `cw-deploys/stories/band-life.json`. Read these first:

- `CWVault/00-BOARD.md`
- `CWVault/Archive/Reports/Report-Audit-Time-Band-Bench-01.md`, your audit
- `CWVault/Archive/Reports/Report-Time-Band-Bench-04.md`, the page as it stands

Step 4 must be committed before you start; if it is not, stop and say so. If anything below disagrees with what the audit found, stop and say so before changing anything.

Do not change `experiments/time-lab.html`. Touch no shared script.

## Why

The audit found the code in good shape. Michael now means to fill The Fossil Record: families of mammals, birds, reptiles, fish, shelled animals and plants, 60 to 80 more kinds, arriving as data. This step does the few things the audit said are worth doing first. **Apart from parts 4 and 5, nothing Michael sees should change.**

Michael's rulings of 8 Dec, for your bearings. None of them is work for this step except where a part below says so:

- A tap on the empty band closes the panel too.
- The page keeps a class's dates.
- A kind turning into a class when families are added inside it is the design working.
- Classes stay small, about a dozen kinds at most. The band does not grow taller.
- A kind's text lives in the band's file for now.
- A span may be any years at all. It need not fit the tiles.
- Fifteen events on the line stays.
- In time, the bench grows into the place of both the Time Lab and the older Time Machine, and those are retired. Not now.

## 1. Tidy

The audit's section 5, items 1 and 2.

- **Rewrite the comment at the head of the page** to describe the page as it is now. The history is in the reports. Keep it short.
- **Correct the stale comments.** Above all the two that say a third band is only more data, and the four that speak of a marked stretch.
- **Take out what is dead:** `EPS`, the two words never read (`back`, `show`), `earthBox`, the depth stored on every kind.
- **One name for one thing:** `G` and `GL`; `yearWord`, `yearPhrase` and `agoWord`; `spanName` and `yearSpan`.
- **The three header fields the page never reads** (`unit`, `colourBy`, the header's `id`): take them out of the data, or say in the report why one should stay.

Leave alone what the audit said to leave alone: the hooks for the checks, the name-in-a-gap fallback, the composers' wars, the timers.

## 2. The page keeps a class's dates

Ruled by Michael, 8 Dec. Today a class's dates are kept by hand in the file, and nothing checks them.

- **In each place, a class's ribbon runs at least from its earliest child to its latest.** The page works this out as it builds the tree, at every depth, from the bottom up.
- **A class may still carry dates of its own in the file, and the page never narrows them.** *(the chat's default)* A class is often older than the families we happen to list inside it. *Mammals* has fossils far older than bats or whales. So the page takes the wider of the two at each end: the class's own dates, and its children's.
- A class with no dates of its own in the file is drawn from its children alone.
- **`goesOn` follows the same rule:** a class goes on in a place if it says so or any child does.
- **A class has a ribbon in a place if it says so or any child does.** A child in the air gives its class an air ribbon.
- The years under an open class's name, and the *Fossils in …* lines in its panel, use the dates the page worked out.
- **Leave the class dates in today's file as they are.** The audit found every one of them already spans its children, so the picture must not move. If any date does move, list it.

## 3. A check of the data

So that eighty new entries cannot go wrong in silence.

Check, for both bands' files:

- every `id` appears once;
- every kind has a ribbon, or kinds inside it that do;
- every ribbon's `from` is older than its `to`, and its `place` is one the band knows;
- every event a kind names is in the store;
- no class is left with nothing inside it and no ribbon.

Report in two places:

- **`tools/check-deploys.sh` fails** with a plain sentence for each fault, naming the kind.
- **The bench shows one line under the band** when there is any fault: *The data has 2 faults*, in the page's copper, opening a panel that lists them in the same sentences. With no faults, nothing shows. *(the chat's default. Michael works on the iPad and does not see the console.)*

A fault never stops the page. The kind at fault is left out and the rest is drawn.

## 4. A tap on nothing

Ruled by Michael, 8 Dec. A tap on the empty part of the band lets the copper name go and **closes its panel**, as *the opening view* and *close all* do since step 4.

The audit named the cause: what she is reading is held in four places kept in step by hand. If one small function for "she is reading nothing" would mend this place and the other three together, write it and use it in all four. If that grows past an hour, mend this one place and say so. The larger repair (the audit's item 8) is not this step.

## 5. A short text for a kind

- **A kind's entry may carry `text`:** one short paragraph, in the band's file (Michael, 8 Dec).
- **The panel shows it** under the kind's name, above the *Fossils in …* lines, in the type the store's summaries use. *(its place is the chat's default)*
- A kind with no `text` looks exactly as it does now.
- **Write no texts.** Michael will. To show it working, put a `text` on one kind in a copy of the file for the picture, and leave the real file without any.

## 6. One rule for where a name sits

The audit's item 4. Where a name sits is worked out twice, once to place a class's bracket and once to draw the row, and the two sums differ: the drawing allows for bold type and the pin's dot, and the layout does not. More names will find the gap between them.

- **Make one function that says where a name sits and how wide it is,** allowing for bold and for the pin's dot. The layout and the drawing both ask it.
- **The picture may move by a pixel or two and no more.** Take the step 4 pictures again and compare them. Say where anything moved, and by how much.
- If the single rule makes *Seaweeds* fit at the left after all, say so. Do not remove the fallback.

## Not in this step

New kinds or classes of any sort; texts; a new band, or bands described wholly in their files (the audit's item 7); the band given an edge (item 9); copied pieces moved to shared scripts (item 10); anything toward the merge; taking a focus to The World; any other tool in the Time lab; anything in the lab's page or the older Time Machine.

## Check, then stop

On the Mac at 1,024 × 768 and at iPad size both ways, with a mouse, and with real taps on the simulator. A picture of each:

- the arrival, beside step 4's `01-arrival-1024.jpg`: the same;
- *Backbones* and *Shells* open, beside step 4's picture: the same, or within a pixel or two;
- *Dinosaurs* focused and *Sharks* pinned, beside step 4's;
- a copy of the file with one kind added three deep whose dates reach outside its class: every class above it widened, with no change to the class entries;
- a copy of the file with three faults in it: the line under the band, its panel, and what `check-deploys.sh` prints;
- *Quilted* read, then a tap below the rows: the name plain and the panel closed;
- one kind with a `text`, read;
- the composers at 1787, a life read: the same as step 4;
- the lab's own page, unchanged.

Under *Needs Michael's eye*: the rule that a class's own dates are kept and only widened; the line under the band for faults, and its words; where a kind's `text` sits in the panel; any picture that moved, and by how much; whether the header's three fields stayed; how far the repair in part 4 went; and every place you chose where this prompt left a choice.

Write `CWVault/Archive/Reports/Report-Time-Band-Bench-05.md`, with pictures in `CWVault/Archive/Reports/Time-Band-Bench-05-Dec08/` (or the day you run it). Save this prompt as it arrived. Bump the `CW_VERSION` stamp and run `tools/check-deploys.sh`. Update `cw-deploys/MANIFEST.md` and the board in the same commit.

**Before committing, run `git status` and make sure the index holds only this step's files.** Commit by naming your paths. Report first; commit and push only on Michael's word.
