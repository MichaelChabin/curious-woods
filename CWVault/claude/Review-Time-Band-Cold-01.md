---
status: A cold review, 7 Dec 2026. Asked for by Michael ("an objective assessment of this tool"). Written by a fresh reviewer that had seen none of the time band chats. It was given only the sketch (Sketches-2026-12-06/focus-and-roll-05.html), the audience and the makers' stated goals, and was told to find what is wrong. It read the source and used the sketch in a headless browser at 1180 × 820, 820 × 1180 and 390 × 844, with mouse events and simulated touch. Nothing here is Michael's word, and the chat has not confirmed every finding. The reviewer is a model, not a child: its bet about a ten-year-old is a guess.
role: An outside eye on the frozen sketch before step 3 of the bench is built: what a newcomer would understand and misunderstand, which gestures are fragile, what wrong ideas the picture could plant, whether the design generalises, and the five most serious problems.
related: Worknote-Time-Band-03.md, Prompt-Revise-Time-Band-Bench-03-01.md, Sketches-2026-12-06/focus-and-roll-05.html
updated: 2026-12-07
---

# The time band: a cold review, 7 Dec 2026

The reviewer's report, as it arrived. No JavaScript errors at any size.

## A. First 30 seconds

**A cold adult** sees a Gantt chart: horizontal bars, time running left to right to "now", three colours. Most will work out sea, land and air once they find the key, which sits small and grey below the band.

They will misunderstand:

- **Life seems to start at 720 Ma.** Cells, Plants and Fungi all run flush to the left edge with nothing to say they continue. The three bars appear to begin together at "Snowball one".
- **Animals looks empty.** It is open, so it is drawn as 1px hairlines with a name; the other rows have fat bars.
- **"The year on the line is 66 Ma"** is cryptic, and it is not a year. "Ma" and "Ga" are never explained.
- **The dot on the line** looks important but nothing says what it is for.
- **The gestures table** will be read as the manual. Without it almost nothing here is findable; with it, the tool is not being tested cold.

**A ten-year-old** gets less:

- "Ma" means nothing, and "Snowball one", "The thaw", "Bone" and "Plate-skins" are labels without a way in.
- Names are plain 12px black text and do not look touchable.
- Nothing invites a first touch: no creature, no question, no motion.
- She will probably tap a bar, not a name, and nothing happens.
- What she can honestly get from the still picture is that blue starts before green before ochre in several rows, and that things further down start further right. That is a real start.

## B. Discoverability and fragility

- **Tap a name.** Found by accident at best. The answer appears at the top of the page, far from the finger. Tapping a ribbon does nothing, which is the more natural target.
- **Second tap focuses.** Not discoverable, and dangerous. There is no time limit: tap Mammals, wait 3 seconds, tap the line, tap Mammals again, and everything else vanishes. People expect a second tap to deselect.
- **Triangles.** Adults will recognise them. They are 9px, with a hit area of 24 by 15 to 33px, and sit 13px from a name that does something different. Rows are 15px apart and names 14px tall, so a finger covers three rows.
- **A tapped triangle runs away.** Opening Dinosaurs auto-rolled the band and moved its triangle 75px up. A second tap on the same spot selected Allosaurs instead of closing Dinosaurs.
- **Drag sideways selects time.** On a touch screen everyone expects sideways to pan and pinch to zoom; neither exists. Once widened there is no way to slide along time; you go back and select again.
- **The selection covers the names.** While a selection is up, tapping a name inside it widens instead.
- **Narrow selections fail quietly.** A 12px drag zoomed to an 8 Ma window where every row is an edge-to-edge bar with no events. Below 0.5 Ma the tap silently drops the selection.
- **Drag up or down rolls, but traps the page.** It only works when the band overflows; otherwise it is dead. The band never lets a finger on it scroll the page, at any of the three sizes. On a phone the band is most of the screen.
- **The dot.** It is found, but its effect is almost invisible: a hairline, and ribbons alive at that year go from 4px to 7px. At the opening view nearly everything is alive, so nothing changes. Tapping a first-row event label moves the dot; second-row labels do nothing.
- **Words above the band (the trail).** Clear, and they work.
- **The key.** The places are restyled to look like legend text, so nobody will tap them. That is a pity, because picking out "on land" is one of the best views.
- **Pin.** It works, but the word only appears in the header after a tap.

Things that broke or behaved oddly:

