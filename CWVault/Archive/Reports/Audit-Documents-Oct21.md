---
status: Audit, 21 Oct 2026, second pass. Step 1 of Brief-Document-Refactor.md. Report only; nothing moved. Part A covers the 136 files in the project; Part B the vault (CWVault, every folder) and CLAUDE.md. Michael reads and objects to any line; then step 3 moves things.
role: One line per document: tier, fate, and a word of reason, grouped by fate. The findings at the top are the ones that change how step 3 is done.
---

# Document audit, 21 October 2026

How to read a line: **name** · tier · fate · why. Tiers are the brief's: 1 read first, 2 ledgers, 3 standing specs, 4 working paper. Five fates, one more than the brief named: **keep**, **fold into X**, **archive**, **vault keeps / project drops** (finished story texts: the source of record, but not guidance), and **Michael to rule**.

Method. Every file's status line and opening were read; the governing pages (What-CW-Is, both ledgers, For Michael, Publishing, CLAUDE.md, 00-DECISIONS, 00-START-HERE, the board's rules and its current thread, Session-Protocol, the Interface Standard, the two timeline specs, the seeds and ideas READMEs, Planned-Interactives) were read whole. The event, period, picture and plot batches, about 1.5 MB, were judged on their status lines and on the load prompts and board entries that name them; the August decision ledgers on their status lines and on the board's account of them. Where I could not tell whether a prompt has run, the line says *confirm run*.

## Seven findings first

1. **The vault is not canonical for forty project documents.** Everything from the Same Glass and Drain-the-Sea work, the Earth layers, the shipwreck candidates, the grid-lab and three-lamps worknotes, Bead-Lab-Ideas, Ruling-Labs-and-the-Plane, Positives-First-Reading, two story drafts and a dozen prompts exist only in the project. The list is at the end of Part A. Step 3 copies them into the vault before anything moves; archiving a file that has no vault copy would lose it.

2. **The project's Rulings copy is behind the vault's.** The 17–19 Oct Drain-the-Sea prompts appended rulings to `Foundations/Rulings-Sept-2026.md` in the vault (the picture gets the screen; white means ice; abbreviations; where zero goes) that the project copy lacks. Step 2 rewrites from the vault's text, and 00-DECISIONS carries the same rulings with their reasons.

3. **Three places hold ideas.** `03-SEEDS/` (22 faceted notes; CLAUDE.md rule 3 says ideas go there), `99-IDEAS/` (closed in August, four files still holding unmigrated lines), and `claude/Ideas-Ledger.md` (October, kept by the cw-ideas skill, 66 KB). The brief makes the Ideas Ledger tier 2. Michael to rule on the other two: fold the live seeds and the 99-IDEAS lines into the Ledger and archive both folders, or keep seeds as a fourth kind of working paper. CLAUDE.md's rule 3 and Facet-Vocabulary go the way the seeds go.

4. **The Time Machine has no one standing spec.** What exists: `Time-Machine-Shape.md` (five nouns, three verbs; the best candidate), `Labs/Time/Spec-Deep-Time-Interface.md` (8 Oct, the one-timeline rulings), Spec-Maps' long status line, `Worknote-Time-Machine.md`, and the audit and tidy reports. Naming one of these the spec, or writing one from them, is a new page the brief does not allow this chat; listed as open. My recommendation: Time-Machine-Shape as the spec, with Spec-Deep-Time-Interface folded in.

5. **The board's status line is a 6,000-word sediment.** Every session since August prepends an entry to the frontmatter. The board itself is tier 2 and live; its opening wants cutting to this week, as For Michael item 5 already asked. Not a move; a rewrite, so it is listed as open, not done here.

6. **Two homes for story texts.** Finished stories live in `claude/Story-*.md` beside prompts and worknotes. The brief's tiers have no place for them: not guidance, not history. Step 3 needs a folder name for the vault (a `40-STORIES/` or the like); I have assumed one exists and called the fate *vault keeps / project drops*.

