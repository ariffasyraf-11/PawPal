# PawPal

A browser-based virtual pet care simulation game built with PixiJS 8, vanilla JavaScript and Vite.

## Project status

**Phase 1 — Foundation in progress.** This phase establishes the application shell, PixiJS runtime, scene lifecycle and responsive starter environment. Pet-care mechanics and progression are intentionally scheduled for later phases.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Architecture

- `src/main.js` — browser entry point.
- `src/game/Game.js` — PixiJS application lifecycle.
- `src/game/SceneManager.js` — scene switching and cleanup.
- `src/game/AssetLoader.js` — central asset bundle loading.
- `src/scenes/` — game scenes.
- `src/config/` — shared configuration.
- `src/style.css` — responsive HTML interface.
- `public/assets/` — static game assets (to be added as art is produced).

## Development principles

1. Keep game rules separate from rendering.
2. Keep scenes focused on presentation and scene-specific interactions.
3. Load assets through the asset loader rather than hardcoding paths throughout scenes.
4. Keep the game playable without a backend.
5. Add automated tests for game systems as those systems are introduced.

## Planned phases

1. Foundation and PixiJS setup.
2. Pet character and animations.
3. Pet needs and care mechanics.
4. Interactive environments.
5. Inventory and shop.
6. Economy and progression.
7. Save/load.
8. Polish, accessibility and validation.
