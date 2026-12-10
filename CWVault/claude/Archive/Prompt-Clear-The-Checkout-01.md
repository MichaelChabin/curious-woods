---
status: Michael's prompt, 9 Dec 2026, from the third "time band" chat. On his word of 9 Dec ("Please do"). Written from the reports, without sight of the repository: Report-Time-Band-Bench-03 to -06, Report-Loose-Ends-01 and Report-Time-Lab-Bench-01 all describe the same uncommitted work.
role: Find out exactly what is sitting uncommitted in the checkout, sort it, and report. Then, on Michael's word, commit the 16 October clear-out so that later steps no longer have to commit around it.
related: Report-Time-Band-Bench-06.md (the latest account of what each step leaves out), Report-Loose-Ends-01.md (the fullest earlier list)
updated: 2026-12-09
---

# Clear the checkout

## Why

Since 16 October the checkout has held a clear-out that was never committed. Every step since has had to commit around it: naming its own paths, and staging `cw-deploys/MANIFEST.md` hunk by hunk so October's lines stay out. Reports from 4 November to 9 December all say so. Other loose files have gathered beside it.

Nothing is lost. But each step risks staging the wrong lines, and the checkout never reads clean. Michael wants it settled.

**This prompt has two parts. Do part 1, write the report, and stop. Do part 2 only on Michael's word.**

Read first: `CWVault/00-BOARD.md`.

## Part 1. Look, sort and report. Change nothing.

No edits, no staging, no commits, no deletions.

Run `git status` in each repository that the vault and `cw-deploys` belong to, and look at every uncommitted change: modified, deleted, and untracked.

Sort every item into one of four heaps.

**A. The 16 October clear-out.** From the reports, expect:

- lines in `cw-deploys/MANIFEST.md` recording the clear-out;
- edits to `cw-deploys/experiments/index.html` that drop the retired pages;
- deletions of retired experiment files under `cw-deploys/experiments/`;
- deletions of old prompt files from `CWVault/claude/` that were moved to `CWVault/claude/Archive/`.

For each deleted file, say whether a copy exists in the Archive or anywhere else, and whether any page still on the site links to it. For each line dropped from `index.html`, say whether the page it pointed to is truly gone.

**B. Another session's work in progress.** Changes that look alive: recent, coherent, belonging to a strand still being worked. The reports name `experiments/simple_rules/dragon-dots-bench-01.html` and `dragon-folds-bench-01.html` (untracked, and failing the version-stamp check), and at one time changes to `experiments/time-lab.html` and `js/3d/earth.js`. Say which strand each belongs to, and when it was last touched.

**C. Vault files never committed.** Worknotes, reports, handoffs, sketches and pictures that are simply untracked. The reports mention `Prompt-Pool.md`, `Report-3D-Shelf-Oct26.md`, `Handoff-Brain-Lab-01.md`, and folders such as `prototypes/`, `Beads Analysis/` and `Claude outputs/`. Group them; do not list hundreds of pictures one by one. Give a count and a size for each group.

**D. Strays.** Anything that looks like an accident: temporary files, duplicates, files in the wrong place.

Then say:

- whether heap A can be committed by itself, cleanly, with nothing from B, C or D riding along;
- whether `MANIFEST.md` and `index.html` hold anyone else's uncommitted lines besides the clear-out's, and whose;
- what, if anything, the clear-out would break on the live site;
- what you would do with heaps B, C and D, in a line each.

Write `CWVault/Archive/Reports/Report-Clear-The-Checkout-01.md`. Begin with five lines at most: how many items in each heap, and whether A is safe to commit. Write it so Michael can read it without knowing git. End with **Needs Michael's eye**: every retired experiment by name, so he can say whether he still wants it retired; and anything in B, C or D that needs his decision.

Then stop.

## Part 2. On Michael's word only

When Michael has read the report and says to go ahead:

- **Commit heap A by itself,** by naming its paths, with a message that says it is the 16 October clear-out. Leave out anything he told you to keep.
- Run `tools/check-deploys.sh` first. If it fails on anything in heap A, stop and say so.
- **Do not touch heap B.** It is another session's.
- Do with heaps C and D only what Michael says.
- Push only on his word.

Afterwards, add to the report: what was committed, at which commit, and what `git status` shows now. Say plainly whether the next step can stage `MANIFEST.md` whole.
