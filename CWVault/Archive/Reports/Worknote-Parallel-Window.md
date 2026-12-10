# Worknote: the parallel-lines window

*18–19 Oct 2026. Michael and Claude, from the Wright chat. An idea being solidified, not yet a build prompt. It came after the first straightedge board (Geo 2: Glass Lines) didn't feel right. The first board here is being built as `experiments/geo-2-glass-wright-window.html`; see `Prompt-Build-Geo-2-Glass-Wright-Window.md`.*

---

## The idea

A window built by dividing space with parallel lines, rather than by finding points with a straightedge.

**The frame.** She starts with a square, say 10 by 10. She drags its sides to size it. Sizes move in whole steps to begin with; later she can make the steps finer. The steps across and the steps up can be different.

**The numbers.** The width and height are shown as numbers along the bottom and left, as if on axes, but with no axis lines. While she drags, she sees the width, the height, and the area. They vanish when she lets go, as in Glass Circles (decided 19 Oct).

**Lines.** She pulls a line off any edge of any pane. The line is parallel to the edge it came from. It runs across that one pane and stops at the lines that bound it; it never passes through another line. Its position moves in the current steps.

*Example, on a 10 by 10:* the first line, dragged down from the top, is 10 long. Stop it 1 below the top. A line pulled in from the right is then either 1 long or 9 long, depending on which strip she grabbed. Stop that at 6 from the left. A line pulled up from the bottom is then 4 or 6 long.

**Colour.** She colours panes. The board shows the total area of each colour: red, blue, clear, and so on.

## What falls out of it

