---
status: RULED 12 Nov 2026 by Michael, in chat. Draft 2. The rulings are his; the wording is for him to read and correct. Nothing has been built or changed from it yet.
role: The house rules for the one plane that every geometry and number tool sits on. Answers the eight questions at the end of Harvest-Plane-02.md, and picks one way for each job the harvest found done several ways. Any board, bench or story that uses the plane follows this page.
related: Harvest-Plane-02.md (the ideas and the 31 tools, and where each rule is broken today), Ruling-Labs-and-the-Plane.md (one engine; a mode is not a program), Inventory-Glass-Stories.md (the stories and what each needs)
supersedes: Ruling-The-Plane-01.md
---

# The plane: house rules

## What changed from draft 1

- Negative powers keep their standard symbol. Draft 1 spelled them out.
- There is no fixed set of prime colours. She picks them.
- The resolution words are *freeze resolution* and *change resolution*.
- A new section, **One way for each job**, settles five of the six jobs the harvest found done several ways.

## Three layers

**The plane** is a thing: an endless surface with 0 and 1 put down, zoom, pan, a grid, colour and came. This page is its rules.

**The tools** are panels added to the plane. They are a shelf, not a sequence. A tool gets built when a story needs it.

**The stories** are small and rich and come in any order. Each opens the plane with a few tools out.

The path from the plane through the multiplication table to algebra is Michael's map of where this leads. It is not the child's route. Its one job is to check that the plane can carry what is coming.

## Already settled by the code

**The paper** is #f4f1e8. **Up is up:** y runs up.

## The rules

### 1. Negatives wait until we can support them

No negative number appears on the plane yet. Numbers count outward from 0 and are positive in all four directions. The plane is a map, not the coordinate plane of algebra.

Negatives will come, but only when we are ready to support them: by showing what a negative area might mean, or why a negative times a negative is a positive. A way to remember the rule is not support.

**Negative powers are a different matter.** A negative power does not imply a negative number, which is why the symbol is a poor one. But it is standard, so we use it, and the story explains what it means. Powers keeps "2⁻⁶".

*Broken today in three places:* Glass 900 years ago ("−1", "−3/2"), and both Construct Coordinates benches ("-1").

### 2. 0 is the centre of the plane

0 marks the centre and nothing else. Each story chooses where the view starts: 0 may be in the middle of the screen, at a frame's corner, or off to one side.

### 3. The grid is given

The plane arrives ruled. A story may put the grid away (Glass 900 years ago does). *Build grid* is always there for the child who wants to see the grid made with circles and know it is honest.

### 4. Resolution

**The word.** For now it is "resolution": the limiting accuracy of what we are drawing.

**The story decides** its steps, and whether each axis can be ruled separately.

**The limits** are physical: the pixel, what it is possible to make (probably out of silicon), and the atom. The algorithms can go on as far as we like.

**The mechanic,** unless a story overrides it:

- Resolution follows zoom. As she zooms in, the grid gets finer down a ladder: 1, then halves, then tenths, and on.
- *Freeze resolution* holds it where it is. *Change resolution* lets her set it herself.
- A story may set the resolution outright. Same Glass must, because it needs hundredths while she looks at the whole curve.
- The board always says what the resolution is, so it never changes behind her back.

This replaces five separate controls: Same Glass's dial, Ruling's stepper, *Finer*, *Snap* and *Steps*. `plane.js` already has most of it: its grid follows zoom down a 1-5-10 ladder and can be frozen or fixed.

### 5. Writing numbers

Commas to the left of the decimal point. Thin spaces to the right: 1,710,830 and 3.141 592 653.

Tinting alternate groups is parked. It comes back only if long numbers prove hard to read.

Fractions are stacked, never slashed. (Michael's earlier rule, restated here because Glass 900 years ago slashes its axis fractions. Not ruled again on 12 Nov.)

*Changes today:* the shared number code (ordinary spaces on the left), the fog map and Powers (thin spaces on the left), Powers (the tint).

### 6. Colour is hers

She chooses every colour by default. A rule that colours the plane (primes, largest prime, multiples) is a light she switches on and off. Her own colours are there when the light goes off.

There is no fixed set of prime colours. When she turns the primes light on, she picks the colours from her palette. The cost, accepted: 7 is not the same colour on every board. The three existing sets all go.

### 7. Came

Came is lead or zinc and is never coloured.

Came may be hidden, with one word.

Glass may be see-through. Clearness is a kind of glass she can choose, and clear glass darkens where it stacks.

*Changes today:* Same Glass colours its lead by cut, and Powers offers *Coloured came*. Both must tell their pieces apart by the glass alone.

### 8. × and =

The signs may appear as a caption, where the board states what she has just built: "9 = 1½ × 6". They never appear as a question, and she is never asked to write them.

## One way for each job

The harvest found six jobs done several ways. Some of those ways are old and were never thought through. The rule: the most recent method applies, unless a ruling above says otherwise.

**Making shapes and colouring them.** A drag makes shapes: a circle on Glass 900 years ago, a line pulled off an edge on Wright. To colour, she taps a colour, then taps an enclosed space. Laying lead by tapping edges goes.

**Undo.** The word *Undo* in the column.

**Save and share.** `glass.js`'s Save, Open and New. What she shares is the framed window.

**Full screen.** A word in the column, using the shared full-screen code. (That the shared code is the newer one is Claude's inference from the Earth bench; to confirm in the code.)

**Numbering the axes.** The shared plane's numbers, counting outward. Where a story hides the grid, each number appears as its point is built.

**The unity pane's colour.** Not settled. The harvest lists six colours (white, cream, two greys, #fffdf7, gold) without saying which tool has which.

## The shelf

The ten panels from the harvest, in no order. Each is a tool or a family of tools on the one plane.

- **Circles and lines.** Live: Glass 900 years ago, Glass Geometry.
- **The frame and the window.** Bench: Wright's window.
- **Rectangles: multiplying and dividing.** Live but archived: Glass Multiplication. Dividing by restacking is not live.
- **Squares.** Nothing live. *Make a square* exists only in the August panel build.
- **Resolution and fractions.** Bench: Same Glass, which shares none of the common code.
- **Lines through 0.** Bench: Construct Coordinates 2 builds a fraction on a tap. The fraction window and the orchard are talk only.
- **Colouring the plane by a rule.** Bench: the fog map. Live inside Glass Multiplication: *Properties*.
- **Powers, scale and measuring.** Sketch: Powers in Glass.
- **Paths.** Nothing on the site.
- **The plane itself.** Shared: `plane.js`. Benches: Construct Coordinates 1 and 2.

## Still open

- What the resolution control looks like when a story sets it. The October dial is the candidate.
- The unity pane's colour.

## A correction owed to the harvest

Harvest-Plane-02 says colouring on Glass 900 years ago is "choose a colour, then press, slide and release on a shape." Michael says press and slide is how a circle is made; colouring is a tap. The harvest line should be checked against the board and corrected.

## What follows

1. One Claude Code prompt that fixes the places where today's boards break these rules.
2. Same Glass comes onto the shared plane, now that resolution is ruled.