7. **Two spines for geometry, and two for interfaces.** Geometry-Spine (Oct) and Map-Tool-Roadmap (Aug) both order the geometry work; Rulings and the Interface Standard (Aug, amended 17 Sept) both govern controls. In each pair one should rule and the other be folded or archived; both are Michael's calls and are listed under *Michael to rule*.

# Part A: the project (136 files)

## Keep

### Tier 1, read first

- **What-CW-Is** · 1 · keep · the one page.
- **Story-Voice** · 1 · keep.
- **Rulings-Sept-2026** · 1 · keep until step 2 rewrites it as Rulings.md, then archive whole. The project copy is behind the vault's: it lacks *a lab is a place*, *capability levels*, the fullscreen board and the 17–18 Oct Drain-the-Sea rulings that later prompts say were appended. Step 2 must start from the vault copy.
- **Publishing-a-Story** · 1 · keep; step 4 adds the archiving habit.

### Tier 2, ledgers

- **Stories-Ledger** · 2 · keep, but stale: it has The Glass Rose at Draft 8 awaiting a yes, while the glass series page says Geo 1 is live in the gallery. Reconcile against the gallery before the index is written.
- **Labs-Ledger** · 2 · keep, stale in the same way (Stained Glass "not yet a shelf module"; Time Machine "still developing").
- **For-Michael** · 2 · keep; rewrite the list (item 5 is this refactor; items 1 and 4 look done).
- **Pool-Inbox** · 2 · keep; empty is a state.
- **Domain-curiouswoods-org** · 2 · keep; the only record of the renewal date.

### Tier 3, standing specs

- **Story-Pattern** · 3 · keep; the painting-story pattern.
- **Spec-Gallery** · 3 · keep.
- **Spec-Maps** · 3 · keep. Its status line has accreted like the Rulings'; worth the same clean-up later, but the brief says not now. Listed as open.
- **Spec-Timeline-and-Map** · 3 · keep; the World pattern.
- **Spec-Map-Lab** · 3 · keep, or fold into Spec-Maps; it was the idea the Time Machine became. Michael's call; I lean fold.
- **Timeline-Stories** · 3 · keep; the rulebook for events.
- **Periods-Deep** · 3 · keep; the agreed period tree.
- **Geometry-Spine** · 3 · keep; the capability order. The glass series page will lean on it, not replace it.
- **Spec-Brain-Bench**, **Spec-Trace-Bench** · 3 · keep; the brief names them.
- **Brain-Series-Map** · 3 · keep; the 24-story map.
- **The-Intuitions** · 3 · keep; specs cite it by number.
- **Design-Principles** · 3 · keep; the authoring commitments. Overlaps What-CW-Is in places; a later fold is possible, not now.
- **Positives-First-Reading** · 3 · keep, beside Design-Principles, as its source note.
- **The-Practices** · 3 · keep; the practice is not built and this is its only design page.
- **Prompt-Pool** · 3 · keep; the master brief for filling the pool. It is a standing method, not a one-off prompt, and its name should say so when the index is written.
- **Prompt-Deep-Time-Periods** · 3 · keep; one of the three standing batch briefs Prompt-Pool keeps. (Its two siblings are in the vault; see Part B.)
- **Pool-Desk** · 3 · keep; how the desk works.
- **Plan-Life-in-Deep-Time** · 3 · keep, pending Michael's approval.
- **Life-Drawing-Style** · 3 · keep, pending approval; every creature drawing will be made to it.
- **Spec-Drain-the-Sea** · 3 · keep, held.
- **Earth-Layers-Inventory**, **Lab-The-Ship** · 3 · keep as proposed specs; drafts for Michael first.
- **Limericks-Puzzle**, **Poetry-Tricks** · 3 · keep; Wordplay's spec and its notes.
- **Constellation-Where-Mine-Stops** · 3 · keep; a proposed hub with one story written.
- **_Constellation-Template** · 3 · keep; small, and the hub above uses it.
- **Bead-Lab-Ideas** · 3 · keep; Michael asked to hold onto it, and it is the Beads lab's only page.
- **Spec-Colours-on-the-Map** · 3 · keep as a proposed spec, blocked; or archive if the glass series page makes it moot. Michael's call.
- **Map-Tool-Roadmap** · 3 · keep; the Same Glass worknote still cites acts 2 and 4. But it is a second spine beside Geometry-Spine. Open: fold the twelve acts into the spine, or keep both and say which rules.

