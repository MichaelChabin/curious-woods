---
status: Michael's prompt for an audit of the time band bench, 8 Dec 2026, from the third "time band" chat. On his word of 8 Dec ("I think the audit prompt"), after step 4. Read-only: Code changes nothing. Written with sight of Report-Time-Band-Bench-04.md, without sight of the code.
role: Find out whether four steps of revision have left the bench's code tangled, whether adding a kind of living thing is a change to data alone, and what it would take to merge the bench into the Time Machine and retire the old version.
related: Prompt-Revise-Time-Band-Bench-04-01.md (the step just built), Report-Time-Band-Bench-04.md (the page as it stands), Report-Time-Band-Bench-03.md
updated: 2026-12-08
---

# The time band bench: an audit

`cw-deploys/experiments/time-band.html` and whatever it loads.

**Change nothing.** No edits, no commits, no tidying, however small. This step produces one report.

Read these first:

- `CWVault/00-BOARD.md`
- `CWVault/Archive/Reports/Report-Time-Band-Bench-04.md`, the page as it stands

Report 04 said step 4 was built and not yet committed. Audit the page as it stands in the checkout either way, and say in the report's first line whether step 4 is committed and at which commit.

## Why

The bench was built in four steps over a week. Each step changed its mind about something: triangles came and went, ribbons thickened and stopped, faint ribbons and the sideways drag were removed. Michael expects more adjustments. He wants to know three things before making them:

1. Has the code become hard to change safely?
2. The Fossil Record holds 45 kinds. He means to add 60 to 80 more (families of mammals, birds, reptiles, fish, shelled animals, plants). Is that a change to data alone?
3. He hopes to merge this bench into the Time Machine, where the new events are, and retire the old version. What would that take?

Michael is the designer, not a coder. Write the report so he can read it without knowing the code. Plain sentences. Where you must name a function or file, say in a few words what it does.

## 1. What is left over

Go through the page and list everything that no longer does anything, or serves a design that was withdrawn. Look in particular for remains of:

- the triangle, and the second tap that focused
- thick and thin ribbons at the handle's year
- faint ribbons, `faint`, `faintBefore`, and *hard to date*
- marking a stretch by a sideways drag
- stuck headings and the heading row of an open class
- names set in a gap in the ribbon
- *Cells* and its children
- the fixed ends of the composers band
- the tiles on the band

For each: where it is, how much of it there is, and whether removing it is safe or needs care. Include styles and data fields as well as script.

## 2. How the page is put together

In a short account, not a listing:

- How big is the page, and roughly how it divides: data, layout, drawing, gestures, panels, the small Earth.
- Which parts are clear and which are tangled. Say where one change is likely to break something else, and give the worst example.
- Where the same thing is done in two places.
- Any place where the Fossil Record and the composers are handled by separate code that ought to be one, or by one piece of code that is straining to serve both.
- Anything a later step would be likely to get wrong because the code misleads.

## 3. Adding a kind

Answer this exactly: **to add a new kind of living thing (say *Bats*, inside *Mammals*, on land and in the air, with two dates), what has to change?**

- If it is one entry in `stories/band-life.json`, say so and show what the entry looks like.
- Say the same for a new band altogether, beside `band-life.json` and `band-composers.json`.
- If anything else must change (a list of names in the script, colours, row heights, a count somewhere), list each place.
- Say the same for a new class that holds other kinds, and for a class nested three and four deep.
- Say what happens to the page at 100 ribbons and at 150: speed, row height, rolling, the tree of brackets at the left. Measure if you can; otherwise say it is your judgment.
- Say what a ribbon's entry would need so that a tap can show a short text, and whether the store's events could carry that text.

## 4. Merging with the Time Machine

Do not design the merge. Describe the ground.

- What the bench shares with `experiments/time-lab.html` today: the scripts in `js/`, the store of events, styles, the Earth. What it has copied and changed.
- What the Time Machine has that the bench lacks, and the reverse.
- Where the two disagree about the same thing: how a date is held, how a span is chosen, how events are picked for the line, how panels behave.
- What would have to be true of the bench's code before a merge is sensible.
- Which is the likelier route, in your judgment: the bench grows into the Time Machine's place, or its band is moved into the Time Machine's page. Give the reason in a few sentences.

## 5. What you would do

One short list, in order, of the cleanup you recommend. For each item: what it is, how big (an hour, half a day, a day), and what it makes easier. Separate into:

- **Safe now:** removals that cannot change what Michael sees.
- **Worth doing before more kinds are added.**
- **Worth doing before a merge.**
- **Leave alone.**

If the honest answer is that the code is in good shape and needs little, say that.

## The report

Write it to `CWVault/Archive/Reports/Report-Audit-Time-Band-Bench-01.md`. Begin with five lines at most that answer Michael's three questions directly. Then the sections above, in order. End with **Needs Michael's eye**: anything you found that is a design question and not a code question.

Then stop.
