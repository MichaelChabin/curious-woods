---
role: Front page of the Geometry lab. What it is for, what is settled, what is proposed, what is open, what comes next, and the few files that matter.
status: Draft for Michael to tear up. Rebuilt 10 Dec 2026 from that day's talk in the project chat. "Settled" is Michael's word. "Proposed" is Claude's and is nobody's ruling.
updated: 2026-12-10
---

# Geometry: the plane

## What it is for

The stories are the way into Curious Woods, and this lab is where the maths stories send a child. It is one plane. She uses the same surface and the same few gestures whether she is making a rose out of circles, counting the ways to make 9, or looking at a random walk.

The point of keeping it one plane is that the room stays the same. When a story brings her here for something new, the only new thing in sight is the thing she came for.

Michael does not yet know how far the plane can go. That is the open question of this page, and a good one.

## Settled

**By Michael, 10 Dec 2026.**

- **Stories lead; the lab supports them.** The order of ideas lives in the stories. We can tell as many stories as it takes to get a child ready for something hard.
- **Inside the lab she may wander anywhere,** even to complex numbers at ten. Two conditions: she can always get back to where she came in, and nothing is asked of her but to wander.
- **One plane for as much of mathematics as possible.**
- **0 is where it starts, and the numbers are positive in every direction.** Michael calls this plane a *map*. It has a symmetry he likes, and Euclid would have no quarrel with a starting point.
- **Numbers are things you can touch.** Multiplying is finding the area when you know the sides. Dividing is finding a side when you know the area and the other side. A root is the side of a square when you know its area.
- **A function is the trail a question leaves behind.** Ask "what are all the ways to make 9?" in whole tiles, then in halves, then in tenths. The outer corners of the rectangles crowd together and a curve appears that nobody drew. She owned the question before she saw the curve. Handled carelessly, functions look like arbitrary things to memorise for a test; handled this way, they grow out of what she already has.
- **Negatives are a separate, later step.** They get their own stories first. A child can be taught to count backwards, but that is not the same as having a feel for negative numbers, and a negative area is the first place the trouble shows.

**Earlier, and still standing.**

- The house rules of the plane, 12 Nov 2026 (`Foundations/Ruling-The-Plane-02.md`): no negative number on the plane until we can support it; 0 is the centre; the grid is given; resolution follows zoom and can be frozen or set; fractions are stacked; colour is hers; came is never coloured; × and = appear only as a caption for what she has just built.
- The grid is given from the first story, and several stories may open the same tool (22 Oct, `Stories/Inventory-Glass-Stories.md`). The lab is whatever the stories need, added up.
- One engine. `cw-deploys/js/plane.js` is the plane; `js/glass.js` is the glass lab mounted on it.

## Proposed

These are Claude's, from the same talk. Michael has ruled on none of them.

**A path where each step changes one thing.**

1. The plane as it is now: the map, with 0 and 1 put down and areas for numbers.
2. Negatives arrive as a direction. A point already has a size and a direction, and they are separate things. "Negative" could mean no more than "the opposite way." Size stays positive, so areas stay sane.
3. A point becomes an arrow from 0. Adding is putting arrows end to end. Multiplying is stretching and turning: the lengths multiply and the angles add. This can be built with compass and straightedge, using similar triangles, so it stays honest.
4. Times −1 is a half turn. Ask what turn, done twice, makes a half turn, and the answer is a quarter turn. That point is *i*. Nothing was added to the plane; one of its points got a name.
5. Michael's slider on the power of x becomes "turn by that fraction." The square root of −1 is half of a half turn.
6. The Mandelbrot set is one more idea: do it again. Pick a point, square it, add the point you started with, repeat, and colour the point by whether it flies away.

Step 1 here differs from the version first offered in chat, which began with a bare plane and no grid. The 22 Oct ruling says the grid is given, so the path starts from the map.

**A limit on 3D.** A third ruler is easy, and so is geometry in space. But stretch-and-turn multiplication only works this neatly on a flat plane. The next place it works is four dimensions. A child might enjoy knowing that.

**Negatives as a story.** Europe refused them for a long time. Cardano called them fictitious and Descartes called negative answers false roots. The Chinese had red and black counting rods much earlier, and Brahmagupta treated them as debts. Everyone who accepted negatives gave them a meaning first, a debt or a direction; nobody began with rules. A child could meet the problem the same way. *None of this has been checked against a source yet.*

## Open