### Tier 4, working paper still alive

- **Prompt-Timeline-Graphics-Go-Ahead** · 4 · keep until the refactor lands; the work is in progress.
- **Prompt-Audit-Drain-the-Sea-vs-Time-Machine** · 4 · keep; not yet run.
- **Prompt-Build-Colours-on-the-Map** · 4 · keep while its spec lives; blocked, not run.
- **Worknote-Same-Glass-15Oct** · 4 · keep; the bench is live work and this is where its decisions are.
- **Worknote-Glass-Grid-24Sept** · 4 · keep until the grid level has a spec; it is the only record of the grid lab.
- **Worknote-Three-Lamps** · 4 · keep until the colour lab has a spec; the only record.
- **Worknote-Time-Machine** · 4 · keep until the Time Machine standing spec is named (finding 4), then fold into it.
- **Lab-Geometry-Introduction** · 4 · keep if the geometry lab's front page is still to be built; confirm. Project only.
- **Candidates-Events-Four-Kinds** · 4 · keep until Michael has crossed off, then fold the survivors into the Pool Desk and archive.
- **Life-Trial-01** · 4 · keep until the five creatures leave review on the desk, then archive; the desk is the record.
- **Brief-Document-Refactor** · 4 · keep until step 4 is done, then archive.

## Fold, then archive

- **Ruling-Labs-and-the-Plane** · fold into Rulings.md (step 2), as the lab rulings; its Foundation edits go with it.
- **Notes-Drain-the-Sea-Held** · fold into Spec-Drain-the-Sea; the agreed colour and layout belong in the spec.
- **Timeline-Samples** · fold: it says the samples are already written into Timeline-Stories. Archive once that is checked.
- **Candidates-Grid-Lab-Stories** · fold into the Stories Ledger's wanted list (already there in short) and archive.
- **Candidates-Shipwrecks** · fold: seeded onto the Pool Desk on 19 Oct. Archive; keep Michael's four rules in Prompt-Pool if they are not there.
- **Wordplay-Futures** · fold into the Ideas ledger; archive.
- **Modular-Arithmetic-for-Kids**, **Irrationality-on-the-Map** · fold the story seeds into the Ideas ledger; archive the notes.
- **World-Theophilus** · superseded by the World section of The Glass Rose, by its own status; archive, after lifting its two error notes into the story's notes if not already there.

## Archive

Run prompts, loaded batches, superseded drafts, done handoffs. History, not guidance.

### Prompts that have run

- **Prompt-Build-Circles-Glass** · Geo 1 is live.
- **Prompt-Build-The-Glass-Rose** · the story is built; confirm hung.
- **Prompt-Build-Have-You-Thought-of-a-Story** · hung as The Birth of Frankenstein.
- **Prompt-Build-Professor-Neckers-Drawing** · hung.
- **Prompt-Build-Limerick-Puzzle** · Wordplay is hung.
- **Prompt-Build-Time-Machine** · hung.
- **Prompt-Fetch-Frankenstein-Images**, **Prompt-Reorganise-Art** · done in September.
- **Prompt-Glass-Grid-Bench** · the bench exists.
- **Prompt-Load-Events-Batch-04**, **Prompt-Load-Events-Batches-05-07**, **Prompt-Load-Periods-03** · the loads later work depends on.
- **Prompt-Audit-Timeline-Graphics** · the audit it asked for exists (`Archive/Reports/Audit-Timeline-Graphics-Oct19.md`).
- **Prompt-Revise-Drain-the-Sea-Bench-01** · 02 says it is done.
- **Prompt-Upgrade-Timeline-Events** · its worklist is finished.
- **Prompt-Generate-Timeline-Events** · superseded by Prompt-Pool and the batch briefs.
- **Prompt-Build-Same-Glass-Bench**, **Prompt-Revise-Same-Glass-Bench-01** to **-08** · each followed Michael's look at the one before, so each has run. The decisions are in the worknote.

