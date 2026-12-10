---
status: Report, 3 Dec 2026, by a Claude Code session, on Michael's prompt "Small leftovers" (3 Dec), then his word "A: add a Before form" the same day. COMMITTED on his word, "Yes, commit", 3 Dec 2026 (`7f151acb`); PUSHED on his word, "Push it", 6 Dec 2026; live.
role: What changed for the three leftovers of Report-Loose-Ends-01.md (points 1, 2 and 4), file by file, and what didn't match the prompt.
related: Report-Loose-Ends-01.md, Report-Build-Brain-Bench-01.md, Events-Batch-04.md, Schema-Elements.md, Ruling-Dates-01.md, 00-BOARD.md
updated: 2026-12-03
---

# Report: small leftovers, 3 Dec 2026

## For Michael, first

All three are done. The Olmec heads say one date everywhere: "Before 900 BCE (more than 2,900 years ago)". I checked this in the Time lab, the Time Machine and the time band.

The Olmec line took more than the prompt expected. The stores don't keep the date line as text, and nothing could write "more than". So, on your word "A: add a Before form", there is now a Before form. It is in the tool, in the shared script, in the two pages' own copies of the years-ago sum, and in the dates ruling.

Committed on your word (`7f151acb`), apart from editor pass 14's uncommitted work in the same files; see *Committing* at the end. Pushed on your word, 6 Dec, and checked live.

## 1. The switchboard stays dark: done

- **`Archive/Reports/Report-Build-Brain-Bench-01.md`.** A paragraph at the end of *Decided by default, 19 to 20 Nov 2026*, after choice 4. It says the switchboard goes out when the signal starts, as built, and that this is now the ruling, decided by default on 29 Nov (*The Woods This Week*). No code changed. The paragraph sits after the checksums, as the rest of that section does. The report's own sum, of everything above *Checksums*, is still `f122051380be59154eb335631022b12b1f0a313682cf80ffbbe73604ea766d27` (checked before and after).
- **`00-BOARD.md`, the Brain lab entry (§5).** One sentence after *Decided by default*: "Ruled … the switchboard goes out when the signal starts, as built."

## 2. Olmec heads: the date line matches the summary

### Why it wasn't a retyping

The stores keep a More's date line as a date and a year, not as text: `{ ordinary: { text: "1100 BCE", about: true }, calendar: { year: 1100, bce: true } }`. The page works out "(about N years ago)" from this year each time it draws (Ruling-Dates-01: the figure never goes stale). The tool and the page knew only "About" and "Probably". The tool would have read "Before 900 BCE" as a date of 900 BCE and then stopped, because that is 200 years off the Year line's −1100. The ruling had no such form either.

### What changed, file by file

- **`CWVault/claude/Events-Batch-04.md`.** The More's date line, in its code block, now reads "Before 900 BCE (more than 2,900 years ago)". The status line says so, with the date. The Year line stays "about −1100", so the heads keep their place on the line.
- **`tools/events-from-vault.py`.** Three changes:
  - It reads "Before" as a lead word, like "Probably". The date line is stored as `{ text: "900 BCE", about: false, lead: "Before", before: true }`, with `calendar: { year: 900, bce: true }`.
  - The year check lets the Year line be earlier than a Before date, never later.
  - It takes "(more than N years ago)" out of a summary, as it already did "(about N years ago)", so the page works that figure out too. Before this, the summary's hand-written "(more than 2,900 years ago)" went into the store as written and would have gone stale.

  The parse function's docstring names the new field. The description written into the store (`_about`) is not changed, because that line of `timeline-events.json` is one editor pass 14 also changed (see *Committing*).
- **`js/deep-time.js`.** `yearsAgo` gives a Before date `before: true` and no "about". It rounds down by the precision: century to the 100 below, so 2,926 becomes 2,900. The figure never claims more than the date does. The parentheses read "(more than 2,900 years ago)". New: `cwDeepTime.agoParen(rec)`. Every other date draws as before. The rounding for "about" dates is the same sum, only reordered.
- **`experiments/time-lab.html`** and **`experiments/time-band.html`.** Each has its own copy of the years-ago sum (`agoParen`), used when a summary opens with its date. Both now write "more than" for a Before date. Without this, the time band would have shown "Before 900 BCE (about 2,900 years ago)". Cache key `deep-time.js?v=2026-12-03`; `CW_VERSION` `2026-12-03 eeedadf · Before dates`.
- **`active/time-machine.html`.** No code change, since it draws dates through `deep-time.js`. Only the cache key and `CW_VERSION`, as above, with a dated note beside the stamp.
- **`stories/timeline-events.json`** and **`stories/deep-time-events.json`.** Rebuilt with the two tools. Before touching anything, I rebuilt them with editor pass 14's tools as they stood. The result matched the stores on disk byte for byte, so the stores were in step with the batches. After the change, the rebuild differs from that snapshot only in the Olmec record: the summary loses its hand-written parentheses, and the date line is as above. No other record changed, and the deep tool is untouched.
- **`CWVault/Foundations/Ruling-Dates-01.md`.** One bullet under *How the number is worked out*: a "before" date gets "more than", rounded down; the date line and the summary say the same; the Year line may be earlier, never later. Dated 3 Dec, on your word.
- **`cw-deploys/MANIFEST.md`.** One entry, 3 Dec, later, for all of the above.

### Checked in the pane

I served the working tree locally, loaded each page with a fresh query, and checked that the new `deep-time.js` was the one loaded:

