---
status: Prompt for Claude Code, 13 Dec 2026. Stage 2 (Built) of Publishing-a-Story.md for The Wrong Spring. Paste whole.
---

# Build: The Wrong Spring (Leonardo's cart)

Read `CWVault/Foundations/What-CW-Is.md`, then `cw-deploys/MANIFEST.md` (Page standard), then `CWVault/Foundations/Rulings-Sept-2026.md`, then `CWVault/Foundations/Standard-Interactives.md`.

Build the story in `CWVault/Stories/Drafts/Story-Leonardo-Cart.md` as `cw-deploys/experiments/the-wrong-spring.html`. Copy `cw-deploys/template-story.html`; do not start from a blank file. Same page standard as the other stories, interactives placed per the story's `placement:` and its section "The tool this story calls", Remember per the Maya flag, References rendered after More. The words are Michael's and final: do not tighten, do not add a summary line, do not reword a sentence that reads as plain on purpose.

**The opening picture** is Leonardo's sheet, `cw-deploys/art/stories/leonardo-cart/codex-atlanticus-812r.jpg` (Wikimedia Commons, public domain; credit it in the caption as "Leonardo da Vinci, Codex Atlanticus, sheet 812, about 1478. Biblioteca Ambrosiana, Milan. Public domain, via Wikimedia Commons"). It takes the magnifier like the painting stories.

**The tool** is the cart model. The bench `cw-deploys/experiments/leonardo-cart.html` shows how it looks and moves; build the story's version to Standard-Interactives.md and the page standard, as the story's tool section says: staged words, word buttons, notes in the CW panel, tiers, the phone still, the postcard. If the cart belongs on a 3D shelf for the next Leonardo cards, put it there; a story adds at most one new piece of machinery. Leave the bench itself unchanged.

**Gallery picture:** a crop of the top drawing on the sheet (the cart in perspective, with the long steering arm), whole and wide, never square, into `art/gallery/`. **Tab icon:** a 256-px square PNG from the same top drawing, into `art/icons/`. Frame colour and size: propose, and leave for Michael.

Do not add it to the gallery; Michael reads it at its own address first. Register the page in `MANIFEST.md` and add its line to `00-BOARD.md`. Run `tools/check-story.sh` and `tools/check-deploys.sh` (and `tools/check-3d-tiers.mjs` if it applies). Anything the story leaves open, leave open and name it; do not invent. Stop and report before committing; after Michael's yes, commit and push.
