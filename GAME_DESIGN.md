# Elemental: Game Design

*Working title. Draft 6. Items marked **(proposed)** are suggestions still awaiting a decision.*

## 1. The pitch

You start with four elements. Combine them to discover new ones, then use those to discover more, from raw nature to the present day and on into the future. The world behind the elements advances with you.

1. **A big but finite world.** Hundreds of elements, and 100% is reachable.
2. **A visible index.** You can see what is left to find, but not how to make it.
3. **Strict tiers.** Every new tier is built on the one before it, so nobody can skip ahead.
4. **Recipes that grow.** Two ingredients at first, then three, possibly more.
5. **A world that advances.** An animated backdrop moves from empty land to a future civilization.
6. **All art drawn in code.** Elements and scenery are generated, with no image files.

It is a long game, meant to be completed over many sessions.

## 2. Decisions so far

| Topic | Decision |
|---|---|
| World size | Big |
| Art | Pixel art drawn entirely in code, using the style and engine of [graphic-test/sonnet-5.6](graphic-test/sonnet-5.6/) |
| Theme | Nature to technology, then the future; cosmic and mythic where they make sense |
| Realism | Realistic up to the present day; creative liberties only in the future |
| Backdrop | Animated scenery drawn in code that changes with each era; pixel art |
| Index | Silhouettes; name revealed once the tier is reached |
| Recipes per element | One. Alternates may be reconsidered later |
| Recipe size | Two, growing to three or more in later tiers |
| Length | Takes a while to complete |
| Platform | Desktop and mobile equally |
| Name | "Elemental" for now |
| Element story | Each discovered element shows the whole chain that led to it |
| Tier rewards | The living backdrop is in; the rest is open, see section 8 |

## 3. Core loop

```mermaid
flowchart LR
    A[Place elements] --> B{Valid recipe?}
    B -- No --> C[Gentle fizzle] --> A
    B -- "Yes, known" --> D[Show the known result] --> A
    B -- "Yes, new" --> E[Discovery moment]
    E --> F[Index entry lights up]
    F --> A
```

## 4. Rules

| # | Rule |
|---|---|
| R1 | A recipe takes **two or more** elements. Repeats are allowed (Water + Water). |
| R2 | A set of ingredients produces **at most one** result. Order does not matter. |
| R3 | Each element has **exactly one** recipe, except the four starting elements (**Tier 0**). |
| R4 | An element's tier is **one higher than its highest ingredient**. |
| R5 | Elements are never used up. |

### Why R4 gives the gating

A Tier 4 element needs **at least one Tier 3 ingredient**. The others can come from Tier 3 or anything lower.

```
Tier 2  Stone  ─┐
                ├─►  Tier 3  Sand  ─┐
Tier 2  Wave   ─┘                   ├─►  Tier 4  Glass
                     Tier 0  Fire  ─┘
```

You cannot make Glass without first making Sand. No separate locking system is needed: the recipes enforce it, whatever the recipe size.

If alternate recipes are added later, each must land on the same tier as the original, or it becomes a shortcut.

### Recipes with three or more ingredients

Larger recipes arrive as a milestone, so the player learns a new way to play partway through.

| Stage | Slots **(proposed)** |
|---|---|
| Eras I to III | 2 |
| Eras IV and V | up to 3 |
| Era VI onwards | up to 4 |

Two consequences to design for:

- **Combining needs a button.** If A + B makes one thing and A + B + C makes another, the game cannot fire as soon as two orbs touch. Once a third slot opens, the player presses **Fuse**.
- **Guessing stops working.** With 200 discovered elements there are about 20,000 possible pairs but over 1.3 million possible triples, and with 400 there are over 10 million. So a locked entry should show **how many ingredients** it needs, and a near miss should say so ("two of these belong together").

## 5. World structure

**600 elements** (the four starters included) across Tiers 0 to 20, grouped into seven eras.

