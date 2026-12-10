---
status: Report, 8 Dec 2026. An audit of the time band bench, read-only. Nothing was changed, staged or committed; this report is the only file written. Run from the third "time band" chat, on Michael's prompt, through the link to his Mac.
role: Whether four steps have left the bench's code tangled, whether adding a kind of living thing is a change to data alone, and what stands between the bench and a merge with the Time lab.
related: Prompt-Audit-Time-Band-Bench-01.md (the prompt), Report-Time-Band-Bench-04.md (the page as it stands)
updated: 2026-12-08
---

# Audit: the time band bench (8 Dec 2026)

**Step 4 is committed: `83d57654`, on main.** It was not when I began. Another session committed it at 19:42 UTC, while I was reading. The page did not change: the file I audited is the committed one, byte for byte.

## The three answers

1. **Is the code hard to change safely? No.** Each step took out what it withdrew. What is left over is nearly all comments. Two places need care, and one small fault turned up.
2. **Is adding a kind a change to data alone? Yes**, for a kind, a class, and a class at any depth. I ran the page with 100 and with 150 kinds, five deep, with no change to the script. One catch: a class's dates are kept by hand and nothing checks them. **A new band is not data alone.**
3. **What would a merge take?** Less than it might: the bench already uses the lab's store of events, its shared scripts and its Earth. It needs the copied code made into one copy, the band given a clean edge, and one design decision: whether a span may be any years at all, or must fit the tiles.

## 1. What is left over

I looked for each thing on your list. Almost none of it is still in the script.

| Withdrawn | What remains | Removing it |
|---|---|---|
| The triangle; the second tap that focused | Nothing in the script or styles. Four mentions in comments. | Safe |
| Thick and thin ribbons | Nothing. Two comments say so. | Safe |
| Faint ribbons, `faint`, `faintBefore`, *hard to date* | Nothing in the script, styles or data. The data file's note says they are no longer used. | Safe |
| Marking a stretch by a sideways drag | No code. Four comments still speak of "a marked stretch". The 18 px strip above the band was built for it and is still in use: it holds the year when an arrow is dragged. | Comments: safe. The strip: leave |
| Stuck headings; the heading row of an open class | Nothing. Comments only. | Safe |
| Names set in a gap in the ribbon | **Still alive, as a fallback.** When a name has no room at the left, the page sets it inside its ribbon and cuts a gap for it. Today that is *Seaweeds* only. Two sizes from step 1 (`gapPad`, `stub`) now serve only the composers' wars. | **Needs care.** Removing it changes what you see |
| *Cells* and its children | Nothing, in the page or the data. | Nothing to do |
| The fixed ends of the composers band | Nothing. | Nothing to do |
| The tiles on the band | Nothing in the script. One comment. | Safe |

Other leftovers I found, all small:

