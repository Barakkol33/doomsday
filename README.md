# Road to Doomsday

A fan-made field guide to the MCU (plus the Fox X-Men films) for catching up before **Avengers: Doomsday** (Dec 18, 2026).

**Live site:** turn on GitHub Pages (Settings → Pages → Deploy from branch → `main` / root) and open `https://barakkol33.github.io/doomsday/`.

## Features
- **Three views:** Movies & Shows, Characters, Events. Every page links to the others.
- **Split into sections:** Before & including Endgame · After Endgame · Coming next (Doomsday) · X-Men (Fox).
- **Two orders:** release order or in-universe timeline.
- **Track what you've watched:** each title can be *Not seen*, *✓ Seen* (the card turns dark, with a "WATCHED" stamp), or *🙈 No spoilers*.
- **Spoiler protection:** a 🙈 title blurs its own plot, later titles that share its characters, and related characters and events. Tap a blur to reveal it. Settings has a switch to hide spoilers for *everything* you haven't seen.
- **"Mark everything before this as seen"** to catch up fast.
- **Saved locally:** choices are kept in your browser's localStorage. Export/import a JSON backup from Settings (⋯).

## Pictures
No official images are bundled. Each title and character gets a generated card in its place. To use your own pictures, add an `image: "https://…"` field to any entry in `data/*.js`, and the site shows it automatically.

## Editing data
- `data/titles-mcu.js`, `data/titles-xmen.js`: movies and shows (`chars` lists character ids).
- `data/characters.js`: characters. Appearances are computed automatically.
- `data/events.js`: major events (`titles` and `chars` are ids).

Plain HTML/CSS/JS with no build step. Open `index.html` to run it.
