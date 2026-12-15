# Leonardo's cart, rethought around the physics

Started 15 Dec 2026, in Michael's thread. This is the working note for the rethink. It replaces nothing yet: *The Wrong Spring* stays live at `experiments/the-wrong-spring.html` until the new story is ready.

## What Michael decided (15 Dec)

- Start from scratch. The drawing is hard to read at the start, and the cart needs more than half the page.
- Explore the physics and the engineering. The child works the spring before she sees anyone's answer.
- Use the real words **force** and **friction**. Where a word could be misread, the animation makes it clear, or we find a better explanation. No made-up substitutes.
- No limit on the story's length for now. The aim is what it takes to let a child explore Leonardo's cart in a way that brings in real maths and physics through her hands.

## The idea so far (Michael's wheel, with what came of it)

1. **Wind a spring.** A wheel with a coiled spring inside. She drags to wind it, and three things show the force rising: the wheel turns less for each push, the coil tightens, and a gauge fills. A thick trail is laid while she winds it (by rolling it backwards).
2. **Let it go.** The wheel runs off; the view backs away; a thin trail on the run. Measure the two.
3. **What the trails show.** Wound by rolling backwards, the wheel is driven forward exactly as far as it was wound, then coasts. The run is *longer* than the winding trail. The coast is the part friction decides: on a smooth floor it is long, on carpet it is short. (My first guess, that the run is always shorter, was wrong.)
4. **The square.** Each turn stores more than the last: 1, 3, 5, 7 units, totals 1, 4, 9, 16 (the odd numbers make the squares). Friction takes about the same bite per metre, so distance goes roughly as turns squared. This holds whether the wheel is wound by a key or by rolling backwards; only the split between push and coast changes. It bends at speed (air) and at the very end (a weak spring cannot overcome friction).
5. **It all goes at once.** The bare spring is a shove. Her turn to try slowing it: a brake turns the energy into heat and wastes it.
6. **Leonardo's answer.** The regulator lets the spring out a step at a time, so each turn of the spring moves the cart about the same distance: 1, 2, 3, 4, not 1, 4, 9, 16. The spare energy goes into the ticking. **To confirm in a model before the story leans on it.**
7. **Now his page.** "Can you find the spring?" The drawing comes last, when she can judge whether it would work.

## In parts (Michael, 15 Dec, evening)

Some stories need to come in parts, and this may be one. Each part a story of its own, not a section of one long page; finishing one brings the next onto her wall. In principle as many parts as the idea needs, so friction can have a story of its own, then the timing device, and so on. It fits "one beat per story" (What-CW-Is) and the gallery's rule that a finished story comes down and another goes up (Rulings, The gallery, 19 Sept). Open: what "finished" means, kept on her device only; whether a later part can be reached before an earlier one; how a part says where it sits in the run.

## Open

- Energy as a number beside the gauge: ½ × stiffness × turns². A reading, not a lesson. Michael is curious; not decided.
- The battery comparison: a cart-sized steel spring holds perhaps a few hundred joules; an AA battery about 10,000. **Both figures unchecked.**
- How she winds it: rolling backwards (the coast is the surprise), a key (no winding trail), or Leonardo's gears (distance traded for force, later).
- The faint open circles behind the gears on 812r (Michael, 13 Dec): a third candidate for Pedretti's squiggle, or the drums' outline. Not checked.
- The brake on the cart model: Michael chose to keep it and make it a real brake, wedged where the gears meet, worked by a cord, explained in *Look inside* (card, 13 Dec). Not built; it may change with the rethink.

## Next

Built 15 Dec on Michael's "Go ahead": `prototypes/wound-wheel.html`. Its numbers (one turn on stone runs 1.5 m): stone 1, 2, 3, 4 turns run 1.50, 5.89, 12.87, 22.02 m (the square would be 1.5, 6, 13.5, 24; air drag bends it); carpet 0.37, 1.99, 4.45, 7.82 m. On carpet one turn runs *shorter* than it was wound, and leaves energy in the spring, too weak to beat friction. On every run the spring empties exactly at the starting mark: it pushes the wheel back to where she began, and all the rest is coast.

The version of the story before the rethink is kept: live at `experiments/the-wrong-spring.html`, and tagged `the-wrong-spring-2026-12-13` in git (Michael: "keep a version of this").
