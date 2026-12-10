---
status: Report, 8 Dec 2026. Step 4 of the time band bench, built on `3942286c` (step 3 committed as `5639dfcd` and pushed). Checked in the pane at 1,024 × 768, 768 × 1,024, 1,180 × 820 and 600 wide with a mouse, and with real taps on the iPad Air simulator, upright and on its side. Reported first, as the prompt asks; committed (`83d57654`) and pushed on Michael's word "Yes please push step 4", 8 Dec.
role: What step 4 built (`experiments/time-band.html`, `stories/band-life.json`), the fourteen checked dates and the rule behind them, the class dates that changed, the database's answer for the other thirty-one kinds, the checks, every place I chose, and what needs Michael's eye.
related: Prompt-Build-Time-Band-Bench-04.md (Michael's prompt, as it arrived), Prompt-Revise-Time-Band-Bench-04-01.md (the chat's copy of it), Sketches-2026-12-08/focus-and-roll-10.html (the sketch built here), Report-Time-Band-Bench-03.md (step 3), Review-Time-Band-Cold-01.md (the cold review)
updated: 2026-12-08
---

# Report: the time band bench, step 4 (8 Dec 2026)

![[Time-Band-Bench-04-Dec08/01-arrival-1024.jpg]]

*The arrival, 1,024 × 768: The Fossil Record, 720 Ma to now, Animals open as a bracket with Shells and Backbones inside, the handle on First trilobites, no left arrow.*

## The answer first

- **The sketch is on the bench.** The band is called *The Fossil Record*. Names sit to the left of their ribbons. A closed class is one striped bar. An open class has no row of its own: its name, its years and a grey bracket sit at the left, with a branch to each child. One tap on a row reads it and, for a class, opens it; a tap on a class's name folds it. *focus* and *pin* are words in the panel.
- **The triangle, the second tap, the sideways marking, thick ribbons, stuck headings, faint ribbons and *hard to date* are gone.**
- **The fourteen kinds have the database's dates**, by the rule in the prompt. Two classes moved to span their children: *Joints* now begins at 529.9 Ma and *Dinosaurs* at 244.23 Ma.
- **The database answered for all thirty-one other kinds.** Their table is below. Nothing on the page changed for them.
- **Real taps on the simulator worked.** This time the iPad's access was already granted. A tap on a bar opens and reads. The *focus* word focuses. A finger on the band rolls it when it can roll. When it can't, the finger scrolls the page. A sideways finger does nothing. A tap on a class's name folds it.
- **The simulator found one fault, now fixed.** *the opening view* and *close all* cleared the copper name but left its panel open. Step 3 had the same fault. They now close the panel too.
- **The composers work under the same gestures.** The age after a name stays (*Mozart 31*), with no thickening.
- **The lab's page and the shared scripts are unchanged.** `git diff` is empty for `experiments/time-lab.html` and `js/`.
- **Committed (`83d57654`) and pushed** on your word, 8 Dec.

## Against the reports

Step 3 was committed (`5639dfcd`) and pushed before I began. Nothing in the prompt disagrees with Report 03.

**One thing to know before committing.** The checkout still holds another session's uncommitted work:

- `cw-deploys/MANIFEST.md` has the 16 Oct clear-out hunk.
- `experiments/index.html` has the clear-out's edits.
- The deletions of the retired experiments and of two old time band prompts are not yet committed. Those prompts were moved to `CWVault/claude/Archive/`.

At the commit I will stage only this step's files and only this step's hunk of MANIFEST.md, as at step 3.

## What was built

### The data: `stories/band-life.json`

- **The header.** `name` is *The Fossil Record*. `root` is *All*. New: `oldest: 720`, the oldest year this band may show, with a note saying it is the chat's reading of your answer.
- **The tree is the sketch's TREE**, 45 kinds:
  - *Cells* and its three children are gone.
  - *Quilted* stands at the top level.
  - *Fungi* has a land ribbon only.
  - *Animals* has no faint stretch.
  - *Synapsids* is a class holding *Sail-backs*, *Dicynodonts*, *Gorgons* and *Mammals*.
- **`faint` and `faintBefore` are gone.** `_about` now says what a ribbon is: the oldest fossil found to the youngest, in that place.
- **The fourteen kinds are `checked: true`.** Each has a `source` and a `_dates` sentence that says which layer gave each end and what the sketch had before. The other thirty-one stay `checked: false`.
- **Event ties carried over from step 3.** I added the store's *the-asteroid* to *Plated*, *Allosaurs* and *Spinosaurs*, which now end there.

