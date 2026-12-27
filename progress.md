Original prompt: Let's build the game as explained in the GAME_DESIGN.md file, but let's only build the foundations and up to tier 2. We use the graphical style of "graphic-test/sonnet-5.6" folder as engine for the elements. Make this visually striking web game and full of animations. Make some basic sounds that go along with the animations, we will improve those later.

- Read Draft 6 and the Sonnet reference. Target a standalone root index.html using the existing renderer and generated catalogue, filtered to 26 elements. Preserve the existing design and experiments.
- Catalogue validator passed. Added root shell, custom pixel lettering, sprite frame cache and layered landscape. Terrain is cached and regenerated on discoveries or resize.
- Wired inventory, duplicate-safe unordered recipe lookup, filtering, responsive slot sizing, save validation and procedural Web Audio effects. Implementing fusion phases and detail panels next.
- First Playwright run verified the pixel scene and four starters. The skill expects Chromium 1228, so tests point to the installed headless shell via a temporary cache link. Full-page checks caught the centre icon overriding flex layout. Corrected it, tuned foreground lights and added the portrait drawer, spiral, burst, flight and drag handling.
- Desktop and portrait screenshots verified. Fire + Water reached Steam in the skill client. Added the spoiler-aware index, staged clues, discovered-only stories and star map, reduced motion, sound settings and guarded save import/export/reset. Hints are free. Testing all combinations and persistence next.
- Desktop Playwright covered all 22 recipes, completion, invalid and repeated pairs, search/filter, save round trip including invalid import, fullscreen, stories and graph navigation. No runtime errors. Phone checks found vertical drags treated as scroll and offscreen canvases left blank with reduced motion. Added sprite drag zones, eager still painting, and tuned the graph layout.
- Verified the touch fix with Chromium touch events, including a vertical Fire drag from the phone drawer, and checked small portrait, tablet and landscape sizes. Added trails during convergence and discovery effects for Energy, Sea and Island.

## Handoff

Open index.html directly. No install or build is needed for play. Runtime files are in game/ and the original graphic-test/sonnet-5.6/ engine and generated catalogue. If recipes change, run python3 tools/validate.py and python3 graphic-test/sonnet-5.6/build.py.

Final checks passed in Chromium. The new tools/test-game.cjs (run with node tools/test-game.cjs where Playwright is installed) covers the 26 elements, tier boundary, reload, star map and story. Other Playwright passes covered desktop and emulated mobile inputs, exporting and importing saves, reduced motion, hints, zoom, replay, fullscreen and mute. Web Audio analyser confirmed nonzero output during merging and discovery and silence after muting.

Future work outside this slice: refine sound effects, tune hint costs if desired, and draw the rest of Tier 3 before extending the tier limit. Changes to the available recipes will need to reconcile saved failed pairs.

## Engine refactor
- User is developing artwork concurrently. Keep Sonnet files read-only. Tier 3 is complete in the reference. Added release generation from the validator's JSON output, registry-based art detection, animation validation and all Primordial riddles.
- Extracted a DOM-independent world model for tier/era indexes, recipe matching, reverse uses, story traversal, hints, slot capacity and migration of old failed combinations.
- Tier 3 Fire/Water smoke check, desktop, portrait and touch checks passed. Reused tier sections for search, added visible-only sprite animation and support for two to four ingredient slots. Updated index, family tree, star map and stories for variable eras and ingredient counts.
- User additionally requested one-click debug tier completion. Settings now offers temporary games completed to any released tier, with an Exit test control. Normal saves stay untouched.
- Browser tests passed with the released 50 elements and, separately, a temporary build of 140 real elements through tier 6 using the in-progress family and tier art. The full catalogue was exercised with test-only stand-ins for unavailable drawings. Verified 3/4-slot Fuse, filters, debug jumps and exit/reload safety.
- Added backdrop extension points, rain showers, jumping fish and greenery. Static landscape rebuilds now depend only on width and relevant discoveries. Current build and test instructions are in README.md.
- Added a browser test option to play all 600 elements using stand-in sprites only in the test context. Added a regression check for retaining unreadable or newer saves during a visit.
- Final checks passed through tier 3 in the main game. A separate build with in-progress Sonnet artwork passed through tier 8 (200 elements). Chromium crafted all 596 recipes in the full 600-element test with temporary sprites for missing art. See README.md for the current build workflow. Future tiers can supply custom riddles and scenery incrementally.

## Tiers 4–20
- Built the root game through tier 20 with the completed Sonnet sources. The builder verified 32 frames for each of 600 drawings. The rules test passed all 596 recipes. The build warned that the 550 new entries need individual riddles.
- The first Chromium pass crafted all released recipes with the real art and checked desktop and mobile layouts. Debug tier 20 showed the new sprites but the original scenery. Extend the existing era layers to distinguish the later eras.
- Added 550 individual ingredient-based riddles for tiers 4–20. All 596 clue texts are unique. The existing hint steps and name visibility rules remain in place.
- Strict build through tier 20 passed. Browser tests now require the real drawing registry, check clue gating and tier 3 migration, cover every era, and craft Elemental at tier 20. The --all flag requires a full release instead of replaying the entire game twice.
- Tier 3 legacy save and clue visibility passed in Chromium. Added scene details on the same riverbanks for Life through Future, including birds, cave figures, a village, industrial stacks, a skyline, and orbital traffic.
- A touch run on a 320px viewport crafted Humanity’s Time Capsule and opened its 225-step story. Found inventory overflow on short and landscape screens, cramped 4-slot labels, and off-centre short era headings. Adjusted their CSS and normalized apostrophes and hyphens for catalogue search.
- Final checks passed with python3 tools/validate.py, node tools/build-game.cjs --through 20 --check --strict, node tools/test-world.cjs and node tools/test-game.cjs --all. Verified all 596 combinations, save migration, hints, debug exit/reload, real era artwork and scenes in Chromium. The skill client reached Steam and debug tier 20 with motion enabled. Touch checks passed for a four-input discovery, full story and keyboard apostrophe search. No inventory overflow at 320, 360, 390, 430, 768, 844 or 1280 pixels wide after the fix.
- Next optional review: playtest the difficulty of the late-game clues and visually compare similar silhouettes in the gallery. No known release blockers. Sonnet drawings and source recipes remain unchanged.

## Backdrop cloud seam
- Reproduced the hard edge above the volcano at 1920×862 after 22 seconds of cloud movement. The scrolling texture repeated with unrelated cloud shapes on opposite sides.
- Blended the cloud noise across the wrap before drawing the pixel silhouettes. Used the same three colors in a gradient to remove horizontal bands.
- Verified matching cloud opacity along the join in Chromium at 1280×720, 1440×900, 1920×862, 2560×1080 and 390×844. Reviewed the moving sky and the second cloud layer with Wind and Cloud unlocked.
