---
status: Michael's prompt for step 3 of the time band bench, 6 Dec 2026, from the third "time band" chat. On his word of 6 Dec ("Please write the prompt"), after five sketches and his rulings of 3 to 6 Dec. Needs step 2 committed (`03f747ed`). Written with sight of Report-Time-Band-Bench-02.md and the last sketch's source. Points marked *(the chat's default)* are not yet Michael's word.
role: The Life band becomes a tree of kinds. A kind is named once and has a ribbon for each place it lives. She can open a kind in place, focus on it, pin it, and roll the band. The composers keep working under the same gestures. A second, separate part compares a few of the band's dates with the Paleobiology Database and changes nothing.
related: Worknote-Time-Band-03.md (what Michael ruled, 3 to 5 Dec), Sketches-2026-12-06/focus-and-roll-05.html (the sketch this step builds; its source is the reference), Report-Time-Band-Bench-02.md (the page as it stands), stories/band-life.json, stories/band-composers.json
updated: 2026-12-06
---

# The time band bench, step 3

`cw-deploys/experiments/time-band.html`. Read these first:

- `CWVault/00-BOARD.md`
- `CWVault/Archive/Reports/Report-Time-Band-Bench-02.md`, the page as it stands
- `CWVault/Archive/Reports/Worknote-Time-Band-03.md`, what Michael ruled and why
- `CWVault/Archive/Reports/Sketches-2026-12-06/focus-and-roll-05.html`, the sketch. Open it in a browser and use it before you read its source.

Step 2 must be committed before you start; if it is not, stop and say so. If anything below disagrees with what Report 02 says was built, stop and say so before changing anything.

Do not change `experiments/time-lab.html`. Touch no shared script.

## Why

Step 2 showed Life as 22 flat ribbons. Michael found it stunning, and then spent four days and five sketches finding what it should become. The sketch is the answer. He has used it on the iPad and ruled on it. This step builds it on the bench, with the store's real events under it.

**Where this prompt and the sketch agree, build what the sketch does.** The sketch's source is short; read its `layout`, `drawRow` and pointer handlers for the exact behaviour. Where the sketch and the bench differ (the arrows, the panels, the small Earth, the store's events), the bench's way stays unless a section below says otherwise.

The sketch's data is from the chat's memory and is unchecked. Carry it over as it is, every record marked `checked: false`. Do not correct a date, even one you know is wrong. Part B is where dates get compared.

## Part A: the build

### 1. A kind, and its ribbons

Ruled by Michael, 4 and 5 Dec:

- **A kind of living thing is named once.** It has a ribbon for each place it lives: blue from when it began in the ocean, green from when it came ashore, ochre from when it flew. *Backbones* is blue from about 520 Ma, green from 365, ochre from 228.
- **Place is colour, not a ribbon.** There are no Ocean, Land or Air ribbons.
- **Kinds form a tree.** The tree, the names, the ribbons and the dates are the sketch's `TREE`. Carry all of it.
- **Kinds are ordered by when they began,** earliest at the top, at every level. Step 2's sharing of lanes goes: one row for each kind.
- **A stretch that is hard to date is drawn faint.** The sketch marks which.
- **Dinosaurs stop at families.** No kinds beneath them.

Rewrite `stories/band-life.json` to hold the tree. Keep the header's form. Choose a shape that the composers' file could also take, since a flat list is a tree with no children. Say in the report what shape you chose.

A row is as tall as its ribbons need: one line of type for one ribbon, a little more for two or three, as the sketch draws them. The ribbon for the place the handle's year falls in is thick; the others stay thin.

Names not yet ruled, to build as the sketch has them and list under *Needs Michael's eye*: *Plate-skins*, *Clams and snails*, and the children of *Cells* and of *Plants*.

### 2. Opening a kind in place

Ruled by Michael, 3, 5 and 6 Dec:

- **A kind that has children carries a small copper triangle beside its name, always.** Closed, the triangle points right and sits just left of the name, in the gap in the ribbon. Open, it points down in the same place.
- **A tap on the triangle opens the kind in place.** Its ribbons thin to hairlines and the row becomes a heading. Its children appear in rows beneath it. A tap on the triangle again folds it.
- **The heading's name stays in the middle,** over its children, upright and in the page's ink. It is not grey and not italic.
- **A line runs down the left of the group, from where the kind began,** joined to the heading's hairline, so the two read as a bracket round the children. It is in the kind's first colour, thin and quiet.
- Several kinds may be open at once.
- **A kind with nothing in the years on view takes no row.**

