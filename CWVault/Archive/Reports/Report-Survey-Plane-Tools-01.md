---
status: Survey, 9 Nov 2026, for Michael to read beside Harvest-Plane-01.md and rule. Read only; no tool changed, nothing committed.
role: The tools half of the plane survey. What the code really does in every page or sketch that puts down 0 and 1, built, retired or sketched, so the ten disagreements in the harvest can be ruled with both halves in front of him.
related: Harvest-Plane-01.md, Survey-Plane-Tools-01/index.html (all the tools side by side, two pictures each), Ruling-Labs-and-the-Plane.md, Sketch-Powers-in-Glass-06.html
---

# Every tool on the plane: what the code does

The page **`Survey-Plane-Tools-01/index.html`** shows them all at once: 31 tools, 52 pictures, grouped by the harvest's ten panels. Double-click it in Finder. This report holds the facts behind each card, then the table of the ten disagreements, then what the tools do that nobody asked for, the jobs done several ways, and what the shared code already shares.

Line numbers are given as `file:line` where a fact is surprising. Everything here was read from the code. The pictures were taken by running each page. Where the code and the harvest disagree, this report says so; there are six such places, listed first.

## Six places where the harvest and the code differ

1. **Construct Coordinates v1 does not write −1 as it is made.** Its numbers, −1 and all, arrive together at the very end (`construct-coordinates.html:203-205`). The second bench does write each number the moment its point appears, −1 included (`construct-coordinates-v2.html:240-244`). Both use the ordinary hyphen "-1", not a true minus.
2. **The fraction from (−2, 1) is written ½, not −½.** The second bench takes the absolute values for the label (`construct-coordinates-v2.html:390`). The construction underneath is signed: its copper point lands at (1, −½), unlabelled.
3. **There is no pause at √3 in v1.** The pause (0.5 s, before the y axis goes through) is the second bench's (`construct-coordinates-v2.html:257-263`).
4. **Glass Geometry's code has y up, not down.** Every glass.js board runs on plane.js, whose transform puts world y up (`plane.js:137-144`). The March geometry-v1 had y down (`geometry-v1-20260325.html:1090`); that is where the note in CLAUDE.md and the harvest came from. Today only the July Glass Multiplication, Prime Glass, Fills and Light, the Clinks SVG, Pull a bead and the React rectangle still draw with y down.
5. **Same Glass opens on 2, not 9.** "How many ways to make 9" is what Michael did with it; the bench opens with 2 = 2 × 1 fixed. At tenths 9 has 27 stops in all (the divisors of 900), 13 of them between 1 m and 9 m wide. The line through the upper-right corners is drawn by nothing: it is the ends of the rectangles' own edges crowding onto the curve (below, under Happy accidents).
6. **The theophilus board writes fractions with a slash.** Its axis numbers are "−3/2", "1/2", "7/2" with an ASCII slash (`glass.js:3780-3790`), while `cw-number.js` says fractions are stacked, never slashed, and every other tool that uses cw-number stacks them.

## How the survey was made

