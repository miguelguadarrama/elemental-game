# Elemental

Open `index.html` directly in a browser. The game runs offline with no install or server. Its scripts use the Sonnet drawings in `graphic-test/sonnet-5.6/`.

The game includes all 600 elements across tiers 0–20. Each of the 596 discoveries has an animated drawing, a riddle and a story. Your first discovery in a new era changes the landscape. Existing tier 3 saves carry over automatically.

## Testing a tier

Open **Settings → Debug · Complete tiers** and click a tier. This starts a temporary game with every element up to and including that tier discovered. Pick another tier to jump forward or backward. Use **Exit test** or reload to return to the original game. Test discoveries, failed combinations, hints and setting changes never write to the normal save.

The first discovery in a tier reveals names in the next tier. Discovering a tier 8 element opens the third slot when tier 9 is included. The fourth opens similarly for tier 14. Press **Fuse** when three or more slots are available, even for recipes that only need two.

## Adding artwork and releasing tiers

Use Node.js and Python 3 from the repository root. The art gallery has its own build. The game reads the source catalogue and the actual drawing registrations independently.

1. Add the drawings to the Sonnet folder in `elements-tierN.js`, using the existing `ELEMENTS` registry or `KIT.add`. IDs are lower-case catalogue names with spaces replaced by hyphens. Each drawing needs a palette, a visible sprite and an animated loop.
2. Run `node tools/build-game.cjs` to include all consecutive tiers with complete art. To publish only a specific range, use e.g. `node tools/build-game.cjs --through 3`. The explicit command fails if the requested tier is incomplete and ignores higher numbered tier files.
3. Add custom clues in `game/riddles.js`. Missing clues get a category and ingredient-count fallback and a build warning. `--strict` makes missing clues fail the build.
4. Run the checks below. Include the updated root `index.html`, `game/catalog.js`, and the required art sources when releasing. The builder only updates the marked script list in the root HTML and the generated game catalogue.

The builder reads the 600 recipes via `tools/validate.py --json`, checks drawing IDs, and renders all 32 frames of each included element. It catches missing, blank, static and broken loops. Review silhouette legibility and motion in the gallery.

## Checks

- `node tools/build-game.cjs --check --strict` verifies the current release without writing or pulling in later art.
- `node tools/test-world.cjs` checks every catalogue recipe, story ordering, slot transitions and save migration without a browser.
- `node tools/test-game.cjs --all` needs Playwright and Chromium available to Node. It checks that every drawing is loaded, plays every recipe, and tests save upgrades, debug isolation, clues, extra slots, era changes and mobile layouts. Omit `--all` to test a partial release. Set `GAME_SHOTS` to a directory for screenshots.

## Engine boundaries

- `game/world.js` owns the rules, reverse recipe index, tier and era progression, and save validation. The existing local storage key is preserved. New releases discard failed combinations that have become valid. Incompatible saves pause autosaving to prevent overwrites.
- `game/views.js` builds the inventory, index and star map. `game/art.js` observes visible canvases and keeps a bounded frame cache.
- `game/game.js` coordinates controls, fusion, stories, settings and persistence. `game/audio.js` synthesizes effects.
- `game/scene.js` draws the shared landscape. Add per-element animations to `effects` and era-specific scenery to `eraLayers`. Eras without a custom layer retain the base landscape and unlocked effects.
