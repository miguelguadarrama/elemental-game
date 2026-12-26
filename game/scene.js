// A pixel panorama. Cache terrain independently of the sky, water and fire.
function landscape(canvas) {
  const { hash, noise, fbm, clamp, frac, mix } = EL;
  const H = 256,
    shore = 188,
    sun = 169,
    peak = 132;
  let W, mid, cone, cave, c, land, sky, clouds, previous, found;
  const screen = canvas.getContext('2d', { alpha: false });
  const layer = (w = W) => {
    const el = document.createElement('canvas');
    el.width = w;
    el.height = H;
    return el.getContext('2d');
  };
  function box(col, x, y, w = 1, h = 1) {
    c.fillStyle = col;
    c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
  }
  function disc(col, x, y, r) {
    for (let j = -r; j <= r; j++) {
      const a = Math.round(Math.sqrt(r * r - j * j));
      box(col, x - a, y + j, a * 2 + 1);
    }
  }
  function glow(x, y, r, col) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + '00');
    box(g, x - r, y - r, 2 * r, 2 * r);
  }
  function gradient(top, bottom, colors) {
    const g = c.createLinearGradient(0, top, 0, bottom);
    colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
    box(g, 0, top, W, bottom - top);
  }
  function makeSky() {
    sky = c = layer();
    gradient(0, shore, ['#080d29', '#121544', '#252063', '#493581', '#905299', '#f07795', '#ffbc76']);
    // Sparse, softly mottled bands of stardust.
    for (let x = 0; x < W; x++)
      for (let y = 0; y < 132; y++) {
        const v = fbm((x + y * 0.85) * 0.024, y * 0.043, 4);
        const d = clamp(1 - Math.abs(y - 80 + (92 * x) / W) / 50);
        if (v > 0.42) box('rgba(160,113,255,' + Math.floor((v - 0.42) * 10) * 0.024 * d + ')', x, y);
      }
    glow(mid, sun, 92, '#ff8055a0');
    glow(mid, sun, 48, '#ffb34eb0');
    disc('#ffda8138', mid, sun, 24);
    disc('#ffe88744', mid, sun, 19);
    disc('#ffdc80', mid, sun, 16);
    disc('#fff7b3', mid, sun - 1, 15);
    for (let j = 1; j < 7; j++) box('#ffc273', mid - 16, sun + j * 2, 32, j < 4 ? 1 : 2);
    for (let i = 0; i < W / 3; i++) {
      const y = 144 + hash(i, 77) * 38;
      box(i % 2 ? '#ffcc8866' : '#ff96796b', hash(i, 34) * W, y, hash(i, 35) * 21);
    }
    glow(mid, sun, found.has('light') ? 84 : 29, '#ffea8b75');

    // Scalloped clouds, highlighted along their lower edges.
    clouds = c = layer(W * 2);
    for (let x = 0; x < W; x++) {
      const u = x / W;
      for (let y = 70; y < 171; y++) {
        const cover = 1 - Math.abs(y - 137 + 27 * Math.cos(u * 6.28)) / 42;
        const f = fbm(x * 0.022, y * 0.103, 28, 4) + cover * 0.22;
        if (f < 0.735) continue;
        const col = y < 114 ? '#6451a46e' : y < 139 ? '#aa68ae9c' : '#f2889c';
        const edge = f < 0.76 && y > 124;
        box(edge ? (y < 144 ? '#f08ba297' : '#ffb184') : col, x, y);
      }
    }
    c.drawImage(c.canvas, W, 0);
  }

  // Jagged skylines with a lit face on the side towards the sun.
  function ridge(seed, base, height, colors) {
    for (let x = 0; x < W; x++) {
      const k = Math.abs(x - mid) / mid;
      const lift = (0.34 + 0.66 * Math.min(k * 2, 1)) * height;
      const profile = fbm(x / 24, seed, 24, 5);
      const top = Math.floor(base - lift * profile);
      box(colors[0], x, top, 1, shore - top);
      for (let y = top; y < shore; y++) {
        const n = fbm((x + Math.sign(mid - x) * (y - top) * 0.36) / 10, y / 23, seed);
        if (n > 0.55 + (y - top) / 50) box(colors[1], x, y);
        if (n > 0.64 + (y - top) / 42) box(found.has('snow') && top < 161 ? '#ffe6ef' : colors[2], x, y);
      }
    }
  }
  function volcano() {
    for (let x = 0; x < W; x++) {
      const dx = x - cone;
      const h = Math.max(0, Math.abs(dx) - 7);
      const y0 = Math.floor(peak + Math.pow(h, 0.83) * 1.55 + (noise(x * 0.29, 7) - 0.5) * Math.min(6, h));
      for (let y = y0; y < shore; y++) {
        const n = fbm((dx / (1 + (y - peak) * 0.05)) * 0.17, y * 0.074, 6);
        const v = n + (dx < 0 ? 0.09 : -0.14) - (y - y0) * 0.008;
        box(
          v > 0.77 ? '#e57386' : v > 0.64 ? '#ac507a' : v > 0.46 ? '#673967' : v > 0.27 ? '#412c5b' : '#352653',
          x,
          y,
        );
      }
    }
    for (let i = 0; i < 6; i++) {
      const len = (found.has('lava') ? 1 : 0.6) * (8 + hash(i, 24) * 32);
      for (let y = 0; y < len; y++) {
        const dx = (i - 2.5) * (2.5 + y * 0.34) + Math.sin(y * 0.46 + i) * Math.min(2, y * 0.3);
        box('#fa4431', cone + dx - 1, peak + y, 2);
        if (y < len * 0.6) box('#ffae42', cone + dx, peak + y);
      }
    }
    box('#ff8040', cone - 7, peak, 15, 2);
    box('#ffe87c', cone - 5, peak - 1, 10, 2);
  }

  // Basalt slabs and broken ledges cut into the water.
  function slab(x, y, w, h, bright = false) {
    const palette = bright
      ? ['#2e2047', '#51305b', '#875075', '#c26b83']
      : ['#090c22', '#141532', '#272248', '#47345f'];
    for (let i = 0; i < w; i++) {
      const u = i / w,
        p = noise((x + i) * 0.18, y);
      const top = Math.floor(y - h * clamp(Math.min(1, u * 6, (1 - u) * 4) * (0.84 + 0.25 * p)));
      const lit = (x < mid ? u : 1 - u) + p * 0.37;
      box(palette[lit > 1 ? 1 : 0], x + i, top, 1, y - top);
      box(palette[lit > 0.84 ? 2 : 1], x + i, top, 1, 1 + p * h * 0.13);
      if (lit > 1) box(palette[3], x + i, top);
    }
  }
  function rocks() {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const y = 193 + i * 14;
        const width = W * (0.31 + 0.026 * i + 0.09 * hash(i, side));
        const left = side === -1 ? 0 : W - width;
        for (let x = 0; x < width; x++) {
          const u = side === -1 ? x / width : 1 - x / width;
          const h = (1 - u) * (25 + 26 * i) * fbm(x * 0.05, i, 7) + 3 * noise(x * 0.45, i);
          box(['#4a3264', '#312556', '#1d1b41', '#0c102a'][i], left + x, y - h, 1, h + 2);
        }
        for (let j = 0; j < 24; j++) {
          const x = left + width * hash(j, i + side * 10);
          slab(x, y + hash(i, j) * 2, 3 + hash(i, j + 18) * 10, 2 + hash(i, j + 12) * 5, i === 0);
        }
      }
    }
    // Cave in the west bluff.
    for (let x = 0; x < cave + 45; x++) {
      const dx = x - cave;
      const top = Math.floor(147 + dx * 0.48 + Math.max(0, dx - 12) * 1.42 + 14 * (fbm(x * 0.1, 0, 7) - 0.5));
      for (let y = top; y < 219; y++) {
        const u = dx + 3 * (noise(y * 0.14, 4) - 0.5);
        const d = Math.hypot(u * 0.91, Math.min(0, y - 208) * 0.7);
        const n = hash(Math.floor((x - y * 0.32) / 6), Math.floor((y + x * 0.26) / 8), 3);
        const light = (y - top < 2 ? 0.6 : y - top < 7 ? 0.28 : 0.02) + n * 0.3 + dx * 0.005;
        let col =
          light > 0.78
            ? '#d4788a'
            : light > 0.54
              ? '#70416c'
              : light > 0.39
                ? '#422c55'
                : light > 0.2
                  ? '#262044'
                  : '#171633';
        if (d < 20 + n * 3) col = d < 17 + n * 2 ? '#100d21' : n > 0.6 ? '#573354' : '#342244';
        box(col, x, y);
      }
    }
    for (let i = 0; i < 45; i++) {
      const x = hash(i, 17) * (cave + 55);
      slab(x, 213 + hash(i, 5) * 12, 6 + hash(i, 9) * 20, Math.abs(x - cave) < 18 ? 4 : 5 + hash(i, 8) * 12);
    }
    for (let i = 0; i < W / 3; i++) {
      const x = hash(i, 32) * W,
        k = Math.abs(x - mid) / mid;
      const y = 268 - k * k * 37 - hash(i, 3) * 13;
      slab(x, y, 8 + hash(i, 4) * 30, 5 + hash(i, 1) * 18);
    }
    for (let i = 0; i < 20; i++)
      slab(hash(i, 21) * W, 259 + hash(i, 42) * 9, 20 + hash(i, 1) * 40, 9 + hash(i, 41) * 11);
  }
  function terrain() {
    land = c = layer();
    ridge(1, 187, 37, ['#b15a85', '#d8718b', '#fc9b8f']);
    ridge(4, 190, 43, ['#78447b', '#994d81', '#d6748e']);
    volcano();
    ridge(8, 193, 33, ['#49336b', '#613973', '#8f4879']);
    rocks();
    if (found.has('island')) {
      const x = mid + Math.round(W * 0.095);
      slab(x - 11, 197, 20, 4, true);
      slab(x - 4, 196, 10, 7, true);
      box('#ffae92', x - 8, 198, 13);
    }
  }
  function water(t) {
    gradient(shore, H, ['#ed87a5', '#9162a1', '#44498e', '#222761', '#101839']);
    glow(mid, shore, 42, '#ff957599');
    const waves = found.has('wave');
    for (let i = 0; i < W * 3; i++) {
      const y = hash(i, 51) * 68,
        u = frac(t * (waves ? 0.29 : 0.18) + hash(i, 61));
      const x = hash(i, 55) * W + u * (2 + y * 0.12);
      const k = Math.abs(x - mid);
      const bright = k < ((1 + y * 0.34) * hash(i, 1) + 8) * (1 + 0.2 * Math.sin(y * 4 + t));
      c.globalAlpha = Math.min(1, Math.sin(Math.PI * u) * 1.4);
      box(
        bright ? (i % 2 ? '#ffac78' : y < 33 ? '#fff0a3' : '#ff93a2') : i % 3 ? '#16154e57' : '#c982cf88',
        x,
        shore + y,
        1 + hash(i, 6) * (5 + y * 0.12),
      );
    }
    c.globalAlpha = 1;
  }
  function fire(t) {
    const flicker = Math.sin(t * 13) * 0.5 + 0.5 * Math.sin(t * 21);
    glow(cave, 211, 34 + flicker * 3, '#ff48259c');
    glow(cave, 211, 18, '#ff7e1ec9');
    for (let i = 0; i < 20; i++)
      box('#f8783299', cave - 13 + hash(i, 6) * 24, 215 + hash(i, 3) * 4, hash(i, 4) * 5);
    box('#3a1524', cave - 8, 214, 16, 2);
    ['#ed3924', '#ff8518', '#ffde51', '#fff8ba'].forEach((col, i) => {
      const h = 17 - i * 4 + 1.5 * flicker;
      for (let j = 0; j < h; j++) {
        const a = j / h,
          w = (6 - i * 1.3) * (1 - a) * (0.54 + noise(j * 0.45 - t * 7, i));
        box(col, cave - w + Math.sin(a * 6 - t * 8) * a * 3, 213 - j, 2 * w);
      }
    });
    for (let i = 0; i < 19; i++) {
      const a = frac(hash(i, 72) + t * 0.4);
      box(a < 0.4 ? '#ffde64' : '#eb531b', cave + hash(i, 18) * 14 - 7 + Math.sin(i + a * 6) * 4, 210 - a * 23);
    }
  }
  // Energy adds ribbons of light. Use a few stepped bands per column so
  // the curtains move smoothly without blurring the pixel grid.
  function aurora(t) {
    for (let x = 0; x < W; x++) {
      const a = x * 0.033 + t * 0.28;
      const edge = 50 + 15 * Math.sin(a) + 6 * Math.sin(a * 1.7) + noise(x * 0.09, t * 0.23) * 6;
      const strength = ((0.08 + 0.19 * noise(x * 0.23, t * 0.3)) * Math.abs(x - mid)) / mid;
      const h = 6 + noise(x * 0.04, t * 0.28) * 34;
      for (let j = 0; j < 7; j++) {
        c.globalAlpha = strength * (1 - j / 7);
        box(j < 2 ? '#3ff9d6' : '#58bbea', x, edge - (h * (j + 1)) / 7, 1, h / 7);
      }
    }
    c.globalAlpha = 1;
  }
  function stars(t) {
    for (let i = 0; i < W * 0.94; i++) {
      const x = hash(i, 1) * W,
        y = hash(i, 2) * 143;
      const v = 0.5 + 0.5 * Math.sin(i + t * (1 + hash(i, 12)));
      c.globalAlpha = (1 - y / 158) * (0.4 + v * 0.6);
      if (i % 14 === 0) {
        glow(x, y, 6, '#c993ff77');
        if (v > 0.36) {
          box('#fff1ba', x - 1, y, 3);
          box('#fff1ba', x, y - 2, 1, 5);
        }
      }
      box(i % 3 ? '#d3c4ff' : '#ffefa4', x, y);
    }
    c.globalAlpha = 1;
    const u = frac(t / 11);
    if (u < 0.1)
      for (let i = 0; i < 24; i++) {
        c.globalAlpha = (1 - i / 24) * Math.sin(u * 10 * Math.PI);
        box('#fff8e6', W * 0.86 - u * 900 + i, 18 + u * 440 - i * 0.5);
      }
    c.globalAlpha = 1;
  }
  return (t, known) => {
    const w = Math.max(155, Math.round((H * canvas.clientWidth) / canvas.clientHeight));
    if (w !== W || found !== known || previous !== known.size) {
      W = w;
      mid = Math.round(W * 0.5);
      cave = Math.round(W * 0.145);
      cone = Math.round(W * 0.83);
      found = known;
      previous = known.size;
      canvas.width = W;
      canvas.height = H;
      makeSky();
      terrain();
    }
    c = screen;
    c.drawImage(sky.canvas, 0, 0);
    if (found.has('energy')) aurora(t);
    stars(t);
    c.drawImage(clouds.canvas, -Math.floor((t * (found.has('wind') ? 2 : 1)) % W), 0);
    if (found.has('cloud')) c.drawImage(clouds.canvas, -Math.floor((W * 0.56 + t * 1.5) % W), -24);
    for (let i = 0; i < 27; i++) {
      const u = frac(t * 0.06 + i / 27);
      c.globalAlpha = (1 - u) * 0.62;
      disc(
        i % 3 ? '#5d3763' : '#914269',
        cone + 42 * u * u + Math.sin(u * 13 + i) * u * 7,
        peak - u * 52 - 3,
        Math.floor(3 + u * 9),
      );
    }
    c.globalAlpha = 1;
    water(t);
    if (found.has('sea')) {
      for (let i = 0; i < 38; i++) {
        const a = frac(hash(i, 65) + t * 0.27);
        const y = 191 + hash(i, 73) * 34;
        const x = mid + (hash(i, 62) - 0.5) * W * 0.31;
        c.globalAlpha = Math.sin(a * Math.PI) * 0.72;
        box('#82e6ff', x + a * 6, y, 1 + Math.sin(a * Math.PI) * 4);
      }
      c.globalAlpha = 1;
    }
    c.drawImage(land.canvas, 0, 0);
    glow(cone, peak, 20 + Math.sin(t * 4) * 3, '#ff501ebd');
    for (let i = 0; i < (found.has('volcano') ? 75 : 13); i++) {
      const a = frac(t * 0.56 + hash(i, 4));
      box(
        i % 3 ? '#ff6e2e' : '#ffe189',
        cone + (hash(i, 7) - 0.5) * (11 + a * 17),
        peak - a * hash(i, 32) * (found.has('volcano') ? 31 : 12),
      );
    }
    fire(t);
    if (found.has('mist') || found.has('steam')) {
      for (let i = 0; i < 14; i++) {
        const a = frac(t * 0.07 + hash(i, 14));
        const x = mid + (hash(i, 17) - 0.5) * W * 0.43 + 15 * a;
        const y = 194 + hash(i, 41) * 10 - 12 * a;
        c.globalAlpha = Math.sin(a * Math.PI) * 0.16;
        for (let j = 0; j < 4; j++) {
          box('#ffe1ef', x + 3 * j, y - 2 * hash(i, j), 6 + a * 5, 2);
        }
      }
      c.globalAlpha = 1;
    }
    for (let i = 0; i < W * 0.16; i++) {
      const a = frac(t * 0.075 + hash(i, 27)),
        x = hash(i, 65) * W + Math.sin(a * 7 + i) * 7,
        y = 260 - a * hash(i, 13) * 123;
      c.globalAlpha = Math.sin(a * Math.PI);
      const col = found.has('life') && i % 2 ? '#6affad' : '#ffb852';
      glow(x, y, 3, col + '55');
      box(col, x, y);
    }
    c.globalAlpha = 1;
    if (found.has('snow'))
      for (let i = 0; i < W * 0.3; i++)
        box('#ffffff96', hash(i, 34) * W + Math.sin(t + i) * 3, frac(hash(i, 22) + t * 0.064) * H);
  };
}