### 3. Focus

Ruled by Michael, 5 and 6 Dec:

- **A tap on a name reads it:** the name turns bold copper and its panel opens, as in step 2.
- **A second tap on the same name focuses.** The band widens to that kind's whole span, opens it if it has children, and hides everything except its children and whatever is pinned.
- **When focused, the ancestors are one line of words above the band:** *Life › Animals › Backbones ›*. The focused kind itself is the heading just below. A tap on a word steps the focus out to that kind. A tap on *Life* returns to everything, at the opening span.
- ***back* undoes the last focus or widening:** the span, the rows and the roll together.

Michael: "hiding what she is not interested in is as important as highlighting what she cares about."

### 4. Pin

Ruled by Michael, 4 and 5 Dec:

- **A kind's panel carries the word *pin*,** or *unpin* once it is pinned.
- **A pinned kind moves to the top of the band and stays there,** above a faint dotted rule, whatever she opens, folds or focuses. It is drawn on the band's own scale, always.
- A pinned kind shows a small copper dot in place of a triangle and does not open.
- Pins survive *the opening view*. *(Michael: "this might be the correct thing to do"; treat it as a default.)*

### 5. Rolling

Michael's idea, 5 Dec:

- **The band has a fixed height,** so the line beneath it never moves. Use the sketch's height rule to start, and say what height you settled on at each size. *(the height is the chat's default; Michael wants more experience with it)*
- **When the rows are taller than the band, she drags up or down to roll it.** A wheel or a two-finger scroll over the band does the same.
- **An opened kind's heading sticks at the top** while any of its children are in view.
- **A faded edge and the words *more above* or *more below*** show when there is more.
- **When a kind is opened by its triangle, the band rolls to bring it and its children into view,** near the middle if they fit.

### 6. Selecting a stretch of time

Step 1's marked stretch stays: a sideways drag on the band marks a stretch of time, and a tap on the stretch widens the band to it. An up or down drag rolls. Decide which she means by the first few pixels of the drag, as the sketch does.

Michael, 6 Dec: it works well under a finger, and it matches the tiles in the lab. He is not sure it will stay, because focus is the better way in. Build it; do not build anything more on it.

### 7. The key

Michael's idea, 5 Dec: a tap on a place in the key picks that place out and dims the other two. A second tap lets it go. The key's words are the sketch's: *lived in the ocean*, *on land*, *in the air*, and *hard to date*.

### 8. The words on the page

- **The band is called *Evidence of life*,** in *Show* and beside the Earth (Michael, 6 Dec). What the band reports is fossil evidence; the living things came before.
- **When more than a billion years are in view, every date on the page is in Ga:** 3.5 Ga, 0.52 Ga, 0.07 Ga. At a billion years or less, the lab's own rules stand (Michael, 6 Dec). Anything under 5 Ma stays as the lab writes it.
- **Life opens on 720 Ma to now** (Michael, 6 Dec, after trying 600), with *Animals* open and the handle on *First trilobites*.
- **Two commands sit in a row just above the band:** *close all*, which folds every kind and lets a focus go, and *the opening view*. *back* joins them when there is something to undo. The sketch's *earlier* is not needed; the left arrow does that. *(their place is the chat's default)*
- **The text beside the Earth** gives the span and the handle's year. Drop the count, *13 of them are here* (Michael, 3 Dec: "I'm not sure we need to tell the user how many ribbons she sees"). When a kind is focused, add *showing only Dinosaurs and where it came from*, or better words of your own; Michael will revise them.
- **A kind's panel** holds its path (*Animals › Backbones › Dinosaurs*), a line for each ribbon (*On land from 233 Ma to 66 Ma; in the air from 150 Ma*), *Still here.* where that is true, *From memory, not yet checked.*, and *pin*.
- ***How this works* gains the gestures.** Use the sketch's table, *The gestures*, as its text. Michael: "This is a large part of How this works, so we should keep it available."

### 9. The line

Inventions and crossings are events on the line, not ribbons: jaws, bone, eggs laid on land, flight, fish walking ashore, mammals returning to the sea (Michael, 4 Dec).

