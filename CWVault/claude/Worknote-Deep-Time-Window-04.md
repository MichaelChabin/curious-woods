---
status: Worknote, revision 4, 2 Nov 2026, from the "recent rows" chat, after Michael's first use of step 7b (fc6ca96d). A short revision: everything in revision 3 stands except what this one changes. The build is Prompt-Revise-Earth-Bench-07c.md.
role: What changed after trying the mosaic page.
related: Worknote-Deep-Time-Window-03.md, Prompt-Revise-Earth-Bench-07c.md, Report-Earth-3D-Bench-07.md
---

# The deep-time window, revision 4

**Words.** The window is now *the mosaic*; its squares are *tiles* (Michael's prose, 2 Nov).

**The timeline's words: *focus* and *back*.** *stretch* becomes *focus*. *shrink* (briefly *expand*) goes: pulling a flag does its job. Michael: "The word expand does expand the timeline. This does the same thing, so the word expand can go away."

**Pulling a flag.** Drag either flag past the end of the line: it travels on as if the line continued, counting years at the line's present scale, and while held beyond the end keeps adding years, faster the longer it is held. On release the line rescales so the flag is at its end again, the years added. It moves the flag, so the selection grows. Now is a wall; the mosaic steps up a scale when the line outgrows it.

**Pointing names the period; tapping selects it.** On rollover the cursor names the period (a short name), not the year; while dragging it shows the span in years. A tap without moving selects the whole period; a drag selects a range; a tiny drag, one tile. This settles revision 1's open question of how to select a whole era. On the last million a tap selects an ice age or warm spell (later, a swing); on the 12,000, a thousand-year block.

**Short names** (first try, Michael's to change): Before the Sun, Formation, First seas, Early life, Early oxygen, Rust, Two parents, Ice to the equator, Visible life, Eyes and shells, Life on land, Dinosaurs, Mammals, Ice ages.

**Before the Sun.** The bench's line stopped at 4,567 million years (the Sun lights up), so the mosaic's first 33 tiles couldn't be selected. Agreed: keep the round 4,600 tiles; the line reaches 4,600; those tiles become a fourteenth period, the cloud of gas and dust before the Sun (the ledger's "Before the Earth", 8 Oct). Later the globe shows nothing there, or the cloud.

**Layout.** The line above each mosaic loses its first sentence and is centred ("Each tile is a million years. Each large square is 100 million. Each row is a billion."). The timeline lines up with the coloured tiles, not with the year labels: "The color carries the real mass of the screen. It also represents time." The 12,000 mosaic is wider, the timeline to match.

**The words of How this works** (Michael's, with three fixes agreed: a tile is a million years, not 100 million; "point to" and "tap" for the iPad; "fascinating" cut):

> The Solar System is about 4.6 billion years old.
>
> You can use this mosaic to explore its history. Each of its 4,600 tiles is a million years. The tiles are grouped by colour, each colour marking something that characterized that period, like dinosaurs or thick ice. Point to one of these coloured periods and you'll see what was going on at the time. Tap to select the period and learn still more.
>
> You can drag across the tiles to select any span of years from the beginning to today. You can also choose one of two other mosaics: the last million years, which holds much of the history of humans as a species, or the last 12,000 years, which holds much of the history of civilization.
>
> Below the mosaic is a timeline. The span of years you choose in the mosaic appears there, along with any events from that period. Tap an event to find out more about it.
>
> There are two flags, one at each end of the timeline. Move them closer together and tap *focus*, and the timeline stretches to give your events more room. If you'd rather widen your selection, drag either flag past the end of the line to add years to it.

**What comes next** (Claude's suggestion, Michael not yet decided): settle the mosaic page; then the intro page with these words; then merge the page with the globe (the globe above, one *How this works*, the mosaic's controls taking precedence), before *Cut open*; the swap into the Time Machine then gets smaller. The other order keeps Spec-Earth-3D's: Cut open first, merge at the swap. Either way, Spec-Earth-3D's *Getting there* needs a revision.

**Still open from the 7b report:** the dim on rollover; the thirteen colours; A or B and the −20 m threshold; the million mosaic's labels counting ago; year inside or a margin; the box over the timeline for a last-row period; the colour-blind pairs (Dinosaurs / Mammals by a hair); the tiles' size at 1,024 wide; moving the stretching line into `js/cw-stretch.js`.
