const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');
const createWorld = require('../game/world.js');
const { entries, eras } = JSON.parse(execFileSync('python3', [join(__dirname, 'validate.py'), '--json']));
const world = createWorld(entries, eras);
assert.equal(world.found.size, 4);
assert.equal(world.capacity(), 2);
assert.equal(world.discover('plant'), false);
const counts = new Map();
for (const e of world.all) {
  if (!e.tier) continue;
  assert.equal(world.named(e), true);
  assert.ok(world.capacity() >= e.recipe.length);
  assert.equal(world.resolve([...e.recipe].reverse()), e.id);
  assert.ok(world.discover(e.id));
  assert.ok(!world.discover(e.id));
  assert.equal(world.era().name, eras.find((era) => e.tier <= era.end).name);
  counts.set(e.recipe.length, (counts.get(e.recipe.length) || 0) + 1);
  const history = world.history(e.id);
  assert.equal(new Set(history).size, history.length);
  assert.equal(history.at(-1), e);
  assert.equal(world.history(e.id, true).length, e.tier + 1);
}
assert.equal(world.found.size, entries.length);
assert.ok(entries.every((e) => world.spent(e.id)));
assert.equal(world.hint([]), undefined);
const old = {
  version: 1,
  found: entries.filter((e) => e.tier <= 2).map((e) => e.id),
  failed: ['life+light', 'fire+fire'],
  hints: { life: 2 },
  sound: false,
  reduced: true,
};
const migrated = world.restore(old);
assert.deepEqual([...migrated.failed], ['fire+fire']);
assert.equal(migrated.sound, false);
assert.equal(migrated.reduced, true);
assert.equal(migrated.hints.life, 2);
assert.throws(() => world.restore({ ...old, found: ['fire', 'water', 'air', 'earth', 'life'] }));
assert.deepEqual([...world.found], old.found);
assert.ok(world.discover('plant'));
for (const size of [3, 4]) {
  const e = entries.find((x) => x.recipe.length === size);
  world.restore({ ...old, found: entries.filter((x) => x.tier < e.tier).map((x) => x.id) });
  assert.equal(world.capacity(), size);
  assert.equal(world.nearMiss(e.recipe.slice(0, -1)), size - 1);
  assert.equal(world.hint(e.recipe).id, e.id);
}
console.log('Full catalogue passed', entries.length, 'elements', Object.fromEntries(counts));
