---
status: Michael's prompt for step 2 of the time band bench, 2 Dec 2026, from the "Time view" chat. On his word of 2 Dec ("write the revision"), after he had used step 1 on the site and on his iPad. Needs step 1 committed (`58e83720`). Written with sight of Report-Time-Band-Bench-01.md, Michael's screenshot of the page and his drawing of a ribbon. Points marked *(the chat's default)* are not yet Michael's word.
role: The band after its first real use: the page uses its full width; arrows wherever there is time to grow into; a life is a thin ribbon with its name in a gap, and the tiles go; a chooser closes once she has chosen; and the Complex life band shows things with a start and an end, in place of the lab's periods.
related: Worknote-Time-Band-02.md (what Michael ruled and why), Worknote-Time-Band-01.md, Report-Time-Band-Bench-01.md (the page as it stands), stories/band-composers.json
updated: 2026-12-02
---

# The time band bench, step 2

`cw-deploys/experiments/time-band.html`. Read `CWVault/00-BOARD.md`, `CWVault/Archive/Reports/Report-Time-Band-Bench-01.md` and `CWVault/Archive/Reports/Worknote-Time-Band-02.md` first. Step 1 must be committed before you start; if it is not, stop and say so. If anything below disagrees with what Report 01 says was built, stop and say so before changing anything.

Do not change `experiments/time-lab.html`. Touch no shared script.

## Why

Michael has used step 1. It works: the band and the line read as one thing. Using it showed five things to change. Each section below is one of them. The first four are about the page. The fifth changes what a band of deep time shows, and is the important one.

## 1. Use the width

- **The left column goes, at every width.** *Time Band*, *How this works* and *Show* sit in a row at the top, as they already do under 900 px.
- **The band and the line run the full width of the window,** less the gutters the arrows need.
- **Close up the empty space.** Michael: too much room goes on boxes, text and spacing. The band starts directly under the Earth's row. Do not hold room for a panel; a panel may lie over whatever is beside the Earth. *(the chat's default)*
- The small Earth stays as it is, with the band's name, span and year beside it.

## 2. Arrows

**An arrow shows whenever there is time to grow into** (Michael). It is missing in only two cases:

- at the right end, when the right end is now;
- at the left end, when the left end is the earliest time the app holds: 4.6 billion years ago.

So the bands no longer have limits of their own. Step 1's limits were the chat's mistake. The composers can be widened before 1500 and after 1937, as far as now and as far back as she likes. Where a band has nothing to show, it is empty.