### The page: `experiments/time-band.html`

It follows the sketch's `layout`, `drawRow`, group drawing and click handling. The bench's own arrows, panels, small Earth and store events stay.

- **Names to the left.**
  - Every name is right-aligned 7 px before its ribbon's start.
  - A left margin holds the names of kinds that begin at or before the left edge: 124 px at 700 px wide or more, 88 px below. The line's left end moves in with it.
  - A ribbon that began before the years on view fades in over 46 px.
  - With no room to the left, a name goes inside its ribbon. The page logs where; see *Names inside a ribbon* below.
- **Classes and single kinds.**
  - A class's name is in small capitals.
  - A closed class is one bar: 5 px stripes with 1.5 px hairlines between.
  - A single kind has 6 px ribbons, 9 px apart.
  - Nothing thickens. The hairline at the handle's year stays.
- **The tree.**
  - An open class's row is gone.
  - Its name stands at the left with its years under it (*558 Ma to now*) and a plain grey bracket beside its children.
  - A thin grey branch runs from the bracket to each child's name and to each nested bracket. Brackets nest leftward.
  - Each class's name slides to stay within the part of its group on view as the band rolls. The stuck headings are gone.
  - A bracket never sits so far left that its own name leaves the page.
- **One tap.**
  - The whole row is the target, at full height and the band's full width.
  - A tap reads the row: bold copper, and its panel opens.
  - On a class, the same tap also opens it (or folds it, if it is open and not pinned or focused).
  - A tap on an open class's name reads it and folds it.
  - The words in the line above the band step out to that class.
- **The panel** has *Fossils in the ocean from … ; on land from … ; in the air from …*, *Still here.* where it goes on, and where the dates came from. Then *focus* (classes only, and not on the class already focused) and *pin*, in italic copper.
- **Focus.**
  - The band widens to the class and shows its children flat, with the whole margin for their names.
  - The line reads *All › Animals › Backbones › **Dinosaurs*** *pin*.
  - Beside the Earth: *Showing only Dinosaurs.*
  - Entering a focus, the band rolls 34 px down and back after 420 ms, only when there is more to roll to.
- ***back*** restores the span, the focus, the open classes, the scroll, the name being read (with its panel) and the handle's year with its event.
- **Pins.** A pinned kind outside the years on view takes no row.
- **Under a finger.**
  - When the band has nothing to roll, its canvas takes `touch-action: pan-y`, so a finger scrolls the page.
  - When it can roll, the canvas takes `touch-action: none` and an up or down drag rolls it.
  - A drag that is more sideways than up or down does nothing.
- **The 720 limit.** The span cannot widen past the band's `oldest`. At 720 the left arrow is absent; the right one stays. The composers keep both arrows.
- **The key** loses *hard to date*. Under it, in small grey type: *A ribbon runs from the oldest fossil found to the youngest. Older ones may yet turn up.*
- **How this works** uses the sketch's table, *The gestures*, without the triangle and second-tap rows, and with my arrows row.
- `CW_VERSION` is `2026-12-08 3942286 · time-band step 4`. `tools/check-deploys.sh` finds no errors. Its one warning is about other sessions' untracked files under `cw-deploys/`.

## The data

### The rule that turns a layer into one date

These are the prompt's words *(the chat's default)*:

- **A beginning is the middle of the oldest record's layer.**
- **An end is the middle of the youngest record's layer.**
- **Where the youngest layer reaches 66 Ma, the end is the store's asteroid, 66.04.**
- **Where it reaches the Great Dying, the end is the store's 251.9.**

I read "reaches 66 Ma" as *the layer's span includes 66 Ma*. Three layers only touch or straddle it:

- *Sickle*'s youngest runs from 72.2 to 61.66 Ma. It reaches 66.
- *Spinosaurs*' youngest runs from 83.6 to 66 Ma.
- **Ammonites' youngest layer is the Paleocene, 66 to 56 Ma.** It reaches 66 from the young side, so I ended them at the asteroid. Its middle would be 61 Ma. Some ammonites did outlive the asteroid briefly (Danian *Baculites*, among the youngest records), so 61 has a case. Your call.

