# Prompt: revise the lines board (Geo 2: Glass Lines), round 1

*18 Oct 2026. For a Claude Code session in the CW vault. Follows `claude/Archive/Prompt-Build-Glass-Lines.md`; read that first. Written from the Wright chat after Michael tried the first build.*

---

Revise `cw-deploys/experiments/geo-2-glass-lines.html` and whatever it needs in `js/glass.js`. Stained Glass Circles and every other mount must behave exactly as they do now.

Five changes.

## 1. The board takes the whole width

The first build put the board inside the story column, so the geometry and even the colour panel were cut off at the sides. In Glass Circles the board's wrapper has the class `breakout`:

    <figure id="plate" data-opening="drawn" class="breakout table">

Do the same here. **Standing rule from now on: a board is never confined to the story column.** It takes as much room as it needs, and panels sit on top of it.

Check the other pages with boards, Drain the Sea among them, for the same missing `breakout`. Report what you find; don't change them in this round.

## 2. Full screen on first touch

Where the browser allows it (Mac, iPad), the board goes full screen the first time she touches it. If `glass.js` already has a full screen control, use it rather than writing a new one. Give her a plain way out, a small *Exit* in a corner as well as the Escape key. iPhone Safari won't allow it; that's fine, do nothing there.

## 3. No circles on this board

Take circles out of this board entirely. Circles belong to a later step, where lines and circles work together as they do in Glass Circles. The left panel's How this works lists **Lines** and **Colors** only. Remove the hidden-crossings work if it was built for this board alone.

## 4. Dragging colour joins panes into one sheet

Straight-line constructions chop the window into many small panes, and colouring them one by one fills the window with lead that isn't part of the design. The fix:

- **A tap colours one pane**, as now, with lead around it. (Wright's windows have clear panes with zinc between them; this must still be possible.)
- **A one-finger drag that starts on a pane inside the frame colours every pane it crosses and joins them into one sheet.** Lead runs only around the outside of the sheet. Where a line crosses the inside of a sheet, it is not lead, and it does not appear in Glass only or Share.
- **The line is only removed where it crosses the sheet.** Elsewhere the same line can still be lead.
- **Dragging across a pane or sheet that already has glass** joins it to the new sheet in the current colour.
- **A tap on a sheet** recolours the whole sheet.
- **The clear chip tapped on a sheet** removes its glass and breaks it back into its original panes.
- **Nothing is lost underneath.** Every dot stays, and every line stays visible as construction while she works. Joining panes only changes the glass and the lead.
- **Undo** takes back a whole drag in one step.
- Sheets are part of the saved record, so a saved design and a demo replay exactly.

## 5. Panning

One finger on the board now means paint (or draw a line, or move the free point). So:

- **Two fingers pan**, and pinch zooms, as before.
- **On a Mac,** the trackpad's two-finger scroll pans; with a mouse, a drag that starts outside the frame, not on the free point, pans.
- A one-finger drag starting on the free point moves it, as before (until a line uses it).

## The Halves demo

Keep it, without circles, and end it the way we hope she'll work: after the two halvings, colour the four quarters as four sheets, each made with one drag across the scaffolding, in two alternating colours. Then switch to Glass only, so the last thing she sees is a clean four-pane window with no stray lead.

## When you're done

Tell Michael, in plain words:
1. What changed, and how to try each of the five.
2. Which board pages were missing `breakout`.
3. Anything you couldn't do or had to guess at, especially how sheets are stored and how a drag decides which panes it crossed.
