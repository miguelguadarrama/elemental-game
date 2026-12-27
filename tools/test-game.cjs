// Run with Node and Playwright installed. No dependencies are needed to play.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');
const { entries, eras } = JSON.parse(execFileSync('python3', [resolve(__dirname, 'validate.py'), '--json']));
const createWorld = require('../game/world.js');
const url = pathToFileURL(resolve(__dirname, '../index.html')).href;
const saveKey = 'elemental.primordial.v1';
const screenshots = process.env.GAME_SHOTS;

async function test() {
  const browser = await chromium.launch();
  try {
    const errors = [];
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.setDefaultTimeout(6000);
    page.on('pageerror', (error) => {
      errors.push(error.message);
      console.error(error);
    });
    const state = () => page.evaluate(() => JSON.parse(render_game_to_text()));
    const card = (id) => page.locator('aside [data-id="' + id + '"]');
    const click = (selector) => page.locator(selector).first().click();
    const shot = async (name) => {
      if (!screenshots) return;
      await page.waitForTimeout(250);
      await page.screenshot({ path: resolve(screenshots, name + '.png') });
    };
    const skip = () => page.evaluate(() => advanceTime(5000));
    const stored = () => page.evaluate((key) => localStorage.getItem(key), saveKey);
    async function combine(ids) {
      for (const id of ids) await card(id).click();
      if (await page.isVisible('#fuse')) await click('#fuse');
      await skip();
    }
    async function debug(tier) {
      await click('#settings');
      if (!(await page.isVisible('#debug[open]'))) await click('#debug summary');
      await shot('debug');
      await click('[data-complete="' + tier + '"]');
      const s = await state();
      assert.equal(s.testing, true);
      assert.equal(s.highestTier, tier);
      assert.deepEqual(
        s.found,
        entries.filter((e) => e.tier <= tier).map((e) => e.id),
      );
    }

    await page.goto(url);
    const released = await page.evaluate(() => CATALOG);
    const last = released.at(-1).tier;
    if (process.argv.includes('--all')) assert.equal(released.length, entries.length, 'Build all tiers first');
    const art = new Set(await page.evaluate(() => ELEMENTS.map((e) => e.id)));
    for (const e of released) assert.ok(art.has(e.id), 'Missing artwork for ' + e.id);
    assert.deepEqual(
      released,
      entries.filter((e) => e.tier <= last),
    );
    assert.deepEqual((await state()).found, ['fire', 'water', 'earth', 'air']);
    assert.equal(await page.locator('aside .tile').count(), released.length);
    assert.equal(await card('life').innerText(), '???');
    await combine(['fire', 'fire']);
    assert.deepEqual((await state()).failed, ['fire+fire']);
    await combine(['water', 'fire']);
    assert.equal(await card('life').innerText(), 'Life');
    await combine(['fire', 'water']);
    assert.equal((await state()).found.length, 5);
    const save = await stored();
    await debug(last);
    await shot('debug-complete');
    await combine(['fire', 'water']);
    await click('#sound');
    assert.equal(await stored(), save);
    await click('#exitTest');
    assert.equal((await state()).found.length, 5);
    assert.equal((await state()).sound, true);
    await debug(1);
    await page.reload();
    assert.equal((await state()).testing, false);
    assert.equal(await stored(), save);

    // Exercise every recipe by driving the actual inventory and Fuse handlers.
    async function playRecipes(list) {
      for (const e of list) {
        if (!e.recipe.length) continue;
        await page.evaluate(({ id, recipe }) => {
          for (const input of recipe) document.querySelector('aside [data-id="' + input + '"]').click();
          const fuse = document.querySelector('#fuse');
          if (!fuse.hidden) fuse.click();
          advanceTime(5000);
          if (document.querySelector('aside [data-id="' + id + '"]').classList.contains('locked'))
            throw Error('Missing result ' + id);
        }, e);
      }
    }
    await playRecipes(released.filter((e) => e.id !== 'steam'));
    const next = entries.find((e) => e.tier > last && e.recipe.length === 2);
    if (next) await combine(next.recipe);
    await page.reload();
    const final = await state();
    assert.equal(final.found.length, released.length);
    if (next) assert.ok(final.failed.includes([...next.recipe].sort().join('+')));
    assert.ok(final.failed.includes('fire+fire'));
    await click('#map');
    assert.equal(await page.locator('.node').count(), released.length);
    await shot('map');
    await click('.node[data-detail="life"]');
    await click('#chain');
    assert.equal(await page.locator('#steps .step').count(), 6);
    await click('#close');

    // A pre-upgrade save can contain misses newly craftable in this release.
    if (last >= 3) {
      const legacy = {
        version: 1,
        found: entries.filter((e) => e.tier <= 2).map((e) => e.id),
        failed: ['fire+fire', 'life+light'],
        sound: false,
        reduced: true,
      };
      await page.evaluate(([key, data]) => localStorage.setItem(key, JSON.stringify(data)), [saveKey, legacy]);
      await page.reload();
      assert.deepEqual((await state()).failed, ['fire+fire']);
      await combine(['life', 'light']);
      assert.ok((await state()).found.includes('plant'));
      await shot('tier3');
    }

    // A tier 3 save may already have tried Fire + Sand. Keep unrelated misses.
    if (last >= 4) {
      const prior = {
        version: 2,
        found: released.filter((e) => e.tier <= 3).map((e) => e.id),
        failed: ['fire+fire', 'fire+sand'],
        reduced: true,
      };
      await page.evaluate(([key, data]) => localStorage.setItem(key, JSON.stringify(data)), [saveKey, prior]);
      await page.reload();
      assert.deepEqual((await state()).failed, ['fire+fire']);
      assert.equal(await card('bark').innerText(), '???');
      await card('bark').click();
      assert.equal((await state()).mode, 'Undiscovered');
      assert.equal(await page.locator('#clueButton').count(), 0);
      await click('#close');
      await card('glass').click();
      assert.ok((await state()).prompt.includes(await page.evaluate(() => RIDDLES.glass)));
      assert.equal(await page.locator('#clue').innerText(), 'Hint');
      await shot('clue');
      await click('#close');
      await combine(['sand', 'fire']);
      assert.equal((await state()).era, 'Life');
      assert.equal(await card('bark').innerText(), 'Bark');
      await page.reload();
      assert.equal((await state()).found.length, prior.found.length + 1);
    }

    const model = createWorld(released, eras.filter((era) => era.start <= last));
    for (const era of model.eras.slice(1)) {
      await debug(Math.min(era.end, last));
      assert.equal((await state()).era, era.name);
      await shot('scene-' + era.numeral);
    }
    for (const capacity of [3, 4]) {
      const e = released.find((x) => x.recipe.length === capacity);
      if (!e) continue;
      await debug(e.tier - 1);
      assert.equal((await state()).capacity, capacity);
      await click('#index');
      await page.selectOption('#refine [aria-label="Era"]', model.eraByTier[e.tier].name);
      assert.ok((await page.locator('#entries .tile:visible').count()) > 0);
      await click('#close');
      await combine(['water', 'fire']);
      for (const id of e.recipe.slice(0, -1)) await card(id).click();
      assert.equal((await state()).mode, 'play');
      await shot('slots' + capacity);
      const sub = e.recipe.slice(0, -1);
      if (!model.resolve(sub)) {
        await click('#fuse');
        await page.evaluate(() => advanceTime(200));
        assert.match((await state()).prompt, /belong together/);
        await skip();
      } else await page.keyboard.press('Escape');
      await combine([...e.recipe].reverse());
      assert.ok((await state()).found.includes(e.id));
      await shot('era' + capacity);
    }
    if (last >= 20) {
      await debug(19);
      const e = model.info.elemental;
      await card(e.id).click();
      assert.ok((await state()).prompt.includes(await page.evaluate(() => RIDDLES.elemental)));
      await click('#close');
      await combine(e.recipe);
      assert.equal((await state()).highestTier, 20);
      assert.ok((await state()).found.includes(e.id));
      await shot('tier20');
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await debug(model.lastTier);
    assert.equal((await state()).found.length, released.length);
    await shot('future');
    if (last >= 20) {
      await page.fill('#search', "Humanity's Time Capsule");
      assert.equal(await page.locator('aside .tile:visible').count(), 1);
      assert.ok(await card('humanity’s-time-capsule').isVisible());
      await page.fill('#search', '');
      for (const viewport of [{ width: 320, height: 650 }, { width: 844, height: 390 }]) {
        await page.setViewportSize(viewport);
        const overflow = await page.locator('aside .tile').evaluateAll((tiles) =>
          tiles.filter((t) => t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1)
            .map((t) => t.dataset.id),
        );
        assert.deepEqual(overflow, [], 'Inventory overflow at width ' + viewport.width);
        await shot('inventory-' + viewport.width);
      }
      await page.setViewportSize({ width: 390, height: 844 });
    }
    await click('#map');
    const latest = model.eras.at(-1);
    if (model.eras.length > 1) await page.selectOption('#mapEra', latest.name);
    assert.equal(await page.locator('.node').count(), released.filter((e) => e.tier >= latest.start).length);
    await shot('futureMap');
    await click('#close');
    await click('#exitTest');
    assert.equal((await state()).testing, false);
    // Corrupt or newer saves must survive a visit with an older release.
    const incompatible = JSON.stringify({ version: 999 });
    await page.evaluate(([key, save]) => localStorage.setItem(key, save), [saveKey, incompatible]);
    await page.reload();
    await combine(['water', 'fire']);
    assert.equal(await stored(), incompatible);
    assert.deepEqual(errors, []);
    console.log(
      'Passed',
      released.length,
      'released elements, tier completion, save migration, and full-catalogue UI checks.',
    );
  } finally {
    await browser.close();
  }
}
test().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