- Six readers read the code in parallel, one per group; the facts below are theirs, checked against the pictures where a picture could show them.
- Pages were served from disk on a local port and photographed in the app's browser pane at a 1,024 × 768 viewport. The pane saves its pictures at 800 × 600 (a few at 800 × 609 where the page is taller than the window). The pane was not on screen, so pages that animate were given a timer in place of the frame clock while being photographed; nothing in any file was changed.
- Retired pages that call `../js/` were run against the shared scripts of their day: the 16 Oct retirements against HEAD (where they still sit under `cw-deploys/experiments/`; the move to `outdated-files/` is another session's uncommitted clear-out), the straightedge board against the tree of 23 Oct (`1934fb77^`), the 24 Aug panel build against the plane.js of 23 Aug (`e4cd030`). As it sits in `prototypes/`, the panel build does not run: its `../js/` resolves to a folder that does not exist.
- The two React artifacts were rendered in a scratch harness (React 18, Babel, Tailwind from the CDN).
- Links: every tool the site serves has one. Seven retired benches are still served at their old addresses because the clear-out has not been committed; the straightedge board's address now redirects to Wright (`_redirects:70`), so it has no link.

---

## The tools

Each entry: **0 and 1** (what is at 0, what is 1, where 0 sits as it opens, how far the plane goes) · **She makes** (and the gestures) · **The screen tells her** · **Words** (exactly as they appear). The ten-question answers are in the table further down.

### Glass

#### 1. Glass 900 years ago, the theophilus board — `cw-deploys/active/geo-1-glass-circles.html` · live
Engine: glass.js (board `theophilus`, `glass.js:410-431`) on plane.js, cw-number, cw-panel. The page has no drawing code of its own; it also loads the timeline and map scripts for the story around the board.
- **0 and 1.** Two copper seeds: 0 at world (−100, 0), 1 at (100, 0); a unit is 200 world units. The home view centres the span −2.5 to 3.5 across, so **½ sits at the centre** of the drawing area and 0 half a unit left of it; at 1,024 wide a unit is about 93 px. No frame and no table (the table is suspended). The plane pans without end; zoom runs 10 to 2,000 px a unit.
- **She makes** points, lines and circles. A line: tap a point, then another. A circle: press a point and drag; it is made only if the release lands on a point. Crossings become points. Glass: choose a colour and the piece under the pointer wears a copper outline; press, slide, release colours it (no colour chosen: clear glass #c2d4bc). A tap on open ground undoes (after 310 ms); a double-tap leaves a note. Drag pans, two fingers pinch, the wheel zooms about the centre.
- **The screen tells her** the axis numbers: any built point on the line through 0 and 1, or on the perpendicular through 0, wears its number, whole or p/q with q up to 100, faded in over 400 ms, 11 px Georgia at 0.8 with a parchment halo. At first only 0 and 1. While a circle is dragged: "radius: 1" or "radius ≈ 1.73", and "area ≈ 3.14". After a save with ten or more points: "With those points alone, there are 1.2 × 10¹³ possible arrangements —".
- **Words.** Column: "How this works" · "Circles and Lines" · "Color" · "Save" "New" "Open" · "Demos" · "Undo" · "Share" · "Full screen" · "Reset view" (Save, New, Undo, Share once there are marks; Open once her library has a design; Reset view when away from home). Circles and Lines: "To make a circle, tap a point, then drag to another point." / "To make a line, tap a point, then tap another." / "Where shapes intersect, new points appear. Use these to build still more circles and lines." Color (open from the start): "To color your glass, tap a color, then tap a shape." then twelve swatches, "lead thickness", "sunlight", "Show Glass Only" / "Show Construction", "New Colors". Demos: "Tap any of these to see sample constructions." "The two first circles", "The six-petal rose", "The double rose and hexagon", "The twelve-petal rose", "A Gothic window", "The quatrefoil". Replay: "|←" "←" "→" "→|" "Play" "duration · 5s" "Start over — a blank window" "tap skips ahead" "close".

#### 2. Glass Geometry, the euclid board — `cw-deploys/active/glass-geometry.html` · live
Engine: glass.js (board `euclid`) on plane.js; the page is 42 lines.
- **0 and 1.** The same seeds. The default view is centred on world 0, which is **½**: at 1,024 × 768 a unit is 170.7 px, 0 at (427, 384), 1 at (597, 384). Endless; zoom 10 to 2,000 px a unit. A translucent column (parchment at 0.86) lies over the left of the plane.
- **She makes** lines (tap-tap), circles (press and drag), lead (tap a segment or arc; it fills with lead), glass (when lead encloses a shape it turns to glass, #c2d4bc or the chosen colour), faded lines (double-click; double-click and drag sweeps), points minted on the grid (tap a lattice crossing while the map shows; the log's `lattice_point`). Tap on open ground: undo. Drop a .json file to open it.
- **The screen tells her** the lattice from the start: whole-metre lines, labels in all four directions without signs, "0" at the corner. Finer cycles the step 1 → ½ → 1/10. The pixel floor, bottom right: "one pixel is about 6 thousandths of a unit". With the map hidden, earned numbers: 0 and 1 always, then whole numbers only where she builds a point on the line through 0 and 1 or a perpendicular through 0 (within 1.2 % of a whole number), also unsigned.
- **Words.** Column: "How this works" · "Lines and Circles" · "Cutting Shapes" · "Color" · "Hiding Lines" · "New" "Open" "Save" · "Hide map" / "Show map" · "Just the glass" / "Show the making" · "Finer" · "Share" · "Full screen". How this works (from `text/geometry-v1.json`): Lines and Circles: "All your beautiful patterns begin with circles, lines, and two points. / To make a line, tap a point, then tap another. / To make a circle, tap a point, then drag to another. / Where lines and circles intersect, new points appear. / Use those to make more lines and circles. / Tap any empty space to undo." Cutting Shapes: "To cut your glass, tap a line. It will fill with lead. / Then tap connected lines. / When you enclose a shape it will turn to glass." Color: "To color glass, tap a color, then tap the glass. / To choose a different set of colors, tap [Choose new colors]. / Use the slider to change lead thickness." Hiding Lines: "Double click a line to make it fade / or to make a faded line reappear. / Double click a line and hold the mouse down to / change more than one line." Save: "Save construction — a file you can open and keep working on", "Full sheet — a picture to keep"; note box "name", "add a note...", "Cancel", "OK". Open lists Rose, Equilateral Triangle, Hexagon, Perpendicular Bisector, Square, Hexagram, Pentagon, "Pentagram, nested", Pythagoras, Top.

#### 3. Glass, as a module — `cw-deploys/experiments/glass-module-bench.html` · bench
Engine: glass.js twice: the circles board (`open: 'rose'`, Chartres) and the euclid board (Gaudí), each in a 640 × 480 box.
- **0 and 1.** Seeds as above; 106.7 px a unit in the box, 0 half a unit left of the box centre.
- **She makes**, on the circles board, circles only (a tap-tap draws no line); a tap inside a shape colours it; tap on open ground undoes. The right box is the euclid board.
- **The screen tells her** the lattice from the start, unsigned labels, Finer; radius and area while dragging. No pixel floor, no earned numbers on the circles board.
- **Words.** Page: "Glass, as a module"; captions "Glass 1: Circles · opened with the rose ready · Play the rose" and "both · the Gaudí palette asked for". Left column: "How this works" · "Circles" · "Color" · "Glass only" / "Show circles" · "Undo" · "Finer" · "New" "Open" "Save" · "Share" · "Full screen" · "Reset view" · "Demo" "Rose" "Top". Circles tip: "All your beautiful patterns begin with circles and two points. / To make a circle, tap a point, then drag to another. / Where circles intersect, new points appear. / Use those to make more circles. / To colour a shape, tap Color, choose a colour, then tap inside the shape. / Tap any empty space to undo." ("Color" and "colour" both, in one column.)

#### 4. Construct Coordinates — `cw-deploys/experiments/construct-coordinates.html` · bench
Engine: none shared; all its own canvas code. It lacks the page standard's tab icon.
- **0 and 1.** Seeds (0, 0) and (1, 0); 56 px a unit; the view is centred on (0.6, 0.4), so 0 opens just left of and below centre, at (478, 406). The construction is built to the window plus one unit (x −10 to 11, y −8 to 9 at this size). No pan; zoom 22 to 260 px a unit by slider and wheel, and zoom does not rebuild, so zooming out shows where the built patch ends.
- **She makes** nothing; she watches. A tap skips to the end. Past 150 px a unit a tenths subgrid builds itself, and goes again at 120.
- **The screen tells her** the numbers, last of all, along both axes ("-1", "-2" …). Readout: "constructing · step 2 / 231 · 0.2s of 5.0s", then "constructed · 231 steps".
- **Words.** "Construct Coordinates" · "the grid, constructed in front of you" · "replay" · "duration 5.0s" · "legible opening 6 steps" · "acceleration 3" · "tap skips ahead" / "tap does nothing" · "zoom" · "finer grid constructs itself" / "grid keeps its step". Note: "A bench for the map reveal (Decisions-Controls-Aug12, §8 and §11). It settles by looking: the duration, the acceleration, how long the opening stays legible, whether a tap should skip, and what deep zoom should do. It constructs the opening window; it is not the lab."

#### 5. Construct Coordinates, second bench — `cw-deploys/experiments/construct-coordinates-v2.html` · bench
Engine: its own drawing; cw-style for copper, cw-number for the stacked fractions. Hooks `window.cwConstruct` (seek, freeze, fracs).
- **0 and 1.** As v1: 56 px, 0 at (478, 406). Drag pans, wheel and two fingers zoom (22 to 260); the grid exists only inside what was built.
- **She makes** fractions: once the grid stands, a tap on any whole-number crossing (not on an axis) builds the line through 0 and that crossing, a copper point where it meets x = 1, the circle on (1, 0), and carries the length along both axes, by "walk from 1" or "carry to 0". The run itself plays by itself, the first six steps legible, then faster; a 0.5 s pause at (0, √3); the first three grid lines slow, each with a 0.4 s hold; 6.7 s in all.
- **The screen tells her** each whole number the moment its point appears; the words "x axis" and "y axis" riding their axes and sliding clear of other drawing; each fraction stacked in copper beside the tapped crossing, both forms when not in lowest terms ("2⁄4, 1⁄2"), never signed.
- **Words.** As v1, plus "pause at the y axis 0.5s" · "slow grid lines 3" · "hold after each 0.4s" · "once the grid stands, tap any crossing for its fraction" · "one fraction takes 3.0s" · "walk from 1" / "carry to 0" · "clear fractions". Note: "The second bench for the map reveal (the first is construct-coordinates.html, left as it was). Numbers arrive as their points do; a pause at the crossing the y axis goes through; the first grid lines slowly, each with a hold; the words x axis and y axis riding their axes; a tap on a crossing constructs its fraction, two ways to carry it. Drag pans, the wheel or two fingers zoom."

#### 6. Glass 1: Circles — `outdated-files/experiments-retired-2026-10-16/glass-circles.html` · retired 16 Oct, still served
Engine: the glass.js of 8 Oct, mounted as `{ level: 'circles', fill: 'tap', measure: true }`. Those options are gone from today's glass.js; the circles level survives only as the circles board, which now has a grid and Finer this page never had. (Pictured from HEAD, it runs today's glass.js, so the picture shows the grid; in its day it had none.)
- **0 and 1.** Seeds at ±100, origin-centred, ½ at the centre.
- **She makes** circles; a tap inside a shape with a colour chosen colours it; otherwise a tap undoes.
- **The screen tells her** only 0 and 1, ever (the earned numbers need the line through 0 and 1, and this level has no lines); radius and area while dragging.
- **Words.** "How this works", "Circles", "Color", "New" "Open" "Save", "Just the glass" / "Show lines", "Share".

#### 7. Geometry Workspace (geometry-v1, March) — `outdated-files/geometry-v1-20260325.html` · retired
Engine: its own code (3,093 lines). The 21 Mar copy differs mainly in How this works, which there is a list in the Constructions panel ("tap two points to make a line", "drag a point to draw a circle", …), and in having no eraser sweep. The default-page lab of 24 Mar (`outdated-files/cw-default-page-lab.html`) is the same plane with 1 unit = 200 px and no numbers at all; it drew nothing in the pane and has no card.
- **0 and 1.** Seeds at world (−100, 0) and (100, 0); 170.7 px a unit at 1,024 × 768; ½ at the centre, 0 at (427, 384). Endless; zoom 20 to 2,000 px a unit about the centre.
- **She makes** lines (tap-tap), circles (press, drag, release on a point), lit segments (tap), fills (close a loop), faded lines (double-tap), an eraser sweep (double-tap and drag). Tap empty space: undo; double-tap empty space: "Start a new construction?".
- **The screen tells her** only "0" and "1" at first; other whole numbers appear on points she builds on the 0–1 line or a perpendicular through 0, unsigned.
- **Words.** Tools: "Save" ("As Construction", "As Image"), "Load", "New", "Labels", "Lines", "Color", "Sound", "Constructions", "Glass", "Share", "How this works." How this works: "All the amazing patterns you will make begin with points, lines, and circles. / Tap one point, then tap another to make a line. / Tap and hold one point, then drag to another to make a circle. / New points appear wherever lines and circles cross. / You can use those points to construct other lines and circles. / Tap in any empty space to undo." Also "I want to / Remember / this", "drag to position", "may I use sound?" "yes" "no".

### Frame

#### 8. Wright Window — `cw-deploys/experiments/geo-2-glass-wright-window.html` + `js/boards/wright.js` · bench
Engine: glass.js with the Wright board on plane.js. The model is rectangles in metres.
- **0 and 1.** No seeds. The frame opens 10 × 10 (left −5, bottom −5); the plane's unit origin is the frame's **lower-left corner**, where the lattice's "0" stands. At 1,024 wide, about 44 px a metre, 0 at about (362, 497) of the board. Endless; frame 1 to 20 m each way.
- **She makes** the frame's size, before the first line (drag the copper handles outside each side, corner or centre); lines (press on any edge, drag into a pane: a line parallel to that edge across that one pane, in whole steps, never on the pane's own edges, never crossing); glass (tap a pane). Tap on empty ground does nothing; drag pans, Ctrl-wheel zooms.
- **The screen tells her** the lattice: whole metres, counted **outward from the corner in all four directions without signs** (right 1…15, left 1…4 into the margin, up 1…10). While a handle is dragged: "width: 10", "height: 10", "area: 100". While a line is pulled: "length: 10", and for each half "4 by 10" "area: 40". Under the board: a swatch and area per colour, "empty 60", "= 100".
- **Words.** Column: "How this works" · "Frame" · "Lines" · "Colors" · "Glass only" / "Show lines" · "Undo" · "Finer" · "Lock" · "New" "Open" "Save" · "Share" · "Full screen" · "Reset view" · "Demo" "Wright". Frame: "The square is your window: 10 steps across and 10 steps up. The numbers along the bottom and the left count the steps. / Before your first line, drag one of the small dots outside the sides to make the window wider or taller, or smaller, up to 20 steps each way. While you drag, you see its width, its height and its area. / Once you draw a line, the window keeps its size." Lines: "Press on any edge, a side of the window or a line you have drawn, and drag into the pane. A new line comes with you, parallel to the edge, across that one pane. / It moves in whole steps and settles where you let go. It cannot sit on the pane's own edges, and lines never cross: each new line stops at the lines around it. / While you drag, you see the line's length and the size and area of the two panes it is making. / Undo takes back your last line. Two fingers move the board, and a pinch zooms it." Colors: "Tap a pane to fill it with the colour you have chosen. With no colour chosen, it fills with clear glass. / Tap it again with another colour to change it. The first chip takes the glass away. / The numbers under the board add up the area of each colour, and of the empty panes, to the area of the whole window. / To choose a different set of colours, tap [Choose new colors]. / Use the slider to change lead thickness."

#### 9. Stained Glass Lines, the straightedge board — `outdated-files/glass-lines-retired-2026-10-24/experiments/geo-2-glass-lines.html` · retired 24 Oct
Engine: the glass.js of 23 Oct, level `lines`. Today's glass.js no longer has it; a lines record's init is skipped, though its sheets still replay.
- **0 and 1.** No seeds and no numerals: a 2 × 1.5 frame (unit 240 world units) whose corners are points and sides are lines; the unit origin is its lower-left corner. Endless.
- **She makes** one free dot (tap outside the frame; drag it until used), lines dot to dot running across the whole board, glass inside the frame only (tap a pane; drag across panes for one sheet with lead round its outside). The first touch asks for full screen.
- **The screen tells her** nothing numbered except while a side is dragged: "width: 2", "height: 1.5", "diagonal: 2.5", "area: 3".
- **Words.** "How this works" · "Lines" · "Colors" · "Glass only" / "Show lines" · "Undo" · "New" "Open" "Save" · "Share" · "Reset view" · "Demo" "Halves"; "Exit" in full screen. Lines tip: "The frame is your window. Its corners are dots, and its sides are lines. / Tap any empty space outside the frame to put down one more dot. Drag it to move it. Once you draw from it, it stays. / To make a line, tap a dot, then tap another. The line runs across the whole board. / Where lines cross, new dots appear, inside the frame and outside it. Use those to make more lines. / Before your first line, you can drag a side of the frame to change its size. / Two fingers move the board, and a pinch zooms it. Undo takes back your last mark."

### Rectangle

#### 10. Glass Multiplication — `cw-deploys/active/glass-multiplication.html` · live, archived 22 Oct
Engine: plane.js (view, clamp, lattice), cw-panel, cw-number for pane numerals; panes, pieces, came, sound and the rest are its own.
- **0 and 1.** The unity pane (1, 1) has 0 at its lower-left corner (an origin dot, 2.6 px). The opening view shows about 12 × 12 panes, 63 px a unit, 0 lower left at about (246, 742) of the canvas. Endless pan; panes exist only for 1 and up; zoom 10 to 2,000 px a unit.
- **She makes** products: tap a pane along the bottom, then one up the side; or press an edge pane and drag a rectangle out, release reveals the product. Build: prime chips 1, 2, 3, 5, 7 multiply into a running number; rows and columns, multiples, diagonals. Explore fills the map and sounds every copy of a number. Properties lights a family. Arrow keys and Enter work too.
- **The screen tells her** the plane.js lattice numbers, unsigned in all directions; pane numerals on the edges (and everywhere with Show numbers); the product box ("35" over "5 × 7", "unity" for 1); the readout "5 × 7 = 35"; the info panel ("35 appears in 2 places.", "35 = 5 × 7", "Visible rectangles: 5 × 7", "semiprime: the product of two primes"); the pixel floor, "one pixel is about 2 hundredths of a unit"; compass letters E W N S.
- **Words.** "The Curious Woods" · "Multiply" "Build" "Explore" "Properties" · "Fill" "Continue?" "Clear" "Show numbers" / "Hide numbers" "Save" · "Tap a number along the bottom, then one up the left side. Or drag a rectangle out from either edge." · chips "1" "2" "3" "5" "7" · Build: "Build with primes" "Build by selecting" "Rows & columns" "Multiples" "Diagonals ↗" "Diagonals ↘" · Properties: "Squares" "Pronics" "Powers of 2" "Powers of 3" "Triangular numbers" "Nearly square" · "Hide map" / "Show map", "grid follows zoom" / "grid keeps its step", "axes · shown" / "axes · hidden" · "A small window onto a multiplication map that continues beyond the glass." "rebuild" · Save: "Postcard — a picture to send", "Full sheet — a picture to keep". No How this works.
- Sound: one note per prime, smallest first, 0.18 s apart: 2 C3, 3 E3, 5 G3, 7 B3, 11 C4, 13 E4, 17 G4, 19 B4, panned; 1 is C2. A repeated prime climbs 0, 4, 7, 12 semitones.

#### 11. Glass Multiplication, panel build of 24 August — `prototypes/glass-panel-build-aug24.html` · prototype, not served
Engine: as Glass Multiplication, written for the plane.js of 23 Aug; against today's plane.js it would need cw-number loaded first.
- **0 and 1.** As Glass Multiplication.
- **She makes**, under How this works › Building Numbers: **Multiply** in one stroke (press an edge pane, slide along the axis, move into the field; release fills unity tiles row by row, counting "7 × 5 = 7, 14, …"); **Divide** (tap a number, then a bar snaps to whole units; release restacks; then "Remainder", "Fractions" or "Decimals"); **Make a square** (L-shaped rings 1, 3, 5, 7, then "Leave it" or "Decimals").
- **The screen tells her** all of Glass Multiplication's numbers, a corner readout ("18 = 4 × 4 + 2"), a live label above the finger, "20 ÷ 3 = 6 + 2/3", "√18 ≈ 4.24…   ·   18 ≈ 4.24²", and past the screen's floor "these slices are too thin to show on your screen, so 20/3 = ~6.666…".
- **Words.** "How this works:" "Building Numbers"; "Use these tools to build numbers on the Map"; "Multiply" "Divide" "Make a square" "Explore", each with "the story"; "Choose two numbers. Glass builds their product on the Map." / "Choose a number, then choose what to divide it by." / "Choose a number. Glass makes a square that big." / "Click any number you've built."; "Remainder — the tiles stay as they are", "Fractions — cut each tile by the number of stacks", "Decimals — cut each tile into tenths", "Leave it — the square, and what did not fit", "Decimals — each leftover tile slices into a hundred smaller ones".

#### 12. Multiply, a bench — `outdated-files/experiments-retired-2026-10-16/multiply-bench.html` · retired 16 Oct, still served
Engine: plane.js and cw-number; tiles its own.
- **0 and 1.** 0 opens 56 px in from the left and 56 px up from the bottom; 69.8 px a unit at 1,024 × 768. Endless; zoom 10 to 2,000 px a unit.
- **She makes** tiles: touch the 1 and drag; the corner snaps to the lattice step; on release the far-corner cell of (w, h) and of its twin (h, w) stay, each carrying its product. Tap a tile to see the rectangle that made it. Pan, pinch, wheel.
- **The screen tells her** the lattice numbers (unsigned), each tile's product, and during a drag the width on top and the height on the right in bold.
- **Words.** "Multiply" · "Bench — the stroke, the twin, the tile." · "Touch the 1 and drag." · "Hide duplicates" / "Show duplicates" · "Home" · "Clear" "Undo".

#### 13. Glass Multiplication, July — `outdated-files/glass-multiplication.html` · retired
Engine: its own; a bounded 10 × 10 DOM grid with "0" at the lower-left corner, no zoom.
- **She makes** products by row and column or prime by prime from unity; Fill the Map.
- **Differences from today's:** 5 was green and 7 red (swapped since); panes above the diagonal were mirrored and diagonal panes turned 45°; black lead 4 px; a repeated prime rose an octave and a closing chord sounded; progress kept in localStorage.
- **Words.** "Build" "Explore" "Families" · "Show numbers" · "unity" · "Choose a prime to begin." · "C · Gaudí cobalt", "E · silver-stain gold", "G · copper green", "B · Gaudí ruby" · "Build by row and column" "Start Over" "Fill the Map" · "The stained-glass map is complete."

#### 14. Coordinate Multiplication with Keypad — `_msc/_mscVault/z_archive/keypad_multiplication_4.html` · outside the repo, January
Engine: its own canvas.
- **0 and 1.** The view spans −3 to 15 both ways: 0 lower left, three units in, at (128, 640); 42.7 px a unit. Endless pan; wheel zoom without limit; "Zoom Out" jumps to −20…60.
- **She makes** tiles: tap a first factor on the keypad, then a second; every factor pair of the product gets its tile, with green rectangles from 0 flashing first. Properties colour the tiles; "Fill table with properties" places every tile that has one. (The ribbons the notes describe are never drawn.)
- **The screen tells her** integer axis labels, products in tiles, a panel per number ("Prime Factorization" "2 × 2 × 3 × 3", "Properties", "Appears at positions").
- **Words.** "Number Properties" "Click to minimize" · "Sequences": "Squares" "Pronics" "Triangular" "Fibonacci" · "Factorization": "Primes" "Composites" · "Fill table with properties" "Current table only" "Entire visible plane" · "Active Properties" · "Factors", keys 1–16, "←" "CLR" "+" "−", "12×12" · "Reset View" "Zoom Out" · "i".

#### 15. Horizontal Fraction Stacks — `Documents/Codex/2026-07-19/im/outputs/multiplication-division-prototype.html` · outside the repo, July
Engine: its own SVG (a Codex page). Not in git.
- **0 and 1.** 0 at the lower-left of a bounded positive quarter, 0 to 12 across and 0 to 10 up; 42 px a unit; y up.
- **She makes** a rectangle by dragging a red corner (to 10 × 8), then "Divide N" and a number on the x axis: the tiles restack into that many columns; the leftover shown as remainder, fraction or decimal.
- **The screen tells her** "6 × 2 = 12", "60 ÷ ?", "60 ÷ 7 = 8 4/7", "7 equal columns", "Each leftover square is cut into 7 equal parts.", and a decimal to six places.
- **Words.** "Divide 12" · "Start over" · "Show the leftover as" "Remainder" "Fraction" "Decimal" · "Drag the red dot to make a rectangle." · "Now choose a number on the x-axis."

#### 16. Number Theory Lab (v1, May) — `outdated-files/experiments-retired-2026-10-16/number-theory-v1.html` · retired 16 Oct, still served
Engine: its own. The divide-by-restacking prototype; built 22–24 May (stage 3c, slicing into tenths; then glass tiles with cobalt jitter and no outlines).
- **0 and 1.** **0 at the screen centre**; 60 px a unit; endless; zoom 4 to 600 about the cursor. Numbers on all four arms, unsigned.
- **She makes** rectangles from 0 in any quarter (press an axis number, drag across); select, rotate, diagonal; and division: tap a positive x number, "divide" flies a pile of tiles (Count, default 17) into that many columns, "slice" cuts the leftovers into ten while a piece is still at least a pixel.
- **The screen tells her** axis integers (bold when hovered), each rectangle's sides and area, half the area with the diagonal ("7.5"), the column height ("3.4").
- **Words.** "Count" · "rotate" "diagonal" "close" · "divide" "slice" "divide again". No How this works.

#### 17. Clinks — `cw-deploys/experiments/clinks-triangular.html` · bench · not on the plane
Engine: its own SVG. People sit on a circle; their clinks stack into a staircase of tiles. No 0, no axes.
- **She makes** people arrive and leave (1 to 8).
- **The screen tells her** "1 + 2 + 3 + 4 = 10", "5 people, 10 clinks.", the total on the top tile; "One person. Nobody to clink with."
- **Words.** "someone else arrives" "someone leaves" "start over" "sound off" / "sound on".

### Square

#### 18. Rectangle Subdivision & Continued Fractions — `_CW/artifacts/continued-fraction-rectangle.tsx` · outside the site
Engine: React with its own SVG. Not a coordinate plane: no axes, the rectangle anchored at its top-left corner, y down.
- **She makes** a rectangle by two sliders (Width 2–13, Height 1–8) and peels it: "Next Step" removes the largest squares; the remainder is dashed red.
- **The screen tells her** "8 × 5" in the rectangle before the first step, then "Step N" in each square; "Ratio: 8/5 ≈ 1.6000"; "Shorthand: [1;  1; 1, ...]" (the first separator doubled); the stacked continued fraction; "8.0 ÷ 5.0", "→ 1 square of size 5.0", "→ Remainder: 3.0".
- **Words.** "Rectangle Subdivision & Continued Fractions" · "How it works: Each step removes the largest squares that fit, shown in different colors. The red dashed area is what remains. Click "Next Step" to continue subdividing." · "Width: 8" "Height: 5" "Next Step" "Reset" · "Accumulated Subdivision:" · "Each color represents squares removed in one step. Red dashed = remainder." · "Continued Fraction" "Steps:" "✓ Complete!" · "Try these:" "• 8/5 (Fibonacci: [1; 1, 1, ...])" "• 13/8 (closer to φ)" "• 7/3 (simple: [2; 3, ...])".

#### 19. Continued fraction coordinates — `_CW/artifacts/continued-fraction-coordinates.tsx` · outside the site
Engine: React with its own SVG.
- **0 and 1.** 0 at the lower-left corner of a bounded 0–12 frame; 40 px a unit. Shift+drag zooms into a box; no pan.
- **She makes** a rectangle from 0 to the point she clicks (whole numbers, or tenths with Decimals); "Next" squares off the smaller side, up to ten steps. A tall target spills its squares outside the rectangle (a bug).
- **The screen tells her** axis numbers 0–12; a dashed diagonal from 0 to the target; red convergent dots labelled "1/1", "2/1", "3/2", "8/5"; swatches "5.0² = 25.0"; the stacked continued fraction "= 1.5000"; "Target: (8, 5) = 1.6000".
- **Words.** "Click anywhere on the grid to create a rectangle from (0,0) to your point. Click "Next" to square the smaller side. Shift+drag to zoom into a region." · "Next" "Reset" "Decimals" "Zoom Out" · "Subdivision Steps:" "Convergents:" "1st approximation" … "Exact" · "✓ Complete!".

### Finer

#### 20. Same Glass — `cw-deploys/experiments/same-glass-bench.html` · bench
Engine: its own (it does not load plane.js: the clamp 0.05–10 is too narrow for it, `:391-395`); cw-number; exact BigInt fractions. Two modules written inline to be lifted out later: `CW.resolutionDial`, `CW.axisNumbers`.
- **0 and 1.** 0 is the shared corner of every rectangle; 1 is a 1 m square drawn #fffdf7 with a faint "1". It opens on Near: 128 px a metre at 1,024 × 768, 0 at 12 % in from the left and bottom of the drawing area (316, 676). Endless; zoom 0.0001 to 5,000,000 px a metre, though her own zooming out stops at Whole.
- **She makes** rectangles: drag from inside the 1; drag a free corner to reshape. Fix holds the area: any drag then slides the corner along xy = N, landing only on exact stops, and every stop passed stays. Turning the dial sweeps every stop at the new cut; Every cut sweeps all cuts up to the dial's. A tap on a label plays the tiles.
- **The screen tells her** labels outside each upper-right corner, "9 = 1½ × 6"; in the column "9 = 1/10 × 90 Fixed", "Glass used: 66 1/70 square metres"; the key "Number of Rectangles", a row per cut (1/q and a count), "Total: 53 ways"; whole-number axis numbers on a 1-2-5 ladder.
- **Resolution.** The dial: 1, ½, ⅓, ¼, ⅕, ⅙, 1/7, ⅛, 1/9, 1/10, 1/100, 1/1 000, 1/10 000 m, no words. For 9: 3 ways in metres, 13 in tenths (between 1 and 9 m wide; 27 stops in all), 21 in hundredths, 29 in thousandths (`:386-389`).
- **Words.** "How this works" · "Fix" / "Fixed" · the dial "‹" "›" · "Every cut" · "Number of Rectangles" · "Total: N ways" · "Near" "Whole" "Mirror" · "Join" "Fill" "Color" · "Share" · "Sound" "Clear". Share: "Labels" "Grid lines" "Axes", "name", "add a note...", "Cancel" "OK". How this works has seven ideas: "Making a number" ("Touch the 1 and drag to make a rectangle. Its area is the number. Tap *Fix* to hold it; tap *Fixed* to let go."), "Cutting finer" ("Turn the dial to cut each metre into smaller pieces…"), "Watching the glass", "Counting", "Looking", "Sharing", "Glass".

#### 21. Ruling, a bench — `outdated-files/experiments-retired-2026-10-16/ruling-bench.html` · retired 16 Oct, still served
Engine: plane.js and cw-number; pieces its own.
- **0 and 1.** As Multiply: 0 at 56 px in and up, 69.8 px a unit.
- **She makes** one rectangle at a time from the 1, its corner snapped to the ruling; each axis ruled by a stepper, linked or split; "Stack ↑" / "Stack →" outlines the whole squares already inside, then flies the leftover pieces to complete new ones.
- **The screen tells her** stacked fractions on the sides; in the panel "10/3 × 6/4 = 60/12" and after the stack "60/12 = 5", stacked, unreduced; the answer mark above the composition.
- **Words.** "Ruling" · "Bench — does multiplication care how the grid is ruled?" · "Drag from the 1 to make a rectangle." · "X" "Y" with "‹" "Units" / "Halves" / "Thirds" / "Fourths" / … / "Tenths" / "11ths" / "12ths" … "›" · "Split" / "Link" · "Home" "Clear" · "Stack ↑" "Stack →".

#### 22. Coordinate Plane, Control Panel — `_msc/_mscVault/z_archive/coordinate-plane-control-panel_4.html` · outside the repo, January
Engine: its own, in DOM divs; no canvas.
- **0 and 1.** 0 at the window's centre on open; 50 px a unit (slider 10–200); the origin sliders move 0 anywhere (presets Centered 50 %/50 %, Multiplication and Quadrant I 15 %/85 %, Timeline 10 %/50 %). No pan; the plane is the window.
- **She makes** nothing that lasts: a click drops a dot for two seconds, snapped to the chosen resolution.
- **The screen tells her** integer labels both ways, negatives with a hyphen ("-1" … "-10"); "Clicked: (-1.3, 0.6) Snapped to grid"; "Origin: (512px, 384px) / Scale: 50 px/unit / Viewport: x: [-13, 13], y: [-10, 10]". (Halves round wrong in the readout: 2.5 reads "3".)
- **Words.** "Coordinate Plane Controls" · "Position Presets" "Centered" "Multiplication" "Timeline" "Quadrant I" · "Origin Position" "X: 50%" "Y: 50%" · "Scale & Zoom" "Pixels per unit: 50px" "Zoom Out" "Normal" "Zoom In" "Detail" · "Snap Resolution" "Integers" "Halves" "Tenths" "Hundredths" "No Snap" "Snap threshold: 15px" · "Visual Options" "Grid" "Labels" "Axes" · "Click Information" "Click on the plane to see coordinates..." · "Current Settings".

### Light up

#### 23. The fog map — `cw-deploys/experiments/fog-map.html` · bench
Engine: its own per-pixel renderer.
- **0 and 1.** **There is no 0**: panes start at 1, and pane (1, 1) opens at the bottom-left corner. 6 device px a pane; zoom 0.05 to 160; pan clamped just short of 1 and at a million.
- **She makes** nothing; drag and scroll; hover reads a pane.
- **The screen tells her** axis numbers on a 1-2-5 ladder, ungrouped; "290 318 = 2 · 7 · 89 · 233 — largest prime 233"; "far corner 1 510 × 1 133 = 1 710 830".
- **Words.** "the fog map" · "every pane shaded by its largest prime — white is 2, black arrives at the 256th prime. drag and scroll."

#### 24. Prime Glass — `outdated-files/experiments-retired-2026-10-16/prime-glass.html` · retired 16 Oct, still served
Engine: its own. A fixed 12 × 12 table, 0 at its lower-left corner, no zoom.
- **She makes** nothing; she chooses a view.
- **The screen tells her** "the 12 × 12 table"; in the trio and ladder views each numeral and its factors ("2 × 3").
- **Words.** "Prime Glass" · "Stripes ordered smallest prime to largest, so a pane's shape is its factorisation. The question that matters: with colour off, is the table still readable?" · "workshop": "Chartres" "Shore" "Ember" "Signal" · "colour": "on" "monochrome" · "second channel — what carries meaning when colour cannot": "order only" "order + width" "order + divisions" · "show": "the table" "6 · 10 · 14" "2 · 4 · 8 · 16" · "The test".

#### 25. Fills and Light — `outdated-files/experiments-retired-2026-10-16/fills-and-light.html` · retired 16 Oct, still served
Engine: its own OKLCH code (Glass Multiplication copied it). A fixed 12 × 12 table, no zoom.
- **She makes** a selection: a click sends a pane to the lit palette; sets send a family.
- **The screen tells her** "squares lit · the rest unlit"; hex pairs; "weakest came separation: 52 luminance, against the resting 2 — clear".
- **Words.** "Fills and Light" · "Two declared palettes — a resting one and a lit one. Nothing is degraded to make anything else stand out." · workshops "As the lab ships" "Signal" "Ember" and the fifteen palettes.json names · "rotate which colour is which prime →" · "nothing" "powers of 2" "multiples of 3" "squares" "primes" · "stays at rest" "light goes out" "fades (old)" · "striations + seeds" "striations" "flat" · "pieces and panes" "panes only" "shared lattice" · "let the light move" · "copy the twelve as JSON".

#### 26. Canvas Panes, a load test — `outdated-files/experiments-retired-2026-10-16/canvas-panes.html` · retired 16 Oct, still served
Engine: its own. N × N panes of prime glass; 0 lower left of the block; zoom 4 to 400 px a unit.
- **She makes** nothing; drag pans, wheel zooms; the buttons pick N and detail.
- **The screen tells her** draw-time statistics only.
- **Words.** "Canvas Panes" · "Can canvas carry leaded panes of layered glass at 60fps while panning and zooming?" · "panes" "10×10" "16×16" "24×24" "32×32" · "glass detail" "full" "flat" "came only" · "measure" "auto-stress" "reset".

### Powers

#### 27. Powers in Glass, sketch 06 — `CWVault/Archive/Older-Versions/Sketch-Powers-in-Glass-06.html` · sketch, not served
Engine: its own (a sketch file with no page standard; light and dark themes).
- **0 and 1.** 0 is the corner every rectangle grows from; b⁰ = 1 is the 1 × 1 square, gold under Paint by power. bⁿ is a square for even n and two squares side by side for odd n. It opens on 2ⁿ from −6 to 6 in four quarters, fitted, so **0 at the board's centre**; "one" quarter re-fits with 0 near the lower left. Endless; zoom unclamped.
- **She makes** the choice of base (2, 3, 5, 10, 3⁄2, 4⁄3, 1⁄2, 2⁄3), from and to (−16 to 16), how odd powers lie, whole or half steps, one, two or four quarters, up to four powers at once, lines from 0 through the corners; she paints a piece by tapping a swatch, then the piece.
- **The screen tells her** labels at each corner of the active power, upper-right quarter only: "2³ = 8", "2⁻⁶ = " with 1 over 64 stacked; "This piece is 2³ = 8 m²."; "The smallest piece is … . On the screen as it is now, it covers about N pixels." / "…it is smaller than one pixel." The grid has no axis numbers.
- **Words.** "Powers in Glass" · "Every power of a number, drawn as a rectangle from the corner at 0. Where rectangles meet, there is lead. Tap a colour, then tap the glass. Drag to move the board; pinch or scroll to zoom." · "Powers": "2ⁿ  from -6 to 6, lying down", "Add another power", "Take this one off" · "Powers of" · "From and to": "from" "−" "+" "to" "−" "+" · "Odd powers lie": "lying down" "standing up" "both ways" · "Steps": "whole" "halves" · "Quarters of the plane": "one" "two" "four" · "Lines from 0 through the corners": "upper right" "upper left" "lower left" "lower right" · "Colour": "Paint by power" "Paint by overlap" "Clear all the glass" · "View": "Numbers" "Coloured came" "Came only" "Glass only" "Reset view" "Start over" · "Tap a piece of glass to colour it, and its size appears here." · "Nothing but the 1. Raise *to* and the powers grow out of it."
- **Across the six sketches:** 01 had bases 2, 3, 3⁄2, 4⁄3, 10 and a one-line fraction "2⁻⁶ = 1⁄64"; 02 added Start over; 03 stacked the fractions; 04 added Coloured came and Came only, bases 5, 1⁄2, 2⁄3, and four powers; 05 added the lines from 0 through the corners; 06 shows the layer's colour bar when a ray is on. All six open on 2ⁿ from −6 to 6, four quarters, painted by power.

#### 28. Planetary Scale Explorer — `_CW/artifacts/planetary-scale-fixed-overlap.html` · outside the site
Engine: its own CSS discs. **On the plane only in words**: "You can put 0 anywhere you like. That just says where you want to start." and "Let's put 0 at Earth's center and 1 at its surface." The grid it promises is never drawn ("Skip the detailed construction for now"). Sizes do obey the unit: Earth 48 px across, radius 1. (`planetary-visual-test.html` beside it is a debug page, not to scale; no card.)
- **She makes** planets appear by name, nested round the Earth at true size; the Sun shrinks the box.
- **The screen tells her** "Coordinate Scale: / 1 unit = Earth radius / Grid: -12 to +12 / Click planets to explore!" and one sentence per planet.
- **Words.** "Jupiter" "Saturn" "Uranus" "Neptune" "Venus" "Mars" "Mercury" "☀️ Sun" "Clear" · "Starting coordinate plane construction...".

### Measure

#### 29. Beads Around a Circle — `cw-deploys/experiments/pi-beads.html` · bench
Engine: its own. The May original is `~/Downloads/bead-counter.html` (never in git), the same page with a raw slider.
- **0 and 1.** Bead units, not 0 and 1: the centre bead at the screen centre; 6.45 px a bead at d = 101. A faint unit grid only past 14 px a bead, unnumbered. Endless pan; zoom 0.2 to 8 about the circle's centre.
- **She makes** a diameter (stops 11 … 2 007) and counts round.
- **The screen tells her** diameter, the count rising, "circumference ÷ diameter" to four places, and a history. **Note:** the ratio divides by the beads on the diameter, so d = 101 gives 314 ÷ 101 = 3.1089, not 3.14.
- **Words.** "how many beads fit around" "a circle?" · "Beads" "diameter" "count around" "recenter" · "What we found" "diameter" "circumference" "circumference ÷ diameter" · "Past measurements" "Nothing measured yet." "clear all" · "drag any card to move it" · "scroll to zoom · drag canvas to pan".

#### 30. Pull a bead — `cw-deploys/experiments/bead-string.html` · bench · not on the plane
Engine: its own physics. A 1,000 × 600 frame, no numbers, y down.
- **She makes** a pluck: drag a bead and let go; a tap pins or frees it.
- **The screen tells her** "moving for 4.4 s", "settled after …", "about N Hz · run N times faster", "×1.00".
- **Words.** "Pull a bead" · "Drag any bead and let go. Tap a bead without dragging to pin it or set it free. The copper rings are pins." · "Tension" "Friction" "Beads" "Listen" "Pitch" "Slow motion" "Show the pulls" "Trace" "Gravity" "Start again".

### Walk

#### 31. Random Walk to Bell Curve — `_CW/artifacts/random-walk-final.html` · outside the site
Engine: its own DOM. The two earlier versions: `random-walk-coins.html` (−20 to 20, 40 coins, labels at −20, 0, 20 only) and `random-walk-200-coins.html` (31 places, 100/200 coins, no bias).
- **0 and 1.** A number line −15 to 15 with 0 at its centre; 20 px a step; the vertical is a coin count. Bounded.
- **She makes** a walk: one coin, 100 or 200; "Start Walk", "Single Step", "Reset", a speed, a bias slider.
- **The screen tells her** "-15" "-10" "-5" "0" "5" "10" "15" under the line, counts 20 to 200 up the sides, "Step: 60", "Peak: -2", the coins at each edge.
- **Words.** "Random Walk to Bell Curve" · "Watch randomness create the normal distribution" · "Single Coin" "100 Coins" "200 Coins" · "Start Walk" "Single Step" "Reset" "Speed: Normal" · "50% ← Bias → 50%" · "Single Coin Random Walk" / "A single coin starts at the center and randomly moves left or right. Each step is completely random - like flipping a coin. Watch how long it takes to reach the edge!".

### Found and left out

- Not on a plane with 0 and 1: `cursor-modes.html` and `proto-cursor-mar16.html` (cursor studies; the vocabulary page has points named 0 and 1 in its data but never draws them), `prototypes/star-in-a-mirror.html` (a star road traced through a mirror), `trace.html`, `join-bench-2026-10-07.html` (the deep-time join), `Sketch-Earth-in-Squares-01.html` (time in squares), `prime-tones.html` (sound), `planetary-visual-test.html`.
- In git only: `the-glass-rose.html` (5–8 Oct; became Glass 900 years ago, same engine); `glass-multiplication-v2.html` (27 Jul; renamed to today's `active/glass-multiplication.html` on 1 Aug); `continued-fractions-story.html` (Nov 2025 to Mar 2026; a scroll story with a decorative unnumbered grid).
- Never anywhere: `pi-counter-glass.html`. Outside the repo only: `bead-counter.html` (Downloads), `multiplication-division-prototype.html` (Documents/Codex), both carded or named above.
- `tools/glass-states/glass-states.html` is the test harness for glass.js, not a tool.

---

## The ten disagreements, tool by tool

Columns are the harvest's ten: **1** negatives · **2** where 0 sits as it opens · **3** earned or given · **4** resolution and zoom · **5** what colour means · **6** came · **7** the paper · **8** which way is up in the code · **9** × and = · **10** big numbers. "Hyphen" means the ordinary "-"; "true minus" means "−" (U+2212).

| Tool | 1 Negatives | 2 Where 0 sits | 3 Earned or given | 4 Resolution, zoom | 5 Colour | 6 Came | 7 Paper | 8 Up | 9 × and = | 10 Big numbers |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 Glass 900 years ago | Yes, true minus on built axis points: "−1", "−3/2". Draw 0–1, then a circle on 0 through 1. Signed code | ½ unit left of centre; ½ at the centre | Earned: 0 and 1, then each number as its point is built; no grid | No control; zoom only looks | Free; Chartres first, three Gaudí (palettes.json) | #777777, 2 px, slider 0.5–6; fixed colour; never hidden; glass opaque | #f4f1e8 | Up | "≈"; "× 10ⁿ" after a save; no = | Axis p/q with slash; readouts space-grouped |
| 2 Glass Geometry | None; grid unsigned in four directions; signed code | ½ unit left of centre | Grid given; with map hidden, numbers earned | Finer 1 → ½ → 1/10; zoom only looks | Free; Chartres | #777777, 2 px, laid by her on edges; fixed colour; opaque | #f4f1e8 | Up | Only "× 10ⁿ" after a save | Space-grouped; pixel floor in words |
| 3 Glass module bench | None | ½ unit left of box centre | Grid given | Finer; zoom only looks | Free; Chartres and Gaudí | #777777, 2 px; opaque | #f4f1e8 | Up | Only "× 10ⁿ" | Space-grouped |
| 4 Construct Coordinates | Yes, hyphen "-1", all numbers at the very end | Just left of and below centre | Earned: everything built before her, numbers last | Tenths subgrid past 150 px, to look at; zoom 22–260 | Fixed: ink, blue arcs, copper points | None | #f4f1e8 | Up | None | Plain digits |
| 5 Construct Coordinates 2 | Yes, hyphen "-1" as each point appears; fractions never signed (½ at (−2, 1)) | As v1 | Earned: numbers with their points; fractions on a tap | As v1 | Fixed, plus copper for fractions | None | #f4f1e8 | Up | None | Plain digits; stacked fractions |
| 6 Glass 1: Circles (retired) | None | ½ unit left of centre | Earned, and only 0 and 1 ever | None in its day | Free | #777777, 2 px; opaque | #f4f1e8 | Up | Only "× 10ⁿ" | Space-grouped |
| 7 Geometry v1 (retired) | None; "always positive" in the code | ½ unit left of centre | Earned on axis points | None; zoom only looks | Free; Chartres, Gaudí | #777777, 2 px, only with the lead swatch on, off at first; opaque | #f4f1e8 | **Down** | None | Plain |
| 8 Wright Window | None; counts outward unsigned four ways | Frame's lower-left corner | Grid given | Finer 1 → ½ → 1/10 sets where lines land; zoom only looks | Free; Chartres | #777777, 2 px; fixed colour; opaque | #f4f1e8 | Up | "= 100"; "by", not × | Exact, or "≈" to 2 places |
| 9 Stained Glass Lines (retired) | None | Frame's lower-left; no numeral | Nothing numbered | None; frame sizes snap to tenths | Free; Chartres | #777777, 2 px; lines outside the frame faint; opaque | #f4f1e8 | Up | Only "× 10ⁿ" | Exact |
| 10 Glass Multiplication | None; diagonal labels unsigned | Lower-left of the glass | Grid and edge numerals given; glass earned | No control; zoom changes detail only | Fixed by primes: 2 #1a4a9a, 3 #c8a800, 5 #a83018, 7 #4a8a30, 11 #6b2ea8, 13 #c26a10, 17 and 19 clear | Inner #919191 1 px, frame #626262 1.5 px; fixed; opaque | #f4f1e8 | Up | "5 × 7 = 35" | Pane numerals space-grouped; product box not; superscript powers |
| 11 Panel build, 24 Aug | None; the bar stops at 0 | As 10 | As 10 | **Zoom decides what can be made**: decimals only while a slice is 0.25 px or more | Primes; tiles unity white | As 10; tile came over 4 px | #f4f1e8 | Up | ×, =, ÷, √, ≈ | Slash fractions; toFixed; "…" for no end |
| 12 Multiply bench (retired) | None | 56 px in, 56 px up | Grid given; each product earned | **Resolution is zoom**: step 5, 1, ½, 1/10, 1/20 by px a unit | Rule: squares white, others grey | #546A80 at .3, 1 px; the drag see-through | #f4f1e8 | Up | None | Exact decimals |
| 13 Glass Mult. July (retired) | Only a hover tooltip, "side difference -9" | Lower-left of the 10 × 10 | Given | None | Primes, 5 green and 7 red | Black #090b0f, 4 px | #f4f1e8 | Down | "3 × 4 = 12" | Plain |
| 14 Keypad (outside) | Yes, hyphen "-1" "-2" "-3" on the axes as it opens | Lower-left, 3 units in | Grid given; tiles earned | None; whole numbers; zoom only looks | Both: prime keys; properties reuse prime hexes | None; tiles abut | #FFFFE7 | Up | "2 × 2 × 3", "12×12"; no = | Plain |
| 15 Horizontal Fraction Stacks (outside) | None | Lower-left corner | Grid given | None | Fixed: blue tiles, orange leftovers | Thin blue tile edges | White | Up | "6 × 2 = 12", "60 ÷ 7 = 8 4/7" | Slash mixed numbers; 6 decimal places |
| 16 Number Theory Lab v1 (retired) | None; four arms unsigned | **Screen centre** | Given | None; zoom limits slicing (hundredths need 100 px a unit) | Rule: all cobalt, jittered | None since 24 May; tiles see-through at .82 | #f4f1e8 | Up | None | **Commas** left of the point, thin spaces right |
| 17 Clinks | None | No 0 | Earned | None | Fixed per person | Faint 1 px | #f4f1e8 | Down | "1 + 2 + 3 + 4 = 10" | Plain |
| 18 CF rectangle (outside) | None | No plane | Numbers in the side panel | None | Fixed by step | #374151 2 px; squares at .85, see-through | #f9fafb, white | Down | "8 × 5", "÷", "≈", "=" | toFixed |
| 19 CF coordinates (outside) | None | Lower-left corner | Grid given; convergents earned | "Decimals": 1 or 1/10; zoom only looks | Fixed by step | #374151 1 px; squares at .7, see-through | #f9fafb, white | Up | "5.0×5.0", "5.0² = 25.0" | toFixed(4); "..." when it repeats |
| 20 Same Glass | None; Mirror fills four quarters, numbered unsigned; signed code | 12 % in from left and bottom | Axes, numbers, cut grid given; rectangles made | **Dial**, 1 to 1/10 000; zoom only looks | Both: each cut its own lead colour; Color recolours a cut | 2 px at .55 in the cut's colour; **colourable, hidable (Fill), outlines optional; glass see-through (.035)** | #f4f1e8 | Up | "9 = 1½ × 6" | Space-grouped; long fractions fold "and a fraction N digits long" |
| 21 Ruling (retired) | None | 56 px in, 56 px up | Grid given; fractions earned | **Stepper per axis**, Units to Tenths and on; zoom only sets the finest | One white glass | #546A80 at .3, 1 px; seams 2 px; opaque | #f4f1e8 | Up | "×", "=" in the panel | Stacked, unreduced |
| 22 Control Panel (outside) | Yes, hyphen "-1" … "-10" as it opens; "(-1.3, 0.6)" | Window centre (movable) | Given | **Snap** Integers, Halves, Tenths, Hundredths, No Snap, apart from zoom | No meaning | None | #F8F8F0 | Up | None | toFixed |
| 23 Fog map | None; no 0 at all | Pane 1 at the bottom-left corner | Given | None; zoom only looks | Rule: grey by largest prime | None | #f4f1e8 | Up | "1 510 × 1 133 = 1 710 830" | **Thin spaces**; "2^3", "·" |
| 24 Prime Glass (retired) | None | Lower-left of the table | Given | None | Rule, with a choice of workshop or monochrome | #6c6b62, 2 px; frame 4 px | #f4f1e8 | Down | "12 × 12", "2 × 3" | Plain |
| 25 Fills and Light (retired) | Only a slider readout, "-12" | Lower-left | Given | None | Rule; resting and lit palettes | Grey, 1 and 1.5 px, adjustable; "panes only" | #f4f1e8 | Down | None | toFixed |
| 26 Canvas Panes (retired) | None | Lower-left of the block | Given | None | Rule | #6c6b62, 2 and 4 px; "came only" | #f4f1e8 | Up | "16×16" | toFixed |
| 27 Powers in Glass | Yes: exponents "2⁻⁶" (superscript minus) as it opens, down to 2⁻¹⁶; "from -6 to 6" with a hyphen | **Board centre** (four quarters) | Given: the staircase is painted | "Steps" whole or halves; zoom only looks, unclamped | Both: 12 swatches; Paint by power, by overlap | #2e3033, 3.4 px; **"Coloured came"**; "Came only"; outlines never optional; opaque | #f3f2ec page, #f8f7f2 board | Up | "2³ = 8"; no × | **Thin spaces, alternate groups tinted** |
| 28 Planetary Scale (outside) | "Grid: -12 to +12" | Box centre | Told, not built | None | Fixed per planet | None | #0a0a0a | n/a | "1 unit = Earth radius" | Commas in the text |
| 29 Beads Around a Circle | None | Centre bead at screen centre | Beads appear as counted | Diameter stops; zoom only looks | Fixed: grey, copper | None | #f4f1e8 | Up | "÷" | Plain; 4 places |
| 30 Pull a bead | None | No 0 | n/a | None | Fixed | n/a | #f4f1e8, stage #f8f6ef | Down | "×1.00" | toFixed |
| 31 Random walk (outside) | Yes, hyphen "-15" "-10" "-5", "Peak: -2" | Centre of the line | Given | None | Random, no meaning | None | #FFFFE7 | Up | None | Plain |

**What the table says, briefly.** Among the tools on the site and in the vault, a minus sign appears in four: Glass 900 years ago (true minus, on the axis), both Construct Coordinates benches (hyphen), and Powers in Glass (superscript minus on exponents). The January pages and the random walk, outside the site, show signed numbers from the start. Every other glass board and every plane.js page counts outward without signs, and all of them are signed underneath. 0 opens in five kinds of place: the centre (Number Theory Lab, Powers, the control panel), ½ unit left of centre (every glass.js seed board), a frame or table corner (Wright, Multiply, Ruling, Glass Multiplication, the CF artifacts, the keypad), 12 % in (Same Glass), and nowhere (the fog map starts at 1). Resolution is a separate control in Same Glass (dial), Ruling (stepper), the glass grids (Finer), the control panel (snap) and Powers (steps); it is zoom itself in the Multiply bench, and zoom limits it in the panel build and the Number Theory Lab. The paper is #f4f1e8 nearly everywhere on the site; #FFFFE7 survives only in the January keypad and the random walk; Powers is a shade off at #f3f2ec / #f8f7f2. In the code y is up everywhere that stands on plane.js.

---

## Happy accidents

**The three Michael named in Same Glass on 9 November.**

- **Outlines optional.** The word "Fill" (with its box) skips the outlines altogether: "Fill means no outline (Michael, 15 Oct)" (`same-glass-bench.html:1167`). A dot in the key hides one cut's outlines.
- **See-through glass.** Each rectangle is laid at 0.035 with the multiply blend (`:459`, `:1151-1164`), so where they stack near the axes the glass goes darkest. The comments still say "half see-through"; the number is 0.035.
- **The line through the upper-right corners as the steps get finer.** No code draws it. Each rectangle draws only its two edges off the axes, its top and its right side, and both end at its corner, which lies on xy = N. As the cuts get finer, those ends crowd into a staircase whose outer corners sit on the curve, and the labels, placed at the corners, trace it again (`:903-930`, `:1005`). Join, when on, draws straight chords between neighbours, "never the curve xy = N itself" (`:933`). Powers in Glass draws its lines through the corners on purpose ("Lines from 0 through the corners"); here the line arrives by itself.

**Others found.**

- **Halves fall out of compass work** (Glass 900 years ago). The Gothic window demo writes −2, −3/2, −1, 0, 1/2, 1, 3/2, 2, 3, 7/2, 4 along the axis, all earned by circles (picture: `glass-900-years-ago-axis-detail.png`). Numbers appear on axis points even where no axis line is drawn.
- **½ at the centre is old.** Every glass.js board with seeds has had it, because the seeds sit at −100 and 100 about a view centred on world 0. Revision 7 made it a span; it was there before.
- **The column as a membrane** (Glass Geometry, Wright, Glass Multiplication): the plane and its lines run on behind a translucent column. On Glass 900 years ago the column is opaque and the lines reappear past it.
- **The margin is still counted** (Wright): outside the frame the numbers carry on outward, positive, in all four directions.
- **"= 100"** (Wright): the colour areas and the empty panes add up under the board, an equation she never wrote.
- **A tile keeps the size it was made at** (Multiply bench): a tenths tile stays small when she zooms out, so each tile records its own resolution. The faint twin shows 5 × 7 and 7 × 5 without a word, and the see-through drag lets the products underneath show.
- **Wholes already there** (Ruling): the restack first outlines the whole squares already inside the rectangle, then makes the rest. Repeating the same stack speeds it up.
- **The smallest-prime map** (Glass Multiplication): below 18 px a pane, each pane shows only its smallest prime's colour; zoomed out, the map becomes the mirror of the fog map, which is the largest prime's. "rebuild" draws a compass circle of radius 1 on every whole number of both axes.
- **Two numbers sound alike** (Glass Multiplication): the climbing arc makes 4 (C, E) sound like 6 (C, E), and 8 like 30; only the pan tells them apart.
- **Dividing by zero is handled by the shape** (panel build): the bar at 0 leaves the rectangle whole and reads "18/0". **Make a square has no Fractions choice**, the place the harvest says √2 lives.
- **The grid stands in for came** (Number Theory Lab): the cobalt tiles are see-through at 0.82 with no outlines since 24 May, so the grid lines read as lead. Labels cling to the edge when an axis leaves the screen. The pile in rows of ten reads as place value.
- **One tap, a lattice of halves** (Construct Coordinates 2): carrying a fraction leaves its multiples on both axes, both ways. The words "x axis" and "y axis" slide along their axes to the nearest clear spot.
- **The hyperbola of tiles** (keypad): every factor pair gets its tile, so one product lays its tiles along xy = n; equal-area rectangles flash together from 0.
- **Snap finer than the grid** (control panel): she can snap to tenths on a grid drawn in whole numbers.
- **Convergents land as lattice points** (CF coordinates): 1/1, 2/1, 3/2, 8/5 close on the diagonal from both sides.
- **Paint by overlap** (Powers) bands the window by how deep the glass is stacked.
- **A comb, not a bell** (random walk): all coins step ±1 together, so after N steps only places of N's parity are filled.
- **Countable primes** (Prime Glass): "order + divisions" cuts each piece into as many parts as its prime, so a 7-piece has seven.
- **The closing gap** (Beads Around a Circle) is drawn as a copper arc.

---

## The same thing done differently

- **The colouring tap.** Seven ways. Glass 900 years ago: choose a colour, the piece under the pointer wears a copper outline, press–slide–release colours it. Glass Geometry: lay lead on edges by tapping them; when lead encloses a shape it turns to glass; then tap glass to recolour. The circles board (module bench, the retired Circles page): tap inside a shape. Wright: tap a pane; the first chip takes glass away. The straightedge board: tap a pane, or drag across panes for one sheet with lead round the outside only. Geometry v1: close a loop of lit segments and it fills; tap a fill with a swatch to repaint, "empty" to dissolve. Powers: tap a swatch, then a piece. Same Glass and the multiplication tools have no colouring tap: the colour comes from a rule (the cut, the prime), and Same Glass's Color recolours a whole cut from the key.
- **The frame.** Wright: copper handles outside each side, corner and centre, only before the first line; "Lock"; 1 to 20 m. The straightedge board: drag a side before the first line; tenths. Glass 900 years ago: no frame; the view frames a span. Same Glass: no frame; "Near" and "Whole" frame the view. Fixed tables: the July Glass Multiplication (10 × 10), Prime Glass and Fills and Light (12 × 12), CF coordinates (0 to 12). Powers fits the view to the powers drawn.
- **Numbering the axes.** Seven ways. (a) plane.js's lattice, given, unsigned in four directions, on a 1-5-10 ladder, a lone "0" at the corner: Glass Geometry, Wright, the module bench, Glass Multiplication, Multiply, Ruling. (b) Theophilus: earned on built points, signed with a true minus, halves as p/q. (c) Glass Geometry with the map hidden, and Geometry v1: earned, whole numbers only, unsigned. (d) Construct Coordinates: built in front of her, signed with a hyphen, at the end (v1) or with each point (v2). (e) Same Glass: its own `CW.axisNumbers`, whole numbers on a 1-2-5 ladder. (f) Number Theory Lab: its own, unsigned, clinging to the edge. (g) The January pages and the random walk: signed integers from `toString`. The fog map starts at 1; Powers has no numbers on its grid.
- **Full screen.** glass.js has its own "Full screen" on every glass board. `cw-fullscreen.js` exists as a shared one but only the Earth bench uses it. The straightedge board asked for full screen on the first touch. Nothing else has it.
- **Undo.** A tap on open ground (Glass 900 years ago, Glass Geometry, the circles board, Geometry v1, the Number Theory Lab for its last rectangle). An "Undo" word (Glass 900 years ago as well, Wright, the module bench's left box, the straightedge board, the Multiply bench). None: Same Glass ("Clear"), Ruling, Glass Multiplication ("Clear"), Powers ("Start over"), the benches that only show.
- **Save and share.** glass.js: Save as a construction file or a picture, Open, New, Share as a postcard; Glass Geometry asks through a choice panel, Glass 900 years ago through "Save First?". Same Glass: Share rebuilt from Geometry's postcard (dark mat #2a2620, 1,200 px wide), no save. Glass Multiplication: "Postcard — a picture to send", "Full sheet — a picture to keep", with its own PNG patch. Geometry v1: saved to the browser with a thumbnail; Share a stub. The July Glass Multiplication kept her progress in the browser. Everything else saves nothing.
- **Zoom.** The wheel: ×1.1 a notch about the view's centre (glass.js, Glass Multiplication), or exp(−0.0015 × delta) about the pointer (Multiply, Ruling, the fog map, the Number Theory Lab). Pinch: plane.js declares a gentler gain (0.65) and says glass.js reads it; glass.js uses the plain ratio of finger distances. Limits: 10 to 2,000 px a unit (plane.js), 0.0001 to 5,000,000 px a metre (Same Glass), 4 to 600 (Number Theory Lab), 22 to 260 (Construct Coordinates), none (Powers, the keypad).
- **Writing a fraction.** Stacked by cw-number (Ruling, Construct Coordinates 2, Same Glass) or by its own code (Powers); with a slash (Glass 900 years ago's axis, the panel build "2/3", Horizontal Fraction Stacks "8 4/7", the CF artifacts "8/5"); as a superscript power (Powers, "2⁻⁶").
- **The prime colours.** Glass Multiplication, the canvas benches and Fills and Light agree: 2 #1a4a9a, 3 #c8a800, 5 #a83018, 7 #4a8a30, 11 #6b2ea8, 13 #c26a10. The July version had 5 green and 7 red. Prime Glass's Chartres workshop is darker (2 #123875, 3 #b8960a). The keypad's are another set: 2 #003153, 3 #BE622F, 5 #8A3B46, 7 #3A5C44, 11 #546A80, 13 #5F1A70. The fog map has none, only grey.
- **The unity pane, 1.** White to pale blue (Glass Multiplication, Multiply, Ruling); cream (July); #d8d2c4 (Canvas Panes, Prime Glass); #e6e0d2 (Fills and Light); #fffdf7 (Same Glass); gold (Powers, Paint by power).

---

## What plane.js and glass.js already share, and what each page still does on its own

**What plane.js gives every page that loads it** (Glass Geometry, Glass 900 years ago, the module bench, Wright, Glass Multiplication, and the retired Multiply and Ruling benches):

- One place that says where she is looking and how close: the point under the centre of the screen, and how many pixels a unit is.
- The turn from the plane to the screen and back, with y up. Nowhere else knows about the flip.
- One zoom limit: 10 to 2,000 pixels a unit.
- The size of a unit (200 inside the code), and where 0 is.
- The ambient grid: lines that thin out as she zooms, on a 1, 5, 10 ladder; it can follow zoom, be frozen, or be fixed at a resolution (Finer uses this). Its numbers count outward from 0 in all four directions without signs, with one "0" at the corner.
- A pixel-floor measure. Nothing calls it; glass.js and Glass Multiplication each write their own sentence.

**What cw-number gives** (every glass board, Glass Multiplication, Same Glass, Construct Coordinates 2, Multiply, Ruling): whole numbers with an ordinary space every three digits (its own comment says a thin space was meant, and that changing it is a design decision); exact decimals with trailing zeros trimmed; fractions stacked, never reduced; the minus as a hyphen; × and = set apart in a quieter style. Digits after the point are never grouped.

**What cw-panel gives**: the floating window with "close" that drags; the choice panel (word — line); words that fade away rather than grey out.

**What glass.js gives every glass board** (on top of plane.js): seeds, lines, circles and their crossings; glass, lead, the palettes from `palettes.json` and the lead slider; the column with How this works and its boxes; Full screen; Save, Open, New; Share as a postcard; the demos and the replay panel (|← ← → →|, Play, duration); the operation log, undo, and replay; the home view; the measuring readouts (radius, area, width, length); Finer. The Wright board adds rectangles cut by dragging, and the totals under the board.

**What each page still does on its own:**

- Glass Multiplication: its panes and prime pieces, the cames, the sound, the keyboard, its wheel and pinch, the pixel-floor line, the compass letters, its Save. It stands on plane.js only for the view and the grid.
- Same Glass: everything. It does not load plane.js (the zoom limit is too narrow for it), so it has its own view, pan and pinch, its own axis numbers, its own resolution dial, its own How this works window, its own palette window and its own Share.
- Construct Coordinates, both: their own grid, their own clock and step log, their own zoom; no pan in v1.
- Powers in Glass: its own panes and lead, its own colouring tap, its own pan and zoom, its own way of writing numbers (thin spaces, tinted groups, superscript exponents).
- The fog map: its own pixel renderer, axis numbers and number writing (the only page using thin spaces through the browser's own formatter).
- The Multiply and Ruling benches: their own tiles and pieces, wheel, pinch, home view and undo, on plane.js's view and grid.
- The retired and outside pages (Geometry v1, the Number Theory Lab, the July Glass Multiplication, Prime Glass, Fills and Light, Canvas Panes, the keypad, the control panel, the two React artifacts, Horizontal Fraction Stacks, the random walk, the planets): entirely their own.
- The panel build of 24 August carries its own windows (on Geometry's pattern) and stories inside the page; it was written for the plane.js of 23 August and would need cw-number loaded first to run on today's.

**Small things the reading turned up** (not changed; for whoever next touches these files):

- plane.js says glass.js reads its pinch gain; glass.js does not.
- glass.js says no page mounts the circles board; the module bench does.
- The comments at the top of the Wright page and of Glass 900 years ago describe mounts and demos that are gone.
- Construct Coordinates v1 has no tab icon (the page standard).
- Beads Around a Circle divides by the beads on the diameter, so 101 across gives 3.1089.
- The control panel reads 2.5 as "3" at Halves; the keypad's ribbons are never drawn; Fills and Light opens with its state not matching its sliders.

---

## Checksums

Taken after the page was checked from Finder.

- `Survey-Plane-Tools-01/index.html`: `f28909a90bbdd3a41e13166c8f4d998f126d221ac8e65b031fcd2da3c85ceb4c`
- `Report-Survey-Plane-Tools-01.md`, its first 406 lines (everything above this list): `51028852c97ed0b53675c3d4d99d151c87b86cd7abcb02a737e8e33595ce4753`

To check the report: `head -n 406 Report-Survey-Plane-Tools-01.md | shasum -a 256`.
