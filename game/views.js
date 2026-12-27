// Catalogue views share the same world and never read recipes from the artwork.
function catalogueViews(world, panel, refresh) {
  const $ = (selector) => document.querySelector(selector);
  const { sprite, color, icon } = Art;
  const { tiers, info, named } = world;
  // A plain keyboard should find names such as Humanity’s Time Capsule and X-Ray.
  const normalize = (text) => text.toLowerCase().replace(/['’]/g, '').replace(/[-\s]+/g, ' ').trim();
  const searchNames = new Map(world.all.map((e) => [e.id, normalize(e.name)]));
  function filters() {
    const eraFilter =
      world.eras.length > 1
        ? '<select aria-label="Era"><option value="">All eras</option>' +
          world.eras
            .map((e) => '<option value="' + e.name + '">' + e.numeral + ' · ' + e.name + '</option>')
            .join('') +
          '</select>'
        : '';
    return (
      '<select aria-label="Category"><option value="">All categories</option>' +
      world.categories.map((c) => '<option>' + c + '</option>').join('') +
      '</select>' +
      eraFilter +
      '<select aria-label="Discovery status"><option value="">All elements</option><option>Discovered</option><option>Undiscovered</option></select>'
    );
  }
  // Keep the tier containers stable. A discovery changes its own tier and
  // possibly names the next one. Filtering reuses the same tiles and canvases.
  function fillTier(section, index) {
    const t = +section.dataset.tier;
    const group = world.tierGroups[t];
    const label = world.eras.length > 1 ? 'Era ' + world.eraByTier[t].numeral + ' · ' : '';
    section.innerHTML = `<summary class="tier">${label}Tier ${t}<i></i><small></small>${icon('down')}</summary>
      <div class="grid ${t === 0 && !index ? 'origins' : ''}">${group
        .map((e) => {
          const id = e.id,
            locked = !world.found.has(id);
          const meta = index
            ? `<small>${icon(e.category)} ${e.category} · ${e.tier ? e.recipe.length + ' inputs' : 'Origin'}</small>`
            : '';
          return `<button class="tile ${locked ? 'locked' : ''}" data-id="${id}" style="--glow:${locked ? '#9296bc' : color(id)}">${sprite(id, locked)}<span class="${named(e) && e.name.length > 10 ? 'long' : ''}">${named(e) ? e.name : '???'}</span>${meta}</button>`;
        })
        .join('')}</div>`;
  }
  function buildList(container, index = false) {
    const sections = tiers.map((t) => {
      const section = document.createElement('details');
      section.dataset.tier = t;
      section.open = true;
      fillTier(section, index);
      return section;
    });
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No elements match.';
    container.replaceChildren(...sections, empty);
  }
  function filterList(container, controls, query) {
    const [cat, status, era] = ['Category', 'Discovery status', 'Era'].map(
      (label) => controls.querySelector('[aria-label="' + label + '"]')?.value,
    );
    const search = normalize(query);
    let matches = 0;
    for (const section of container.querySelectorAll('details')) {
      const t = +section.dataset.tier;
      let n = 0,
        total = 0;
      for (const tile of section.querySelectorAll('.tile')) {
        const e = info[tile.dataset.id],
          known = world.found.has(e.id);
        const show =
          (!cat || cat === e.category) &&
          (!era || era === world.eraByTier[t].name) &&
          (!status || known === (status === 'Discovered')) &&
          (!search || (named(e) && searchNames.get(e.id).includes(search)));
        if (tile.hidden === show) tile.hidden = !show;
        if (show) {
          total++;
          if (known) n++;
        }
      }
      section.hidden = !total;
      if (search && total) section.open = true;
      section.querySelector('summary small').innerHTML = n === total ? icon('check') : n + ' / ' + total;
      matches += total;
    }
    container.querySelector('.empty').hidden = !!matches;
    refresh();
  }
  // Build a tiered graph from discovered recipes only. Every node links to its story.
  function starMap(list, focus = '') {
    const available = world.eras.filter((era) => list.some((e) => world.eraByTier[e.tier] === era));
    const selector =
      available.length < 2
        ? ''
        : `<select id="mapEra" aria-label="Star map era"><option value="">All eras</option>${available.map((era) => `<option value="${era.name}">${era.numeral} · ${era.name}</option>`).join('')}</select>`;
    if (
      !panel(
        focus ? 'Family tree' : 'Star map',
        `
      <div class="mapViewport"><div id="graph"></div></div>
      <div class="zoom">${selector}<button class="square" id="minus" aria-label="Zoom out">−</button>
      <span id="scale"></span><button class="square" id="plus" aria-label="Zoom in">+</button></div>`,
        'map',
      )
    )
      return;
    function showMap(era) {
      const visible = era ? list.filter((e) => world.eraByTier[e.tier].name === era) : list;
      const graph = $('#graph'),
        positions = new Map();
      const groups = tiers.map((t) => visible.filter((e) => e.tier === t)).filter((g) => g.length);
      const width = Math.max(380, ...groups.map((g) => g.length * 102)),
        height = Math.max(310, groups.length * 180);
      // Place siblings close to their ingredients to reduce crossed links.
      const centre = (e) =>
        e.recipe.reduce((total, id) => total + (positions.get(id)?.x ?? width / 2), 0) / e.recipe.length;
      groups.forEach((g, j) => {
        if (j) g.sort((a, b) => centre(a) - centre(b));
        g.forEach((e, i) =>
          positions.set(e.id, { x: ((i + 0.5) * width) / g.length, y: ((j + 0.5) * height) / groups.length }),
        );
      });
      let lines = '',
        buttons = '';
      for (const e of visible) {
        const { x, y } = positions.get(e.id);
        for (const id of new Set(e.recipe)) {
          const p = positions.get(id);
          if (!p) continue;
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
      const edges = new Map();
      for (const path of graph.querySelectorAll('path')) {
        for (const id of [path.dataset.from, path.dataset.to]) {
          if (!edges.has(id)) edges.set(id, []);
          edges.get(id).push(path);
        }
      }
      let active;
      function highlight(e) {
        const id = e.target.closest('.node')?.dataset.detail;
        if (id === active) return;
        edges.get(active)?.forEach((p) => p.classList.remove('lit'));
        edges.get(id)?.forEach((p) => p.classList.add('lit'));
        active = id;
      }
      graph.onpointerover = graph.onfocusin = highlight;
      graph.onpointerleave = highlight;
      $('#minus').onclick = () => zoom(-0.15);
      $('#plus').onclick = () => zoom(0.15);
      zoom(0);
      view.scrollTo(0, 0);
      if (focus)
        graph
          .querySelector('[data-detail="' + focus + '"]')
          ?.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    if (selector) $('#mapEra').onchange = (e) => showMap(e.target.value);
    showMap('');
  }
  return { filters, buildList, filterList, fillTier, starMap };
}