- **Time lab:** the event's panel shows "Before 900 BCE (more than 2,900 years ago)", then "Olmec heads. Near the Gulf coast …", with no second date. The More's date line is the same single line. The Oranjemund wreck still reads "Probably 1533 (about 490 years ago)", and Writing at Uruk "About 3300 BCE (about 5,300 years ago)".
- **Time Machine:** the pane was hidden, so the page's own loading never finished (it runs no frames there). I ran the functions it draws with (`summaryText`, `moreHTML`, the marks' tooltip) on the store it loads. The summary reads "Before 900 BCE (more than 2,900 years ago). Near …", the More's date line is the one line, and the mark's tooltip reads "Olmec heads · Before 900 BCE". Both stores hold the same Olmec record.
- **Time band:** the panel shows "Before 900 BCE (more than 2,900 years ago)", then the summary, with one date. No console errors.
- `tools/check-deploys.sh` on the three pages: no errors. Its one warning is about files other sessions left unregistered.

Not checked: the iPad, and the Time Machine with its own frames running.

**One thing seen, left alone.** On the Time lab's line, the Olmec mark's hover tooltip (an SVG title) reads "Olmec heads · 1100 BCE". That is the mark's place on the line, from the Year line. The Time lab writes it the same way for every event: the Oranjemund wreck's says "1533", with no "Probably". It shows only on hover, so not on an iPad. It is the mark's year, not its date line, and changing it would be a separate choice.

## 3. The elements schema: done

**`Labs/Elements/Schema-Elements.md`.** Two sentences out, nothing else changed:

- "Batch 01 corrected several of the numbers below; where they differ, `Elements-Batch-01.md` is right." (out of the paragraph "The shape of the record", which now goes straight on to "The `words` are batch 01's checked carbon …").
- The bullet "The example's numbers are from memory and were corrected by batch 01; …" under *Notes for the batch chat*.

## The board

There are two places. One is the Brain lab sentence above. The other is a dated paragraph under the 3D shelf section, above the 2 Dec time band entry, which records this session and its next action. I did not touch the head line (line 4), because editor pass 14's uncommitted edit is on it.

## What didn't match the prompt

- **Item 2's premise.** The stores keep the date line as structure, and neither the tool, the page nor the ruling had a "before" form. I held the item until you chose A.
- **Files outside the prompt's list,** on your word for A: `tools/events-from-vault.py`, `js/deep-time.js`, `experiments/time-lab.html`, `experiments/time-band.html`, `active/time-machine.html`, `Foundations/Ruling-Dates-01.md`.
- **The prompt isn't filed** as a file in `claude/`, so it is named here and on the board by its title.

## Committing

Editor pass 14 (batch 11, today) left uncommitted changes in four files this session also changed: both stores, `tools/events-from-vault.py`, and `cw-deploys/MANIFEST.md`. The board's head line is theirs alone. I took a snapshot of their four files before I touched anything (the stores, and both tools as they stood). With it, this session's changes can be committed on their own:

- **`tools/events-from-vault.py` and the two stores.** Each of this session's hunks is apart from editor pass 14's, so they can be staged by hunk.
- **`MANIFEST.md`.** This session's entry sits directly above theirs, so the two are one hunk. The staged copy is best built as HEAD plus this entry alone.

If editor pass 14 is committed first, all of this is a plain commit.

**Done, 3 Dec, on Michael's word "Yes, commit": `7f151acb`.** It was built on a temporary index: HEAD, plus this session's whole files, plus this session's hunks of the shared files, taken as the difference from the snapshot of editor pass 14's files. The real index was empty before and is empty after. Editor pass 14's changes are still in the working tree, uncommitted and as they were. Checked in a worktree of `7f151acb`: the committed tools rebuild the committed stores, record for record. The one line that differs is the deep store's `version` field, the build date. It stays "2026-11-30" in this commit, because that line is in editor pass 14's hunk, which already says "2026-12-03". No page reads it.

Files this session changed: `CWVault/00-BOARD.md` (two hunks, neither on line 4), `CWVault/Archive/Reports/Report-Build-Brain-Bench-01.md`, `CWVault/Labs/Elements/Schema-Elements.md`, `CWVault/claude/Events-Batch-04.md`, `CWVault/Foundations/Ruling-Dates-01.md`, `tools/events-from-vault.py`, `cw-deploys/js/deep-time.js`, `cw-deploys/experiments/time-lab.html`, `cw-deploys/experiments/time-band.html`, `cw-deploys/active/time-machine.html`, both stores, `cw-deploys/MANIFEST.md`, and this report (new). Everything else uncommitted in the tree is other sessions' work, left as found.

## Pushed

On Michael's word, "Push it", 6 Dec 2026: `6a086e0d..aeb6940a`. The push carried three commits, not two. Beneath this session's two was `eeedadfb`, the time band session's "say pushed" record of 3 Dec, which had never been pushed itself. It changes only the board, that session's report and MANIFEST, so no page changed with it.

Checked on curiouswoods.org once Netlify had deployed:

- `js/deep-time.js` is the new file.
- The Time lab, the time band and the Time Machine carry `deep-time.js?v=2026-12-03` and `CW_VERSION` `2026-12-03 eeedadf · Before dates`.
- Both stores hold the new Olmec record. The deep store has 231 events, so batch 11 is not live, as intended.
- In the live Time lab, the Olmec heads' panel shows "Before 900 BCE (more than 2,900 years ago)" once, and the Oranjemund wreck still reads "Probably 1533 (about 490 years ago)".

Not checked on the iPad.
