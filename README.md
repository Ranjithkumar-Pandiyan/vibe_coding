# Kaboom.js Square Platformer

A minimal HTML + JavaScript platformer using Kaboom.js and simple rectangles (no sprites).

## Features
- Square player with physics (move, jump)
- Static rectangular platforms
- Goal block and win screen
- Camera follow and simple restart logic

## File Structure
- `index.html` — Loads the game as an ES module and injects the canvas
- `main.js` — Game logic using Kaboom.js

## Run Locally
1. Open `index.html` directly in a modern browser (Chrome/Edge/Firefox/Safari).
   - If your browser blocks ES module imports from `file://`, serve the folder instead.
2. Optionally start a simple static server:
   - Python 3:
     ```bash
     python3 -m http.server 5500
     ```
     Then go to `http://localhost:5500/`.
   - Node (http-server):
     ```bash
     npx http-server -p 5500
     ```

## Controls
- Move: `A` / `D` or `Left` / `Right`
- Jump: `W` / `Up` / `Space`
- Restart on win screen: `R`

## Tech
- Kaboom.js via CDN:
  - `https://unpkg.com/kaboom@3000.2.1/dist/kaboom.mjs`

## Customize
- Adjust physics in `main.js`:
  - Gravity: `setGravity(1200)`
  - Move speed: `MOVE_SPEED`
  - Jump force: `JUMP_FORCE`
- Add or reposition platforms by modifying the `platform(...)` calls.

## Troubleshooting
- Blank screen or console errors about CORS/module loading:
  - Serve the project with a local server instead of opening the file directly.
- Performance or scaling:
  - The canvas auto-fits the window; tweak `camScale(...)` or remove it in `main.js`.

## License
MIT © You