- **What is on the band and what span it shows are separate.** *Show* changes what is on the band and sets that band's opening span. The arrows, a marked stretch and a second tap change only the span.
- **Write years at each span as the lab does** (calendar years, ka, Ma, Ga), by the lab's own rules.
- A ribbon narrower than a pixel is not drawn.
- When the composers are widened past their own events, leave the line empty there, and say in the report how that looks. *(the chat's default)*

## 3. Ribbons

Michael's drawing: a thin band of colour, broken by a gap that holds the name and the age in ordinary dark type. This replaces step 1's blocks.

- **No panes, no lead, no glass, no frame round the band.** Michael: "I was wrong about using the tiles." They made the names hard to read and mean nothing on a life. Keep the colours.
- **A ribbon** is a thin line of its colour, about 4 px, from start to end. *(the thickness is the chat's default)*
- **The name sits in a gap in the ribbon,** centred on the part in view, in the page's ink. It is not italic and it never dims.
- **In progress at the handle's year:** the ribbon is about twice as thick, and the age follows the name: *Mozart 31*. Nothing else changes. No ring, no change of colour, no italics.
- **Not in progress:** the thin ribbon and the name alone, as dark as ever.
- **Tapped:** the name in bold copper, as a selected event is on the line.
- **A short life.** If the name would leave less than a short stub of ribbon on each side, put the name just after the ribbon's end, or before its start at the right edge. If a neighbour in the same lane is in the way, leave the name off; it returns when she expands.
- **A lane is as tall as a line of type** and no taller.
- A life keeps its lane at every span, as now.
- The things that lasted (the wars) are ribbons of the same kind, in their neutral colour, by the same rule as step 1.
- The parent strip shows the same ribbons, thin.

Report how many names are left off at each band's opening span, at 1,024 and at 768 wide.

## 4. When a panel closes

Michael wants one rule that works anywhere:

**A list to choose from closes once she has chosen, or on her next tap anywhere. Anything she uses or reads stays open until she closes it.**

- *Show* is a list to choose from. It closes when she picks a band, or taps anywhere else. It has no *close* word and does not move.
- *How this works*, and the panel for an event, a period or a life, are read. They stay, they have *close*, and they move, as now.
- She tells the two kinds apart by the *close* word. Make the two look a little different as well, and say how. *(the chat's default)*

## 5. Things, not periods

On the band the lab's periods mislead. A block named *Shells* that ends at 487 Ma says shells ended. They did not.

Michael's ruling: a band shows things, each from when it began to when it ended. Some things have ended (trilobites, dinosaurs). Some go on (shells, fish, flowers), and their ribbons run to now. The lab's periods are chapters of time named for what was new in them, and they come off this band.

In *Show*, **Complex life** gives way to **Life**, opening on 720 Ma to now with the handle on *First trilobites*, as before.

### The ribbons

Put these in a data file of their own beside the composers', in the same form, every record marked unchecked. They are from memory. Where a start or an end is one of the store's events, take the year from the store and name the event in the record; Michael's checked dates win over mine.

| Ribbon | Begins | Ends | Home | The store's event at its start, and at its end |
|---|---|---|---|---|
| Fronds on the sea floor | 574 Ma | 539 Ma | sea | `mistaken-point`; `animals-kept` |
| Animals with shells | 539 Ma | now | sea | `animals-kept` |
| Trilobites | 521 Ma | 252 Ma | sea | `first-trilobites`; `the-great-dying` |
| Plants on land | 470 Ma | now | land | `plants-ashore` |
| Sea scorpions | 467 Ma | 252 Ma | sea | none; `the-great-dying` |
| Fish with jaws | 439 Ma | now | sea | `jaws` |
| Animals on land | 428 Ma | now | land | `animals-ashore` |
| Sharks | 420 Ma | now | sea | none |
| Ammonites | 409 Ma | 66 Ma | sea | none; `the-asteroid` |
| Forests | 390 Ma | now | land | `forests` |
| Four-legged animals | 365 Ma | now | land | `acanthostega` |
| Coal forests | 359 Ma | 299 Ma | land | none |
| Flying insects | 325 Ma | now | air | none |
| Eggs laid on land | 315 Ma | now | land | `land-egg` |
| Big sea reptiles | 250 Ma | 66 Ma | sea | none; `the-asteroid` |
| Dinosaurs | 233 Ma | 66 Ma | land | `dinosaurs`; `the-asteroid` |
| Flying reptiles | 228 Ma | 66 Ma | air | none; `the-asteroid` |
| Mammals | 205 Ma | now | land | none |
| Birds | 149 Ma | now | air | `archaeopteryx` |
| Flowers | 125 Ma | now | land | `flowers` |
| Whales | 49 Ma | now | sea | `pakicetus` |
| Grasslands | 22 Ma | now | land | `grasslands` |

The names are the chat's and unruled; Michael will revise them.

### How they sit

- **In order of beginning, the earliest at the top,** so the band reads as a staircase. *(the chat's default)*
- **A ribbon that goes on runs to the band's right end.** It needs no arrow of its own: reaching *now* says it is still here. Where the span ends before now, it simply runs off the edge, as any ribbon longer than the view does.
- **Things that ended may share a lane** when they never overlap, by step 1's rule. Things that go on each need a lane to themselves.
- **Colour is where it lived:** sea, land or air. Three colours from the lab's own set, each dark enough to read as a thin line on the page, with a key under the line as the composers have. *(the chat's default)*
- **Nothing is "in progress" here.** The handle's year thickens the ribbons that exist at that year, and the others stay thin. No ages.
- The text beside the Earth names the year and how many of these things exist then, in the manner of *1787: 3 of them are alive.* Draft the words; Michael will revise them.

What Michael wants to see: at 252 Ma and at 66 Ma, several ribbons ending together.

### The line

Unchanged: the store's events, by weight, as step 1.

### What goes

The lab's fifteen periods, their colours on the band, their panels and Mores, and step 1's rule that a tap on a period selects it. A tap on a ribbon does what a tap on a life does: once to light it and open its panel, twice to expand to its span. A ribbon's panel holds what there is: its name, its years, how long it lasted or *still here*, and the line *From memory, not yet checked.*

## Events and what they belong to

So that later she can add a person and have their events come too:

- **In the composers' file, give each event of the music strand the life it belongs to** (Don Giovanni to Mozart, the Ring to Wagner).
- **The Life file already names its events** in the table above.
- **When a ribbon is tapped, the events that belong to it show in copper on the line,** and are among the fifteen whatever their weight. *(the chat's default)*

## Not in this step

A group opening into its members; dragging the band taller or shorter; her own choice of who is on the band; a plot; folding; more than one band at once; a word that opens The World. The worknote describes the first three. Keep the data general enough for them and build none of them.

## Check, then stop

On the Mac at 1,024 × 768 and at iPad size both ways (768 × 1,024 and 1,024 × 768), with a finger and a mouse:

- the arrival on Life: the staircase, the handle on *First trilobites*, both arrows as the rule gives them (none on the right, one on the left);
- the handle at 300 Ma, at 252 Ma, at 100 Ma and at 66 Ma, with a picture of each, and which ribbons are thick;
- the left arrow dragged out past 720 Ma, and how the band and the years read there; then out to 4.6 billion years, and the arrow gone;
- a ribbon tapped, its events in copper on the line, then tapped again; *back*;
- *Show* opened and a band chosen: closed. *Show* opened and a tap elsewhere: closed. *How this works* opened: stays;
- the composers: the ribbons at 1787 and at 1828; a short life's name beside its ribbon; a life tapped; the right arrow dragged out past 1937 to now;
- the composers expanded to 1750 to 1830;
- the count of names left off, as section 3 asks;
- the lab's own page, unchanged.

Under *Needs Michael's eye*: whether the ribbons read as easily as his drawing; whether twenty-two ribbons are too many for an iPad on its side; anything in the table above that the store contradicts; and every place you chose where this prompt left a choice.

Write `CWVault/Archive/Reports/Report-Time-Band-Bench-02.md`, with pictures in `CWVault/Archive/Reports/Time-Band-Bench-02-Dec02/` (or the day you run it). Save this prompt as it arrived. Bump the `CW_VERSION` stamp and run `tools/check-deploys.sh`. Update `cw-deploys/MANIFEST.md` and the board in the same commit.

**Before committing, run `git status` and make sure the index holds only this step's files.** Commit by naming your paths. Report first; commit and push only on Michael's word.