- The line stays the store's events, chosen as in step 2.
- The sketch's `EVENTS` list names nineteen. **For each one, say in the report whether the store has it, and under what id.** Do not write an event the store lacks, and do not put the sketch's bare labels on the line. The missing ones go to the pool.
- A tapped or focused kind's own events show in copper, as in step 2. Tie each kind to the store's events for its beginnings, crossings and end where the store has them.

### 10. The composers

The composers must keep working, under the same gestures: tap to read, tap again to focus, *pin*, roll, *back*, *the opening view*. They are a flat band, so nothing has a triangle. Their colours become the tool's standard colours, the ones used for the period tiles, since the pastels were too faint as thin lines (Michael, 3 Dec).

This matters more than it looks. The design is finished when the same gestures carry two unlike bands.

### What goes

Step 2's flat list of 22, the sharing of lanes, and the count beside the Earth. Keep the parent strip only if it still makes sense above a band that rolls; if it does not, drop it and say so.

## Part B: a comparison of dates *(the chat's suggestion; not yet Michael's word)*

This part changes nothing on the page and nothing in `band-life.json`. If the Paleobiology Database cannot be reached, say so in one line and skip it.

The band's dates are from memory. Before adults see the page, Michael needs to know how far off they are. For the kinds below, fetch the first and last fossil occurrence from the Paleobiology Database and put a table in the report: the kind, the group you looked up, the band's dates, the database's dates, and the difference.

| Kind | Group to look up *(from the chat's memory; correct any that are wrong and say so)* |
|---|---|
| Long-necks | Sauropodomorpha |
| Plated | Stegosauria |
| Armoured | Ankylosauria |
| Tyrants | Tyrannosauroidea |
| Allosaurs | Allosauroidea |
| Horned | Ceratopsia |
| Sickle | Dromaeosauridae |
| Spinosaurs | Spinosauridae |
| Duckbills | Hadrosauridae |
| Domeheads | Pachycephalosauria |
| Trilobites | Trilobita |
| Ammonites | Ammonoidea |
| Sea scorpions | Eurypterida |
| Plate-skins | Placodermi |

Say plainly what the numbers are: the oldest and youngest fossils on record, which is not the same as when a kind began or ended. Save what you fetched beside the report, not in `cw-deploys`. Credit the database as the lab does.

## Not in this step

Taking a focus to The World; a panel she collects things into; *unpin all*; a *focus* word beside *pin*; guesses about early cells; a band for geology; a plot; folding; several bands at once; anything in the lab itself. Keep the data general enough for them and build none of them.

## Check, then stop

On the Mac at 1,024 × 768 and at iPad size both ways, with a mouse and with real taps on the simulator. A picture of each:

- the arrival: *Evidence of life*, 720 Ma to now, *Animals* open, the handle on *First trilobites*;
- *Backbones* opened by its triangle, the band rolling to show it; its heading, the bracket line, the triangle beside the name;
- the band rolled by a drag, a heading stuck at the top, *more above* and *more below*;
- *Dinosaurs* tapped, then tapped again: the focus, the line of words, the green ribbons ending together at the asteroid and the ochre one going on;
- a tap on *Backbones* in the line of words; then *back*, twice;
- *Sharks* pinned, then *Dinosaurs* focused: the two alone together on one scale;
- *Cells* focused: the band back to 3.5 Ga, every date in Ga;
- a sideways drag marking a stretch, and a tap widening to it; an up or down drag from the same spot rolling instead;
- a place in the key tapped;
- *close all*, and *the opening view* with a pin surviving it;
- *How this works* with the gestures in it;
- the composers: a life tapped, tapped again, pinned; their new colours at 1787;
- the lab's own page, unchanged.

On the simulator, try in particular whether a finger can hit a triangle without hitting the name beside it, and the other way round. They are now neighbours. Say what you find and how big you made each target.

Under *Needs Michael's eye*: the names not yet ruled; every sketch event the store lacks; the band's height at each size; whether the triangle and the name can be told apart under a finger; the words you drafted; and every place you chose where this prompt left a choice.

Write `CWVault/Archive/Reports/Report-Time-Band-Bench-03.md`, with pictures in `CWVault/Archive/Reports/Time-Band-Bench-03-Dec06/` (or the day you run it). Save this prompt as it arrived. Bump the `CW_VERSION` stamp and run `tools/check-deploys.sh`. Update `cw-deploys/MANIFEST.md` and the board in the same commit.

**Before committing, run `git status` and make sure the index holds only this step's files.** Commit by naming your paths. Report first; commit and push only on Michael's word.