| Era | Tiers | Elements | Content | Backdrop |
|---|---|---|---|---|
| I. Primordial | 0–3 | 50 | Matter, weather, first life | Bare land, a cave mouth, water, a distant volcano |
| II. Life | 4–6 | 90 | Plants, animals, ecosystems | Greenery spreads, animals move through |
| III. Stone Age | 7–8 | 60 | Humans, stone tools, hunting | Firelit cave, paintings on the wall, people |
| IV. Civilization | 9–11 | 100 | Farming, metals, cities, culture | Fields and huts growing into a walled town |
| V. Industry | 12–13 | 100 | Steam, factories, electricity | An 1800s city: smokestacks, trains, gas lamps |
| VI. Modern | 14–15 | 100 | Flight, computing, today | Skyline, traffic, aircraft, lit windows |
| VII. Future | 16–20 | 100 | Speculative technology, space | Arcologies, orbital structures, other worlds |

Eras can be released one at a time, with I to III (200 elements) as the first playable world.

### Realism

| | Eras I–VI (up to today) | Era VII (future) |
|---|---|---|
| Elements | Real things only | Speculative, cosmic, mythic |
| Recipes | Defensible by physics, biology or history | Follow their own internal logic |

"Realistic" here means simplified but not wrong. A recipe names the key ingredients, not every step. Order should respect history: stone tools come before metal, and writing before printing. Made things need a maker.

Future elements should still grow from real ones (Rocket + Planet + Space Station leads to Colony), so the shift feels earned.

### Categories

| Category | Theme | Later directions | Accent |
|---|---|---|---|
| Matter | Minerals, materials | Alloys, crystals, chemistry | Amber |
| Sky | Weather, light | Seasons, planets, stars | Cyan |
| Life | Organisms | Ecosystems, animals, people | Green |
| Craft | Made things | Architecture, machines, computing | Violet |

The richest recipes **cross categories** (Human + Wheat = Farm), so no branch can be finished in isolation.

## 6. The element catalogue

All 600 elements, with their recipes, categories and story sentences, are in [ELEMENT_RECIPES.md](ELEMENT_RECIPES.md). It is the **single source** for recipes, so this document does not repeat them.

> **Spoilers.** The catalogue is for designers. Players never see it.

| Recipe size | Elements |
|---|---:|
| Two ingredients | 318 |
| Three ingredients | 256 |
| Four ingredients | 22 |
| Starting elements | 4 |

After any recipe change, run `python3 tools/validate.py`. It checks:

- unique names and recipes, known ingredients and a story for every element;
- tiers consistent with R4, and recipe sizes allowed for each era;
- the size of each era and the catalogue's summary table;
- that crafted things from Tier 7 on have a primate or human somewhere in their history;
- required history for key elements (satellites need rockets, fur comes after mammals).

The validator cannot judge whether a recipe makes sense. That still needs reading, and playtesting.

## 7. The Index

The index lists every element from the first minute. It **never shows recipes for undiscovered elements**.

| State | When | Shows |
|---|---|---|
| Hidden | Tier not yet reached | Silhouette, category, number of ingredients |
| Named | You have found something in the tier below | The above, plus name and a short riddle |
| Discovered | You made it | Full art, flavour text, your recipe, its full story, further discoveries it takes part in |

```
┌─ INDEX ─────────────────────────  17 / 600 ─┐
│ ERA I · TIER 2                       6 / 13 │
│  [Stone ✦]  [Clay ✦]  [Cloud ✦]  [Ash ✦]    │
│  [Life  ✦]  [Soil ✦]  [▓ Salt]   [▓ Wave]   │
│                                             │
│ ERA I · TIER 3                       0 / 24 │
│  [▓ Sand] [▓ Metal] [▓ Rain] ...            │
│                                             │
│ ERA II · TIER 4                      0 / 31 │
│  [▓▓▓]  [▓▓▓]  [▓▓▓]  [▓▓▓] ...             │
└─────────────────────────────────────────────┘
```

At this size the index also needs search, filters (era, category, not yet found) and collapsible tiers.

### The story of an element

Every discovered element has a full description page. Its centrepiece is the **story**: everything that had to exist first, told step by step from the four origins up to the element itself.

Example: the Telescope depends on 47 earlier elements. Its **highlights** follow the highest-tier ingredient at each step:

