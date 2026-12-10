# Prompt: build the Wright window board (Geo 2: Glass Wright Window)

*19 Oct 2026. For a Claude Code session in the CW vault. Written from the Wright chat. Background: `Archive/Reports/Worknote-Parallel-Window.md`, first section.*

---

Build an experiment page, `cw-deploys/experiments/geo-2-glass-wright-window.html`, listed on the Experiments page. It's a stained glass board where a child builds a window by dividing a frame with parallel lines. No story text or images yet; this build is to see how it works and feels. Nothing in the gallery changes, and the earlier `geo-2-glass-lines.html` stays as it is.

## Look and layout: copy Glass Circles

**The page looks and works like `active/geo-1-glass-circles.html`:** the same columns, the same tools on the left of the board (How this works, Glass only, Undo, New, Save, Share, Demo, the colour panel with its palettes and lead thickness), the same type and colours. A short placeholder paragraph above the board and one below is enough; Michael will write the words.

**The board takes the full width.** Its wrapper gets the class `breakout`, as Glass Circles' does (`<figure id="plate" ... class="breakout table">`), so it is never confined to the story column. Panels sit on top of the board where they overlap.

**The board itself comes from Glass Geometry** (`js/glass.js`): its drawing, pan and zoom, glass and lead rendering, palettes, Glass only, Save, Share, and Demo replay. What's new is how panes are made. Build it as a new level or mode of `glass.js`, or as a small module beside it that reuses those parts; choose whichever keeps Stained Glass Circles, the lab and every other mount exactly as they are, and tell Michael which you chose.

**Full screen on first touch** where the browser allows it (Mac, iPad), with a small *Exit* and the Escape key. If `glass.js` already has a full screen control, use it. Do nothing on iPhone.

## The frame

- The board opens with a **10 by 10 square** in the middle.
- **Before her first line, she drags a side to resize the frame,** in whole steps, from 1 to 20 each way.
- **Numbers sit along the bottom and the left of the frame,** at each whole step, like the numbers on axes, but with **no axis lines.** They stay visible while she works.
- **While she drags a side,** show the width, the height, and the area, in the style of the radius and area readouts Glass Circles shows while a circle is drawn. They **vanish when she lets go.**
- **The frame locks at her first line.** After that it cannot be resized.

*Telling resizing apart from pulling a line.* Before the first line, both start at a side of the frame. Suggested: give each side a small handle just outside the frame; dragging a handle resizes, and dragging from the side itself, inward, pulls a line. The handles disappear once the frame locks. If something simpler feels clearer, use it and tell Michael.

## Lines

- **She pulls a line off any edge of any pane:** a side of the frame or any line already drawn. She presses on the edge and drags into the pane.
- **The new line is parallel to the edge she pulled it from.** It runs across that one pane only, from one side of the pane to the other, and stops at the lines that bound the pane. **Lines never cross;** they meet in T's.
- **It moves in whole steps** and settles at a whole step when she lets go. It can't settle on the pane's own edges; a line with no room does nothing.
- **When an inside line borders two panes,** the direction she drags decides which pane the new line goes into.
- **While she drags a line,** show its length and the width, height, and area of the two panes it is making, in the same readout style. They vanish when she lets go.
- **Every pane is always a rectangle** with whole-number sides.
- **Lines can't be removed** in this build. Undo is the only way back.

*Example, on a 10 by 10:* a line dragged down from the top is 10 long; stop it 1 below the top. A line pulled in from the right is then 1 long (in the top strip) or 9 long (below). Stop that at 6 from the left. A line pulled up from the bottom is then 4 or 6 long.

## Colour

- **As in Glass Circles:** tap a pane to fill it with the chosen colour; Roman glass when none is chosen; the clear chip takes colour away.
- **Every line is lead,** along with the frame. There is no scaffolding on this board, so all lines show as lead once any glass is in (or always, if that reads better; tell Michael which).
- **Colour totals.** Show the total area of each colour in use, beside the colour panel or just below the board, updating as she colours: for example *red 12, blue 30, clear 58*. Include the uncoloured area, so the totals always add up to the frame's area, and show that total too.

## Undo, New, Glass only, Share, Save

- **Undo** is a button only, and steps back one resize, one line, or one colouring at a time. Tapping empty board does not undo.
- **New** clears back to the 10 by 10 square.
- **Glass only and Share** show just the window: the frame, its glass and its lead. No numbers, no readouts, nothing outside the frame.
- **Save** works as in Glass Circles, on her device only. The record holds the frame's size, every line, and every colour, so a saved design and a demo replay exactly.

## Pan and zoom

- **Two fingers pan, and pinch zooms.** One finger always acts (resize, pull a line, colour).
- **On a Mac,** the trackpad's two-finger scroll pans; with a mouse, a drag that starts on empty board outside the frame pans.

## Demo

One demo, **Wright**: start from 10 by 10, keep the size, pull six to ten lines that divide the window into a few large panes and some narrow strips and small squares, the way Wright's windows do, then colour a handful of the small panes in two or three colours and leave the rest clear. Replay it as Glass Circles' demos replay. End on Glass only.

## The left panel's How this works

As in Glass Circles, with entries **Frame**, **Lines**, **Colors**, each opening a short plain explanation. Michael will rewrite them.

## When you're done

Tell Michael, in plain words:
1. The file name and how to open it.
2. How you told resizing apart from pulling a line.
3. Whether you built this inside `glass.js` or beside it, and anything that conflicted with how `glass.js` already works.
4. Anything you couldn't do or had to guess at.