The layers are the database's first and last appearances, fetched at step 3 (`Time-Band-Bench-03-Dec06/pbdb/`). Today I also fetched each group's oldest and youngest occurrences, to see which records stand behind them (`Time-Band-Bench-04-Dec08/pbdb/`, fetched 8 Dec 2026, 17:14 UTC).

### The fourteen kinds

| Kind | Database group | Oldest layer (Ma) | Begins | Youngest layer (Ma) | Ends | The sketch had |
|---|---|---|---|---|---|---|
| Long-necks | Sauropodomorpha | Anisian, 247–241.46 | 244.23 | Maastrichtian, 72.2–66 | 66.04 | 228–66.04 |
| Plated | Stegosauria | Toarcian, 184.2–174.7 | 179.45 | Maastrichtian, 72.2–66 | 66.04 | 169–113 |
| Armoured | Ankylosauria | Pliensbachian, 192.9–184.2 | 188.55 | Maastrichtian, 72.2–66 | 66.04 | 167–66.04 |
| Tyrants | Tyrannosauroidea | Aalenian–Bajocian, 174.7–168.2 | 171.45 | Maastrichtian, 72.2–66 | 66.04 | 167–66.04 |
| Allosaurs | Allosauroidea | Toarcian–Bajocian, 180.4–168.6 | 174.5 | Maastrichtian, 72.2–66 | 66.04 | 165–93 |
| Horned | Ceratopsia | Oxfordian, 161.5–154.8 | 158.15 | Maastrichtian, 72.2–66 | 66.04 | 161–66.04 |
| Sickle | Dromaeosauridae | Toarcian–Aalenian, 184.2–170.9 | 177.55 | Maastrichtian–Danian, 72.2–61.66 | 66.04 | 135–66.04 |
| Spinosaurs | Spinosauridae | Bathonian, 168.2–165.3 | 166.75 | Campanian–Maastrichtian, 83.6–66 | 66.04 | 130–94 |
| Duckbills | Hadrosauridae | Early Cretaceous, 143.1–100.5 (the doubtful record skipped) | 121.8 | Maastrichtian, 72.2–66 | 66.04 | 86–66.04 |
| Domeheads | Pachycephalosauria | Aptian–Albian, 119.57–100.5 | 110.03 | Maastrichtian, 72.2–66 | 66.04 | 85–66.04 |
| Trilobites | Trilobita | Fortunian, 538.8–521 | 529.9 | Changhsingian, 254.14–251.90 | 251.9 | 521–251.9 |
| Ammonites | Ammonoidea | Lochkovian, 419.62–410.62 | 415.12 | Paleocene, 66–56 | 66.04 | 409–66.04 |
| Sea scorpions | Eurypterida | Darriwilian, 469.4–458.2 | 463.8 | Changhsingian, 254.14–251.90 | 251.9 | 467–251.9 |
| Plate-skins | Placodermi | Telychian, 438.6–432.9 | 435.75 | (the Rhaetian record is an error, Report 03) | 359, kept | 439–359 |

**What I did with flagged records.**

- **Duckbills.** I skipped the doubtful *? Trachodontidae indet.* (occurrence 1108357, Ziliujing Formation, China, Aalenian to Bajocian). I used the next oldest, *Hadrosauridae indet.* (occurrence 487435, Baiying Bologai Formation, Mongolia, Early Cretaceous, 143.1 to 100.5 Ma). That layer is 43 million years wide, so its middle, 121.8, is loose.
- **Plate-skins.** The end stays at 359, as the prompt says.

**Records I did not skip, but you should know about.** The prompt said to skip only records I had flagged; these were not flagged at step 3.

- **Tyrants' beginning rests on *? Coeluridae indet.*** (Aalenian to Bajocian, China), marked doubtful by its own question mark. The next record is Bathonian, 168.2 to 165.3 Ma. Skipping it would move the beginning from 171.45 to 166.75.
- **Spinosaurs' beginning rests on *? Spinosauridae indet.*** (Bathonian, India). The next is Late Jurassic, Niger, 161.5 to 143.1 Ma.
- **Sea scorpions' end rests on *? Woodwardopterus freemanorum*** (Changhsingian, Australia). The next is *? Hastimima* (Artinskian to Kungurian). The first record without a question mark is *Hibbertopterus permianus*, Kungurian, 283.3 to 274.4 Ma. If the doubtful ones go, sea scorpions end about 279 Ma, not at the Great Dying.
- **Plated now reaches the asteroid** because of *Stegosauria indet.*, Late Cretaceous, Kazakhstan (100.5 to 66 Ma), and two Indian Maastrichtian finds, one with a question mark and one a *Deltapodus* footprint. The sketch had them ending at 113. The rule sends a layer 34 million years wide to 66.04.
- **Allosaurs** reach 66 Ma through *Carcharodontosauridae indet.*, Campanian to Maastrichtian (83.6 to 66 Ma). **Spinosaurs** reach it through an indeterminate spinosaurid from Peru with the same layer. Both layers end at 66, so the rule sends both ribbons to the asteroid. The sketch had 93 and 94.