| Tier | Made | From | Told as |
|---|---|---|---|
| 0 | Water | (starting element) | Water flows into every hollow it finds. |
| 1 | Sea | Water + Water | Water gathers in a vast basin. |
| 2 | Life | Sea + Energy | Energy may have fueled the first self-copying chemistry in ancient seas. |
| 3 | Fish | Life + Wave | In moving water, early animals evolve fins and swim. |
| 4 | Amphibian | Fish + Mud | Descendants of finned swimmers haul themselves onto muddy shores. |
| 5 | Mammal | Amphibian + Egg | From early four-legged egg layers come animals that nurse their young. |
| 6 | Primate | Mammal + Tree | Grasping hands help a climber move between branches. |
| 7 | Hominin | Primate + Grassland | Early members of the human lineage walk upright across open ground. |
| 8 | Human | Hominin + Tool | Among toolmaking hominins, our species passes skills from generation to generation. |
| 9 | Wheel | Human + Wood + Axe | A woodworker shapes timber into a rolling disk with an axe. |
| 10 | Mill | Wheel + Grinding Stone | A turning wheel drives a stone that grinds grain. |
| 11 | Lens | Glass + Mill + Pumice | A turning wheel and fine abrasive polish glass into a curve. |
| 12 | Telescope | Lens + Lens | Two lenses bring far things near. |

The full story adds the side branches, such as how Pumice was found.

How it works:

- **No spoilers.** To make an element you must already have made everything beneath it, so the story only shows things you have discovered.
- **Built automatically.** With one recipe per element, the chain follows from the recipe data. The only extra writing is one sentence per element.
- **Each element appears once**, in tier order, even if it is used many times.

Stories get long. A Car has 58 earlier elements, and the longest chain in the catalogue has 267, so they need structure:

- **Chapters by era**, each shown against its backdrop, collapsible.
- **Highlights first:** the key turning points, with the full chain one click away.
- **Replay:** an animation that builds the element from Fire, Water, Earth and Air, and can be skipped.
- **Family tree:** the same chain as a zoomable diagram, where any element opens its own page.

The story explains what a thing depends on. It is a simplified chain, not a precise historical timeline.

## 8. Tier rewards (brainstorm)

R4 already stops players skipping ahead, so rewards do not need to act as locks.

| Idea | How it works | For | Against |
|---|---|---|---|
| A. Percentage gate | Find 60% of a tier to open the next | Steady pacing | One stubborn element can stall everything |
| B. Keystones | One special element per era opens the next era and its new mechanic | Clear goal, big moment | Everyone funnels to the same point |
| C. Completion rewards | Finishing a tier grants hint points or a new visual theme | Rewards thoroughness, blocks nothing | No sense of a threshold |
| D. Mastery badges | Finishing a category in an era upgrades how its elements look | Gives collectors a goal | More art variants to build |
| E. Living world **(chosen)** | The backdrop fills in and changes era as you discover, see section 11 | Very striking, progress is visible | The most work |

**Suggested mix (proposed):**

- **E** is the centrepiece (decided).
- **B** for the big beats: each era's keystone changes the backdrop, and the Era IV keystone also unlocks the third slot.
- **C** for steady rewards, with hint points earned at 50% and 100% of a tier.
- Skip **A**, since gating by percentage punishes a stuck player.

## 9. Avoiding the stuck player

Essential in a game this long:

- **Exhausted marker:** elements with nothing left to make are dimmed.
- **Tried combinations:** failures are remembered and flagged.
- **Hints, in steps:** category of an ingredient, then one ingredient, then all.
- **Riddles:** named entries carry a short clue.
- **Always something open:** the recipe list should keep several discoveries available at any point, never a single bottleneck outside keystones.

Recipes should be **logical in hindsight**. The player should think "of course", not "why?".

## 10. Art drawn in code

**Decided:** the game uses the graphic style and engine in [graphic-test/sonnet-5.6](graphic-test/sonnet-5.6/). Open its `index.html` to see the reference. The other folders in `graphic-test/` are earlier experiments.

No image files are used. Everything is painted by code.

### The style

- **Pixel art** on a 48 × 48 grid per element, scaled up with hard edges.
- **Light from the top left**, with shading in steps from a small palette for each material.
- **One-pixel dark outline** around solid shapes.
- **Bright, slightly boosted colour** on a deep, dark background, each card glowing in its element's colour.
- **Animation that changes the shape**, not just bobbing: flames lick, cells divide, clouds churn.
- **Seamless loops**, currently 32 frames over 2.7 seconds.
- **A clear silhouette** that cannot be mistaken for another element in the catalogue.

### The engine

