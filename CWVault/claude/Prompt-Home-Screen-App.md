# Prompt: CW as an app on the iPad home screen

*18 Oct 2026. For a Claude Code session in the CW vault. Written from the Wright chat.*

---

Make curiouswoods.org work as an app when it's added to an iPad's home screen: it opens on the gallery, fills the screen with no Safari bar, and always shows the current site.

## What to do

**A web app manifest** for the whole site, linked from every page: name *The Curious Woods*, short name *Curious Woods*, start page the gallery (`/`), display *standalone*, and an icon in the sizes iPad and Mac want. Use the existing gallery and story art for the icon if something suitable is there; otherwise tell Michael and use a plain placeholder. Add the Apple meta tags iPad still looks for (`apple-mobile-web-app-capable`, an `apple-touch-icon` for the site).

**One app, not one per board.** Every page shares the same manifest, so all her saved designs live in one place.

**Every page needs a way home.** In the app there is no Safari back button. Stories already have "← the gallery"; check that every page has it, boards and experiments included, and report any that don't. Don't add it in this round; list them.

**A quiet reload after an hour away.** An iPad app resumes rather than reloads, so she could see yesterday's gallery. When the page becomes visible again after more than an hour hidden, reload it. Do this only in pages without unsaved work on a board, or save the board's state first; tell Michael which you chose.

**No offline copy yet.** No service worker. The app should load fresh from Netlify every time, so new stories appear on their own. Offline use is a later step.

**A one-line note on the gallery for iPad visitors** saying how to add CW to the home screen (Share, then Add to Home Screen). Show it only in iPad Safari, not inside the app itself, and let it be dismissed for good. Michael will rewrite the wording.

## Things to know

On iPad, the home-screen app and Safari keep separate storage. A design saved in Safari won't appear in the app, and the reverse. Nothing to fix; just don't be surprised by it when testing.

## When you're done

Tell Michael, in plain words:
1. How to add it to the iPad and what he should see.
2. Which pages lack a way back to the gallery.
3. Anything you guessed at, especially the icon and the reload rule.
