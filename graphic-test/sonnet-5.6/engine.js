/* Elemental art test: a tiny pixel-art engine.
 * Everything is painted onto a 48x48 grid. No image files, no dependencies.
 * Time `t` always runs 0..1 and every motion is periodic, so each icon loops without a seam.
 * Light always comes from the top left. */
(function (root) {
  'use strict';
  const N = 48, TAU = Math.PI * 2;

  /* ---------- maths ---------- */
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const mix = (a, b, k) => a + (b - a) * k;
  const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const frac = v => v - Math.floor(v);
  const mod = (a, n) => ((a % n) + n) % n;
  const wave = (t, phase = 0) => Math.sin(TAU * (t + phase));

  function hash(x, y = 0, s = 0) {
    let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1103515245);
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  /* Value noise. px/py make the lattice repeat, so noise can scroll and still loop. */
  function noise(x, y, s = 0, px = 0, py = 0) {
    const xi = Math.floor(x), yi = Math.floor(y);
    let fx = x - xi, fy = y - yi;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const g = (a, b) => hash(px ? mod(a, px) : a, py ? mod(b, py) : b, s);
    return mix(mix(g(xi, yi), g(xi + 1, yi), fx), mix(g(xi, yi + 1), g(xi + 1, yi + 1), fx), fy);
  }
  function fbm(x, y, s = 0, oct = 3) {
    let v = 0, a = .5, n = 0;
    for (let i = 0; i < oct; i++) { v += a * noise(x, y, s + i * 17); n += a; a *= .5; x *= 2; y *= 2; }
    return v / n;
  }
  /* Cellular noise: distance to the nearest cell border, plus that cell's id.
   * With t, the cells jostle in small closed circles, so they move but still loop. */
  function cells(x, y, s = 0, t = 0) {
    const xi = Math.floor(x), yi = Math.floor(y);
    let d1 = 9, d2 = 9, id = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const cx = xi + i, cy = yi + j, a = TAU * (t + hash(cx, cy, s + 3));
      const dx = cx + .15 + .7 * hash(cx, cy, s) + .1 * Math.cos(a) - x, dy = cy + .15 + .7 * hash(cx, cy, s + 1) + .1 * Math.sin(a) - y;
      const d = Math.hypot(dx, dy);
      if (d < d1) { d2 = d1; d1 = d; id = hash(cx, cy, s + 2); } else if (d < d2) d2 = d;
    }
    return { edge: d2 - d1, id };
  }

  /* ---------- colour ---------- */
  const hex = h => parseInt(h.slice(1), 16);
  /* Push colours away from grey a little, for a brighter set than the source palettes. */
  const vivid = (c, k = 1.14) => {
    const v = [c >> 16, (c >> 8) & 255, c & 255], l = .3 * v[0] + .59 * v[1] + .11 * v[2];
    const [r, g, b] = v.map(n => Math.round(Math.max(0, Math.min(255, l + (n - l) * k))));
    return (r << 16) | (g << 8) | b;
  };
  const ramp = str => str.trim().split(/\s+/).map(h => vivid(hex(h)));   // dark -> light
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5);
  const bayer = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  /* Choose a ramp step for brightness v. `dith` blends neighbouring steps with ordered dither. */
  function pick(r, v, x = 0, y = 0, dith = 0) {
    return r[clamp(Math.floor(v * r.length + bayer(x, y) * dith), 0, r.length - 1)];
  }

  /* ---------- grid ---------- */
  class Grid {
    constructor() { this.c = new Int32Array(N * N).fill(-1); this.a = new Uint8Array(N * N); }
    get(x, y) { return x < 0 || y < 0 || x >= N || y >= N ? -1 : this.c[y * N + x]; }
    px(x, y, c, a = 255) {
      x = Math.floor(x); y = Math.floor(y);
      if (c == null || c < 0 || x < 0 || y < 0 || x >= N || y >= N) return;
      const i = y * N + x;
      if (a < 255 && this.c[i] >= 0) {                             // blend over what is there
        const o = this.c[i], k = a / 255, m = s => Math.round(mix((o >> s) & 255, (c >> s) & 255, k)) << s;
        this.c[i] = m(16) | m(8) | m(0); this.a[i] = Math.max(this.a[i], a);
      } else { this.c[i] = c; this.a[i] = a; }
    }
    /* Run fn at every pixel centre; it returns a colour or null. */
    paint(fn, a = 255) {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const c = fn(x + .5, y + .5, x, y);
        if (c != null) this.px(x, y, c, a);
      }
      return this;
    }
    rows(x, y, art, key) {                                         // small hand-placed sprites
      art.forEach((r, j) => [...r].forEach((ch, i) => { if (key[ch] != null) this.px(x + i, y + j, key[ch]); }));
      return this;
    }
    line(x0, y0, x1, y1, c, a) {
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
      for (let i = 0; i <= n; i++) this.px(Math.round(mix(x0, x1, i / n)), Math.round(mix(y0, y1, i / n)), c, a);
      return this;
    }
    disc(cx, cy, r, c, a) {
      for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++)
        if (Math.hypot(x + .5 - cx, y + .5 - cy) <= r) this.px(x, y, c, a);
      return this;
    }
    poly(pts, col) {                                               // col: colour or fn(x, y)
      return this.paint((x, y, ix, iy) => inPoly(pts, x, y) ? (typeof col === 'function' ? col(x, y, ix, iy) : col) : null);
    }
    /* Remove stray single pixels, which is what makes generated art look noisy. */
    tidy(passes = 1) {
      for (let p = 0; p < passes; p++) {
        const src = this.c.slice(), at = (x, y) => x < 0 || y < 0 || x >= N || y >= N ? -1 : src[y * N + x];
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          const c = at(x, y); if (c < 0) continue;
          const n = [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)];
          if (n.includes(c)) continue;
          const solid = n.filter(v => v >= 0);
          if (!solid.length) continue;
          this.c[y * N + x] = solid.sort((p, q) => solid.filter(v => v === q).length - solid.filter(v => v === p).length)[0];
        }
      }
      return this;
    }
    /* One-pixel outline around everything painted so far. col: colour or fn(x, y, neighbourColour). */
    outline(col, a = 255) {
      const add = [];
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        if (this.get(x, y) >= 0) continue;
        const n = Math.max(this.get(x, y + 1), this.get(x + 1, y), this.get(x - 1, y), this.get(x, y - 1));
        if (n >= 0) add.push([x, y, typeof col === 'function' ? col(x, y, n) : col]);
      }
      add.forEach(([x, y, c]) => this.px(x, y, c, a));
      return this;
    }
    over(g, dx = 0, dy = 0) {                                      // composite layer g on top
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = y * N + x; if (g.c[i] >= 0) this.px(x + dx, y + dy, g.c[i], g.a[i]);
      }
      return this;
    }
    toImageData(ctx, silhouette) {
      const im = ctx.createImageData(N, N), d = im.data;
      for (let i = 0; i < N * N; i++) {
        const c = this.c[i]; if (c < 0) continue;
        if (silhouette != null) {
          if (this.a[i] < 128) continue;
          d.set([silhouette >> 16, (silhouette >> 8) & 255, silhouette & 255, 255], i * 4);
        } else d.set([c >> 16, (c >> 8) & 255, c & 255, this.a[i]], i * 4);
      }
      return im;
    }
  }

  function inPoly(p, x, y) {
    let r = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++)
      if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r;
    return r;
  }

  /* ---------- materials ---------- */
  const L = (() => { const v = [-.52, -.68, .52], m = Math.hypot(...v); return v.map(k => k / m); })();
  const lambert = (nx, ny, nz) => { const m = Math.hypot(nx, ny, nz) || 1; return Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / m); };

  /* Light a height field. H(x, y) is height in pixels, or <= 0 outside the shape. */
  function relief(H, x, y, bump = 1) {
    const e = .75, h = H(x, y);
    const gx = (H(x + e, y) - H(x - e, y)) / (2 * e), gy = (H(x, y + e) - H(x, y - e)) / (2 * e);
    return h > 0 ? lambert(-gx * bump, -gy * bump, 1) : 0;
  }
  /* A mass of round puffs [x, y, r]: returns brightness and how deep inside the mass we are. */
  function puffs(list, x, y) {
    let z = -1, win = null;
    for (const p of list) {
      const d2 = (x - p[0]) ** 2 + (y - p[1]) ** 2, r2 = p[2] * p[2];
      if (d2 < r2) { const h = Math.sqrt(r2 - d2) + (p[3] || 0); if (h > z) { z = h; win = p; } }
    }
    if (!win) return null;
    const nx = (x - win[0]) / win[2], ny = (y - win[1]) / win[2];
    return { v: lambert(nx, ny, Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny))), z, p: win };
  }
  const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };

  /* Four-point glint. size 0..3 */
  function sparkle(g, x, y, size, c, c2) {
    if (size <= 0) return;
    const s = Math.round(size);
    for (let i = 1; i <= s; i++) { const k = i === s && s > 1 ? c2 : c; g.px(x + i, y, k); g.px(x - i, y, k); g.px(x, y + i, k); g.px(x, y - i, k); }
    g.px(x, y, c);
  }
  /* 0 -> 1 -> 0 pulse that lives for `len` of the loop, starting at `at`. */
  const blink = (t, at, len = .2) => { const u = frac(t - at) / len; return u < 1 ? Math.sin(Math.PI * u) : 0; };

  root.EL = { N, TAU, clamp, mix, smooth, frac, mod, wave, hash, noise, fbm, cells, hex, ramp, bayer, pick, Grid, inPoly, lambert, relief, puffs, smin, sparkle, blink };
})(typeof window !== 'undefined' ? window : globalThis);
