---
status: Draft 2, 9 Nov 2026, for Michael to read and rule. The two halves of the plane survey folded into one page. The ideas come from Harvest-Plane-01.md (Michael's notes in _msc, the CW vault, the project docs and project memory). The tools come from Claude Code's Report-Survey-Plane-Tools-01.md, read from the code and photographed. Where the two disagreed, the code wins on what a tool does, and this draft says so. Read only; nothing changed anywhere.
role: Every idea and every tool that puts 0 and 1 on a surface and measures from them, grouped by the panel each would be. Then the ten questions about the plane itself: what the ideas say, what the code does, what's already settled and what needs ruling.
related: Harvest-Plane-01.md (draft 1, ideas only), Report-Survey-Plane-Tools-01.md and Survey-Plane-Tools-01/index.html (the tools, side by side, with pictures), Ruling-Labs-and-the-Plane.md, Inventory-Glass-Stories.md, Series-Glass-Geometry.md
supersedes: Harvest-Plane-01.md
---

# The plane where 0 and 1 come first

*Put down 0, put down 1, and measure everything from them.* Everything here does that.

Each panel below has two parts. **Ideas** are what you've said or written over two years, three lines each. **Tools** are what's actually built, with what the code does. To see the tools, open `Survey-Plane-Tools-01/index.html` in the vault: 31 tools, two pictures each, in the same groups as this page.

The last section, **The ten questions**, is the one to rule.

## What changed from draft 1

The code corrected six things the notes had wrong:

1. **The line through the corners in Same Glass isn't drawn by anything.** Each rectangle draws only its top and its right side, and both end at its corner, which lies on the curve. As the cuts get finer, the corners crowd together and the line appears by itself.
2. **Same Glass opens on 2, not 9.** *How many ways to make 9* is what you did with it. At tenths 9 has 27 stops in all (the divisors of 900), 13 of them between 1 m and 9 m wide. Draft 1 said 14, from an older note.
3. **y runs up in the code everywhere that uses plane.js.** Only the March geometry page and some July pages ran it down.
4. **Construct Coordinates v1 writes its numbers all at once, at the end.** The second bench writes each number as its point appears, and only the second bench pauses at √3. Both use a plain hyphen, "-1", not a true minus.
5. **The fraction from (−2, 1) is written ½, not −½.** The second bench drops the sign for the label, though the point it builds sits below the axis.
6. **Glass 900 years ago writes its axis fractions with a slash**: "−3/2", "1/2", "7/2". Everywhere else that shares the number code stacks them.

---

## 1. The plane itself

### Ideas

**0 and 1 first** · 0 and 1.md; SpaceTime prompt; Book of Numbers; Ruling-Labs-and-the-Plane (21 Sept)
An empty sheet that "doesn't look very useful". She puts down 0, then 1, a metre away, "about as wide as a front door", and every other number falls into place. One origin for every mode.
Keep: "How you think of 1 is up to you… your number 1 defines all the others": a metre gives distances, a degree gives temperatures, a thousand years gives a calendar.

**Building the grid with circles** · Where Numbers come from; 0.md; memory, 7 Nov
Circles step the unit along the axis, two larger circles find the vertical, then the grid lines. Each number written as its circle crosses the axis, speeding up after about six.
Keep: "we are discovering these"; full circles, never arcs; optional, with *click to complete*. Maya's "keep going until you reach…" as the child's first algorithm.

**An edge that isn't there** · Labs in general (17 May); Observatory; Book of Numbers
Panning builds more grid: "Pan to (10,000, 10,000) if you want." Numbers go "as far as you like", never "to infinity".
Keep: "The plane is simply larger when you look further." Physical floors in place of infinity: the pixel, what can be cut, the atom.

**One plane, many viewings** · 1. Redesign; Interface Standard; Observatory (15 May)
"It is a plane, and the labs are ways of looking at it." A mode is which tools are showing, never a second engine.
Keep: "Glass is what you build with. The observatory is how you look." "Share the coordinate space, not the engine." Today's thought, written in May.

**One drag, many meanings** · Observatory; Labs in general (May)
A drag from 0 to (4,3) gives a rectangle of 12, a slope of 3/4 or a length of 5, depending on the mode, and the mode always shows.
Keep: a half-dozen gestures at most.

**A family of planes** · 1-13 Numbers on the Plane (Jan)
Integer, rational, polar, spherical, network, time, projective, spacetime, each adding "exactly one new invariant".
Keep: the Timeline is the plane with one axis in years; Sound is the plane with a log axis.

**The Mirror and the Map** · draft
A grandmother's square mirror shows the Ice Age. "The mirror is your imagination; the map is the coordinate plane." A possible opening.

**Euclid's missed map** · seed, 12 Aug; Inventory (22 Oct)
Alexandria laid out on a grid "in barley meal", and Euclid never drawing the map. The last story in the inventory, not the first.

### Tools

**plane.js, the shared plane** · used by every glass board, Glass Multiplication, and the retired Multiply and Ruling benches
Where she's looking and how close; y up; 0 and the unit; one zoom limit (10 to 2,000 px a unit); the grid on a 1-5-10 ladder, which can follow zoom, freeze, or be fixed (*Finer* uses this). Its numbers count outward from 0 in four directions without signs.
Note: it has a pixel-floor measure that nothing calls; two pages each wrote their own sentence instead.

**Construct Coordinates** · `experiments/construct-coordinates.html` · bench
She watches the grid built from 0 and 1 in 5 seconds; a tap skips. Its own drawing code. Numbers arrive at the end, "-1" with a hyphen.

**Construct Coordinates, second bench** · `construct-coordinates-v2.html` · bench
Each number as its point appears; the 0.5 s pause at √3; *x axis* and *y axis* riding their axes. Once the grid stands, a tap on a crossing builds its fraction, carried by *walk from 1* or *carry to 0*.
Keep: carrying a fraction leaves its multiples along both axes, a lattice of halves from one tap.

**Coordinate Plane Control Panel** · `_msc` archive, January · outside the repo
The origin can be moved anywhere; presets *Centered*, *Multiplication*, *Timeline*, *Quadrant I*; *Snap*: Integers, Halves, Tenths, Hundredths. Signed numbers from the start.
Keep: snap finer than the grid drawn, the earliest form of resolution.

---

## 2. Circles and lines (Glass, from Theophilus)

### Ideas

**Medieval panels: hexagons, pentagons, the golden rectangle** · Geometry 1–3 (archive)
Compass fluency first; squares by rotation; tracery.
Keep: a square that "emerges as a consequence… breaks dependence on graph paper forever."

**Four points; dragging points** · Ideas Ledger, 3–4 Oct
Four points grow a net everywhere but can't find a middle. Points drag only before any glass is in.
Keep: "once the glass is in, the lead is set."

**Triangles, Limits, the road** · Worknote-Parallel-Window (18–22 Oct); Inventory
Equilateral triangles grown on a third of a side; squares inscribed by their midpoints, halving; the Route 2 logo; copies marching to a vanishing point. Sketched only.
Keep: "the road" ("hold on to it"); a real window stops when the pieces are smaller than the lead.

**Kaleidoscope and perspective** · 4-04 Geometry onward
Mirrors 60° apart give 6-fold, "discovered rather than chosen". A horizon, vanishing points, a movable picture plane.
Keep: "Mirrors are more fundamental than rotation counts."

### Tools

**Glass 900 years ago (the theophilus board)** · `active/geo-1-glass-circles.html` · live
0 and 1 a unit apart, ½ at the centre of the view. Lines, circles, crossings make points; choose a colour, then press, slide and release on a shape. Each number fades in when its point is built, on the line through 0 and 1 or the one through 0 across it.
Note: **draw a circle on 0 through 1 and "−1" appears, with a true minus**; halves show as "−3/2" with a slash. Lead #777, 2 px, a slider; glass opaque.
Keep: halves fall out of compass work; the Gothic window demo writes −2 to 4 in halves along the axis, all earned by circles.

**Glass Geometry (the euclid board)** · `active/glass-geometry.html` · live
The grid from the start, unsigned in four directions; *Finer*: 1, ½, 1/10. Lead is laid by tapping edges, and an enclosed shape turns to glass. *Hide map* brings back earned numbers. A pixel-floor line: "one pixel is about 6 thousandths of a unit".
Keep: the column is see-through, so the plane and its lines run on behind it.

**Glass, as a module** · `experiments/glass-module-bench.html` · bench
The circles board and the euclid board side by side, each in a box. A tap inside a shape colours it.

**Glass 1: Circles; Geometry v1 (March)** · `outdated-files/` · retired
The circles-only page of 8 Oct, and the March workspace with its own code. Both earned numbers, unsigned. Geometry v1 had y down.

---

## 3. The frame and the window

### Ideas

**The frame is a crop; the window and the plan** · Series-Glass-Geometry; Spec-Glass-Shell (20–24 Oct)
An endless plane, and the frame decides what becomes glass. Two outputs: the window, and the plan with a parts list (area by colour, came by length, Pb or Zn).
Keep: "the window is a choice, not the world."

**Rectangles anywhere (the grid lab)** · Worknote-Glass-Grid-24Sept
Rectangles and right triangles dragged between any two crossings; lead where shapes cross; overlaps that mix like glass; *Keep both*, *Keep the middle*, *Take this away*; a Cézanne overlay.
Keep: "grid lines never divide glass; only shape edges do." Stories: Gee's Bend, Mondrian's trees, Albers.

**Lines dragged from the frame** · your note, 27 Oct
Wright's pull-from-a-pane skips Euclid; instead, click a side of the frame and drag a line made on the plane, came inside the frame and a plain line outside.

### Tools

**Wright's window** · `experiments/geo-2-glass-wright-window.html` · bench
A 10 × 10 frame, its lower-left corner at 0. Handles resize it before the first line. Lines pulled parallel off any pane edge, in whole steps; a tap fills a pane. *Finer* sets where lines land. *Lock*.
Keep: the margin is still counted, outward and positive in four directions; the areas add up under the board, "= 100", an equation she never wrote.

**Stained Glass Lines (the straightedge board)** · retired 24 Oct
A frame whose corners are points and sides are lines; one free dot outside it; glass only inside. Its address now goes to Wright.
Keep: lines outside the frame drawn fainter.

---

## 4. Rectangles: multiplying and dividing

### Ideas

**Multiply: drag from the 1** · Glass-Prompts (Sept 1–3); Multiply spec (24 Aug); Walk-Glass (26 Aug)
She drags the white unit tile into a rectangle, with a faint twin across the diagonal; on release only the far-corner tile stays, carrying its product.
Keep: "the number is the shape; the numeral is its name"; "numerals are earned"; tap a tile to see the rectangle that made it.

**Divide by restacking** · Divide spec (23 Aug); NTL
The tiles bunch up; she taps the x axis to choose how many stacks; the answer is a height. The leftovers stay a remainder, become fractions, or are cut into tenths, ending at the pixel.
Keep: "division as fitting, not sharing"; tenths as "the strange option nobody asked for", so base ten shows as a choice.

**Ahmose: keep some rows** · The Scribe; Inventory
"7 × 5 is a rectangle five wide and 7 high. Multiplication is deciding which rows to keep." A story exists.

**Turn it 90°** · 4-04
7 × 8 is 8 × 7 turned on its corner, so the diagonal is a mirror.

**Clinks and dominoes** · Triangular Number Def
Five people make ten clinks; "the multiplication table is a box of dominoes."

**Interesting rectangles** · Number Families; Book of Numbers
Take away the mirrors and the 1s, 2s, 5s and 10s, and three islands remain. Your rule: never call them "the hard facts".

**Same sum, biggest box; sharing a side** · NT Lab stories (17 May)
Among factor pairs with the same sum, the most equal holds the most; 3 × 4 and 3 × 2 make 3 × 6.

### Tools

**Glass Multiplication** · `active/glass-multiplication.html` · live, archived 22 Oct
The unity pane at 0's corner. Tap a number along the bottom, then one up the side, or drag a rectangle out; *Build* with prime chips; *Explore*; *Properties*. Prime colours (2 blue, 3 gold, 5 red, 7 green, 11 purple, 13 orange), a note per prime, "5 × 7 = 35", compass letters. Stands on plane.js for the view and the grid only.
Keep: zoomed out, each pane shows only its smallest prime's colour, the mirror of the fog map.

**Panel build, 24 August** · `prototypes/glass-panel-build-aug24.html` · prototype, doesn't run as it sits
*Multiply*, *Divide* and *Make a square* under *How this works*, with the leftover choices: *Remainder*, *Fractions*, *Decimals*; *Leave it*, *Decimals*.
Note: zoom decides what can be made (decimals only while a slice is at least a quarter-pixel).
Keep: dividing by 0 leaves the rectangle whole; *Make a square* has no *Fractions* choice, which is where √2 lives.

**Multiply, a bench** · retired 16 Oct, still served
Touch the 1 and drag; the tile and its twin stay. Here resolution is zoom.
Keep: a tile keeps the size it was made at, so each tile remembers its resolution.

**Number Theory Lab v1 (May)** · retired, still served
0 at the screen centre; rectangles from 0 in any quarter; *divide* flies tiles into columns, *slice* cuts leftovers into ten.
Keep: see-through cobalt tiles with no outlines, so the grid lines read as lead; the pile in rows of ten reads as place value.

**Older and outside:** Glass Multiplication of July (retired; 5 green and 7 red then); the January keypad (`_msc`, every factor pair's tile at once, so one product lays its tiles along a curve); *Horizontal Fraction Stacks* (a July Codex page, divide by restacking, "60 ÷ 7 = 8 4/7").

**Clinks** · `experiments/clinks-triangular.html` · bench
People on a circle and their clinks stacked into a staircase. Not on the plane.

---

## 5. Squares

### Ideas

**Make a square; squares as sums of odds** · Make-This-Square spec (Aug); NTL; 05-01 The Number 4
L-shaped rings of 1, 3, 5, 7 build the largest square, then stop: *Leave it* or *Decimals*. Cut finer and the rings run on: 81, 83… You've done this with children on paper.
Keep: "perfect squares announce themselves by finishing"; "2.25 is the square of 1.5, full stop."

**A square in three outfits** · _0 Multiplication; Plane and Sphere
On release a square shows its odd rings, then two triangles (15 + 10), then blocks around a centre tile. "None requires an equation."

**Peel squares off** · Tools Roadmap act 6; Rectangle-Tool worknote
Cut away the largest square that fits, again and again: gcd, continued fractions, Fibonacci, the golden rectangle. 1 × √2 peels forever.
Keep: "a peel that eats itself" is a proof she can watch; sides dragged, "so she can land on √2 by accident."

**Families as diagonals** · _0 Multiplication; Number Families
Squares on the diagonal, pronics beside it, n(n + k) on parallels. "A number is a location. A family is a path."

**The slider squared** · Inevitability-Stories (15 May)
A slider on x squared onto y: the squares get denser but holes at 2, 3, 5 never fill. "The setup that gives root-2's irrationality stakes."

### Tools

**Make a square** exists only in the 24 August panel build (above). Nothing live.

**Rectangle Subdivision & Continued Fractions** · `_CW/artifacts/…rectangle.tsx` · outside the site
Two sliders make a rectangle; *Next Step* peels off the largest squares. No plane: no axes, y down.

**Continued fraction coordinates** · `_CW/artifacts/…coordinates.tsx` · outside the site
A rectangle from 0 to where she clicks; *Next* squares off the smaller side.
Keep: the convergents (1/1, 2/1, 3/2, 8/5) land as grid points, closing on the diagonal from both sides.

---

## 6. Resolution and fractions

### Ideas

**Resolution** · Observatory, NT Lab (May); the control panel (Jan); Same Glass (15–16 Oct); you, 9 Nov
Whole, half, fifth, tenth, hundredth, pixel. You called it a wonderful way into decimals and fractions.
Keep: "Resolution is honest: every location on screen is a pixel. The child can always count what she sees."

**Cut finer: multiplying fractions** · Glass-Prompts 3–6 (Sept); Tools Roadmap act 4
The rectangle stays put while the came is re-ruled: "54 pieces × 1/9 = 6".
Keep: "Multiplying fractions is multiplying at a finer resolution"; the common denominator comes from the cross-hatching, "not a rule".

**Change what a square is worth** · Map-Tools T8 (22 Aug)
A 10-wide map in tenths is the same grid as a 100-wide map in wholes, yet holds different numbers. 1/3 never lands. "Nothing changed except what you decided a square was worth."

**Zoom renumbers the grid** · 1. Redesign; Glass-Prompts
Zoom out and the grid counts by tens; zoom in and it counts by tenths. "The readout never speaks more precision than the act showed."

**Honest labels** · Observatory (May)
Exact numbers at grid points; "3.1416…" elsewhere; "6/8 = 3/4" together. The ellipsis as the visible form of "can be extended but not completed".

**Percent is a height; a ratio she can pick up; decimals that stop** · NTL; Div-Fractions
"Percent isn't a number, it's a height." A "3-to-8" thing laid on another stack. Only 2s and 5s below the line make a decimal that stops.

### Tools

**Same Glass (How many ways to make 9)** · `experiments/same-glass-bench.html` · bench
Opens on 2. Touch the 1 and drag; *Fix* holds the area, and the corner slides along the curve, every stop staying. The dial: 1, ½, ⅓ … 1/10, 1/100, 1/1,000, 1/10,000 m. For 9: 3 ways in metres, 13 in tenths (between 1 and 9 m wide), 21 in hundredths, 29 in thousandths. "9 = 1½ × 6"; "Glass used"; a count of ways for each cut.
Note: **it uses none of the shared code**. The shared zoom limit was too narrow, so it built its own view, axis numbers, dial, windows and Share.
Keep, your finds: *Fill* with no outlines; glass laid almost clear (0.035), so it darkens where it stacks; and the line through the corners that arrives by itself. Also: 2 never makes a square, and the stops of 9 and 10 never meet.

**Ruling, a bench** · retired 16 Oct, still served
A rectangle from the 1, each axis ruled by its own stepper (*Units*, *Halves*, *Thirds* … *Tenths* …), linked or split; *Stack ↑* and *Stack →* find the wholes. "10/3 × 6/4 = 60/12", stacked.
Keep: the restack first outlines the whole squares already inside, then makes the rest.

**Finer** on the glass boards and Wright: 1, ½, 1/10. **Snap** on the January control panel. **Steps** (whole, halves) on Powers.

---

## 7. Lines through 0

### Ideas

**The fraction window: a ray from 0** · Worknote-Fraction-Window (18–24 Oct); Div-Fractions
The line from (2,1) to 0 crosses x = 1 at ½. "23/47 sits at (47, 23)." A tap makes a right triangle from the origin labelled h/w, with lead dropped at each multiple.
Keep: equal fractions lie on one line, "a geometric fact, not a rule"; reciprocals mirror across the diagonal; perspective over a painting (Brunelleschi, then Caillebotte).

**The orchard: trees you can see from 0** · Fog-Map; Irrationality-on-the-Map (19 Aug); _Ideas
A tree hides when its two numbers share a factor; about 0.608 of them stay visible, which is 6/π².
Keep: "Every tree you can see is a fraction that can't be reduced." A line of irrational slope hits no tree.

**π never lands; the protractor is a foreigner; whole distances are islands** · Screen-Geometry notes; Div-Fractions; _Ideas
"Rationals hit lattice points; π never does." 45° is the only clean grid angle. Most distances from 0 are irrational, and 3-4-5 is treasure.

### Tools

**Construct Coordinates 2** builds a fraction on a tap (above). **Powers in Glass** draws *Lines from 0 through the corners* on purpose. Nothing else built. The fraction window and the orchard are talk only.

---

## 8. Colouring the plane by a rule

### Ideas

**Light up every pane that…** · Number Map (28 Aug); Property System (Jan)
Primes ("the glow hugs the axes"), evens, multiples, *Homes*, *Same fence*, *Gaps*, *More…*, with counts.
Keep: "a number lives at several addresses"; child-owned names first.

**Prime glass: colour and sound** · Number Families; Interface Standard
Each pane a mosaic of its prime colours; one tone table so "7 sounds the same" everywhere.
Keep: "there are not enough colours" for every prime; squares show every colour an even number of times.

**Wrap into n columns** · Map-Tools T2; Tools Roadmap act 10
Lay the numbers n to a row and drag n; primes crowd into a few columns. A stripe stands straight only when the number divides the width.

**Rods instead of colour** · NT Lab stories (17 May)
The value at each point as a rod's height; finer resolution turns the rods into a saddle.

### Tools

**The fog map** · `experiments/fog-map.html` · bench
Each pane grey by its largest prime: 2 white, black by the 256th prime. No 0 at all; panes start at 1. The only page that writes big numbers with thin spaces: "1 510 × 1 133 = 1 710 830".

**Glass Multiplication's *Properties*** (above): squares, pronics, powers of 2 and 3, triangular, nearly square.

**Prime Glass; Fills and Light; Canvas Panes** · retired 16 Oct, still served
Benches for the prime colours, the resting and lit palettes, and how many panes the screen can carry.
Keep: *order + divisions* cuts each piece into as many parts as its prime, so a 7 has seven.

There are **three sets of prime colours**: Glass Multiplication's (with the benches), Prime Glass's darker Chartres set, and the January keypad's.

---

## 9. Powers, scale, and measuring

### Ideas

**Powers in Glass** · memory, 6–7 Nov
Every power of a number as a rectangle from the corner at 0, any base. "Always slicing the same 1"; stops at the pixel, at what a chip plant can make, at the atom; "France fits inside a square." Negative powers to be written 1/(2 × 2 × …).

**Halves forever** · 0.md; Inevitability (May)
A 1 m square tiled by ½, ¼, ⅛ until a piece is smaller than a pixel; halved about 30 times it's smaller than a micrometre. "Physical limits are not failures."

**Counting out to the planets; the Earth as a ruler** · Plane and Sphere; memory earth-ruler-stories
Jets at 10,000 m, the Moon at 400,000,000 m. 0 at the Earth's centre, 1 at its surface; Jupiter about 10 Earths. "About" as a serious skill.

**The plane meets the ball** · Plane and Sphere; Ideas Ledger (25 Oct)
A flat plane resting on an Earth-sized ball: a hair's gap at 30 m, about 8 m at 10 km.

**Counting pixels; beads round a circle** · Screen-Geometry notes (May); Pi Visualizations (Nov)
A circle fills about 78.5% of its box; counting along the edge gives 4, not π. Beads of diameter 1 round a circle. "A coin's diameter isn't 25; it's 25 mm. The number depends on the unit. The geometry doesn't."

**Latitude as a chord** · Pi Visualizations
A chord across the Earth gives a parallel's width: "cosine without ever naming it."

### Tools

**Powers in Glass, sketch 06** · `CWVault/Archive/Older-Versions/Sketch-Powers-in-Glass-06.html` · sketch
Opens on 2ⁿ from −6 to 6 in four quarters, 0 at the board's centre. Base, *From and to*, *Odd powers lie*, *Steps*, *Quarters of the plane*, *Lines from 0 through the corners*, *Paint by power* or *by overlap*, *Coloured came*, *Came only*. "This piece is 2³ = 8 m²." Its own code.
Note: the exponents show "2⁻⁶" and "from -6 to 6" as it opens. Big numbers in thin spaces with every other group tinted. No numbers on the grid.
Keep: *Paint by overlap* bands the window by how deep the glass is stacked.

**Beads Around a Circle** · `experiments/pi-beads.html` · bench
Count beads round a circle, diameters 11 to 2,007; the closing gap drawn as a copper arc.
Note: a bug. It divides by the beads on the diameter, so 101 across reads 3.1089, not 3.14.

**Planetary Scale Explorer** · `_CW/artifacts/` · outside the site
"Let's put 0 at Earth's center and 1 at its surface." Planets at true size round the Earth. The grid it promises is never drawn.

**Pull a bead** · bench. A plucked string. Not on the plane.

---

## 10. Paths

### Ideas

**Random walks** · Tools Roadmap act 12; _Ideas
Counting right-and-up paths; a random walk is "this act with the choice taken away"; the drunk man and the drunk bird. The readout says "not returned within this run", never "will never return".

**Walks by a rule; watching a rule run** · Mult master outline; Number Theory Lab (May)
Even steps right, odd steps up. Step on x, value on y: Collatz, Fibonacci ratios, Euclid's algorithm as squares carved off a rectangle. "Vary the rule" matters as much as "vary the start."

**Which equations have whole answers** · Mult master outline; Observatory
x + y = n, x · y = n, x² + y² = n as points; finer resolution fills in the curve. "Descartes' move, made by the child."

### Tools

**Random Walk to Bell Curve** · `_CW/artifacts/` · outside the site
Coins on a line from −15 to 15. Signed numbers.
Keep: all the coins step together, so after N steps only every other place is filled: a comb, not a bell.

---

## Set aside: not on the plane

The Time Lab and everything deep-time, maps and globes, Drain the Sea, Elements, Sound, Colour and the three lamps, the Necker cube, Three at a Glance, the Glass Fish, the sieve, codes, Kolam, cellular automata, probability games, Limericks, Practice, Pull a bead, Clinks. Several share the plane's habits and may join later; none waits on it.

---

## The ten questions

For each: what the ideas say, what the code does today, and what's left to rule. Two are already settled in practice.

### Settled by the code

**The paper.** #f4f1e8 on nearly every page on the site. Only the January pages (#FFFFE7) and the Powers sketch (#f3f2ec, a shade off) differ. *Nothing to rule, unless you want a change.*

**Which way is up.** y up everywhere that uses plane.js. *Nothing to rule.*

### To rule

**1. Negatives.**
*Ideas:* positive in all four directions, no minus signs on the glass boards, mirrors included, until the number theory is done (19 Aug, 24 Oct, 7 Nov, today).
*Code:* a minus shows in four places. Glass 900 years ago, live: "−1" and "−3/2" with a true minus, as soon as she draws a circle on 0 through 1. Both Construct Coordinates benches: "-1" with a hyphen. Powers in Glass: "2⁻⁶" on the exponents. Everywhere else counts outward unsigned, though every board uses signed numbers underneath.
*To rule:* that the rule stands everywhere, including Glass 900 years ago; and how Powers writes its small ones.

**2. Where 0 sits as a page opens.**
*Ideas:* at the centre (7 Nov); at the lower-left (older notes).
*Code:* five kinds of place. The centre (Number Theory Lab v1, Powers). Half a unit left of centre, so ½ is in the middle (every glass board with 0 and 1). A frame or table corner (Wright, Glass Multiplication, the benches). 12% in from the corner (Same Glass). Nowhere (the fog map starts at 1).
*A possible answer:* 0 is always the centre of the plane; each story chooses where the view starts.

**3. Is the grid earned or given?**
*Ideas:* "numerals are earned"; but "the grid is given from the first story" (22 Oct), and today, "stories can start with grids".
*Code:* earned on Glass 900 years ago and Construct Coordinates; given on Glass Geometry, Wright, Glass Multiplication and Same Glass; switchable on Glass Geometry (*Hide map*).
*A possible answer:* given, and always one word (*build grid*) from being proved.

**4. Is resolution the same as zoom?**
*Ideas:* "resolution is zoom" (Sept); "zoom is how closely she looks; resolution is where things may land" (15–16 Oct); today, resolution as the way into decimals and fractions.
*Code:* five different controls: Same Glass's dial, Ruling's stepper per axis, *Finer* on the glass boards, *Snap* on the January panel, *Steps* on Powers. Only the retired Multiply bench made it zoom, and the 24 August build let zoom limit it. Everywhere live, zoom only changes how closely she looks.
*To rule:* one control, its name, its steps, and whether each axis can be ruled separately.

**5. What colour means.**
*Ideas:* fixed prime colours; "colour says one thing: built by her"; "colour means one declared thing per view."
*Code:* free choice on the glass boards; fixed by a rule on Glass Multiplication (primes), the fog map (largest prime) and Same Glass (each cut its own colour); both on Powers. Three different sets of prime colours.
*To rule:* free by default, with each rule as a separate way of looking? And one set of prime colours.

**6. Came.**
*Ideas:* never coloured; lead or zinc, Pb or Zn (20–24 Oct).
*Code:* glass boards #777, 2 px, a slider, never hidden, glass opaque. Same Glass: lead in each cut's colour, outlines optional (*Fill*), glass almost clear. Powers: *Coloured came* and *Came only*. Glass Multiplication: thin grey came.
*To rule:* whether see-through glass and optional outlines become a house choice everywhere; and whether coloured came is allowed or stays Same Glass's alone.

**7. × and =.**
*Ideas:* "no × or =" (May); but the Multiply spec showed "7 × 5 = 35" (24 Aug).
*Code:* Glass Multiplication "5 × 7 = 35"; Same Glass "9 = 1½ × 6"; Powers "2³ = 8"; Wright "= 100"; the glass boards almost none.

**8. Writing numbers.**
*Ideas:* thin spaces in threes; a tint on alternate groups (Nov); fractions stacked, never slashed; "Pi should read 3.141 592 653 589 793."
*Code:* the shared number code puts an ordinary space every three digits (its own comment says a thin space was meant), never groups the digits after the point, and writes the minus as a hyphen. The fog map uses thin spaces. Powers tints alternate groups. Glass 900 years ago slashes its axis fractions.
*To rule:* thin space or ordinary; tint or not; group after the point or not; and stacked fractions everywhere, Glass 900 included.

### Done the same job several ways (no ruling needed yet, but the one lab picks one of each)

- **Colouring a piece:** seven ways, from tap-inside to press-slide-release to laying lead first.
- **Numbering the axes:** seven ways.
- **Undo:** a tap on open ground, an *Undo* word, or none.
- **Save and share:** glass.js has Save, Open, New and a postcard; Same Glass and Glass Multiplication each have their own; most have none.
- **Full screen:** glass.js has its own; a shared one exists and only the Earth bench uses it.
- **The unity pane, 1:** white, cream, two greys, #fffdf7 and gold.

---

## What this suggests, briefly

The ten panels hold. The plane itself (plane.js) and the glass (glass.js) are already shared by most of the live boards. The biggest gap is Same Glass, which holds your best accidents and shares nothing; it's the first candidate to bring onto the shared plane once resolution is ruled. Rule the eight questions above, and the one lab has its house rules.
