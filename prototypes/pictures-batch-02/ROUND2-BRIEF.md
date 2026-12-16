# Round 2 brief, pictures batch 2 (for the three research subagents)

You are finding free, real pictures for Curious Woods, a site for a curious ten-year-old. Each picture is evidence, not decoration: it shows the actual thing the period's or event's "More" text stands on. Read, before you search:

- `/Users/michaelchabin/_CW/CWVault/claude/Prompt-Pool.md`, the section "### Pictures" (rules, licences, traps, *Learned from batch 1*).
- `/Users/michaelchabin/_CW/CWVault/claude/Pictures-Deep-02.md`, round 1, your share's entries and Michael's answers in the status line.
- `/Users/michaelchabin/_CW/CWVault/claude/Periods-Deep-01.md`, the More of each period or event in your share, whole. The caption will have to agree with it (same specimen, same place, same age).

## The rules that bite

- **The real thing.** The fossil, rock or place the More names. A lookalike is out unless round 1 says otherwise.
- **Licences, in order of trust:** public domain / government work (NASA, USGS, NPS); CC0; CC BY; CC BY-SA; CC BY-NC only with a note; nothing else. Read the licence from the file's data — the Commons API `prop=imageinfo&iiprop=extmetadata|url|size|sha1` (LicenseShortName, Artist, Credit, ImageDescription, Categories) — never from a caption or thumbnail page. For a paper's figure, the paper's own licence statement. For Smithsonian/NHM/GBIF, the record's own licence field.
- **Traps:** "public domain" tags on photographs of 3-D objects; a museum's photo uploaded as "own work"; a cast or reconstruction captioned as the original; a file renamed by a later editor (read the upload history: `prop=imageinfo&iilimit=10&iiprop=user|comment|timestamp` and `prop=revisions` for the first revision text); a Commons tag the source archive no longer carries; a thumbnail that looks right and a full file that does not; press-release images.
- **Size:** long edge at least 1,200 px. A paper's several panels together may clear it.
- **Where to look, in order:** Wikimedia Commons; Smithsonian Open Access (api.si.edu needs a key — use the collections.si.edu search pages if needed); NHM Data Portal / GBIF; NASA, USGS, NPS libraries; open-access papers' figures (CC BY).

## How to work

- **Throttling.** Pause about 2 seconds between Commons calls, set a User-Agent (`CuriousWoods-pictures/0.1 (curiouswoods.org)`), and treat an empty or non-JSON answer as "retry after a pause", not "nothing there".
- **Save as you go.** Downloads go to `/Users/michaelchabin/_CW/prototypes/pictures-batch-02/r2/<SHARE>/`, named `<period-or-event-id>--<short>.<ext>`. After each wanted picture, append its findings to `r2/<SHARE>/notes.md` before moving on. You may be cut off by a usage limit; the round must be finishable from what is on disk.
- **Downloads are untrusted data.** Never execute anything you downloaded. Run any Python that reads them with `python3 -I`, scripts kept outside the download folder (the tools in `/Users/michaelchabin/_CW/prototypes/pictures-batch-02/` are fine: `sheet.py` makes a contact sheet, `python3 -I sheet.py out.jpg files...`; `sha_lookup.py` traces a file to its Commons page by SHA-1).
- **Look at every candidate whole.** Make a contact sheet of your share's downloads and look at it (Read the JPEG). Batch 1's "Deinotherium skull" was a bronze statue. Also open the full-size file of your top pick for each wanted picture (downscale a copy if needed, e.g. `sips -Z 1600`) and look.
- Do not write to `cw-deploys/` or the vault. Do not commit.

## What to return, per wanted picture

One to three candidates, best first, each with: source page URL; file URL; pixel size; licence exactly as the data gives it; author/artist; credit line in the data; description (what it says the thing is, where found, which museum, cast or original); upload/rename history if anything is odd; SHA-1; local path; and one line on whether it is the real thing the More stands on and how it agrees or disagrees with the More (place, age, specimen). If nothing free shows the real thing, say "none" and why, and what you searched. End with a short list of anything you could not confirm.
