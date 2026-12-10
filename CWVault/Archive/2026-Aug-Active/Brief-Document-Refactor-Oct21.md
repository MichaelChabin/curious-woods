---
status: Brief — 21 Oct 2026, for a fresh chat. Written by the manager chat, which is retiring; everything it knew is in the pages this brief names.
role: Refactor the documents we depend on, so that the live ones are few, findable, and surrounded by nothing that misleads.
---

# Brief — the document refactor

## Why

The project has about 135 documents and the vault more. The ones we depend on are good. The trouble is the rest: prompts already run, worknotes already folded into specs, event batches already loaded, drafts already built. A chat that reads one of those as guidance goes wrong, and nothing tells it not to. The code is being refactored (Time Machine done, Glass Geometry starting); this is the same job for the documents.

## The one idea

Every document is in one of four tiers. Only the first three are read.

1. **Read first**: `What-CW-Is`, `Story-Voice`, `Rulings`, `Publishing-a-Story`, and `CLAUDE.md`.
2. **Ledgers**: Stories, Labs, Ideas, For Michael.
3. **Standing specs**, one per shared thing: the gallery, the maps, the Time Machine, the glass geometry series, the story pattern, the brain and trace benches, the Maya flag, and whatever else is shared and alive.
4. **Working paper**: story drafts, worknotes, prompts, batches. Dated, and disposable: once a prompt has run and its commit is in, or a worknote has been folded into its spec, or a batch has been loaded, it moves to the archive. The archive is history, not guidance.

One page, **`00-INDEX.md`**, lists every live document by tier. Its first line says that anything not on it is history. Chats read the index.

The vault is canonical for everything. The project holds tiers one to three, mirrored, plus the drafts being worked on this week, and nothing else.

## What to do, in order

**1. Audit, report only.** Read the project's document list (`project_info`) and the vault (`CWVault/`, all folders; `cw-deploys/MANIFEST.md` is code's business and stays). For every document, one line: name, tier, and fate (keep, fold into <which>, or archive), with a word of reason where it isn't obvious. Group by fate. Michael reads this page and objects to any line. Do not move anything yet.

**2. The Rulings rewrite.** `Rulings-Sept-2026.md` has accreted amendments since 14 Sept. Rewrite it as `Rulings.md`: one clean statement per topic (dates, colour, the Maya flag and Remember, the brain, pictures in a story and their placements, images as evidence, the gallery, timeline references, voice in brief, instructions to the child, gestures across tools, benches, practice and the home screen, the fullscreen board). No dates in the text; no "amended on"; no "an earlier text said." The dated version goes to the archive whole, so nothing is lost. Flag anything that is still open in a short closing list.

**3. The moves.** On Michael's yes: archive to `CWVault/99-ARCHIVE/2026-10-refactor/` (vault) and delete from the project (project), keeping a list of what went where. Fold where the audit said fold. Write `00-INDEX.md`. Update `CLAUDE.md`'s read-first paragraph to point at the index and the new `Rulings.md`. Update the project's instructions line to match (Michael pastes it; give him the text).

**4. The habit.** Add one paragraph to `Publishing-a-Story.md`: a prompt is archived in the same commit that lands its result; a worknote is archived when its spec is written; a batch is archived when loaded. Add the same line to the cw-story skill if it has a place for it.

## Rules

Nothing is deleted from the vault; archive means moved. Nothing is rewritten except the Rulings, and that is a rewording of settled text, not new rulings; anything that looks like a new ruling is listed as open, not decided. Stop and report after step 1 and after step 2. Read documents before judging them; never infer a document's contents from its filename.

## Also in flight, so you know

A draft page, *The glass geometry series* (from the fraction rose chat, 21 Oct), is being reworded and will become `20-SPECS/Series-Glass-Geometry.md`, tier 3. The six points to fold in are: the fullscreen board is a fourth picture arrangement and goes in the Rulings; Share is Postcard by name; the gesture list is stated once in the standard model and the Time Machine follows it; Glass Multiplication is either a third board on the shell or declared out of scope; "power" becomes "capability"; two open items added (does her window persist between visits; what Reset does). Leave the page to that chat; just give it its slot in the index.
