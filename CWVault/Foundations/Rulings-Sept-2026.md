---
status: Rulings — 14 Sept 2026, from the brain-series sessions; amended 15 Sept (dates), 16 Sept (picture placement; instructions to the child; the Maya flag and Remember; gestures across tools; images as evidence), 18 Sept (colour; a picture in a window; the three conflicts reconciled), 19–20 Sept (the gallery: what comes and goes; the paintings as stories; Spec-Gallery), 25 Sept (the practice list exists; the home screen). Canonical until Michael says otherwise; where this contradicts CW-System-Foundation.md, ask. Where it contradicts UI-Language.md or other earlier design documents, this wins. One copy lives in the project and one in the vault; the manager chat keeps them identical. If they differ, tell the manager chat and don't guess., 30 Sept (the map at the story's year), 13 Nov (the Brain lab, carried in 23 Nov)
role: The decisions that came out of building The Man Who Learned Without Knowing, Three at a Glance and About Your Brain, written down so no later session relitigates them.
---

# Rulings, September 2026

## Dates

*Superseded 17 Nov 2026 by Ruling-Dates-01.md.*
In prose, conventional years, full stop: 1953, 1874, 2008. Michael's reason: "1953 is a word, not a number." The "after the ice" count (11,953) is retired from story text and the atlas.

After-the-ice years are **not** eliminated. They stay on the timeline, where they are distances, not labels. The scale of time is the timeline's job, not the date's. Whether the timeline runs before a story or hangs in the gallery is a separate question (see What-CW-Is; currently leaning gallery).

*(An earlier text of this entry said "retired everywhere, timelines included." That was superseded by Michael on 15 Sept and is wrong.)*

## Colour (18 Sept 2026)

**The glass palettes in `palettes.json` are a source, not a constraint.** They were pulled from glass and paintings, they sit well together, and a page built from them will look right, which is why they are the first place to look. But a tool may use colours outside them when the job needs it, and `palettes.json` stays what it is: the palette of the Glass labs, with its chemical recipes, not a site-wide law.

What holds everywhere is the weaker rule. Whatever a page uses must sit comfortably beside the rest of the site, and it must do its own job first. A map's job is to be read: height has to read as height and ice has to read as ice, and no palette gets to override that. Michael's reason: "The glass colours should not be restrictions."

The first case was the map palette. Hokusai gave a beautiful ocean and then painted Greenland the colour of desert, because iron oxide is what the ramp reaches at altitude, and the same iron oxide is a near-twin of the vermilion a story marks its places with, so the marks disappeared into the mountains. The map got its own ground colours. See `Spec-Maps.md`.

## The Maya flag, and "I want to Remember this" (16 Sept 2026)

Maya is an implementation of Claude that ships later. **Everything we build carries a Maya flag**, one global switch saying whether she is present, and behavior may legitimately differ on each side of it. Build both sides from the start; don't retrofit.

The first thing that hangs off the flag is the Remember inscription.

**Maya present:** "I want to Remember this" is there all the time, exactly as `UI-Language.md` §4 describes: permanent, unfading, the one fixed point. It can afford to be always available because Maya can find out what the child actually wants to remember. She can ask.

**Maya absent (today):** the inscription appears **only** when the text explicitly refers to it, fading in as that reference comes near, and only with a promise of what it will do: that it will put a specific thing in her practice queue. Without Maya there is nobody to work out what she meant, so an always-present button would be a button that does nothing in particular. A story that summons it must name what goes in the queue.

Two consequences. First, the `#remember` element in Glass Geometry is a placeholder with no handler, so today it should not be on screen at all; it is not "permanent but broken," it is "not yet summoned." Second, with Maya absent the inscription arrives inline where the text calls it, which a single column handles naturally. Where it lives in one column *with* Maya present is still open.

The practice list exists (25 Sept: `practice.html`, filled by `js/remember.js`, on her device only). Remember may promise it. The practice itself, the tapping, does not exist yet, and nothing may promise that.

## The brain
One painting, two views (outside, cutaway), one set of region tables. It lives in two places and must stay one thing:

*Standalone*: About Your Brain, in the gallery. The mini-atlas: regions, names, plain explanations, ten experiences that light up pathways, speed control, museum-exhibit stance.

*Inside stories*: the same engine, with the controls the story needs and no others. A story may call it more than once; each call is a separate picture with its own starting state.

## Pictures in a story

**A picture belongs to a stretch of text, and the text must name it.** That much holds in every arrangement. There are three arrangements for a picture the text stops for, and the story says which, once, in its frontmatter: `placement: panel`, `placement: beside`, or `placement: across`.

*Panel* is the original two-column layout of `UI-Language.md`: narrative right, a single left panel that shows whichever picture belongs to the text nearest the middle of the window. Pictures swap; the reading eye never moves. The Man Who Learned Without Knowing is built this way. Right for a story with one or two interactives that arrive at different moments.

*Beside* (16 Sept, Michael, on Three at a Glance) is also two columns, but nothing swaps: every picture is present, sitting beside the text that names it and scrolling with the story. Michael preferred it for a story with several experiments: no experiment waits on another, and it is plain that they are separate experiments, titled *Experiment 1*, *Experiment 2*, and so on. Three at a Glance is built this way.

*Across* (16 Sept) is for a picture that needs width: a construction, a grid, a bench the child works in. It runs the full width of the text column and the story continues underneath. There is no side panel in this arrangement at all; the page is one column. Anything the picture needs (a palette, tool words) belongs to the picture and sits where the picture puts it. Supporting images sit in the flow of the text, at full column width. Michael's reason: geometry doesn't fit in a side panel.

What made the original rule good is preserved in all three: the reading eye never has to negotiate with an image.

**Which is the default** for a new story is not yet ruled; until it is, the story chat chooses and says why in its notes. Working guidance: one or two interactives, *panel*; several experiments, *beside*; anything wide, *across*.

**The naming words follow the placement.** With *panel* or *beside*, the text says "on the left" ("Tap the brain on the left…"). With *across*, it says "here" or "below" or just names the thing ("The table below is yours now"). A story must not say "on the left" about a picture that runs across the page.

**What a picture keeps.** When its text moves off (in *panel*, when it swaps out): a picture she can only *look at* resets to its starting state; a picture she *works in* keeps what she made. The star story was the first case ("her trips are hers and stay") and it is now the general rule, not an exception.

**A picture in a window (18 Sept 2026).** The arrangements above are for a picture the text stops for. A picture may also arrive because she tapped a name: a small map answering *where is that*, a timeline event opening what it holds. That one is not placed by the text at all; it opens over the page, answers, and shuts. It is not a new invention: it is the picker window Glass Geometry already uses (backdrop, drag handle, close), so it opens in a thing she knows how to shut. Nothing instructs her to open it; the name she tapped was the instruction.

## Images that support a story (16 Sept 2026)
Every image is evidence, not decoration. Each one answers a question the text raises: did people really do this, is this a real thing, what is it actually made of. An image that only makes the page prettier is left out; so is one that shows her something she can already picture (a honeycomb, ice on a window). Source and licence are recorded in the story's frontmatter.

## The gallery
The child's home page is her *gallery*, not a dashboard. Works hang like paintings in a show: each in a coloured frame that suits the picture (frame widths vary for looks, not meaning), a thin mat, the title centred below in one type; sizes vary; the wall flows and nothing overlaps. Below a hairline: Practice centred, the copper ensō with no title, about a third larger than a plaque; at the right, three plaques of one size, Saved Stories, Labs, Experiments, with no pictures. Spec-Gallery.md is the build.

**What comes and goes (19 Sept).** The wall is rehung each visit, always appealing and never the same. A story she has finished comes down next visit unless she has kept it, and another goes up. Kept stories live in Saved Stories; what she wants to remember goes to Practice; her trail is disposable. All of it on her device, nowhere else.