- **"back" restores too little.** After focusing Sharks and pressing back, the header still read "Animals › Backbones › Sharks" over a Dinosaurs view. The dot also stays wherever widening clamped it.
- **"the opening view" keeps pins.** Pinned rows were still there afterwards. (This is as designed; Michael thought it might be right.)
- **A pinned kind outside the visible years disappears.** Pin Quilted, focus Dinosaurs: its row is an empty gap above the dotted line.
- **A pinned kind leaves its family.** Tyrants pinned is missing from the Dinosaurs staircase.
- **"earlier" keeps the right-hand end.** After widening to 284–149 Ma it gave "3.8 Ga to 0.15 Ga". The dot then reads "0.07 Ga".
- **"back" appears where "earlier" was.** Two taps on that spot go out and straight back.
- **Focus on a leaf is a dead end.** Sharks or Quilted gives one full-width bar; Quilted also has no events and the dot jammed at the edge. "close all" from there leaves four featureless bars at 575–539 Ma.
- **Stuck headings look disabled.** The "more above" fade washes over them.
- **An event label is clipped** at the right edge after widening.
- **The page jumps.** The band shifts 7 to 17px when the header gains a line, and the key and notes move every time the band's height changes.
- **Possible touch bug.** With simulated touch at 1180 and 820 wide, the first tap on a selection after a touch drag produced no click (4 of 4 tries); the second tap worked. With the mouse, and at phone size, it was fine. It may be an artefact of the test harness; test on a real iPad.

## C. Reading the picture

- **Staircase.** Clearly visible inside Backbones, Joints and Dinosaurs once opened; these are the best screens. It is not visible on the opening screen, where three of the four top rows are clipped. On "earlier" the top-level staircase appears, but everything after Cells is crushed into the right-hand sixth.
- **Sea first, land a step behind.** Yes, this reads in Plants, Shells, Backbones and Reptiles, and strongly with "on land" picked out in the key. It is the sketch's most successful claim. Cells weakens it with a faint land ribbon the full width of the opening view.
- **Multi-ribbon rows.** Two or three fat ribbons read well. The opened headings do not: three 1px hairlines 3px apart cannot be told apart by colour. Mammals' small air and sea ribbons read as scraps but are intelligible.
- **The name cuts a hole in its own ribbon.** Elsewhere a break in a ribbon means absence. On the phone, Birds is two stubs with a word between them, and most ribbons are mostly label.
- **The bracket line is not at the start date.** The vertical line for an opened group is drawn 18px to the left of when the group began (about 12 Ma at the opening scale). Anyone reading it against the line gets the wrong date. When the start is off-screen it sits at the left margin and means nothing.
- **Colour.** Under simulated deuteranopia and protanopia, land goes olive-brown and air mustard. They are separable by lightness but close; sea is safe. In greyscale, land and sea are nearly the same.
- **"Hard to date".** Faint is a paler version of the place colour, but the key shows a grey swatch that matches no ribbon. Faint green can read as a fourth kind of place.
- **Events.** The cluster around 470–430 Ma (Plants ashore, Bone, Jaws, Animals ashore) cannot be matched to its ticks.
- **Phone.** Events are dropped silently, including "The asteroid", though the dot sits on it at the start.
- **Portrait.** It works and is merely tighter. The band is capped at 400px even with half the screen empty, so rolling is forced when it need not be.
- **Type.** 11 to 13px grey text is small for the adults who will see it first.

## D. Wrong ideas this could plant

- **Ancestry from nesting.** Indentation, brackets and a trail "Life › Animals › Backbones › Dinosaurs" look like a family tree. The header says "showing only Dinosaurs and where it came from", which is a descent claim outright.
- **A ladder of progress.** Rows are sorted by first appearance, so Mammals sits below Dinosaurs. Goal 1 says "complexity takes time", but the picture shows order of appearance only. A child will read down as "more advanced".
- **A ribbon ending means "died out".** Synapsids ends at 120 Ma while Mammals, which are synapsids, runs on as a separate row. The ochre ribbon after the asteroid in the Dinosaurs row is the honest counter-example; the same care is needed everywhere.
- **Siblings that are not siblings.** Cells sits beside Plants and Animals, as if those were not cells. "Shells" contains insects and spiders. Animals is only Shells and Backbones, with no worms, jellies or sponges. "Quilted" sits under Cells.
- **One place ribbon, many animals.** "Reptiles in the sea until 66 Ma" says reptiles left the sea. Group ribbons are the union of quite different creatures.
- **Crisp ends claim crisp knowledge.** Square ends at exact positions say "began here". Only three ribbons are faint. "Evidence of life" is the sole hint that these are first fossils.
- **The left edge reads as a beginning.** So does any widened window.
- **Constant thickness.** The Great Dying leaves no mark on any ribbon that survives it. Nothing ends at 252 Ma on the opening screen or in Backbones; only Trilobites and Sea scorpions do, inside Joints. So "many ribbons ending on one line" is true only for the asteroid.
- **Thickness changes with the dot.** It can read as "more of them".
- **No fixed scale.** Every focus rescales time with no scale cue, so bar lengths cannot be compared between views.