| File | Role |
|---|---|
| `engine.js` | Pixel grid, noise, lighting, dithering, outlines |
| `lib.js` | Shared shapes: balls, clouds, rock masses, halos, particles, pines, leaves, crystals, bending tubes, smooth 3D solids, see-through openings |
| `families.js` | Shape families built on `lib.js`: people, animals, birds, trees, fire, sea, buildings, vehicles, machines, globes, lit solids |
| `elements.js`, `elements-more.js`, `elements-tier3.js` to `elements-tier20.js` | One drawing function and palette per element |
| `scene.js` | The animated backdrop |
| `app.js` | The index page: filter by era, frame cache, only drawing and animating what is on screen |
| `build.py` | Turns the recipe catalogue into the data the page reads |

Frames are drawn when first needed and cached, with a limit so memory stays bounded.

### Adding elements

1. Give the element its own shape, checked against its neighbours in silhouette view.
2. Build it from `families.js` and `lib.js` where possible, and add to them when a shape will be reused.
3. Take its name, recipe, tier and story from the catalogue, never from the drawing code.
4. Review it on the index page at desktop and phone sizes.

**All 600 elements are drawn.** Every one animates, and all 32 frames of each draw without errors. A few loops end in a deliberate reset, such as a wall being built again. Some scenes inside a plain square or round frame share an outline, so they are told apart by their contents rather than by silhouette.

## 11. The living backdrop

The backdrop shows how far you have come. It is pixel art, drawn and animated in code. `scene.js` in the reference folder has the opening scene (cave, campfire, river, volcano); it does not yet react to discoveries or change era.

**(proposed)** It is **one place seen across time**. The same hill, river and horizon stay put while what stands on them changes, so the player can recognise the cave long after a city has grown around it.

It changes at two scales:

- **Big:** finding an era's keystone plays a transition into the next scene.
- **Small:** notable discoveries add things to the current scene (Rain brings showers, Tree grows a tree, Fish jump in the river).

| Era | Animated details |
|---|---|
| Primordial | Flickering firelight, flowing water, drifting clouds, volcano glow |
| Life | Swaying plants, birds, grazing animals |
| Stone Age | Shadows on the cave wall, rising smoke, people at the fire |
| Civilization | Windmills, carts, boats, lanterns at night |
| Industry | Chimney smoke, steam trains, paddle steamers |
| Modern | Traffic, aircraft, blinking windows |
| Future | Flying craft, holograms, launches into orbit |

Design constraints:

- The backdrop stays **calmer and dimmer than the elements**, which must remain easy to pick out.
- Each scene is layered (sky, far, middle, near) so it can reframe for wide and portrait screens.
- Past eras can be revisited from a timeline.

## 12. Look and feel

- **Combining:** elements spiral together, merge and burst into the result.
- **New discovery:** a short full-screen moment, then the element flies into the index.
- **Constellation view:** your discoveries as a star map showing how you made each one.
- **Sound:** generated in code as well, changing with the era.

### Desktop and mobile equally

| | Desktop (wide) | Mobile (portrait) |
|---|---|---|
| Combine | Drag together, or click to fill slots | Tap to fill slots, or press and hold to drag |
| Inventory | Side panel with search | Bottom drawer with search |
| Index | Beside the stage | Full screen |

Also: a reduced-motion setting, and category cues that do not rely on colour alone.

## 13. Technical shape **(proposed)**

- Runs entirely in the browser; no server or account.
- Progress saved locally, with **export and import** so a long game is not lost or stuck on one device.
- Elements and recipes come from the **catalogue**, kept separate from the drawing code.
- A **validator** checks that data: every element reachable, no duplicate ingredient sets, tiers consistent with R4, a story sentence for every element.
- HTML canvas for elements and backdrop, using the engine in section 10, with ordinary HTML for the index and menus. Plain JavaScript, no dependencies.

## 14. Open questions

1. Do Eras I to III (200 elements) work as the first release?
2. Do keystones and hint points (section 8) feel right?
3. Should the backdrop be one place across time, or a new location per era?
4. Are the slot stages right (3 from Era IV, 4 from Era VI)?
5. Should elements within a category look related, as a family?

## 15. Next steps

1. **Art review:** look through all 600 on the index page and list any to redraw.
2. **Recipe review:** read through Eras I to III for sense and guessability before building on them.
3. **Prototype:** a plain playable version to test whether discovery is fun.
4. Combine the three into a first playable slice.
