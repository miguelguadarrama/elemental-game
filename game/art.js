// The Sonnet drawings supply only the art. All names and interactions use CATALOG.
const Art = (() => {
  const { Grid, N } = EL;
  const drawings = Object.fromEntries(ELEMENTS.map((e) => [e.id, e]));
  const frames = new Map();
  const colors = {
    fire: '#ff7242',
    water: '#45b6ff',
    earth: '#83d35d',
    air: '#aae9ff',
    lava: '#ff6232',
    energy: '#ffca49',
    life: '#83f096',
    light: '#ffe997',
    volcano: '#ff7340',
  };
  function color(id) {
    const ramp = Object.values(drawings[id].ramps)[0];
    return colors[id] || '#' + ramp[Math.floor(ramp.length * 0.65)].toString(16).padStart(6, '0');
  }
  function draw(c, tick) {
    const { sprite: id, shadow } = c.dataset;
    const key = id + (shadow ? ':sil' : ':' + tick);
    let image = frames.get(key);
    const ctx = c.getContext('2d');
    if (!image) {
      const g = new Grid(),
        e = drawings[id];
      e.draw(g, shadow || tick < 0 ? e.still || 0 : tick / 32, e.ramps);
      image = g.toImageData(ctx, shadow ? 0x454866 : null);
      if (frames.size >= 1024) frames.delete(frames.keys().next().value);
    }
    // Promote visible frames before eviction, including shared art in the index.
    frames.delete(key);
    frames.set(key, image);
    ctx.putImageData(image, 0, 0);
    c.frameKey = key;
  }
  const sprite = (id, hidden = false) =>
    `<canvas width="${N}" height="${N}" data-sprite="${id}" ${hidden ? 'data-shadow="1"' : ''} aria-hidden="true"></canvas>`;
  // Only visible canvases participate in the animation loop. Intersection
  // changes also paint still images while reduced motion is enabled.
  const visible = new Set();
  let last = 0;
  function render(c) {
    const tick = c.dataset.shadow || (c.closest('#graph') && visible.size > 32) ? -1 : last;
    const key = c.dataset.sprite + (c.dataset.shadow ? ':sil' : ':' + tick);
    if (c.frameKey !== key) draw(c, tick);
  }
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && target.isConnected) {
        visible.add(target);
        render(target);
      } else visible.delete(target);
    }
  });
  function watch(node, added) {
    if (node.nodeType !== 1) return;
    const visit = (c) => {
      if (added) observer.observe(c);
      else {
        observer.unobserve(c);
        visible.delete(c);
      }
    };
    if (node.matches('canvas[data-sprite]')) visit(node);
    else node.querySelectorAll('canvas[data-sprite]').forEach(visit);
  }
  new MutationObserver((records) => {
    for (const record of records) {
      record.removedNodes.forEach((node) => watch(node, false));
      record.addedNodes.forEach((node) => watch(node, true));
    }
  }).observe(document.body, { childList: true, subtree: true });
  function paint(ms, force = false) {
    const tick = ms < 0 ? -1 : Math.floor(((ms % 2700) / 2700) * 32);
    if (!force && last === tick) return;
    last = tick;
    for (const c of visible) {
      if (c.isConnected) render(c);
      else visible.delete(c);
    }
  }

  // Narrow pixel lettering with a stepped bevel, in a nine-row grid.
  const glyphs = {
    ' ': [0, 0, 0, 0, 0, 0, 0, 0, 0],
    L: [48, 48, 48, 48, 48, 48, 48, 63, 63],
    f: [7, 12, 12, 31, 12, 12, 12, 12, 12],
    S: [30, 63, 48, 48, 30, 3, 3, 63, 30],
    A: [12, 30, 51, 51, 63, 63, 51, 51, 51],
    g: [0, 0, 31, 51, 51, 31, 3, 51, 30],
    C: [30, 63, 51, 48, 48, 48, 51, 63, 30],
    v: [0, 0, 51, 51, 51, 51, 51, 30, 12],
    z: [0, 0, 63, 3, 6, 12, 24, 48, 63],
    I: [15, 6, 6, 6, 6, 6, 6, 6, 15],
    u: [0, 0, 51, 51, 51, 51, 51, 51, 31],
    s: [0, 0, 31, 48, 48, 30, 3, 3, 62],
    y: [0, 0, 51, 51, 51, 31, 3, 51, 30],
    M: [195, 231, 255, 219, 219, 195, 195, 195, 195],
    F: [63, 63, 48, 48, 62, 48, 48, 48, 48],
    E: [63, 63, 48, 48, 62, 48, 48, 63, 63],
    l: [6, 6, 6, 6, 6, 6, 6, 6, 3],
    e: [0, 0, 30, 51, 51, 63, 48, 51, 30],
    m: [0, 0, 246, 219, 219, 219, 219, 219, 219],
    n: [0, 0, 62, 51, 51, 51, 51, 51, 51],
    t: [12, 12, 31, 12, 12, 12, 12, 12, 7],
    a: [0, 0, 30, 3, 31, 51, 51, 51, 31],
    P: [62, 63, 51, 51, 63, 62, 48, 48, 48],
    r: [0, 0, 27, 31, 24, 24, 24, 24, 24],
    i: [3, 0, 3, 3, 3, 3, 3, 3, 3],
    o: [0, 0, 30, 51, 51, 51, 51, 51, 30],
    d: [3, 3, 31, 51, 51, 51, 51, 51, 31],
  };
  function lettering(el) {
    let x = 0,
      path = '';
    for (const ch of el.dataset.pixel) {
      const rows = glyphs[ch],
        w = Math.max(...rows).toString(2).length;
      rows.forEach((row, y) => {
        for (let i = 0; i < w; i++) if (row & (1 << (w - i - 1))) path += `M${x + i} ${y}h1v1h-1z`;
      });
      x += w + 1;
    }
    const name = el.dataset.pixel;
    const id = name.replaceAll(' ', '-');
    el.innerHTML = `<svg role="img" aria-label="${name}" viewBox="0 0 ${x - 1} 9" shape-rendering="crispEdges">
      <linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#fffdf1"/><stop offset=".65" stop-color="#fff4d7"/><stop offset="1" stop-color="#ffda9a"/></linearGradient>
      <path fill="url(#${id})" d="${path}"/></svg>`;
  }
  const paths = {
    book: 'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
    stars:
      'M6 6L16 4 20 14 9 20 6 6M6 6L20 14 M4 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M14 4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M18 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M7 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    sound: 'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',
    mute: 'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15',
    gear: 'M10 2H14L14.7 4.7L17 5.8L19.6 5L22 9L20 11V13L22 15L19.6 19L17 18.2L14.7 19.3L14 22H10L9.3 19.3L7 18.2L4.4 19L2 15L4 13V11L2 9L4.4 5L7 5.8L9.3 4.7ZM8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0',
    search: 'M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M15 15L21 21',
    filter: 'M3 7H6M10 7H21M3 17H14M18 17H21M6 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M14 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    expand: 'M3 9V4H8M16 4H21V9M21 15V20H16M8 20H3V15',
    bulb: 'M9 17C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 17ZM10 21H14',
    close: 'M5 5L19 19M5 19L19 5',
    back: 'M20 12H4M11 5L4 12L11 19',
    check: 'M4 12L10 18L21 6',
    down: 'M6 9L12 15L18 9',
    Craft: 'M3 20L12 11M10 6L14 2L22 10L18 14ZM3 20L5 22L14 13',
    Matter: 'M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22',
    Sky: 'M6 19a4 4 0 1 1 0 -8a6 6 0 1 1 12 0a4 4 0 1 1 0 8Z',
    Life: 'M4 18C0 3 14 7 20 3Q22 22 4 18ZM3 21L14 10',
  };
  const spark =
    '<path fill="#ffd784" d="M11 0h2v5h2v3h2v2h3v1h4v2h-5v1h-3v2h-2v3h-1v5h-2v-5h-1v-3H8v-2H5v-1H0v-2h4v-1h3V8h2V5h2z"/><path fill="#fffbe1" d="M11 7h2v3h2v1h2v2h-3v2h-1v2h-2v-2h-1v-2H7v-2h3v-1h1z"/>';
  const gem =
    '<path fill="#ffbb52" d="M11 0h2v2h2v2h2v2h2v2h2v2h-3V8h-2V6h-2V4h-4v2H8v2H6v2H3V8h2V6h2V4h2V2h2zM3 14h3v2h2v2h2v2h4v-2h2v-2h2v-2h3v2h-2v2h-2v2h-2v2h-2v2h-2v-2H9v-2H7v-2H5v-2H3z"/><g transform="translate(4 4) scale(.6667)">' +
    spark +
    '</g><path fill="#fff4c0" d="M0 11h3v2H0zm21 0h3v2h-3z"/>';
  const icon = (name) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true">${name === 'gem' ? gem : name === 'spark' ? spark : `<path d="${paths[name]}" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>`}</svg>`;
  document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
  document.querySelectorAll('[data-pixel]').forEach(lettering);
  return { sprite, color, paint, icon, lettering };
})();
