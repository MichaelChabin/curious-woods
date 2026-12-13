---
status: Report, 13 Dec 2026. Stage 2 (Built) of Publishing-a-Story.md for The Wrong Spring, from CWVault/claude/Prompt-Build-Leonardo-Cart.md. Nothing committed or pushed.
---

# Report: The Wrong Spring, built

## What I built

The story is at **`cw-deploys/experiments/the-wrong-spring.html`**. It is not in the gallery and not on the experiments page. Your words are on it exactly as the draft has them.

- **The opening picture** is Leonardo's sheet. It sits under the title and before "Press *Let it go*", with the magnifier and pinch, as on the Frankenstein page. The caption is the credit you asked for.
- **The cart model** is in the left column. It starts beside "Press *Let it go*" and stays in view as she reads down to the end of the page. On a narrower screen, such as an iPad held upright, it rides along the top of the window and the text passes under it. On a phone it shows one still picture and *This one needs a bigger screen*.
- **Its words arrive when the text first calls them, and stay.** A word is there only when tapping it would do something; none is ever greyed out.
  - *Let it go*, which reads *Stop* while the cart runs. *Wind it up* comes after the first run.
  - *Leonardo's page* opens the sheet beside the model. Tap a part of the drawing and the same part lights up on the model, with the bench's five hedged captions.
  - *Look inside*.
  - *Take off the bowed springs*, which becomes *Put the bowed springs back*.
  - *Set the turns*, *How big?* and *Share* arrive with More. *Share* appears only once there is a path to send.
  - *Reset view* comes with the 3D shelf.
- **Notes** open in the CW panel and close on the next tap.
- **Share** makes the postcard: the path of her last run seen from above, a one-metre bar, her pegs, her note, the date and a credit line. It is 4,096 pixels wide. It goes to the device's share sheet; where a browser can't share pictures, it is saved as a file.
- **The bench's other words are left out**, as the story's tool section says: *Let it turn left too*, *Keep it wound*, *How do we know?* and *From above*. That also means the bug you found on the bench, where *Wind it up* and *Let it go* stayed faded, cannot happen here: a word that can't act is simply not shown.

## Files changed or added

- **New:** `cw-deploys/experiments/the-wrong-spring.html`, the page.
- **New:** `cw-deploys/js/3d/cart.js`, the cart model as a piece of the 3D shelf, so the next Leonardo cards can reuse the stage. This is the story's one new piece of machinery. It moves like the bench, but runs on our own copy of three.js r186 (WebGPU first, WebGL 2 behind it). Shadows are soft at full tier, hard at middle and gone at floor.
- **Changed:** `cw-deploys/js/3d/scene.js` gains a third way to turn the view, the *turntable*, for a thing standing on a floor. One finger turns the cart around and tilts the view between nearly level and nearly straight down. It never goes under the floor and never tips the floor over. Pinch, two-finger move and *Reset view* work as before. The other two ways of turning are unchanged, and the Sun bench opens clean.
- **Changed:** `cw-deploys/css/story.css` gains two new sections: the model that stays with the text, and the postcard. Nothing already there was changed.
- **New:** `cw-deploys/art/gallery/leonardo-cart-gallery.jpg`. This is the top drawing, whole and wide: the cart standing, with its long steering arm. It is 900 × 440, not square.
- **New:** `cw-deploys/art/icons/leonardo-cart-icon-256.png`, a 256-pixel square from the same drawing (the gears and the wheel).
- **Changed:** `cw-deploys/MANIFEST.md` now registers all of the above. It also registers the bench, which was untracked and unregistered.
- **Changed:** `CWVault/00-BOARD.md`, with one line under thread 3.
- **Unchanged:** the bench `experiments/leonardo-cart.html`.

## Checks

- **`tools/check-deploys.sh`:** no errors. Its one warning lists the new files, which are untracked until they are committed.
- **`tools/check-story.sh`:** no errors. One warning: the zoom word is *The whole picture*, as on the Frankenstein page.
- **`tools/check-3d-tiers.mjs`:** not run, because this Mac has no Node. It tests only the tier timer in `scene.js`, and I didn't touch that.
- **In the browser on the Mac:** I tried the page at iPad Pro landscape size (1210 × 834), upright (834 × 1194) and phone size, on WebGPU and on WebGL 2, at all three tiers. Every word works. The cart runs about 15 metres. With the bowed springs off it runs about 7 and runs dry. A tap puts a peg on or takes it off. Leonardo's page lights each part on the model. The postcard draws. The note closes on the next tap. The drag keeps the floor level. There were no console errors.
- **What I couldn't test:** the browser pane was hidden, so the page got about 20 frames a second. Speeds and tiers need your eyes on the iPad. I haven't tried the share sheet on a real device.

## What the story left open, and choices you should know about

1. **The new way of turning the view.** The rule for gestures says a new gesture is named and brought to you. This is the bench's drag, which you have used, made the shelf's own as `gesture: 'turntable'`: one finger turns the model and tilts the view, but the floor always stays level.
2. **Remember.** The story never mentions it and names nothing for her practice list, so it is not on the page while Maya is absent. With Maya present it would always show, and would put the story itself on her list. That second half is my guess at the item.
3. **The date line** reads "Leonardo's cart drives itself, about 1478 (about 550 years ago)". The template's date rule adds the part in parentheses.
4. **Words that are mine, not yours:**
   - **References:** I added one last line saying the picture is from Wikimedia Commons (public domain) and that the model follows the readings above and guesses where the page is silent.
   - **The postcard's credit:** it reads "Drawn by a model of Leonardo's self-driving cart (about 1478) · the date · Curious Woods". The bench said "Drawn by Leonardo's…", without "a model of".
   - **The *Set the turns* note:** "Touch" became "Tap", and its last sentence, about *Keep it wound*, is gone.
5. **A small mismatch.** The *How big?* note (the bench's words) says the full-size cart is "a little longer than a ten-year-old is tall". The story says the full-size one is "about as long as a grown man is tall". Both fit 1.5 to 2 metres, but they don't say it the same way. That length is still unchecked in the story's notes.
6. **Scale notes.** I put no scale notes on the model itself. The model is drawn about full size, so the standard asks for none, and our scale-note code is made for dark backgrounds.
7. **How this works.** I didn't add it: no other story page has one, and the shelf doesn't call for it.
8. **On a phone** the text still says "Press *Let it go*", but there is only the still picture. That is the standard's rule for 3D on phones.
9. **The bench** doesn't meet the page standard: it has no tab icon, and it loads three.js from someone else's server. It is untracked. I left it alone as the prompt says, and listed it in MANIFEST so it isn't lost.

## Proposed frame and size for the gallery

- **Frame:** `#5e4128`, a walnut brown close to Leonardo's faded ink. It sits well with the warm paper of the crop. Default frame width, 10 px.
- **Size:** `large`. The picture is wide (about 2 to 1), and the drawing is fine-lined, so it needs room to read. Hokusai's wide Wave hangs large for the same reason.

These are proposals only; nothing is in `stories/gallery.json`.

## To see it

Open `experiments/the-wrong-spring.html` from the site once it is pushed, or locally from `cw-deploys/`. After your yes, I'll commit and push the page, `cart.js`, `scene.js`, `story.css`, the two pictures, the sheet, MANIFEST, the board, this report and the prompt.
