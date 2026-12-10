---
status: Ready for Michael's read, 3 Nov 2026. A short follow-up; paste it into Claude Code after revision 3 (Prompt-Revise-Glass-900-Years-Ago-05.md) has been reported and accepted.
role: Revision 4 of the Glass 900 years ago board: the table recentred on 1/2 so a child's first circles and roses sit well in it, and clean edges on the colour swatches.
related: Prompt-Revise-Glass-900-Years-Ago-05.md, js/glass.js
---

# Prompt: Glass 900 years ago, revision 4

> This follows revision 3. Read the board as it stands after it, in `cw-deploys/js/glass.js`. Read it; don't infer it. Change only this board.
>
> **1. The table at the start.** This replaces revision 3's opening placement, and only that.
>
> - 1/2, halfway between 0 and 1, sits at the centre of the drawing area. 0 and 1 are half a unit either side of it.
> - The table starts 6 units wide and 4 tall, centred on 1/2. So its corners are at (−2 1/2, −2) and (3 1/2, 2).
> - Why: a child's first two circles (around 0 through 1, around 1 through 0) are centred on 1/2, and a rose of six circles around 0 or around 1 fits inside this table with a little room above and below.
> - Everything else about the table (the label below it, the readouts while dragging, the frame as lead, its points, when it is fixed) stays as it is.
>
> **2. Swatches with clean edges.** In the colour panel each swatch shows a dark edge with a ring of its own colour outside it, as if the colour were bleeding past the edge. Find where the ring comes from and remove it. Each swatch should read as a flat piece of glass with a single dark edge, like lead, and nothing outside it. The chosen swatch stays plainly marked, by a mark that is not the swatch's own colour.
>
> **Check before reporting**, on the Mac and on the iPad in the pane: the opening view, with 1/2 at the centre and the table around it; circles around 0 through 1 and around 1 through 0, centred in the table; a rose of six circles around 0, inside the table; the swatches in each of the three Gaudi palettes and one older palette, close up, with one chosen. Screenshots beside the report.
>
> Name the board's new version in its stamp, update `MANIFEST.md`, add the line to `00-BOARD.md`, run `tools/check-deploys.sh`. Anything this prompt leaves open, leave open and name. Stop and report before committing.