## E. Generalising

What the design really is: intervals, in a tree, sorted by start, coloured by one three-valued attribute, over linear time ending at "now".

- **Composers: partly.** Sorted lifelines are a proven picture. But lives are short bars in a long window, so labels will sit outside the ribbons. There is no natural tree (period, country and teacher overlap). Three colours need a new meaning. Works and premieres are points inside a life, and ribbons carry no internal marks. Hundreds of 15px rows will not survive touch.
- **Geology: poorly.** Eons, eras and periods abut and never overlap, so a staircase wastes a row per tile; one segmented strip is the natural form. Ice ages and supercontinents recur, and same-row gaps are already used for labels. Oxygen, temperature and sea level are curves.
- **Before the Earth: no.** The interesting events fall in the first seconds, minutes and 380,000 years of 13.8 billion. A linear band cannot show them. It needs a log scale or a different tool.
- **Hard-wired in the sketch.** Units, "now" on the right, the three places, 720 and 3800, and "Still here". That is fine for a sketch, but each is a decision the other subjects will reopen.

**On magnitude:** the reviewer agrees the band does not convey it, with one qualification. The band works against magnitude, because every focus stretches the chosen span to the same width. The "earlier" view is the exception: animals squeezed into the last sixth, Homo sapiens indistinguishable from the edge. A thin fixed strip of the whole 3.8 Ga with the current window marked would give orientation and a taste of scale at once.

## F. The five most serious problems

1. **The touch model fights the hand.** A child alone will lose the picture by accident (second-tap focus, 14px targets, sideways drag that is not pan, a band that swallows page scrolling) and conclude it is broken. Cheapest fix: put a "focus" word beside "pin" and drop second-tap, make the whole row the tap target at 28px or more, and let the page scroll when the band has nothing to roll.
2. **Nesting and square ends teach ancestry and extinction that are not meant.** These are the ideas that stick. Cheapest fix: delete "and where it came from", make sure no kind ends where its descendants carry on as a sibling (Synapsids), and end such ribbons with a hand-off mark instead of a stop.
3. **The opening screen hides the beginning and the staircase.** The first impression is that three kinds started together at 720 Ma. Cheapest fix: fade the clipped ribbons out at the left edge and move "earlier" to the left end of the line, where the question arises.
4. **The dot does almost nothing, and mass extinction is not shown.** The most inviting control gives no reward. Cheapest fix: dim every ribbon not alive at the dot's year, run event lines up through the band, and list in the header what ends there.
5. **She cannot keep her place.** Time rescales silently, there is no pan, "back" restores only part of the state, pins vanish, and the page jumps. Cheapest fix: the fixed whole-span strip with the window marked (drag it to pan), and have "back" restore selection, dot and pins.

## G. What is genuinely strong

- Sea, then land, then air as stacked ribbons under one name is clear and memorable; picking out a place in the key makes it striking.
- The focused Dinosaurs view with the dot on the asteroid is the one screen that tells a story unaided: every green ribbon stops on the line, and Birds carries on in ochre.
- Pinning Tyrants above Sharks worked first time and put two things on one time scale. It is a good idea.
- The words-above-the-band trail is the one navigation device that needed no explanation.
- The restraint is right: no cartoon, plain names ("Backbones", "Long-necks"), and an honest "hard to date".

## H. The bet

As it stands, no: the reviewer would bet a ten-year-old alone gives it under a minute. The picture is good once someone has opened Backbones and Dinosaurs for her, but the opening screen neither invites a touch nor rewards the first one, and the gestures that matter are hidden or easy to trigger by mistake. For an interested adult with the gestures table in view it is a promising sketch. The single thing that would most change the answer is the first touch: tapping anywhere on a row, ribbon included, should do something visible and reversible right there, with the name and one plain sentence beside the finger and "open", "focus" and "pin" offered in words. If the first tap pays, she will find the rest; then problem 2 becomes the one that matters most.
