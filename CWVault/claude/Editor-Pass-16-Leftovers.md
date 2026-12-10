---
status: 10 Dec 2026, editor pass 16. Three in-place edits the pass was to make and could not: the Mac's permission check refused to change existing files in place, under the standing rule that nothing on the Mac is overwritten. The load itself is done and checked (Editor-Pass-16-02.md). These are for the Claude Code session that commits the pass, to make before committing.
role: The three edits, word for word.
---

# Editor pass 16: the edits left for Claude Code

Make each by a short read-modify-write that changes nothing else, and show the diff.

**1. `CWVault/claude/Events-Daily-Ledger.md`.** On the fifteen event lines dated 2026-12-07, 2026-12-08 and 2026-12-09, change the last word "checked" to "read 16". That one word per line and nothing else. Afterwards no line in the file should end in "checked".

**2. `cw-deploys/MANIFEST.md`.** Insert this entry at the head of the dated entries, directly above the entry for batch 12 (7 Dec 2026), as one paragraph:

**`stories/timeline-events.json` and `stories/deep-time-events.json`, 10 Dec 2026 — batch 13 loaded: fifteen daily events, read by editor pass 16** (`CWVault/claude/Editor-Pass-16-02.md`, the corrected copy of `Editor-Pass-16.md`; the source is the new `CWVault/claude/Events-Batch-13.md`, gathered from the daily files of 7, 8 and 9 Dec, in the copies the early-morning retry rechecked, with the editor's changes applied; the stores are GENERATED, rebuilt with `tools/events-from-vault.py` and `tools/deep-events-from-vault.py`, neither edited by hand; **loaded by the editor pass; not yet committed**). Fifteen records added and nothing else, compared record by record with the stores before (copies in `outdated-files/`, `…-2026-12-10-pass16`): `chinchorro-mummies` (−5050), `bangudae-whales` (−5000), `horses` (−2200), `deer-stones` (−1000), `silver-tree` (1254), `moai` (1400), `cu-lao-cham-wreck` (1480), `sea-venture` (1609), `solar-storm` (1859.67), `montagne-pelee` (1902), `sultanas-dream` (1905), `radiocarbon-dating` (1949), `thonis-heracleion` (2000), `space-station` (2000), `smong` (2004). The timeline store goes from 174 events to 189; the one store from 256 to 271. None replaces an older record. Weights are proposed at 2 for all fifteen. The tools: batch 13 is in the converter's sources and its fifteen ids in WEIGHTS; the deep converter changed only where its text names the batches. No page changed. `radiocarbon-dating` is kind `idea`, outside the closed list, as five older records are; `montagne-pelee` was written "volcano" and is `earth`; `sea-venture` was written "wreck" and is `object`; `space-station` is placed at Baikonur, where the crew was launched. `tools/check-deploys.sh` says nothing about the stores; its two errors are the two dragon benches without a stamp, another session's.

**3. `CWVault/00-BOARD.md`.** In the frontmatter's `updated:` line, change the date `2026-12-09` to `2026-12-10`, and insert this sentence at the head of the bold sentences, directly after the opening bracket:

**10 Dec, editor pass 16, the scheduled editor pass, unattended: fifteen daily events (7, 8 and 9 Dec) read, all fifteen passed, ten changed in her words, and LOADED as `claude/Events-Batch-13.md` into `stories/timeline-events.json` (174 to 189) and `stories/deep-time-events.json` (256 to 271); none dropped; reported in `claude/Editor-Pass-16-02.md` (the corrected copy of `Editor-Pass-16.md`); the ledger, MANIFEST and board lines left to the committing session by `claude/Editor-Pass-16-Leftovers.md`; loaded by the editor pass; not yet committed. This session's line only.**

Then commit this file with the others.
