/* Tier 5, assembled from lib.js and families.js. */
(function (root) {
  'use strict';
  const { TAU, clamp, mix, smooth, frac, wave, hash, noise, cells, pick, Grid, inPoly, lambert, sparkle, blink } = root.EL;
  const { body, billow, ball, halo, mass, motes, pine, tube, leaf, shard, hollow } = root.LIB;
  const { M, OUT, add, tone, raw, group, mirror, rot, at, plate, box, egg, limb, quad, lathe, crate, iso, isoP, gable, S, form, flame, fire, smoke, pool, sea, stars, arcs, glow, tree, tuft, beast, fowl, person, wheel, gear, windows, bricks, planks, ingot, cottage, pillar, rocket, dish, panel, car, glassy, globe, land, hoop, text } = root.KIT;

  /* ================= PLANTS AND FUNGI ================= */

  add('bark', { b: '#2c1a1c #4e3029 #7a4c33 #a87246 #d4a06a', i: '#c98f52 #f0cf98 #fff0cc', m: '#1d6640 #6bc04a' }, (g, t, r) => {
    const curl = 3 + 1.2 * wave(t);
    raw(g, (x, y) => {                                                   // a curling slab, inner side pale
      const top = 4 + 2.5 * Math.sin(x * .7) + 1.2 * Math.sin(x * 1.9), bot = 44 - 2.5 * Math.sin(x * .8 + 1), k = (y - 24) / 20, L = 9 + 1.5 * Math.sin(y * .3), R = 36 + curl * k * k + Math.sin(y * .45);
      if (y < top || y > bot || x < L || x > R + 4) return null;
      if (x > R) return r.i[y - top < 2 ? 2 : 1]; if (x > R - 1) return r.b[0];
      const u = (x - L) / (R - L), c = cells(x * .2 + .5 * Math.sin(y * .12), y * .085, 5), z = lambert(u * 1.7 - .85, 0, .6);
      if (c.edge < .13) return r.b[0]; if (c.edge < .2) return r.b[1];
      return pick(r.b, clamp(.3 + z * .5 + (c.id - .5) * .3 + (c.edge > .5 ? .1 : 0), 0, .99));
    }, OUT);
    [[14, 30], [15, 32], [13, 33], [16, 34], [14, 35], [28, 12], [29, 13]].forEach(([x, y], i) => { g.disc(x, y, 1.4, r.m[i % 2]); });
    const u = t, x = 13 + 18 * u, y = 38 - 28 * u + 2 * wave(t * 2); group(g, OUT, L => { L.px(x, y, 0xd83a2a); L.px(x + 1, y, 0xd83a2a); L.px(x, y + 1, 0xd83a2a); L.px(x + 1, y + 1, 0x8a1a1a); L.px(x + 1, y - 1, 0x22141c); });
  });

  add('cactus', { c: '#0f4a3a #1f7a4a #3fa858 #7cd06a #c0f08c', f: '#d0347c #ff8ab0 #ffe0a0', s: '#a8713f #e8bd70 #f8d991', sp: '#fff6d0' }, (g, t, r) => {
    mass(g, 5, 43, x => 40 + 3 * ((x - 24) / 19) ** 2 + .5 * Math.sin(x), 45, r.s, OUT, 3);
    const b = .5 * wave(t), rib = (k, q) => frac(q * 2.2 + .1) < .22 ? -.22 : undefined, arm = p => limb(g, p, r.c, OUT, rib);
    arm([[24, 31, 3.4], [13, 30.5, 3.5], [11.5, 26, 3.5], [11.5, 17 - b, 3.3]]); arm([[24, 25, 3.2], [34, 24.5, 3.2], [36.5, 20, 3.2], [36.5, 12 - b, 3]]);
    limb(g, [[24, 42, 6], [24, 26, 6.4 + b * .3], [24, 10 - b, 5.8]], r.c, OUT, rib);
    for (let i = 0; i < 20; i++) { const x = [18.5, 21, 24, 27, 29.5][i % 5], y = 10 + Math.floor(i / 5) * 8 + (i % 2) * 3; g.px(x, y, r.sp[0]); g.px(x + (x < 24 ? -1 : 1), y - 1, r.sp[0]); }
    const o = .6 + .4 * wave(t, .2); [[24, 4 - b, 3], [11.5, 13.5 - b, 2.2], [36.5, 9 - b, 2.2]].forEach(([x, y, R]) => group(g, OUT, L => { for (let i = 0; i < 5; i++) { const [a, c] = at(x, y, R * (.5 + .4 * o), Math.PI * (1.05 + i * .225)); L.disc(a, c, R * .5, r.f[i % 2]); } L.disc(x, y, 1, r.f[2]); }));
  });

  add('forest', { l: '#0f3a34 #1a5a40 #2f8a48 #5cb850 #a4dc62', k: '#143a48 #1f5058', b: '#33211f #4e3329 #6d4a35', g: '#1f5a3a #38864a #6fb84c' }, (g, t, r) => {
    [[7, 33, 20], [16, 32, 25], [27, 32, 27], [38, 33, 22]].forEach(([x, f, h], i) => pine(g, x, f, h, r.k, r.k[0], OUT, .6 * wave(t, i * .2)));
    mass(g, 2, 46, x => 33 + 3 * ((x - 24) / 22) ** 2, 45, r.g, OUT, 6);
    pine(g, 9, 40, 24, r.l, r.b[1], OUT, 1 * wave(t, .1)); pine(g, 40, 40, 25, r.l, r.b[1], OUT, 1 * wave(t, .5));
    tree(g, 19, 41, 25, 8, t, { rm: r.l, p: .2, w: 1.7 }); tree(g, 31, 42, 23, 7.6, t, { rm: r.l.map((_, i) => r.l[Math.min(4, i + 1)]), p: .6, w: 1.7 }); pine(g, 25, 45, 15, r.l, r.b[1], OUT, .8 * wave(t, .8));
    [[13, 43], [36, 44], [6, 42]].forEach(([x, y], i) => tuft(g, x, y, t + i * .3, r.g, 3, 3));
  });

  add('fruit', { a: '#6a1024 #b01e30 #e83a3a #ff7a5a #ffc0a0', l: '#1d6640 #379447 #8ad24a', b: '#4e3329 #8d6646', w: '#ffffff #8fdcfa' }, (g, t, r) => {
    const a = .07 * wave(t), T = p => rot(p, a, 24, 4);
    limb(g, T([[24, 17, 1.4], [25, 9, 1.2], [28, 3, 1.5]]), r.b, OUT);
    const [lx, ly] = T([[26, 9]])[0]; leaf(g, lx, ly, .12 + a + .08 * wave(t, .2), 15, 4.6, r.l, OUT, 2);
    const [cx, cy] = T([[24, 29]])[0];
    raw(g, (x, y) => { const u = x - cx, v = y - cy, w = Math.abs(u), dip = v < 0 ? 5.5 * Math.exp(-((w / 5) ** 2)) : 2.2 * Math.exp(-((w / 4) ** 2)); const R = 15.6, X = u / (R + 1.4), Y = (v < 0 ? (v - 0) / (R - dip) : v / (R - dip)), d = X * X + Y * Y; if (d > 1) return null; const l = lambert(X, Y, Math.sqrt(1 - d)); return pick(r.a, clamp(.08 + l * .84 + (noise(u * .8 + 40, v * .22 + 40, 4) > .7 ? .12 : 0), 0, .99)); }, OUT);
    g.disc(cx - 6.5, cy - 6, 2.4, r.a[4]); g.px(cx - 8, cy - 7, r.w[0]); g.px(cx - 7, cy - 8, r.w[0]);
    const u = frac(t); if (u < .55) { g.px(cx + 5, cy + 2 + 12 * u * u * 3, r.w[1]); g.px(cx + 5, cy + 1 + 12 * u * u * 3, r.w[0]); }
  });

  add('grain', { g: '#7a4a12 #b87c1e #e8b43a #ffdc6e #fff4b8', s: '#5a7a2a #8cae3c #c4d45a', sk: '#6a4a2a #a87c4a' }, (g, t, r) => {
    [[24, 0, 0, 33], [15, -7, .15, 27], [33, 7, .3, 27]].sort((a, b) => a[3] - b[3]).forEach(([x, ln, p, h]) => {
      const s = 1.6 * wave(t, p), P = u => [24 + (x - 24) * .35 * (1 - u) + (x - 24) * u + (ln + s) * u * u, 46 - (h + 9) * u];
      limb(g, [0, .3, .6, 1].map(u => [...P(u), 1]), r.s, OUT);
      for (let i = 0; i < 12; i++) { const u = .5 + .5 * i / 12, [a, b] = P(u), sd = i % 2 ? 1 : -1, an = -Math.PI / 2 + sd * .62 + (ln + s) * .04, [c, d] = at(a + sd * 2.2, b, 1.6, an); limb(g, [[a + sd, b + 1, 1.5], [c + sd * .8, d - 1, 1.9], [c + sd * 1.8, d - 3.4, .6]], r.g, OUT); g.line(c + sd * 2, d - 4, c + sd * 3.6, d - 8, r.g[3]); }
      const [a, b] = P(1); limb(g, [[a, b + 1, 1.7], [a + s * .1, b - 4, .6]], r.g, OUT);
    });
    motes(g, t, 5, (u, i) => [10 + 28 * hash(i, 2) + 5 * u, 16 + 26 * u], () => r.g[3]);
  });

  add('grassland', { g: '#1f5a3a #38864a #6fb84c #b4dc6a #e8f59a', sk: '#c98f52', b: '#4c2f28 #6e4734', f: '#ffd84a #ff8ab0 #ffffff' }, (g, t, r) => {
    const top = x => 23 + 3 * Math.sin(x * .16) + 1.5 * Math.sin(x * .37 + 2);
    raw(g, (x, y) => {
      if (x < 1.5 || x > 46.5) return null; const T = top(x), wv = frac(x / 17 - t + y * .03), h = 5 + 2.5 * hash(Math.floor(x), 3) + (wv < .3 ? -1.8 : 0); if (y < T - h || y > 45 - 3 * Math.pow(Math.abs(x - 24) / 22, 5)) return null;
      if (y > 42.5 - 3 * Math.pow(Math.abs(x - 24) / 22, 5)) return r.b[1];
      const row = Math.floor((y - T) / 3.6), sh = Math.sin(row * 2.1) * 3, tip = frac((y - T) / 3.6 + hash(Math.floor(x + sh), row, 6) * .9), w2 = frac(x / 17 - t + row * .11);
      return r.g[clamp((w2 < .26 ? 3 : 2) + (tip < .3 ? 1 : tip > .75 ? -1 : 0) - (y < T ? 0 : row > 3 ? 1 : 0), 0, 4)];
    }, OUT);
    for (let i = 0; i < 9; i++) { const x = 5 + i * 4.8, y = 29 + 10 * hash(i, 2), s = Math.round(.9 * wave(t, -x / 17)); g.px(x + s, y - 1, r.f[i % 3]); g.px(x + s - 1, y, r.f[i % 3]); g.px(x + s + 1, y, r.f[i % 3]); g.px(x + s, y, 0xffa83a); g.px(x + s, y + 1, r.f[i % 3]); }
    const L = (x, y, p) => { const f = Math.round(1.5 * wave(t * 2, p)); [[0, 0], [-1, -f], [1, -f], [-2, -f], [2, -f]].forEach(([a, b]) => g.px(x + a, y + b, 0xffe9b0)); }; L(12 + 6 * wave(t), 12 + 3 * wave(t * 2), 0); L(34 + 5 * wave(t, .4), 9 + 3 * wave(t * 2, .3), .3);
  });

  add('lichen', { a: '#3a6a5a #6a9c80 #a4ccA0 #d8f0c4 #f6ffe4', o: '#a84a14 #e8842a #ffc05a', k: '#2f2c44 #4a4762 #6a6782 #8c8aa2' }, (g, t, r) => {
    plate(g, [[4, 38], [8, 16], [19, 6], [35, 8], [45, 24], [42, 41], [24, 45]], r.k, OUT, .5, (x, y) => (hash(Math.floor((x - y * .5) / 8), Math.floor((y + x * .3) / 9), 3) - .5) * .4);
    const ros = (cx, cy, R, rm, p) => raw(g, (x, y) => { const dx = x - cx, dy = y - cy, a = Math.atan2(dy, dx), d = Math.hypot(dx, dy), W = (R + .7 * wave(t, p)) * (1 + .13 * Math.sin(a * 7 + p * 9) + .08 * Math.sin(a * 13 + 1)); if (d > W) return null; const q = d / W, lobe = Math.abs(Math.sin(a * 6.5 + p * 5 + Math.sin(d) * .3)); const n = rm.length - 1; return rm[clamp(Math.round(q > .82 ? n : q > .3 && lobe < .28 ? 0 : 1 + q * (n - 1.6) - (dx + dy > 0 ? .5 : 0)), 0, n)]; }, OUT);
    ros(18, 22, 11, r.a, 0); ros(34, 33, 7.6, r.a, .4); ros(33, 16, 5.6, r.o, .2); ros(15, 38, 4, r.o, .7);
    [[16, 20], [20, 24], [17, 26], [21, 19], [34, 32], [36, 35], [32, 35]].forEach(([x, y], i) => { g.disc(x, y, 1.5, r.o[0]); g.px(x - 1, y - 1, r.o[blink(t, i / 7, .4) > .5 ? 2 : 1]); g.px(x, y - 1, r.o[1]); });
  });

  add('mushroom', { c: '#6a1024 #a81c2c #e0342e #ff6a4a #ffa88a', s: '#b09a8a #dccdb8 #f6ecd8 #ffffff', g: '#4c2f28 #6e4734 #916446', m: '#6bc04a' }, (g, t, r) => {
    mass(g, 7, 41, x => 41 + 2.4 * ((x - 24) / 17) ** 2, 45.5, r.g, OUT, 5);
    const one = (x, foot, h, R, p) => {
      const q = 1 + .04 * wave(t, p), cy = foot - h, w = R * q, H = R * .82 / q; limb(g, [[x - .3, foot, R * .34], [x + .4, foot - h * .5, R * .26], [x, cy, R * .3]], r.s, OUT);
      raw(g, (a, b) => { const u = (a - x) / w, v = (b - cy - 1) / (R * .3); return u * u * 1.1 + v * v < 1 && b > cy - 1 ? r.s[frac(u * 5) < .4 ? 0 : 1] : null; }, OUT);
      raw(g, (a, b) => { const u = (a - x) / w, v = (b - cy - R * .1) / H; if (v > .16 - .16 * u * u || u * u + v * v > 1) return null; for (const [su, sv, sr] of [[-.42, -.42, .2], [.18, -.66, .17], [.5, -.24, .18], [-.05, -.2, .16], [-.78, -.08, .12], [.82, 0, .1]]) if (Math.hypot(u - su, (v - sv) * 1.2) < sr) return r.s[u - su + v - sv > .1 ? 1 : 3]; return pick(r.c, clamp(.12 + .86 * lambert(u, v, Math.sqrt(Math.max(0, 1 - u * u - v * v))), 0, .99)); }, OUT);
    };
    one(35, 41, 11, 7, .4); one(20, 43, 23, 15, 0); one(9, 43, 7, 4.6, .7);
    motes(g, t, 9, (u, i) => [8 + 26 * hash(i, 2) + 2 * wave(u, i * .3), 24 + 14 * u], () => 0xffe9b0);
  });

  add('root', { b: '#3a221e #5e3a2a #8a5a3a #b88456 #e0b484', s: '#241618 #38231f #4c2f28', g: '#38864a #6fb84c', w: '#8fdcfa #3aa4ea' }, (g, t, r) => {
    box(g, 3, 10, 42, 35, r.s, OUT, .6, 5, (x, y) => noise(x * .3, y * .3, 6) > .66 ? -.3 : hash(Math.floor(x / 2), Math.floor(y / 2), 4) > .94 ? .3 : undefined); for (let x = 4; x < 44; x++) { g.px(x, 10, r.g[1]); g.px(x, 11, r.g[hash(x, 2) > .4 ? 1 : 0]); if (hash(x, 5) > .6) g.px(x, 12, r.g[0]); }
    const R = [[[24, 12, 4.6], [23, 22, 3], [25, 32, 1.9], [23, 43, .7]], [[22, 15, 3], [14, 20, 2.1], [9, 29, 1.2], [8, 38, .6]], [[26, 15, 3], [34, 19, 2.1], [38, 27, 1.3], [42, 34, .6]], [[24, 23, 1.9], [17, 30, 1.2], [15, 40, .6]], [[24, 25, 1.8], [32, 32, 1.1], [33, 41, .6]], [[14, 20, 1.3], [6, 22, .6]], [[34, 19, 1.3], [41, 21, .6]]];
    R.slice().reverse().forEach(p => limb(g, p, r.b, r.s[0], (k, q) => Math.abs(q) > .6 ? -.1 : undefined)); limb(g, [[24, 1, 3.4], [24, 8, 3.8], [24, 14, 5]], r.b, OUT, (k, q) => frac(q * 2) < .2 ? -.18 : undefined);
    R.slice(0, 5).forEach((p, i) => { [0, .5].forEach(o => { const u = 1 - frac(t + i * .2 + o), k = u * (p.length - 1), j = Math.min(p.length - 2, Math.floor(k)), f = k - j; g.px(mix(p[j][0], p[j + 1][0], f), mix(p[j][1], p[j + 1][1], f), r.w[0]); }); });   // water drawn upward
  });

  add('sap', { s: '#a8440e #e8821a #ffb83a #ffe07a #ffffff', b: '#2c1a1c #4e3029 #7a4c33 #9c6a42', i: '#d8a868 #f4d8a0' }, (g, t, r) => {
    limb(g, [[24, -6, 17], [24, 54, 17]], r.b, OUT, (k, q) => { const x = q * 17, y = k * 60; return frac(x / 5.5 + .3 * Math.sin(y * .2 + Math.floor(x / 5.5) * 2)) < .22 ? -.26 : (hash(Math.floor(x / 5.5), Math.floor(y / 8), 3) - .5) * .2; });
    raw(g, (x, y) => { const e = ((x - 24) / 6.4) ** 2 + ((y - 12) / 8.6) ** 2; return e > 1 ? null : r.i[e > .62 ? 0 : 1]; }, r.b[0]);
    const len = 15 + 3 * wave(t); limb(g, [[24, 11, 3.6], [24.6, 18, 3], [23.6, 23, 2.4], [24, 18 + len, 3.4]], r.s, r.s[0], (k, q) => q > -.6 && q < -.3 ? .25 : undefined, .1); limb(g, [[28.5, 14, 1.8], [29, 22, 1.4], [29, 27 - len * .15, 2]], r.s, r.s[0]);
    const u = frac(t + .2); if (u < .5) { const y = 36 + 40 * u * u; ball(g, 24, y, 2, r.s, r.s[0]); }
    sparkle(g, 22, 13, 3 * blink(t, .55, .25), r.s[4], r.s[3]);
  });

  add('seed', { s: '#4a2414 #7e431f #b8702e #e6a44e #ffd890', l: '#1d6640 #379447 #8ad24a #d0f07c', d: '#2f1d1e #4c2f28 #6e4734', w: '#fff4d0' }, (g, t, r) => {
    const o = .5 + .5 * wave(t, -.25), a = -.32;
    mass(g, 4, 44, x => 38 + 3 * ((x - 24) / 20) ** 2, 45, r.d, OUT, 4);
    limb(g, [[25, 38, .7], [26, 34, 1]], r.l, OUT);
    raw(g, (x, y) => { const u = (x - 22) * Math.cos(a) + (y - 27) * Math.sin(a), v = -(x - 22) * Math.sin(a) + (y - 27) * Math.cos(a), k = (v + 15) / 28; if (k < 0 || k > 1) return null; const w = 12.4 * Math.pow(Math.sin(Math.PI * Math.pow(k, .72)), .72), q = u / w; if (Math.abs(q) > 1) return null; if (Math.abs(q - .1) < .07 + .05 * o && k > .06 && k < .8) return r.s[0]; return pick(r.s, clamp(.14 + .8 * lambert(q, (k - .55) * 1.5, Math.sqrt(1 - q * q * .98)) + (frac(q * 3.5) < .24 ? -.12 : 0), 0, .99)); }, OUT);
    const S = [[22, 13], [23.5, 8], [27, 5 - 2 * o]]; limb(g, S.map(([x, y], i) => [x, y + 1, 1.7 - i * .2]), r.l, OUT); leaf(g, 27, 6 - 2 * o, -.15 - .5 * o, 11, 3.2, r.l, OUT, 1); leaf(g, 27, 6 - 2 * o, Math.PI + .25 + .5 * o, 8, 2.8, r.l, OUT, 1);
    sparkle(g, 15, 24, 2.6 * blink(t, .1, .3), 0xffffff, r.w[0]);
  });

  add('vine', { l: '#143f34 #1d6640 #379447 #6bc04a #b6e567', b: '#33211f #4e3329 #6d4a35 #8d6646', f: '#7a50cc #c8a0ff #fff0b0' }, (g, t, r) => {
    const helix = front => { for (let s = 0; s < 3; s++) { const P = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * (i / 8) + (front ? 0 : Math.PI), y = 42 - s * 14.5 - (front ? 0 : 7.2) - i * .9; P.push([24 - Math.cos(a) * 11.5, y + Math.sin(a) * 3.2, 1.7]); } limb(g, P, r.l, OUT, null, front ? 0 : -.25); } };
    helix(false); limb(g, [[24, 50, 7.6], [24.5, 24, 6.6], [24, -4, 7]], r.b, OUT, (k, q) => frac(q * 2.6 + .3 * Math.sin(k * 14)) < .2 ? -.22 : undefined); helix(true);
    [[12, 40, 1], [35, 36, 0], [13, 27, 1], [36, 21, 0], [12, 12, 1], [35, 7, 0], [22, 42, 0], [27, 27, 0], [22, 13, 1]].forEach(([x, y, f], i) => { const a = (f ? Math.PI - .5 : .5) + .16 * wave(t, i * .13); leaf(g, x, y, a, 9.5, 3.6, r.l, OUT, 1.5); });
    [[17, 33, 0], [31, 14, .4]].forEach(([x, y, p]) => group(g, OUT, L => { for (let i = 0; i < 5; i++) { const [a, b] = at(x, y, 2 + .3 * wave(t, p), i * TAU / 5); L.disc(a, b, 1.3, r.f[1]); } L.px(x, y, r.f[2]); }));
  });

  add('yeast', { y: '#8a5a1a #c8923a #f0c86a #fdeaa8 #fffbe0', n: '#a8501a #e08a3a', b: '#ffffff #cfe8f0', o: '#4a2a14' }, (g, t, r) => {
    const cell = (x, y, R, p, bud) => { const [bx, by] = at(x, y, R * (1 + .12 * bud), p * TAU); if (bud > .05) ball(g, bx, by, R * .66 * bud, r.y, r.o[0]); ball(g, x, y, R, r.y, r.o[0]); ball(g, x + R * .2, y + R * .2, R * .34, r.n, null); g.px(x - R * .5, y - R * .5, 0xffffff); };
    const g1 = smooth(0, .8, t) * (1 - smooth(.9, 1, t)), g2 = smooth(0, .8, frac(t + .5)) * (1 - smooth(.9, 1, frac(t + .5)));
    cell(34, 14, 7, .9, g2); cell(12, 34, 6.4, .3, g2); cell(33, 34, 8, .1, g1); cell(17, 17, 10, .82, g1);
    motes(g, t, 11, (u, i) => [5 + 38 * hash(i, 4) + 2 * wave(u * 2, i * .3), 46 - 45 * u], (u, i) => r.b[i % 2]);
    [0, .5].forEach((p, i) => { const u = frac(t + p); const L = new Grid(); L.disc(26 + i * 8, 44 - 40 * u, 2.2, r.b[1]); L.disc(26 + i * 8, 44 - 40 * u, 1.2, r.y[1]); L.px(25 + i * 8, 43 - 40 * u, r.b[0]); g.over(L); });
  });

  /* ================= ANIMALS ================= */

  add('bee', { y: '#94520e #d88a16 #ffc02e #ffe06a #fff6bc', k: '#1a1020 #34202e #5a3a44', w: '#8cc4ec #c8e8fa #f4fcff' }, (g, t, r) => {
    const f = wave(t * 8), b = 1.4 * wave(t), T = (x, y) => [x, y + b];
    [[25, 14, -1.9, 0], [30, 14, -1.15, 1]].forEach(([x, y, a, i]) => { const an = a + .28 * f * (i ? 1 : -1), [cx, cy] = at(x, y + b + 3, 9.5, an); egg(g, cx, cy, 10, 5.4, r.w, 0x35508a, (u, v) => Math.abs(v) < .12 || Math.abs(v - u * .4) < .08 ? -.4 : .1, an); });
    plate(g, [[6, 30], [11, 26], [11, 33]].map(p => T(...p)), r.k, OUT, .5);
    raw(g, (x, y) => { const u = (x - 20) / 12.5, v = (y - 28 - b - u * 1.5) / 9, d = u * u + v * v; if (d > 1) return null; const l = lambert(u, v, Math.sqrt(1 - d)); return pick(frac(u * 1.55 + v * v * -.2 + .62) < .42 ? r.k : r.y, clamp(.12 + l * .86, 0, .99)); }, OUT);
    [[24, 0], [28, .3], [32, .6]].forEach(([x, p]) => { g.line(x, 35 + b, x - 2 + wave(t * 2, p), 40 + b, r.k[1]); g.line(x - 2 + wave(t * 2, p), 40 + b, x - 4 + wave(t * 2, p), 42 + b, r.k[1]); });
    billow(g, [[31, 26, 6], [33, 30, 5], [29, 31, 5]].map(([x, y, R]) => [x, y + b, R]), r.y, OUT);
    ball(g, 39, 28 + b, 5.2, r.k, OUT); egg(g, 41, 27 + b, 2, 3, r.k, null, () => .35); g.px(40, 25 + b, 0xffffff);
    limb(g, [[40, 24 + b, .7], [42, 19 + b, .6], [45, 18 + b, .9]], r.k, OUT); limb(g, [[38, 23 + b, .7], [39, 18 + b, .6], [42, 15 + b, .9]], r.k, OUT);
    for (let i = 0; i < 7; i++) { const u = frac(t + i / 7); g.px(8 - 8 * u + 3 * wave(u * 2), 30 + b - 14 * u, r.y[3], 200); }
  });

  add('caterpillar', { c: '#1f5a24 #3f9a34 #82cc3e #c8f060 #f6ffb0', s: '#2a1830 #4a2a4a', o: '#e8602a #ffb04a', l: '#143f34 #1d6640 #379447 #6bc04a' }, (g, t, r) => {
    limb(g, [[0, 41, 2.6], [24, 39.5, 2.2], [48, 36, 1.8]], M.bark, OUT); leaf(g, 34, 37, -.75, 17, 6, r.l, OUT, 2); leaf(g, 8, 40, 2.2, 9, 4, r.l, OUT, 1);
    const hump = .5 + .5 * wave(t), n = 9, P = [...Array(n)].map((_, i) => { const k = i / (n - 1); return [5 + 3 * hump + (30 - 4 * hump) * k, 35 - 13.5 * hump * Math.pow(Math.sin(Math.PI * k), 1.6) - 1.4 * k, 4.4 + .8 * Math.sin(Math.PI * k)]; });
    P.forEach(([x, y], i) => { if (i < 2 || i > 5) { g.line(x, y + 3, x, y + 6, r.s[1]); g.px(x + 1, y + 6, r.s[1]); } });
    P.forEach(([x, y, R], i) => { ball(g, x, y, R, r.c, OUT); if (i < n - 1) { g.px(x - 1, y - 1, r.o[0]); g.px(x, y - 1, r.o[1]); g.px(x, y, r.o[0]); g.line(x, y - R - 1, x - 1, y - R - 3, r.s[1]); } });
    const [hx, hy] = P[n - 1]; ball(g, hx + 4, hy - 2, 4.8, r.o.concat(0xffe0a0), OUT); g.disc(hx + 5.5, hy - 2.5, 1.3, r.s[0]); g.px(hx + 5, hy - 4, 0xffffff); [[2, -4], [5, -3]].forEach(([a, b]) => { g.line(hx + a, hy - 7, hx + a + 1, hy - 7 + b, r.s[1]); g.px(hx + a + 2, hy - 7 + b, r.o[1]); });
  });

  add('coral', { c: '#8a1a3a #d0384a #ff6a5a #ffa27a #ffe0b8', p: '#5a2aa0 #9a5ae0 #d8a0ff', k: '#1c2c4c #2c4468 #4a688c', b: '#8fe0ee #e4fbff' }, (g, t, r) => {
    mass(g, 5, 43, x => 39 + 3 * ((x - 24) / 19) ** 2, 45, r.k, OUT, 4);
    const tips = [], br = (x, y, a, len, w, d) => { const e = at(x, y, len, a); limb(g, [[x, y, w], [...e, w * .8]], r.c, OUT, (k, q) => hash(Math.floor(k * 5 + x), Math.floor(q * 3 + y), 3) > .8 ? .25 : undefined); if (!d) { tips.push(e); return; } br(...e, a - .42 - .12 * d, len * .76, w * .78, d - 1); br(...e, a + .46, len * .7, w * .78, d - 1); };
    br(20, 41, -1.75, 13, 3.3, 2); br(29, 41, -1.15, 12, 3, 2);
    tips.forEach(([x, y], i) => { const o = .6 + .4 * wave(t, i * .17); for (let k = 0; k < 6; k++) { const a = -Math.PI * (k / 5) + .2 * wave(t, i * .3); const [a1, b1] = at(x, y, 2.4 + 1.8 * o, a); g.px(a1, b1, r.c[4]); const [a2, b2] = at(x, y, 1.6 + o, a); g.px(a2, b2, r.c[3]); } });
    [[12, 38, 3.6], [38, 39, 3]].forEach(([x, y, R], i) => { for (let k = 0; k < 9; k++) { const u = k / 8 - .5; limb(g, [[x + u * R, y, .9], [x + u * R * 2.6 + wave(t, k * .1 + i * .5), y - 5 + 6 * u * u, .7]], r.p, k === 0 ? OUT : null); } });
    motes(g, t, 7, (u, i) => [4 + 40 * hash(i, 1), 44 - 42 * u], (u, i) => r.b[i % 2]);
  });

  add('frog', { f: '#12502e #238a3c #50c044 #9ae85a #e0ffa0', b: '#c8c070 #f4f0b8', e: '#e8a01a #ffe06a #140e18', p: '#1d6640 #379447 #6bc04a', w: '#155092 #1b76b4 #2ba3cd #63d1dc' }, (g, t, r) => {
    const puff = Math.max(0, wave(t * 2)), y = .4 * wave(t);
    pool(g, 24, 41, 22, 5.5, t, r.w); raw(g, (x, Y) => { const u = (x - 24) / 17, v = (Y - 40) / 4; return u * u + v * v > 1 || (u > .3 && Math.abs(v - .2) < (u - .3) * .7) ? null : r.p[v < -.4 ? 2 : 1]; }, OUT);
    mirrorPair(g, L => { limb(L, [[14, 33 + y, 5.6], [8, 30 + y, 4.2], [11, 38, 2.6]], r.f, OUT); [-3, 0, 3].forEach(d => limb(L, [[11, 39, 1.2], [9 + d, 41.5, 1]], r.f, null)); });
    egg(g, 24, 28 + y, 13, 11, r.f, OUT, (u, v) => v > .32 && Math.abs(u) < .75 ? r.b[u + v * .4 > .5 ? 0 : 1] : undefined);
    mirrorPair(g, L => { limb(L, [[17.5, 32 + y, 2.5], [16, 39, 1.9]], r.f, OUT); [-2, 0, 2].forEach(d => limb(L, [[16, 40, 1], [16 + d, 42, .9]], r.f, null)); });
    if (puff > .1) egg(g, 24, 31 + y + puff * 2, 5 + 4.5 * puff, 2.4 + 4 * puff, [r.b[0], r.b[1], 0xffffff], OUT);
    egg(g, 24, 20 + y, 12.6, 8.2, r.f, OUT); for (let i = -9; i <= 9; i++) g.px(24 + i, 23.4 + y + 1.8 - i * i * .032, r.f[0]);
    [-1, 1].forEach(s => { const x = 24 + s * 7.6, open = blink(t, .4, .1) < .4; ball(g, x, 13 + y, 4.8, r.f, OUT); if (open) { g.disc(x, 13 + y, 3.1, r.e[0]); g.disc(x, 12.4 + y, 2, r.e[1]); g.disc(x, 13 + y, 1.4, r.e[2]); g.px(x - 1, 11 + y, 0xffffff); } else g.line(x - 3, 13 + y, x + 2, 13 + y, r.f[0]); g.px(24 + s * 1.6, 18 + y, r.f[0]); });
  }, .1);
  function mirrorPair(g, fn) { fn(g); mirror(g, fn); }

  add('mammal', { f: '#4a2a1c #7c4a2a #b4743c #e0a660 #ffdc9c', b: '#d8b088 #fff0d4', n: '#2a141c' }, (g, t, r) => {
    beast(g, t, { rm: r.f, x: 20, len: 13, leg: 7.5, w: 1.7, chest: 6.2, mid: 6.4, hip: 7.4, neck: [7.5, -4.5, 5.2], head: [5.4, 5], snout: [5.6, 2, 1.9], foot: 41, stride: 2.4, eye: null, nose: 0xe87a8a,
      tail: (L, J) => limb(L, [[J.hip[0] - 5, J.hip[1] + 1, 1.6], [J.hip[0] - 11, J.hip[1] + 2, 1.1], [J.hip[0] - 14, J.hip[1] - 4 + 1.5 * wave(t), .8], [J.hip[0] - 11 + wave(t), J.hip[1] - 10, .6]], r.b.concat(r.b[1]), null),
      tex: (k, q) => q > .5 ? r.b[1] : hash(Math.floor(k * 22), Math.floor(q * 9), 4) > .86 ? -.14 : undefined, texHead: (k, q) => q > .55 ? r.b[1] : undefined,
      front: (L, J) => { const [x, y] = J.head; [[-3.4, -5.6, 3], [2, -6.2, 3.2]].forEach(([a, b, R]) => { ball(L, x + a, y + b, R, r.f, r.f[0]); L.disc(x + a + .3, y + b + .5, R * .5, 0xf0a0a0); }); L.disc(x + 3.2, y - 1, 1.4, r.n[0]); L.px(x + 2.6, y - 2, 0xffffff); [0, 1, 2].forEach(i => L.line(J.snout[0], J.snout[1] + 1, J.snout[0] - 2 + i, J.snout[1] + 4 + (i % 2), r.b[1])); } });
    mass(g, 5, 43, x => 41 + 1.5 * ((x - 24) / 19) ** 2, 45, M.grass, OUT, 2);
  });

  add('oyster', { s: '#3a3a54 #5e6078 #8c8ea4 #bcbccc #e6e4ea', n: '#b888c4 #e4c4e0 #f8eef4', m: '#a88a9c #d8c0c4 #f4e6dc', b: '#8fe0ee' }, (g, t, r) => {
    const o = 9 + 4 * wave(t), rug = (x, k) => 1.1 * Math.sin(x * .95 + k) + .8 * Math.sin(x * .41 + k * 2);
    raw(g, (x, y) => { const u = (x - 24) / 20, H = 33 - o - 13 * Math.sqrt(Math.max(0, 1 - u * u)) + rug(x, 1) * .8, B = 34 - o * (1 - .5 * u - .5) + rug(x, 3) * .3; if (Math.abs(u) > 1 || y < H || y > B) return null; const q = (y - H) / (B - H); return q > .8 ? r.n[1] : pick(r.s, clamp(.86 - q * .55 + (frac(q * 3.4 + .13 * Math.sin(x)) < .28 ? -.24 : 0) - u * .12, 0, .99)); }, OUT);
    raw(g, (x, y) => { const u = (x - 24) / 20, t0 = 33 + rug(x, 4) * .4, b = 34 + 9 * Math.sqrt(Math.max(0, 1 - u * u)) + rug(x, 2) * .7, up = 33 - o * .6 * Math.sqrt(Math.max(0, 1 - u * u)); if (Math.abs(u) > 1) return null; if (y > up && y < t0 + 1) return r.n[y > t0 - 1 ? 2 : (y - up) < 2 ? 0 : 1]; if (y >= t0 && y < b) { const q = (y - t0) / (b - t0); return pick(r.s, clamp(.66 - q * .5 + (frac(q * 2.6 + .12 * Math.sin(x)) < .28 ? -.2 : 0) - u * .12, 0, .99)); } return null; }, OUT);
    billow(g, [[13, 32, 3.2], [19, 31, 4], [26, 31.4, 4.2], [33, 32, 3.4]].map(([x, y, R], i) => [x, y + .4 * wave(t, i * .2), R]), r.m, r.n[0], .1);
    motes(g, t, 6, (u, i) => [16 + 18 * hash(i, 3) + 2 * wave(u * 2, i * .2), 24 - 22 * u], () => r.b[0]);
  });

  add('reptile', { r: '#2f4a1c #5a7a24 #92aa36 #ccd060 #f4f0a0', b: '#a8501a #e8903a', s: '#a8713f #c98f52 #e8bd70 #f8d991', e: '#ffd23a #1a1020' }, (g, t, r) => {
    egg(g, 25, 40, 20, 5.6, r.s, OUT, (u, v) => v > .5 ? -.25 : noise(u * 7, v * 3, 4) > .7 ? -.14 : .12);
    const b = .4 * wave(t), T = [...Array(9)].map((_, i) => { const k = i / 8; return [16 - 13 * Math.sin(k * 2.6), 32 - 22 * k * k * .9 + 3 * k + 1.8 * k * wave(t, k * .4), 3.8 * (1 - k * .86)]; });
    [[31, 33, 36, 39], [18, 34, 13, 39]].forEach(([x, y, a, c]) => limb(g, [[x + 2, y, 2.2], [a + 2, (y + c) / 2 - 1, 1.8], [a + 1, c, 1.6]], r.r, OUT, null, -.18));
    limb(g, T, r.r, OUT, k => frac(k * 7) < .3 ? r.b[0] : undefined);
    limb(g, [[15, 32, 3.8], [22, 31 + b, 6], [30, 30 + b, 5.4], [35, 25 + b, 4]], r.r, OUT, (k, q) => q > .55 ? .25 : frac(k * 4.4) < .3 && q < .2 ? r.b[q < -.4 ? 1 : 0] : undefined);
    limb(g, [[35, 24 + b, 4.6], [40, 23 + b, 3.6], [44, 24 + b, 2.4]], r.r, OUT); for (let i = 0; i < 9; i++) { const x = 15 + i * 2.3, y = (x < 22 ? 27 : x < 30 ? 25 + b : 21 + b) - (x > 26 ? (x - 26) * .4 : 0) + Math.abs(x - 20) * .1; plate(g, [[x, y + 2], [x + 1, y - 2], [x + 2.2, y + 2]], r.b, null, .8); }
    [[32, 34, 30, 40], [19, 35, 23, 41]].forEach(([x, y, a, c]) => { limb(g, [[x, y, 2.6], [a - 2, (y + c) / 2, 2], [a, c, 1.6]], r.r, OUT); [0, 2, 4].forEach(d => g.px(a + d, c + 1, r.r[3])); });
    g.disc(39, 21.5 + b, 1.6, r.e[0]); g.px(39, 21 + b, r.e[1]); const tg = blink(t, .3, .16) + blink(t, .55, .16); if (tg > .1) { g.line(46, 25 + b, 46 + tg * 1, 25 + b, 0xff5a7a); }
  });

  add('salmon', { s: '#4a1a3c #8c2f4e #d85a5e #ff9478 #ffd0b0', k: '#1f4a5c #3a7a80', w: '#1b76b4 #2ba3cd #63d1dc #d6fbf3 #ffffff' }, (g, t, r) => {
    const a = -.62 + .1 * wave(t), wag = .5 * wave(t * 2), c = Math.cos(a), s = Math.sin(a), X = 25, Y = 20 + 1.6 * wave(t, .25);
    const T = (u, v) => { v += wag * Math.pow(Math.max(0, -u) / 18, 2) * 5; return [X + u * c - v * s, Y + u * s + v * c]; };
    plate(g, [[-15, 0], [-23, -8], [-21, 0], [-23, 8]].map(p => T(...p)), r.s, OUT, .35); plate(g, [[-3, -6], [1, -11], [6, -10], [6, -5]].map(p => T(...p)), r.s, OUT, .35); plate(g, [[-6, 5], [-9, 10], [-2, 6]].map(p => T(...p)), r.s, OUT, .3); plate(g, [[6, 4], [3, 10], [10, 6]].map(p => T(...p)), r.s, OUT, .3);
    limb(g, [[-17, 0, 2], [-10, 0, 4], [2, 0, 6.8], [11, 0, 5.4], [18, .4, 2.6]].map(([u, v, w]) => [...T(u, v), w]), r.s, OUT, (k, q) => k > .82 ? (q < .4 ? r.k[q < -.3 ? 1 : 0] : undefined) : q < -.42 ? r.k[hash(Math.floor(k * 18), 3) > .6 ? 1 : 0] : k > .78 ? -.2 : q > .5 ? .2 : undefined);
    const [ex, ey] = T(13.5, -1.8); g.disc(ex, ey, 1.4, 0xffe9a0); g.px(ex, ey, 0x140e18); g.line(...T(15, 2.4), ...T(20, 1.4), r.s[0]);
    raw(g, (x, y) => { const T0 = 37 + 1.6 * Math.sin(TAU * (x / 14 - t)) + 3 * Math.exp(-(((x - 12) / 6) ** 2)); return x < 2 || x > 46 || y < T0 || y > 45 ? null : r.w[y - T0 < 1.2 ? 4 : frac((x + y * 2) / 13 - t) < .25 ? 2 : y > 42 ? 0 : 1]; }, OUT);
    billow(g, [[8, 37, 3], [13, 36, 3.8], [18, 38, 2.6]].map(([x, y, R], i) => [x, y + .8 * wave(t * 2, i * .3), R]), r.w.slice(2), OUT, .2); motes(g, t, 11, (u, i) => { const v = (hash(i, 3) - .4) * 22; return [13 + v * u, 35 - 44 * u * (1 - u) * (.5 + hash(i, 4))]; }, () => r.w[3]);
  });

  /* ================= MATTER ================= */

  add('cassiterite', { c: '#1a1218 #38262c #5c3e40 #8c625a #c8988a #fff0e0', p: '#4a6a7a #86a4a8 #b8d0cc', o: '#c0702a #f0b060' }, (g, t, r) => {
    [[6, 42, 3], [12, 43.4, 2.6], [35, 43.6, 2.8], [42, 42, 3.2], [28, 44.2, 2.2], [20, 44, 2.4]].forEach(([x, y, R], i) => egg(g, x, y, R * 1.2, R * .85, i % 2 ? r.p : M.stone));
    const jew = (x, y, R, k) => {                                        // stubby double pyramid, very shiny
      const T = [x - R * .1, y - R * 1.1], A = [x - R, y - R * .25], B = [x - R * .2, y], C = [x + R * .95, y - R * .3], a = [x - R * .9, y + R * .55], b = [x - R * .15, y + R * .9], c = [x + R * .85, y + R * .45], gl = (i) => blink(t, frac(k + i * .16), .3) * .5;
      group(g, OUT, L => { [[[T, A, B], .62, 0], [[T, B, C], .4, 1], [[A, B, b, a], .46, 2], [[B, C, c, b], .2, 3]].forEach(([p, v, i]) => plate(L, p, r.c, null, v + gl(i), null, .14)); });
    };
    jew(33, 32, 10, .5); jew(13, 33, 8, .7); jew(23, 21, 15, 0); jew(37, 17, 6, .3);
    [[22, 6, .05], [10, 18, .4], [36, 12, .7], [30, 24, .85]].forEach(([x, y, p]) => sparkle(g, x, y, 4 * blink(t, p, .2), 0xffffff, r.o[1]));
  });

  add('charcoal', { k: '#0e0d16 #1c1b28 #32303f #4e4c5c #747282', e: '#a81c14 #f0561a #ffb03a #fff0a0', a: '#8c8a98' }, (g, t, r) => {
    const log = (x, y, len, R, a, s) => { const [x2, y2] = at(x, y, len, a); limb(g, [[x, y, R], [x2, y2, R]], r.k, OUT, (k, q) => { const c = cells(k * len / 4.6, q * 1.4 + 4, s); if (c.edge < .16) { const h = noise(k * 5 + 3, q * 2 + 4, s) + .28 * wave(t, c.id * .5 + k); return h > .74 ? r.e[2] : h > .52 ? r.e[1] : h > .36 ? r.e[0] : -.3; } return (c.id - .5) * .35; }); egg(g, x2, y2, R * .55, R, r.k, OUT, (u, v) => { const d = Math.hypot(u, v); return frac(d * 2.6) < .35 ? (d < .7 && .5 + .5 * wave(t, s * .2) > .4 ? r.e[1] : r.e[0]) : -.1; }, a); };
    log(7, 36, 24, 5.4, .1, 2); log(41, 39, 20, 5, Math.PI + .1, 5); log(10, 22, 27, 5.8, .32, 3); log(37, 17, 20, 5, 2.5, 8);
    smoke(g, 27, 12, t, { n: 4, rise: 13, dx: 4, r: 2.6 }); motes(g, t, 8, (u, i) => [10 + 28 * hash(i, 1) + 3 * wave(u, i * .3), 32 - 30 * u], (u) => r.e[u < .5 ? 2 : 1]);
  });

  add('coal', { k: '#08070f #161523 #2a2a3e #474a66 #7c84a8 #d8e4ff' }, (g, t, r) => {
    const lump = (x, y, R, s) => { const n = 7, P = [...Array(n)].map((_, i) => at(x, y, R * (.82 + .3 * hash(i, s)), i * TAU / n + s)), c = [x - R * .15 + 2 * hash(s, 1), y - R * .2]; group(g, 0x3a3e5c, L => P.forEach((p, i) => { const q = P[(i + 1) % n], mx = (p[0] + q[0]) / 2 - x, my = (p[1] + q[1]) / 2 - y, v = clamp(.34 - (mx * .5 + my * .8) / R * .42 + .5 * blink(t, hash(i, s, 4), .22), .02, .95); L.poly([p, q, c], pick(r.k, v)); L.line(...p, ...c, r.k[v > .5 ? 4 : 1]); })); };
    lump(12, 36, 8.6, 1); lump(36, 36, 9, 2); lump(24, 38, 8, 5); lump(16, 23, 8, 7); lump(31, 22, 9.4, 4); lump(23, 11, 7, 6);
    [[20, 8, .1], [10, 32, .4], [35, 18, .65], [38, 33, .9]].forEach(([x, y, p]) => sparkle(g, x, y, 4 * blink(t, p, .18), r.k[5], r.k[4]));
  });

  add('gem', { g: '#0a4a5c #108a90 #26d0b4 #80f8d0 #e8fff0 #ffffff', o: '#06303c' }, (g, t, r) => {
    const n = 8, R = 19, cy = 15, top = [], gir = []; for (let i = 0; i < n; i++) { const a = TAU * (i + t) / n; top.push([24 + R * .58 * Math.cos(a), cy - 6 + 2.6 * Math.sin(a), Math.sin(a), a]); gir.push([24 + R * Math.cos(a + TAU / n / 2), cy + 5.4 * Math.sin(a + TAU / n / 2), Math.sin(a + TAU / n / 2), a + TAU / n / 2]); }
    const lit = (a, k) => clamp(.5 - Math.cos(a) * .34 + k + .22 * Math.sin(a * 3), 0, .99), tip = [24, 45];
    group(g, r.o[0], L => {
      for (let i = 0; i < n; i++) { const a = gir[i], b = gir[(i + 1) % n], m = (a[2] + b[2]) / 2; if (m > -.35) { const ang = Math.atan2((a[1] + b[1]) / 2 - cy, (a[0] + b[0]) / 2 - 24); L.poly([a, b, tip], (x, y) => pick(r.g, lit(ang, -.12) - (y > 36 ? .1 : 0) + (frac((x + y) * .09) < .3 ? .1 : 0))); L.line(a[0], a[1], ...tip, r.g[1]); } }
      for (let i = 0; i < n; i++) { const a = top[i], b = top[(i + 1) % n], c = gir[i], d = gir[(i + n - 1) % n]; if (a[2] > -.95) { L.poly([a, b, c], pick(r.g, lit(c[3], .22))); L.poly([a, c, d], pick(r.g, lit(a[3], .08))); L.line(a[0], a[1], c[0], c[1], r.g[4]); } }
      L.poly(top, (x, y) => r.g[frac((x + y) / 18 - t * 2) < .18 ? 5 : 3]); for (let i = 0; i < n; i++) L.line(top[i][0], top[i][1], top[(i + 1) % n][0], top[(i + 1) % n][1], r.g[4]);
    });
    [[8, 12, .1], [36, 6, .35], [24, 24, .6], [40, 20, .85]].forEach(([x, y, p]) => sparkle(g, x, y, 5 * blink(t, p, .2), r.g[5], r.g[3]));
  });

  add('limestone', { l: '#7a6c5a #a89878 #d0c09a #ece0bc #fdf8e0', f: '#8c6a4a #b8906a', s: '#e8b890' }, (g, t, r) => {
    const P = isoP(24, 6); iso(g, 24, 6, 20, 20, 19, r.l, OUT, { top: (u, v) => noise(u * .4, v * .4, 3) > .68 ? -.18 : undefined, left: (u, z) => { const b = Math.floor((z + .6 * Math.sin(u * .5)) / 4.6); return frac((z + .6 * Math.sin(u * .5)) / 4.6) < .2 ? -.24 : (hash(b, 2) - .5) * .24; }, right: (v, z) => { const b = Math.floor((z + .6 * Math.sin(v * .5 + 9)) / 4.6); return frac((z + .6 * Math.sin(v * .5 + 9)) / 4.6) < .2 ? -.2 : (hash(b, 2) - .5) * .2; } });
    const fan = (x, y, R, a, p) => raw(g, (px, py) => { const u = (px - x) * Math.cos(a) + (py - y) * Math.sin(a), v = -(px - x) * Math.sin(a) + (py - y) * Math.cos(a), d = Math.hypot(u, v), q = Math.atan2(v, u); return Math.abs(q) > .95 || d > R ? null : d > R - 1 ? 0xffffff : Math.abs(blink(t, p, .3) * R - d) < 1 ? 0xffffff : frac(q * 3.2) < .3 ? r.f[0] : r.f[1]; }, r.l[0]);
    fan(12, 32, 6, -1.4, .1); fan(17, 36, 4.4, .5, .4); fan(35, 32, 6, -1.9, .6); fan(24, 20, 6, -1, .3); [[14, 17], [33, 16]].forEach(([x, y]) => raw(g, (a, b) => { const d = Math.hypot(a - x, (b - y) * 1.6); return d < 4 ? (frac(d * .55 + Math.atan2(b - y, a - x) / TAU) < .4 ? r.f[0] : r.f[1]) : null; }, r.l[1]));
  });

  add('magnet', { a: '#6e1420 #b01e2c #ec3a3a #ff7a5e #ffc0a0', s: '#54607a #8c9ab4 #c8d2e2 #ffffff', f: '#5aa4ff #b8e0ff', k: '#3c4058' }, (g, t, r) => {
    [1, 2, 3].forEach(i => raw(g, (x, y) => { const X = (x - 24), Y = 40 - y + 1, R = 5 + i * 4, d = Math.hypot(X, (y - 41) * 1.0); return y > 38 && Math.abs(d - R) < .7 && frac(Math.atan2(y - 38, X) / Math.PI * 4 - t) < .55 ? r.f[i % 2] : null; }, null));
    const T = (x, y) => { const X = Math.abs(x - 24), d = y < 21 ? Math.hypot(x - 24, y - 21) : X; return d > 8 && d < 18 && y < 37 && y > 2 ? [d, y] : null; };
    raw(g, (x, y) => { const q = T(x, y); if (!q) return null; const z = (q[0] - 13) / 5, out = y < 21 ? [(x - 24) / q[0], (y - 21) / q[0]] : [Math.sign(x - 24), 0], l = lambert(out[0] * z, out[1] * z, Math.sqrt(Math.max(0, 1 - z * z))); if (y > 29) return y < 30 ? r.k[0] : pick(r.s, clamp(.15 + l * .85, 0, .99)); return pick(r.a, clamp(.14 + l * .86, 0, .99)); }, OUT);
    for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, u = frac(t + i / 12), x = 24 + s * 13 + (hash(i, 2) - .5) * 9, y = 46 - 7 * u * u; g.px(x, y, r.s[1]); g.px(x + 1, y - 1, r.s[2]); }
    [[-1, 31], [1, 31]].forEach(([s, y], i) => sparkle(g, 24 + s * 12, y + 3, 3 * blink(t, i * .5 + .1, .25), 0xffffff, r.f[1]));
  });

  add('sandstone', { s: '#8a3f1e #b8622c #dc8c42 #f4b868 #ffe0a0', g: '#6a5a5a #a8988c' }, (g, t, r) => {
    const cx = 24, band = (x, y) => { const w = y + 2.6 * Math.sin(x * .13 + .5) + 1 * Math.sin(x * .31); const b = Math.floor(w / 3), f = frac(w / 3); return (hash(b, 5) - .5) * .5 + (f < .24 ? -.16 : 0); };
    raw(g, (x, y) => {                                                   // wind-cut arch
      const top = 7 + 5 * ((x - 22) / 20) ** 2 + 1.5 * Math.sin(x * .5), L = 5 + 2 * Math.sin(y * .28), R = 43 + 1.8 * Math.sin(y * .24 + 2); if (x < L || x > R || y < top || y > 44) return null;
      const hx = (x - cx - 1) / 10.5, hy = (y - 44) / 25; if (hx * hx + hy * hy < 1) return null; const hx2 = hx * hx + hy * hy;
      return pick(r.s, clamp(.62 + band(x, y) - (x - 24) * .009 + (y - top < 1.4 ? .2 : 0) - (hx2 < 1.22 && x > 24 ? -.12 : hx2 < 1.25 ? .2 : 0), 0, .99));
    }, OUT);
    [[9, 40, 1.5], [14, 24, 1.2], [38, 34, 1.6], [34, 16, 1.2], [19, 13, 1.1], [41, 41, 1.2]].forEach(([x, y, R]) => { g.disc(x, y, R, r.g[1]); g.px(x, y + 1, r.g[0]); });
    motes(g, t, 14, (u, i) => [12 + 26 * u, 38 - 14 * hash(i, 2) + 3 * wave(u, i * .3)], (u, i) => r.s[3 + i % 2]); mass(g, 2, 46, x => 42.5 + .8 * Math.sin(x * .5), 45.5, r.s, OUT, 2);
  });

  add('sound', { s: '#5a1aa0 #a030d8 #ff5ab8 #ffa46a #ffe88a', o: '#2a0c50' }, (g, t, r) => {
    const n = 11; for (let i = 0; i < n; i++) { const k = (i - (n - 1) / 2) / ((n - 1) / 2), e = Math.exp(-k * k * 2.2), h = 3 + 17 * e * (.55 + .45 * Math.sin(TAU * (t * 2 - Math.abs(k) * 1.1 + (i % 2) * .3))) + (i % 2 ? 0 : 2), x = 4 + i * 3.8; raw(g, (px, py) => { const d = Math.abs(py - 24); if (px < x || px > x + 2.6 || d > h) return null; return r.s[clamp(Math.floor((1 - d / 21) * 5.4 - (px > x + 1.8 ? 1 : 0)), 0, 4)]; }, r.o[0]); }
  });
})(typeof window !== 'undefined' ? window : globalThis);