The wide-layer cases above are what the rule does when a layer is wide and touches 66. You may prefer a rule that sends an end to the asteroid only when the layer is the Maastrichtian or narrower.

### Class dates changed by spanning their children

- **Joints, in the sea:** begins at 529.9 Ma, was 521 (because of *Trilobites*).
- **Dinosaurs, on land:** begins at 244.23 Ma, was 233 (because of *Long-necks*).

No other class date moved. *Shells* (540), *Animals* (558) and *Backbones* (520 in the sea, 365 on land) already spanned their children, and no class ended before its latest child.

### The other thirty-one kinds, against the database

I proposed a group for each, then fetched its first and last appearances on 8 Dec 2026. **Nothing on the page changed.** "Middle" is the middle of the layer, by the same rule. "Now" means the group is still living; its youngest records are Holocene.

| Kind | Proposed group | Oldest layer (Ma) | Middle | Youngest | The page has |
|---|---|---|---|---|---|
| Quilted | Rangeomorpha | 635–538.8 | 586.9 | 570–538.8 → 554.4 | sea 575–539 |
| Plants | Plantae | 2050–1800 | 1925 | now | sea 1000–now, land 470–now |
| Seaweeds | Rhodophyta (red algae) | 1200–1000 | 1100 | now | sea 1000–now |
| Mosses | Bryophyta | 443.1–419.62 | 431.36 | now | land 470–now |
| Ferns | Polypodiopsida | 410.62–387.95 | 399.28 | now | land 385–now |
| Conifers | Pinopsida | 382.31–358.86 | 370.59 | now | land 310–now |
| Flowers | Angiospermae | 358.86–346.7 | 352.78 | now | land 125–now |
| Fungi | Fungi | 1000–720 | 860 | now | land 410–now |
| Animals | Metazoa | 2050–1800 | 1925 | now | sea 558, land 428, air 325, to now |
| Shells | Protostomia | 635–538.8 | 586.9 | now | sea 540, land 428, air 325, to now |
| Clams and snails | Mollusca | 538.8–530.7 | 534.75 | now | sea 540, land 350, to now |
| Clams | Bivalvia | 538.8–521 | 529.9 | now | sea 510–now |
| Snails | Gastropoda | 525.5–516 | 520.75 | now | sea 500, land 350, to now |
| Joints | Arthropoda | 538.8–521 | 529.9 | now | sea 529.9, land 428, air 325, to now |
| Shrimps | Crustacea | 521–516 | 518.5 | now | sea 511–now |
| Millipedes | Diplopoda | 432.9–426.7 | 429.8 | now | land 428–now |
| Insects | Insecta | 471.3–469.1 | 470.2 | now | land 400, air 325, to now |
| Spiders | Araneae | 318.7–316.9 | 317.8 | now | land 390–now |
| Backbones | Vertebrata | 525.5–516 | 520.75 | now | sea 520, land 365, air 228, to now |
| Jawless | Agnatha | 477.1–473.8 | 475.45 | 410.62–393.47 → 402.05 | sea 520–now |
| Bony fish | Osteichthyes | 443.1–438.6 | 440.85 | now | sea 425–now |
| Sharks | Chondrichthyes | 469.4–458.2 | 463.8 | now | sea 420–now |
| Amphibians | Amphibia | 346.7–330.3 | 338.5 | now | land 365–now |
| Synapsids | Synapsida | 318.7–316.9 | 317.8 | now | land 312, air 52, sea 49, to now |
| Sail-backs | Sphenacodontidae | 307–303.7 | 305.35 | 283.3–266.9 → 275.1 | land 300–272 |
| Dicynodonts | Dicynodontia | 274.4–264.28 | 269.34 | 121.4–100.5 → 110.95 | land 270–201 |
| Gorgons | Gorgonopsia | 283.3–266.9 | 275.1 | 254.14–251.90 → 251.9 by the rule | land 265–251.9 |
| Mammals | Mammalia | 239.48–237 | 238.24 | now | land 205, air 52, sea 49, to now |
| Reptiles | Reptilia | 382.31–379 | 380.65 | now | land 312, sea 250–66.04, air 228–66.04 |
| Dinosaurs | Dinosauria | 247–241.46 | 244.23 | now (birds) | land 244.23–66.04, air 150–now |
| Birds | Aves | 161.5–154.8 | 158.15 | now | air 150–now |

