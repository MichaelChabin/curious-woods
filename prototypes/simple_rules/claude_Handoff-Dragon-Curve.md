# Handoff: the Dragon Curve story

From a chat on 10 Nov 2026 about simple rules that make remarkable structure (Langton's ant, sunflower, flocking, Pascal's triangle, chaos game, Collatz, fractal trees, dragon curve). Michael wants a story for the dragon curve. Nothing is written yet; the beat is not settled.

## What the dragon curve is

Fold a strip of paper in half, again and again, always the same way. Unfold it and open every crease to a right angle. Seen edge-on, the strip has curled into a jagged, dragon-like shape. On paper you run out after about seven folds; on a screen it keeps going.

## The rule, three ways

1. **The swinging copy (the one to show a child).** Each fold lays a copy of the strip upside down on top of itself. Unfolding the last crease swings that copy out a quarter turn around the middle. So: take the dragon you have, copy it, swing the copy a quarter turn around the dragon's last point, join. Every dragon is two smaller dragons holding hands at a right angle.
2. **The pencil rule.** Write the turns from the last round, add R, then write the last round backward with every R and L swapped. 1 fold: R. 2 folds: R R L. 3 folds: R R L R R L L.
3. **The number rule.** For step n, keep halving until the number is odd. If it's one more than a multiple of 4 (1, 5, 9...), turn right; one less (3, 7, 11...), turn left.

## What makes it good for CW

- Powers of 2: each fold doubles the pieces. Ten folds, 1,024 pieces.
- It never crosses itself and never runs along its own road, though it does come back and touch some corners ("kisses").
- Four dragons started from one point, facing four ways, fit together without overlapping and can tile the plane.

## Michael's own observations in the chat

- A moving dot shows the no-crossing property far better than the finished picture. He found "One dot drawing" convincing.
- He asked what the folds are really doing; the swinging-copy answer is where we landed.

## The interactives (both in this folder)

- `dragon-folds-bench-01.html`: fold slider (0-14), piece count, turn list up to five folds, four-dragons checkbox.
- `dragon-dots-bench-01.html`: two views. "One dot drawing" traces the curve leaving a trail, flashes a red ring at each kiss, counts kisses and crossings (always 0). "A train of dots" flows dots along the curve, coloured from start to end, with an optional faint road.

These are chat prototypes, not shelf tools. A real story would need them rebuilt as one piece of machinery on a shelf.

## Facts not yet checked

From memory, not verified in the chat: found in the 1960s by NASA physicists John Heighway, Bruce Banks and William Harter; made famous by Martin Gardner's Scientific American column (1967); used to mark the chapter openings of Michael Crichton's Jurassic Park. Check all three before any of it goes in a story.

## Open, for the new chat

- The beat: what the story is about, its opening object, and the one thing the child does.
- Which of the three rule views leads. The swinging copy seems strongest.
- Whether the paper itself (a real strip the child folds) belongs in the story.
- Pillar: Stories, with a possible Labs shelf for the tracer.