- **The comment at the head of the page** is 42 lines, 4,800 characters. It tells the story of all four steps in order, so a reader meets three withdrawn designs before the present one. It still says Life has 22 things and that everything is unchecked. Both are now untrue.
- **One constant never used** (`EPS`), two words in the table never read (`back`, `show`: the buttons' words are in the markup), one size never read (`earthBox`), and a number stored on every kind and never read (its depth in the tree).
- **Four second names for one thing.** `G` is `GL`. `yearWord` and `yearPhrase` are both `agoWord`. `spanName` is `yearSpan`.
- **Three fields in the data's header that the page never reads:** `unit`, `colourBy`, and the header's own `id`. On each checked kind, `source` and `_dates` are notes for us; the page ignores them.

That is the whole list. In all: about a dozen comment passages, five small dead bits of script, three unread fields in the data, and no dead styles.

## 2. How the page is put together

**Size.** 1,439 lines, 115 KB. The lab's page, `time-lab.html`, is 3,931 lines and 363 KB.

| Part | Lines, roughly |
|---|---|
| The opening comment, styles and markup | 230 |
| The table of sizes and words | 60 |
| Writing years short (Ga, Ma, ka, calendar years) | 45 |
| Laying out the rows and drawing the band | 265 |
| Gestures: the band, the arrows, the handle | 170 |
| Moving the span, *back*, focus, pin, rolling | 135 |
| The line's events | 100 |
| Panels: the kind's panel, More, How this works, Show | 190 |
| Building the two bands from their files | 55 |
| The small Earth | 80 |
| Hooks for the bench's own checks | 25 |

**What is clear.**

- The table at the top. Every size and every word on the page is there, and a change is one line.
- The two builders. One reads the Fossil Record's file and one reads the composers', and both hand the page the same thing: a tree of rows with ribbons. From there on, one piece of code lays out and draws both.
- The layout of rows. It walks the tree once, and does not care how deep it goes.
- Drawing while the band rolls. It redraws only what is in view.

**What is tangled.**

- **What she is reading is held in four places** that must be kept in step by hand: the copper name, the open panel, the events shown in copper on the line, and the selected event. This is the worst spot. Step 4's fault (a panel left open for a name no longer copper) came from here. **The same fault is still there in a fourth place**; see *Needs Michael's eye*, 1.
- **Where a name sits is worked out twice.** Once when the rows are laid out, to decide where a class's bracket goes. Once again when the row is drawn. The two sums are close but not the same: the drawing allows for bold type and the pin's dot, and the layout does not. A change to one that misses the other would let a bracket run into a name. This is the place a later step is most likely to break.
- **Order matters, and nothing says so.** How far the band can roll is only right just after the layout has run. The script calls the layout 12 times, often only to make that number fresh.
- **The page's state lives in ten loose bags** (`STR`, `VIEW`, `UI`, `lab`, `know`, `PANEL`, `ROWS`, `GEO`, `HITS`, `LINE_CACHE`). Any function may write to any of them. It works, and it is why the band cannot yet be lifted out and set down in another page.

**The same thing done in two places.**

- Names, as above.
- The memory of which events are on the line is cleared by hand in 8 places. It would clear itself: its key already includes everything those 8 places change. Harmless, but it teaches a reader that the clearing matters.
- About 80 of the bench's 199 named pieces of script share a name with one in the lab's page. About 30 are still word for word. The rest were copied and then changed: writing years short, the panel and its More, the events under the line, the arrows.

**The Fossil Record and the composers.** They are not two sets of code that ought to be one. They are one set, and it strains in a few places:

- The composers' wars (*things that lasted*) are threaded through the layout, the events, the taps and the panel as a special case.
- The script asks "is this the composers' band?" or "is this a life?" in about ten places.
- The two bands are described differently. The Fossil Record's opening event, oldest year and first word are in its file. The composers' opening event is in the script, named by its label, *Don Giovanni*.

**Where the code misleads.**

- **"A third band is only more data."** The script says this twice. It is not true. See section 3.
- **Short names that mean several things.** `GR` is the right gutter and also the list of open classes. `sel` makes a piece of the events' drawing, and elsewhere means "this row is selected". `lab` holds the year, on a page that is not the lab. `finish` completes a row in one place and ends a glide in another.
- **Older is larger.** Dates are millions of years ago, so a ribbon's `from` is a bigger number than its `to`, and the span's `a` is its recent end, at the right. It is consistent, and it is easy to write backwards.
- **A composer's `checked` is ignored.** Every life says *From memory, not yet checked*, whatever the file says.
- **The band's height depends on one hand-kept number:** 190 px, for everything on the page below the band. Step 4 added a line under the key. The page still fits at 1,024 × 768, but the number is a guess that each addition below the band makes worse.

## 3. Adding a kind

**Bats, inside Mammals, on land and in the air, is one entry in `stories/band-life.json`.** Nothing in the script changes. No list of names, no colours, no row heights, no count.

Mammals has no kinds inside it today, so it gains a list, `kinds`, and Bats goes in it:

```json
{
  "id": "bats",
  "label": "Bats",
  "ribbons": [
    { "place": "land", "from": 52, "to": 0, "goesOn": true },
    { "place": "air",  "from": 52, "to": 0, "goesOn": true }
  ],
  "events": [],
  "checked": false
}
```

The page sorts kinds by age itself, so the order in the file does not matter.

**Three things to know.**

- **Mammals becomes a class.** Its name goes into small capitals, its three ribbons become one striped bar, and a tap opens it. That follows from the data, with no code. But every kind you add families to will change this way.
- **A class's dates are kept by hand.** If Bats began at 56 Ma and Mammals' air ribbon begins at 52, the file must be edited at Mammals, Synapsids and every class above. The page does not work a class's dates out from its children, and it does not check. Today's file is right: I checked every child against its class and found none outside.
- **Mistakes are silent.** A kind with no ribbon never appears. Two kinds with one `id` log a warning that only a developer sees. An event the store does not have is skipped.

**A new class that holds other kinds:** data alone. It is any kind with a `kinds` list.

**A class three or four deep:** data alone. The file is four deep now (Animals, Backbones, Dinosaurs, Birds). I ran it five deep.

**A new band, beside the two:** not data alone. It needs:

- a line in the list of bands, and its file;
- a line where the files are loaded, which names the two bands one by one;
- a builder, if it is shaped like neither;
- its words. Any band built as a tree says *Fossils in the ocean from …* in its panel, *lived* in its key, and *Dates: the Paleobiology Database* on a checked row. Those words are the Fossil Record's, and they sit in the script;
- the address `?band=`, which knows only the composers.

About half a day would make a new band a matter of data.

**At 100 and at 150.** Measured, with these limits: on copies of the files, in Chrome without a screen, on a cloud machine, with invented kinds added inside ten of today's kinds, the system's serif type and no Earth. Your Mac and iPad were not involved.

| Kinds | Rows, all open | Height of them | The band rolls | A full redraw | A frame while rolling |
|---|---|---|---|---|---|
| 45, today | 37 | 609 px | 292 px | 1.9 ms | 0.2 ms |
| 100 | 82 | 1,293 px | 976 px | 2.0 ms | 0.2 ms |
| 150 | 132 | 2,106 px | 1,789 px | 2.2 ms | 0.2 ms |

- **Speed is no concern.** A frame has 16 ms. An iPad is several times slower than the test machine and still has room.
- **Row height does not change.** Rows are 15 to 33 px whatever the count.
- **The arrival does not change.** Classes arrive closed: five rows, at any count.
- **Rolling is the cost.** The band's window is 317 px at 1,024 × 768 (it is never less than 200 or more than 400). With all 150 open, that is nearly seven windows of rolling. A single class of 11 families took 165 px. A class of more than about 20 cannot be seen whole, even focused.
- **The tree of brackets held** at five deep and 18 classes open. A bracket sits just left of the names inside it, not in a fixed column, so depth alone does not run out of margin. It is busy to look at. Only *Seaweeds* fell inside its ribbon, as today.

**A short text on a tap.** A kind's entry would need one more field, say `"text"`. The panel ignores it today; showing it is one line of script, once. After that, text is data alone.

Could the store carry it? In part. All 256 of the store's events have a summary and a More, and 28 of the 45 kinds already name one or more of them. But an event tells of a moment (*First trilobites, about 521 million years ago*), and a kind lasts. For the store to carry a kind's text it would need a record shaped for a kind. That is a design question; see *Needs Michael's eye*, 5.

## 4. Merging with the Time Machine

**First, there are three pages**, and the prompt's name fits two of them:

- `experiments/time-band.html`, the bench. 1,439 lines.
- `experiments/time-lab.html`, titled *Time Lab*. 3,931 lines. This is the page the prompt asks about.
- `active/time-machine.html`, titled *Time Machine*. 647 lines. The older live page, drawn by the nested bar in `js/deep-time.js`.

**What the bench shares with the lab today.**

- **The store.** Both read `stories/deep-time-events.json`, all 256 events. The new events are already on the bench.
- **The shared scripts**, the same five at the same versions: colours and type, year arithmetic, the panel, the window that More opens in, and the text helpers of `deep-time.js`.
- **The Earth.** The same two modules at the same versions.
- **The line's arithmetic.** How a year becomes a pixel is word for word the same in both. A band drawn for one line fits the other.

**What it copied and changed:** writing years short, the panel and More, the events under the line, the arrows, the glide. About 50 pieces.

**What the lab has that the bench lacks:** the eight mosaics of tiles and *Select years*; the periods, their names and their panels; the two views, Time and The World; the large Earth with its flat map, cities, coastlines, markers and Places; Measure; the sound; Pick a time; years counted from the start; full screen.

**What the bench has that the lab lacks:** the band itself (ribbons, the tree, focus, pin, rolling); Show, to choose a band; *back*; a band in calendar years; a kind's own events in copper; a band with an oldest year of its own.

**Where they disagree.**

| | The lab | The bench |
|---|---|---|
| A date | Million years ago | The same. But where a pixel is a year or less it keeps to whole years, and over a billion years it writes every date in Ga |
| A span | Belongs to one of eight mosaics. An arrow snaps to that mosaic's tile | Any years at all, down to 10 million (10 for the composers). An arrow snaps to the pixel |
| Changing the span | Glides evenly | Glides so that it does not race through the small end |
| Events on the line | Every event in the span, heaviest first, dropping any within 3 px of one already drawn | Fifteen at most, heaviest first, spread evenly; the selected one and the tapped kind's own come first |
| An event's panel | Names its period, which can be tapped | No period |
| Going back | *unselect* puts back the last span | *back* puts back the span, the focus, the open classes, the roll, the name read and the year |

**What would have to be true of the bench before a merge.**

- **The band has an edge.** Today its drawing reaches into the page's ten bags. It needs one doorway: given a canvas, a file, a span and a year, it draws; it reports a tap.
- **One copy of each copied piece**, in a shared script both pages use.
- **One rule for a span**, and one for which events show.
- **Bands described wholly in their files.**

**The likelier route: the bench grows into the lab's place.** The lab's page is built around the mosaic: the mosaic in use decides the span, the snapping and the periods. The band was designed after you let that go. Focus widens to a class's own dates, which fit no tile. Moving the band into the lab's page means either bending the band to the tiles or cutting the mosaic out of 3,900 lines. Going the other way, the bench already has the lab's line, events, panels and Earth working, at a third of the size, and the lab's other parts can be brought across one at a time, each one a decision about whether it survives.

## 5. What I would do

The code is in good shape and needs little. In order:

**Safe now: cannot change what you see.**

1. Rewrite the head comment to describe the page as it is; the history is in the reports. Correct the stale comments, above all "a third band is only more data". *Half an hour. The next reader starts from the truth.*
2. Take out the five dead bits of script and the four second names. *Half an hour.*

**Worth doing before more kinds are added.**

3. A check of the data, in `tools/check-deploys.sh` or as the page loads: every `id` once, every kind with a ribbon, `from` older than `to`, every class spanning its children, every event in the store. *An hour or two. Eighty new entries cannot go wrong silently.*
4. One rule for where a name sits, used by both the layout and the drawing. *Half a day, with pictures to compare. More names will not collide with brackets.*
5. The panel left open after a tap on the empty band. *Ten minutes, on your word.*
6. A kind's `text` in its panel. *An hour, once you say where the text lives.*

**Worth doing before a merge.**

7. Bands described wholly in their files: shape, words, opening event, limits. *Half a day. A new band becomes data alone.*
8. One function for "what she is reading", so the name, the panel and the copper events cannot fall out of step. *Half a day.*
9. The band given its edge. *A day or two.*
10. The copied pieces moved to shared scripts. *A day or two. This touches the lab's page, which no step has yet been allowed to do.*

**Leave alone.**

- The hooks for the bench's checks. Every report's checks run through them.
- The name-in-a-gap fallback, until you decide about *Seaweeds*.
- The composers' wars. A special case, small, and it works.
- The timers that land a glide or a roll when the page is running no frames. Ugly, but the scripted checks in the pane lean on them.

## Needs Michael's eye

1. **A tap on the empty part of the band** lets the copper name go but leaves its panel open. Confirmed in the test page: read *Quilted*, tap below the rows, and the panel still says Quilted. This is the fault step 4 fixed in three places. Fix it here too, or is a tap on nothing meant to leave the panel?
2. **Who keeps a class's dates?** By hand, as now, or worked out by the page from the kinds inside it. Report 04's rule is that a class spans its children, which the page could simply do.
3. **Kinds turning into classes.** Adding families inside Mammals makes Mammals a striped bar that opens. With 60 to 80 more, most of today's single kinds will change this way. The arrival stays as it is.
4. **Large classes.** The band's window shows 13 to 26 rows. A class of 30 families rolls even when focused. Smaller classes, or a taller band?
5. **Where a kind's text lives.** In the band's file, or in the store as a new sort of record that goes through the editor pass.
6. **Which page is retired.** The lab, the older *Time Machine* in `active/`, or both.
7. **A span of any years, or a span of tiles.** The bench and the lab disagree, and a merge must choose.
8. **How many events on the line.** Fifteen, spread evenly; or all that fit.
