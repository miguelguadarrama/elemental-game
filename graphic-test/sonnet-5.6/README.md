# Art test: Sonnet 5.6

Open `index.html` in a browser. No server or install is needed.

It combines the two earlier tests:

| From `opus-5.6` | From `astra-6.3` | New here |
|---|---|---|
| Pixel engine and most element art | Index layout, glow cards, detail view | All 600 elements, Tiers 0 to 20 |
| Frame-by-frame animation | Brighter colour (a boost in `engine.js`) | Dust, Clay, Hot Spring, Lake and Volcano redrawn |
| Silhouette view | Landscape header idea | Animated cave scene |
| | | Recipes and stories read from `ELEMENT_RECIPES.md` |
| | | Frame cache with a limit |

## Files

| File | Holds |
|---|---|
| `engine.js` | Pixel grid, noise, lighting, outlines |
| `lib.js` | Shared shapes: balls, clouds, rock masses, halos, particles, pines, leaves, crystals, bending tubes, smooth 3D solids, see-through openings |
| `families.js` | Shape families built on `lib.js`: people, animals, trees, fire, sea, buildings, vehicles, machines, globes, lit solids |
| `elements.js` | The 20 elements adapted from `opus-5.6` |
| `elements-more.js` | Eight Tier 2 elements assembled from `lib.js` |
| `elements-tier3.js` | Tier 3, assembled from `lib.js` (Soil is in `elements.js`) |
| `elements-tier4.js` to `elements-tier20.js` | One file per tier. The later files start with a few helpers used by the future tiers |
| `scene.js` | The cave backdrop |
| `app.js` | Index page: filter by era, draws only what is near the screen |
| `catalog.js` | Generated. Run `python3 build.py` after changing recipes |

## Known limits

- Every element has its own drawing code. The shared files shorten it but do not remove it.
- Some scenes inside a plain square or round frame share an outline in silhouette view.
- A few loops end in a deliberate reset, such as Wall, Arch and Plaster.
- In `elements.js`, only Clay uses `lib.js` so far.
- The scene is one still moment in Era I. It does not yet react to discoveries or change era.
- Everything is shown as discovered. There is no crafting or locked state.
