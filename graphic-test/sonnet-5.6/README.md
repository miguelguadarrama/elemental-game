# Art test: Sonnet 5.6

Open `index.html` in a browser. No server or install is needed.

It combines the two earlier tests:

| From `opus-5.6` | From `astra-6.3` | New here |
|---|---|---|
| Pixel engine and most element art | Index layout, glow cards, detail view | Tiers 0 to 2 complete (28 elements in all) |
| Frame-by-frame animation | Brighter colour (a boost in `engine.js`) | Dust, Clay, Hot Spring, Lake and Volcano redrawn |
| Silhouette view | Landscape header idea | Animated cave scene |
| | | Recipes and stories read from `ELEMENT_RECIPES.md` |
| | | Frame cache with a limit |

## Files

| File | Holds |
|---|---|
| `engine.js` | Pixel grid, noise, lighting, outlines |
| `lib.js` | Shared shapes: balls, clouds, rock masses, halos, particles, pines, smooth 3D solids |
| `elements.js` | The 20 elements adapted from `opus-5.6` |
| `elements-more.js` | Eight elements assembled from `lib.js` |
| `scene.js` | The cave backdrop |
| `app.js` | Index page |
| `catalog.js` | Generated. Run `python3 build.py` after changing recipes |

## Known limits

- Every element still needs its own drawing code. `lib.js` shortens it but does not remove it.
- In `elements.js`, only Clay uses `lib.js` so far.
- The scene is one still moment in Era I. It does not yet react to discoveries or change era.
- Everything is shown as discovered. There is no crafting or locked state.
