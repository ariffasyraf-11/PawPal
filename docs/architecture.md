# PawPal architecture

## Runtime flow

1. `src/main.js` locates the HTML mount point and creates `Game`.
2. `Game` initialises the PixiJS `Application` and mounts its canvas.
3. `SceneManager` owns the active scene and its lifecycle.
4. `MainScene` currently renders a responsive starter environment and placeholder Mochi character.
5. `AssetLoader` provides a central entry point for future PixiJS asset bundles.

## Boundaries

- HTML/CSS owns the application shell and accessible supporting interface.
- PixiJS owns the game world and rendered entities.
- Future gameplay systems should own rules and state, not scene drawing code.
- Save data should be versioned when persistence is introduced.

## Current scope

Phase 1 is foundation-only. Care actions, pet needs, inventory, economy, scene navigation and persistence are not implemented yet.
