// Build the standalone game without writing to the Sonnet art workspace.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const riddles = require('../game/riddles.js');
const root = path.join(__dirname, '..');
const artDir = 'graphic-test/sonnet-5.6';
const art = path.join(root, artDir);
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const args = process.argv.slice(2);
const check = args.includes('--check');
const index = args.indexOf('--through');
// A check verifies the shipped slice even while later artwork is being edited.
const shipped = check && index < 0 ? Number(read('game/catalog.js').match(/through tier (\d+)/)?.[1]) : Infinity;
const cap = index < 0 ? shipped : Number(args[index + 1]);
const { entries, eras } = JSON.parse(
  execFileSync('python3', [path.join(__dirname, 'validate.py'), '--json'], { encoding: 'utf8' }),
);
const byId = new Map(entries.map((e) => [e.id, e]));
const tiers = [...new Set(entries.map((e) => e.tier))];
if (byId.size !== entries.length) throw Error('Duplicate element ID');
if (cap !== Infinity && !tiers.includes(cap)) throw Error('Use --through followed by a catalogue tier');

// Read the live registry instead of guessing IDs from the syntax used by each artist.
const files = fs.readdirSync(art);
const packs = files
  .filter((file) => {
    if (!/^elements-.*\.js$/.test(file)) return false;
    const tier = file.match(/^elements-tier(\d+)/);
    return !tier || Number(tier[1]) <= cap;
  })
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const base = ['engine.js', 'lib.js', 'elements.js'];
const usesKit = (file) => /\bKIT\b/.test(read(artDir + '/' + file));
const sources = [...base, ...(packs.some(usesKit) ? ['families.js'] : []), ...packs];
const registered = new Map();
for (const file of sources) {
  const start = globalThis.ELEMENTS?.length || 0;
  require(path.join(art, file));
  for (const drawing of (globalThis.ELEMENTS || []).slice(start)) {
    const { id } = drawing;
    if (!byId.has(id)) throw Error('Unknown drawing ' + id + ' in ' + file);
    if (registered.has(id)) throw Error('Duplicate drawing ' + id + ' in ' + file);
    registered.set(id, { drawing, file });
  }
}

let through = -1;
for (const tier of tiers) {
  if (tier > cap) break;
  const missing = entries.filter((e) => e.tier === tier && !registered.has(e.id));
  if (missing.length) {
    const message =
      'Tier ' + tier + ' needs ' + missing.length + ' drawings: ' + missing.map((e) => e.id).join(', ');
    if (cap !== Infinity) throw Error(message);
    console.log(message);
    break;
  }
  through = tier;
}
if (through < 0) throw Error('Missing starter art');
const selected = entries.filter((e) => e.tier <= through);
const used = new Set(selected.map((e) => registered.get(e.id).file));
const runtime = sources.filter(
  (file) => base.includes(file) || used.has(file) || (file === 'families.js' && [...used].some(usesKit)),
);
const problems = [],
  missingClues = [];
for (const { id, tier } of selected) {
  const { drawing } = registered.get(id);
  if (tier && !riddles[id]?.trim()) missingClues.push(id);
  try {
    if (!Object.values(drawing.ramps)[0]?.length) throw Error('missing colour ramp');
    // Compare the same grid and alpha data that the browser renders.
    let first,
      moving = false;
    for (let frame = 0; frame < 32; frame++) {
      const g = new EL.Grid();
      drawing.draw(g, frame / 32, drawing.ramps);
      if (!g.a.some((a) => a > 0)) throw Error('empty frame ' + frame);
      if (!first) first = g;
      else if (g.c.some((c, i) => c !== first.c[i] || g.a[i] !== first.a[i])) moving = true;
    }
    if (!moving) problems.push(id + ' has no animation');
  } catch (error) {
    problems.push(id + ': ' + error.message);
  }
}
if (missingClues.length) {
  const message = 'Missing custom riddles: ' + missingClues.join(', ');
  if (args.includes('--strict')) problems.push(message);
  else console.warn(message + ' (using category clues)');
}
if (problems.length) throw Error(problems.join('\n'));
const marker = /<!-- Sonnet scripts \(generated\) -->[\s\S]*?<!-- End Sonnet scripts -->/;
const html = read('index.html');
if (!marker.test(html)) throw Error('Missing Sonnet script markers');
const tags = runtime.map((file) => '    <script defer src="' + artDir + '/' + file + '"></script>').join('\n');
const catalog =
  '// Generated from ELEMENT_RECIPES.md through tier ' +
  through +
  ' by tools/build-game.cjs.\n' +
  'window.ERAS = ' +
  JSON.stringify(eras.filter((e) => e.start <= through)) +
  ';\n' +
  'window.CATALOG = [\n' +
  selected.map((e) => '  ' + JSON.stringify(e)).join(',\n') +
  '\n];\n';
for (const [file, content] of [
  [
    'index.html',
    html.replace(marker, '<!-- Sonnet scripts (generated) -->\n' + tags + '\n    <!-- End Sonnet scripts -->'),
  ],
  ['game/catalog.js', catalog],
]) {
  if (fs.existsSync(path.join(root, file)) && read(file) === content) continue;
  if (check) throw Error('Out of date: ' + file + '. Run node tools/build-game.cjs');
  fs.writeFileSync(path.join(root, file), content);
}
console.log('Validated ' + selected.length + ' animated elements through tier ' + through + '.');
