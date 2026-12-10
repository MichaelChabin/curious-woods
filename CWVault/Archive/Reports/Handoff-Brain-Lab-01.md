---
status: Handoff, 19 Nov 2026, from the "brain lab references" chat (14 to 19 Nov). For the next chat to read first.
role: Where the Brain lab stands: what is built, what Michael has ruled, what is open, and where the talk was heading.
related: Brain-Lab-Map.md, Brain-Series-Map.md, Report-Survey-Brain-Atlas-01.md, Report-Build-Brain-Bench-01.md, Handoff-Time-Lab-01.md
updated: 2026-11-19
---

# The Brain lab: where we are

## The focus

Michael has chosen two things to work on for now: **the Time Lab** (its own handoff is `Handoff-Time-Lab-01.md`) and **the Brain lab**. He wants to spend his current Fable allowance by Sunday 22 or Monday 23 November; a full reset comes by 10 December.

## What is built

**The brain bench is live**: `curiouswoods.org/experiments/brain-bench.html`. Michael has held it on the iPad and called it gorgeous.

- The brain is the **Allen Human Reference Atlas – 3D**, as converted to a 3D model by HuBMAP (CC BY 4.0, credit only). 283 named parts, left and right separate, real (if soft) folds, 3.0 MB.
- It is drawn as **glass**: smooth, clear, inner parts partly transparent with firm outlines. Michael ruled this look from a frame of the Allen Institute's basal ganglia video.
- Three buttons: **getting better at things** (the basal ganglia and its three small partners), **the switchboard** (thalamus), and **a signal from the right eye**. The amber pulse runs inside the true parts, divides at the optic chiasm so both halves of the brain receive it, and hands off at the lateral geniculate to a second cell. Times from the old page: switchboard at 35 ms, back of the head 25 ms later.
- Two glass eyes, placed by hand, since the atlas has no eyes or optic nerve.
- The model and its tables live in `cw-deploys/models/brain/`, so any page can call the same brain: the model, `allen-true-names.json` (eight names HuBMAP's file has swapped in a ring, put right on loading), and `brain-names.json` (the names table).

Reports: `CWVault/Archive/Reports/Report-Survey-Brain-Atlas-01.md` (what is in the atlas, licences, Brainder compared) and `Report-Build-Brain-Bench-01.md` (the build). Both prompts are archived.

## What Michael has ruled

- **Build on the Allen atlas.** Brainder is the fallback only (crisper folds, but half the basal ganglia missing and a share-alike licence).
- **Every part keeps the atlas's own name.** CW's names sit on top in a separate table. She sees three names: ours ("the switchboard"), the common one ("thalamus"), and the atlas's small beneath. Where the atlas's name is a mouthful she sees the common form.
- **Each match is marked by kind**: true part, loose fit, or placed by hand.
- **The six clean matches**: hearing, moving, touch, experience, the switchboard, smoothness and balance.
- **Getting better at things** includes the nucleus accumbens, subthalamic nucleus and substantia nigra.
- **The four names with no part** (where seeing starts, reading, the words you know, how many/the IPS) will be patches placed by hand in their true folds. Not yet made.
- **The shell** is the drawing trick (nearest layer of cortex only). **The soft folds** are accepted.
- **Amber is the signal's colour only.** Region colours are placeholders.

## Still open

- **Conscious thought**: a loose fit, not ruled. Candidates are in the names table.
- **111 proposed common names** in `brain-names.json` wait for Michael's reading.
- **The head** that appears while turning; the **four hand-placed patches**; the **other things the brain does** from `about-your-brain.html`; **whether the glass brain replaces the painting** on that page.
- **Telling HuBMAP** about the eight swapped names (offered, not done).

## Where the talk was heading (ideas, not rulings)

**The brain as a service to every lab.** Michael's idea: anything a child does that has a known neural pattern can show on the brain, building geometry for instance. The proposal: a small glass brain in the corner of any lab or story, showing the parts people use for what she is doing now. Honesty rule: it shows what studies found in people doing similar things, never a reading of her own brain. Unasked: does the corner live inside the labs, always available, or appear only when a story calls it?

**Her record.** Michael likes this one: everything she has done in the Woods leaves a faint glow on the glass brain, so over months it fills in. Shareable. Needs the line "these are the parts people use for the things you've done".

**Access** (the Time Lab's crowded-events problem again): no catalogue to browse. Each lab or story carries an activity tag and the brain answers "what am I doing now?". Inside the Brain lab, two doors: by place (tap a part) and by her own record. Start with about twenty curated activities.

**Open data to lay on the brain.** Dehaene's *Seeing the Mind* (MIT Press, 2023) is copyrighted, but data like it is open: NeuroVault (CC0 activity maps) and Neurosynth (meta-analyses of 1,334 terms from about 14,000 studies). Both use the standard brain space the Allen atlas was drawn in, so they should lie on the glass brain with little fuss. Dehaene's own NeuroSpin maps may be on NeuroVault (unchecked). Amalric and Dehaene 2016: mathematicians doing maths, geometry included, use a parietal network (around the IPS) and not the language areas.

**What makes it a complete tool**, as the Time Lab's ship's path does for that lab:
- **Roads**: hearing, touch, moving, and the hot-stove reflex that acts before the signal reaches the brain. The atlas has the relays; roads need a faint body (spinal cord, hand, ear). She could guess the route first, then see the true one beside it.
- **Maps inside the brain**: the body laid out on the touch strip, notes low to high along the hearing cortex, the field of vision on the back of the head. She plays them: touch a hand, a spot on the strip lights. Schwarzlose's *Brainscapes* is the source.
- **Zoom**: brain to fold to column to one neuron, joining the pond and "Two eyes, two oars".
- Further out: other animals' brains (BICAN has macaque and marmoset), and growth.

Roads and maps make it complete; zoom and her record make it CW's. Unanswered: which first, roads or maps?

**Stories it touches**: The Man Who Learned Without Knowing (H.M.: hippocampus dark, basal ganglia and cerebellum learning), the Necker cube (location less settled; say so), and a possible story on the eye's seam: each half of the brain sees half the world, through both eyes, and you never notice the join (split-brain patients as a sequel).

## The proposed week (Michael has not yet confirmed it)

Principle: his attention is scarce, tokens are not. Claude Code builds one lab while he reviews the other; work needing no review runs in the background.

- **Thu**: Brain survey prompt, a dozen open activity maps laid on the glass brain, pictures only. Time: read the Ancient Seas survey; add land animals and plants.
- **Fri**: Brain: rule which maps read well; draft the twenty activities. Time: bring the Time Machine's events into the Time Lab, with a filter by weight.
- **Sat**: Brain bench step 2: the corner called from one other page, plus a mock-up of her record. Time: the lab opening at a moment (Van Gogh's World as the test).
- **Sun**: Michael holds both on the iPad. Background: pool events, the brain table's common names.
- **Mon**: the sweep: ideas ledger, worknotes, rulings, archive.

Left out on purpose: new stories, the pre-solar line.

Questions he has not answered: has the Ancient Seas survey reported? For the Time Lab's big step, events first or "opens at a moment" first? For the brain, roads or maps first?

## Not yet logged

The ideas above (the corner, her record, open activity maps, roads, maps, zoom, the seam story) have not been swept into the Ideas Ledger.