- Every pane is always a rectangle; with whole steps, every pane has whole-number sides.
- Lines never cross. They meet in T's, as in Wright's windows (and Mondrian's paintings).
- The colour totals always add up to the area of the window.
- Every line is one she chose, so every line can be lead. No scaffolding, so no clutter and no need for a merging tool.
- With different steps across and up, areas become decimals (tenths by quarters: 0.3 by 0.75 is 0.225).

## The story

About parallel lines: not how to make them, since here they come free, but what they do. They cut a window into rectangles, and the rectangles share out its area.

## Open

- Does this replace the straightedge board as the Wright story, or stand beside it as its own story? The geometry spine's step two was "lines" in the straightedge sense, so this decision touches the spine.
- Removing a line: not offered in the first build (decided 19 Oct). Undo is the only way back.
- The frame locks at her first line (decided 19 Oct).
- Whether the frame must start square, or just starts square by default.
- Kinship with `Rectangle-Tool-worknote.md` (Aug 19), where a rectangle's area is printed at its corner. Worth reading together.

## A second seed: the triangle board

*Added the same day, from the plane. Looser than the square board; still being thought through. Complexity can grow as she goes.*

**The goal:** fun, beauty, and complete familiarity with fundamental shapes and how they fit.

**The idea.** She starts with one horizontal line. She taps any third of it and drags out an equilateral triangle, up or down. From then on she can do the same on any third of any side of any triangle, outward or inward. She can also stretch a side to a line three times as long, so the old side becomes one of its thirds.

**Names.** Koch's snowflake is the classic: a triangle on the middle third of every side, again and again. Sierpinski's triangle is the one full of holes, and it uses halves, not thirds. Her version, with any third, in or out, includes Koch's as one path among many.

**What falls out of it.**
- Everything fits. All triangles point in the same three directions, and every size is a third of the one before, so everything sits on one hidden grid of triangles.
- Shapes appear on their own: the six-pointed star (Koch's first step), diamonds (two triangles), half-hexagons (three), hexagons (six triangles around a point, which fill it exactly).
- Inward on the middle third of all three sides: the three tips meet exactly at the centre of the big triangle.
- Stretching a side lets her go up in size as well as down. No size is the "real" one.

**No overlap (Michael's instinct, agreed for now).** No two pieces cover the same ground. Outward triangles attach new pieces; inward triangles carve a piece out of their parent. Every piece stays readable and areas add up cleanly. The star survives; the hexagon made by two big crossing triangles doesn't. When a triangle has no room, she sees a faint ghost that won't settle, not nothing. Overlap can be a later layer.

**What it introduces.** Equilateral triangles, hexagons, and tiling the plane. Together with the square board: only three regular shapes tile a flat surface by themselves, the square, the triangle, and the hexagon. The two boards between them give her all three.

**Next to discuss:** right triangles (the half-square kind may belong with the square board).

## A third seed: the fraction rose

*Added the same day. This one came alive in the chat; Michael's reaction: "this really is amazing."*

**Where it came from.** Michael's older idea of constructing fractions on the coordinate plane. A right triangle is half a rectangle. Put its corner at the origin, run across 4 and up 3, and its slant is the fraction 3/4. Every point on a 10 by 10 grid is a fraction.

**The glass idea.** She starts with a fraction in lowest terms, colours its triangle, and drags the right side out to make the larger copies (6/8, 9/12). The copies keep the same colour but fade toward white or black. With many fractions, mirrored into all four quadrants, it becomes a rose window.

**Why it matters.** Michael: any child who does this will know equal fractions forever. They are the same triangle at different sizes, all on one line from the centre.

**What falls out of it.**
- Equal fractions lie on one line from the origin; their triangles are similar.
- Lowest terms is the first grid point a line hits (Euclid's orchard: standing at the origin, the trees you can see are exactly the fractions in lowest terms).
- Bigger is steeper. Flipping a fraction (3/4 to 4/3) is a mirror across the diagonal, which is 1.
- Whole long sides are rare: on a 10 by 10 grid only 3/4 and its double, 6/8 (the 3, 4, 5 triangle).
- Four quadrants quietly bring in negative fractions.
- **It's an optical illusion.** The lines from the centre are lines of perspective; the centre acts as a vanishing point, and the fading copies read as depth. Similar triangles are why perspective drawing works, which may be a story of its own (the Renaissance painters who worked it out).

**The story: single-point perspective.** The centre of the rose is the vanishing point; the lines from it are lines of perspective; the fading copies are things nearer and farther. She builds a picture with depth out of fractions. While she drags, she sees width, height, area and the long side (with "≈" when it isn't even). Unspoken discovery: double the sides and the area is four times as big; triple them, nine times.

**Brunelleschi is the door** (Michael: "definitely"). Around 1415 he painted the Florence Baptistery on a small panel, drilled a peephole through it, and had people look through the back at a mirror held in front of the real building; when the mirror dropped away, painting and building matched. Masaccio's *Trinity* (about ten years later) used a single vanishing point; Alberti wrote the method down in 1435. *(Dates to check before writing.)*

**Caillebotte, to go further.** Put the coordinate plane over a painting with the origin at its vanishing point and use fractions to read it.
- *The Floor Scrapers* (1875, Paris): the floorboards are literal lines of perspective. Michael loves it; possibly the easier first painting.
- *Paris Street; Rainy Day* (1877, Art Institute of Chicago): building edges and street lines are fractions she can name; the people under umbrellas are copies at different distances (twice as far, half as tall); and she can test whether all his lines really meet in one point.
Both are old enough that the images are free to use.

**The pairing (Michael).** Wright introduces what is essentially the multiplication table (rectangles and their areas); Brunelleschi introduces fractions (triangles and their slants). In both, she makes something she'll want to share, and the same mechanism carries on into perspective in paintings.

**Open.**
- Overlap is built in: every triangle shares the origin and an edge, so the no-overlap rule from the triangle board can't apply. In this pattern the overlap is the beauty. Bigger triangles lie underneath.
- Colour by slant (as in the chat sketch), or chosen by her?
- Two sketches from the chat, one quadrant and four, worth rebuilding as a bench.

## A fourth seed: the logo board

*Added the same day. From Michael's old logo, used when the site was Route 2 ("a second route to knowing something"). He'd love to use it.*

**The logo.** A half-square triangle, right angle at the top. Inside, the largest square that fits, from the apex to the middle of the base. That leaves two triangles, each half as wide; each gets its own square; and so on forever. Every branch ends on the base. Michael: it clearly goes on forever, but clearly doesn't fill every point. It's the top half of the diamond-with-a-middle-line idea.

**What falls out of it.**
- The squares use up the whole triangle: half, then a quarter, then an eighth, forever, adds to exactly one. Yet they never reach the base.
- Square corners touch the base only at halves, quarters, eighths, sixteenths. Never at a third: a third is approached forever and never landed on.

**Room for her creativity (Michael's worry: as drawn, it's a one-off).** A family of two shapes, half-square triangles and squares, with moves at every step:
- A triangle can split into two smaller triangles (one line, from the right angle to the base), take a square and leave two triangles (the logo's move), or be left alone.
- A square can split into two triangles along a diagonal, into four smaller squares, or be left alone.

Everything stays a half-square triangle or a square, so it all fits, nothing overlaps, and every area is a half, a quarter, an eighth. Where she stops, which move she picks, and what she colours are hers. The logo is just "always square, never stop." It could start from a square, a triangle, or the diamond. This is also the home of the second kind of triangle (half a rectangle in general, half a square here). *(Open: whether these moves are the right amount of freedom for a first board.)*

**Physical limits as well as mathematical ones (Michael).** The pattern goes on forever; a real window stops when the pieces get smaller than the lead between them. *(To think through.)*

## Note: shapes inside themselves

*Michael: "Somehow it never occurred to me that all shapes with equal sides would do it." This gives beautiful patterns that turn into fractions and limits.*

Join the middles of a regular shape's sides and you get a smaller copy inside, turned. The fraction of the area it keeps depends only on the number of sides:
- Triangle: 1/4. Square: 1/2 (the rotating, shrinking square). Hexagon: 3/4. A quarter, two quarters, three quarters, for the three shapes that tile the plane.
- Pentagon: about 0.65, built from the golden ratio (about 1.618), which never comes out even.
- More sides: the fraction creeps toward 1, as the shape becomes a circle.

The pentagram does it too: draw all five diagonals and a small pentagon appears in the middle. Each diagonal is cut into three pieces related by the golden ratio; the middle pentagon is about 0.38 as wide as the outer one.

The sums: nested squares, 1 + 1/2 + 1/4 + ... = 2 (the logo's version uses up exactly one triangle). Nested triangles, 1 + 1/4 + 1/16 + ... = 4/3, the sum Archimedes used over 2,200 years ago to find the area under a curve. A possible door someday.

**Showing the limit is never reached.** Michael's three pictures of the nested squares: shapes inside each other (interesting geometrically), the shrinking row (clearer), and the halves stacked into a square (makes it obvious the sum is 2). The first two work for any regular shape. The third is special to halves, but its idea generalizes:
- *The bar.* Each new piece covers the same fraction of the gap that's left (squares: half; triangles: three quarters; hexagons: a quarter), so a gap always remains. Magnify the end and it looks the same. (Sketched in the chat.)
- *The road.* Draw the copies marching into the tip of a triangle; their tops and bottoms line up on two lines meeting at a point they never reach. Works for every shape; only the speed differs (triangles the shortest road, hexagons the longest). It's perspective again: a vanishing point. Michael: "This is great. Hold on to it."

**The pentagon's number, exactly.** Its inner pentagon keeps about 0.654 of the area, which is not 0.618 (one over the golden ratio). It's the golden ratio squared, divided by 4. Its sides shrink to about 0.809, which is the golden ratio divided by 2.

**The golden rectangle, built alongside (Michael: "It would be wonderful").** The middle-joining pentagons don't march in step with the golden rectangle, but the pentagon's diagonals do. Growing outward, one for one: a pentagon's diagonal is the golden ratio times its side, so making the old diagonal the side of the next pentagon grows it by the golden ratio, the same step as adding a square to a golden rectangle. Each rectangle's sides are the side and diagonal of its pentagon. (Shrinking inward, the pentagram's middle pentagon is two golden steps smaller and turns upside down: two squares cut off per pentagon.) *(Michael hasn't yet said which; growing outward seemed closest to "build up.")*

*(Figures to check before anything is written for her.)*

## Carried over from the straightedge board, already agreed

- The board takes the full width of the page (`breakout`), with panels on top.
- Full screen on first touch where the browser allows; the iPad home-screen app makes it automatic.
- Two fingers pan and zoom; one finger acts.
- Glass only and Share show just the window.
