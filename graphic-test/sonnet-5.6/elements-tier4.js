/* Tier 4, assembled from lib.js and families.js. */
(function (root) {
  'use strict';
  const { TAU, clamp, mix, smooth, frac, wave, hash, noise, cells, pick, Grid, inPoly, lambert, sparkle, blink } = root.EL;
  const { body, billow, ball, halo, mass, motes, pine, tube, leaf, shard, hollow } = root.LIB;
  const { M, OUT, add, tone, raw, group, mirror, rot, at, plate, box, egg, limb, quad, lathe, crate, iso, isoP, gable, S, form, flame, fire, smoke, pool, sea, stars, arcs, glow, tree, tuft, beast, fowl, person, wheel, gear, windows, bricks, planks, ingot, cottage, pillar, rocket, dish, panel, car, glassy, globe, land, hoop, text } = root.KIT;

  /* ================= LIFE ================= */

  add('amphibian', { a: '#5a1a1e #a8321e #e8602a #ff9a3c #ffd07a', spot: '#2a1424 #4a1f2c', mud: '#2f1d1e #4c2f28 #6e4734 #916446' }, (g, t, r) => {
    raw(g, (x, y) => { const e = Math.hypot((x - 24) / 21, (y - 36) / 8.5) + .1 * noise(x * .3, y * .3, 4); return e > 1 ? null : r.mud[e > .86 ? 1 : noise(x * .4, y * .7, 2) > .62 ? 3 : 2]; }, OUT);
    const sp = k => [8 + 31 * k, 35 - 22 * k + 4.6 * Math.sin(TAU * (k * 1.05 - t)) * (1 - k * .55)];
    [[.42, 1, 0], [.42, -1, .5], [.74, 1, .5], [.74, -1, 0]].forEach(([k, s, p]) => {
      const [x, y] = sp(k), sw = 3 * wave(t, p); const fx = x + s * 5 + sw, fy = y + s * 8 + 1 - s * 2;
      limb(g, [[x, y, 2.2], [x + s * 2 + 1.5, y + s * 5, 1.9], [fx, fy, 1.4]], r.a, OUT); [-1, 0, 1].forEach(i => g.px(fx + 1 + i, fy + s * (1 + (i === 0 ? 1 : 0)), r.a[3]));
    });
    limb(g, [...Array(15)].map((_, i) => { const k = i / 14; return [...sp(k), k < .4 ? .9 + 7 * k : k < .8 ? 3.9 + .5 * Math.sin(k * 9) : 3.7]; }), r.a, OUT, (k, q) => k > .12 && Math.abs(q) < .62 && noise(k * 13, q * 2 + 5, 6) > .58 ? r.spot[1] : undefined, .06);
    const [hx, hy] = sp(1); egg(g, hx + 1, hy - .5, 5, 4.4, r.a, OUT, null, -.5);
    [[-1.5, -3], [3, 1.6]].forEach(([a, b]) => { g.disc(hx + 1.5 + a, hy + b, 1.4, 0x160c1c); g.px(hx + 1 + a, hy + b - 1, 0xffffff); });
  });

  add('egg', { e: '#a8764e #d8a878 #f2d4a4 #fdeecb #fffdf0', s: '#8a4a34 #b96e4a', c: '#4a2a28', nest: '#4a2f22 #7a5230 #b0823e #dcb45c' }, (g, t, r) => {
    const a = .1 * wave(t * 2) * (t > .4 ? 1 : .35), X = 24, Y = 25, cs = Math.cos(a), sn = Math.sin(a), open = smooth(.45, .6, t) * (1 - smooth(.94, 1, t));
    for (let i = 0; i < 26; i++) { const x = 6 + i * 1.4, s = i % 2 ? 1 : -1; g.line(x, 40 + hash(i, 1) * 3, x + s * 7, 38 + hash(i, 2) * 7, r.nest[i % 4]); }
    raw(g, (px, py) => {
      const x = (px - X) * cs + (py - 42) * sn, y = -(px - X) * sn + (py - 42) * cs + 17, w = 13.5 * Math.sqrt(Math.max(0, 1 - (y / 18.5) ** 2)) * (1 + y * .011); if (Math.abs(y) > 18.5 || Math.abs(x) > w) return null;
      const nx = x / 14, ny = y / 18.5, d = Math.min(1, nx * nx + ny * ny), z = Math.abs(y + 3 + 2.4 * Math.abs(frac(x / 6) - .5) * 4 - 2.4);
      if (open > .1 && Math.abs(x) < 11 * open && z < .9) return r.c[0];
      if (noise(x * .55 + 9, y * .55 + 9, 8) > .74) return r.s[nx + ny > 0 ? 0 : 1];
      return pick(r.e, clamp(.1 + lambert(nx, ny, Math.sqrt(1 - d)) * .92, 0, .99));
    }, OUT);
    for (let i = 0; i < 22; i++) { const x = 5 + i * 1.7, s = i % 2 ? 1 : -1; g.line(x, 42 + hash(i, 3) * 2, x + s * 6, 41 + hash(i, 4) * 4, r.nest[(i + 1) % 4]); }
    if (open > .5) motes(g, t * 2, 4, (u, i) => [18 + i * 4 + (i - 1.5) * 4 * u, 20 - 9 * u + 12 * u * u], () => r.e[3]);
  }, .1);

  add('flower', { p: '#8a1a5a #d0347c #f8689c #ffa0b8 #ffe0dc', c: '#a8560e #f0a01e #ffd84a #fff3a0', l: '#155038 #1f7a41 #3fa845 #86d04a' }, (g, t, r) => {
    const s = 1.2 * wave(t), cx = 24 + s, cy = 17, b = .5 + .5 * wave(t, .1);
    limb(g, [[24, 46, 1.5], [24.5 + s * .3, 36, 1.4], [cx, cy + 4, 1.3]], r.l, OUT);
    leaf(g, 24, 42, -.55 + .06 * wave(t), 14, 4, r.l, OUT, 3); leaf(g, 24, 39, Math.PI + .5 - .06 * wave(t, .3), 13, 3.8, r.l, OUT, 3);
    [[0, 15.5, .6], [.5, 12, 0]].forEach(([o, len, dim], j) => { for (let i = 0; i < 8; i++) { const a = TAU * (i + o) / 8 - .3, L = len * (.9 + .12 * b), [ex, ey] = at(cx, cy, L * .72, a); egg(g, ex, ey * .94 + 1, L * .4, 3.6, r.p, r.p[0], u => j ? (u < -.3 ? -.12 : .16) : -.05, a); } });
    ball(g, cx, cy, 5.4, r.c, r.p[0]); for (let i = 0; i < 9; i++) { const [x, y] = at(cx, cy, 1 + (i % 3) * 1.5, i * 2.4); g.px(x, y, r.c[i % 2 ? 3 : 0]); }
    motes(g, t, 5, (u, i) => [cx - 6 + 13 * hash(i, 2) + 12 * u, cy - 2 - 13 * u + 3 * wave(u, i * .3)], () => r.c[3]);
  });

  add('fungus', { f: '#8a3a14 #c8641e #f09a34 #ffc968 #fff0c0', b: '#2c1c20 #46302a #644636 #836046', m: '#1d6640 #6bc04a', sp: '#ffe9b0' }, (g, t, r) => {
    limb(g, [[17, 48, 9.5], [16, 24, 8], [17, 0, 8.6]], r.b, OUT, (k, q) => (frac(q * 3.2 + .4 * Math.sin(k * 9)) < .22 ? -.22 : (noise(q * 5, k * 14, 3) - .5) * .3));
    [[12, 6, .8], [34, 4, .3], [40, 7, .9]].forEach(([y, w, p]) => { for (let i = 0; i < w; i++) g.px(9 + i, y + (i % 2), r.m[i % 2]); void p; });
    [[24, 10, 11, .1], [23, 22, 14, .4], [25, 34, 16, .7], [11, 29, 7, .9]].forEach(([x, y, w, p]) => {   // shelves, breathing slightly
      const W = w * (1 + .04 * wave(t, p)), dir = x < 15 ? -1 : 1;
      raw(g, (px, py) => {
        const u = (px - x) * dir / W; if (u < -.12 || u > 1) return null; const e = Math.pow(1 - Math.max(0, u) ** 3, .6), top = y - 4.2 * e, bot = y + 2.4 * e; if (py < top || py > bot) return null;
        if (py > y + .4) return r.f[frac(px / 2) < .5 ? 3 : 2]; const q = Math.hypot(Math.max(0, u), (py - y) / 6); return r.f[q > .86 ? 4 : frac(q * 3.2) < .4 ? 1 : 2];
      }, OUT);
    });
    motes(g, t, 14, (u, i) => [27 + hash(i, 1) * 12 + 5 * u + 2 * wave(u, i * .2), [13, 26, 38][i % 3] + 8 * u], (u) => r.sp[0]);
  });

  add('grass', { g: '#14503a #1f7a41 #3fa845 #8ad24a #d9f58a', s: '#4c2f28 #6e4734 #916446' }, (g, t, r) => {
    const bl = (x, h, lean, w, p, k) => { const s = 3.4 * wave(t, p); limb(g, [...Array(9)].map((_, i) => { const u = i / 8; return [x + (lean + s) * u * u, 43 - h * u + Math.abs(lean) * .22 * u * u, Math.max(.5, w * (1 - u * .92))]; }), r.g, OUT, (u, q) => q * .1 + (Math.abs(q) < .25 ? .16 : 0) + k); };
    [[18, 27, -9, 2.2, 0], [30, 28, 10, 2.2, .1], [22, 36, -3, 2.3, .06], [27, 34, 6, 2.3, .16]].forEach(q => bl(...q, -.18));
    [[13, 19, -9, 2.2, .3], [35, 20, 8, 2.2, .36], [20, 28, -7, 2.5, .2], [29, 25, 11, 2.4, .26], [25, 39, 1, 2.6, .12], [16, 24, -3, 2.3, .4], [33, 30, 3, 2.4, .42]].forEach(q => bl(...q, .08));
    mass(g, 7, 41, x => 40.5 + 3.4 * ((x - 24) / 17) ** 2 + noise(x * .7, 2, 4), 45.5, r.s, OUT, 3);
  });

  add('insect', { b: '#0d4a5a #13808a #2ac4b0 #8af0c8 #e0fff0', w: '#7aa8dc #b4d8f4 #e8f8ff', e: '#7a1a3a #d83a4a #ff9a7a' }, (g, t, r) => {
    const f = wave(t * 4), dy = .8 * wave(t), T = (x, y) => [24 + (x - 24) * .8 - (y - 24) * .55, 24 + (x - 24) * .5 + (y - 24) * .85 + dy];
    [[13, -1, -.35], [21, -1, .3], [13, 1, .35], [21, 1, -.3]].forEach(([y, s, a], i) => {
      const [x0, y0] = T(24, y + 2), ang = Math.atan2(.5, .8) + (s < 0 ? Math.PI : 0) + a * .8 + s * .16 * f * (i % 2 ? 1 : -1), [cx, cy] = at(x0, y0, 10.5, ang);
      raw(g, (x, y) => { const u = ((x - cx) * Math.cos(ang) + (y - cy) * Math.sin(ang)) / 10.6, v = (-(x - cx) * Math.sin(ang) + (y - cy) * Math.cos(ang)) / (3.6 - .5 * f); if (u * u + v * v > 1 || Math.abs(v) > .55 + .5 * (u + 1)) return null; return r.w[u > .62 && u < .82 && v < 0 ? 0 : frac(u * 3.4) < .2 || Math.abs(v) < .15 ? 0 : v < 0 ? 2 : 1]; }, 0x2a3a6a);
    });
    [[-1, 0], [1, 0], [-1, 3], [1, 3], [-1, -3], [1, -3]].forEach(([s, o]) => { const [x, y] = T(24 + s * 2, 13 + o), [a, b] = T(24 + s * 6, 11 + o * 1.8); g.line(x, y, a, b, r.b[0]); });
    limb(g, [T(24, 16), T(24, 30), T(24 + 1.5 * wave(t, .3), 46)].map(([x, y], i) => [x, y, [2.4, 1.7, 1.3][i]]), r.b, OUT, k => frac(k * 7) < .25 ? -.3 : undefined);
    limb(g, [[...T(24, 9), 3], [...T(24, 17), 3.4]], r.b, OUT, (k, q) => Math.abs(q) < .3 ? .15 : undefined);
    [[-2, 0], [2, 0]].forEach(([a]) => { const [x, y] = T(24 + a, 5); ball(g, x, y, 2.8, r.e, OUT); });
  });

  add('marsh', { c: '#4a2418 #7a3e22 #a8602e #d08a48', l: '#143f34 #1d6640 #379447 #6bc04a #b6e567', w: '#123a4c #1a5c68 #2a8488 #58b4a4 #b4e8cc', f: '#e8649c #ffc8d8' }, (g, t, r) => {
    pool(g, 24, 38, 22, 7.5, t, r.w, OUT, 2);
    [[9, 26, -2, .1], [15, 34, -1, .3], [23, 31, 1.5, .55], [31, 36, 2, .75], [38, 25, 3, .95]].forEach(([x, h, ln, p], i) => {
      const s = ln + 1.5 * wave(t, p), T = u => [x + s * u * u, 40 - h * u]; leaf(g, x + 1, 40, -Math.PI / 2 + (i % 2 ? .4 : -.4) + .06 * wave(t, p), h * .72, 1.9, r.l, OUT, 0);
      limb(g, [[...T(0), .9], [...T(.5), .8], [...T(1), .6]], r.l, OUT); const [a, b] = T(.92), [c, d] = T(.7); limb(g, [[a, b, 1.9], [c, d, 2.1]], r.c, OUT);
    });
    [[14, 41, 5.5, 0], [33, 40, 6.2, .5], [23, 43, 4, .3]].forEach(([x, y, R, p]) => raw(g, (a, b) => { const u = (a - x - .4 * wave(t, p)) / R, v = (b - y) / (R * .42); return u * u + v * v > 1 || (u > .1 && Math.abs(v + u * .3) < .22) ? null : r.l[v < -.3 ? 3 : 2]; }, OUT));
    group(g, OUT, L => { [[-2, 0], [2, 0], [0, -1.4], [-1, 1], [1, 1]].forEach(([a, b]) => L.disc(33 + a, 37.5 + b, 1.5, r.f[b < 0 ? 1 : 0])); L.px(33, 37, 0xffe06a); });
  });

  add('moss', { m: '#123f2c #1f6a34 #3f9a3a #7cc844 #c8ec6a', st: '#3a3c54 #5a5e78 #828799 #aeb2c0', cap: '#8a3a1a #d8742a #ffb45a' }, (g, t, r) => {
    mass(g, 3, 45, x => 29 + 9 * ((x - 23) / 21) ** 2 + 2 * noise(x * .3, 1, 5), 44, r.st, OUT, 4);
    for (let i = 0; i < 11; i++) { const x = 10 + i * 2.7, h = 9 + 6 * hash(i, 2), s = 1.6 * wave(t, i * .07), y = 24 + 5 * ((x - 23) / 16) ** 2; g.line(x, y, x + s, y - h, r.cap[0]); g.px(x + s, y - h, r.cap[2]); g.px(x + s + 1, y - h, r.cap[1]); g.px(x + s, y - h + 1, r.cap[1]); }
    const P = [[9, 33, 5], [15, 28, 6.5], [23, 25.5, 7.6], [31, 28, 6.8], [38, 33, 5], [19, 34, 5], [28, 35, 5.4], [13, 38, 3], [34, 39, 3]].map(([x, y, R], i) => [x, y - .4 * wave(t, i * .15), R]);
    const L = new Grid(); billow(L, P, r.m, OUT); for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const k = r.m.indexOf(L.get(x, y)); if (k >= 0) { const n = hash(x, y, 5); L.c[y * 48 + x] = r.m[clamp(k + (n > .72 ? 1 : n < .25 ? -1 : 0), 0, 4)]; } } g.over(L);
    motes(g, t, 5, (u, i) => [12 + i * 6 + 3 * wave(u, i * .2), 12 - 9 * u], () => r.cap[2]);
  });

  add('plankton', { a: '#0d5a5a #18988a #4ae0b0 #b8ffd0', b: '#8a3a1a #e0762a #ffb85a #fff0b0', c: '#4a2a9a #8a5ae0 #c8a0ff #f0e0ff', w: '#6fd0ee' }, (g, t, r) => {
    const d1 = 1.5 * wave(t), d2 = 1.5 * wave(t, .4), d3 = 1.5 * wave(t, .7);
    for (let i = 0; i < 16; i++) { const a = TAU * i / 16 + .15 * wave(t); g.line(...at(14, 14 + d1, 6, a), ...at(14, 14 + d1, 11 + (i % 2) * 2, a), r.c[2]); }   // radiolarian
    raw(g, (x, y) => { const d = Math.hypot(x - 14, y - 14 - d1); if (d > 7.5) return null; const c = cells(x * .42, (y - d1) * .42, 3); return c.edge < .22 ? r.c[3] : d < 3 ? r.c[1] : r.c[0]; }, OUT);
    const an = .5 + .08 * wave(t, .2), U = (x, y) => [(x - 33) * Math.cos(an) + (y - 15 - d2) * Math.sin(an), -(x - 33) * Math.sin(an) + (y - 15 - d2) * Math.cos(an)];   // diatom
    raw(g, (x, y) => { const [u, v] = U(x, y), h = 4 * Math.sqrt(Math.max(0, 1 - (v / 11) ** 2)); if (Math.abs(v) > 11 || Math.abs(u) > h) return null; return Math.abs(u) < .7 ? r.b[3] : Math.abs(u) > h - 1.1 ? r.b[1] : frac(v / 2.6) < .4 ? r.b[1] : r.b[2]; }, OUT);
    const cx = 23, cy = 34 + d3; [-1, 1].forEach(s => limb(g, [[cx - 7, cy - 1, .9], [cx - 4, cy + s * 6, .7], [cx + 7, cy + s * (9 + 1.6 * wave(t * 2)), .5]], r.a, OUT));   // copepod rowing
    [[0, .1], [3, .25], [6, .4]].forEach(([x, p]) => g.line(cx - 2 + x, cy + 3, cx + x + 2.4 * wave(t * 2, p), cy + 8, r.a[2]));
    limb(g, [[cx - 7, cy, 3.4], [cx - 1, cy, 4.2], [cx + 6, cy, 2.4], [cx + 13, cy + .8 * wave(t * 2), .8]], r.a, OUT, k => frac(k * 6) < .2 ? -.2 : undefined); g.px(cx - 8, cy - 1, 0xff5a4a); g.px(cx - 7, cy - 1, 0xff5a4a);
    [[cx + 14, -2], [cx + 14, 2]].forEach(([x, y]) => g.line(cx + 12, cy, x + 2, cy + y, r.a[3]));
    motes(g, t, 9, (u, i) => [3 + 42 * hash(i, 1) + 3 * wave(u), 45 - 42 * u], (u, i) => [r.a[2], r.b[2], r.c[2]][i % 3]);
  });

  add('shark', { s: '#26364e #3f5676 #5f7c9c #88a6c0 #b4cbdc', w: '#c8d6e4 #f0f6fa', m: '#5a1a2a', b: '#6fd0ee #d6f6ff' }, (g, t, r) => {
    const mid = x => 23 + 3.4 * Math.pow(clamp((34 - x) / 32), 1.4) * Math.sin(TAU * (t + x / 44)), half = x => { const u = (46 - x) / 40; return u < 0 || u > 1 ? 0 : 1 + 6.6 * Math.pow(Math.sin(Math.PI * Math.pow(u, .62)), .9); };
    const fin = p => plate(g, p, r.s, OUT, .42), a = mid(5), b = mid(23), c = mid(28);
    fin([[8, a], [1, a - 13], [5, a - 11.5], [11, a - 1]]); fin([[8, a], [2.5, a + 9], [6, a + 8], [11, a + 1]]);
    fin([[20, b - 5], [23, b - 16], [26, b - 15], [30, b - 5]]); fin([[12, mid(12) - 2], [12, mid(12) - 6], [16, mid(16) - 3]]);
    raw(g, (x, y) => { const h = half(x), d = (y - mid(x)) / h; if (!h || Math.abs(d) > 1) return null; if (d > .28 + .12 * Math.sin(x * .3) - (x > 34 ? .1 : 0)) return r.w[d > .8 ? 0 : 1]; if (x > 29 && x < 35 && frac(x / 2) < .4 && Math.abs(d + .1) < .32) return r.s[0]; return pick(r.s, clamp(.5 - d * .42, 0, .99)); }, OUT);
    plate(g, [[25, c + 3], [31, c + 4], [23 + wave(t), c + 16], [21 + wave(t), c + 14]], r.s, OUT, .5);
    const e = mid(39); g.disc(39.5, e - 2, 1.2, 0x0e0c18); g.px(39, e - 3, 0xffffff);
    for (let i = 0; i < 7; i++) { g.px(37 + i, e + 2.6 - i * .16 + .8, r.m[0]); if (i % 2) g.px(37 + i, e + 3.6 - i * .16, 0xffffff); }
    motes(g, t, 4, (u, i) => [38 - 18 * u + 4 * hash(i, 2), 12 - 9 * u], (u, i) => r.b[i % 2]);
  });

  add('shell', { s: '#7a2f2a #b8573a #e8945a #ffcf96 #fff2d8', p: '#a83a5a #e87a8a #ffc0b8' }, (g, t, r) => {
    const cx = 22, cy = 21, B = .175, a0 = .75 + .03 * wave(t), shine = t * 1.6 - .3, W = 27;
    raw(g, (x, y) => {
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || .1; let th = Math.atan2(dy, dx) - a0; if (th > 0) th -= TAU;     // logarithmic spiral
      const n = Math.log(d / W) / B, k = Math.ceil((n - th) / TAU); if (k > 0) return null;
      const turn = th + k * TAU, o = W * Math.exp(B * turn), i = W * Math.exp(B * (turn - TAU)), q = (d - i) / (o - i); if (q < 0 || q > 1.001) return d < 2 ? r.s[1] : null;
      const rib = frac(turn * 2.4), z = q * 2 - 1, l = lambert(dx / d * z, dy / d * z, Math.sqrt(Math.max(0, 1 - z * z)));
      if (q > .93 || q < .05) return r.s[0];
      return pick(r.s, clamp(.16 + l * .8 - (rib < .2 ? .2 : 0) + (Math.abs((x + y) / 90 - shine) < .035 ? .3 : 0), 0, .99));
    }, OUT);
    const e = at(cx, cy, 18, a0 - .02); egg(g, e[0], e[1], 9.4, 4.6, r.p, OUT, (u, v) => u * u + v * v < .5 ? -.35 : .1, a0);
    [[12, 12, .1], [36, 9, .45], [21, 36, .7]].forEach(([x, y, p]) => sparkle(g, x, y, 3 * blink(t, p, .2), 0xffffff, r.s[3]));
  });

  add('tree', { l: '#143f34 #1d6640 #379447 #6bc04a #b6e567', b: '#33211f #4e3329 #6d4a35 #8d6646', g: '#1f5a3a #38864a #6fb84c' }, (g, t, r) => {
    mass(g, 8, 40, x => 42 + 2.6 * ((x - 24) / 16) ** 2, 46, r.g, OUT, 2);
    [[-7, 45], [7, 45.4], [2, 46]].forEach(([d, y]) => limb(g, [[24, 40, 2.6], [24 + d, y, 1]], r.b, OUT));
    limb(g, [[24, 43, 4], [23.6, 34, 2.9], [24, 22, 2.4]], r.b, OUT, (k, q) => frac(q * 2 + k) < .25 ? -.15 : undefined); limb(g, [[24, 31, 1.8], [33, 23, 1.2]], r.b, OUT); limb(g, [[24, 33, 1.6], [15, 25, 1.1]], r.b, OUT);
    const s = .9 * wave(t); billow(g, [[11, 23, 7], [37, 23, 7], [15, 14, 7.6], [33, 13, 8], [24, 9, 8], [24, 20, 9], [18, 26, 5.6], [31, 27, 5.4]].map(([x, y, R], i) => [x + s * (30 - y) / 20 + .4 * wave(t, i * .2), y + .4 * wave(t, i * .3), R]), r.l, OUT, -.04);
    motes(g, t, 3, (u, i) => [15 + i * 9 + 4 * wave(u * 2, i * .3), 28 + 15 * u], () => r.l[3]);
  });

  add('worm', { w: '#7a2a3a #b04a50 #dc7a70 #f4a892 #ffd8c4', b: '#c0506a #f09a96', s: '#2f1d1e #4c2f28 #6e4734 #916446 #b5875f' }, (g, t, r) => {
    const P = [...Array(22)].map((_, i) => { const k = i / 21, a = k * 7.4 - TAU * t; return [9 + 30 * k + 1.2 * Math.cos(a), 25 + 11 * Math.sin(k * 6.2 + .5) * (1 - .25 * k) - 4 * k + 1.6 * Math.sin(a), 2.6 + 1.1 * Math.sin(Math.PI * k) + .5 * Math.sin(a)]; });
    raw(g, (x, y) => { const e = Math.hypot((x - 24) / 21, (y - 38) / 7) + .16 * (noise(x * .5, y * .5, 4) - .5); return e > 1 ? null : r.s[noise(x * .7, y * .8, 7) > .66 ? 3 : e > .8 ? 1 : 2]; }, OUT);
    limb(g, P, r.w, OUT, (k, q) => k > .68 && k < .78 ? .16 : frac(k * 26) < .32 ? -.16 : undefined, .04);
    const [hx, hy] = P[21]; g.px(hx + 1, hy, r.w[0]);
    [[7, 37], [12, 40], [36, 38], [30, 41], [41, 36], [21, 42]].forEach(([x, y], i) => ball(g, x, y, 1.8 + hash(i, 3) * 1.6, r.s, OUT));
  });

  /* ================= MATTER ================= */

  add('canyon', { k: '#5a1f2a #8c3a2e #c0603a #e8925a #ffc88a', w: '#155092 #2ba3cd #9fe8e4', gr: '#38864a #8cc052' }, (g, t, r) => {
    const mid = y => 24 + 4 * Math.sin(y * .16 + .6), gap = y => 3 + (44 - y) * .02 + (y < 16 ? 9.5 : y < 23 ? 7.6 : y < 31 ? 5.4 : 3.6);
    raw(g, (x, y) => { const c = mid(y); return y > 12 && y < 45 && Math.abs(x - c) < gap(y) + 2 ? (y > 34 ? r.w[frac((y + 3 * Math.sin(x * .8)) / 6 - t) < .24 ? 2 : Math.abs(x - c) > 2.4 ? 0 : 1] : r.k[y < 15 ? 4 : frac(y / 7) < .4 ? 2 : 1]) : null; });
    [-1, 1].forEach(s => raw(g, (x, y) => {
      const e = Math.abs(x - 24), top = 7 + 3 * noise(x * .22, 3, s + 4) + (s > 0 ? 2 : 0); if ((x - 24) * s < 0 || e > 22 || y < top || y > 44 - 4 * Math.pow(e / 22, 6)) return null;
      const d = (x - mid(y)) * s - gap(y); if (d < 0) return null;
      const b = Math.floor((y + 1.2 * noise(x * .25, 2, 8)) / 3.4), v = [.5, .72, .4, .82, .55, .34, .66, .46, .74, .3, .56, .42, .6, .4][b % 14];
      if (y < top + 1.3) return hash(Math.floor(x / 3), 5) > .6 ? r.gr[1] : r.k[4];
      return pick(r.k, clamp(v + (s > 0 ? .08 : -.12) - (d < 1.6 ? .12 : 0) - (hash(Math.floor((x + b) / 4), b, 2) > .8 ? .14 : 0), 0, .99));
    }, OUT));
    const u = frac(t); [[u * 20 + 14, 5 + wave(t)]].forEach(([x, y]) => { const f = Math.round(wave(t * 3)); g.px(x, y, 0x2a1a2a); g.px(x - 1, y - f, 0x2a1a2a); g.px(x + 1, y - f, 0x2a1a2a); g.px(x - 2, y - f, 0x2a1a2a); g.px(x + 2, y - f, 0x2a1a2a); });
  });

  add('delta', { l: '#1d6640 #379447 #6bc04a #b6e567', w: '#10336f #155092 #1b76b4 #2ba3cd #8fe6e0', s: '#c98f52 #f0cf88' }, (g, t, r) => {
    const ch = [[[24, 0], [21, 6], [25, 13]], [[25, 13], [16, 20], [10, 27], [2, 32]], [[25, 13], [25, 22], [21, 30], [21, 42]], [[25, 13], [33, 19], [38, 26], [46, 32]], [[18, 18], [16, 27], [11, 38]], [[31, 17], [31, 27], [34, 39]]];
    const disc = (x, y) => ((x - 24) / 22.5) ** 2 + ((y - 24) / 21.5) ** 2 < 1;
    const dry = (x, y) => { const a = Math.atan2(y - 10, x - 24), d = Math.hypot((x - 24) * .92, y - 10); return y < 15 + 2 * Math.sin(x * .5) || (a > 0 && d < 23 + 3 * Math.cos(a * 11) + 1.5 * Math.sin(a * 23)); };
    raw(g, (x, y) => { if (!disc(x, y)) return null; const d = [1.6, 3.6, 6].findIndex(k => dry(x, y - k)); return r.w[d === 0 ? 4 : d > 0 ? 3 : frac((y - 4 * Math.sin(x * .15)) / 7 - t) < .18 ? 3 : 2]; }, OUT);
    raw(g, (x, y) => { if (!disc(x, y) || !dry(x, y)) return null; if (!dry(x, y + 2)) return r.s[1]; const n = noise(x * .3, y * .3, 3); return y < 12 + 2 * Math.sin(x * .5) ? r.l[n > .5 ? 1 : 0] : r.l[n > .66 ? 3 : n < .34 ? 1 : 2]; }, null);
    ch.forEach((p, i) => tube(g, p.map(([x, y], j) => [x + .4, y, i ? 1.6 + j * .12 : 2.3]), (q, k, x, y) => !disc(x, y) || !dry(x, y) ? null : r.w[frac(k * 2.5 - t) < .22 ? 4 : 3], null));
  });

  add('desert', { s: '#8a4a2a #c07a3a #e8ac54 #fbd484 #fff0b8', sun: '#e84a2a #ff8a34 #ffc04a #ffe88a', d: '#6a3230 #8a4634' }, (g, t, r) => {
    raw(g, (x, y) => { const X = x + 1.3 * Math.sin(TAU * (y / 7 - t)) * smooth(16, 30, y), d = Math.hypot(X - 29, y - 19); if (d > 13.5 || y > 30) return null; return y > 17 && frac((y - 17) / 3.4 + t) < (y - 15) * .035 ? null : r.sun[clamp(Math.floor(3.9 - (y - 6) * .13), 0, 3)]; }, null);
    raw(g, (x, y) => { const top = 31 - 4 * Math.sin(x * .14 + .4); return x < 2 || x > 46 || y < top || y > 40 ? null : r.d[1]; }, OUT);
    raw(g, (x, y) => {
      const crest = x < 17 ? 38 - 14 * Math.pow(Math.sin(Math.PI / 2 * clamp((x + 4) / 21)), 1.8) : 24 + 16 * Math.pow(Math.sin(Math.PI / 2 * clamp((x - 17) / 26)), 1.2); if (x < 2 || x > 46 || y < crest || y > 45 - 3 * Math.pow(Math.abs(x - 24) / 22, 4)) return null;
      const edge = 17 + (y - 24) * .5 + 4 * Math.sin((y - 24) * .22); if (x > edge && y < 38 - (x - 17) * -.08) return r.s[y - crest < 1.2 ? 2 : frac((y + x * .3) / 5 + t) < .16 ? 1 : 0]; return r.s[y - crest < 1.3 ? 4 : frac((y * 1.1 + 1.4 * Math.sin(x * .35)) / 4.2 - t) < .24 ? 2 : 3];
    }, OUT);
    const u = t, x = 4 + 42 * u, y = 38.5 - 5 * Math.abs(Math.sin(u * TAU * 1.5)), a = u * 14; group(g, OUT, L => { for (let i = 0; i < 7; i++) L.line(...at(x, y, 3.2, a + i * .9), ...at(x, y, 3.2, a + i * .9 + 2.4), r.s[i % 2]); });
  });

  add('glass', { g: '#1f8a8a #4ac0b8 #94e8dc #d4fbf2 #ffffff', o: '#0e4a5a' }, (g, t, r) => {
    const P = [[10, 6], [31, 3], [42, 14], [38, 40], [21, 45], [6, 31]], Q = P.map(([x, y]) => [x + 2.6, y + 1.6]), sw = t * 90 - 20;
    raw(g, (x, y) => inPoly(Q, x, y) && !inPoly(P, x, y) ? r.g[1] : null, r.o[0]);
    const L = new Grid(); L.paint((x, y) => { if (!inPoly(P, x, y)) return null; const s = x + y * .55; if (Math.abs(s - sw) < 3 || Math.abs(s - sw + 7) < 1.2) return r.g[4]; if (Math.abs(s - 30) < 3.4 || Math.abs(s - 37) < 1) return r.g[3]; return r.g[(Math.floor(x) + Math.floor(y)) % 2 && y > 26 ? 1 : 2]; }, 178);
    g.over(L); P.forEach((p, i) => { const q = P[(i + 1) % 6]; g.line(...p, ...q, r.g[i < 2 || i > 4 ? 4 : i === 5 ? 3 : 0]); });
    [[31, 3, 26, 14], [26, 14, 28, 21], [26, 14, 20, 16]].forEach(q => g.line(...q, r.g[4]));
    [[10, 6, .15], [42, 14, .4], [21, 45, .65], [31, 3, .85]].forEach(([x, y, p]) => sparkle(g, x, y, 4 * blink(t, p, .2), r.g[4], r.g[3]));
  });

  add('gravel', { a: '#4a4a62 #6e7088 #9a9db0 #c6c9d4 #eceef2', b: '#5a3a34 #86604c #b48a68 #dcb890', c: '#2f4a5e #4c7488 #7ea6b0 #b4d4d4' }, (g, t, r) => {
    const st = (x, y, R, i, a = 0) => { const c = [r.a, r.b, r.a, r.c][i % 4], q = 1 + .25 * hash(i, 2), e = hash(i, 4) * 3 + a; egg(g, x, y, R * q, R * .78, c, OUT, (u, v) => (Math.abs(u * .8 + v) < .14 && i % 3 === 0 ? .25 : undefined), Math.sin(e) * .6); };
    let i = 0; [[30, 3, 3.1], [33, 5, 3.3], [36, 8, 3.4], [39, 10, 3.6], [42, 10, 3.6]].forEach(([y, n, R], j) => { for (let k = 0; k < n; k++) { const w = 4.6 + j * 4; st(24 + (k - (n - 1) / 2) * (w * 2 / n) + hash(i, 6) * 2 - 1, y - 2 + hash(i, 7) * 2, R * (.8 + .4 * hash(i, 1)), i); i++; } });
    [0, .34, .67].forEach((p, j) => { const u = frac(t + p), hit = .7; if (u < hit) { const k = u / hit; st(20 + j * 4 + 1.5 * wave(p), 1 + 25 * k * k, 2.6, j + 3, u * 12); } else { const k = (u - hit) / .3, s = j % 2 ? 1 : -1; st(20 + j * 4 + s * 13 * k, 26 + 13 * k * k - 6 * Math.sin(Math.PI * k), 2.6 * (1 - k * .2), j + 3, u * 12); } });
  });

  add('iceberg', { i: '#4a90d0 #86c4ec #c0e6f8 #ecfaff #ffffff', d: '#123a7a #1a5a9c #2a86bc #58b4d4', w: '#8fe6ee' }, (g, t, r) => {
    const b = 1.1 * wave(t), W = x => 18 + .8 * Math.sin(TAU * (x / 12 - t));
    const under = [[8, 17], [39, 17], [44, 24], [38, 34], [29, 39], [24, 46], [18, 38], [9, 33], [4, 24]].map(([x, y]) => [x, y + b]), over = [[9, 19], [12, 9], [17, 11], [23, 1], [28, 8], [33, 6], [39, 19]].map(([x, y]) => [x, y + b]);
    raw(g, (x, y) => { const e = ((x - 24) / 23) ** 2 + ((y - 31) / 16.5) ** 2; return (e < 1 || (y < 32 && Math.abs(x - 24) < 22.5)) && y > W(x) ? r.d[frac((y + 3 * Math.sin(x * .2)) / 9 - t) < .12 ? 1 : 0] : null; }, OUT);
    plate(g, under, r.d, r.d[1], .72, (x, y) => (hash(Math.floor((x + y * .5) / 7), Math.floor((y - x * .3) / 9), 3) - .5) * .5 - (y - 20) * .012);
    plate(g, over, r.i, OUT, .72, (x, y) => (x > 23.5 + (y - b) * .22 ? -.32 : 0) + (hash(Math.floor((x - y * .4) / 5), 2) - .5) * .3);
    g.paint((x, y) => Math.abs(y - W(x)) < .9 && Math.abs(x - 24) < 22.5 ? r.w[0] : null);
    motes(g, t, 5, (u, i) => [8 + 32 * hash(i, 3), 44 - 22 * u], () => r.w[0]);
  });

  add('ore', { k: '#33304a #4e4b68 #6f6c88 #9592a8 #c0bdca', o: '#8a4212 #d07c1a #f8b830 #ffe47a #ffffff' }, (g, t, r) => {
    const P = [[7, 34], [5, 21], [13, 10], [25, 5], [38, 11], [44, 25], [40, 38], [27, 44], [13, 43]];
    const V = [[[6, 26], [16, 23], [23, 28], [33, 22], [43, 27]], [[23, 28], [26, 36], [24, 44]], [[16, 23], [20, 14], [28, 7]]];
    plate(g, P, r.k, OUT, .5, (x, y) => (hash(Math.floor((x + y * .6) / 8), Math.floor((y - x * .4) / 9), 4) - .5) * .42 - (x + y - 48) * .009);
    V.forEach((p, i) => tube(g, p.map(([x, y], j) => [x, y, 1 + 1.7 * hash(i, j, 5)]), (q, k, x, y) => !inPoly(P, x, y) ? null : r.o[Math.abs(frac(t + i * .3) - k) < .1 ? 4 : q < -.2 ? 3 : q < .4 ? 2 : 1], r.k[0]));
    [[31, 33, 3.4], [13, 33, 2.7], [33, 14, 2.6]].forEach(([x, y, R], i) => { const p = [...Array(5)].map((_, j) => at(x, y, R * (.8 + .4 * hash(i, j)), j * TAU / 5 + i)); plate(g, p, r.o, r.k[0], .6); });
    [[31, 32, .1], [16, 23, .4], [34, 13, .6], [40, 25, .85]].forEach(([x, y, p]) => sparkle(g, x, y, 4 * blink(t, p, .2), r.o[4], r.o[3]));
  });

  add('oxygen', { o: '#1a3a9c #2f6ae0 #5aa4ff #a8d8ff #ffffff', b: '#8fe0ee #e4fbff', e: '#ffe06a' }, (g, t, r) => {
    const s = 1.6 * wave(t * 2), a = -.35 + .12 * wave(t), c = Math.cos(a), n = Math.sin(a), d = 8.6 + s;
    halo(g, 24, 24, 0, 21, r.o[1], 70);
    [-3, 3].forEach(k => limb(g, [[24 - 7 * c - k * n, 24 - 7 * n + k * c, 1.6], [24 + 7 * c - k * n, 24 + 7 * n + k * c, 1.6]], r.o, OUT));
    [[-1, 0], [1, .5]].forEach(([k]) => { ball(g, 24 + k * d * c, 24 + k * d * n, 9.6, r.o, OUT); });
    for (let i = 0; i < 4; i++) { const q = TAU * (t + i / 4), x = 21 * Math.cos(q), y = 9 * Math.sin(q); if (Math.sin(q) > -.3 || Math.abs(x) > 15) { const X = 24 + x * c - y * n, Y = 24 + x * n + y * c; g.disc(X, Y, 1.4, r.e[0]); } }
    motes(g, t, 7, (u, i) => [5 + 38 * hash(i, 2), 46 - 44 * u], (u, i) => r.b[i % 2]);
  });

  add('peat', { p: '#1e1418 #35221f #543628 #755036 #967048', f: '#a88a4a #6b7c34', g: '#1f5a3a #38864a #6fb84c #b4dc6a' }, (g, t, r) => {
    const br = (x, y, w, h, i) => crate(g, x, y, w, h, 5, r.p, OUT, { front: (u, v) => hash(Math.floor(u / 3 + v), Math.floor(v), i + 3) > .86 ? r.f[Math.floor(u) % 2] : frac((v + .7 * Math.sin(u * .4 + i)) / 3.2) < .3 ? -.24 : undefined, top: (u, v) => hash(Math.floor(u / 2), Math.floor(v * 3), i) > .82 ? r.f[0] : -.16 });
    br(3, 36, 18, 7.5, 1); br(23, 36, 18, 7.5, 2); br(8, 25.5, 14, 7.5, 3); br(24, 25.5, 13, 7.5, 4); br(14, 15, 18, 7.5, 5);
    [[17, 12, .1], [22, 11.5, .35], [28, 12, .6], [33, 11, .8]].forEach(([x, y, p]) => tuft(g, x, y, t + p, r.g, 4, 7));
    motes(g, t, 3, (u, i) => [12 + i * 13, 33 - 4 + 12 * u], () => 0x6fa8c8);
  });

  add('quartz', { q: '#5a5a9c #8f92cc #c4c8ee #ecf0ff #ffffff', p: '#e4a8d8 #ffd8f0', k: '#383a52 #565a74 #7c819a #a5aabd' }, (g, t, r) => {
    const A = [15, 14], B = [21, 11], C = [29, 13], D = [32, 17], T = [22, 1], a = [13, 40], b = [20, 43], c = [29, 43], d = [33, 40], tw = t * 80 - 16;
    const F = (p, v) => plate(g, p, r.q, null, v, (x, y) => Math.abs(y + x * .4 - tw * .8) < 2.2 ? .3 : noise(x * .3, y * .16, 6) > .74 ? r.p[y > 26 ? 0 : 1] : undefined, .1);
    group(g, OUT, L => { const G = g; g = L; F([A, B, b, a], .62); F([B, C, c, b], .82); F([C, D, d, c], .3); F([A, T, B], .8); F([B, T, C], .95); F([C, T, D], .42); g = G; });
    shard(g, 13, 43, -.62, 17, 3.4, r.q, OUT, tw * .4); shard(g, 35, 43, .55, 20, 3.6, r.q, OUT, tw * .4);
    mass(g, 5, 43, x => 39.5 + 3.4 * Math.abs(x - 24) / 19 + 2.4 * (hash(Math.floor(x / 3), 7) - .5), 45, r.k, OUT, 3);
    [[22, 2, .1], [15, 15, .4], [32, 18, .7], [42, 26, .9]].forEach(([x, y, p]) => sparkle(g, x, y, 5 * blink(t, p, .18), 0xffffff, r.q[3]));
  });

  add('waterfall', { w: '#1b76b4 #2ba3cd #63d1dc #b4f2f2 #ffffff', k: '#2c3048 #464c68 #68708c #929ab0 #bcc4d0', g: '#1f5a3a #38864a #6fb84c #b4dc6a' }, (g, t, r) => {
    mass(g, 3, 45, x => 8 + (Math.abs(x - 24) < 9 ? 3 : 0) + 2 * noise(x * .3, 1, 8), 42, r.k, OUT, 7);
    [-1, 1].forEach(s => raw(g, (x, y) => { const e = (x - 24) * s; return e > 8.5 && e < 21.5 && y > 6.5 + 1.6 * noise(x * .5, 2, 3) && y < 10 + 2.6 * noise(x * .7, 5, 3) + (e > 15 ? 1 : 0) ? r.g[y < 8.6 ? 3 : 2] : null; }, OUT));
    raw(g, (x, y) => { const w = 8 + (y - 10) * .05; if (Math.abs(x - 24) > w || y < 9 || y > 40) return null; const c = Math.floor((x - 24 + 20) / 2.2), f = frac((y / 34) * 2 - t * (1 + c % 2) + hash(c, 3)); return r.w[y < 11 ? 2 : f < .18 ? 4 : f < .42 ? 3 : c % 3 ? 2 : 1]; }, OUT);
    pool(g, 24, 41, 20, 4.6, t, r.w, OUT, 2);
    billow(g, [...Array(9)].map((_, i) => { const u = frac(t * 2 + i / 9), a = i * 2.4; return [24 + 9 * Math.cos(a) * (.5 + u * .6), 40 - 5 * u, 3.4 * (1 - u * .5)]; }), r.w.slice(2), null, .3);
    motes(g, t, 12, (u, i) => [24 + (hash(i, 2) - .5) * 26 * (.5 + u), 36 - 14 * Math.sin(Math.PI * u) * hash(i, 4)], () => r.w[4]);
  });

  /* ================= SKY ================= */

  add('blizzard', { s: '#7f9ad0 #b4c8ec #e2ecfa #ffffff', l: '#1c3a4c #2c5a66 #4a8080 #9ac4c4', w: '#a8d4f8' }, (g, t, r) => {
    const sw = 1 + 1.4 * wave(t * 2);
    [[34, 41, 24], [14, 42, 32], [26, 44, 26]].forEach(([x, f, h], i) => pine(g, x, f, h, [r.l[0], r.l[1], r.l[2], r.s[1], r.s[3]], M.bark[1], OUT, 3 + sw * (i ? 1 : .7)));
    mass(g, 2, 46, x => 40 + 1.8 * Math.sin(x * .25 + 1), 45, r.s, OUT, 8);
    for (let i = 0; i < 9; i++) {                                         // gusts wrapping across the trees
      const u = frac(t * (1 + i % 2) + hash(i, 1)), y = 4 + i * 4.4, x = -14 + 66 * u, len = 9 + 9 * hash(i, 2);
      tube(g, [[x - len, y + 2, .5], [x - len * .4, y - .8, 1.4], [x, y + .8, .7]], (q) => r.s[q < 0 ? 3 : 2], null);
    }
    for (let i = 0; i < 34; i++) { const u = frac(t * (1 + i % 3) + hash(i, 5)), x = -4 + 56 * u, y = 50 * hash(i, 6) + 9 * u; g.px(x, y, r.s[3]); if (i % 3 === 0) { g.px(x + 1, y, r.s[3]); g.px(x, y + 1, r.s[2]); g.px(x + 1, y + 1, r.s[2]); } }
  }, .3);

  add('hurricane', { c: '#6f86bc #a4b8dc #d4e0f2 #f6faff #ffffff', w: '#0c2a5c #124684 #1b6cac #2f9cc8' }, (g, t, r) => {
    raw(g, (x, y) => { const d = Math.hypot(x - 24, (y - 24) * 1.12); return d > 22.5 ? null : r.w[d > 20.5 ? 0 : noise(x * .3, y * .3, 4) > .6 ? 2 : 1]; }, OUT);
    raw(g, (x, y) => {
      const dx = x - 24, dy = (y - 24) * 1.12, d = Math.hypot(dx, dy); if (d > 21 || d < 2.6) return null;
      const a = Math.atan2(dy, dx) / TAU, q = frac(a * 2 + Math.log(d) * 1.05 + t * 2), n = noise(x * .45, y * .45, 7), width = 1.02 - d * .037 + (n - .5) * .35; if (d > 8.5 && q > width) return null;
      return r.c[clamp(Math.floor((d < 5 ? 4.6 : 3.9) - q * 3.2 + n * 1.6), 0, 4)];
    }, r.w[0]);
    g.disc(24, 24, 2.5, r.w[2]); g.px(23, 23, r.w[3]);
  });

  add('rainbow', { r: '#d0284a #f0702a #ffd23a #48c060 #3090e8 #7a48d0', c: '#8494bd #a9b8d8 #cbd7ea #e8eff8 #ffffff', b: '#ffffff' }, (g, t, r) => {
    raw(g, (x, y) => { const d = Math.hypot(x - 24, y - 38); if (d > 21.5 || d < 9.5 || y > 40) return null; const k = Math.floor((21.5 - d) / 2), a = Math.atan2(38 - y, x - 24) / Math.PI; return Math.abs(a - (1.25 - t * 1.5)) < .05 ? [0xff8aa0, 0xffb888, 0xfff2a0, 0xa0f0b0, 0x98d0ff, 0xc8a8ff][k] : r.r[k]; }, OUT);
    const cl = (x, p) => billow(g, [[-5, 1, 4.6], [0, -2.4, 5.8], [5.4, .6, 4.8], [-1, 2.4, 4.6], [3, 2.8, 4]].map(([a, b, R], i) => [x + a + .6 * wave(t, p), 38 + b + .4 * wave(t, p + i * .2), R + .3 * wave(t, i * .3)]), r.c, OUT);
    cl(10, 0); cl(38, .5);
    for (let i = 0; i < 6; i++) { const u = frac(t + i / 6), x = 14 + i * 4; g.px(x, 26 + 18 * u, 0x8fdcfa); g.px(x, 27 + 18 * u, 0x3aa4ea); }
  });

  add('thunder', { y: '#f08a1e #ffc62e #ffee7a #ffffff', v: '#3a3390 #6258d0 #9c94f8 #dcd8ff', c: '#2a2c4c #41466c #626a94 #929cc0' }, (g, t, r) => {
    const p = frac(t * 2), hit = 1 - p, sh = p < .25 ? (Math.floor(t * 32) % 2 ? 1 : -1) : 0;
    [-1, 1].forEach(s => [0, 1, 2].forEach(i => {                         // shock fronts, thick and jagged
      const R = 9 + i * 5.2 + 3 * p, w = (i === Math.floor(p * 3) ? 2.7 : 1.6);
      raw(g, (x, y) => { const dx = (x - 24) * s, dy = y - 26, a = Math.atan2(dy, dx), d = Math.hypot(dx, dy) + 1.5 * (Math.abs(frac(a * 2.6 + i * .5) - .5) * 4 - 1); return dx > 0 && Math.abs(a) < .78 && Math.abs(d - R) < w / 1.6 ? r.v[clamp((i === Math.floor(p * 3) ? 3 : 1) + (dy < 0 ? 1 : 0) - (i > 1 ? 1 : 0), 0, 3)] : null; }, OUT);
    }));
    plate(g, [[26, 13], [17, 29], [23, 29], [19, 45], [32, 24], [25.5, 24], [30, 13]].map(([x, y]) => [x + sh, y]), r.y, r.y[0], .6 + .35 * hit);
    billow(g, [[13, 10, 5.4], [20, 7, 6.4], [29, 7, 6.6], [36, 10.5, 5.2], [24, 12, 5.6]].map(([x, y, R], i) => [x + sh * .6, y + .3 * wave(t, i * .2), R + .6 * hit]), r.c, OUT, .18 * hit);
  }, .06);

  add('tide', { w: '#10336f #155092 #1b76b4 #2ba3cd #63d1dc #c6f6f2', s: '#8a5a34 #b8803e #e0b464 #f6dc98 #fff2c8', k: '#3a3c54 #5a5e78 #828799 #aeb2c0', p: '#4e3329 #8d6646 #c49a68' }, (g, t, r) => {
    const lv = 25 - 9 * wave(t), slope = x => 13 + 27 * smooth(46, 6, x) - 2 * Math.sin(x * .3);
    raw(g, (x, y) => { if (x < 2 || x > 46 || y > 44 - 3 * Math.pow(Math.abs(x - 24) / 22, 6)) return null; const s = slope(x), q = lv + 1.1 * Math.sin(TAU * (x / 14 - t * 2)); if (y < s) return y > q ? (y - q < 1.1 ? r.w[5] : r.w[y - q < 3 ? 4 : y - q < 8 ? 3 : 2]) : null; const wet = y < 36 && y - s < 3 && s > 15; return r.s[y - s < 1.2 ? (wet && s > lv - 2 ? 1 : 4) : noise(x * .4, y * .5, 3) > .7 ? 1 : wet ? 2 : y > 38 ? 0 : 3]; }, OUT);
    for (let i = 0; i < 7; i++) box(g, 8, 8 + i * 4.4, 3, 4.4, r.p, OUT, i % 2 ? .3 : .9);                   // gauge post
    g.paint((x, y) => { const q = lv + 1.1 * Math.sin(TAU * (x / 14 - t * 2)); return x > 6 && x < 13 && y > q && y < slope(x) ? (y - q < 1.1 ? r.w[5] : r.w[3]) : null; }, 170);
    egg(g, 29, slope(29), 3.8, 3, r.k); g.paint((x, y) => { const q = lv + 1.1 * Math.sin(TAU * (x / 14 - t * 2)); return x > 24 && x < 34 && y > q && y < slope(29) ? r.w[3] : null; }, 130);
    group(g, OUT, L => L.paint((x, y) => { const dx = x - 38, dy = (y - 19) * 1.2, d = Math.hypot(dx, dy); return d < 2.2 + 1.5 * Math.cos(Math.atan2(dy, dx) * 5 + 1) ? 0xff7a4a : null; }));
  });

  add('tornado', { f: '#3c4058 #5c627e #848ba6 #b2b8ca #dde0e8', c: '#2a2e48 #41476a #626a90 #8c96b8', d: '#6e4734 #a8764e #379447' }, (g, t, r) => {
    const cx = k => 24 + 5 * Math.sin(k * 3.2 + .4 + .5 * wave(t)) * k - 1 + 1.2 * wave(t, k * .7), w = k => 17.5 * Math.pow(1 - k, 1.35) + 2;
    billow(g, [[9, 7, 5], [17, 5, 6], [27, 5, 6.4], [36, 6, 5.6], [41, 9, 4]].map(([x, y, R], i) => [x + 1.2 * wave(t, i * .2), y, R]), r.c, OUT);
    raw(g, (x, y) => { const k = (y - 7) / 36; if (k < 0 || k > 1) return null; const c = cx(k), W = w(k), q = (x - c) / W; if (Math.abs(q) > 1 + .08 * Math.sin(y * 2.2 + TAU * t)) return null; const b = frac((y + 2.4 * Math.sqrt(Math.max(0, 1 - q * q)) * -1.6) / 5.2 - q * .22 - t * 2); return pick(r.f, clamp(.62 - q * .34 + (b < .3 ? .26 : b > .72 ? -.24 : 0), 0, .99)); }, OUT);
    raw(g, (x, y) => { const e = ((x - cx(1)) / 13) ** 2 + ((y - 43) / 3.2) ** 2; return e > 1 ? null : r.d[frac(Math.atan2(y - 43, x - cx(1)) / TAU * 5 + t * 2) < .4 ? 1 : 0]; }, OUT);
    for (let i = 0; i < 12; i++) { const a = TAU * (t * 2 + hash(i, 1)), k = .35 + .6 * hash(i, 2), y = 7 + 36 * k, R = w(k) + 5 + 5 * hash(i, 3), x = cx(k) + R * Math.cos(a); if (Math.sin(a) > -.2) { g.px(x, y + 2 * Math.sin(a), r.d[i % 3]); g.px(x + 1, y + 2 * Math.sin(a), r.d[i % 3]); if (i % 2) g.px(x, y + 1 + 2 * Math.sin(a), r.d[i % 3]); } }
  });
})(typeof window !== 'undefined' ? window : globalThis);