**Answers that look suspect.** Before any of these replace a date, the records behind them need opening, as I did for the fourteen.

- **Plantae and Metazoa at 2,050 to 1,800 Ma** are far older than anyone dates plants or animals. They are probably microfossils or problematica filed under the kingdom. *Fungi* at 1,000 to 720 Ma is similar.
- **Angiospermae in the Tournaisian (about 353 Ma)** is far older than the accepted first flowers, about 130 Ma. It is almost certainly a misidentified or misfiled record.
- **Reptilia in the Frasnian (about 381 Ma)** is older than any accepted reptile, about 312 Ma. **Insecta in the Dapingian (about 470 Ma)** is older than the accepted first insects, about 400 Ma. Both are probably misfiled or trace records. **Mammalia at about 238 Ma** depends on where the database draws *Mammalia*: it likely includes early mammaliaforms.
- **Agnatha** has only 8 occurrences and a last appearance in the Devonian. The database barely uses the name. For *Jawless*, which goes on to now (lampreys and hagfish), I would look up Cyclostomata plus the extinct jawless groups instead.
- **Dicynodonts' last appearance at 121 to 100 Ma** is the disputed Australian Cretaceous find. The usual end is the end of the Triassic, about 201 Ma, which the page has.
- **Shells as Protostomia** reaches back to Ediacaran traces. A *Shells* class holding molluscs and arthropods has no single group short of Protostomia. You may want the class's dates to stay as its children's span, which section 2's rule already gives.
- **Seaweeds** are not one group. Red algae (Rhodophyta) are the oldest seaweeds on record; green and brown seaweeds are other groups.

## The checks

Every check below was run in the pane at 1,024 × 768 with a mouse, unless the size says otherwise, and on the iPad Air simulator (iOS 18.2) with real taps where it says *simulator*. The pictures are in `Time-Band-Bench-04-Dec08/`.

| What the prompt asked to see | Picture | Found |
|---|---|---|
| The arrival | `01-arrival-1024`, `18-arrival-768x1024`, `22-sim-arrival-ipad-air` | As asked. No left arrow; `GL` 124; no console errors. |
| *Backbones* opened by a tap on its bar | `02-…`, `23-sim-backbones-tapped-open-and-read`, `26-sim-backbones-bar-tapped-rolled-into-view` | The tree three deep, years under each class's name, a branch to each child. On the simulator, the tap also read it and the band rolled it into view. |
| *Shells* opened as well | `03-shells-opened-as-well-1024`, `20-backbones-shells-open-1180x820` | Both groups clean; no name inside a ribbon. |
| A tap on *Backbones*' name folding it | `04-backbones-folded-by-its-name-1024`, `29-sim-backbones-name-tapped-folded` | Folds; *Backbones* stays read, in copper, with its panel. |
| The band rolled, names staying in view | `05-rolled-by-a-drag-names-in-view-1024`, `27-sim-finger-rolled-the-band-page-still` | The class names slide within their groups. On the simulator, a finger rolled the band and the page stayed put. |
| *Dinosaurs* read, then *focus*: the small roll, the line of words, green ending at the asteroid, ochre going on | `06-dinosaurs-read-1024`, `07-dinosaurs-focused-1024` | As asked, except the small roll: at 1,024 × 768 the focused Dinosaurs fit, so there is nothing to roll and no roll. It is shown on an Animals focus (`08`), which has room. |
| A word in the line tapped; *back* twice | `08-animals-tapped-in-the-line-small-roll-1024`, `09-back-once-1024`, `10-back-twice-1024` | *Animals* in the line steps out to Animals, with the small roll (34 → 0 px, checked frame by frame). *back* twice restores the span, the open classes, the name being read and the year (521 Ma, First trilobites). |
| *Sharks* pinned, then *Dinosaurs* focused | `11-sharks-pinned-dinosaurs-focused-1024` | Sharks stays above the focused band. |
| A sideways drag doing nothing; an up or down drag rolling; a finger scrolling the page | `12-sideways-drag-does-nothing-1024`, `28-sim-sideways-finger-did-nothing`, `27-…`, `24-sim-page-at-top-nothing-to-roll`, `25-sim-finger-on-band-scrolled-the-page` | All three, with a mouse and with a finger. On the iPad the page fits the screen, so for the page-scroll check I enlarged Safari's text to 125% (its own *A* button) until the page was taller than the screen. A finger on the band then scrolled the page both ways. |
| A place in the key tapped | `13-key-on-land-1024` | *on land* picks out the green; the others dim. |
| The composers at 1787: names at the left, a life read, focused and pinned | `14-composers-1787-1024`, `15-composers-mozart-read-1024`, `16-composers-mozart-focused-pinned-1024` | Both arrows. Ages after names (*Haydn 55*, *Mozart 31*, *Beethoven 17*), no thickening. Mozart read, focused (1756 to 1791) and pinned from the line. |
| The lab's own page, unchanged | `21-time-lab-unchanged-1024` | No console errors; `git diff` empty for `time-lab.html` and `js/`. |

