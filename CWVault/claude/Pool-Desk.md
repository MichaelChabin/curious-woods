---
status: Built 19 Oct 2026. Seeded with 47 items: the five trial creatures (In review), about thirty more creatures and fourteen shipwreck candidates (Wanted).
role: How the Pool Desk works, for Michael and for any chat or scheduled run that reads or writes it. The desk is the front door to the pool (Prompt-Pool.md): the events ledger that brief asked for, widened to stories.
---

# The Pool Desk

**Where.** A private page on claude.ai: https://claude.ai/artifact/PfUKT1f1dxjWw4MmoMHYVR. It works on the Mac and the iPad. Only Michael can open it unless he shares it.

## The rule that keeps it tidy

**The desk holds the lists and Michael's verdicts. The words stay in the vault.** A finished event's label, summary, More and references live in its batch file (`claude/Events-Deep-NN.md`, `claude/Events-Batch-NN.md`, `Labs/Time/Life-Trial-01.md`), which is what Claude Code builds the timeline from. The desk carries a copy of a draft only while it waits for review, so Michael can read it on the iPad. When he approves, the batch file is the one that counts. One home for each thing, never two that drift.

## The rooms

- **Wanted.** Every candidate not yet written: events, stories, periods, plots, pictures. Each has a title, a kind, a timeline (deep time or after the ice), a strand (Life, Shipwrecks…), a when, a line on why it earns a place, and where the idea came from. Michael can mark one *Next*, add a note, drop it, or add a new idea of his own.
- **In review.** Finished drafts: the drawing, the summary, the More, sources, the checker's notes, the notes for us. Approve, Fix (with a note), Drop.
- **Done.** Approved, then built.
- **Dropped.** Kept, not deleted, so nothing is lost by a slip.

Filters cut across every room: kind, timeline, strand, "wanted as a story", and a search.

## Events and stories

Michael, 19 Oct: good events make good stories, and the difference may be only artwork and an interactive. So a Wanted item can be marked **story too**, and an event that has a story links to it (`links`). Twelve of the fourteen shipwrecks are marked story too.

## For a chat or a scheduled run

The desk's data is a small database on the artifact, read and written with the ArtifactData tool, collection `items`, one document per item, id a short slug (`acanthostega`, `mary-rose`).

Fields: `title`, `kind` (event, story, period, plot, picture), `line` (deep, ice), `strand`, `chain` (for Life), `when` (words), `ago` (years ago, for sorting), `why`, `source`, `story` (true if wanted as a story too), `links` (ids), `state` (wanted, drafting, review, fix, approved, built, dropped), `next` (Michael's priority), `note` (Michael's), `file` (the vault batch file). A draft in review adds `dateline`, `summary`, `more`, `drawing` (SVG text), `sources` (title, used_for, url), `checks` (verdict, claim), `notes`.

A run that drafts an item sets `state` to `review` and fills the draft fields; it never changes `note` or `next`, which are Michael's. A run that reads verdicts takes `fix` items back with Michael's note, and moves `approved` items into the batch files and then to `built` once Claude Code has loaded them.

## Still to bring onto the desk

The older wanted lists: `Candidates-Deep-06-07.md`, `Events-To-Upgrade.md`, the *Wants an event* lines in the plots and periods, and the story ledgers (`Stories-Ledger.md`, `Labs-Ledger.md`).