### Prompts that have probably run: confirm, then archive

- **Prompt-Revise-Same-Glass-Bench-09** · the last of the series.
- **Prompt-Revise-Drain-the-Sea-Bench-02** · 18 Oct; the 19 Oct hold came after.
- **Prompt-Build-Plots-Deep-01**, **Prompt-Build-Timeline-Labels**, **Prompt-Plot-Buttons** · written 9 and 13 Oct, "not yet run" at writing.
- **Prompt-Time-Machine-Words** · 16 Oct, a words job.
- **Prompt-Librarian** · 20 Sept; the story file still says the rebuild is pending.

### Loaded batches and finished worklists

- **Events-Batch-01** to **-07** · loaded.
- **Events-To-Upgrade** · the 75 are done.
- **Events-Examples-Four-Kinds** · written to Timeline-Stories but "not approved"; confirm loaded or crossed off, then archive.
- **Periods-Deep-01**, **-02**, **-03** · loaded.
- **Plots-Deep-01** · archive once the plots build is confirmed run.

### Superseded, done, or one-off

- **Story-A-Very-Strange-Cube** · the earlier draft of Professor Necker's Drawing (same year, same beat, same links); the hung story replaced it.
- **Spec-Mirror-Star** · replaced by Spec-Trace-Bench, by its own status.
- **Handoff-Brain-Series-Sept2026** · a handoff; the ledgers do its job now.
- **Fresh-Eyes-Read-HM-Sept2026** · findings, acted on in Draft 3.1.
- **Build-Order-Dashboard-Demo** · marked superseded 15 Sept.
- **Life-Machinery-Test** · a one-time check; passed.
- **Map-Regroup-Aug19** · an August handoff.
- **Map-Tools**, **Map-Tool-Catalog**, **Fog-Map**, **Rectangle-Tool-worknote**, **Voice-Samples-Map** · the August number-map notes. The live ideas have moved to Geometry-Spine, the Labs Ledger and the Same Glass work. (Catalog says "do not summarize away", so the vault keeps it whole; it just stops being guidance.)
- **geometry-v1-20260325.html** · the March geometry workspace; the live one is in cw-deploys.
- **pi_beads.html** · a bench, not a document; belongs in experiments/ if it is not already there.
- **palettes.json** · lab equipment, per the Labs Ledger; lives in the repo, not among the documents. Drop from the project.

## Vault keeps, project drops

Finished story texts. The page is the master once hung; the vault copy is the source. None is guidance, so none belongs in the project after this week.

- **Story-Three-at-a-Glance**, **Story-The-Man-Who-Learned-Without-Knowing**, **Story-Professor-Neckers-Drawing**, **Story-Hokusai-The-Great-Wave**, **Story-Vermeer-Girl-with-a-Pearl-Earring**, **Story-Van-Gogh-Starry-Night**, **Story-Have-You-Thought-of-a-Story**, **Story-After-the-Ice** · hung.
- **Story-The-Glass-Rose** · built; confirm hung. Its status line is a history of ten drafts; the vault's story folder should hold the text, not the trail.
- **Story-The-God-Who-Would-Not-Move**, **Story-A-Light-from-Baba-Yaga** · drafts, not this week's. They wait in the vault and in the Stories Ledger's wanted list.

Open: whether the vault wants a separate folder for finished stories (`40-STORIES/` or the like) apart from 99-ARCHIVE. They are not history. I assume yes; step 3 needs the name.

## Michael to rule

The foundation documents from before What-CW-Is. The brief's tier 1 does not list them, and most of what they say has moved. My recommendation on each, and what would be lost.

