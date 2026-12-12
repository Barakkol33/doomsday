# Road to Doomsday

A fan-made field guide to the MCU (plus the Fox X-Men films) for catching up before **Avengers: Doomsday** (Dec 18, 2026).

**Live site:** turn on GitHub Pages (Settings → Pages → Deploy from branch → `main` / root) and open `https://barakkol33.github.io/doomsday/`.

## Features
- **English / עברית:** a language switch in the header. Hebrew shows the whole site right-to-left, including movie and character names, plots, the Quick reminder article and trivia. Translations live in `data/he/`.
- **Three views:** Movies & Shows, Characters, Events. Every page links to the others.
- **Split into sections:** Before & including Endgame · After Endgame · Coming next (Doomsday) · Marvel TV (Netflix, ABC, Hulu) · X-Men (Fox films, shows and X-Men '97) · Other Marvel movies (Sony & Fox: earlier Spider-Men, Venom, Blade, Elektra…). 121 titles, 130 characters.
- **Two orders:** release order or in-universe timeline.
- **Track what you've watched:** each title can be *Not seen*, *✓ Seen* (the card turns dark, with a "WATCHED" stamp), or *🙈 No spoilers*.
- **Spoiler protection:** a 🙈 title blurs its own plot, later titles that share its characters, and related characters and events. Tap a blur to reveal it. Settings has a switch to hide spoilers for *everything* you haven't seen.
- **"Mark everything before this as seen"** to catch up fast.
- **Connections:** every character and title page shows a small map of its strongest links (who shares the most titles, or which titles share the most characters), with a list explaining why.
- **Quick reminder (landing page):** a plain-language catch-up with character, movie and event cards along the way, a glossary and the universe map.
- **More:** extras, like the Infinity Stones trail.
- **Essential / Helpful filter** on Movies & Shows: the titles that matter most for Doomsday (this guide's own picks).
- **Trivia** on each title, unlocked once you mark it seen.
- **Saved locally:** choices are kept in your browser's localStorage. Export/import a JSON backup from Settings (⋯).

## Pictures & videos
Titles get generated scene art and characters get generic power icons (original artwork, no official images). To use your own pictures, add an `image: "https://…"` field to any entry in `data/*.js`. Add recap videos for everyone in `data/videos.js`.

## Editing data
- `data/titles-mcu.js`, `data/titles-xmen.js`: movies and shows (`chars` lists character ids).
- `data/characters.js`: characters. Appearances are computed automatically.
- `data/events.js`: major events (`titles` and `chars` are ids).

Plain HTML/CSS/JS with no build step. Open `index.html` to run it.

## Recap videos
Only you add videos, in `data/videos.js`. Visitors just see and open them.

```js
{ title: "Everything since Endgame: recap", url: "https://www.youtube.com/watch?v=…",
  channel: "Channel name",          // optional
  start: "1:23",                    // optional: open the video at this point
  chapters: [                       // optional "jump to" points
    { at: "12:30", label: "Loki explained", title: "loki-s1" }  // `title` also adds a "jump to" link on that title's page
  ] }
```
Put videos in `general` (the Quick reminder page) or in `byTitle["title-id"]` (one title's page).

## Visitor stats
Visits are counted with [GoatCounter](https://barakkol33.goatcounter.com) (no cookies). Each page in the site is counted separately, e.g. `/doomsday/title/thunderbolts` or `/doomsday/prep`.

## Publishing updates
Local files in `index.html` carry a `?v=…` version tag so browsers load fresh copies after each update. When you change a file, bump the tag (any new number works).
