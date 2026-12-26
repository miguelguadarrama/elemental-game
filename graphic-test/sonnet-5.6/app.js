/* The index page. Frames are drawn once per element and reused; only what is on screen animates. */
(() => {
  'use strict';
  const { N, Grid, hex } = window.EL;
  const FRAMES = 32, LOOP = 2700;
  const DRAW_BUDGET = 8;                             // milliseconds of new drawing allowed per screen refresh
  const $ = s => document.querySelector(s);
  const art = Object.fromEntries(window.ELEMENTS.map(e => [e.id, e]));
  const info = Object.fromEntries(window.CATALOG.map(e => [e.id, e]));
  const list = window.CATALOG.filter(e => art[e.id]).sort((a, b) => a.number - b.number);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const state = { era: 'all', view: 'art', motion: reduced.matches ? 'off' : 'on' };

  /* ---------- frames ---------- */
  const cache = new Map(), live = new Set();
  const keyOf = (id, i, sil) => `${id}:${i}:${sil ? 1 : 0}`;
  function frame(id, i, sil) {
    const key = keyOf(id, i, sil);
    let c = cache.get(key);
    if (c) cache.delete(key);                        // re-inserted below, so it counts as recently used
    else {
      const e = art[id], g = new Grid();
      e.draw(g, i < 0 ? e.still || 0 : i / FRAMES, e.ramps);
      c = document.createElement('canvas'); c.width = c.height = N;
      const x = c.getContext('2d');
      x.putImageData(g.toImageData(x, sil ? hex('#8c96bd') : null), 0, 0);
    }
    cache.set(key, c);
    const limit = Math.max(1500, live.size * FRAMES * 1.25);   // room for all that is on screen; oldest are dropped
    while (cache.size > limit) cache.delete(cache.keys().next().value);
    return c;
  }

  let tick = 0;
  const paint = (c, i) => {
    const f = frame(c.dataset.id, i, c.sil), x = c.getContext('2d');
    x.clearRect(0, 0, N, N);
    x.drawImage(f, 0, 0);
  };
  /* Known frames are copied at once. New ones share a time budget, so a full screen of
   * undrawn elements never stalls the page: the rest keep their last frame for now. */
  let queue = [];
  function advance() {
    const end = performance.now() + DRAW_BUDGET;
    queue = queue.filter(c => {
      if (!live.has(c)) return false;
      if (!cache.has(keyOf(c.dataset.id, tick, false)) && performance.now() > end) return true;
      paint(c, tick); return false;
    });
  }
  const seen = new IntersectionObserver(entries => entries.forEach(o => {
    if (o.isIntersecting) { live.add(o.target); paint(o.target, -1); } else live.delete(o.target);
  }), { rootMargin: '150px' });
  function icon(id, sil = false) {
    const c = document.createElement('canvas');
    c.width = c.height = N; c.dataset.id = id; c.sil = sil; c.setAttribute('aria-hidden', 'true');
    if (art[id]) seen.observe(c); else c.className = 'missing';
    return c;
  }
  const forget = root => root.querySelectorAll('canvas').forEach(c => { seen.unobserve(c); live.delete(c); });

  /* ---------- grid ---------- */
  const node = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const glow = id => { const p = Object.values(art[id].ramps)[0]; return '#' + p[Math.floor(p.length * .6)].toString(16).padStart(6, '0'); };
  const eraOf = tier => window.ERAS.find(e => tier >= e.start && tier <= e.end);
  const shown = () => list.filter(e => state.era === 'all' || eraOf(e.tier).numeral === state.era);

  function refresh() {
    const grid = $('#grid');
    forget(grid); grid.replaceChildren();
    const now = eraOf(shown()[0].tier);
    $('#era').replaceChildren(...state.era === 'all' ? [`${list.length} elements`] : [`Era ${now.numeral} `, node('span', { textContent: '◆' }), ` ${now.name}`]);
    let tier;
    for (const e of shown()) {
      if (e.tier !== tier) {
        tier = e.tier;
        grid.append(node('h2', { textContent: `Tier ${tier}` }, node('small', { textContent: eraOf(tier).name })));
      }
      const tile = node('button', { className: 'tile', onclick: () => inspect(e.id) },
        node('small', { textContent: String(e.number).padStart(3, '0') }), icon(e.id, state.view === 'sil'), node('span', { textContent: e.name }));
      tile.style.setProperty('--glow', state.view === 'sil' ? '#8c96bd' : glow(e.id));
      grid.append(tile);
    }
  }

  /* ---------- detail ---------- */
  const dialog = $('dialog');
  let active;
  function history(id, seenIds = new Set()) {
    for (const x of info[id].recipe) if (!seenIds.has(x)) { history(x, seenIds); seenIds.add(x); }
    return [...seenIds].map(x => info[x]).sort((a, b) => a.tier - b.tier || a.number - b.number);
  }
  function chip(id) {
    const b = node('button', { className: 'chip', disabled: !art[id], onclick: () => inspect(id) }, icon(id), node('span', { textContent: info[id].name }));
    return b;
  }
  function inspect(id) {
    active = id;
    const e = info[id];
    forget(dialog);
    dialog.style.setProperty('--glow', glow(id));
    $('#tier').textContent = `Tier ${e.tier} ◆ ${e.category}`;
    $('#name').textContent = e.name;
    $('#story').textContent = e.story;
    const big = icon(id); big.id = 'large';
    $('#large').replaceWith(big);
    const recipe = $('#recipe');
    recipe.replaceChildren();
    if (!e.recipe.length) recipe.textContent = 'Starting element';
    e.recipe.forEach((x, i) => { if (i) recipe.append('+'); recipe.append(chip(x)); });
    const past = history(id);
    $('#history').hidden = !past.length;
    $('#history summary').textContent = `How we got here (${past.length} earlier)`;
    $('#history ol').replaceChildren(...past.map(p => node('li', {}, node('b', { textContent: p.name }), ' ' + p.story)));
    const all = shown().map(x => x.id);
    $('#position').textContent = `${all.indexOf(id) + 1 || '–'} / ${all.length}`;
    if (!dialog.open) dialog.showModal();
  }
  const step = d => { const all = shown().map(x => x.id); inspect(all[(all.indexOf(active) + d + all.length) % all.length]); };
  $('#previous').onclick = () => step(-1);
  $('#next').onclick = () => step(1);
  $('#close').onclick = () => dialog.close();
  dialog.onclick = ev => { if (ev.target === dialog) dialog.close(); };
  dialog.onkeydown = ev => { if (ev.key === 'ArrowLeft') step(-1); if (ev.key === 'ArrowRight') step(1); };
  dialog.onclose = () => forget(dialog);

  /* ---------- controls and loop ---------- */
  $('[data-key=era]').append(...window.ERAS.map(e => node('button', { value: e.numeral, title: `${e.name}, tiers ${e.start} to ${e.end}` }, node('b', { textContent: e.numeral }), node('span', { textContent: e.name }))));
  function press() {
    document.querySelectorAll('[data-key] button').forEach(b => b.setAttribute('aria-pressed', state[b.parentElement.dataset.key] === b.value));
  }
  document.querySelectorAll('[data-key]').forEach(group => group.onclick = ev => {
    const b = ev.target.closest('button'); if (!b) return;
    state[group.dataset.key] = b.value; press(); refresh();
  });

  const scene = $('#scene');
  let sceneAt = -1e9;
  function loop(now) {
    if (state.motion === 'on') {
      const n = Math.floor(now % LOOP / LOOP * FRAMES);
      if (n !== tick) {
        tick = n;                                                               // those skipped last time go first
        queue = [...new Set([...queue, ...live])].filter(c => !c.sil);
      }
      advance();
      if (now - sceneAt > 80 && scrollY < scene.clientHeight) { paintScene(scene, now / 1000); sceneAt = now; }
    }
    requestAnimationFrame(loop);
  }
  new ResizeObserver(() => paintScene(scene, performance.now() / 1000)).observe(scene);

  const hash = new URLSearchParams(location.hash.slice(1));       // e.g. #open=volcano, #era=IV or #view=sil
  for (const [k, v] of hash) if (k in state) state[k] = v;
  if (state.era !== 'all' && !window.ERAS.some(e => e.numeral === state.era)) state.era = 'all';
  press(); refresh(); requestAnimationFrame(loop);
  if (art[hash.get('open')]) inspect(hash.get('open'));
})();