- **CW-System-Foundation** · archive. What-CW-Is replaced it on 9 Sept; the Rulings say "where this contradicts the Foundation, ask", which is the sign it is no longer the page. Lost: the four pillars as a frame, and the May restructuring. Ruling-Labs-and-the-Plane wanted to edit it; if archived, that edit goes to Rulings.md instead.
- **Interface-Foundation** · archive. Says itself "partially superseded". Lost: the colour palette and typography tables, if MANIFEST's page standard and Story-Pattern do not carry them. Check before moving.
- **UI-Language** · archive, with the same check. Lost: the two-panel layout prose, the underlay mechanic, animation timing. The Rulings already win over it.
- **Why-Stories** · archive. What-CW-Is says why stories, in fewer words. Lost: the taxonomy of story shapes.
- **Mayas-Map**, **Claude-Learning-System** · archive. Maya is not in the project; both are aspirational, and the second says so. Nothing is lost that the Maya flag does not hold.

### Project-only: copy to the vault before anything moves

Forty files with no vault copy (their fates are above): Bead-Lab-Ideas · Candidates-Events-Four-Kinds · Candidates-Grid-Lab-Stories · Candidates-Shipwrecks · Domain-curiouswoods-org · Earth-Layers-Inventory · Events-Examples-Four-Kinds · Fresh-Eyes-Read-HM-Sept2026 · Handoff-Brain-Series-Sept2026 · Lab-Geometry-Introduction · Lab-The-Ship · Life-Machinery-Test · Notes-Drain-the-Sea-Held · Positives-First-Reading · Prompt-Audit-Drain-the-Sea-vs-Time-Machine · Prompt-Build-Circles-Glass · Prompt-Build-Same-Glass-Bench · Prompt-Build-Time-Machine · Prompt-Glass-Grid-Bench · Prompt-Plot-Buttons · Prompt-Revise-Drain-the-Sea-Bench-01 and -02 · Prompt-Revise-Same-Glass-Bench-01 to -09 · Prompt-Time-Machine-Words · Ruling-Labs-and-the-Plane · Spec-Drain-the-Sea · Story-A-Light-from-Baba-Yaga · Story-A-Very-Strange-Cube · Worknote-Glass-Grid-24Sept · Worknote-Same-Glass-15Oct · Worknote-Three-Lamps · Worknote-Time-Machine.

Also project-only: geometry-v1-20260325.html and pi_beads.html (code, not documents; the first is superseded, the second belongs in experiments/ if it is not there), and palettes.json, which the repo already holds at `art/palette/`.

# Part B: the vault and CLAUDE.md

The vault's own files, folder by folder, leaving out the ones already covered in Part A under the same name. The 99-ARCHIVE folder is history already and is not listed.

## The root and CLAUDE.md

