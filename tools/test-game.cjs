// Run with Node and Playwright installed. The game itself has no dependencies.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function test() {
  const browser = await chromium.launch();
  try {
    const errors = [];
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.on('pageerror', (error) => errors.push(error.message));
    const state = () => page.evaluate(() => JSON.parse(render_game_to_text()));
    const card = (id) => page.locator(`aside [data-id="${id}"]`);
    async function combine(a, b) {
      await card(a).click();
      await card(b).click();
      await page.evaluate(() => advanceTime(4500));
    }

    await page.goto(pathToFileURL(resolve(__dirname, '../index.html')).href);
    const entries = await page.evaluate(() => CATALOG.filter((e) => e.tier <= 2));
    assert.equal(entries.length, 26);
    assert.deepEqual((await state()).found, ['fire', 'water', 'earth', 'air']);
    assert.equal(await page.locator('aside .tile').count(), entries.length);
    assert.equal(await card('life').innerText(), '???');

    await combine('fire', 'fire');
    assert.deepEqual((await state()).failed, ['fire+fire']);
    await combine('water', 'fire');
    assert.equal(await card('life').innerText(), 'Life');
    await combine('fire', 'water');
    assert.equal((await state()).found.length, 5);

    for (const { id, recipe } of entries) {
      if (!recipe.length || id === 'steam') continue;
      await combine(...recipe);
      assert.ok((await state()).found.includes(id), 'Missing result ' + id);
    }

    // The first recipe past this slice must not be craftable.
    await combine('life', 'light');
    await page.reload();
    const final = await state();
    assert.equal(final.found.length, entries.length);
    assert.ok(final.failed.includes('life+light'));
    assert.ok(final.failed.includes('fire+fire'));
    await page.click('#map');
    assert.equal(await page.locator('.node').count(), entries.length);
    await page.click('.node[data-detail="life"]');
    await page.click('#chain');
    assert.equal(await page.locator('#steps .step').count(), 6);
    assert.deepEqual(errors, []);
    console.log('Passed all recipes through tier 2, tier boundary, persistence, star map and story checks.');
  } finally {
    await browser.close();
  }
}
test().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
