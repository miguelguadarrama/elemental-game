// Pure rules and progression. The same model runs in the browser and catalogue tests.
function createWorld(entries, eras) {
  const all = [...entries].sort((a, b) => a.tier - b.tier || a.number - b.number);
  const info = Object.fromEntries(all.map((e) => [e.id, e]));
  const starters = all.filter((e) => !e.tier).map((e) => e.id);
  const tiers = [...new Set(all.map((e) => e.tier))];
  const lastTier = tiers.at(-1);
  const categories = [...new Set(all.map((e) => e.category))];
  const tierGroups = tiers.map((t) => all.filter((e) => e.tier === t));
  const eraByTier = tiers.map((t) => eras.find((era) => era.start <= t && t <= era.end));
  const uses = new Map(all.map((e) => [e.id, []]));
  const key = (ids) => [...ids].sort().join('+');
  const recipes = new Map();
  for (const e of all) {
    if (!e.tier) continue;
    recipes.set(key(e.recipe), e.id);
    for (const id of new Set(e.recipe)) uses.get(id).push(e);
  }
  let found = new Set(starters),
    highest = 0;
  const ready = (e) => !found.has(e.id) && e.recipe.every((id) => found.has(id));
  const named = (e) => e.tier <= highest + 1;
  const spent = (id) => uses.get(id).every((e) => found.has(e.id));
  const era = () => eraByTier[highest];
  // Open the extra slot before the first recipe that could require it.
  const capacity = () => eraByTier[Math.min(highest + 1, lastTier)].slots;
  const resolve = (ids) => recipes.get(key(ids));
  function discover(id) {
    const e = info[id];
    if (!e || !ready(e)) return false;
    found.add(id);
    highest = Math.max(highest, e.tier);
    return true;
  }
  function history(id, highlights = false) {
    const chain = new Set();
    function visit(item) {
      if (chain.has(item)) return;
      chain.add(item);
      const inputs = item.recipe.map((x) => info[x]);
      if (highlights && inputs.length) visit(inputs.sort((a, b) => b.tier - a.tier)[0]);
      else inputs.forEach(visit);
    }
    visit(info[id]);
    return [...chain].sort((a, b) => a.tier - b.tier || a.number - b.number);
  }
  // Count a repeated input only as many times as the recipe calls for it.
  function matchCount(e, ids) {
    const remaining = e.recipe.slice();
    let count = 0;
    for (const id of ids) {
      const index = remaining.indexOf(id);
      if (index < 0) continue;
      remaining.splice(index, 1);
      count++;
    }
    return count;
  }
  function nearMiss(ids) {
    if (capacity() <= 2) return 0;
    const candidates = new Set(ids.flatMap((id) => uses.get(id)));
    let best = 0;
    for (const e of candidates) {
      if (e.recipe.length > 2 && named(e) && !found.has(e.id)) best = Math.max(best, matchCount(e, ids));
    }
    return best;
  }
  function hint(ids) {
    let score = -1,
      best;
    for (const e of all) {
      if (!ready(e)) continue;
      const n = matchCount(e, ids);
      if (n > score) {
        best = e;
        score = n;
      }
      if (n === ids.length) break;
    }
    return best;
  }
  // Validate the entire snapshot before replacing any live state. Discard
  // obsolete misses when a new release turns them into real recipes.
  function restore(data) {
    if (![1, 2].includes(data.version) || !Array.isArray(data.found) || !Array.isArray(data.failed))
      throw Error('Invalid save');
    const ids = new Set(data.found);
    if (
      !starters.every((id) => ids.has(id)) ||
      [...ids].some((id) => !uses.has(id) || !info[id].recipe.every((x) => ids.has(x)))
    )
      throw Error('Unavailable element or missing ingredient');
    const failed = new Set();
    const max = Math.max(...[...ids].map((id) => info[id].tier));
    const limit = eraByTier[Math.min(max + 1, lastTier)].slots;
    for (const k of data.failed) {
      const parts = k.split('+');
      if (parts.length < 2 || parts.length > limit || !parts.every((id) => ids.has(id)) || key(parts) !== k)
        throw Error('Invalid combination');
      if (!recipes.has(k)) failed.add(k);
    }
    const hints = {};
    for (const [id, n] of Object.entries(data.hints || {})) {
      if (!uses.has(id) || ![1, 2, 3].includes(n)) throw Error('Invalid hint');
      hints[id] = n;
    }
    found = ids;
    highest = max;
    return { found, failed, hints, sound: data.sound !== false, reduced: !!data.reduced };
  }
  return {
    all,
    info,
    starters,
    tiers,
    lastTier,
    tierGroups,
    categories,
    eras,
    eraByTier,
    uses,
    key,
    recipes,
    resolve,
    discover,
    get found() {
      return found;
    },
    get highest() {
      return highest;
    },
    era,
    capacity,
    named,
    spent,
    ready,
    hint,
    nearMiss,
    history,
    restore,
  };
}
if (typeof module !== 'undefined') module.exports = createWorld;
