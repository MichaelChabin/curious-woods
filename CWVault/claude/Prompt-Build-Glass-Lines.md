# Prompt: build the lines board (Glass 2: Lines)

*17 Oct 2026. For a Claude Code session in the CW vault. Written from the Wright chat.*

---

Build a lines version of the window board, as an experiment page: `cw-deploys/experiments/geo-2-glass-lines.html` (the second of the geometry series, after `active/geo-1-glass-circles.html`), listed on the Experiments page. It is the tool behind the second geometry story, *Wright's Light Screens* (not yet written). Nothing in the gallery changes.

**Build it on `js/glass.js`, the same way Stained Glass Circles is built.** The window profile (`app: 'window'`) is currently hard-wired to circles: `if (APP) { levelName = 'circles'; ... }`. Let the window profile accept a level, and build the `lines` level, which is named in `LEVELS` but set to null. Stained Glass Circles, the lab, and every other mount must behave exactly as they do now.

The point of this build is to find out how it feels. Where something below is awkward to build, choose the simplest thing that keeps the spirit, and tell Michael what you chose.

## What she starts with

**A frame, not two dots.** The board opens with a rectangle in the middle, 2 wide and 1.5 tall. Units are unnamed; the frame's numbers are the board's unit. Its four corners are copper dots, usable like 0 and 1 in Glass Circles. Its four sides are lines in the construction: other lines crossing them make dots.

**She can resize it.** Drag any side to move it. Sizes snap to tenths. While she drags, show the width, the height, the length of the diagonal, and the area, in the same style as the radius and area shown while a circle is drawn in Glass Circles. They vanish when she lets go. The diagonal and area are shown rounded with "≈" when they are not exact (a 1 by 1 frame has a diagonal of ≈ 1.41).

**The frame locks at her first line.** After that it cannot be resized.

## The free point

**One free point, outside the frame.** A tap on empty board outside the frame puts down a copper point. It is the only point she can place; everything else is found. It cannot go inside the frame.

**She can move it until she draws a line from it.** Drag it to move it. Once any line uses it, it is fixed like every other dot. Tapping empty board again does not make a second point. (We start with one. If one turns out frustrating, Michael may allow another later.)

## Lines

**As the lab already does them:** tap a dot, then tap another. The line runs across the whole board. Wherever lines cross, including outside the frame, a new copper dot appears and can be used.

**Outside the frame, draw lines a little fainter** than inside, so the window reads as the window and the rest reads as scaffolding.

## Circles

**Kept, as a last touch.** Drag from a dot to a dot, as in Glass Circles: a circle centred on the first, its edge through the second. Show radius and area while drawing, as Glass Circles does.

**Circles make no usable points.** Where a circle crosses a line or another circle, no copper dot appears, and nothing can be drawn from there. The crossings must still exist inside the code, because the pane finder needs them as corners: a circle crossing a line splits a pane in two, and each half must be tappable. Hidden vertices, not dots.

## Glass and colour

**Exactly as in Glass Circles.** Tap a pane to fill it; Roman glass when no colour is chosen; the clear chip takes colour away; colouring brings the lead round the pane. Arcs and segments do not respond to taps.

**Only panes inside the frame take glass.** A tap on a region outside the frame does nothing.

## Undo

**A button only.** On this board, tapping empty board does not undo (outside the frame it places the free point). Glass Circles keeps its shortcut.

## Glass only, Share

**Both show only the window:** the frame and what is inside it, cropped at the frame's edge. Everything outside, lines, dots, the free point, disappears.

## The left panel

As Glass Circles has it, with How this works listing **Lines**, **Circles**, **Colors**, each opening a short explanation. Write the explanations plainly, as Glass Circles' are written; Michael will rewrite them.

## Demos

Start with one, **Halves**: the 2 by 1.5 frame; the free point up and to the left of the top-left corner; lines from it to the two bottom corners; the crossing lines; the line through their crossing, which lands in the middle of the bottom; the diagonals; the upright through the two middles. Then the same again for the height, using the same free point and the left and right sides, giving the level line through the middle. Replay as Glass Circles' demos replay.

## Saving

As Glass Circles: on her device only. The frame's size and the free point's place must be in the record, so a saved design and a demo replay exactly.

## When you're done

Tell Michael, in plain words:
1. The file name and how to open it.
2. Anything in this prompt that conflicted with how `glass.js` already works, and what you did about it.
3. Anything you couldn't do, or guessed at. In particular: how resizing the frame is recorded (and whether Undo steps back through resizes), and how the hidden circle crossings were handled.
