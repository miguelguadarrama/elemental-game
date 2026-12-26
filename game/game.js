(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const { sprite, color, icon, paint } = Art;
  const all = CATALOG.filter((e) => e.tier <= 2);
  const info = Object.fromEntries(all.map((e) => [e.id, e]));
  const starters = all.filter((e) => !e.tier).map((e) => e.id);
  const key = (ids) => [...ids].sort().join('+');
  const recipes = new Map(all.filter((e) => e.tier).map((e) => [key(e.recipe), e.id]));
  const names = (ids) => ids.map((id) => info[id].name).join(' + ');
  const saveKey = 'elemental.primordial.v1';
  const scene = landscape($('#world')),
    dialog = $('#panel'),
    inventory = $('#inventory');
  const slots = [...document.querySelectorAll('.slot')];
  let found = new Set(starters),
    failed = new Set(),
    hints = {},
    sound = true;
  let reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let time = 0,
    lastScene = -Infinity,
    phase = 'play',
    pair = [],
    selected = 0,
    target = null,
    elapsed = 0;
  let result,
    fresh,
    toastEnd = 0,
    dragging = null;
  const named = (e) => !e.tier || all.some((x) => x.tier === e.tier - 1 && found.has(x.id));
  const spent = (id) => !all.some((e) => !found.has(e.id) && e.recipe.includes(id));
  const ready = (e) => !found.has(e.id) && e.recipe.every((id) => found.has(id));
  const motionTime = () => (reduced ? -1 : time);
  const refresh = () => paint(motionTime(), true);
  const play = (name) => {
    if (sound) Sound.play(name);
  };
  function toast(message) {
    $('#toast').textContent = message;
    $('#toast').hidden = false;
    toastEnd = time + 2600;
  }
  function snapshot() {
    return { version: 1, found: [...found], failed: [...failed], hints, sound, reduced };
  }
  function restore(data) {
    if (data.version !== 1 || !Array.isArray(data.found) || !Array.isArray(data.failed)) throw Error();
    const ids = new Set(data.found);
    if (
      !starters.every((id) => ids.has(id)) ||
      [...ids].some((id) => !all.some((e) => e.id === id && e.recipe.every((x) => ids.has(x))))
    )
      throw Error();
    for (const k of data.failed) {
      const parts = k.split('+');
      if (parts.length !== 2 || !parts.every((id) => ids.has(id)) || key(parts) !== k || recipes.has(k))
        throw Error();
    }
    const levels = {};
    for (const [id, n] of Object.entries(data.hints || {})) {
      if (!all.some((e) => e.id === id) || ![1, 2, 3].includes(n)) throw Error();
      levels[id] = n;
    }
    found = ids;
    failed = new Set(data.failed);
    hints = levels;
    sound = data.sound !== false;
    reduced = !!data.reduced;
  }
  function save() {
    try {
      localStorage.setItem(saveKey, JSON.stringify(snapshot()));
    } catch {
      toast('Storage unavailable. Export your progress in Settings.');
    }
  }
  try {
    const stored = localStorage.getItem(saveKey);
    if (stored) restore(JSON.parse(stored));
  } catch {
    toast('Could not load local progress.');
  }
  document.addEventListener('pointerdown', () => Sound.enable(sound), { capture: true });
  document.addEventListener('keydown', () => Sound.enable(sound), { capture: true });
  function preferences() {
    document.body.classList.toggle('still', reduced);
    $('#sound').innerHTML = icon(sound ? 'sound' : 'mute');
    $('#sound').title = sound ? 'Mute sound' : 'Enable sound';
    $('#sound').ariaLabel = $('#sound').title;
    lastScene = -Infinity;
    refresh();
  }
  function toggleSound() {
    sound = !sound;
    Sound.enable(sound);
    play('tap');
    preferences();
    save();
  }
  $('#sound').onclick = toggleSound;

  function filters() {
    return (
      '<select aria-label="Category"><option value="">All categories</option><option>Matter</option><option>Sky</option><option>Life</option></select>' +
      '<select aria-label="Discovery status"><option value="">All elements</option><option>Discovered</option><option>Undiscovered</option></select>'
    );
  }
  function tiles(query, container, index = false) {
    const [cat, status] = [...container.querySelectorAll('select')].map((el) => el.value);
    const list = all.filter(
      (e) =>
        (!cat || e.category === cat) &&
        (!status || found.has(e.id) === (status === 'Discovered')) &&
        (!query || (named(e) && e.name.toLowerCase().includes(query.toLowerCase()))),
    );
    return (
      [0, 1, 2]
        .map((t) => {
          const group = list.filter((e) => e.tier === t);
          if (!group.length) return '';
          const n = group.filter((e) => found.has(e.id)).length;
          return `<details open data-tier="${t}"><summary class="tier">Tier ${t}<i></i><small>${n === group.length ? icon('check') : n + ' / ' + group.length}</small>${icon('down')}</summary>
        <div class="grid ${t === 0 && !index ? 'origins' : ''}">${group
          .map((e) => {
            const id = e.id,
              locked = !found.has(id),
              label = named(e) ? e.name : '???';
            const meta = index
              ? `<small>${icon(e.category)} ${e.category} · ${e.tier ? '2 inputs' : 'Origin'}</small>`
              : '';
            return `<button class="tile ${locked ? 'locked' : ''}" data-id="${id}" style="--glow:${locked ? '#9296bc' : color(id)}">${sprite(id, locked)}<span>${label}</span>${meta}</button>`;
          })
          .join('')}</div></details>`;
        })
        .join('') || '<p class="empty">No elements match.</p>'
    );
  }
  function updateInventory(reveal) {
    const closed = [...inventory.querySelectorAll('details:not([open])')].map((d) => +d.dataset.tier);
    $('#count').innerHTML = '<b>' + found.size + '</b> / ' + all.length;
    $('#progress div').style.width = (100 * found.size) / all.length + '%';
    inventory.innerHTML = tiles($('#search').value.trim(), $('#options'));
    inventory.querySelectorAll('details').forEach((d) => {
      if (closed.includes(+d.dataset.tier) && info[reveal]?.tier !== +d.dataset.tier) d.open = false;
      d.ontoggle = refresh;
    });
    mark();
    refresh();
  }
  function mark() {
    for (const tile of inventory.querySelectorAll('.tile:not(.locked)')) {
      const id = tile.dataset.id,
        k = key([pair[0], id]),
        known = found.has(recipes.get(k)),
        tried = failed.has(k);
      tile.classList.toggle('tried', tried);
      tile.classList.toggle('known', known);
      tile.classList.toggle('spent', !pair.length && spent(id));
      tile.title = tried
        ? 'Tried together'
        : known
          ? 'Already made ' + info[recipes.get(k)].name
          : !pair.length && spent(id)
            ? 'All uses discovered'
            : '';
    }
  }
  $('#options').innerHTML = filters();
  $('#filter').onclick = () => {
    const options = $('#options');
    options.hidden = !options.hidden;
    $('#filter').setAttribute('aria-expanded', String(!options.hidden));
    if (options.hidden) options.querySelectorAll('select').forEach((s) => (s.selectedIndex = 0));
    updateInventory();
    play('tap');
  };
  $('#options').onchange = $('#search').oninput = () => updateInventory();
  function clearFilters() {
    $('#search').value = '';
    $('#options')
      .querySelectorAll('select')
      .forEach((s) => (s.selectedIndex = 0));
  }
  function drawer(open) {
    document.body.classList.toggle('drawer', open);
    $('#handle').setAttribute('aria-expanded', String(open));
    $('#handle').ariaLabel = open ? 'Collapse inventory' : 'Expand inventory';
    lastScene = -Infinity;
    refresh();
  }

  // Cardinal jewels, orbiting pixels and a hollow centre around each ingredient.
  const rim = `<svg class="rim" viewBox="0 0 120 120" aria-hidden="true">${[0, 90, 180, 270]
    .map(
      (a) =>
        `<g transform="rotate(${a} 60 60)"><path d="M35 11Q60 -1 85 11" fill="none" stroke="#ffcd71" stroke-width=".8"/>
    <path d="M60 0L66 7.5L60 15L54 7.5Z" fill="#271b3d" stroke="#ffda8b"/><path d="M60 3L63 7.5L60 12L57 7.5Z" fill="#ffe3a0"/></g>`,
    )
    .join('')}</svg>
    <svg class="dust" viewBox="0 0 100 100" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => {
      const a = i * 7,
        r = 30 + EL.hash(i) * 17;
      return `<rect x="${50 + Math.sin(a) * r}" y="${50 + Math.cos(a) * r}" width="1.5" height="1.5" fill="#ffdf98" opacity="${0.2 + EL.hash(i, 5) * 0.7}"/>`;
    }).join('')}</svg>`;
  function renderSlots() {
    slots.forEach((s, i) => {
      const id = pair.length === 1 && selected === i ? pair[0] : pair.length === 2 ? pair[i] : null;
      s.classList.toggle('filled', !!id);
      s.classList.toggle('target', target === i);
      s.style.setProperty('--glow', id ? color(id) : '');
      s.ariaLabel = id ? 'Remove ' + info[id].name : 'Choose ' + (i ? 'right' : 'left') + ' ingredient';
      s.innerHTML =
        rim +
        (id
          ? sprite(id) + '<b>' + info[id].name + '</b>'
          : '<svg class="plus" viewBox="0 0 24 24"><path d="M10 2H14V10H22V14H14V22H10V14H2V10H10Z" fill="currentColor"/></svg>');
    });
    $('#prompt').textContent =
      pair.length === 2
        ? 'Combining…'
        : pair.length
          ? 'Choose another element'
          : found.size === all.length
            ? 'All 26 elements discovered!'
            : 'Choose two elements to combine';
    mark();
    refresh();
  }
  slots.forEach(
    (s, i) =>
      (s.onclick = () => {
        if (phase !== 'play') return;
        if (pair.length && selected === i) {
          pair = [];
          target = null;
        } else {
          target = target === i ? null : i;
          clearFilters();
          updateInventory();
          inventory.scrollTop = 0;
        }
        play('tap');
        renderSlots();
      }),
  );
  function choose(id, where = target) {
    if (phase === 'outcome') resetPair();
    if (phase !== 'play' || !found.has(id)) return;
    drawer(false);
    $('#search').blur();
    target = null;
    if (!pair.length || where === selected) {
      selected = where ?? 0;
      pair = [id];
      play('place');
      if ($('#search').value || $('#options select:last-child').value === 'Undiscovered') {
        clearFilters();
        updateInventory();
      }
      renderSlots();
      return;
    }
    pair = selected ? [id, pair[0]] : [pair[0], id];
    result = recipes.get(key(pair));
    fresh = !!result && !found.has(result);
    phase = 'merge';
    elapsed = 0;
    play('merge');
    renderSlots();
    particles(outcome, 32);
  }
  inventory.onclick = (ev) => {
    const b = ev.target.closest('.tile');
    if (phase === 'outcome') resetPair();
    if (!b || phase !== 'play') return;
    if (found.has(b.dataset.id)) choose(b.dataset.id);
    else inspect(b.dataset.id);
  };

  // Fusion uses the same clock as the world, including the Playwright step hook.
  const reveal = $('#reveal'),
    outcome = $('#outcome'),
    stage = $('#stage');
  let flight, startRect, endRect;
  function ghost(id) {
    document.body.insertAdjacentHTML('beforeend', sprite(id));
    const c = document.body.lastElementChild;
    c.className = 'ghost';
    c.style.setProperty('--glow', color(id));
    refresh();
    return c;
  }
  function particles(parent, count) {
    if (reduced) return;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('i');
      if (i % 2) dot.style.background = 'var(--glow)';
      parent.append(dot);
    }
  }
  function burst(parent, u, radius) {
    parent.querySelectorAll('i').forEach((dot, i) => {
      const angle = i * 2.4,
        r = radius * (0.25 + 0.75 * EL.hash(i, 30)) * (1 - (1 - u) ** 3);
      dot.style.transform =
        'translate(' +
        r * Math.cos(angle) +
        'px,' +
        (r * Math.sin(angle) + u * u * 40) +
        'px) scale(' +
        (2 - u * 2) +
        ')';
      dot.style.opacity = 1 - u;
    });
  }
  function spiral(u, w) {
    const angle = EL.smooth(0, 1, u) * Math.PI * 1.52;
    return { x: w * 0.925 * Math.cos(angle) * (1 - u * u), y: w * 0.65 * Math.sin(angle) * (1 - u) };
  }
  function resolve() {
    outcome.replaceChildren();
    phase = 'outcome';
    elapsed = 0;
    $('#pair').classList.add('vanish');
    $('#prompt').textContent = '';
    if (fresh) {
      found.add(result);
      save();
      phase = 'reveal';
      play('burst');
      const e = info[result];
      const title = found.size === all.length ? 'All 26 elements discovered!' : 'New discovery';
      reveal.style.setProperty('--glow', color(result));
      reveal.innerHTML = `<div class="eyebrow">✦ &nbsp; ${title} &nbsp; ✦</div>${sprite(result)}
        <h2>${e.name}</h2><p>${e.story}</p><p>Tier ${e.tier} · ${found.size} / ${all.length}</p>`;
      reveal.hidden = false;
      particles(reveal, 56);
      $('main').inert = true;
      $('header').inert = true;
      clearFilters();
      updateInventory(result);
      const card = inventory.querySelector('[data-id="' + result + '"]');
      card.scrollIntoView({ block: 'nearest' });
      lastScene = -Infinity;
    } else if (result) {
      play('known');
      outcome.style.setProperty('--glow', color(result));
      outcome.innerHTML = sprite(result);
      $('#prompt').textContent = info[result].name + ' · Already discovered';
      particles(outcome, 18);
    } else {
      play('fizzle');
      const k = key(pair);
      $('#prompt').textContent = failed.has(k) ? 'Already tried this pair' : 'Nothing happened. Try another pair.';
      failed.add(k);
      save();
      outcome.style.setProperty('--glow', '#eeab98');
      particles(outcome, 24);
    }
    refresh();
  }
  function collect() {
    startRect = reveal.querySelector('canvas').getBoundingClientRect();
    endRect = inventory.querySelector('[data-id="' + result + '"] canvas').getBoundingClientRect();
    reveal.hidden = true;
    reveal.replaceChildren();
    if (reduced) {
      resetPair();
      return;
    }
    flight = ghost(result);
    phase = 'flight';
    elapsed = 0;
    moveFlight(0);
  }
  function moveFlight(u) {
    const lerp = (a, b) => EL.mix(a, b, EL.smooth(0, 1, u));
    const x = lerp(startRect.x + startRect.width / 2, endRect.x + endRect.width / 2);
    const y =
      lerp(startRect.y + startRect.height / 2, endRect.y + endRect.height / 2) - Math.sin(u * Math.PI) * 90;
    Object.assign(flight.style, {
      left: x + 'px',
      top: y + 'px',
      width: lerp(startRect.width, endRect.width) + 'px',
    });
  }
  function resetPair() {
    $('main').inert = false;
    $('header').inert = false;
    if (fresh) inventory.querySelector('[data-id="' + result + '"]')?.classList.add('flash');
    flight?.remove();
    flight = null;
    phase = 'play';
    pair = [];
    fresh = false;
    result = null;
    target = null;
    $('#pair').classList.remove('vanish');
    for (const el of [...slots, $('.link')]) el.style.cssText = '';
    outcome.replaceChildren();
    renderSlots();
  }
  function animateFusion(ms) {
    elapsed += ms;
    if (phase === 'merge') {
      const u = Math.min(1, elapsed / (reduced ? 100 : 680));
      if (!reduced) {
        const w = slots[0].offsetWidth;
        const point = spiral(u, w);
        outcome.querySelectorAll('i').forEach((dot, i) => {
          const side = i % 2,
            sign = side ? 1 : -1,
            age = i / 32;
          const { x, y } = spiral(Math.max(0, u - age * 0.29), w);
          dot.style.background = color(pair[side]);
          dot.style.opacity = Math.min(u * 5, 1) * (1 - age);
          dot.style.transform = 'translate(' + sign * x + 'px,' + -sign * y + 'px) scale(' + (2 - 1.6 * age) + ')';
        });
        slots.forEach((s, i) => {
          const dx = w * 0.925 - point.x,
            dy = point.y;
          const sign = i ? -1 : 1;
          s.style.transform = `translate(${sign * dx}px,${sign * dy}px) scale(${1 - u * u * 0.9})`;
          s.style.filter = 'brightness(' + (1 + u * u * 2) + ')';
        });
        $('.link').style.opacity = 1 - u;
      }
      if (u >= 1) resolve();
    } else if (phase === 'outcome') {
      burst(outcome, Math.min(1, elapsed / 750), result ? 160 : 90);
      if (elapsed >= 1050) resetPair();
    } else if (phase === 'reveal') {
      burst(reveal, Math.min(1, elapsed / 1350), Math.min(440, innerWidth * 0.6));
      if (elapsed >= (found.size === all.length ? 3500 : 1850)) collect();
    } else if (phase === 'flight') {
      moveFlight(Math.min(1, elapsed / 450));
      if (elapsed >= 450) resetPair();
    }
  }
  reveal.onclick = collect;
  // Pointer capture keeps a dragged sprite under the pointer outside its card.
  let suppressClick = false;
  inventory.addEventListener(
    'click',
    (e) => {
      if (suppressClick) {
        e.stopImmediatePropagation();
        suppressClick = false;
      }
    },
    true,
  );
  inventory.onpointerdown = (e) => {
    suppressClick = false;
    const tile = e.target.closest('.tile:not(.locked)');
    if (!tile || e.button !== 0 || !e.isPrimary || phase !== 'play') return;
    dragging = { tile, id: tile.dataset.id, x: e.clientX, y: e.clientY, pointer: e.pointerId };
  };
  function hoverAt(e) {
    return document.elementFromPoint(e.clientX, e.clientY)?.closest('.tile:not(.locked),.slot,#stage');
  }
  document.addEventListener('pointermove', (e) => {
    const d = dragging;
    if (!d || e.pointerId !== d.pointer) return;
    if (!d.el) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 7) return;
      d.tile.setPointerCapture(e.pointerId);
      d.el = ghost(d.id);
      document.body.classList.add('dragging');
    }
    d.el.style.left = e.clientX + 'px';
    d.el.style.top = e.clientY + 'px';
    d.hover?.classList.remove('over');
    d.hover = hoverAt(e);
    d.hover?.classList.add('over');
  });
  function drop(e) {
    const d = dragging;
    if (!d || e.pointerId !== d.pointer) return;
    dragging = null;
    if (!d.el) return;
    d.el.remove();
    d.hover?.classList.remove('over');
    document.body.classList.remove('dragging');
    suppressClick = true;
    if (e.type === 'pointercancel') return;
    const b = hoverAt(e);
    if (!b) return;
    if (b.dataset.id && b !== d.tile) {
      pair = [];
      choose(d.id, 0);
      choose(b.dataset.id, 1);
    } else if (slots.includes(b)) {
      choose(d.id, pair.length ? 1 - selected : slots.indexOf(b));
    } else if (b === stage) choose(d.id);
  }
  document.addEventListener('pointerup', drop);
  document.addEventListener('pointercancel', drop);
  let handleY = 0,
    swiped = false;
  $('#handle').onpointerdown = (e) => {
    swiped = false;
    handleY = e.clientY;
    $('#handle').setPointerCapture(e.pointerId);
  };
  $('#handle').onpointerup = (e) => {
    if (Math.abs(e.clientY - handleY) > 12) {
      drawer(e.clientY < handleY);
      swiped = true;
    }
  };

  $('#handle').onclick = (e) => {
    if (!swiped || !e.detail) drawer(!document.body.classList.contains('drawer'));
    swiped = false;
  };

  const riddles = {
    dust: 'I dance in a sunbeam and settle on a shelf.',
    energy: 'You cannot hold me, but every moving thing needs me.',
    lava: 'A river of rock that glows in the dark.',
    mist: 'I hide the valley without making a sound.',
    mountain: 'I grow where two great plates meet.',
    mud: 'I keep a footprint until the next rain.',
    sea: 'A thousand rivers end in me.',
    steam: 'I whistle from a kettle when it gets too hot.',
    wind: 'I bend the branches, but you never see me.',
    clay: 'The finest grains settle. A potter takes the rest.',
    cloud: 'A veil that floats far above your head.',
    heat: 'I pass from a kettle to your fingertips.',
    'hot-spring': 'I bubble from below, warm even in winter.',
    island: 'Born in an eruption, surrounded by blue.',
    lake: 'I mirror the peaks that hold me in place.',
    life: 'Something stirs in the ancient ocean.',
    light: 'I race from a flame to your eyes.',
    salt: 'When the tide dries, my white crystals remain.',
    snow: 'A winter blanket on high peaks.',
    stone: 'Once molten, now cool and still.',
    volcano: 'My summit breathes smoke and sometimes fire.',
    wave: 'I roll toward the shore without ever walking.',
  };
  const stack = [];
  let replay = null;
  function panel(title, content, kind = '') {
    if (phase === 'outcome') resetPair();
    if (phase !== 'play') return false;
    if (dialog.open) {
      stack.push({
        article: dialog.firstElementChild,
        kind: dialog.className,
        scroll: dialog.scrollTop,
        focus: document.activeElement,
      });
    }
    replay = null;
    dialog.className = kind;
    dialog.innerHTML = `<article><div class="bar">
      ${stack.length ? '<button id="back" aria-label="Back">' + icon('back') + '</button>' : ''}
      <h2 id="title">${title}</h2><button id="close" aria-label="Close">${icon('close')}</button>
      </div>${content}</article>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    $('#close').onclick = () => dialog.close();
    if ($('#back')) $('#back').onclick = back;
    $('#close').focus({ preventScroll: true });
    play('tap');
    refresh();
    return true;
  }
  function back() {
    if (!stack.length) {
      dialog.close();
      return;
    }
    replay = null;
    const page = stack.pop();
    dialog.className = page.kind;
    dialog.replaceChildren(page.article);
    dialog.scrollTop = page.scroll;
    page.focus?.focus({ preventScroll: true });
    refresh();
  }
  dialog.oncancel = (e) => {
    e.preventDefault();
    back();
  };
  dialog.onclose = () => {
    stack.length = 0;
    replay = null;
    dialog.replaceChildren();
    refresh();
  };
  dialog.onclick = (e) => {
    if (e.target === dialog) {
      dialog.close();
      return;
    }
    const b = e.target.closest('[data-detail]');
    if (b) inspect(b.dataset.detail);
  };
  $('#index').onclick = () => {
    if (
      !panel(
        'Element index',
        `<div class="indexbody"><div class="caption">Era I · Primordial &nbsp; / &nbsp; ${found.size} of ${all.length} discovered</div>
      <div class="tools"><label>${icon('search')}<input type="search" id="lookup" aria-label="Search index" placeholder="Search index"></label></div>
      <div id="refine">${filters()}</div><div id="entries"></div></div>`,
        'index',
      )
    )
      return;
    function show() {
      $('#entries').innerHTML = tiles($('#lookup').value.trim(), $('#refine'), true);
      $('#entries')
        .querySelectorAll('details')
        .forEach((d) => (d.ontoggle = refresh));
      refresh();
    }
    $('#lookup').oninput = $('#refine').onchange = show;
    $('#entries').onclick = (e) => {
      const b = e.target.closest('.tile');
      if (b) inspect(b.dataset.id);
    };
    show();
  };
  const chip = (id) => `<button class="chip" data-detail="${id}">${sprite(id)}${info[id].name}</button>`;
  const meta = (e) =>
    `<div class="meta">Tier ${e.tier} &nbsp; · &nbsp; ${icon(e.category)} ${e.category}${e.tier ? ' &nbsp; · &nbsp; 2 ingredients' : ''}</div>`;
  function clue(e) {
    const level = hints[e.id] || 0;
    const [a, b] = e.recipe;
    const text = [
      '',
      'One ingredient belongs to ' + info[a].category + '.',
      'One ingredient is ' + info[a].name + '.',
      names([a, b]),
    ][level];
    $('#clue').innerHTML =
      (text ? '<p>' + text + '</p>' : '') +
      (level < 3
        ? '<button class="action gold" id="clueButton">' +
          icon('bulb') +
          ['Hint', 'Reveal one ingredient', 'Reveal both ingredients'][level] +
          '</button>'
        : '');
    if (level < 3)
      $('#clueButton').onclick = () => {
        hints[e.id] = level + 1;
        save();
        play('tap');
        clue(e);
      };
  }
  function history(id, highlights = false) {
    const chain = new Set();
    function visit(item) {
      if (chain.has(item.id)) return;
      chain.add(item.id);
      const inputs = item.recipe.map((x) => info[x]);
      if (highlights && inputs.length) visit(inputs.sort((a, b) => b.tier - a.tier)[0]);
      else inputs.forEach(visit);
    }
    visit(info[id]);
    return all.filter((e) => chain.has(e.id));
  }
  function inspect(id) {
    const e = info[id],
      known = found.has(id),
      visible = named(e);
    const preview = `<div class="preview" style="--glow:${known ? color(id) : '#8985c4'}">${sprite(id, !known)}${meta(e)}</div>`;
    if (!known) {
      const copy = visible ? riddles[id] : 'Discover a tier ' + (e.tier - 1) + ' element to reveal this name.';
      if (
        panel(visible ? e.name : 'Undiscovered', preview + '<p>' + copy + '</p><div id="clue"></div>', 'detail') &&
        visible
      )
        clue(e);
      return;
    }
    const children = all.filter((x) => x.recipe.includes(id) && found.has(x.id));
    const full = history(id);
    if (
      !panel(
        e.name,
        preview +
          `<p>${e.story}</p>
      <div class="chips">${e.tier ? e.recipe.map(chip).join(' + ') : 'Starting element'}</div>
      <button class="action gold" id="use">Use ${e.name}</button>
      ${e.tier ? `<section class="story"><h3>Story</h3><div class="actions"><button class="action" id="chain">Full story</button><button class="action" id="replay">Replay</button><button class="action" id="tree">Family tree</button></div><div id="steps"></div></section>` : ''}
      ${children.length ? '<h3>Further discoveries</h3><div class="chips">' + children.map((x) => chip(x.id)).join('') + '</div>' : ''}`,
        'detail',
      )
    )
      return;
    $('#use').onclick = () => {
      dialog.close();
      choose(id);
    };
    if (!e.tier) return;
    let expanded = false;
    function showSteps() {
      const list = expanded ? full : history(id, true);
      $('#steps').innerHTML = list
        .map(
          (x) => `<button class="step" data-detail="${x.id}">${sprite(x.id)}
        <span><b>${x.name}</b>${x.tier ? ' · ' + names(x.recipe) : ''}<br>${x.story}</span></button>`,
        )
        .join('');
      $('#chain').textContent = expanded ? 'Highlights' : 'Full story (' + full.length + ')';
      refresh();
    }
    $('#chain').onclick = () => {
      expanded = !expanded;
      showSteps();
    };
    $('#replay').onclick = () => {
      panel(
        'Story of ' + e.name,
        '<div id="playing"></div><button class="action" id="skip">Skip</button>',
        'detail',
      );
      $('#skip').onclick = back;
      replay = { full, start: time, step: -1 };
      updateReplay();
    };
    $('#tree').onclick = () => starMap(full, id);
    showSteps();
  }
  function updateReplay() {
    const index = Math.floor((time - replay.start) / 1850);
    if (index === replay.step) return;
    const e = replay.full[index];
    if (!e) {
      back();
      return;
    }
    replay.step = index;
    $('#playing').innerHTML = `<div class="eyebrow">Step ${index + 1} of ${replay.full.length}</div>
      <div class="preview" style="--glow:${color(e.id)}">${sprite(e.id)}</div>
      <h2>${e.name}</h2><p>${e.story}</p><div class="chips">${names(e.recipe) || 'Starting element'}</div>`;
    play('known');
    refresh();
  }
  $('#hint').onclick = () => {
    const possible = all.filter(ready);
    const next = possible.find((e) => pair.length && e.recipe.includes(pair[0])) || possible[0];
    if (next) inspect(next.id);
    else
      panel(
        'All elements discovered',
        '<p>You found all 26 elements through tier 2. Explore your discoveries in the star map.</p>',
        'detail',
      );
  };

  // Build a tiered graph from discovered recipes only. Every node links to its story.
  function starMap(list, focus = '') {
    if (
      !panel(
        focus ? 'Family tree' : 'Star map',
        `
      <div class="mapViewport"><div id="graph"></div></div>
      <div class="zoom"><button class="square" id="minus" aria-label="Zoom out">−</button>
      <span id="scale"></span><button class="square" id="plus" aria-label="Zoom in">+</button></div>`,
        'map',
      )
    )
      return;
    const graph = $('#graph'),
      positions = new Map();
    const tiers = [0, 1, 2].map((t) => list.filter((e) => e.tier === t)).filter((g) => g.length);
    const width = Math.max(380, ...tiers.map((g) => g.length * 102)),
      height = Math.max(310, tiers.length * 180);
    // Place siblings close to their ingredients to reduce crossed links.
    const centre = (e) => e.recipe.reduce((total, id) => total + positions.get(id).x, 0) / e.recipe.length;
    tiers.forEach((g, j) => {
      if (j) g.sort((a, b) => centre(a) - centre(b));
      g.forEach((e, i) =>
        positions.set(e.id, { x: ((i + 0.5) * width) / g.length, y: ((j + 0.5) * height) / tiers.length }),
      );
    });
    let lines = '',
      buttons = '';
    for (const e of list) {
      const { x, y } = positions.get(e.id);
      for (const id of new Set(e.recipe)) {
        const p = positions.get(id);
        lines += `<path data-from="${id}" data-to="${e.id}" d="M${p.x} ${p.y} C${p.x} ${(p.y + y) / 2} ${x} ${(p.y + y) / 2} ${x} ${y}" />`;
      }
      buttons += `<button class="node" data-detail="${e.id}" style="--glow:${color(e.id)};left:${x}px;top:${y}px">${sprite(e.id)}${e.name}</button>`;
    }
    graph.style.width = width + 'px';
    graph.style.height = height + 'px';
    graph.innerHTML = `<svg viewBox="0 0 ${width} ${height}">${lines}</svg>${buttons}`;
    const view = $('.mapViewport');
    let scale = Math.max(0.55, Math.min(1, view.clientWidth / width, view.clientHeight / height));
    function zoom(delta) {
      scale = EL.clamp(scale + delta, 0.25, 2);
      graph.style.zoom = scale;
      $('#scale').textContent = Math.round(scale * 100) + '%';
      refresh();
    }
    function highlight(e) {
      const id = e.target.closest('.node')?.dataset.detail;
      graph
        .querySelectorAll('path')
        .forEach((p) => p.classList.toggle('lit', !!id && [p.dataset.from, p.dataset.to].includes(id)));
    }
    graph.onpointerover = graph.onfocusin = highlight;
    graph.onpointerleave = highlight;
    $('#minus').onclick = () => zoom(-0.15);
    $('#plus').onclick = () => zoom(0.15);
    zoom(0);
  }
  $('#map').onclick = () => starMap(all.filter((e) => found.has(e.id)));

  function fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen)
      document.documentElement.requestFullscreen().catch(() => toast('Fullscreen unavailable'));
    else document.body.classList.toggle('immersive');
  }
  $('#expand').onclick = fullscreen;
  document.addEventListener('keydown', (e) => {
    if (dialog.open || e.target.matches('input,select') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.toLowerCase() === 'f') fullscreen();
    if (phase === 'reveal' && ['Escape', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      collect();
      return;
    }
    if (e.key === 'Escape' && phase === 'play') {
      pair = [];
      target = null;
      drawer(false);
      renderSlots();
      document.body.classList.remove('immersive');
    }
  });
  $('#settings').onclick = () => {
    if (
      !panel(
        'Settings',
        `<div class="prefs">
      <label>Sound effects<input type="checkbox" id="audio" ${sound ? 'checked' : ''}></label>
      <label>Reduced motion<input type="checkbox" id="motion" ${reduced ? 'checked' : ''}></label>
      <h3>Progress</h3><p>Progress saves in this browser. Export a copy to continue on another device.</p>
      <div class="actions"><button class="action" id="export">Export save</button><button class="action" id="load">Import save</button></div>
      <button class="action" id="restart">Start over</button>
      <h3>How to play</h3>
      <p>Tap or drag two elements together. You can use an element twice. Tap a filled slot to clear it.</p>
      <p>Choose a silhouette for clues. A dimmed element has no new uses. With one ingredient selected, ✓ marks a known result and × marks a failed pair.</p>
      <p>Open the index for stories and recipes. Press F for fullscreen and Esc to clear a slot or go back.</p>
      </div>`,
      )
    )
      return;
    $('#audio').onchange = toggleSound;
    $('#motion').onchange = (e) => {
      reduced = e.target.checked;
      preferences();
      save();
    };
    $('#export').onclick = () => {
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(snapshot(), null, 2)], { type: 'application/json' }),
      );
      const a = document.createElement('a');
      a.href = url;
      a.download = 'elemental-save.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    $('#load').onclick = () => $('#import').click();
    $('#restart').onclick = () => replaceSave({ version: 1, found: starters, failed: [], sound, reduced }, true);
  };
  function replaceSave(data, reset = false) {
    panel(
      reset ? 'Start over?' : 'Import progress?',
      `<p>This replaces your current progress on this device.</p>
      <div class="actions"><button class="action" id="cancel">Cancel</button><button class="action gold" id="confirm">${reset ? 'Start over' : 'Import'}</button></div><p id="error" role="alert"></p>`,
      'detail',
    );
    $('#cancel').onclick = back;
    $('#confirm').onclick = () => {
      try {
        restore(data);
      } catch {
        $('#error').textContent = 'Invalid save. Progress kept.';
        return;
      }
      dialog.close();
      save();
      Sound.enable(sound);
      preferences();
      clearFilters();
      resetPair();
      updateInventory();
      inventory.scrollTop = 0;
      drawer(false);
      toast(reset ? 'New game started' : 'Progress imported');
    };
  }
  $('#import').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = '';
    let data;
    try {
      if (file.size < 100000) data = JSON.parse(await file.text());
    } catch {
      data = null;
    }
    if (dialog.open) replaceSave(data);
  };

  function update(ms) {
    time += ms;
    if (replay) updateReplay();
    if (toastEnd && time > toastEnd) {
      $('#toast').hidden = true;
      toastEnd = 0;
    }
    if (phase !== 'play') animateFusion(ms);
    if ((!reduced && time - lastScene > 66) || lastScene === -Infinity) {
      scene(reduced ? 0 : time / 1000, found);
      lastScene = time;
    }
    paint(motionTime());
  }
  let prev = performance.now();
  function frame(now) {
    update(Math.max(0, Math.min(80, now - prev)));
    prev = now;
    requestAnimationFrame(frame);
  }
  window.advanceTime = (ms) => {
    while (ms > 0) {
      update(Math.min(ms, 50));
      ms -= 50;
    }
    prev = performance.now();
  };
  window.render_game_to_text = () =>
    JSON.stringify({
      mode: dialog.open ? $('#title').textContent : phase,
      era: 'Primordial',
      pair,
      result: phase === 'merge' ? null : result,
      found: [...found],
      total: all.length,
      failed: [...failed],
      sound,
      reduced,
      coordinates: 'CSS pixels, top left origin, x right, y down',
      prompt: dialog.open ? dialog.innerText.slice(0, 400) : $('#prompt').textContent,
      slots: slots.map((s) => s.ariaLabel),
      tiles: [...document.querySelectorAll(dialog.open ? 'dialog .tile' : 'aside .tile')].flatMap((b) => {
        const r = b.getBoundingClientRect();
        const bounds = (dialog.open ? dialog : inventory).getBoundingClientRect();
        return r.height && r.top + r.height / 2 > bounds.top && r.top + r.height / 2 < bounds.bottom
          ? [
              {
                name: b.querySelector('span').textContent,
                locked: b.classList.contains('locked'),
                x: Math.round(r.x + r.width / 2),
                y: Math.round(r.y + r.height / 2),
              },
            ]
          : [];
      }),
    });
  new ResizeObserver(() => {
    lastScene = -Infinity;
    refresh();
  }).observe($('#world'));
  preferences();
  updateInventory();
  renderSlots();
  update(0);
  requestAnimationFrame(frame);
})();