Also checked:

- *How this works* with the new table (`17-how-this-works-1024`).
- Seven classes open at 768 × 1,024 (`19-seven-classes-open-768x1024`).
- The margin at 600 wide is 88 px.

**The fault the simulator found, and its fix.**

- **The fault.** After a read, *the opening view* cleared the copper name but left its panel open, so the panel stood for a row that was no longer read. *close all* and *All* in the line did the same. Step 3's code does it too; it shows more now because every read opens a panel.
- **The fix.** One small function, `dropRead`, clears the read name and closes its panel. All three now use it.
- **Checked** on the simulator (`23c-sim-opening-view-closes-the-panel-after-fix`) and with mouse clicks in the pane (*close all*). A first scripted check in the pane seemed to fail. That was the pane: under a script it runs no animation frames, and the shared panel fades in on the next frame. With real clicks, the panel closes.
- **Pictures 01 to 21 predate the fix.** None of them shows the three words it changed.

**Seen, and not changed in this step:**

- **After the iPad turned upright, the panel was left half off the right edge** (`30-sim-panel-left-off-edge-after-turning-upright`). The page re-places the panel on a resize, and step 3's code is the same, so this was there before. It had not come right two seconds later. It is still draggable and closeable. A fix belongs to a step that may touch the panel's placing.
- ***now*** at the right of the band sits at the band's middle, as at step 3. With Backbones open it falls beside the end of a ribbon (`23-sim-…`), and *more above* can touch a ribbon's end. Both are small, and both are in the right gutter.
- On the simulator, Safari offered to turn on *Highlights* when I opened its page menu. I tapped *Not Now*.

## Row heights under a finger

Measured from the page's own rows (`cwBand.rowHeights()`), the same at every width:

| Row | Height |
|---|---|
| A single kind with one ribbon (*Quilted*, *Sharks*) | 15 px |
| A single kind with two ribbons, or a closed class with two stripes | 20 px |
| A closed class with three stripes (*Shells*, *Backbones*) | 26.5 px |
| A single kind with three ribbons (*Mammals*) | 33 px |

So rows run from 15 to 33 px, as at step 3; the prompt said not to change them. Apple's guide for a finger is 44 points. On the simulator every tap I aimed landed on the row I meant, including the 15 px rows. But a simulator tap is exact, and a finger is not. Two things soften it:

- The whole row is the target, at the band's full width.
- A tap on the wrong row costs nothing worse than a different panel.

## Names inside a ribbon

Only one name falls inside its ribbon at any size I tried: **Seaweeds**, when *Plants* is open. Seaweeds begins at 1,000 Ma, before the left edge, so its name belongs in the margin. But the open *Plants* group's bracket and name already fill the margin there. It happens at 1,024, 768 and 600 wide. *Plants* is closed on arrival, so it shows only when she opens it.

## Every place I chose

- **The arrows sit level with the line**, at its two ends. They were at the band's middle. The left one is absent at 720, so the right one alone at the band's middle looked like it belonged to the band.
- ***focus* on the composers** shows for every life, since the prompt's section 9 gives them *focus* and *pin* and nothing there is a class. Focusing a life widens the band to that life, as step 3's second tap did.
- ***focus* is hidden for the class already focused**, so the panel never offers what is already done.
- **The panel's words:**
  - *Fossils in the ocean from 520 Ma; on land from 365 Ma; in the air from 228 Ma.* (step 3 had *In the ocean from 520 Ma; …*)
  - *Dates: the Paleobiology Database.* for a checked kind.
  - *From memory, not yet checked.* as before for the rest.