**A story's gallery picture is a detail of the story itself**: its hook image, hung whole at its own proportions (a painting or print is never cropped; the Great Wave is the Great Wave), or the story's own interactive drawn as a mark (the star story's tilted star with a copper dot). Only the drawn marks are square. What it is never is artwork made only to be an icon, and it is not the tab icon, which is a separate square PNG for the browser. The story's frontmatter names the picture, the frame colour, an optional frame width, and a size; the build hangs it. *(21 Sept: "square crop" in earlier texts was wrong and caused the first gallery build to crop the Wave; corrected everywhere.)*

**The paintings are stories too (19 Sept).** Any picture that hangs earns a story of its own: who made it, how (a woodcut), the pigments, or a brief introduction to a famous or appealing work ("this is not a pipe").

## Timeline references
Every story gets a one-line explanation for the moment a child taps it on a timeline. One beat, adult register, no "learn about". For the star story: *Henry lost the ability to remember anything new. His hand kept learning anyway.*

## Voice
Story-Voice.md is the full statement. In brief: first person is the narrator's and never claims an experience; testimony is third person by name ("Michael tried this and he says…"); roles are specific (neurosurgeon, neuropsychologist, not "doctor"); sources are primary or peer-reviewed, and for the brain, neuroscience (Dehaene, Milner, Schwarzlose, Iversen at McMaster, Hart), never education research; positives first; a story shows a technique, it never prescribes one; a short References section follows More.

## Instructions to the child (16 Sept 2026)
Narrative may be elegant. Instructions must be literal. Where a story tells her to do something, it names the gesture and the word on the screen, in that order, with no metaphor in between: "tap *Just the glass*", not "hold it up to the light, which on this table means *Just the glass*". The word in the story must match the word on the screen exactly. *Tap* is the verb everywhere, for mouse and finger both.

## Gestures across tools (16 Sept 2026)
When a new tool or bench needs a gesture, or two gestures collide, **Glass Geometry decides first; if it has no answer, the multiplication lab (Glass) decides.** Only if neither has an answer is a new gesture invented, and then it is named and brought to Michael, not slipped in. The effect is that a gesture she has learned in one tool means the same thing in the next.

## Practice, her list, and the home screen (25 Sept 2026)

**The list.** "I want to Remember this" puts an item on her practice list: title, the story it came from, a link back. The list is a plain page, `practice.html`, opened by the ensō in the gallery and by the note under any Remember word. Each line has "take it off the list" under it. No dates, no counts, nothing scored. It lives in her browser's storage on her device and nowhere else, which is the privacy rule doing its job.

**The catch.** Safari on iPhone and iPad may clear a site's storage after about seven days without a visit, unless the site has been added to the home screen. A home-screen copy keeps its own storage, separate from Safari's, so anything kept in Safari before adding is not in the home-screen copy. Chrome and desktop browsers don't do this.

**What follows.** The site declares itself as an app (a manifest, a name, the ensō or star as its icon, the wall colour), so that when she adds it to the home screen it opens full-screen with its own icon. And there is one quiet invitation, in Safari on iPhone and iPad only, only when the site isn't on the home screen yet, dismissable, never shown again once added: "To keep this list, add Curious Woods to your home screen: tap Share, then Add to Home Screen." Literal instruction, per the Instructions ruling.

**Where the invitation appears is open** (see below). Two candidates: on the gallery on her first visit, before she has kept anything (so nothing is stranded in Safari's storage); or at the moment she first taps Remember, under the note "In your practice list" (so the invitation arrives when it means something, at the cost of one item that may need re-keeping). The manager chat recommends the second: it is the earned-interface rule, and one item is a small price.

## The default picture placement (ruled 1 Oct 2026)

A story's picture goes in the **left column** — `panel` or `beside` — unless the picture needs the width, and then `across`. Michael's yes, 1 Oct. Open since 22 Sept; every story written in between had to guess.

Which of the two left-column forms: *panel* when one or two pictures arrive at different moments and can swap; *beside* when several are present at once and each sits by the text that names it.

## A lab is a place, and she adjusts to one new thing (ruled 1 Oct 2026)

A lab is the constant; a story is the variable. When a child opens a lab she should recognise it instantly, whichever door she came through, and find **one new thing** in front of her and nothing else moved. Michael's reason: that is the whole value of coming back to something she already knows how to use.

Two things follow.

**A lab must be complete standing alone.** Stained Glass hangs in the gallery as a work in its own right, and a child may walk into it having read no story. So everything she needs when nobody sent her belongs to the lab, not to the page that called it: the picker window, *How this works*, *New*, *Save* and its choices, the palette, the tool words. A story does not hand her tools. It tells her what is already in the room.

**A lab is served to stories as a shelf module, never embedded as an application.** One home per capability, as the spine has one door per capability (`Geometry-Spine.md`). If each story solved embedding for itself, six stories would end up with six slightly different tables, which is the fragmentation the spine exists to prevent — the same failure, one level down, in the code.

*The first case:* Stained Glass is still a 240 kB standalone page, and no story page has ever framed another page. Extracting it into a shelf module is the step-one investment the geometry series rests on, and it is owed before the second geometry story, not after.

## Capability levels: one lab, powers withheld (ruled 1 Oct 2026)

Circles-only geometry is **not a tool and not a property of a story**. It is a named **level** of the one lab — a set of powers the lab knows how to withhold — and any story asks for the level it needs by name.

Michael's question was whether *The Glass Rose* (a story) and circles-only geometry (a capability) are two things. They are, and conflating them is why the Labs Ledger carried a tool called *Making a Rose* that was never a tool. But a separate `geometry-1-circles` file is the wrong fix: it forks the app, against the shelf-module ruling above, and it breaks *a lab is a place* — meeting a circles tool and later a lines tool is meeting two rooms, not one room gaining a power.

**The level names are the spine's steps** (`Geometry-Spine.md`). A story asks for `circles`, `lines`, `both`, `grid`, and so on. So the spine is not only an editorial outline; it is a parameter the lab takes. A later story on the same step — the hexagram, say — asks for `circles` and inherits everything the rose established without re-specifying anything.

**Withholding needs no explanation**, per the Marauder's Map rule: a control that is not possible is simply not there, never greyed out. At level `circles` the straightedge gesture does not exist, and nothing says so.

**A level is a floor, not a ceiling.** She gets at least what the story needs, plus any power she has already earned elsewhere; the lab never takes a power away. Taking one back is "she adjusts to one new thing" running backwards. The cost is that a child who has done Wright could short-cut the rose — which is fine, because she would be solving it another way, and the story's point survives.

## Benches
Three skeletons cover most brain-series interactives: Flash, Creep, Trace (Spec-Trace-Bench.md). A new puzzle is a new road or rule, never a new program. Nothing is scored, ranked, or congratulated; counts appear only when she asks for the graph.

## The map at the story's year (30 Sept 2026)
A story's World section opens on the world as it was in the story's own year. The layers that change with time — the sea, the ice, the Sahara (Spec-Maps, *Time on the map*) — belong to the map engine, and a story borrows them by naming its year; Van Gogh's World shows today's sea, a story set eight thousand years ago shows Doggerland. A story that spans a change lets the timeline drive it. Michael's reason: the goal is one capable map-and-time lab whose capabilities any story can call, so what the lab can show, the story shows. The timeline and the maps are one thread from this date.

## What still needs a ruling
Where the home-screen invitation appears (gallery on first visit, or at first Remember). Whether gallery size means anything, and whether the hang is fixed or shuffles. Whether the two-brain comparison should ever be side by side. Where the Remember inscription lives in a one-column story when Maya *is* present. Where After the Ice hangs and how it starts: settled, 15 Nov 2026 (Michael: the After the Ice page can go; the Time Machine takes its place; marked here 25 Nov 2026). Draft 3 of the star story document, to match the page.

## Deep time (6 Oct 2026)
Michael's rulings for the deep-time Time Machine, given as `Labs/Time/Plan-Deep-Time.md` Stage 0 wrote them ("the rulings as the plan has them"):
1. **The tree, and six chunks.** The chunk tree is a file, `stories/deep-time.json`. Its cuts fall where the evidence changes kind (zircons alone to 4.4 billion, surviving rock from 4.0, undisputed fossils from 3.5, rock that records the air from 2.4, things hard enough to keep from 539 million, seafloor stripes from 200 million, ice cores at the end), and every bar carries one line saying what it is known from. The fifth chunk splits at 539: *the end of boredom* stops there, and a sixth, the visible world, runs from 539 to now.
2. **How a deep line counts.** Deep lines say *ago* only, in billions, millions and thousands of years. The ordinary (BCE) reading is absent. *Years after zero* appears only on After the Ice and the lines below it. This settles the line CW-Date-Convention.md deferred.
3. **The globe gesture.** Drag turns the globe, tilting for north and south and turning about the pole for east and west. Drawing happens only with a drawing tool chosen. This answers the question Spec-Map-Lab.md left open.
   *Amended 6 Oct, evening, from Michael's iPad test:* the globe has a standard view. At rest the north pole is at the top and the south at the bottom. The poles are the limits: tilting stops when either pole faces us. The equator runs east–west, and a drag from left to right moves the surface east whatever the tilt, right to left west, with no limit. (The first build tilted backwards and past the pole, from a sign error; the picture that showed it is in the session of 6 Oct.)
And, earlier the same day: **the continents move for real** — pieces with plate identities and sampled rotations, each turned to its year — never a crossfade of stills.
4. **Three more, 7 Oct 2026, on reading the first seventy deep events.** *Life* is a kind in the closed list (sky, earth, crop, craft, object, place, person, text, life), for living things that are neither crop nor animal; more may follow. A deep event may have no place: "this makes sense if there is no honest way to show a location." An age given only as a span or a minimum is shown as a plain dot for now; spans in particular may want showing later.

## The one timeline (9 Oct 2026)
Michael, 9 Oct, answering twelve questions put to him with Claude's advice ("yes to everything but the descent"), on his page of current thinking `Archive/Reports/Timeline-Format-Thinking-Oct08.md`:
1. **His 8 Oct page rules the shape.** One zoomable timeline from the Big Bang to now; Deep Time and the Time Machine become one continuous zoom, the last 12,000 years the deepest drop-down; the Time Machine's envelope and funnel at every level; the filled bars retired. The page's details stay open where it says so.
2. **Periods are his five** (the young Earth, First life, Oxygen arrives, Ancestors, Animals, with Animals dropping down to the sea, the land, the dinosaurs and after), plainly named, in place of the six chunks of 6 Oct. Each bar keeps its *known from* line.
   *Replaced 10 Oct 2026 (Michael, the periods chat):* the tree is `Labs/Time/Periods-Deep.md` — thirty periods, the specialists' divisions kept and renamed so that each line's names read as its story (Molten, Oceans, Oxygen, Big cells, Animals; Soft bodies, Trilobites, Dinosaurs, Mammals; …; Hippos in London, Ice sheets, After the ice), the official name said small under each; no period named for us. Each period a band in a glass colour from the palettes. Built the same day (`Prompt-Build-Timeline-Stack.md`).
3. **Before the Earth** (13.8 to 4.57 billion years) is one rung above the Earth, built last.
4. **A line's left edge reads 0 and years ago together.** BCE is still absent from deep lines; a story may pin zero to an event.
   *Amended the same night (Michael, from his second chat of 9 Oct):* the 0 goes. Lines count ago only, with two dates at their ends; every line carries one centred label with its name and its length (`The dinosaurs, 186 million years`). "How long did it take?" is answered by a measurement between two ends, and a story sets those ends instead of pinning a zero. The brief's lane D (`claude/Archive/Prompt-Build-One-Timeline.md`) builds it.
5. **The hand-over.** When the last rung opens, the Time Machine's own lines appear beneath it, with the map and the summary; the Time Machine reads the one store and its September file retires.
6. **The descent on first visit: deferred.** Michael: "let's wait for that."
7. **The column** is Geometry's left column, holding only the words that act; the explaining paragraphs go into How this works.
8. **Pictures in a More** are a later round.
9. **Landmarks** begin with his eight starred ones, their dates checked as the batches were.
10. **Four small points:** the tree's root extends so the oldest grains draw; the ten uncertain ages and the three `idea` kinds wait for a later pass; the Jōmon pots sit on the ice-ages bar as a September blurb for now.
11. **Out, for now:** textures, the atmosphere rim, the per-pixel globe, the Edge of Knowing story.
12. **The iPad test comes after the rebuild.**
And five things of his own the same morning, "more important": past the ice ages the flat map alone fills its area; the map's words go below the map, and the event's summary stays above it; as the marker passes an event, its name and summary are posted (an experiment: "it may be too much"); the curves want a *graph* tool in the column that explains which line each curve belongs to, switches to that line and plays through it, and opens a panel saying what she is looking at; events are vertical bars, not dots, with the tail running from the bar. The first, second, third and fifth were built the same day on `active/deep-time.html`; the fourth is in the Stage 7 brief, `claude/Archive/Prompt-Build-One-Timeline.md`.
13. **The stack and the look, 12 Oct 2026 (Michael, by prompt; built the same day).** Events show on the deepest line only: opening a period beneath puts away the events of the lines above (so the 10 Oct "show me this" tap is retired; a tap on a period open higher in the stack makes its line the deepest). No arrival run when After the ice appears. Ages are written short, Ba, Ma, ka: a line's title is its name and the age it begins at, "Animals 720 Ma", in the margin, the Earth's the same, and the dates row above a line goes; the readout at the top left is the deepest line's range, "Earth 4.6 Ba to today". Every band is twice as thick and coloured, Oceans too; an event's line touches the band's bottom; the knob sits above the band with its line down to the band's top and its age beside it. Through Molten the globe fades, magma to black to blue, with the age. Asked and open: textures on the globe and the drifting pieces (out on 9 Oct, point 11); what the map shows once it has zoomed to a tapped event's place.
14. **The globe, the zoom, and the ice, 12 Oct 2026, evening (Michael, in a chat on the iPad, reading the board's open items).** Point 11 is lifted: textures on the globe and the drifting pieces, the atmosphere rim and the per-pixel globe are in; the texture pass is engine work in `globe.js`. *The Edge of Knowing* is a gallery story, and its lab is an interactive on the seafloor stripes: she sees the pattern and reconstructs from it where a drifting continent was. After the map zooms to a tapped event's place, it shows the other events of the currently open line that fall inside the box, as places she can tap. A dozen modern cities ride the continents as they move, an option she turns on: San Francisco, Mexico City, Montreal, Buenos Aires, Paris, Moscow, Nairobi, Delhi, Beijing, Tokyo, Melbourne, and one more if a plate wants a marker; each is pinned to its plate and turned with it, and fades out before its continent exists as a piece. The ice layer goes in now, from the PMIP4 redistribution of ICE-6G_C, cited on the page (Peltier et al. 2015, via PMIP4); the letter to Peltier is no longer waited on. "Earth" without the article is right and the tree changes to match; the ka unit stands.
    *Built 12 Oct, evening (Claude Code, from `claude/Archive/Prompt-Build-Globe-Cities-Ice.md` on Michael's answers of 12 Oct late, on the branch `globe-cities-ice`, not pushed): the rename (part 6), the ice from PMIP4 (part 4; Spec-Maps records it), the zoom finished on the ground map (part 2; marks on the deep flat map listed as engine work), the skin, the rim and Molten to black twice (parts 1 and 7; today's picture for measured, rock for inferred and fitted, pale fills for guessed and invented, the flat deep map skinned too). On his "go ahead" the same night: the cities (part 3; *Cities* in the column, off by default, San Francisco on North America fading at 150 million years, Riyadh the twelfth) and the plan, not the build, of the Edge of Knowing (part 5; `Labs/Time/Plan-Edge-of-Knowing.md`). All seven parts built; the branch awaits his word to move to main.*

15. **The controls, the start, and the plots, 13 Oct 2026 (Michael, by prompt; built the same day).** The page opens on the Earth line alone, the same every visit; nothing is remembered between visits. The map's controls sit above the map: *play* and a speed slider at the left edge (play drags the marker across the open line and the map follows), *Globe/Map* in the middle, *reset* at the right, all in the ink. *Climate* is withdrawn until it can be explained. *Graphs* opens a panel of a few plain sentences that closes on any other action; the plot words are Graphs' own, set in; *Sun and inside* is *Energy source*; a plot word is always offered and a tap puts the timeline where the plot is meant to be read (the whole of Earth) and draws it. The city names are for legibility: larger, no halo. The fitted ages (540 to 1,000 million years) draw their real shapes once, as the inferred ages do; the ghost copies are gone, which narrows point 14's "pale fills" to the guessed and invented ages past 1,000. Event stories for the plots are wanted and not yet written.

## The picture gets the screen (17 Oct 2026)
Michael, 17 Oct 2026: **when the point of an interactive is the picture — a map, a timeline, the plane — it is not confined to the text column.** It takes the full width of the window, less a small margin, and as much height as the screen allows. The text column is for text. This holds for Glass Geometry's plane too, which is meant to run to infinity. First applied the same day to the Drain the sea bench (`experiments/maps/drain-the-sea-bench.html`): the map at the window's width and about three-quarters of its height, the deep-time timeline drawn over its top edge on a translucent band, the story's paragraphs above in the column. Glass Geometry is not changed by this ruling until its own session; what that would take is in the board's entry of 17 Oct.

## Five rulings, 18 Oct 2026 (Michael, for Drain the Sea; the first amends yesterday's)
1. **The picture gets the screen — amended.** A map is as large as it can be while still showing the whole world, poles included, with room for the left column. At reset it is that size. She can then make it bigger with the drag bars. *(Yesterday's version, full width at any height, cut off the poles; it stands above as written, and this replaces it.)*
2. **White means ice.** On every map, white and near-white mean ice and nothing else. Height on land keeps the land ramp; depth at sea uses the sea ramp below.
3. **Deeper is darker.** The sea floor follows the old convention of sea charts: pale blue on the shallow shelves, darkening across the open floor, nearly black-navy in the deepest trenches. Ground that was sea keeps its blues even when the water has been taken away, so old sea floor never looks like land.
4. **Abbreviations.** Abbreviate only where full words would hide something: labels, crowded lines, readouts. Never in prose. When we abbreviate, use the real forms people in the field use: Ma (millions of years ago), Ga (billions), km. Never invent one (no "Ba"). The first time a page uses an abbreviation, it appears once in full with the short form after it: "52 million years ago (52 Ma)". Every abbreviation shows its full words on demand: press and hold on the label shows them in place, and a word in the left column, *Full words*, expands every label that has room. Nothing responds to hover.
5. **Where zero goes.** Zero is a choice, and moving it is a good habit. The direction, not yet built: the child sets zero herself. Any event she taps can offer *count from here*, and readouts then say "X years after (or before) that event". Until it is built, a story may suggest a zero; Drain the Sea's suggestion is the Atlantic beginning to open.

## Timeline graphics, 19 Oct 2026 (Michael, answering the audit `Archive/Reports/Audit-Timeline-Graphics-Oct19.md`; his prompt is `claude/Prompt-Tidy-Timeline-Graphics-01.md`)
1. **One copper.** The current-year marker's copper, `#b5652b`, everywhere copper appears. Of the two vermilions the map's, `#c84830`, everywhere; confirmed by Michael the same day on seeing both side by side (the globe's marker had `#c8451f`).
2. **Dead code goes.** The China and Egypt viewings and their chooser, *Both*, *Climate* and the climate wash, the seven-copies argument, the hidden reset word and left bar, the `#model` paragraph. "They were stories, not timeline tools." The page's header comment is corrected to match.
3. **Ice.** No ice outline held unchanged for 2.6 million years. The ice fades in and out with the glaciations where they matter: the ice-age cycles of the last 2.6 million years, driven by a published, cited curve, and the great deep-time glaciations (about 2,400 million years ago, about 720 to 635 million, and the later ones). Deep-time ice is a soft, semi-transparent overlay with feathered edges, over land and sea alike; never a sharp line, and bare land never shows on top of ice. The soft edge is the honest one: we know there was ice, not exactly where.
4. **The land in deep time.** The flat brown grain goes. By age: before about 2,400 million years (little oxygen), dark grey to near-black crust, with texture; from then until plants, about 450 million years ago, bare rock, grey and tan, rusty in places, textured, no green anywhere; after plants, green spreads until today's picture takes over. Every change a gradual blend, never a switch. The invented continents follow the first rule and come later.
5. **The bracket** replaces the Focus window, the envelope and the two markers; the term *Focus window* is retired. Two markers that look like the current-year marker at either end of a stretch, joined by a bar; the earlier date outside to the left, the later outside to the right, flipping inside near the timeline's edge; the span centred on the bar in a gap, hopping above the bar when the markers come close. The marker she last touched is the current year and the map shows it: solid copper, the other an outline in copper; tapping the outline makes it current; on release the map stays. Tapping the bar opens the stretch as a new line below; dragging the bar slides the bracket with its span unchanged. Play walks the left marker toward the right one, the map following, and stops on arrival. A bracket opens a new line only if the stretch holds something (events, periods, a curve); otherwise the tap does nothing, so the nesting ends where the content ends. *Asked before it is built:* whether the bracket absorbs the Focus window and the envelope with nothing lost. The answer is in `Archive/Reports/Report-Tidy-Timeline-Graphics-01.md`: yes, with the hand-over to retire. *Ruled the same day, 19 Oct, later (Michael: "that makes more sense"):* **the line below is a snapshot.** Today the line beneath an envelope rescales live under the finger. In the bracket the current year is one of the ends, so the line below is set when she taps the bar and stays until she taps again; dragging a marker afterwards moves the map and the span on the bar, not the line beneath, and the funnel is drawn to the stretch as opened. Dragging to set a stretch keeps its live feel only in the bar's own readout.
6. **The grid is off.** Spec-Maps rules out a graticule and a frame; the globe follows the map.

*Amended 17 Nov 2026 (Michael, on the contradiction the Time lab's step 7 reported):* **Ga, not Ba.** The abbreviations ruling of 18 Oct stands: *Ma*, *Ga*, *km*, never an invented form. The Time lab's *Ba* (its step 5, 12 Nov) is withdrawn, and the page writes *Ga* from its step 8. The *Ba* in point 13 above (12 Oct) is the record of that day and was already replaced by the ruling of 18 Oct.

## The Brain lab (13 Nov 2026)

Michael, 13 Nov 2026, on eight points put to him with Claude's advice: "None" to change. The map of the lab, with the reasons, the stories and everything else, is `Labs/Brain/Brain-Lab-Map.md`. Carried here 23 Nov 2026.

1. **Four views.** The lab has four views: the cell, the brain, you, practice.
2. **Practice is the fourth view.** The ensō stays where it is in the gallery and opens straight onto today's sitting. `Foundations/What-CW-Is.md` is amended to match.
3. **The seven steps** of the cell view (`signal`, `neuron`, `gap`, `net`, `centre`, `change`, `silicon`) are our order now. Each becomes a real level of the lab only when it is built. Some (`centre`, `silicon`) may prove to be subjects more than powers.
4. **One neuron, one amber pulse, everywhere,** as a principle. The look gets a bench before it is settled, and the pulse must not be mistaken for the timeline's copper.
5. **The pond** stays in the cell view for now. Natural selection gets a home of its own only when a second story needs it. The first neurons go on the deep timeline as an age nobody knows exactly.
6. **Guessing: two memories, two rules.** For what she is making automatic, never rehearse a wrong answer. For understanding, a guess followed at once by the answer is a surprise, and surprise helps. Michael: "Guessing what 7x8 is practices errors but an explorer who can't guess never moves." The evidence for both halves is still to be checked.
7. **The Brain Series Map is not merged yet.** `Brain-Series-Map.md` and `Brain-Lab-Map.md` both stand, the second pointing at the first, until those stories are next revised.
8. **The name is *The Brain*,** as the Labs Ledger already has it.

*Ruled by Michael, 25 Nov 2026:* "opens straight onto today's sitting" (point 2) means her list (`practice.html`) offering what is ready. So the 13 Nov ruling and the 25 Sept ruling (*Practice, her list, and the home screen*) agree, and nothing in the 25 Sept section is amended.
