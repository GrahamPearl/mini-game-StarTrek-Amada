# Star Trek Armada project handover

Use this file to continue work on the game in a new chat.

## Project

- Workspace: `C:\Users\pearlg\Desktop\Simple Kids Games\Startrek Amada`
- Game: offline-capable, browser-based 3D Star Trek Armada-inspired strategy game.
- Current release: **v0.5.0**.
- Production output is in `dist/`; the source is organized across `js/`, `css/`, `assets/`, `public/`, and `index.html`.
- The project includes faction rosters, ships, starbases and structures, tactical combat, editor-authored maps and missions, multiplayer synchronization, audio, and offline support. See `README.md`, `GAMEPLAY-GUIDE.md`, and `ROADMAP-v0.4.0.md` for more background.

## Latest completed work

v0.5.0 added:

- Faction insignias and blue/red team ownership badges in faction selectors and the fleet panel.
- Visual ship status indicators for hull damage, shields, cloak state, and weapon readiness/cooldowns.
- Image thumbnails and a preview for ships, structures, and hazards in the Map Editor palette.
- Starbase placement preview: move the semi-transparent ghost to a desired location, click to review, then choose **Build here**, **Place again**, or **Cancel**. Overlapping starbases are rejected.

The v0.5.0 production build completed and its release ZIP was verified. The last source/build changes are present in the workspace. The release archive is `Armada-3D-Offline-v0.5.0.zip`.

## Important instruction from the user

**Do not produce any more `.zip` files unless the user explicitly instructs you to do so later.** Continue implementing and updating source files as requested, but do not package releases as ZIPs by default. If the user later explicitly asks for a ZIP, follow that request.

For every future version, include its version in the game title. Keep design modular so new ship and structure models can be added at low maintenance cost.

## Working notes for the next chat

- First inspect the current workspace and existing source before editing; preserve existing features and any uncommitted user work.
- Follow local project instructions if present (for example `AGENTS.md`).
- Use the existing package scripts and conventions. `npm run build` has been used to produce the browser build. Do not claim browser/runtime verification unless it was actually performed.
- Do not add or run tests unless the user asks for testing or verification.
- The game uses local model/artwork resources; retain appropriate acknowledgements in `credits.txt` when adding third-party assets.
- Keep the game usable offline and avoid remote asset dependencies.

## Files to inspect first

- `index.html` — game title, UI structure, dialogs, and HUD.
- `js/ui.js` — controls, faction/fleet presentation, editor palette and starbase placement flow.
- `js/input.js` — pointer and keyboard interactions.
- `css/style.css` — interface styling.
- Other modules in `js/` — simulation, rendering, networking, and data definitions.
- `README.md` and `GAMEPLAY-GUIDE.md` — user-facing documentation.
- `package.json` and `sw.js` — build and offline cache configuration.

## Suggested next action

Ask what gameplay or presentation improvement the user wants next, then inspect the current implementation and make the requested source changes. Build only when useful or requested, and create no ZIP unless explicitly requested.
