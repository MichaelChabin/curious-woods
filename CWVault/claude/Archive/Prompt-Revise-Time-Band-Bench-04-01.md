---
status: Michael's prompt for step 4 of the time band bench, 8 Dec 2026, from the third "time band" chat. On his word of 8 Dec ("I think this works. The tree is really nice."), after he used step 3 on the iPad, read a cold review of the sketch, and ruled on five more sketch passes over 7 and 8 Dec. Needs step 3 committed (`5639dfcd`). Written with sight of Report-Time-Band-Bench-03.md and the last sketch's source. Points marked *(the chat's default)* are not yet Michael's word.
role: The Life band becomes The Fossil Record. Names move to the left of their ribbons. An open class loses its ribbon and becomes a bracket in a tree at the left. One tap opens; focus is a word; the triangle, the second tap and the sideways marking go. The dates Code fetched from the Paleobiology Database at step 3 replace the chat's where we have them.
related: Sketches-2026-12-08/focus-and-roll-10.html (the sketch this step builds; its source is the reference), Report-Time-Band-Bench-03.md (the page as it stands, and the database's dates), Review-Time-Band-Cold-01.md (why several things change), Worknote-Time-Band-03.md (the rulings up to 5 Dec; this prompt wins where they differ)
updated: 2026-12-08
---

# The time band bench, step 4: The Fossil Record

`cw-deploys/experiments/time-band.html`. Read these first:

- `CWVault/00-BOARD.md`
- `CWVault/Archive/Reports/Report-Time-Band-Bench-03.md`, the page as it stands
- `CWVault/Archive/Reports/Sketches-2026-12-08/focus-and-roll-10.html`, the sketch. Open it in a browser and use it before you read its source. Open *Backbones*, then *Shells*, then tap *focus*.
- `CWVault/Archive/Reports/Review-Time-Band-Cold-01.md`, a cold review of an earlier pass. It explains why much of this step exists. It is a reviewer's opinion, not Michael's word.

Step 3 must be committed before you start; if it is not, stop and say so. If anything below disagrees with what Report 03 says was built, stop and say so before changing anything.

Do not change `experiments/time-lab.html`. Touch no shared script.

## Why

Michael used step 3 on the iPad. The triangle and the name were hard to tell apart under a finger, and any sideways drag was taken as a selection. A cold review then found that a newcomer could lose her view by accident, and that the picture could teach things we don't mean. Over two days and five sketch passes Michael simplified the tool and renamed it.

Michael, 8 Dec: "this part of the app should be called 'The Fossil Record' because that is actually the story we are telling. … Life is inferred from fossils, but what you and I are doing is building a tool for understanding life in terms of the fossil record."

**Where this prompt and the sketch agree, build what the sketch does.** Read its `layout`, `drawRow`, the group drawing in `render`, and its click handler. Where the sketch and the bench differ (the arrows, the panels, the small Earth, the store's events), the bench's way stays unless a section below says otherwise.

## 1. The name, and what a ribbon is

Ruled by Michael, 8 Dec:

- **The band is called *The Fossil Record*,** in *Show* and beside the Earth.
- **A ribbon runs from the oldest fossil found to the youngest.** One line under the key says so: *A ribbon runs from the oldest fossil found to the youngest. Older ones may yet turn up.* Michael will revise the words.
- **No fossil, no ribbon.** A stretch that rested on genes or reasoning goes. So nothing is drawn faint any more, and *hard to date* leaves the key.
- **The Fossil Record stops at 720 Ma.** Its left arrow is absent at 720. Older life will be a separate tool, reached from this one, and is not part of this step. *(This is the chat's reading of Michael's answer, "When other tools exist, we can give her access to any of them from any other." It gives this one band a limit of its own, which step 2 ruled out in general. List it under* Needs Michael's eye*.)* The composers keep their arrows as they are.

## 2. The data

Rewrite `stories/band-life.json`. Keep the shape you chose at step 3.

**The tree.** Take the sketch's `TREE` as the list of kinds. Against step 3:

- *Cells* and its children (*Bacteria*, *Light eaters*, *Cells with a nucleus*) go.
- *Quilted* stands by itself at the top level.
- *Fungi* has a land ribbon only.
- *Animals* loses its faint early stretch.
- *Synapsids* becomes a class that holds *Sail-backs*, *Dicynodonts*, *Gorgons* and *Mammals*. *(the chat's, from memory. It ends the picture of Synapsids dying out while Mammals, which are synapsids, carry on in the next row.)*
- `faint` and `faintBefore` are no longer used.

**The dates.** For the fourteen kinds you compared at step 3, the database's dates now replace the chat's (Michael, 8 Dec: "Yes please").

- A beginning is the middle of the oldest record's layer, and an end is the middle of the youngest record's layer. *(the chat's default)*
- Where the youngest record reaches 66 Ma, the end is the store's asteroid, 66.04. Where it reaches the Great Dying, the end is the store's 251.9.
- Do not use a record you flagged as doubtful or wrong. For *Duckbills*, find the oldest record that is not the doubtful one. For *Plate-skins*, 359 stands as the end. Say what you used.
- Mark these fourteen `checked: true` and name the source. Every other kind keeps the sketch's date and stays `checked: false`.
- **Then make every class span its children.** In each place, a class's ribbon runs at least from its earliest child to its latest. *Dinosaurs* will begin earlier once *Long-necks* does. List every class date this changes.

**The rest of the check.** For each kind not among the fourteen, propose the group to look up, fetch its oldest and youngest record, and put the same table in the report. Change nothing on the page for these; Michael will rule. If the database cannot be reached, say so in one line and go on.

## 3. Names sit to the left

Ruled by Michael, 7 Dec:

- **Every name sits just left of the start of its ribbon,** right-aligned to it. Ribbons run unbroken; no name sits in a gap.
- **The band has a margin down its left side** for the names of kinds that begin at or before the left edge. The sketch uses 124 px at 700 px wide or more, and 88 px below that. The line's left end moves in with it.
- **A ribbon that began before the years on view fades in at the left.**
- With no room to the left, a name sits just inside the start of its ribbon. This should now be rare; say where you see it.

## 4. Classes and single kinds

- **A class's name is in small capitals** (Michael, 8 Dec). A single kind's name is in ordinary type.
- **A closed class is one striped bar:** its ribbons stacked close, 5 px each with a hairline of 1.5 px between, so the middle colour shows (Michael, 7 Dec: packing them tight "hides the green").
- **A single kind keeps separate ribbons,** 6 px each, 9 px apart.
- **Ribbons do not thicken at the handle's year** (Michael, 7 Dec). Every ribbon is at its full weight always. The hairline at the handle's year still shows what ends there.

## 5. Opening a class: the tree

Ruled by Michael, 7 and 8 Dec:

- **There are no triangles.** A tap anywhere on a class's row, ribbon included, opens it. A tap on its name folds it.
- **An open class has no ribbon of its own.** Its row is gone. Its children's rows stand where it stood.
- **Its name stands at the left with a bracket beside it,** the bracket spanning its children. Under the name, small and grey, are its years: *558 Ma to now*.
- **The bracket sits just left of the leftmost name inside it.** It no longer marks when the class began; the years under the name do that. Draw it in plain grey, not the class's colour, so nobody reads it against the line.
- **A thin grey line runs from the bracket to each name inside it,** and to the name of each class nested inside it. Brackets nest toward the left margin, as a tree.
- **The class's name stays within the part of its group in view** when the band rolls. This replaces the stuck headings, which go.
- A bracket never sits so far left that its own name falls off the page. Where that pinches, the names inside fall back to section 3's last rule.
- Several classes may be open at once.

Michael, 8 Dec: "I think this works. The tree is really nice."

## 6. Reading, focus and pin

- **A tap on any row reads it,** as now: the name turns bold copper and its panel opens.
- **The panel carries two words in copper, *focus* and *pin*.** *focus* shows only for a class. *(Their place in the panel is the chat's default. The sketch has no panel and puts them beside the name above the band.)*
- **A second tap no longer focuses** (Michael, 7 Dec). The cold review found it the easiest way to lose the picture by accident.
- ***focus* widens the band to the class, opens it, and hides the rest,** as the second tap did. The focused class is not drawn as a group; its children stand flat, with the whole left margin for their names.
- **The line of words now ends with the focused class,** in bold copper, then a gap, then *pin* in italic copper: *All › Animals › Backbones › **Dinosaurs*** *pin* (Michael, 7 Dec; he asked for ochre and the chat used copper, since ochre means "in the air"). The first word steps out to everything. *("All" is the chat's word.)*
- **On entering a focus, the band makes one small roll down and back,** only when there is more to roll to (Michael, 7 Dec).
- **Drop "and where it came from."** The text beside the Earth says *Showing only Dinosaurs.*
- ***back* also restores the name being read and the handle's year.**
- **A pinned kind out of the years on view takes no row.**

## 7. What goes

- The triangle and its target.
- The second tap that focuses.
- **Marking a stretch by a sideways drag** (Michael, 7 Dec). A sideways drag on the band does nothing. An up or down drag rolls.
- Thick and thin ribbons.
- Stuck headings, and the heading row of an open class.
- Faint ribbons and *hard to date*.

## 8. Under a finger

- **When the band has nothing to roll, a finger on it scrolls the page.** When it can roll, it rolls.
- The whole row is the target, at the row's full height and the band's full width.
- Rows are 15 to 33 px tall, as at step 3. The review thought that small for a finger. Do not change it; measure it and say what you find.

## 9. The composers

The composers must keep working under the same gestures and the same look: names to the left of their ribbons, a tap to read, *focus* and *pin* in the panel, roll, *back*, *the opening view*. Nothing there is a class, so nothing opens.

Their ribbons no longer thicken either. Keep the age after the name while the handle's year falls in a life: *Mozart 31*. *(the chat's default; Michael ruled the thickening at step 2 and has not ruled on its going for the composers. List it.)*

## 10. How this works

Replace the gestures with the sketch's table, *The gestures*. Drop your row about the triangle and the second tap. Keep your row for the arrows.

## Not in this step

Taking a focus to The World; the tool for older life (Michael's working name, *Earth's Early Life*); Civilization, Earth, Deep Time or any other tool; new kinds for the Great Dying (corals, sea buds); a plot; a panel she collects into; anything in the lab itself. Keep the data general enough for them and build none of them.

## Check, then stop

On the Mac at 1,024 × 768 and at iPad size both ways, with a mouse, and with real taps on the simulator. If the simulator's access goes unanswered again, say so at the top of the report and do not commit on that account alone. A picture of each:

- the arrival: *The Fossil Record*, 720 Ma to now, *Animals* open as a bracket with *Shells* and *Backbones* inside, the handle on *First trilobites*, no left arrow;
- *Backbones* opened by a tap on its bar: the tree three deep, the years under each class's name, a branch to each child;
- *Shells* opened as well: both groups clean, no name inside a ribbon;
- a tap on *Backbones*' name folding it;
- the band rolled, a class's name sliding to stay in view;
- *Dinosaurs* read, then *focus*: the small roll, the line of words ending in ***Dinosaurs*** *pin*, the green ribbons ending at the asteroid and the ochre one going on;
- a word in the line tapped; *back*, twice;
- *Sharks* pinned, then *Dinosaurs* focused;
- a sideways drag on the band doing nothing; an up or down drag rolling; a finger scrolling the page where the band has nothing to roll;
- a place in the key tapped;
- the composers at 1787: names at the left, a life read, focused and pinned;
- the lab's own page, unchanged.

Under *Needs Michael's eye*: the limit at 720 Ma; the rule that turns a record's layer into one date; every class date changed by spanning its children; the table for the kinds not yet checked; the composers' ages without thickening; where *focus* and *pin* sit; any name that still falls inside a ribbon; the row heights under a finger; the words you drafted; and every place you chose where this prompt left a choice.

Write `CWVault/Archive/Reports/Report-Time-Band-Bench-04.md`, with pictures in `CWVault/Archive/Reports/Time-Band-Bench-04-Dec08/` (or the day you run it). Save this prompt as it arrived. Bump the `CW_VERSION` stamp and run `tools/check-deploys.sh`. Update `cw-deploys/MANIFEST.md` and the board in the same commit.

**Before committing, run `git status` and make sure the index holds only this step's files.** Commit by naming your paths. Report first; commit and push only on Michael's word.
