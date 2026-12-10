---
status: Report, 2 Dec 2026. Step 2 of the time band bench, built on `a89d2705` (step 1 committed as `58e83720` and pushed). Checked in the pane at 1,024 × 768 and 768 × 1,024 with a mouse, and on the iPad Air simulator (iOS 18.2, Safari, real taps and held arrows) upright and on its side. Reported first, as the prompt asks; COMMITTED on Michael's word, "Yes, commit", 3 Dec (`03f747ed`); PUSHED on his word, "Push it", 3 Dec.
role: What step 2 changed (`experiments/time-band.html`, the new `stories/band-life.json`, a `belongsTo` on the composers' music events), every place I chose where the prompt left a choice, and what the checks found.
related: Prompt-Revise-Time-Band-Bench-02-01.md (Michael's prompt, as it arrived), Worknote-Time-Band-02.md (what Michael ruled and why), Report-Time-Band-Bench-01.md (step 1)
updated: 2026-12-02
---

# Report: the time band bench, step 2 (2 Dec 2026)

![[Time-Band-Bench-02-Dec02/01-arrival-life-staircase-first-trilobites.jpg]]

*The arrival on Life, 1,024 × 768: 22 ribbons in 18 lanes, as a staircase, the handle on First trilobites. It is 521 Ma, and the eight ribbons alive then are drawn thick. There is an arrow on the left and none on the right.*

## The answer first

The page now uses the whole width. The band is a set of thin ribbons with their names in gaps. Life shows things, not periods. On the arrival picture, the whole of Life fits above the fold at 1,024 × 768, and the page ends at 660 px.

Three things want your eye first. All of them are under *Needs Michael's eye*.

1. **Whether 22 ribbons read on an iPad on its side.** They fit, down to the credit at about 774 of 820 points (picture 37). The lanes are 15 px apart. Some names are left off: one on Life at 1,024 wide, and two at 768.
2. **Big sea reptiles sits in the top lane.** Ended things may share a lane, and the reptiles share lane 0 with Fronds and Trilobites, which ended before 250 Ma. This breaks the staircase in one place. Sea scorpions share a lane with Dinosaurs, and Coal forests with Flying reptiles, but those two pairs stay low enough to keep the stair's shape.
3. **At 252 and 66 Ma, several ribbons end together, as you wanted to see.** Trilobites and Sea scorpions end at the Great Dying (picture 03). Ammonites, Big sea reptiles, Dinosaurs and Flying reptiles end at the asteroid's hairline (picture 05).

## Against the reports

Step 1 was committed (`58e83720`) and pushed before I started. Nothing in the prompt disagrees with what Report 01 says was built.

`experiments/time-lab.html` and every file under `js/` are unchanged (`git diff` is empty). The lab opens in the pane with no console errors.

## What was built

- **`cw-deploys/experiments/time-band.html`**, rewritten from step 1.
  - The small Earth's module script is unchanged.
  - Everything else is new or cut: the layout, the band's drawing, the arrows, *Show*, the panels and the Life band.
  - `CW_VERSION = '2026-12-02 a89d270 · time-band step 2'`.
  - `tools/check-deploys.sh` reports nothing against the page. It shows two errors, both on another session's dragon benches. It also warns that `band-life.json` is untracked, which is true until the commit.
- **`cw-deploys/stories/band-life.json`** is new. It follows the form of `band-composers.json`.
  - A header: `id: life`, `from: 720`, `to: 0`, `unit: Ma`, `colourBy: home`.
  - Three colours with a note on where each comes from.
  - The prompt's 22 `things`, each with `id`, `label`, `fromMa`, `toMa` (or `goesOn: true`), `home`, `fromEvent` / `toEvent` where the table names one, and `checked: false`.
  - Where an event is named, the year is the store's. That moves the Trilobites' and Sea scorpions' end to 251.9 Ma and the four asteroid endings to 66.04 Ma. The page also reads the year from the store at load, so if the store's date changes, the ribbon follows.
- **`cw-deploys/stories/band-composers.json`**: every event of the music strand gains `belongsTo`, the id of its life. That is 22 events in all, for example Orfeo and the Vespers to Monteverdi, and Mozart's four to Mozart.
  - `_about` gains one sentence saying so, and `version` becomes `2026-12-02`.
  - Nothing else in the file changed (+24/−2).
- **Taken out:** the Complex life band, the lab's fifteen periods, their glass, their panels and Mores, and the page's loads of `deep-time-periods.json` and `deep-time.json`. The line still reads `deep-time-events.json`, and the small Earth still reads what it read before.

## The page, section by section

### 1. The width

- There is no left column at any width. *Time Band*, *How this works* and *Show* sit in one row at the top.
- The band and the line run the window's full width, less a 50 px gutter each side for the arrows.
- The band starts right under the Earth's row. No room is held for a panel. A panel may lie over the text beside the Earth, and down as far as the band's first lane.
- The page's padding is 10 px at the top, 12 px at the sides and 24 px at the foot.
- The credit line moved to the page's foot, so it no longer takes a row above the band.
- Upright (768 × 1,024), the page ends about 654 px down, which leaves the lower third empty (picture 20). Nothing in this step fills it; dragging the band taller is the worknote's.

### 2. Arrows

- An arrow shows whenever the span stops short of now (right) or of 4.6 Ga (left), and nowhere else. On Life's arrival that means an arrow on the left and none on the right (picture 01). On the composers' arrival (1500 to 1937) both arrows show (picture 12).
- The arrows sit at the band's vertical middle. When the right end is now, the word *now* stands where the arrow was.
- Holding or dragging an arrow is clamped to 0 and 4,600 Ma, and to whole calendar years where a pixel is a year or less.
  - A real drag took Life out to 751 Ma (picture 06).
  - By script I went on to 1,518.5 Ma, which the lab writes *1.519 Ga* (picture 07).
  - Then to 4.6 Ga, where both arrows are gone (picture 08).
- On the simulator, holding the left arrow at its edge ran out to 4.6 Ga and the arrow went (picture 34). Holding the right arrow on the composers ran out to now and the arrow became *now* (picture 36).
- **Show and span are separate.** *Show* sets the band and its opening span. The arrows, a marked stretch, a second tap and *back* change only the span.
- **Years are written by the lab's `agoWord` rules:** Ga, Ma, ka, and calendar years inside 12,000 years.
- A ribbon with less than one pixel in view is not drawn.
- **The composers past their events** (picture 16, out to now):
  - The band and the line go blank after 1937, since Boléro is the last event.
  - The ribbons stop where the lives stopped. The right half of the band is empty paper, and so is the line under it.
  - It reads as *nothing here yet*, not as broken. The year axis goes on being labelled across the empty part, which helps.
  - Going back before 1500 looks the same on the left.

### 3. Ribbons

- **No tiles, no lead, no glass and no frame.** A ribbon is a 4 px line of its colour, from start to end.
- **The name sits in a gap in the ribbon,** centred on the part in view. It is in the page's ink (`--cw-ink`) at 12 px. It is never italic and never dimmed.
- **In progress at the handle's year:**
  - The ribbon is 8 px thick.
  - A life's age follows its name, for example *Mozart 31*.
  - Nothing else changes.
  - For a thing on Life, "in progress" means the handle's year lies within its span, ends included.
- **Tapped:** the name is in bold copper.
- **A short ribbon:**
  - If the name would leave less than 3 px of ribbon on each side of its gap, it goes 3 px after the ribbon's end. At the right edge it goes before the ribbon's start.
  - If a neighbour in the lane is in the way, the name is left off.
- **A lane is 15 px,** a 12 px line of type with a little air.
- The wars are ribbons in their neutral colour. They move into the band by step 1's rule when the span is narrow enough; at 1,024 wide and 1750 to 1830, the Napoleonic wars and the French Revolution do (picture 17).
- The parent strip shows the same ribbons, 1 px thick and unnamed.

**Names left off at each band's opening span** (handle at the opening event, nothing tapped):

| Width | Life (720 Ma to now) | Composers (1500 to 1937) |
|---|---|---|
| 1,024 | 1: *Fronds on the sea floor* | none |
| 768 | 2: *Fronds on the sea floor*, *Coal forests* | 1: *Schubert* |

- At first I used a 4 px gap pad and 5 px stubs. At 768 those left off Mozart, Schubert and Tchaikovsky, so I tried 3/4, 3/3 and 3/2, and settled on 3 and 3.
- At 3 px stubs a short ribbon such as Coal forests can shrink to a dot either side of its name when the name just fits.
- On the simulator, upright at 1500 to now, Mozart's name was off.
- When the handle's year lengthens a name (*Mozart 31*), it can stop fitting. At 768 Mozart's age drops at 1787. At 1828 Schubert is named without his age, because *Schubert 31* does not fit.

### 4. When a panel closes

- **Show** is a list to choose from:
  - It opens under its word.
  - It closes when she picks a band, on her next tap anywhere else, or on Escape.
  - It has no *close* word and cannot be dragged.
  - The tap that closes it does nothing else (pictures 33 and 13): a tap on the line while *Show* was open only closed the list, the year stayed 1787, and the next tap moved the handle. On the simulator a second tap on Dinosaurs while *Show* was open closed the list and did not expand.
- **How this works**, an event's panel and a ribbon's panel are read. They stay, carry *close*, and move, as before (they are `cw-panel`'s). *How this works* stayed open after a tap elsewhere (picture 13).
- **How the two look different:**
  - The list has square corners.
  - It sits on the page's deeper parchment (`--cw-parchment-deep`).
  - It has a hairline border on three sides and none on top, so it reads as hanging from the word *Show*.
  - It has no shadow and no title.
  - The read panels keep `cw-panel`'s rounded corners, light parchment, full border, soft shadow and *close* at top right.
  - Side by side (picture 11), the list looks like part of the page and the panel looks like a card on top of it.

### 5. Life: things, not periods

- **Show** now offers *Life* and *Composers*. Life opens on 720 Ma to now with the handle on First trilobites.
- **The lanes:**
  - Ribbons are placed in order of beginning, earliest at the top.
  - An ended thing shares the first lane whose last occupant ended before it began.
  - A thing that goes on always takes a new lane and runs to now.
  - That gives 18 lanes for 22 ribbons.
- **Shared lanes:** Fronds, then Trilobites, then Big sea reptiles; Sea scorpions, then Dinosaurs; Coal forests, then Flying reptiles. Big sea reptiles in the top lane is the one place the staircase breaks.
- **Colour is where it lived,** with a key under the line: *lived in the sea* `#1a4a9a` (the lab's Oceans blue), *on land* `#1a6a2a` (Giants' green), *in the air* `#c8780a` (Oxygen's ochre).
- **The text beside the Earth** reads, for example, *300 Ma: 13 of them are here.* The composers keep *1787: 3 of them are alive.*
- **A ribbon tap** lights the ribbon (bold copper name) and opens its panel. Its own events show in copper on the line.
  - Trilobites (picture 09): First trilobites and the Great Dying are copper. The panel reads *521 to 252 Ma / **Trilobites** / It lasted 269 million years. / From memory, not yet checked.*
  - A thing that goes on reads *Still here.* in place of *It lasted…*.
- **A second tap** widens to the ribbon's own span (picture 10). For Trilobites that is 521 to 251.9 Ma: 15 events on the line, both arrows, the parent strip above, and *back* (which returned to the opening span).

**Thick ribbons at the four years asked for:**

| Handle | Thick | Which | Picture |
|---|---|---|---|
| 300 Ma | 13 | Animals with shells, Trilobites, Plants on land, Sea scorpions, Fish with jaws, Animals on land, Sharks, Ammonites, Forests, Four-legged animals, Coal forests, Flying insects, Eggs laid on land | 02 |
| 252 Ma | 12 | the same, less Coal forests. Trilobites and Sea scorpions are still thick, on their last year | 03 |
| 100 Ma | 16 | everything begun by then that has not ended, with Dinosaurs, Big sea reptiles, Flying reptiles and Ammonites still going | 04 |
| 66 Ma | 16 | the same: Ammonites, Big sea reptiles, Dinosaurs and Flying reptiles end exactly at the hairline | 05 |

### Events and what they belong to

- Each music event in the composers' file names its life (`belongsTo`). Each thing in the Life file names its events (`fromEvent`, `toEvent`).
- When a ribbon is tapped, its own events are added to the line right after the selected event, ahead of the rest by weight, so they are among the fifteen whatever their weight.
- They show in copper text with copper stems, not bold; bold copper stays for the one selected event.
- Mozart tapped (picture 15): Mozart aged six, Figaro, Don Giovanni and the Magic Flute in copper.

## The checks

Every item in the prompt's list, with where to look. P = the pane at 1,024 × 768; U = the pane at 768 × 1,024; S = the simulator, real taps.

| Check | Result | Pictures |
|---|---|---|
| Arrival on Life: staircase, handle on First trilobites, arrow on the left only | as asked | 01 P, 20 U, 30 S upright, 37 S on its side |
| Handle at 300, 252, 100, 66 Ma | thick ribbons as in the table above | 02–05 P |
| Left arrow out past 720 Ma; years there | a real drag to 751 Ma; *1.519 Ga* by script; Bangiomorpha and Rodinia appear on the line | 06, 07 P |
| Out to 4.6 Ga, arrow gone | both arrows gone; names stand before their ribbons' starts at the right | 08 P, 34 S |
| A ribbon tapped, its events copper; tapped again; *back* | Trilobites as above; Dinosaurs by finger | 09, 10 P, 31 S |
| *Show* and a choice: closed | yes | 12 P, 35 S |
| *Show* and a tap elsewhere: closed, nothing else | yes | 33 S |
| *How this works*: stays | yes, with *Show*'s list over it | 13 P |
| Composers at 1787 and 1828 | 1787: Haydn 55, Mozart 31, Beethoven 17 thick; 1828: 7 alive | 12, 14 P, 21 U |
| A short life's name beside its ribbon | on the composers at 1,024 every name fits in its gap at 1787, 1828 and 1750 to 1830; the rule shows on Life, where *Grasslands* stands before its ribbon's start at the right edge; upright, *Schubert* is left off for a neighbour | 01 P, 21 U |
| A life tapped | Mozart, his four events copper | 15 P |
| Right arrow out past 1937 to now | real drag to 1964, then out to now; empty after 1937 | 16 P, 36 S |
| Composers at 1750 to 1830 | two wars move into the band at 1,024; upright the Napoleonic wars stay on the line | 17 P, 22 U |
| Names left off | the table in section 3 | — |
| The lab's own page | unchanged, no errors | — |

`renderAll` takes about 1.1 ms on Life and 0.6 ms on the composers in the pane.

## Every place I chose

| Choice | What I picked |
|---|---|
| Ribbon thickness | 4 px, thick 8 |
| Lane height | 15 px; names 12 px |
| Name gap and stubs | 3 px each side; minimum stub 3 px (from 4 and 5, so Mozart's and Tchaikovsky's names show upright) |
| A tapped ribbon's name | always shown: the lane's names are placed with it first, and if it has no room it is centred on the ribbon and its neighbours give way |
| The parent strip | shown only when the span on show leaves part of the opening span out; at first it showed when widened past the opening, saying nothing there |
| The tap that closes *Show* | does nothing else; Escape and a resize close it too |
| *Show*'s look | square, deeper parchment, no top border, no shadow, under its word |
| The credit | moved to the page's foot |
| A panel's room | reaches down to the band's first lane, so it may lie over the label and parent rows |
| Life's narrowest span | 10 Ma, the floor from step 1 |
| Thickness at the ends | inclusive: a ribbon is thick on its first and last year |
| Years from the store | where the table names an event, at load as well as in the file |
| Colours | sea `#1a4a9a`, land `#1a6a2a`, air `#c8780a` |
| The key's words | *lived in the sea*, *on land*, *in the air*, beside an 18 × 4 px line of the colour |
| The text beside the Earth | *300 Ma: 13 of them are here.* |
| A ribbon's panel | *521 to 252 Ma* / bold name / *It lasted 269 million years.* or *Still here.* / *From memory, not yet checked.* |
| Own events on the line | copper text and stem, not bold |
| The arrows | at the band's vertical middle |
| A ribbon's hit | within 3 px of its visible line, or on its name where the name stands outside it |

## Not tried

- A physical iPad. The simulator's taps are real touches, but not a finger on glass.
- The pane at 1,024 × 768 by touch, other than through the simulator on its side.

## Needs Michael's eye

1. **Do the ribbons read as easily as your drawing?** Compare pictures 12 and 21 with it. The thin names are dark and upright, as asked.
   - The composers' pastel colours (from step 1's country key) are faint as 4 px lines. The French and Italian ribbons are the faintest.
   - If the ribbons should carry as much weight as the names, the colours want darkening. That is your call; I left them.
2. **Are 22 ribbons too many for an iPad on its side?** They fit (picture 37), but the lanes are tight, and the names in the top lanes crowd the year labels at the left. Two names are left off at 768 wide.
3. **Where the store and the table differ:**
   - **Pakicetus:** the store's `ma` is 49, but its summary says *About 50 million years ago*. The ribbon takes 49.
   - **`animals-kept`** is *Animals, fossils*: the line geologists drew in a Newfoundland cliff for the start of the Cambrian. The store does not say that shells began there. Both Fronds' end and Animals with shells' start hang on it.
   - **First trilobites** is `checked: false` in the store itself.
   - **Animals ashore**, 428 Ma: the store says *the date is argued*.
   - Every other named event agrees with the table to the million years. The store gives 251.9 and 66.04 where the table rounds.
4. **Big sea reptiles in the top lane** breaks the staircase. Two ways to keep it:
   - (a) let only things that end in the same mass dying share a lane;
   - (b) give every ribbon its own lane, which makes 22 lanes and 60 px more height.
5. **The empty right half when the composers run to now** (picture 16). Should the band say something there, or stay blank?
6. **Upright, the lower third of the page is empty** (picture 20).
7. **Line labels still overlap** in places: step 1's estimate of 5.6 px per character for a label's width runs short on capitals.
8. **Every choice in the table above.** The thickness, the stubs, *of them are here*, the colours and the key's words are the ones most likely to want your word.

## The files in `Time-Band-Bench-02-Dec02/`

- **Pane, 1,024 × 768:**
  - 01 arrival on Life
  - 02 300 Ma
  - 03 252 Ma
  - 04 100 Ma
  - 05 66 Ma
  - 06 left arrow dragged to 751 Ma
  - 07 out to 1.519 Ga
  - 08 out to 4.6 Ga, no arrows
  - 09 Trilobites tapped
  - 10 tapped again, expanded
  - 11 *Show* beside a panel
  - 12 composers at 1787
  - 13 *How this works* staying under *Show*
  - 14 composers at 1828
  - 15 Mozart tapped
  - 16 composers out to now
  - 17 composers at 1750 to 1830
- **Pane, 768 × 1,024:**
  - 20 arrival on Life
  - 21 composers at 1787
  - 22 composers at 1750 to 1830
- **Simulator, iPad Air, real taps:**
  - 30 arrival, upright
  - 31 Dinosaurs tapped
  - 32 *Show* open
  - 33 a tap elsewhere closes it and does nothing else
  - 34 left arrow held to 4.6 Ga
  - 35 composers chosen
  - 36 right arrow held to now
  - 37 on its side
- **Taken before the stubs went from 4/5 to 3/3:** 02 to 11, 13, 15 and 16. Their names may sit 1 or 2 px differently from the page as it now stands; nothing else differs.
- **Pane artifacts in two pictures:**
  - After *Show* → *Composers*, an old panel sometimes reappears. This is `cw-panel`'s fade-in frame arriving after its hide, in the pane only. I hid it by script for picture 12. Not seen on the simulator.
  - *back* is sometimes half-faded: a CSS fade with no frames to run in.
