# Elemental

**▶ Play it in your browser:** <https://miguelguadarrama.github.io/elemental-game/>

A discovery game that runs entirely in the browser. Start with four elements — Fire, Water, Earth, Air — and combine them to discover new ones, from raw nature through the present day and on into the future. The animated landscape behind the elements advances as you play.

All 600 elements across tiers 0–20 are in the game. Every discovery has an animated drawing, a riddle and a story; your first discovery in a new era changes the landscape. The art is pixel art drawn entirely in code — there are no image files.

Design details live in [GAME_DESIGN.md](GAME_DESIGN.md). The full recipe catalogue (spoilers) is in [ELEMENT_RECIPES.md](ELEMENT_RECIPES.md).

## Playing

Play [online](https://miguelguadarrama.github.io/elemental-game/), or open `index.html` directly in a browser. No install, build or server is needed, and the game works offline. Progress is saved in local storage, with export and import in Settings so a long game is not tied to one device.

- **Combine** elements by dragging them together or by tapping to fill the slots, then press **Fuse**. On touch screens, press and hold an element to drag it.
- **Recipes** take two ingredients at first, growing to three and four in later tiers. A set of ingredients produces at most one result, and each element has exactly one recipe.
- **The index** lists every element from the start. Unreached tiers show a silhouette, the category and the ingredient count; a discovery in the tier below reveals names; making an element shows its art, story and the full chain that led to it.
- **Tiers** gate strictly: an element's tier is one higher than its highest ingredient, so nothing can be skipped. The first discovery in a tier reveals names in the next tier. Discovering a tier 8 element opens the third slot when tier 9 is included; the fourth opens similarly for tier 14.
- **Stuck?** Named entries carry a riddle, hints reveal an ingredient in steps, and failed combinations are remembered so you do not retry them.

## Project layout

- `index.html` — the game shell; the release builder updates its marked script list.
- `game/` — the game runtime: rules and save handling (`world.js`), inventory/index/star map views (`views.js`), sprite animation (`art.js`), controls and persistence (`game.js`), sound (`audio.js`) and the shared landscape (`scene.js`).
- `game/riddles.js` — custom clues. Missing clues fall back to a category and ingredient-count hint.
- `ELEMENT_RECIPES.md` — the single source of recipes, tiers, categories and story sentences.
- `graphic-test/sonnet-5.6/` — the pixel-art engine and all element drawings (`elements-tierN.js`). The other folders in `graphic-test/` are earlier experiments.
- `tools/` — release builder, validators and browser tests (see below).

## Testing a tier

Open **Settings → Debug · Complete tiers** and click a tier. This starts a temporary game with every element up to and including that tier discovered. Pick another tier to jump forward or backward. Use **Exit test** or reload to return to the original game. Test discoveries, failed combinations, hints and setting changes never write to the normal save.

## Adding artwork and releasing tiers

Use Node.js and Python 3 from the repository root. The art gallery has its own build. The game reads the source catalogue and the actual drawing registrations independently.

1. Add the drawings to the Sonnet folder in `elements-tierN.js`, using the existing `ELEMENTS` registry or `KIT.add`. IDs are lower-case catalogue names with spaces replaced by hyphens. Each drawing needs a palette, a visible sprite and an animated loop.
2. Run `node tools/build-game.cjs` to include all consecutive tiers with complete art. To publish only a specific range, use e.g. `node tools/build-game.cjs --through 3`. The explicit command fails if the requested tier is incomplete and ignores higher numbered tier files.
3. Add custom clues in `game/riddles.js`. Missing clues get a category and ingredient-count fallback and a build warning. `--strict` makes missing clues fail the build.
4. Run the checks below. Include the updated root `index.html`, `game/catalog.js`, and the required art sources when releasing. The builder only updates the marked script list in the root HTML and the generated game catalogue.

The builder reads the 600 recipes via `tools/validate.py --json`, checks drawing IDs, and renders all 32 frames of each included element. It catches missing, blank, static and broken loops. Review silhouette legibility and motion in the gallery.

## Checks

- `python3 tools/validate.py` verifies the recipe catalogue: unique names and recipes, known ingredients, a story per element, tiers consistent with the tier rule, era sizes and required history (crafted things from Tier 7 on need a primate or human somewhere in their past).
- `node tools/build-game.cjs --check --strict` verifies the current release without writing or pulling in later art.
- `node tools/test-world.cjs` checks every catalogue recipe, story ordering, slot transitions and save migration without a browser.
- `node tools/test-game.cjs --all` needs Playwright and Chromium available to Node. It checks that every drawing is loaded, plays every recipe, and tests save upgrades, debug isolation, clues, extra slots, era changes and mobile layouts. Omit `--all` to test a partial release. Set `GAME_SHOTS` to a directory for screenshots.

## Engine boundaries

- `game/world.js` owns the rules, reverse recipe index, tier and era progression, and save validation. The existing local storage key is preserved. New releases discard failed combinations that have become valid. Incompatible saves pause autosaving to prevent overwrites.
- `game/views.js` builds the inventory, index and star map. `game/art.js` observes visible canvases and keeps a bounded frame cache.
- `game/game.js` coordinates controls, fusion, stories, settings and persistence. `game/audio.js` synthesizes effects.
- `game/scene.js` draws the shared landscape. Add per-element animations to `effects` and era-specific scenery to `eraLayers`. Eras without a custom layer retain the base landscape and unlocked effects.
