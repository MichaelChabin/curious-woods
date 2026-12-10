---
status: Michael's prompt for the first time band bench, 1 Dec 2026, from the "Time view" chat. On his answers of 1 Dec (a bench of its own; the band takes the tiles' place; two bands to start; a small Earth; arrows on the band; select and tap). Written with sight of the live Time lab at step 13, Report-Time-Lab-Bench-13.md, the page's source and the event store. Points marked *(the chat's default)* are not yet Michael's word.
role: A new bench page, the time band: a strip of things that lasted, over the lab's timeline of things that happened, both always showing the same span. Two bands to start: Complex life, and composers from 1500. The lab itself is not changed.
related: Worknote-Time-Band-01.md (the design, and whose word each part is), Sketches-2026-12-01/composers-select-expand.html (the behaviour, and the composers' data), Report-Time-Lab-Bench-13.md (the lab as it stands), Inventory-Time-Lab-Tools-01.md
updated: 2026-12-01
---

# The time band bench, step 1

A new page, `cw-deploys/experiments/time-band.html`. Read `CWVault/00-BOARD.md`, `CWVault/Archive/Reports/Worknote-Time-Band-01.md` and `CWVault/Archive/Reports/Report-Time-Lab-Bench-13.md` first. Then open `CWVault/Archive/Reports/Sketches-2026-12-01/composers-select-expand.html` in a browser and use it for a minute: it is the behaviour this page should have. If anything below disagrees with what the reports say the lab does, stop and say so before building.

**Do not change `experiments/time-lab.html`.** Borrow from it freely: its timeline, its handle, its event panels and Mores, its panel rules, its periods and their colours, its small Earth. Touch no shared script. If the small Earth needs something new inside `js/3d/earth.js`, stop and say what, before changing it.

## Why

Michael wants to see, in real life, a way of showing the past with two objects that always cover the same span of years:

- **The time band** holds things that lasted: periods, lives, the time a kind of animal was on Earth.
- **The timeline** holds things that happened: the lab's events.

Read straight down from a life and you find what struck it. Michael and Eileen both found that the arrangement makes connections "not just possible, but unavoidable". The sketch proved the idea on made-up data in a chat. This bench is to find out what it is like on the real page, with the lab's own line, events and periods.

The lab's tiles are not on this page. The band takes their place. Keep their colours and their look.

## The page, top to bottom

1. **A small Earth, with room beside it.** The Earth's box is about a third the size of the one in the lab's Time view. Make the box smaller; don't shrink the Earth inside a big box. It shows the Earth at the year on the line, as the lab's does. Its only job here is to suggest what she will see in The World. The space beside it is for text now and animations later.
2. **The time band.**
3. **The timeline,** the same width as the band, directly under it, showing the same span.

Controls are words that open panels, as in the lab. Most things go in panels that open and close (Michael). Keep *How this works* and write its words for this page; Michael will revise them.

## Two bands to start

One band shows at a time. A word, ***Show***, opens a panel that lists the two; a tap changes the band, the line and the span together. *(the chat's default. How she will choose among poetry, music, painting and the rest is still to be worked out, so build this so that a third band is only more data.)*

The page opens on Complex life, with the handle on *First trilobites*, as the lab arrives. *(the chat's default)*

### Complex life: 720 Ma to now

- **One lane: the lab's own periods for this span,** in the lab's colours, each a block as long as the period lasted.
- **Events** from `stories/deep-time-events.json`, as the lab uses them.

### Composers: 1500 to 1937

- **Twenty-two lives,** packed into as few lanes as will hold them. Two lives share a lane if they never overlap. The sketch packs them into nine.
- **Colour is the country each was born in.** A key says so. Every block also carries its name, so colour never works alone.
- **The lives, four things that lasted, and about thirty events** are in the sketch's source, as three lists (`C`, `D`, `E`). Put them in a data file of their own beside the event store, in the store's form as far as it fits. *(the chat's default for where)*
- **All of it is from memory and unchecked.** Mark every record unchecked, the way the store marks an event. Byrd's year of birth is approximate.
- The sketch ranks events 1 and 2. In the store's terms, rank 1 is weight 3 and rank 2 is weight 2.

## The band

- **A block for each thing that lasted,** from its start to its end, with its name written on the colour, centred on the part in view.
- **A name that does not fit is left off.** It comes back when she expands.
- **A life keeps its lane at every span,** so nothing jumps when the span changes. *(the chat's default)*
- **The band is just thick enough** for its lanes: one lane for Complex life, nine and one more (below) for the composers.
- **Where the span ends at the present,** the end is marked with the word *now* in small type. The large year the lab shows beside its tiles is not wanted (Michael).

## The line

- The lab's timeline, with its events, names and handle.
- **Ten to fifteen events for whatever span is on the line** (Michael). Use the store's `weight`: heaviest first, up to fifteen. When more events of one weight are in view than there is room for, spread the ones shown across the span; don't take the earliest. *(the chat's default)*
- So the line stays about equally full at any span, and new events appear as she expands.
- For the composers, events are of two kinds: music (a first performance) and the wider world (the phonograph). Mark the two differently, in the lab's own look. *(the chat's default)*

## The year

The handle on the line picks the year, as in the lab, and the small Earth follows it.

On the composers' band, the year also does this:

- **A life in progress at that year is fully lit,** and shows the composer's age after the name: *Mozart, 31*.
- **A life not in progress dims, but its name stays readable,** in light letters on the darkened colour (Michael).
- If name and age don't fit, show the name alone, then the age alone.

## Changing the span

Three ways, all Michael's. In each, the band and the line change together.

1. **Arrows at the ends of the band.** The lab's arrows move from the line up to the band. Dragging one outward shows more years, inward fewer, as now. **Show an arrow only if there is room to grow in that direction.** Each band has its limits: 720 Ma and now for Complex life; 1500 and 1937 for the composers. *(the limits are the chat's default)*
2. **Select and tap.** She drags along the band to mark a stretch. It shows marked, with its two ends named and the words *tap to expand*. A tap on it expands the band and the line to that stretch. A tap anywhere else lets it go. This takes the place of the lab's *select* word.
3. **A tap on a period selects it,** as in the lab: it is lit and its panel opens. **A second tap on it expands to it.**

Also:

- **A life works the same way as a period:** one tap lights it and opens its panel, a second tap expands to that lifetime. *(the chat's default)*
- ***back*** appears once she has expanded, and steps out one span at a time, as far as the opening span. It takes the place of *unselect*. *(the chat's default)*
- **The parent stays above the band** after an expansion: the whole band, shrunk to a thin strip, with the stretch now on show outlined. Michael named this as an option. If it costs much room on an upright iPad, say so in the report. *(the chat's default)*
- **The shortest stretch she can mark** is ten years on the composers' band. Choose a sensible floor for Complex life and say what you chose.
- Say how a drag to mark a stretch is told apart from a tap, a drag of the handle and a drag of an arrow, on a finger and on a mouse.

## A thing that lasted, at two spans

Four records in the composers' data lasted a while: the Thirty Years' War, the French Revolution, the Napoleonic wars, the First World War.

- **Each is a mark on the line, at its start, until it is wide enough on screen to hold its own name.** Then it leaves the line and becomes a block in a lane of its own at the bottom of the band, in a quiet neutral colour.
- When she steps back out, it returns to the line.

This is the chat's rule, for Michael to judge once he has seen it. *(the chat's default)*

## Reading

- **An event** opens the lab's panel, with its More where it has one.
- **A period** opens the lab's panel for a period.
- **A life** opens the same panel with what there is: the name, the years, the age at death, where born. There is no text for lives yet.
- **Panels open in the space beside the Earth by default,** and move and close as the lab's do. *(the chat's default)*

## Not in this step

Leave these out, and don't build toward them beyond keeping the data general: the tiles, folding, a plot, *Measure*, *Places*, more than one band on screen at once, a chooser for fields, the walk, *play*.

In the report, say what it would take for a word on this page to open The World in the lab at the same year and span. Don't build it.

## Check, then stop

On the Mac at 1,024 × 768 and at iPad size, upright and on its side (768 × 1,024 and 1,024 × 768), on a finger and a mouse:

- the arrival: Complex life, the handle on *First trilobites*, the small Earth at that year;
- a period tapped, then tapped again; *back*;
- a stretch marked by dragging, tapped, and let go;
- an arrow dragged in, then out to its limit, and the arrow gone at the limit;
- *Show*, then the composers; the handle at 1787 and at 1828; the dimmed names readable;
- the composers expanded to 1750 to 1830: the names that now fit, the Napoleonic wars in the band, the new events on the line, the count of events on the line;
- a life tapped, and tapped again;
- the count of events on the line at each of five spans, to show it holds between ten and fifteen where the store has that many;
- the lab's own page, unchanged.

Under *Needs Michael's eye*, say plainly: whether the band and the line read as one thing or two; anything that feels slow on an older iPad; and every place you chose where this prompt left a choice.

Write `CWVault/Archive/Reports/Report-Time-Band-Bench-01.md`, with pictures in `CWVault/Archive/Reports/Time-Band-Bench-01-Dec01/` (or the day you run it). Save this prompt as it arrived, as earlier steps do. The page opens with the page standard and a `CW_VERSION` stamp; run `tools/check-deploys.sh`. Add the page and the data file to `cw-deploys/MANIFEST.md` and update the board in the same commit.

**Before committing, run `git status` and make sure the index holds only this step's files.** Commit by naming your paths. Report first; commit and push only on Michael's word.