- **How the lab keeps its promise that she can get back.** What "back" looks like on the screen, and whether it returns her to the story or to the spot in the lab where she came in.
- **How she comes upon the further rooms.** The old plan gave the lab levels, each unlocked by a story. Today's rule says every door is open. Something has to replace the levels, or nothing does.
- **What a negative area means.** The 12 Nov ruling says negatives wait until we can show this, or show why a negative times a negative is positive. The "direction" proposal above is one answer and has not been tried.
- **Whether turning sits comfortably beside areas.** On the map, 2 × 3 is a rectangle. On the arrow plane it is a stretch. Both are true. Whether a child feels one plane or two is a question for a bench, not an argument.
- **Where the power slider lives.** The interactive Michael describes, with the slider on the power of x, negatives and a turning plane, is not in the vault or the repo. It was probably made in a chat. If he still has it, it belongs here.
- **Plotting.** The Spine called graphs "a different subject wearing the same clothes" and wanted Descartes as the door. If a function is the trail of a question, the break may be much smaller than that.
- Left from 12 Nov: the look of the resolution control when a story sets it, and the colour of the unit pane.
- Michael's read of his own words on *Glass 900 years ago*, on the iPad.

## Next

In the order I would take them. Michael may want another.

1. Michael tears this page up.
2. **Same Glass comes onto the shared plane.** The 12 Nov ruling already named this as the next step, and it is the bench that carries "ways to make 9" and the curve that draws itself. It still uses none of the shared code.
3. **A small bench for negatives as direction,** to look at rather than argue about. It stays outside the lab until Michael has seen it.
4. **Pick the first Gardner-style story** and let it say what the lab lacks. The dragon curve is built from quarter turns and would test the turning idea early. Collatz and summing series need a way to watch a rule run.

## The stories it serves

**Hung.** *Glass 900 years ago* (Theophilus; circles and lines).

**Drafted or planned, glass series** (`Stories/Inventory-Glass-Stories.md`): Wright Windows, Stained Glass, Triangles, Limits, Right Triangles (the design version and the perspective version), Egyptian Rope Stretchers, Ahmose, Euclid.

**Wanted, from Michael's list of 10 Dec:** maths stories in the spirit of Martin Gardner, each leaving a child surer of herself: dragon curves, Collatz, summing series, limits.

**Wanted, older:** *The Drunk Man and the Drunk Bird* (random walks); *What You Can See From Zero* (the orchard, and π by counting); the stories that prepare for negatives; the brain series' *why negative numbers are hard*, which belongs beside them.

## The files that matter

**Rules.**
- `Foundations/Ruling-The-Plane-02.md` — the house rules. Read this first.
- `Stories/Inventory-Glass-Stories.md` — the glass stories in order, and what each asks of the lab.
- `Labs/Geometry/Series-Glass-Geometry.md` — what every glass board shares: the workflow, the frame, glass and came, the window and the plan. A draft; its own header lists edits it still owes to the inventory.
- `Labs/Geometry/Spec-Glass-Shell.md` — the same shell as code: what `glass.js` owns and what a board supplies.

**The survey.**
- `Archive/Reports/Harvest-Plane-02.md` — every idea and every tool that puts 0 and 1 on a surface, in ten groups. The best single account of what exists. Pictures are in `Archive/Reports/Survey-Plane-Tools-01/`.

**Ideas worth rereading.**
- `Irrationality-on-the-Map.md` — peeling squares off a rectangle; √2 as a peel that never ends.
- `Fog-Map.md` — colouring the plane by a rule; π from counting the points you can see from 0.
- `Sketch-Powers-in-Glass-07.html` — every power of a number as a rectangle from 0.

**Benches and boards** (under `cw-deploys/`).
- `experiments/same-glass-bench.html` — Same Glass, "how many ways to make 9."
- `active/geo-1-glass-circles.html` — *Glass 900 years ago*.
- `active/glass-geometry.html`, `active/glass-multiplication.html` — the two older labs.
- `experiments/geo-2-glass-wright-window.html`, `construct-coordinates-v2.html`, `fog-map.html`.

**Out of date; read with care.**
- `Geometry-Spine.md` — the capability order of 1 Oct. Its one-door rule was retired on 22 Oct, and its picture of levels that unlock does not fit today's rule that she may wander. Its history is good: why circles come before lines, and what cutting and rearranging leads to.
- `Layer 1 — Consolidated Specification.md` (February) — the first construction engine, written for a prototype file that is gone.
- `Spec. Coordinate Plane.md` (February) — an early plane with signed numbers from the start, which the 12 Nov rules no longer allow.
- `Archive/2026-Aug-Active/Plan-Plane-Extraction.md` — how `plane.js` was pulled out in August. Done.