- **The gestures table's first row:** *Tap a row. Reads it: its panel opens, with* focus *and* pin*. A class, its name in small capitals, also opens: its bar gives way to the kinds inside it, with its name beside them. Tap the name to fold it.* The rest is the sketch's, plus my *Drag an arrow. Shows more years or fewer.*
- ***How this works*, first paragraph**, rewritten for the new band: *…A ribbon runs from the oldest fossil found to the youngest. A name in small capitals is a class: tap it and it opens into the kinds inside it…* After the table: *close all folds every class and lets a focus go.*
- **The key's line** is the prompt's words, in the key's small grey type.
- ***back*** closes the panel when nothing was being read at the step it returns to.
- **The small roll** is 34 px down, then back after 420 ms. It happens only when more than 8 px are left to roll, and the roll back waits if a finger is on the band.
- **Plants' years read *1 Ga to now*** under its name when open. That is the page's way of writing years over a billion (step 3).
- ***now*** stays at the band's middle, on the right.
- **Event ties:** *the-asteroid* added to the three kinds whose ends moved to 66.04.
- **"Reaches 66 Ma"** means the youngest layer's span includes 66 Ma (see the Ammonites note).

## Needs Michael's eye

1. **The limit at 720 Ma.** The Fossil Record cannot widen past 720 Ma, and its left arrow is absent there. This is the chat's reading of your answer. It gives one band a limit of its own, which step 2 ruled out in general.
2. **The rule that turns a layer into one date.** The middle of the layer, and the asteroid or the Great Dying where the youngest layer reaches them.
   - Wide layers that merely touch 66 Ma send *Plated*, *Allosaurs* and *Spinosaurs* to the asteroid; the sketch ended them at 113, 93 and 94.
   - *Ammonites* end at 66.04, or 61 if a Paleocene layer should give its middle.
   - Three beginnings and one end rest on question-marked records I was not told to skip: *Tyrants*, *Spinosaurs*, *Sea scorpions*' end, and *Duckbills*' loose 121.8.
3. **The class dates changed by spanning their children:** Joints in the sea, 521 → 529.9. Dinosaurs on land, 233 → 244.23.
4. **The table for the thirty-one kinds not yet checked**, and its suspect answers (Plantae, Metazoa, Angiospermae, Reptilia, Insecta, Agnatha, Dicynodontia). Nothing changed on the page.
5. **The composers' ages without thickening.** *Mozart 31* stays after the name while the handle's year falls in his life. The ribbon no longer thickens.
6. **Where *focus* and *pin* sit:** in the panel, after the dates, in italic copper. *pin* also follows the focused class in the line of words. On the composers, *focus* shows for every life.
7. **The name inside a ribbon:** Seaweeds, when Plants is open.
8. **Row heights under a finger:** 15 to 33 px. Every aimed simulator tap landed. Below the 44 points Apple suggests.
9. **The words I drafted:** the panel's *Fossils in …* lines and *Dates: the Paleobiology Database.*; the gestures table's first row and *Drag an arrow*; *How this works*' first paragraph; and *close all folds every class*.
10. **Every place I chose**, listed above. The arrows moving to the line's level is the one you will see first.
11. **The fix outside the prompt:** *the opening view*, *close all* and *All* now close the panel of the name they stop reading.

## The files

- `cw-deploys/experiments/time-band.html`: the page.
- `cw-deploys/stories/band-life.json`: The Fossil Record's data.
- `cw-deploys/MANIFEST.md`: this step's entry only.
- `CWVault/00-BOARD.md`: the 8 Dec entry.
- `CWVault/Archive/Reports/Report-Time-Band-Bench-04.md`: this report.
- `CWVault/claude/Archive/Prompt-Build-Time-Band-Bench-04.md`: the prompt, as it arrived.
- `CWVault/claude/Archive/Prompt-Revise-Time-Band-Bench-04-01.md`: the chat's copy, already on disk.
- `CWVault/Archive/Reports/Time-Band-Bench-04-Dec08/`: 32 pictures and the database's answers (`pbdb/`, 31 groups and 28 occurrence lists).

Not touched: `experiments/time-lab.html`, every script in `js/`, `stories/band-composers.json`.