- **CLAUDE.md** · 1 · keep; step 3 rewrites its read-first paragraph to point at the index and Rulings.md. Two more of its paragraphs are stale and should go in the same edit: *Current Design (as of August 2026)* and *Key Specs*, which point at the Interface Standard, Layer 1, UI-Language and the Foundation as the authority chain; and rule 3, which sends ideas to seeds (finding 3).
- **00-BOARD** · 2 · keep; cut its opening to this week (finding 5).
- **00-DECISIONS** · 2 · keep; append-only, and the only record of *why*. Rulings.md (step 2) says what; this says why. Its *Standing* table, which names Map-Tool-Catalog the authority for map tools, is August and is overtaken by Geometry-Spine; one appended line can say so.
- **00-FOR-MICHAEL**, **00-LABS-LEDGER**, **00-STORIES-LEDGER**, **00-PUBLISHING-A-STORY**, **00-WHAT-CW-IS** · as in Part A.
- **00-START-HERE** · archive. April. It names The Intuitions, Maya's Map and Design Principles as the spine and sends readers to Current-Focus; 00-INDEX replaces it.
- **Broad Brush Notes** · fold the story ideas (the four-story stained-glass arc, persistence of vision, the colour chemistry) into the Ideas Ledger; archive. March.
- **Temporary Prompts for Michael** · Michael's scratch (a Necker narration draft, server addresses, Chartres glass notes, a story-skill sketch). His to keep or archive; the glass notes may be worth lifting into the Ideas Ledger.
- **Claude outputs/** · archive: the six Frankenstein timeline-map iterations and four map test images, the prototype trail behind Spec-Timeline-and-Map.
- **Archive/Odds/_to_delete/** · delete, as its name says; Michael confirms.
- **Archive/Odds/mockups/** · archive with the prompts that cite them (limerick, Necker, Time Machine); the limerick-puzzle (dragging) mockup is already superseded by its own note.
- **Labs/Time/Life-Drawings/** · keep; assets of Life-Drawing-Style.

## 00-FOUNDATION

- **The-Intuitions**, **Design-Principles**, **The-Practices**, **Why-Stories**, **CW-System-Foundation**, **Interface-Foundation**, **UI-Language**, **Mayas-Map**, **Claude-Learning-System** · as in Part A (the last five under *Michael to rule*).
- **CW-Date-Convention** · archive. March. Year 0 at 10,000 BCE with bolded digits is superseded by the Rulings' *Dates* and by the astronomer's-year standard in Spec-Maps.
- **Facet-Vocabulary** · goes with the seeds (finding 3).
- **Session-Protocol** · archive. Says of itself that it is stale in parts; CLAUDE.md and Publishing do its job.
- **Story-Template** · archive. The April five-page pattern; Story-Pattern and `template-story.html` replaced it.
- **reference-atlas/timeline-human** · archive. The first forty timeline nodes, in CW years; the event batches replaced them.

## 01-ACTIVE (47 files)

The August plane-extraction and Glass Multiplication record, plus a few later prompts. For Michael item 5 already proposed archiving the August ledgers; this agrees.

- **Archive to 2026-08, as a set:** Brief-Controls-Build-Aug13 · Decisions-Benches-Aug05 · Decisions-Controls-Aug12 · Decisions-ControlsBuild-Aug13 · Decisions-Fills-Aug06 · Decisions-Fog-Aug12 · Decisions-GlassMult-Aug03 and -Jul28 · Decisions-Lane1-Aug12 · Decisions-Phase1 to -Phase4 · Decisions-Walk-Multiplication-Aug13 · Design-Phase4-Aug08 · Glass-Panel-Prompt-Aug24 · Handoff-GlassMult-v2.1 and -v2.1b · Handoff-SiteReorg-Aug01 · Inventory-GlassGeometry · Map-Tool-Catalog-Additions-Aug22 · Plan-Plane-Extraction (all four phases built) · Review-Glass-Aug26 · Review-GlassMult-Aug09 · Walk-Controls-Geometry-Aug12 · Walk-Controls-Multiplication-Aug13 · Walk-Glass-Aug26. Where the code is the spec now, these are how it got that way.
- **Archive, March and April:** Designer-Handoff-Mar16 · Handoff-Coder-Mar21 · Handoff-Prototyper-Mar21 (the Q1 handoffs folder already holds their siblings) · Stories-Working-Notes (April; its structural decisions are in What-CW-Is and Story-Pattern) · Drafts-Voice-Calibration-Sept1 (folded into Story-Voice).
- **Archive, run:** Prompt-Gallery-Fix-Sept21 · Prompt-Maya-Flag-Sept15 · Build-Order-Dashboard-Demo-Sept10.
- **Prompt-Home-Screen-Sept25** · archive; superseded by `claude/Archive/Prompt-Home-Screen-App.md` (18 Oct), which is tier 4 live. Its one open question (where the invitation appears) carries over.
- **Handoff-Intuitions-Merge** · Michael to rule. Written 5 Aug for Claude Code, and apparently never run: no `00-FOUNDATION/intuitions/` folder exists. Either run it or archive it; the seeds' intuition numbers depend on which.
- **Spec-Interface-Standard-v2-Aug09** · Michael to rule (finding 7). Substantive and still cited; the control-word rule was amended on it 17 Sept. Either tier 3, sitting under the Rulings, with Interface-Foundation and UI-Language archived beneath it; or its live rules folded into Rulings.md at step 2, and it archived. I lean to the first.
- **Multiply-Spec-Aug24**, **Divide-Spec-Aug23**, **Make-This-Square-Spec-Aug23**, **Stories-First-Set-Aug24** · Michael to rule. The next-generation Glass Multiplication, designed in August; the Same Glass bench descends from Multiply. The glass series page's open item (Glass Multiplication: a third board or out of scope) decides these. Keep as tier 3 if in scope; archive if out.
- **Sound-Series-Aug08**, **Sound-Rhythm-Roll-Aug21**, **Sound-Counting-Bench-Aug25** · Michael to rule. The Sound lab's only design pages; its benches exist and no story calls them. Keep as tier 3 (one Sound spec would be better than three session notes) or archive until a story opens the lab.
- **Brief-Reader-Prototype-Aug31** · archive. The reader it brief'd became the story page; its wanted-list idea (red links) is in the ledgers.
- **Brief-Document-Refactor-Oct21** · this; archive when step 4 is done.

## Stories/Constellations

- **Frankenstein-11816/** (hub, edges.yaml, 20 nodes) · keep, tier 3. The hub story is hung; the nodes are the Stories Ledger's wanted list for 1816, and the Birth of Frankenstein page draws on them. Vault keeps; the project does not need them.
- **Pi-Stories/** · Michael to rule; not read in full. Pi by beads is on the Beads lab's wanted line.
- **_Constellation-Template** · as in Part A.

## 03-SEEDS (22 files) and 99-IDEAS (4 files)

Finding 3. My recommendation: a cw-ideas pass folds each seed and each live line of 99-IDEAS into the Ideas Ledger, naming its source, and both folders archive whole. Seeds I noticed that are already overtaken by work: draining-the-ocean and plate-tectonics (Drain the Sea and the globe), the-beam-substrate and smoothness-fog (the plane), chladni-bench, perception-lab (the brain series). Until Michael rules, nothing moves.

## 10-PROJECTS

- **Geometry/** (five construction documents, Geometry Workspace Overview, Geometry-Story-Library) · archive. February and March; the Euclid-as-one-app era. The story library's list (tiles, cities, Nîmes, labyrinths, Celtic knotwork, the Vitruvian Man) is worth a line each in the Ideas Ledger first.
- **Planned-Interactives** · archive. May; the four pillars and the three labs (Euclid, NTL, CBM). The Labs Ledger replaced it.
- **Stories/Glass.md**, **Stories/Montparnasse.md** · Michael to rule; not read in full. Montparnasse is on the seeds' and ledger's wanted lists.

## 20-SPECS

- **Spec-Gallery**, **Spec-Brain-Bench**, **Spec-Trace-Bench**, **Spec-Mirror-Star** · as in Part A.
- **Spec-Deep-Time-Interface** · keep, tier 3, or fold into the Time Machine spec (finding 4). Its text is Timeline-Format-Thinking-Oct08 word for word, plus the Plots section; several of its rulings have since been built or amended by the One-Timeline, Labels and Stack prompts.
- **Spec-Timeline-Graph** · archive. August; the Lab it designed became the Time Machine on a different engine.
- **Spec-Timeline-Intro** · archive once Michael has said whether After the Ice stays on the wall; it is that bench's spec and nothing else uses it. Keep until then.
- **Spec-Glass-Multiplication-v2** · archive. July; the v2.1 build was frozen unshipped on 1 Sept.
- **Spec-Workshop-Palette-Schema** · archive. An August data-path note; the file it describes is in the repo.
- **Spec-S3-Reading-Store** · Michael to rule. August draft, "awaiting Michael's read" since then. Probably archive.
- **Layer 1 — Consolidated Specification** · archive. February's construction-engine spec; the code and MANIFEST are the record now. CLAUDE.md names it in *Key Specs*; that paragraph goes.
- **Spec CW Developer Toolkit**, **Spec Number Theory Lab — First Version**, **Spec. Coordinate Plane**, **Spec-Maya-Presence-Cursor**, **TEMPLATE-Content-Spec** · archive. February and March. Maya is not in the project; the Number Theory Lab became the rectangles level; the toolkit lives in tools/.

## claude/ (vault-only files; the rest are in Part A)

- **Ideas-Ledger** · 2 · keep.
- **Pictures-Ledger** · 2 · keep; live, hand-kept.
- **Prompt-Deep-Time-Events**, **Prompt-Deep-Time-Plots** · 3 · keep; the standing batch briefs Prompt-Pool keeps.
- **Time-Machine-Shape** · 3 · keep; the Time Machine spec candidate (finding 4).
- **Plan-Edge-of-Knowing** · 3 · keep; the plan for a ruled gallery story not yet written.
- **Event-Lines** · 3 · keep until its rule (which line labels an event) is in Timeline-Stories, then archive. The Earth line is agreed; the Animals line waits on Michael.
- **Audit-Timeline-Graphics-Oct19**, **Report-Tidy-Timeline-Graphics-01** · 4 · keep until the fourteen steps are done, then archive. The refactor is at step 14 as of this morning's board.
- **Prompt-Build-Earliest-Continents** · 4 · keep; written today, not run.
- **Prompt-Home-Screen-App** · 4 · keep; not run.
- **Worknote-Parallel-Window** · 4 · keep; the glass series page folds it.
- **Archive, run:** Prompt-Build-Geo-2-Glass-Wright-Window (19 Oct) · Prompt-Build-Glass-Circles · Prompt-Build-Glass-Lines (17 Oct) · Prompt-Build-Globe-Cities-Ice (12 Oct) · Prompt-Build-One-Timeline (9 Oct) · Prompt-Build-Pictures-in-the-Mores (13 Oct) · Prompt-Build-Timeline-Stack (10 Oct) · Prompt-Revise-Geo-2-Glass-Lines-01 (18 Oct) · Prompt-Extract-Glass-Module (1 Oct) · Prompt-Tidy-Timeline-Graphics-01 (19 Oct) · Prompt-Continue-The-Glass-Rose (consumed; its note that the Story file still carries Draft 10 while the page has the 7 Oct text goes to the Stories Ledger).
- **Archive, loaded:** Events-Deep-01 to -07 · Pictures-Deep-01 and -02 (the ladder says *built*) · Candidates-Deep-06-07 (batches 6 and 7 exist).
- **Events-Theophilus-World-To-Write** · fold into the Pool Desk's wanted list; archive.
- **Timeline-Format-Thinking-Oct08** · archive; the same text is Spec-Deep-Time-Interface.
- **Plan-Deep-Time** · archive; its seven stages are built and its lessons are in the later prompts.
- **Story-The-Cube-That-Wont-Hold-Still** · archive; the earlier draft of Professor Necker's Drawing, under its first name.

## Not documents

Foundations/Skills/long-chat-nudge (a plugin), 50-PROTOTYPES (empty), and the .DS_Store files. Leave them.

## Open, for Michael, in one place

1. The Time Machine's standing spec (finding 4).
2. Seeds, 99-IDEAS and the Ideas Ledger (finding 3).
3. The Interface Standard versus the Rulings; the Map-Tool-Roadmap versus the Geometry Spine (finding 7).
4. The foundation documents (Part A, *Michael to rule*).
5. The Glass Multiplication specs and the Sound notes in 01-ACTIVE.
6. Handoff-Intuitions-Merge: run or drop.
7. A vault folder for finished stories (finding 6), and whether Spec-Maps gets the Rulings treatment later.
8. The nine *confirm run* prompts in Part A.
9. Whether the board's opening is cut in step 3 or by the manager chat (finding 5).
