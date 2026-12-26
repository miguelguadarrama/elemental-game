/* The index page. Frames are drawn once per element and reused; only what is on screen animates. */
(() => {
  'use strict';
  const { N, Grid, hex } = window.EL;
  const FRAMES = 32, LOOP = 2700;
  const CACHE_LIMIT = 2000;                          // frames kept (about 18 MB), enough for every element at once; oldest are dropped
  const $ = s => document.querySelector(s);
  const art = Object.fromEntries(window.ELEMENTS.map(e => [e.id, e]));
  const info = Object.fromEntries(window.CATALOG.map(e => [e.id, e]));
  const list = window.CATALOG.filter(e => art[e.id]).sort((a, b) => a.number - b.number);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const state = { tier: 'all', view: 'art', motion: reduced.matches ? 'off' : 'on' };

  /* ---------- frames ---------- */
  const cache = new Map();
  function frame(id, i, sil) {
    const key = `${id}:${i}:${sil ? 1 : 0}`;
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
    if (cache.size > CACHE_LIMIT) cache.delete(cache.keys().next().value);
    return c;
  }

  let tick = 0;
  const live = new Set();
  const paint = c => {
    const x = c.getContext('2d');
    x.clearRect(0, 0, N, N);
    x.drawImage(frame(c.dataset.id, state.motion === 'on' && !c.sil ? tick : -1, c.sil), 0, 0);
  };
  const seen = new IntersectionObserver(entries => entries.forEach(o => {
    if (o.isIntersecting) { live.add(o.target); paint(o.target); } else live.delete(o.target);
  }));
  function icon(id, sil = false) {
    const c = document.createElement('canvas');
    c.width = c.height = N; c.dataset.id = id; c.sil = sil; c.setAttribute('aria-hidden', 'true');
    if (art[id]) { paint(c); seen.observe(c); }
    else { c.className = 'missing'; }
    return c;
  }
  const forget = root => root.querySelectorAll('canvas').forEach(c => { seen.unobserve(c); live.delete(c); });

  /* ---------- grid ---------- */
  const node = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const glow = id => { const p = Object.values(art[id].ramps)[0]; return '#' + p[Math.floor(p.length * .6)].toString(16).padStart(6, '0'); };
  const shown = () => list.filter(e => state.tier === 'all' || (state.tier === 'later' ? e.tier > 3 : e.tier === +state.tier));

  function refresh() {
    const grid = $('#grid');
    forget(grid); grid.replaceChildren();
    for (const e of shown()) {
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
      if (n !== tick) { tick = n; live.forEach(c => { if (!c.sil) paint(c); }); }
      if (now - sceneAt > 80 && scrollY < scene.clientHeight) { paintScene(scene, now / 1000); sceneAt = now; }
    }
    requestAnimationFrame(loop);
  }
  new ResizeObserver(() => paintScene(scene, performance.now() / 1000)).observe(scene);
  $('#count').textContent = list.length;
  press(); refresh(); requestAnimationFrame(loop);

  const hash = new URLSearchParams(location.hash.slice(1));       // e.g. #open=volcano or #view=sil
  for (const [k, v] of hash) if (k in state) state[k] = v;
  if (hash.size) { press(); refresh(); }
  if (art[hash.get('open')]) inspect(hash.get('open'));
})();
