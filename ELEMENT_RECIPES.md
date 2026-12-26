# Elemental recipes

> **Designer reference · Full spoilers.** This proposed catalog expands [GAME_DESIGN.md](GAME_DESIGN.md) (Draft 5) to **600 elements**. Players start with four and discover the other **596** by crafting.

## Recipe index

| Era | Jump to tier | Elements | 2 inputs | 3 inputs | 4 inputs |
|---|---|---:|---:|---:|---:|
| I. Primordial | [0](#tier-0) · [1](#tier-1) · [2](#tier-2) · [3](#tier-3) | 50 | 46 | 0 | 0 |
| II. Life | [4](#tier-4) · [5](#tier-5) · [6](#tier-6) | 90 | 90 | 0 | 0 |
| III. Stone Age | [7](#tier-7) · [8](#tier-8) | 60 | 60 | 0 | 0 |
| IV. Civilization | [9](#tier-9) · [10](#tier-10) · [11](#tier-11) | 100 | 52 | 48 | 0 |
| V. Industry | [12](#tier-12) · [13](#tier-13) | 100 | 39 | 61 | 0 |
| VI. Modern | [14](#tier-14) · [15](#tier-15) | 100 | 22 | 61 | 17 |
| VII. Future | [16](#tier-16) · [17](#tier-17) · [18](#tier-18) · [19](#tier-19) · [20](#tier-20) | 100 | 9 | 86 | 5 |
| **Total** | **21 tiers** | **600** | **318** | **256** | **22** |

The first playable release can end at [Tier 8](#tier-8) with 200 elements, including all four starters.

### Reading the tables

- **Recipe** lists the exact inputs. Order is free, repeats count, and nothing is consumed. For example, Lens + Lens makes Telescope. Adding Light makes Microscope instead.
- **Tier** equals one plus the highest ingredient tier. Each element has one recipe except the starters. The proposed third slot first appears in Tier 9 and the fourth in Tier 14.
- **Story** gives one sentence for the discovery page. Follow ingredients back to the starters, include each element once, then read in ascending tier and ID order.
- **Category** follows the design’s four families. For living things, a pairing can identify a habitat or trait. Mammal + Cave reveals Bat. For instruments, the result can be an observation. Telescope + Tide reveals Moon.

### How people enter the world

A primate using a stone introduces Tool in Tier 7. Hominin and Tool lead to Human in Tier 8. Crafted things from Tier 7 on trace back to one of these makers. Humans can then build a Furnace to smelt Metal or shape a Wheel to power a Mill. The mill polishes Glass into a Lens in Tier 11, so Telescope arrives in Tier 12.

### Checking changes

Run `python3 tools/validate.py` after editing any recipe. It checks the rules, the era sizes, the summary table and the required history of key elements.

## I. Primordial

### Tier 0

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 001 | Fire | — | Matter | A flame gives off heat and light. |
| 002 | Water | — | Matter | Water flows into every hollow it finds. |
| 003 | Earth | — | Matter | The ground holds the raw materials of a world. |
| 004 | Air | — | Sky | A blanket of gases surrounds the ground. |

### Tier 1

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 005 | Dust | Earth + Air | Matter | Fine grains of earth hang in the air. |
| 006 | Energy | Fire + Air | Matter | A flame draws in oxygen and releases energy. |
| 007 | Lava | Fire + Earth | Matter | Intense heat melts rock beneath the surface. |
| 008 | Mist | Water + Air | Sky | Tiny water droplets drift in the air. |
| 009 | Mountain | Earth + Earth | Matter | Colliding masses of crust push the land upward. |
| 010 | Mud | Water + Earth | Matter | Water turns loose earth into a sticky paste. |
| 011 | Sea | Water + Water | Matter | Water gathers in a vast basin. |
| 012 | Steam | Fire + Water | Matter | Water boils and rises as vapor. |
| 013 | Wind | Air + Air | Sky | Air flows from high pressure to low pressure. |

### Tier 2

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 014 | Clay | Mud + Mud | Matter | The finest particles of mud settle into a smooth clay layer. |
| 015 | Cloud | Mist + Air | Sky | Moist air rises and cools until droplets gather. |
| 016 | Heat | Fire + Steam | Matter | Steam carries heat away from a flame. |
| 017 | Hot Spring | Earth + Steam | Matter | Underground heat sends hot water bubbling to the surface. |
| 018 | Island | Sea + Lava | Matter | An undersea eruption builds land above the waves. |
| 019 | Lake | Mountain + Water | Matter | A hollow between peaks fills with water. |
| 020 | Life | Sea + Energy | Life | Energy may have fueled the first self-copying chemistry in ancient seas. |
| 021 | Light | Energy + Fire | Sky | A flame releases some of its energy as visible light. |
| 022 | Salt | Sea + Fire | Matter | Seawater evaporates and leaves salt behind. |
| 023 | Snow | Mountain + Mist | Sky | Water vapor freezes into flakes high above the slopes. |
| 024 | Stone | Lava + Water | Matter | Cooling lava hardens into rock. |
| 025 | Volcano | Mountain + Lava | Matter | Successive eruptions build a mountain of cooled lava. |
| 026 | Wave | Sea + Wind | Matter | Wind pushes ripples into rolling waves. |

### Tier 3

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 027 | Algae | Life + Sea | Life | Photosynthetic organisms drift through the sunlit sea. |
| 028 | Beach | Wave + Island | Matter | Waves pile loose sediment along the island shore. |
| 029 | Boulder | Stone + Stone | Matter | A fracture splits a great block from a rock face. |
| 030 | Cave | Stone + Water | Matter | Seeping water slowly dissolves a passage through rock. |
| 031 | Cliff | Mountain + Wave | Matter | Surf undercuts the foot of a mountain. |
| 032 | Creature | Life + Life | Life | Specialized cells work together in a single animal. |
| 033 | Crystal | Salt + Salt | Matter | Salt builds a repeating pattern as its crystals grow. |
| 034 | Fish | Life + Wave | Life | In moving water, early animals evolve fins and swim. |
| 035 | Fog | Cloud + Earth | Sky | A cloud settles against the ground. |
| 036 | Geyser | Hot Spring + Steam | Matter | Trapped steam drives a column of hot water skyward. |
| 037 | Glacier | Snow + Snow | Matter | Layer upon layer of snow compresses into moving ice. |
| 038 | Ice | Snow + Water | Matter | Slush freezes into a solid sheet. |
| 039 | Lightning | Cloud + Energy | Sky | An electrical discharge lights up the cloud. |
| 040 | Microbe | Life + Water | Life | A drop of water teems with microscopic life. |
| 041 | Obsidian | Lava + Stone | Matter | Silica-rich lava chills against cold rock before crystals can grow. |
| 042 | Plant | Life + Light | Life | Green cells capture light to make sugars. |
| 043 | Pumice | Volcano + Air | Matter | Gas bubbles leave a cooling volcanic rock full of holes. |
| 044 | Rain | Cloud + Water | Sky | Cloud droplets grow heavy enough to fall. |
| 045 | River | Lake + Water | Matter | A lake spills over its rim and cuts a channel. |
| 046 | Sand | Stone + Wave | Matter | Breaking waves grind rock into grains. |
| 047 | Shadow | Light + Earth | Sky | Solid ground blocks the light behind it. |
| 048 | Soil | Dust + Life | Matter | Living things add organic matter to mineral dust. |
| 049 | Storm | Cloud + Wind | Sky | Strong winds churn a bank of growing clouds. |
| 050 | Sunlight | Light + Air | Sky | Sunbeams scatter as they pass through the atmosphere. |

## II. Life

### Tier 4

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 051 | Amphibian | Fish + Mud | Life | Descendants of finned swimmers haul themselves onto muddy shores. |
| 052 | Ash | Plant + Fire | Matter | A burned plant leaves a powder of minerals. |
| 053 | Blizzard | Snow + Storm | Sky | A storm drives enough snow to hide the horizon. |
| 054 | Canyon | River + Stone | Matter | Flowing water carves a deep gorge through rock. |
| 055 | Delta | River + Sea | Matter | A slowing river lays down sediment at its mouth. |
| 056 | Desert | Sand + Wind | Matter | Wind sculpts dunes across dry land. |
| 057 | Egg | Creature + Life | Life | A protective casing gives a developing animal a place to grow. |
| 058 | Flower | Plant + Sunlight | Life | Petals unfold in the sunlight. |
| 059 | Fungus | Life + Shadow | Life | In the shade, branching threads feed on decaying matter. |
| 060 | Glass | Sand + Fire | Matter | Intense heat fuses silica grains into glass. |
| 061 | Grass | Plant + Wind | Life | Flexible blades bend with the breeze. |
| 062 | Gravel | Boulder + Wave | Matter | Surf breaks large rocks into smaller stones. |
| 063 | Hurricane | Storm + Sea | Sky | Warm seawater feeds a spinning tropical storm. |
| 064 | Iceberg | Glacier + Sea | Matter | A block of ice breaks from a glacier and floats away. |
| 065 | Insect | Creature + Air | Life | A tiny six-legged animal takes flight. |
| 066 | Marsh | Plant + Lake | Life | Stems crowd the shallow edges of a lake. |
| 067 | Moss | Plant + Stone | Life | A cushion of green clings to damp rock. |
| 068 | Ore | Stone + Crystal | Matter | A vein of rock holds valuable mineral crystals. |
| 069 | Oxygen | Algae + Sunlight | Matter | Sunlit algae release oxygen as they make sugars. |
| 070 | Peat | Plant + Mud | Matter | Waterlogged mud preserves layers of dead plants. |
| 071 | Plankton | Microbe + Sea | Life | Tiny organisms drift with ocean currents. |
| 072 | Quartz | Sand + Crystal | Matter | Many grains of sand are fragments of quartz crystals. |
| 073 | Rainbow | Rain + Sunlight | Sky | Raindrops split sunlight into bands of color. |
| 074 | Shark | Fish + Fish | Life | A sleek, cartilaginous predator follows a school of fish. |
| 075 | Shell | Creature + Stone | Life | An animal builds a hard covering from dissolved minerals. |
| 076 | Thunder | Lightning + Air | Sky | Air heated by lightning expands with a crash. |
| 077 | Tide | Beach + Sea | Sky | The shoreline marks the rise and fall of the sea. |
| 078 | Tornado | Storm + Wind | Sky | Rotating winds reach down from a storm cloud. |
| 079 | Tree | Plant + Soil | Life | Roots anchor a growing trunk in the soil. |
| 080 | Waterfall | River + Cliff | Matter | A river spills over a sudden drop. |
| 081 | Worm | Creature + Soil | Life | A soft body wriggles through the soil. |

### Tier 5

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 082 | Bark | Tree + Air | Life | A tough outer layer shields the trunk from drying winds. |
| 083 | Bee | Insect + Flower | Life | A visitor collects nectar and carries pollen between blossoms. |
| 084 | Cactus | Plant + Desert | Life | A fleshy stem stores water through dry spells. |
| 085 | Cassiterite | Ore + Gravel | Matter | Heavy grains of tin ore collect in stream gravel. |
| 086 | Caterpillar | Insect + Tree | Life | A young moth or butterfly feeds on leaves. |
| 087 | Charcoal | Tree + Fire | Matter | Wood heated with little oxygen leaves a carbon-rich fuel. |
| 088 | Coal | Peat + Earth | Matter | Burial and heat transform ancient peat into coal. |
| 089 | Coral | Plankton + Creature | Life | Tiny animals catch drifting prey with rings of tentacles. |
| 090 | Forest | Tree + Tree | Life | Neighboring trees spread a canopy over the ground. |
| 091 | Frog | Amphibian + Lake | Life | A tadpole grows legs in the shallows. |
| 092 | Fruit | Flower + Tree | Life | A pollinated blossom swells around developing seeds. |
| 093 | Gem | Crystal + Ore | Matter | A pocket of ore reveals a fine, clear crystal. |
| 094 | Grain | Grass + Soil | Life | A grass draws nutrients from the soil to fill its kernels. |
| 095 | Grassland | Grass + Grass | Life | Grasses cover the open plain. |
| 096 | Lichen | Fungus + Algae | Life | A fungus shelters algae in exchange for sugars. |
| 097 | Limestone | Shell + Shell | Matter | Compacted shell fragments form a bed of rock. |
| 098 | Magnet | Ore + Lightning | Matter | A lightning strike can magnetize iron-rich rock. |
| 099 | Mammal | Amphibian + Egg | Life | From early four-legged egg layers come animals that nurse their young. |
| 100 | Mushroom | Fungus + Soil | Life | A fungus sends a spore-bearing cap above the ground. |
| 101 | Oyster | Shell + Sea | Life | A filter feeder closes two shells around its soft body. |
| 102 | Reptile | Amphibian + Desert | Life | Descendants of amphibians lay sealed eggs that survive on dry land. |
| 103 | Root | Tree + Earth | Life | A branching network grips the ground and draws up water. |
| 104 | Salmon | Fish + Waterfall | Life | A returning swimmer leaps upstream to spawn. |
| 105 | Sandstone | Sand + Gravel | Matter | Minerals cement a bed of sand and scattered pebbles. |
| 106 | Sap | Tree + Water | Life | Water carries dissolved nutrients through the trunk. |
| 107 | Seed | Flower + Wind | Life | After pollination, a new plant begins to form inside a protective coat. |
| 108 | Sound | Thunder + Air | Sky | The rumble of thunder travels as pressure waves. |
| 109 | Vine | Plant + Tree | Life | A climbing stem uses a trunk to reach the light. |
| 110 | Yeast | Fungus + Microbe | Life | A single-celled fungus feeds on sugars. |

### Tier 6

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 111 | Bat | Mammal + Cave | Life | A flying mammal roosts under a rocky ceiling. |
| 112 | Berry | Fruit + Vine | Life | Small juicy fruits hang in clusters from a vine. |
| 113 | Bird | Reptile + Air | Life | Feathered descendants of dinosaurs take flight. |
| 114 | Bison | Mammal + Grassland | Life | A shaggy grazer roams the open plains. |
| 115 | Boar | Mammal + Mud | Life | A wild pig rolls in mud to cool off. |
| 116 | Chalk | Limestone + Plankton | Matter | Tiny plates from marine plankton build a soft white limestone. |
| 117 | Cotton | Seed + Plant | Life | Soft hairs grow around the seeds inside a boll. |
| 118 | Fiber | Bark + Grass | Life | Plant stems and inner bark yield long, tough strands. |
| 119 | Flint | Limestone + Quartz | Matter | Silica forms hard nodules of fine quartz inside limestone. |
| 120 | Fur | Mammal + Snow | Life | A dense coat of hair traps warmth against the cold. |
| 121 | Goat | Mammal + Mountain | Life | Split hooves find footing on steep slopes. |
| 122 | Honey | Bee + Flower | Life | Bees concentrate flower nectar into a sweet store of food. |
| 123 | Horse | Mammal + Grass | Life | Broad teeth grind tough grasses as a herd grazes. |
| 124 | Malachite | Ore + Limestone | Matter | Copper-rich water reacts with carbonate rock to leave a green mineral. |
| 125 | Mammoth | Mammal + Glacier | Life | Long hair protects a giant grazer near the ice sheets. |
| 126 | Marble | Limestone + Heat | Matter | Heat recrystallizes limestone into marble. |
| 127 | Pearl | Oyster + Worm | Life | An oyster coats tissue disturbed by a parasite in layers of nacre. |
| 128 | Primate | Mammal + Tree | Life | Grasping hands help a climber move between branches. |
| 129 | Rabbit | Mammal + Root | Life | A burrower gnaws roots near its den. |
| 130 | Reef | Coral + Coral | Life | Generations of coral build a ridge beneath the waves. |
| 131 | Resin | Sap + Bark | Life | A wound in the bark releases a sticky sealant. |
| 132 | Rice | Grain + Marsh | Life | A water-loving grain thrives in flooded ground. |
| 133 | Sheep | Mammal + Cliff | Life | A sure-footed grazer climbs rocky slopes. |
| 134 | Silk | Caterpillar + Tree | Life | A leaf-fed caterpillar spins a cocoon of fine thread. |
| 135 | Snake | Reptile + Grass | Life | A limbless reptile slips through the grass. |
| 136 | Turtle | Reptile + Shell | Life | A bony shell shields a reptile’s body. |
| 137 | Wax | Bee + Bee | Life | Worker bees secrete the material for their comb. |
| 138 | Whale | Mammal + Sea | Life | Descendants of land mammals return to the ocean. |
| 139 | Wheat | Grain + Grassland | Life | Wild grasses bear heavy heads of edible kernels. |
| 140 | Wolf | Mammal + Forest | Life | A long-legged hunter follows prey through the woods. |

## III. Stone Age

### Tier 7

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 141 | Basket | Primate + Vine | Craft | Nimble hands weave vines into a holder. |
| 142 | Bead | Primate + Pearl | Craft | Curious hands pick out a pearl and pierce it to be strung. |
| 143 | Blade | Primate + Flint | Craft | A practiced strike splits a sharp flake from flint. |
| 144 | Bone | Mammoth + Earth | Matter | The ground preserves part of a mammoth skeleton. |
| 145 | Cord | Primate + Fiber | Craft | Fingers twist loose strands into a length that holds under tension. |
| 146 | Eagle | Bird + Mountain | Life | A broad-winged hunter rides the air above the peaks. |
| 147 | Echo | Bat + Sound | Sky | A bat listens for the return of its own call. |
| 148 | Feather | Bird + Air | Matter | A light, branching plume catches the air. |
| 149 | Herd | Bison + Bison | Life | Bison gather in great numbers on the plains. |
| 150 | Hominin | Primate + Grassland | Life | Early members of the human lineage walk upright across open ground. |
| 151 | Nest | Bird + Tree | Life | A bird weaves a cradle among the branches. |
| 152 | Owl | Bird + Shadow | Life | A silent hunter flies through the twilight. |
| 153 | Pack | Wolf + Wolf | Life | Wolves travel and hunt together as a family. |
| 154 | Penguin | Bird + Iceberg | Life | A flightless seabird dives beneath the ice. |
| 155 | Pigment | Primate + Charcoal | Matter | A charred stick leaves a dark mark in a primate’s hand. |
| 156 | Tool | Primate + Stone | Craft | A primate picks up a stone to crack a shell. |
| 157 | Tracks | Wolf + Mud | Matter | A passing wolf leaves paw marks in soft mud. |
| 158 | Wool | Sheep + Fur | Matter | A sheep’s curly coat yields warm strands. |

### Tier 8

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 159 | Arrow | Blade + Feather | Craft | Feathers steady a shaft with a sharp stone tip. |
| 160 | Axe | Tool + Flint | Craft | A broad flint edge takes the force of a chopping stroke. |
| 161 | Blanket | Wool + Hominin | Craft | People mat loose wool into a warm cover. |
| 162 | Bow | Cord + Tree | Craft | A taut string bends a flexible branch. |
| 163 | Campfire | Hominin + Fire | Craft | A tended fire lights the camp after sunset. |
| 164 | Cave Painting | Pigment + Cave | Craft | A painted animal takes shape on a cave wall. |
| 165 | Cloth | Cord + Cotton | Craft | Crossing cotton threads form a flexible sheet. |
| 166 | Dog | Hominin + Wolf | Life | Wolves that linger by hunters’ camps slowly become companions. |
| 167 | Dye | Pigment + Berry | Craft | Crushed fruit releases a color that soaks into fibers. |
| 168 | Fish Trap | Basket + River | Craft | A woven funnel holds fish moving downstream. |
| 169 | Fishing Line | Cord + Hominin | Craft | A patient fisher lets a thin cord trail in the water. |
| 170 | Flute | Hominin + Bone | Craft | Breath across a hollow bone produces a clear note. |
| 171 | Grinding Stone | Tool + Wheat | Craft | A flat stone wears smooth from rubbing grain. |
| 172 | Hammer | Tool + Boulder | Craft | A heavy stone delivers a controlled blow. |
| 173 | Handprint | Hominin + Pigment | Craft | A stained palm leaves its outline on stone. |
| 174 | Harpoon | Bone + Cord | Craft | A line keeps a barbed bone point attached to its thrower. |
| 175 | Hide | Bison + Blade | Matter | A sharp edge separates the animal’s skin. |
| 176 | Hook | Bone + Tool | Craft | A curved piece of bone catches a fish by the mouth. |
| 177 | Human | Hominin + Tool | Life | Among toolmaking hominins, our species passes skills from generation to generation. |
| 178 | Hunter | Hominin + Tracks | Life | A tracker follows footprints toward prey. |
| 179 | Ivory | Bone + Mammoth | Matter | A tusk among mammoth bones offers smooth, dense dentin. |
| 180 | Knife | Blade + Resin | Craft | Resin holds a cutting edge in its grip. |
| 181 | Lamp | Hominin + Shell | Craft | A hollow shell filled with fat gives early people a steady light. |
| 182 | Meat | Boar + Blade | Matter | A blade divides the catch into portions. |
| 183 | Mortar and Pestle | Tool + Stone | Craft | A rounded stone crushes material in a hollow base. |
| 184 | Necklace | Bead + Cord | Craft | A string of beads hangs around the neck. |
| 185 | Needle | Bone + Blade | Craft | A fine edge shapes a sliver of bone and opens an eye in it. |
| 186 | Net | Cord + Fish | Craft | Knotted mesh lets water through while holding fish. |
| 187 | Ochre | Pigment + Ore | Matter | Iron minerals give ground earth a deep red color. |
| 188 | Pottery | Hominin + Clay | Craft | Early people fire shaped clay into a vessel. |
| 189 | Raft | Cord + Forest | Craft | Lashed logs float together on the water. |
| 190 | Rattle | Basket + Gravel | Craft | Small stones shake inside a woven case. |
| 191 | Rope | Cord + Cord | Craft | Several cords twist into a stronger line. |
| 192 | Sandals | Cord + Bark | Craft | Strips of bark tie a sole under each foot. |
| 193 | Scraper | Tool + Obsidian | Craft | A chipped edge cleans the inside of a hide. |
| 194 | Shelter | Hominin + Cave | Craft | A rocky hollow keeps wind and rain away. |
| 195 | Sleep | Nest + Shadow | Life | At dusk a bird settles into its nest to rest. |
| 196 | Snare | Cord + Rabbit | Craft | A loop tightens along a rabbit trail. |
| 197 | Spear | Blade + Tree | Craft | A sharp point tips a straight branch. |
| 198 | Tent | Hominin + Fur | Craft | Animal skins stretch over a portable frame. |
| 199 | Torch | Hominin + Resin | Craft | Early people carry a flame on a branch soaked in sticky resin. |
| 200 | Wood | Tree + Tool | Craft | A cutting edge frees a piece of timber. |

## IV. Civilization

### Tier 9

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 201 | Archery | Hunter + Bow + Arrow | Craft | A hunter learns to aim a flying shaft. |
| 202 | Beer | Grain + Yeast + Human | Craft | Yeast ferments the sugars of malted grain. |
| 203 | Bellows | Hide + Air | Craft | A flexible skin bag drives a stream of air. |
| 204 | Brick | Clay + Campfire + Sand | Craft | A sandy clay block hardens in the heat. |
| 205 | Candle | Cord + Wax + Human | Craft | A cord wick draws melted wax into the flame. |
| 206 | Chicken | Human + Bird + Grain | Life | People raise grain-eating jungle birds close to home. |
| 207 | Door | Wood + Shelter | Craft | A movable wooden panel closes the entrance. |
| 208 | Drum | Hide + Wood | Craft | A stretched skin vibrates over a hollow frame. |
| 209 | Dugout Canoe | Axe + Tree | Craft | A hollowed trunk carries a paddler across water. |
| 210 | Farm | Human + Wheat | Craft | People sow wheat where they can return to harvest it. |
| 211 | Fishing Rod | Wood + Fishing Line + Hook | Craft | A long pole carries a baited line beyond arm’s reach. |
| 212 | Flour | Grinding Stone + Wheat | Matter | Grinding breaks wheat kernels into fine powder. |
| 213 | Furnace | Clay + Charcoal + Human | Craft | People build clay walls to concentrate the heat of burning charcoal. |
| 214 | Garment | Needle + Cloth + Dye | Craft | Stitches join pieces of colored fabric into clothing. |
| 215 | Ink | Charcoal + Water + Mortar and Pestle | Matter | A ground black pigment flows from a writing tip. |
| 216 | Irrigation | Human + River + Soil | Craft | People divert river water onto dry ground. |
| 217 | Leather | Hide + Bark + Water | Matter | Tannins from soaked bark help preserve a hide. |
| 218 | Livestock | Human + Herd | Life | People begin to manage herds for food and materials. |
| 219 | Loom | Wood + Cord + Wool | Craft | A wooden frame holds threads taut for weaving wool. |
| 220 | Map | Hide + Ochre + River | Craft | A painted line on a hide records the bends of a river. |
| 221 | Market | Human + Basket + Grain | Craft | Growers gather to exchange baskets of grain. |
| 222 | Milk | Human + Goat | Life | People collect the nourishing liquid a goat makes for its young. |
| 223 | Music | Flute + Rattle | Craft | A melody follows the beat of a rattle. |
| 224 | Orchard | Human + Fruit + Tree | Craft | Growers tend rows of fruit trees. |
| 225 | Plow | Wood + Tool + Soil | Craft | A wooden point cuts a furrow for planting. |
| 226 | Rider | Human + Horse | Life | A person learns to balance on a moving horse. |
| 227 | Road | Human + Gravel | Craft | People lay gravel along a well-traveled route. |
| 228 | Sail | Cloth + Wind | Craft | A spread of cloth catches the wind. |
| 229 | Village | Human + Shelter | Craft | Families build their shelters close together. |
| 230 | Wheel | Human + Wood + Axe | Craft | A woodworker shapes timber into a rolling disk with an axe. |
| 231 | Wine | Berry + Yeast + Human | Craft | Yeast turns the juice of crushed grapes into wine. |
| 232 | Writing | Human + Clay + Tool | Craft | A pointed tool presses lasting signs into soft clay. |

### Tier 10

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 233 | Arch | Brick + Wood | Craft | A curved wooden frame supports bricks until the arch holds itself up. |
| 234 | Barn | Farm + Wood | Craft | A timber building keeps a harvest dry. |
| 235 | Bed | Blanket + Wood + Village | Craft | A covered platform lifts a sleeper off the floor. |
| 236 | Bloomery | Furnace + Bellows | Craft | A blast of air feeds a small smelting furnace. |
| 237 | Bread | Flour + Yeast + Fire | Craft | Yeast raises dough before the heat sets its crust. |
| 238 | Calendar | Writing + Sunlight + Shadow | Craft | Recorded changes in midday shadows mark the passing year. |
| 239 | Cart | Wheel + Wood | Craft | Wheels carry a wooden platform along the road. |
| 240 | Cattle | Livestock + Grassland | Life | Domesticated grazers feed on open pasture. |
| 241 | Chariot | Rider + Wheel + Wood | Craft | A driver guides a light horse-drawn vehicle. |
| 242 | Cheese | Milk + Salt + Microbe | Craft | Cultures help form curds that are salted and aged. |
| 243 | Copper | Furnace + Malachite + Charcoal | Matter | A hot charcoal fire draws reddish metal from green ore. |
| 244 | Farmer | Farm + Human | Life | A grower tends the crop from sowing to harvest. |
| 245 | Field | Farm + Plow | Craft | A plow turns a stretch of farmland into furrows. |
| 246 | Harbor | Village + Sea | Craft | A coastal settlement gives boats a sheltered landing. |
| 247 | Key | Wood + Knife + Door | Craft | A carved wooden piece lifts the pins of a door fastening. |
| 248 | Law | Writing + Village + Human | Craft | A community records the rules its members share. |
| 249 | Lime | Furnace + Limestone | Matter | Heating limestone drives off carbon dioxide. |
| 250 | Metal | Furnace + Ore | Matter | Smelting separates useful metal from mineral ore. |
| 251 | Mill | Wheel + Grinding Stone | Craft | A turning wheel drives a stone that grinds grain. |
| 252 | Oven | Brick + Fire | Craft | Brick walls hold heat around a cooking chamber. |
| 253 | Paddy | Rice + Irrigation + Delta | Craft | Channels flood a level plot for growing rice. |
| 254 | Paper | Fiber + Water + Village | Matter | Villagers lift a film of soaked pulp and leave it to dry. |
| 255 | Saddle | Leather + Horse | Craft | A shaped leather seat steadies a rider. |
| 256 | Sailboat | Sail + Raft | Craft | A cloth sail drives a floating platform across water. |
| 257 | School | Writing + Village | Craft | Villagers gather to teach the next generation to read. |
| 258 | Scroll | Writing + Leather | Craft | A long written hide rolls up for storage. |
| 259 | Shell Money | Market + Shell | Craft | Traders accept valued shells in exchange for goods. |
| 260 | Sled | Wood + Leather + Snow | Craft | Leather straps hold wooden runners together over snow. |
| 261 | Tin | Furnace + Cassiterite + Charcoal | Matter | Smelting heavy stream ore yields a soft, pale metal. |
| 262 | Trade | Market + Road | Craft | Travelers carry goods between markets. |
| 263 | Wall | Brick + Brick | Craft | Rows of fired blocks form a sturdy barrier. |
| 264 | Well | Village + Water | Craft | Villagers dig down to a supply of groundwater. |

### Tier 11

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 265 | Abacus | School + Bead + Wood | Craft | Students slide beads across a frame to count. |
| 266 | Anvil | Metal + Hammer | Craft | A heavy metal block supports work under a hammer. |
| 267 | Aqueduct | Arch + Water | Craft | A line of arches keeps a water channel gently sloping. |
| 268 | Atlas | Map + Paper | Craft | Maps gathered on pages bring distant places together. |
| 269 | Bell | Metal + Music | Craft | A hollow metal body rings at a steady pitch. |
| 270 | Book | Paper + Writing + Leather | Craft | A leather binding holds written pages together. |
| 271 | Bridge | Arch + Road + River | Craft | An arch carries the road across a river. |
| 272 | Bronze | Copper + Tin | Matter | Tin and copper melt together into a harder alloy. |
| 273 | Canal | Harbor + River + Human | Craft | A dug channel connects a harbor to inland water. |
| 274 | Castle | Wall + Wall + Arch | Craft | Fortified walls surround a guarded gateway. |
| 275 | Chain | Metal + Metal | Craft | Interlocking metal loops pull together and bend apart. |
| 276 | City | Village + Wall + Market | Craft | A busy market draws people inside the town walls. |
| 277 | Clock | Calendar + Water | Craft | A steady flow of water measures intervals within a day. |
| 278 | Coin | Metal + Market + Shell Money | Craft | Stamped metal takes on the trading role of valued shells. |
| 279 | Compass | Magnet + Sailboat | Craft | A magnetized pointer helps sailors find north. |
| 280 | Concrete | Lime + Pumice + Gravel | Matter | A volcanic lime mixture hardens around small stones. |
| 281 | Gear | Wheel + Metal | Craft | Teeth on a wheel transfer motion without slipping. |
| 282 | Hospital | School + Bed | Craft | Teachers and students care for patients at the bedside. |
| 283 | House | Wall + Wood | Craft | A timber roof spans sturdy walls. |
| 284 | Iron | Ore + Bloomery + Charcoal | Matter | A charcoal furnace leaves a spongy mass of iron. |
| 285 | Lantern | Glass + Candle + Metal | Craft | Glass panels protect a candle from the wind. |
| 286 | Lens | Glass + Mill + Pumice | Craft | A turning wheel and fine abrasive polish glass into a curve. |
| 287 | Lighthouse | Harbor + Fire + Stone | Craft | A fire on a stone tower guides boats into port. |
| 288 | Lock | Metal + Key | Craft | A fitted piece of metal releases a bolt. |
| 289 | Mirror | Glass + Metal | Craft | A shiny metal backing reflects light through a pane of glass. |
| 290 | Mortar | Lime + Sand + Water | Matter | A lime paste binds grains of sand between blocks. |
| 291 | Plaster | Lime + Water | Matter | Wet lime paste hardens as it takes up carbon dioxide. |
| 292 | Printing | Writing + Paper + Wood | Craft | Carved wooden signs leave repeated impressions on paper. |
| 293 | Pyramid | Sandstone + Desert + Law | Craft | A ruler’s decree sets crews to stacking stone terraces in the desert. |
| 294 | Ship | Sailboat + Wood + Rope | Craft | A larger timber hull and rigging carry cargo under sail. |
| 295 | Sundial | Calendar + Stone + Shadow | Craft | A moving shadow marks the hour on stone. |
| 296 | Temple | Marble + Arch | Craft | A marble arch frames the entrance to a sacred hall. |
| 297 | University | School + Scroll | Craft | Scholars gather to study and debate written works. |
| 298 | Waterwheel | Mill + River | Craft | Flowing water turns paddles to power a mill. |
| 299 | Windmill | Mill + Wind | Craft | Turning sails drive the stones of a mill. |
| 300 | Wire | Copper + Hammer | Matter | Repeated hammering draws soft copper into a thin strand. |

## V. Industry

### Tier 12

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 301 | Balloon | Lantern + Silk + Basket | Craft | Hot air lifts a silk envelope and the basket below. |
| 302 | Bank | Coin + City + Lock | Craft | Merchants leave coins in a guarded vault. |
| 303 | Bicycle | Wheel + Wheel + Chain | Craft | A chain carries pedal power to the rear wheel. |
| 304 | Boiler | Iron + Water + Fire | Craft | Fire beneath an iron vessel raises steam. |
| 305 | Calculator | Abacus + Gear | Craft | Interlocking wheels carry digits from one place to the next. |
| 306 | Camera Obscura | Lens + Shadow + House | Craft | A lens projects an upside-down scene inside a dark room. |
| 307 | Cast Iron | Iron + Furnace | Matter | A furnace melts carbon-rich iron for pouring into molds. |
| 308 | Cement | Limestone + Clay + Mortar | Matter | Fired limestone and clay yield a binder for mortar. |
| 309 | Coal Gas | Coal + Heat + Iron | Matter | Heating coal in a closed iron vessel releases a flammable gas. |
| 310 | Coke | Coal + Furnace + Iron | Matter | Ironworks heat coal with little air to make a porous fuel. |
| 311 | Dam | Concrete + River | Craft | A concrete barrier holds back a river. |
| 312 | Diving Bell | Bell + Air + Sea | Craft | An inverted chamber carries a pocket of air underwater. |
| 313 | Dry Dock | Ship + Harbor + Wall | Craft | Watertight walls let shipwrights drain the berth around a hull. |
| 314 | Electricity | Lightning + Wire | Matter | A flash in the sky and a current in a wire reveal the same force. |
| 315 | Factory | Waterwheel + Gear + Loom | Craft | A single waterwheel powers a room full of looms. |
| 316 | Foghorn | Lighthouse + Fog + Bell | Craft | A low blast warns sailors when fog hides the light. |
| 317 | Generator | Magnet + Wire + Windmill | Craft | Wind turns a magnet past coils of wire to produce current. |
| 318 | Lathe | Gear + Wood + Blade | Craft | A cutting edge shapes a spinning piece of wood. |
| 319 | Library | Book + Book | Craft | A collection of books opens to readers. |
| 320 | Lifeboat | Ship + Dugout Canoe | Craft | A small boat carries a crew away from a sinking vessel. |
| 321 | Microscope | Lens + Lens + Light | Craft | Light passes through a specimen and two stages of magnification. |
| 322 | Museum | University + Cave Painting | Craft | Scholars gather traces of the past for visitors to see. |
| 323 | Music Box | Gear + Music | Craft | A geared cylinder plucks a row of tuned teeth. |
| 324 | Nail | Anvil + Iron + Hammer | Craft | Hammer blows shape hot iron into a pointed fastener. |
| 325 | Newspaper | Printing + Paper + City | Craft | Printed accounts of city events reach the streets. |
| 326 | Observatory | University + Mountain + Lens | Craft | Scholars carry their best lenses above the haze. |
| 327 | Paddle Steamer | Ship + Steam + Waterwheel | Craft | Steam turns a paddle wheel to push a vessel forward. |
| 328 | Parliament | Law + City | Craft | Representatives meet to debate the laws of a city. |
| 329 | Petroleum | Well + Iron + Earth | Matter | An iron drill reaches oil trapped in underground rock. |
| 330 | Photographic Plate | Mirror + Glass + Light | Matter | Light leaves a hidden image on a sensitized silvered surface. |
| 331 | Piano | Wire + Hammer + Music | Craft | Tiny hammers strike wires stretched to different pitches. |
| 332 | Pipe | Iron + Water | Craft | A hollow iron tube carries water under pressure. |
| 333 | Post Office | City + Road + Paper | Craft | A central station sorts letters for the roads ahead. |
| 334 | Printing Press | Printing + Gear + Ink | Craft | A geared press transfers ink to sheet after sheet. |
| 335 | Prism | Glass + Rainbow + Lens | Craft | An angled block of glass spreads light into rainbow colors. |
| 336 | Pump | Waterwheel + Well | Craft | A turning wheel lifts water from a well. |
| 337 | Rail | Iron + Road | Craft | Iron strips guide wheels along a fixed track. |
| 338 | Reservoir | Aqueduct + Lake | Craft | A lake stores water for a distant supply channel. |
| 339 | Sewer | City + Canal | Craft | A network of channels carries waste away from the city. |
| 340 | Spectacles | Lens + Lens + Wire | Craft | A wire frame holds a lens before each eye. |
| 341 | Spring | Wire + Gear | Craft | A coil of wire stores energy to drive gears. |
| 342 | Steam Engine | Steam + Gear + Iron | Craft | Expanding steam drives a piston that turns machinery. |
| 343 | Steel | Iron + Charcoal + Furnace | Matter | A controlled amount of carbon strengthens iron. |
| 344 | Stethoscope | Hospital + Wood + Sound | Craft | A wooden tube carries the sound of a heartbeat to the ear. |
| 345 | Suspension Bridge | Bridge + Chain | Craft | Hanging chains carry the weight of a crossing. |
| 346 | Telescope | Lens + Lens | Craft | Two lenses bring far things near. |
| 347 | Thermometer | Glass + Hospital + Heat | Craft | A column of liquid rises inside a glass tube as it warms. |
| 348 | Tunnel | Mountain + Iron | Craft | Iron tools open a route through a mountain. |
| 349 | Watch | Clock + Gear | Craft | Small gears put a timepiece in a pocket. |
| 350 | Wing | Bird + Sail + Wire | Craft | Wires brace a fabric surface shaped for lift. |

### Tier 13

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 351 | Airship | Balloon + Steam Engine | Craft | An engine steers a buoyant craft through the air. |
| 352 | Aluminum | Electricity + Ore | Matter | An electric current frees a light metal from refined ore. |
| 353 | Anesthetic | Hospital + Stethoscope + Sleep | Matter | A patient slips into a controlled state of unconsciousness under medical supervision. |
| 354 | Asphalt | Petroleum + Gravel | Matter | A heavy oil residue binds crushed stone into pavement. |
| 355 | Assembly Line | Factory + Lathe + Chain | Craft | A moving chain carries parts from station to station. |
| 356 | Bacteria | Microscope + Microbe | Life | A drop under the lens reveals a crowd of tiny rods and spheres. |
| 357 | Battery | Electricity + Copper + Iron | Craft | Two different metals in an electrolyte can supply a current. |
| 358 | Cell | Microscope + Plant | Life | A magnified leaf reveals tiny compartments. |
| 359 | Circuit | Electricity + Wire | Craft | A closed path lets current flow. |
| 360 | Combine Harvester | Factory + Wheat + Blade | Craft | One machine cuts stalks and separates grain from chaff. |
| 361 | Combustion Engine | Petroleum + Fire + Cast Iron | Craft | Burning fuel drives a piston inside a cast iron cylinder. |
| 362 | Electromagnet | Electricity + Wire + Iron | Craft | Current through a coil magnetizes an iron core. |
| 363 | Elevator | Steam Engine + Rope + Gear | Craft | A powered hoist raises a cabin from floor to floor. |
| 364 | Factory Chimney | Factory + Brick | Craft | A tall brick shaft draws smoke above the rooftops. |
| 365 | Fuel | Petroleum + Furnace | Matter | Refiners separate crude oil into fractions that can power engines. |
| 366 | Glider | Wing + Wood + Cliff | Craft | A light airframe rides a rising current along a cliff. |
| 367 | Gravity | Observatory + Fruit | Sky | A falling fruit and an orbiting moon obey one law. |
| 368 | Indoor Plumbing | Pipe + Sewer + House | Craft | Pipes connect household drains to the city sewer. |
| 369 | Light Bulb | Electricity + Glass + Wire | Craft | A fine wire glows inside a protective glass bulb. |
| 370 | Locomotive | Steam Engine + Rail + Boiler | Craft | A boiler feeds an engine that drives wheels along rails. |
| 371 | Microphone | Electricity + Sound | Craft | A vibrating diaphragm converts sound into an electrical signal. |
| 372 | Moon | Telescope + Tide | Sky | The bright companion that pulls on the seas comes into focus. |
| 373 | Motor | Electricity + Magnet + Wire | Craft | A magnetic field turns a coil carrying current. |
| 374 | Movie Projector | Camera Obscura + Lantern + Gear | Craft | A lamp and a moving strip of pictures bring motion to a screen. |
| 375 | Ocean Liner | Paddle Steamer + Steel + Steam Engine | Craft | Steel hulls and steam power put ocean crossings on a schedule. |
| 376 | Parachute | Silk + Rope + Balloon | Craft | A silk canopy slows a descent from a balloon. |
| 377 | Phonograph | Music + Needle + Spring | Craft | A needle follows a groove and plays back recorded sound. |
| 378 | Photograph | Camera Obscura + Photographic Plate + Light | Craft | A light-sensitive plate preserves a projected scene. |
| 379 | Planet | Telescope + Sunlight | Sky | A distant world shines by reflected sunlight. |
| 380 | Plastic | Petroleum + Heat | Matter | Chemists link molecules from petroleum into moldable chains. |
| 381 | Power Loom | Steam Engine + Loom | Craft | Steam power drives the shuttle across the threads. |
| 382 | Radio | Electricity + Wire + Air | Craft | An antenna sends electromagnetic waves through the air. |
| 383 | Radioactivity | Ore + Photographic Plate | Matter | Emissions from uranium ore darken a wrapped photographic plate. |
| 384 | Railway | Rail + Rail + Bridge | Craft | Parallel tracks cross a bridge to link two towns. |
| 385 | Refrigerator | Pump + Ice + House | Craft | A pump circulates a fluid that carries heat out of a cabinet. |
| 386 | Reinforced Concrete | Steel + Concrete | Matter | Steel bars help concrete withstand bending. |
| 387 | Sewing Machine | Needle + Gear + Factory | Craft | Gears keep a needle moving through cloth in even stitches. |
| 388 | Silicon | Quartz + Coke + Furnace | Matter | Carbon strips oxygen from quartz in a hot furnace. |
| 389 | Skyscraper | Steel + City + Glass | Craft | A steel frame carries glass walls high above the streets. |
| 390 | Spectrum | Prism + Sunlight | Sky | A prism reveals the range of colors in sunlight. |
| 391 | Star | Telescope + Light | Sky | A distant sun shines with light of its own. |
| 392 | Streetlight | Coal Gas + Lantern | Craft | Gas lines feed a row of lamps along the road. |
| 393 | Submarine | Diving Bell + Ship + Pump | Craft | Pumps adjust the water in ballast tanks to control depth. |
| 394 | Switch | Electricity + Key | Craft | A moving contact opens or closes an electrical path. |
| 395 | Telegraph | Electricity + Wire + Post Office | Craft | Pulses along a wire carry coded messages between offices. |
| 396 | Telephone | Electricity + Wire + Sound | Craft | Changing currents carry a voice along a wire. |
| 397 | Tractor | Steam Engine + Plow + Field | Craft | A steam-powered machine pulls a plow across the field. |
| 398 | Typewriter | Printing Press + Spring + Piano | Craft | Spring-loaded keys strike letters onto paper. |
| 399 | Vaccine | Microscope + Microbe + Hospital | Craft | A preparation trains the immune system to recognize a threat. |
| 400 | Vacuum Tube | Electricity + Glass + Pump | Craft | Electrons cross the empty space inside a sealed glass bulb. |

## VI. Modern

### Tier 14

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 401 | Air Conditioner | Refrigerator + Motor + Air | Craft | A cooling cycle moves heat from indoor air to the outside. |
| 402 | Airplane | Glider + Combustion Engine | Craft | An engine keeps a winged craft aloft in level flight. |
| 403 | Airport | Glider + Field + Asphalt | Craft | A flat field gains a paved runway. |
| 404 | Antibiotic | Fungus + Bacteria + Hospital | Matter | A substance from a mold stops nearby bacteria from growing. |
| 405 | Blimp | Airship + Motor | Craft | Motors steer an airship that holds its shape by gas pressure. |
| 406 | Broadcast | Radio + Microphone | Craft | A single voice reaches thousands of radio listeners. |
| 407 | Bus | Combustion Engine + Cart + City | Craft | A motor coach carries many passengers along a shared route. |
| 408 | Camera | Photograph + Lens + Spring | Craft | A spring snaps the shutter open for a brief exposure. |
| 409 | Car | Combustion Engine + Cart + Steel + Fuel | Craft | An engine turns the wheels of a steel-framed carriage. |
| 410 | Cinema | Movie Projector + Music + City | Craft | An audience watches a projected story with a musical score. |
| 411 | Computer | Vacuum Tube + Calculator + Circuit | Craft | Electronic switches carry out a sequence of calculations. |
| 412 | Container Ship | Ocean Liner + Steel + Trade | Craft | A steel hull carries stacks of standard freight boxes. |
| 413 | Crane | Steel + Motor + Chain | Craft | A powered hoist lifts a load from a steel frame. |
| 414 | DNA | Cell + Microscope | Life | Inside a cell, a long molecule carries inherited instructions. |
| 415 | Diesel Train | Locomotive + Combustion Engine | Craft | A diesel engine takes over the work of pulling a train. |
| 416 | Display | Vacuum Tube + Light | Craft | An electron beam makes selected points on a screen glow. |
| 417 | Echo Sounder | Submarine + Echo + Microphone | Craft | A returning pulse tells a vessel how far away the seabed lies. |
| 418 | Eclipse | Moon + Sunlight + Shadow | Sky | The moon casts its shadow across the sunlit ground. |
| 419 | Electric Train | Railway + Motor | Craft | Electric motors drive wheels along a track. |
| 420 | Factory Robot | Assembly Line + Motor + Circuit | Craft | An electronic controller guides a machine through repeated motions. |
| 421 | Flash Lamp | Battery + Light Bulb + Switch | Craft | A switch releases stored energy in a brief burst of light. |
| 422 | Galaxy | Star + Star + Telescope | Sky | A faint patch of sky resolves into a vast family of stars. |
| 423 | Greenhouse | Glass + Steel + Farm + Indoor Plumbing | Craft | A glass enclosure admits sunlight and shelters watered crops. |
| 424 | Helicopter | Combustion Engine + Gear + Windmill | Craft | An engine spins long blades to lift a craft straight up. |
| 425 | Highway | Asphalt + Road + Reinforced Concrete | Craft | A broad paved route crosses valleys on reinforced spans. |
| 426 | Hydroelectric Plant | Dam + Generator + Circuit + Reservoir | Craft | Water released through a dam spins a generator. |
| 427 | Hydrogen | Water + Electricity + Battery | Matter | An electric current splits water and releases a very light gas. |
| 428 | Infrared | Spectrum + Heat | Sky | Beyond red, invisible radiation warms a detector. |
| 429 | Jet Engine | Fuel + Air + Combustion Engine + Heat | Craft | Hot exhaust rushes backward and pushes an engine forward. |
| 430 | Keyboard | Typewriter + Circuit | Craft | Each key closes a circuit to send a character. |
| 431 | Liquid Oxygen | Oxygen + Refrigerator + Pump | Matter | Deep cooling condenses oxygen into a pale blue liquid. |
| 432 | Loudspeaker | Electromagnet + Sound + Electricity | Craft | An electrical signal moves a cone that pushes the air. |
| 433 | Motorcycle | Bicycle + Combustion Engine | Craft | A compact engine drives a two-wheeled vehicle. |
| 434 | Nuclear Energy | Radioactivity + Energy | Matter | Changes in atomic nuclei release energy. |
| 435 | Pasteurization | Milk + Heat + Bacteria | Craft | A brief heat treatment reduces harmful microbes in milk. |
| 436 | Power Grid | Generator + Wire + Switch + City | Craft | Connected generators supply neighborhoods through a network of lines. |
| 437 | Radar | Radio + Echo | Craft | Bouncing radio signals reveal distant objects. |
| 438 | Rocket | Fuel + Aluminum + Combustion Engine | Craft | Burning fuel rushes out of a light metal engine and lifts it skyward. |
| 439 | Semiconductor | Silicon + Electricity | Matter | The conductivity of silicon changes with its conditions. |
| 440 | Solar Cell | Silicon + Sunlight + Circuit | Craft | Sunlight frees charge carriers in a silicon layer. |
| 441 | Solar System | Star + Planet + Planet | Sky | Several worlds follow orbits around the same star. |
| 442 | Subway | Railway + Tunnel + Motor + City | Craft | Electric trains carry commuters beneath the streets. |
| 443 | Surgical Theater | Hospital + Anesthetic + Light Bulb | Craft | A brightly lit room gives a medical team space to operate. |
| 444 | Syringe | Vaccine + Needle + Glass | Craft | A sliding plunger delivers a measured dose through a hollow needle. |
| 445 | Tape Recorder | Microphone + Magnet + Motor | Craft | A moving magnetic strip stores the sound of a voice. |
| 446 | Television | Radio + Vacuum Tube + Photograph | Craft | A beam inside a tube paints moving pictures from a signal. |
| 447 | Transistor | Silicon + Switch | Craft | A small signal controls a larger current in silicon. |
| 448 | Ultraviolet | Spectrum + Sunlight | Sky | Sunlight extends beyond the violet edge of the visible band. |
| 449 | Washing Machine | Motor + Water + Cloth | Craft | A motor tumbles wet clothes in a drum. |
| 450 | Wind Turbine | Windmill + Generator + Aluminum | Craft | Long blades turn a generator in the wind. |
| 451 | X-Ray | Vacuum Tube + Electricity + Photograph | Sky | Radiation from a tube casts a picture of bones through soft tissue. |

### Tier 15

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 452 | 3D Printer | Computer + Plastic + Motor + Heat | Craft | A moving nozzle lays down softened plastic one layer at a time. |
| 453 | Aircraft Carrier | Airplane + Ship + Steel | Craft | A broad steel deck serves as a runway at sea. |
| 454 | Artificial Intelligence | Computer + Computer + Library | Craft | A machine learns patterns from a collection of examples. |
| 455 | Black Hole | Galaxy + Gravity | Sky | At the heart of a galaxy, gravity can trap even light. |
| 456 | Bullet Train | Electric Train + Rail + Wind | Craft | A streamlined nose reduces air resistance at high speed. |
| 457 | CT Scanner | Computer + Hospital + X-Ray | Craft | A computer combines X-ray views into slices through the body. |
| 458 | Digital Camera | Camera + Computer + Silicon | Craft | A silicon sensor records a scene as numbers. |
| 459 | Drone | Helicopter + Computer + Radio + Camera | Craft | An onboard computer steadies a flying camera. |
| 460 | Electric Car | Car + Battery + Motor | Craft | Stored electricity turns a vehicle’s wheels. |
| 461 | Email | Post Office + Computer + Telegraph | Craft | A message travels electronically to a digital mailbox. |
| 462 | Exoplanet | Planet + Telescope + Solar System | Sky | A telescope detects a planet orbiting another sun. |
| 463 | Fusion Experiment | Nuclear Energy + Hydrogen + Electromagnet | Craft | Powerful magnets confine hot hydrogen plasma as nuclei fuse. |
| 464 | Gene Editing | DNA + Bacteria + Computer | Craft | A defense system found in bacteria inspires precise changes to DNA. |
| 465 | Genome | DNA + Computer | Life | A computer assembles the sequence of an organism’s genetic material. |
| 466 | Insulin Pump | Computer + Pump + Syringe | Craft | A small controller meters insulin throughout the day. |
| 467 | Integrated Circuit | Transistor + Transistor + Silicon | Craft | Many electronic switches share a single piece of silicon. |
| 468 | Internet | Computer + Computer + Telephone | Craft | Connected networks exchange packets of data across the world. |
| 469 | Jetliner | Airplane + Jet Engine + Airport | Craft | Jet engines carry a cabin full of travelers between runways. |
| 470 | LED | Semiconductor + Light | Craft | A current passing through a semiconductor junction releases light. |
| 471 | Laptop | Computer + Keyboard + Display + Battery | Craft | A hinged screen folds down over a portable keyboard. |
| 472 | Laser | Mirror + Crystal + Flash Lamp | Craft | A flash excites a crystal between mirrors to produce a narrow beam. |
| 473 | MRI Scanner | Computer + Hospital + Electromagnet + Radio | Craft | Radio signals in a strong magnetic field reveal internal structures. |
| 474 | Maglev | Electric Train + Electromagnet | Craft | Magnetic forces lift a train clear of its guideway. |
| 475 | Microwave Oven | Radar + Oven | Craft | A source developed for radar heats food with radio waves. |
| 476 | Music Player | Computer + Phonograph + Loudspeaker | Craft | A computer turns stored recordings into sound. |
| 477 | Navigation System | Car + Map + Computer | Craft | A computer finds a route across a digital road map. |
| 478 | Nuclear Power Plant | Nuclear Energy + Steam Engine + Generator | Craft | Heat from splitting atoms raises steam to turn a generator. |
| 479 | Offshore Wind Farm | Wind Turbine + Sea + Power Grid | Craft | Turbines anchored at sea feed power ashore. |
| 480 | Optical Fiber | Glass + Infrared | Craft | A glass strand guides pulses of infrared light. |
| 481 | Radio Telescope | Radio + Telescope + Galaxy | Craft | An antenna gathers faint signals from distant galaxies. |
| 482 | Robotic Arm | Factory Robot + Computer | Craft | A programmable joint guides a mechanical hand. |
| 483 | Satellite | Rocket + Solar Cell + Radio + Camera | Craft | A rocket places a camera in orbit, and it sends pictures home. |
| 484 | Self-Driving Car | Car + Radar + Computer + Camera | Craft | Software uses sensor readings to steer a vehicle. |
| 485 | Smart Watch | Watch + Computer + Display | Craft | A wrist display shows messages alongside the time. |
| 486 | Smartphone | Computer + Telephone + Display + Battery | Craft | A pocket computer makes calls through a wireless network. |
| 487 | Solar Farm | Solar Cell + Field + Power Grid | Craft | Rows of panels send solar electricity into the grid. |
| 488 | Sonar Map | Echo Sounder + Computer + Sea | Craft | Thousands of depth measurements reveal the shape of the seafloor. |
| 489 | Space Station | Rocket + Solar Cell + Air Conditioner + Aluminum | Craft | Rockets carry up the parts of a home in orbit. |
| 490 | Space Suit | Air Conditioner + Oxygen + Garment + Glass | Craft | A sealed garment supplies breathable gas and carries away heat. |
| 491 | Space Telescope | Rocket + Telescope + Camera + Galaxy | Craft | Launched above the air, a telescope records galaxies in sharp detail. |
| 492 | Traffic Light | Car + Streetlight + Switch | Craft | Colored signals take turns giving traffic the right of way. |
| 493 | Underwater Camera | Camera + Submarine + Reef | Craft | A sealed housing lets a photographer follow fish through a reef. |
| 494 | Vertical Farm | Greenhouse + Skyscraper + Light Bulb | Craft | Crops grow in lit rows stacked high above one another. |
| 495 | Video Call | Telephone + Camera + Display | Craft | Callers see one another as they speak. |
| 496 | Video Game | Computer + Display + Switch | Craft | A player’s input changes what happens on the screen. |
| 497 | Virtual Reality | Display + Spectacles + Computer | Craft | A headset draws a different view for each eye. |
| 498 | Weather Forecast | Computer + Storm + Thermometer | Craft | A computer projects how a changing mass of air will move. |
| 499 | Weather Radar | Radar + Cloud + Rain | Craft | Reflections from falling drops reveal a moving storm. |
| 500 | Weather Satellite | Rocket + Camera + Radio + Hurricane | Craft | A camera launched into orbit follows the spiral of a hurricane. |

## VII. Future

### Tier 16

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 501 | Antimatter Fuel | Fusion Experiment + Energy + Magnet | Matter | A fusion laboratory diverts power to store antimatter in a magnetic trap. |
| 502 | Arcology | Vertical Farm + Skyscraper + Solar Farm | Craft | One tower grows food and gathers power for an entire city. |
| 503 | Climate Model | Artificial Intelligence + Weather Satellite + Weather Forecast | Craft | A simulation follows each storm’s effect on the next century. |
| 504 | Colony | Rocket + Planet + Space Station | Craft | Crews set out from orbit, land on another planet and decide to stay. |
| 505 | Deep Space Signal | Radio Telescope + Exoplanet + Music | Sky | A radio dish catches a repeating melody from another world. |
| 506 | Flying Car | Electric Car + Drone | Craft | A road vehicle unfolds rotors and lifts above the traffic. |
| 507 | Fusion Reactor | Fusion Experiment + Power Grid | Craft | A steady fusion reaction starts supplying the power grid. |
| 508 | Hologram | Laser + Display + Digital Camera | Craft | A person made of light steps out of the screen. |
| 509 | Lunar Base | Rocket + Moon + Space Station | Craft | A permanent outpost rises beside a lunar crater. |
| 510 | Moon Dust | Space Station + Moon + Dust | Matter | A crew leaves orbit for the moon, and a boot presses into fine powder. |
| 511 | Neural Interface | Computer + Artificial Intelligence + MRI Scanner | Craft | A computer learns to turn imagined movements into commands. |
| 512 | Orbital Shipyard | Space Station + Dry Dock + Robotic Arm | Craft | Mechanical arms fit ship sections together in orbit. |
| 513 | Programmable Matter | 3D Printer + Integrated Circuit + Artificial Intelligence | Matter | Printed grains rearrange themselves into a shape chosen by software. |
| 514 | Radiation Moss | Gene Editing + Moss + Radioactivity | Life | A dark green mat flourishes where radiation drives other plants away. |
| 515 | Revived Mammoth | Genome + Gene Editing + Mammoth | Life | A reconstructed genome brings a shaggy giant back to the steppe. |
| 516 | Robot Gardener | Robotic Arm + Artificial Intelligence + Orchard + Farmer | Craft | A machine learns from a farmer which branches to prune. |
| 517 | Second Earth | Exoplanet + Water + Oxygen + Space Telescope | Sky | A distant planet shows the glint of oceans beneath oxygen-rich air. |
| 518 | Solar Sail | Satellite + Sail + Laser | Craft | A laser pushes a thin reflective sheet across space. |
| 519 | Vacuum Lichen | Gene Editing + Lichen + Space Suit | Life | A hardy crust grows on the outside of a traveler’s suit. |
| 520 | Wormhole | Black Hole + Black Hole | Sky | Two faraway regions of space meet across a narrow throat. |

### Tier 17

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 521 | Alien Microbe | Second Earth + Microbe | Life | A drop from an alien ocean holds a moving speck. |
| 522 | Antimatter Engine | Antimatter Fuel + Electromagnet + Jet Engine | Craft | Magnetic fields guide the products of matter meeting antimatter. |
| 523 | Dome City | Colony + Glass + Arcology | Craft | A transparent shell holds a city’s air against the void. |
| 524 | Dream Recorder | Neural Interface + Tape Recorder + Sleep | Craft | A sleeper wakes to a recording of the night’s adventures. |
| 525 | Fusion Drive | Fusion Reactor + Rocket | Craft | Fusion exhaust drives a rocket far beyond the outer planets. |
| 526 | Holographic Theater | Hologram + Cinema + Music | Craft | An audience walks among performers sculpted from light. |
| 527 | Ice Age Sanctuary | Revived Mammoth + Glacier + Herd | Life | A new herd finds shelter at the edge of the ice. |
| 528 | Lightship | Solar Sail + Orbital Shipyard | Craft | A shipyard unfurls a sail wider than the station itself. |
| 529 | Lunar Concrete | Moon Dust + Cement + Ice | Matter | Melted lunar ice binds cement and local dust into building blocks. |
| 530 | Lunar Meadow | Moon Dust + Radiation Moss + Vacuum Lichen | Life | Patches of green spread across the floor of a lunar crater. |
| 531 | Memory Archive | Neural Interface + Museum | Craft | A museum preserves the memories of its visitors. |
| 532 | Orbital Factory | Orbital Shipyard + Assembly Line + 3D Printer | Craft | Machines in orbit print the parts for their next assembly line. |
| 533 | Self-Healing Metal | Programmable Matter + Steel | Matter | A cracked beam draws its edges back together. |
| 534 | Skyport | Flying Car + Airport + Skyscraper | Craft | Travelers board flying cars from the roofs of towers. |
| 535 | Smart Fabric | Programmable Matter + Silk + Sewing Machine | Matter | Silk threaded with tiny machines changes its weave on demand. |
| 536 | Space Elevator | Arcology + Space Station + Elevator | Craft | A cable links a tower to a station high overhead. |
| 537 | Star Gate | Wormhole + Space Station + Navigation System | Craft | An orbital station guides ships through a fixed shortcut in space. |
| 538 | Terraformer | Colony + Climate Model + Robot Gardener | Craft | Machines plant a colony’s first forests to change its atmosphere. |
| 539 | Universal Translator | Deep Space Signal + Artificial Intelligence + Broadcast | Craft | A machine finds words hidden in the repeating melody. |
| 540 | Weather Engine | Climate Model + Weather Radar + Laser | Craft | Guided beams steer a gathering storm out to sea. |

### Tier 18

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 541 | Alien Reef | Alien Microbe + Reef + Second Earth | Life | Tiny ocean builders raise strange towers on a distant seabed. |
| 542 | Artificial Sun | Fusion Drive + Light + Satellite | Sky | An orbiting fusion lamp brings daylight to a dark world. |
| 543 | Asteroid Mine | Fusion Drive + Ore + Robotic Arm | Craft | A deep-space tug sends machines to work on a metal-rich rock. |
| 544 | Cloud Whale | Weather Engine + Whale + Gene Editing | Life | A vast swimmer follows rivers of moist air across the sky. |
| 545 | Exosuit | Smart Fabric + Robotic Arm + Space Suit | Craft | Powered sleeves lend a spacewalker the strength of a machine. |
| 546 | First Contact | Universal Translator + Deep Space Signal | Craft | An answer to the melody comes back in words both worlds understand. |
| 547 | Floating City | Skyport + Arcology + Airship | Craft | A city of airships gathers around a high landing platform. |
| 548 | Generation Ship | Lightship + Dome City + Vertical Farm | Craft | A city under sail grows food for children born between stars. |
| 549 | Living Hull | Self-Healing Metal + Smart Fabric + Cell | Matter | A ship’s skin grows a fresh layer over every scar. |
| 550 | Lunar Forest | Lunar Meadow + Tree + Robot Gardener | Life | A tireless gardener raises trees in a green lunar valley. |
| 551 | Memory Garden | Memory Archive + Orchard + Hologram | Craft | Each tree plays a memory when its fruit catches the light. |
| 552 | Moon City | Lunar Concrete + Lunar Base + Dome City | Craft | A pressurized city grows outward from the first lunar outpost. |
| 553 | Ocean Seeder | Terraformer + Sea + Plankton | Craft | A terraforming vessel sows plankton across an empty sea. |
| 554 | Orbital Ring | Space Elevator + Space Elevator + Orbital Factory | Craft | Factories stretch a continuous track between orbital towers. |
| 555 | Quantum Beacon | Star Gate + Laser + Clock | Craft | A clock flashes a precise signal through a gate. |
| 556 | Rain Maker | Weather Engine + Cloud + Desert | Craft | A cloud releases its first shower over the dunes. |
| 557 | Restored Tundra | Ice Age Sanctuary + Lichen + Climate Model | Life | Cold grass and lichen spread out from the mammoth refuge. |
| 558 | Shared Dream | Dream Recorder + Internet + Holographic Theater + Virtual Reality | Craft | Distant sleepers step into the same imagined room. |
| 559 | Starship | Orbital Factory + Antimatter Engine + Navigation System | Craft | An orbital yard launches a vessel bound for another sun. |
| 560 | Twin Moons | Star Gate + Moon + Moon | Sky | A gate opens onto a sky with two rising moons. |

### Tier 19

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 561 | Alien Embassy | First Contact + Parliament + Dome City | Craft | Delegates from two worlds meet beneath one roof. |
| 562 | Artificial Eclipse | Artificial Sun + Moon + Shadow | Sky | A moon slips across a manufactured sun on schedule. |
| 563 | Cloud Harbor | Floating City + Skyport + Cloud Whale | Craft | Cloud whales guide approaching vessels into a floating port. |
| 564 | Desert Garden | Rain Maker + Cactus + Bee | Craft | Rain draws bees to blossoms among the dunes. |
| 565 | Dragon | Cloud Whale + Reptile + Fire | Life | A great scaled flyer breathes fire above the clouds. |
| 566 | Dyson Swarm | Orbital Ring + Solar Sail + Star | Craft | A ring of factories launches a sun-sized fleet of collectors. |
| 567 | Galactic Network | Quantum Beacon + Internet + Star Gate | Craft | Messages cross the galaxy through a chain of gates. |
| 568 | Interstellar Ark | Generation Ship + Restored Tundra + Genome | Craft | A traveling ecosystem carries the genetic heritage of a world. |
| 569 | Living Ship | Living Hull + Starship + Neural Interface | Life | A starship feels its wounds and tells its pilot where they hurt. |
| 570 | Mind Palace | Shared Dream + Memory Garden + Library | Craft | Readers wander through a library built from shared memories. |
| 571 | Moon Bison | Lunar Forest + Bison + Gene Editing | Life | A compact grazer bounds between trees in low gravity. |
| 572 | Moon Palace | Moon City + Castle + Ivory | Craft | Pale carved halls overlook the lights of the lunar capital. |
| 573 | Ocean World | Ocean Seeder + Second Earth + Alien Reef | Sky | An alien reef spreads through a world of unbroken ocean. |
| 574 | Ringworld | Orbital Ring + Artificial Sun + Terraformer | Craft | A vast band of habitable land circles a captive sun. |
| 575 | Sky Reef | Cloud Whale + Alien Reef + Fog | Life | A floating colony of reef builders trails a whale through the mist. |
| 576 | Star Atlas | Starship + Atlas + Galaxy | Craft | Explorers chart safe passages between the stars. |
| 577 | Star Metal | Asteroid Mine + Fusion Reactor + Ore | Matter | A fusion furnace refines asteroid ore into a brilliant new alloy. |
| 578 | Sun Forge | Artificial Sun + Anvil + Orbital Factory | Craft | A factory draws heat from a captive sun to shape metal. |
| 579 | Titan | Exosuit + Crane + Self-Healing Metal | Craft | A towering suit carries the weight of a construction crane. |
| 580 | Wormhole Compass | Quantum Beacon + Compass + Wormhole | Craft | A needle points toward the nearest open passage through space. |

### Tier 20

| ID | Element | Recipe | Category | Story |
|---:|---|---|---|---|
| 581 | Celestial Herd | Moon Bison + Twin Moons + Grassland | Life | Under two moons, great herds leap across the plain. |
| 582 | Celestial Orrery | Star Atlas + Gear + Solar System | Craft | A clockwork sky traces the paths of distant planets. |
| 583 | Cloud Fleet | Cloud Harbor + Living Ship + Lightship | Craft | Ships with living sails gather above the harbor. |
| 584 | Cosmic Leviathan | Living Ship + Whale + Ocean World | Life | A living vessel sings across the ocean between worlds. |
| 585 | Dream Weaver | Mind Palace + Loom + Smart Fabric | Craft | A loom turns remembered dreams into patterns that move. |
| 586 | Elemental | Sun Forge + Water + Earth + Air | Craft | The fire of a sun meets water, earth and air, and a new world begins. |
| 587 | Galactic Federation | Alien Embassy + Galactic Network + Parliament | Craft | Distant worlds cast their first votes in a common assembly. |
| 588 | Garden of Worlds | Desert Garden + Ocean World + Restored Tundra | Craft | Desert blooms, alien reefs and tundra share a single sanctuary. |
| 589 | Humanity’s Time Capsule | Interstellar Ark + Cave Painting + Handprint + Music | Craft | An ark carries a painted hand and a melody into deep space. |
| 590 | Infinite Library | Mind Palace + Galactic Network + Book | Craft | Every reader can reach the collected stories of a galaxy. |
| 591 | Interstellar Seed Vault | Interstellar Ark + Seed + Ice | Craft | A frozen collection of seeds awaits soil beneath another sun. |
| 592 | Phoenix | Dragon + Ash + Sunlight | Life | A bright bird rises from the ashes at sunrise. |
| 593 | Pocket Universe | Wormhole Compass + Black Hole + Artificial Sun | Sky | A traveler follows a hidden passage into a newborn cosmos. |
| 594 | Second Dawn | Artificial Eclipse + Dyson Swarm + Sunlight | Sky | Collectors part after a long eclipse and daylight returns. |
| 595 | Sky Turtle | Sky Reef + Turtle + Floating City | Life | A slow traveler carries a floating reef on its shell. |
| 596 | Star Bridge | Star Atlas + Star Gate + Suspension Bridge | Craft | A span through folded space joins two stars on the chart. |
| 597 | Star Crown | Moon Palace + Star Metal + Gem | Craft | A lunar artisan sets a jewel in a band of star metal. |
| 598 | Stardust | Star Metal + Sun Forge + Wind | Matter | A stellar wind scatters bright grains from the forge. |
| 599 | World Engine | Dyson Swarm + Terraformer + Titan | Craft | A giant machine draws on a star to reshape whole planets. |
| 600 | World Tree | Ringworld + Lunar Forest + Tree | Life | One canopy stretches around the inner face of a ring. |
