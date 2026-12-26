/* Tier 7, assembled from lib.js and families.js. */
(function (root) {
  'use strict';
  const { TAU, clamp, mix, smooth, frac, wave, hash, noise, cells, pick, Grid, inPoly, lambert, sparkle, blink } = root.EL;
  const { body, billow, ball, halo, mass, motes, pine, tube, leaf, shard, hollow } = root.LIB;
  const { M, OUT, add, tone, raw, group, mirror, rot, at, plate, box, egg, limb, quad, lathe, crate, iso, isoP, gable, S, form, flame, fire, smoke, pool, sea, stars, arcs, glow, tree, tuft, beast, fowl, person, wheel, gear, windows, bricks, planks, ingot, cottage, pillar, rocket, dish, panel, car, glassy, globe, land, hoop, text } = root.KIT;

  /* ================= CRAFT ================= */

  add('basket', { b: '#5a3216 #8e5626 #c48a42 #ecbe74 #ffe6ae', d: '#2a1610 #44261a' }, (g, t, r) => {
    const s = .05 * wave(t); const A = [...Array(13)].map((_, i) => { const a = Math.PI + Math.PI * i / 12; return [24 + 15.5 * Math.cos(a), 21 + 17 * Math.sin(a), 1.7]; }); limb(g, rot(A, s, 24, 21), r.b, OUT, k => frac(k * 12) < .35 ? -.24 : undefined);
    const weave = (a, y) => { const j = Math.floor(y / 3), i = Math.floor((a + .5) * 15 + (j % 2) * .5), f = frac((a + .5) * 15 + (j % 2) * .5); return frac(y / 3) < .25 ? -.25 : f < .2 ? -.2 : (i % 2 ? .1 : -.04); };
    lathe(g, 24, [[20, 17], [26, 17.4], [34, 15.4], [41, 12]], r.b, OUT, { cap: r.d, tex: weave, ry: .24 }); lathe(g, 24, [[18, 17.6], [20.6, 17.6]], r.b, OUT, { cap: false, ry: .24, tex: a => frac(a * 14 + .5) < .4 ? -.2 : .1 });
  });

  add('bead', { b: '#8a76b0 #bca8d4 #e8d8ee #fffafa #ffffff', i: '#a8e8e0 #ffc8dc', c: '#6a4426 #a87846 #dcb478' }, (g, t, r) => {
    const sway = wave(t), a = -.42, c = Math.cos(a), s = Math.sin(a), Q = u => [24 + u * c, 24 + u * s + 3 * Math.sin(u * .1 + sway * .5) * Math.sign(u) * (Math.abs(u) > 14 ? 1 : 0)];
    limb(g, [-30, -20, -14, 0, 14, 20, 30].map(u => [...Q(u), 1.6]), r.c, OUT, k => frac(k * 16 + t) < .4 ? -.22 : undefined);
    raw(g, (x, y) => { const X = (x - 24) / 15.4, Y = (y - 24) / 15.4, d = X * X + Y * Y; if (d > 1) return null; const u = X * c + Y * s, v = -X * s + Y * c, hole = Math.hypot((u - .74) / .24, v / .38); if (hole < 1) return hole < .72 ? 0x2a1840 : r.b[0]; const q = frac(noise(u * 1.8 + 4, v * 1.8 + 4 , 3) * 1.6 + t); if (q < .16 && d > .15) return r.i[q < .08 ? 0 : 1]; return pick(r.b, clamp(.1 + .86 * lambert(X, Y, Math.sqrt(1 - d)), 0, .99)); }, OUT);
    limb(g, [15, 20, 30].map(u => [...Q(u - 3), 1.6]), r.c, null, k => frac(k * 5 + t) < .4 ? -.22 : undefined); g.disc(18, 18, 2.4, 0xffffff); sparkle(g, 18, 18, 5 * blink(t, .3, .25), 0xffffff, r.i[0]);
  });

  add('blade', { f: '#161c30 #2f3a56 #54637e #8496ac #c0d0dc #ffffff', e: '#dcecf4' }, (g, t, r) => {
    const R = p => rot(p, .5), sw = t * 80 - 14, A = [24, 1], B = [32, 15], C = [31, 33], D = [25, 45], E = [17, 41], F = [16, 22], G = [19, 11], h = [25, 14], k = [23, 34];
    group(g, OUT, L => { [[[A, h, G], .8], [[A, B, h], .38], [[G, h, k, F], .66], [[h, B, C, k], .28], [[F, k, E], .5], [[k, C, D], .16], [[k, D, E], .4]].forEach(([p, v], i) => plate(L, R(p), r.f, null, v, (x, y) => { const [[u, w]] = rot([[x, y]], -.5); return (Math.abs(w - sw + u * .3) < 2.4 ? .3 : 0) + (frac(Math.hypot(u - 24, w - 50) / 8) < .12 && i > 1 ? .1 : 0); }, .1)); [[A, h], [h, k], [k, E]].forEach(([a, b]) => L.line(...R([a])[0], ...R([b])[0], r.f[4]));
      [[31.4, 18], [31.6, 22.5], [31.6, 27], [31, 31.5], [16.6, 16], [16, 20.5], [16, 26], [16.4, 31], [16.6, 36]].forEach(([x, y], i) => { const [[a, b]] = R([[x, y]]); L.disc(a, b, 1.2, r.f[i < 4 ? 3 : 5]); }); });
    sparkle(g, ...R([[24, 3]])[0], 6 * blink(t, .75, .25), 0xffffff, r.f[4]);
  });

  add('cord', { c: '#5a3a1e #946234 #cc9a58 #f0cc8c #fff0c8' }, (g, t, r) => {
    const P = [...Array(33)].map((_, i) => { const k = i / 32; return [5 + 38 * k + 3 * Math.sin(k * 11 + 1), 24 + 15 * Math.sin(k * 9.6 + .4) * (1 - .12 * k) + .9 * wave(t, k), 2.7]; });
    limb(g, P, r.c, OUT, (k, q) => { const z = frac(k * 25 - q * .55 - t); return z < .2 ? -.34 : z < .5 ? .08 : undefined; });
    [[P[0], Math.PI * .8], [P[32], 0]].forEach(([p, a]) => { for (let i = -2; i <= 2; i++) g.line(p[0], p[1], ...at(p[0], p[1], 6.5, a + i * .28 + .1 * wave(t, i * .1)), r.c[2 + (i & 1)]); });
  });

  add('tool', { s: '#3a3c54 #5c6078 #868ca0 #b4b9c6 #e2e5ea', n: '#4a2414 #7e4a26 #b87a44 #e8b478', w: '#fff0d0', k: '#33304a #4e4b68 #6f6c88' }, (g, t, r) => {
    const u = t < .5 ? smooth(0, .42, t) : 1 - smooth(.55, .95, t), hit = blink(t, .4, .26), y = 11 + 13.4 * u * u;
    mass(g, 4, 44, x => 38 + 2.6 * ((x - 24) / 20) ** 2, 45, r.k, OUT, 4);
    [-1, 1].forEach(s => { const d = 1 + 5 * hit; raw(g, (x, Y) => { const X = (x - 24 - s * d) * s, v = Y - 35, e = Math.hypot(X / 7.6, v / 5.6); return X < 0 || e > 1 ? null : X < 2 && e < .8 ? r.w[0] : pick(r.n, clamp(.76 - e * .2 - X * .04 * s - v * .06 + (frac((v + X * .3) / 3) < .24 ? -.2 : 0), 0, .99)); }, OUT); });
    group(g, OUT, L => { const P = [[14, -9], [20, -12], [30, -11], [36, -5], [36, 4], [31, 10], [21, 11], [14, 6], [12, -2]].map(([x, v]) => [x, v + y + 2]); plate(L, P, r.s, null, .56, (x, Y) => (hash(Math.floor((x + Y * .4 - y * .4) / 7), Math.floor((Y - y) / 7), 3) - .5) * .3 - (x - 24 + Y - y) * .012); [[17, 7], [22, 9], [28, 8]].forEach(([x, v]) => L.px(x, v + y, r.s[4])); });
    if (hit > .05) for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * .105), d = 8 + 14 * clamp((t - .4) / .26); g.px(...at(24, 34, d, a), r.n[2 + i % 2]); } if (hit > .4) [-1, 1].forEach(s => g.line(24 + s * 14, 28, 24 + s * 18, 25, 0xfff0a0));
  });

  /* ================= LIFE ================= */

  add('eagle', { b: '#2a160e #522c18 #844c26 #b87a3e #e8b470', w: '#b8c0d4 #eef2f8 #ffffff', y: '#a85a0e #f0a01e #ffd84a' }, (g, t, r) => {
    const f = .5 * wave(t), y = 1.2 * wave(t, .3), half = L => { for (let i = 7; i >= 0; i--) { const k = i / 7, a = -.5 - .5 * f * (1 - k * .5) + k * 1.35, len = 21 - 9 * k, bx = 28 + 4 * (1 - k), by = 20 + y; const e = at(bx, by, len, a); limb(L, [[27, by, 3.4], [(bx + e[0]) / 2, (by + e[1]) / 2 - 1.6, 2.8], [...e, 1]], r.b, OUT, (u) => u > .8 ? -.18 : undefined, -.08 + (i % 2) * .08); } limb(L, [[26, 19 + y, 4], [32, 16.5 + y - 1.5 * f, 3], [38, 13 + y - 4 * f, 2]], r.b, null, null, .08); };
    half(g); mirror(g, half);
    for (let i = -2; i <= 2; i++) limb(g, [[24 + i, 30 + y, 2], [24 + i * 3.2, 42 + y - Math.abs(i), 1.6]], r.w, OUT); egg(g, 24, 24 + y, 5.6, 9.6, r.b, OUT, (u, v) => frac(v * 3 + Math.abs(u) * .6) < .25 ? -.16 : undefined);
    ball(g, 24, 13 + y, 5, r.w, OUT); plate(g, [[22, 13.5 + y], [26, 13.5 + y], [25, 17 + y], [23.6, 19 + y]], r.y, OUT, .6); g.px(21, 12 + y, 0x140e18); g.px(26, 12 + y, 0x140e18); g.line(20, 10.6 + y, 22, 11.6 + y, r.w[0]); g.line(27, 10.6 + y, 25, 11.6 + y, r.w[0]); [-2, 1].forEach(d => g.line(24 + d, 33 + y, 24 + d, 35 + y, r.y[1]));
  });

  const bison = (g, x, foot, s, t, rm, dk) => beast(g, t, { rm, x, foot, len: 16 * s, leg: 9 * s, w: 1.7 * s, chest: 8.6 * s, mid: 6.6 * s, hip: 5.8 * s, rise: 3.4 * s, neck: [8 * s, 4 * s, 4.6 * s], head: [5 * s, 4.6 * s], snout: [2.6 * s, 3.8 * s, 2.6 * s], stride: 2.6 * s, lift: 2 * s, eye: null, nose: dk[0], texNeck: () => -.2, tex: k => k > .6 ? -.12 : undefined, front: (L, J) => { const [a, b] = J.head; ball(L, a - 3 * s, b - 4 * s, 4 * s, dk, null); limb(L, [[a - 1 * s, b - 4 * s, 1.1 * s + .3], [a + 1.4 * s, b - 8.4 * s, .7]], M.bone, null); L.px(a + 2 * s, b, 0xffd9a0); } });
  add('herd', { f: '#2a1814 #4a2a1c #744426 #a0653a #cc915c', d: '#160e14 #2c1a1a #442a24 #603e30', g: '#38864a #6fb84c #b4dc6a', p: '#c98f52 #e8bd70' }, (g, t, r) => {
    const q = r.f.map((_, i) => r.f[Math.max(0, i - 1)]); raw(g, (x, y) => { const T = 18 + 2 * Math.sin(x * .16); return x < 1.5 || x > 46.5 || y < T || y > 45 - 3 * Math.pow(Math.abs(x - 24) / 22, 5) ? null : r.g[hash(Math.floor(x / 2), Math.floor(y), 3) > .82 ? 2 : y > 34 ? 1 : 0]; }, OUT);
    bison(g, 32, 24, .5, t + .3, q, r.d); bison(g, 11, 25, .52, t + .6, q, r.d); bison(g, 33, 34, .68, t + .1, r.f, r.d); bison(g, 15, 42, .92, t, r.f, r.d); billow(g, [0, 1, 2, 3, 4].map(i => { const u = frac(t + i / 5); return [6 - 4 * u + i * 8.4, 43 - 4 * u, 2.2 * (1 - u)]; }).filter(p => p[2] > .7), r.p, null, .1);
  });

  add('hominin', { f: '#2a1814 #4c2a1c #7a4a2a #a87444 #d8a870', s: '#6a3a26 #96583a #c4835a', g: '#8a6a2a #c4a23c #e8d068' }, (g, t, r) => {
    mass(g, 4, 44, x => 42.5 + 1.6 * ((x - 24) / 20) ** 2, 46, r.g, OUT, 3); [8, 39].forEach((x, i) => tuft(g, x, 42, t + i * .4, r.g, 5, 8));
    person(g, 23, 43, 37, t, { rm: r.f, top: r.f, legs: r.f, hair: [r.f[0], r.f[0], r.f[1]], skin: r.s, sleeve: r.f, walk: .6, lean: 2.4, arms: [[-.5 + .5 * wave(t), .1 + .5 * wave(t)], [.5 - .5 * wave(t), .5 - .4 * wave(t)]], shoe: r.s, tex: (k, q) => frac(k * 7 + q) < .3 ? -.14 : undefined, front: (L, p) => { limb(L, [[p.x - 1, p.hy - 1.6, 1.4], [p.x + 5, p.hy - 1.6, 1.2]], r.s, null, null, -.14); egg(L, p.x + 3.4, p.hy + 3, 3.4, 2.4, r.s, null); L.px(p.x + 5, p.hy + 3, r.f[0]); L.px(p.x + 1.6, p.hy + .4, 0x120c14); L.px(p.x + 4.6, p.hy + .4, 0x120c14); } });
  });

  const twigs = (g, cx, cy, rx, ry, rm, front) => { for (let i = 0; i < 40; i++) { const a = hash(i, 1) * Math.PI, z = hash(i, 2), x = cx - rx * Math.cos(a) * (.8 + .2 * z), y = cy + (front ? ry * Math.sin(a) * (.3 + .7 * z) : -1.6 + 2 * z), s = (hash(i, 3) - .5) * 2, l = 4 + 4 * hash(i, 4); g.line(x - l * .8, y + s * 1.6, x + l * .8, y - s * 1.6, rm[i % rm.length]); } };
  const bowl = (g, cx, cy, rx, ry, rm) => { raw(g, (x, y) => { const u = (x - cx) / rx, v = (y - cy) / ry; return v > 0 && u * u + v * v < 1 ? rm[frac((y + 2.4 * Math.sin(x * .32)) / 3) < .4 ? 0 : 1] : null; }, OUT); group(g, rm[0], L => twigs(L, cx, cy, rx * .92, ry * .9, rm, true)); };
  add('nest', { n: '#4a2f1c #7a5230 #b0823e #dcb45c', e: '#2a6a9c #4a9cc8 #86ccec #d0f0fc', b: '#33211f #4e3329 #6d4a35 #8d6646', l: '#1d6640 #379447 #6bc04a' }, (g, t, r) => {
    limb(g, [[-2, 39, 3.6], [22, 41, 3.2], [50, 34, 2.2]], r.b, OUT, k => frac(k * 9) < .2 ? -.16 : undefined); limb(g, [[33, 39, 1.8], [42, 26, 1.1]], r.b, OUT); leaf(g, 42, 27, -.9 + .1 * wave(t), 9, 3, r.l, OUT, 1); leaf(g, 41, 28, -2.2 + .1 * wave(t, .3), 8, 2.8, r.l, OUT, 1);
    group(g, OUT, L => twigs(L, 22, 23, 17, 6, r.n, false)); [[14, -.25, 0], [30, .28, .6], [22, .04, .3]].forEach(([x, a, p]) => egg(g, x + .6 * wave(t * 2, p) * (frac(t + p) < .4 ? 1 : .2), 19.5, 5, 7, r.e, OUT, (u, v) => noise(u * 4 + 9, v * 4 + 9, 5 + Math.floor(p * 9)) > .72 ? r.e[0] : undefined, a + .06 * wave(t * 2, p))); bowl(g, 22, 24, 18, 14, r.n);
  });

  add('owl', { b: '#33201c #5a3a2c #8a6040 #bc9060 #ecc998', w: '#d8c4a4 #fff4dc', e: '#f08a1e #ffc62e #ffee7a', y: '#a85a0e #f0a01e' }, (g, t, r) => {
    limb(g, [[2, 41, 2.6], [24, 42, 2.4], [46, 39, 2]], M.bark, OUT); const a = .22 * smooth(-.4, .4, wave(t)) - .11, op = blink(t, .05, .12) + blink(t, .6, .1);
    [-1, 1].forEach(s => limb(g, [[24 + s * 11, 24, 4.4], [24 + s * 12, 32, 3.8], [24 + s * 7, 40, 1.4]], r.b, OUT, k => frac(k * 4) < .25 ? -.2 : undefined, -.06)); egg(g, 24, 29, 11.4, 13, r.b, OUT, (u, v) => Math.abs(u) < .66 && v > -.5 ? (frac(v * 3.2 + Math.abs(frac(u * 2.4) - .5)) < .4 ? r.b[2] : r.w[u + v > .4 ? 0 : 1]) : undefined);
    const R = p => rot(p, a, 24, 20), [[hx, hy]] = R([[24, 15]]); [-1, 1].forEach(s => plate(g, R([[24 + s * 2, 9], [24 + s * 10, 1], [24 + s * 11, 12]]), r.b, OUT, s < 0 ? .5 : .34)); egg(g, hx, hy, 12.4, 9.6, r.b);
    [-1, 1].forEach(s => { const [[x, y]] = R([[24 + s * 5.4, 15]]); raw(g, (px, py) => { const d = Math.hypot(px - x, py - y); return d > 5.8 ? null : d > 4.2 ? r.w[frac(Math.atan2(py - y, px - x) * 2.6) < .4 ? 0 : 1] : op > .5 ? r.b[py < y ? 3 : 2] : d > 3 ? r.e[0] : d > 1.9 ? r.e[py < y ? 2 : 1] : 0x120a14; }, null); if (op < .5) g.px(x - 1.4, y - 1.4, 0xffffff); }); plate(g, R([[22.4, 17], [25.6, 17], [24, 21.6]]), r.y, OUT, .8); [-4, 4].forEach(d => [-1.6, 0, 1.6].forEach(e => g.line(24 + d + e, 40, 24 + d + e, 42, r.y[1])));
  });

  const wolf = (g, x, foot, s, t, rm, W) => beast(g, t, { rm, x, foot, len: 14 * s, leg: 11 * s, w: 1.4 * s, chest: 6 * s, mid: 4.4 * s, hip: 4.8 * s, neck: [8 * s, -4 * s, 3.8 * s], head: [4.2 * s, 3.8 * s], snout: [6 * s, 1.4 * s, 1.5 * s], stride: 6.4 * s, lift: 3.4 * s, eye: null, nose: 0x0e0a14, tail: (L, J) => limb(L, [[J.hip[0] - 4 * s, J.hip[1] - 1, 1.6 * s], [J.hip[0] - 10 * s, J.hip[1] - 1 + wave(t), 2.4 * s], [J.hip[0] - 15 * s, J.hip[1] + 1 + 1.4 * wave(t, .1), .7]], rm, null), tex: (k, q) => q > .5 ? W : undefined, texHead: (k, q) => q > .3 ? W : undefined, front: (L, J) => { const [a, b] = J.head; plate(L, [[a - 4 * s, b - 1 * s], [a - 4 * s, b - 8 * s], [a + .6 * s, b - 2.6 * s]], rm, null, .5); L.px(a + 2 * s, b - 1, 0xffc83a); } });
  add('pack', { a: '#262c42 #454e6a #6c7894 #98a4bc #c8d2e0', b: '#2a1c1c #4e3630 #7c5a48 #ac8668 #dcbc98', s: '#a9b8d8 #e8eff8 #ffffff' }, (g, t, r) => {
    mass(g, 2, 46, x => 41 + 1.4 * Math.sin(x * .2 + 1), 46, r.s, OUT, 3); const d = r.a.map((_, i) => r.a[Math.max(0, i - 1)]); wolf(g, 33, 20, .62, t + .4, d, r.a[3]); wolf(g, 13, 30, .74, t + .7, r.b, r.b[4]); wolf(g, 25, 43, .98, t, r.a, r.a[4]); motes(g, t, 9, (u, i) => [24 - 22 * u + 10 * hash(i, 2), 43 - 5 * Math.sin(Math.PI * u) * hash(i, 4)], () => r.s[2]);
  });

  add('penguin', { k: '#0c1024 #1e2744 #3a4a72 #6478a4', w: '#a8b4d0 #e4eaf4 #ffffff', y: '#c04a1a #f08a1e #ffc23a', i: '#6db8e8 #c8f0fc #ffffff' }, (g, t, r) => {
    const a = .12 * wave(t), up = s => Math.max(0, wave(t, s < 0 ? 0 : .5)) * 1.8; mass(g, 4, 44, x => 41 + 1.8 * ((x - 24) / 20) ** 2 + (x > 34 ? 1 : 0), 46, r.i, OUT, 4);
    const R = p => rot(p, a, 24, 42); [-1, 1].forEach(s => { limb(g, [[24 + s * 5, 41 - up(s), 2], [24 + s * 7.6, 42 - up(s), 1.6]], r.y, OUT); }); [-1, 1].forEach(s => { const f = .5 + .3 * wave(t * 2); limb(g, R([[24 + s * 9, 20, 2.6], [24 + s * (12 + 2 * f), 27, 2.6], [24 + s * (13 + 5 * f), 33, 1]]), r.k, OUT, null, -.05); });
    const L = R([[24, 25]])[0]; egg(g, L[0], L[1] + 2, 11, 15.6, r.k, OUT, (u, v) => { const e = Math.hypot(u / .74, (v - .16) / .82); return e < 1 ? r.w[u + v > .55 ? 0 : u + v > .2 ? 1 : 2] : undefined; }, a); const [[hx, hy]] = R([[24, 11]]);
    egg(g, hx, hy, 8, 8, r.k, OUT); g.paint((x, y) => { const u = Math.abs(x - hx), v = y - hy; return Math.hypot((u - 3.4) / 3.2, (v - 1) / 4) < 1 ? r.w[1] : null; }); egg(g, hx, hy + 9, 5, 1.8, [r.y[1], r.y[2], r.y[2]], null); [-1, 1].forEach(s => { g.disc(hx + s * 3, hy, 1.2, 0x0c1024); g.px(hx + s * 3 - 1, hy - 1, 0xffffff); }); plate(g, [[hx - 2.4, hy + 2], [hx + 2.4, hy + 2], [hx, hy + 6]], r.y, OUT, .7);
  });

  /* ================= MATTER ================= */

  add('bone', { b: '#8c7a6a #c0ae94 #e6dabe #fbf5e2 #ffffff', s: '#2f1d1e #4c2f28 #6e4734 #916446 #b5875f' }, (g, t, r) => {
    const a = -.72, R = p => rot(p, a), y = .6 * wave(t); mass(g, 3, 45, x => 35 + 3 * ((x - 24) / 21) ** 2 + 1.6 * noise(x * .5, 2, 3), 45, r.s, OUT, 4);
    group(g, OUT, L => { limb(L, R([[6, 24, 3.2], [15, 24, 2.8], [31, 24, 2.8], [42, 24, 3.4]]).map(([x, v, w]) => [x, v + y - 3, w]), r.b, null, (k, q) => noise(k * 16, q * 3 + 4, 4) > .74 ? -.14 : undefined); [[42, 19.6, 4.4], [43, 28, 4.6]].forEach(p => { const [[x, v]] = R([p]); ball(L, x, v + y - 3, p[2], r.b, null); }); });
    mass(g, 3, 27, x => 37 + 3 * ((x - 14) / 13) ** 2, 45, r.s, OUT, 6); motes(g, t, 7, (u, i) => [10 + 14 * hash(i, 2), 36 + 7 * u * u - 4 * u], () => r.s[4]); [[34, 41, 2], [40, 42, 1.6]].forEach(([x, v, R2]) => ball(g, x, v, R2, r.s, OUT));
  });

  add('feather', { f: '#1c3a7c #2f66c0 #5a9ce8 #9ccffa #e0f4ff', q: '#b8a888 #f4ecd8', d: '#e8eff8' }, (g, t, r) => {
    const a = .56 + .13 * wave(t), y = 1.4 * wave(t, .25), Q = v => { const u = 24 + 3 * Math.sin(v * 2.2 + .3 * wave(t)); return rot([[u, 3 + 43 * v + y]], a)[0]; }; void Q;
    raw(g, (px, py) => { const [[X, Y]] = rot([[px, py]], -a), v = (Y - 2 - y) / 44; if (v < 0 || v > 1) return null; const c = 24 + 3 * Math.sin(v * 2.4 + .3 * wave(t)), d = X - c; if (v > .74) return Math.abs(d) < 1.1 ? r.q[d < 0 ? 1 : 0] : v < .84 && Math.abs(d) < 5 * (.86 - v) * 8 && frac(Y * .6 + d * .3) < .5 ? r.d[0] : null; const w = 9.6 * Math.pow(Math.sin(Math.PI * Math.pow((v + .02) / .8, .8)), .6) * (d < 0 ? 1 : .74); if (Math.abs(d) > w) return null; if (Math.abs(d) < .8) return r.q[1]; const sl = frac((Y + Math.abs(d) * .9) / 3), nick = hash(Math.floor((Y + Math.abs(d) * .9) / 9), d < 0 ? 1 : 2) > .6 && frac((Y + Math.abs(d) * .9) / 9) < .16; if (nick && Math.abs(d) > w * .35) return null; return pick(r.f, clamp((d < 0 ? .68 : .4) + (sl < .3 ? -.16 : 0) - (v < .2 ? .24 : 0) + (v > .55 ? .2 : 0), 0, .99)); }, OUT);
  });

  add('pigment', { p: '#0c0a14 #1f1a28 #393242 #5a5266', s: '#8a6a4a #bc9668 #e4c494 #fae6c0', e: '#c22a18 #ff8f22', b: '#33211f #6d4a35 #ad865d' }, (g, t, r) => {
    egg(g, 24, 32, 21, 12, r.s, OUT, (u, v) => { const d = Math.hypot(u, v); return d < .8 && d > .72 ? -.24 : d < .72 ? .06 + (noise(u * 5 + 4, v * 5 + 4, 2) - .5) * .2 : undefined; });
    const k = smooth(.05, .6, t) * (1 - smooth(.93, 1, t)), Q = u => [12 + 24 * u, 33 + 4.4 * Math.sin(u * 7)]; limb(g, [0, .2, .4, .6, .8, 1].map(u => [...Q(u * k), 2.4 - u * .5]), r.p, null, (a, q) => hash(Math.floor(a * 20), Math.floor(q * 4), 3) > .8 ? null : undefined, -.1);
    raw(g, (x, y) => { const h = 23 + 9 * ((x - 32) / 8) ** 2; return Math.abs(x - 32) < 8 && y > h && y < 31 + 1.4 * Math.sqrt(1 - ((x - 32) / 8) ** 2) ? r.p[(x - 32) + (y - 26) < -3 ? 3 : noise(x, y, 4) > .6 ? 2 : 1] : null; }, OUT);
    const back = smooth(.65, .93, t), [x, y] = Q(k > .99 || t > .6 ? 1 - back : k), lift = 7 * Math.sin(Math.PI * back); limb(g, [[x, y - lift, 1.6], [x + 2, y - 5 - lift, 2.2], [x + 10, y - 25 - lift, 2.6]], r.b, OUT, (u, q) => u < .52 ? r.p[q < -.2 ? 2 : u > .4 && blink(t, .3, .6) > .5 ? 1 : 0] : undefined);
  }, .55);

  add('tracks', { m: '#2f1d1e #573628 #7c5038 #a37450 #cfa074', w: '#2ba3cd #9fe8f0', g: '#38864a #8cc052' }, (g, t, r) => {
    iso(g, 24, 11, 22, 22, 8, r.m, OUT, { top: (u, v) => (noise(u * .3, v * .3, 7) > .66 ? -.4 : -.28), left: (u, z) => frac(z / 3.4) < .25 ? -.2 : undefined, right: (u, z) => frac(z / 3.4) < .25 ? -.12 : undefined });
    raw(g, (x, y) => { const e = Math.hypot((x - 24) / 5, (y - 30) / 1.9); return e > 1 ? null : r.w[Math.abs(e - frac(t)) < .2 ? 1 : 0]; }, r.m[0]);
    [[11, 22, 0], [20, 26, .2], [24, 17, .4], [35, 22, .6]].forEach(([x, y, p]) => { const u = frac(t - p), a = u < .8 ? smooth(0, .05, u) : 1 - smooth(.8, .95, u); if (a < .3) return; const c = a > .7 ? 0 : 1, an = -.15; [[-1.6, .4, 3, 2.3], [.6, -3.4, 1.5, 1.2], [3, -1.8, 1.6, 1.2], [3.4, .8, 1.6, 1.2], [1.6, 3, 1.5, 1.1]].forEach(([dx, dy, a1, b1]) => { const [[X, Y]] = rot([[x + dx, y + dy]], an, x, y); raw(g, (px, py) => { const q = Math.hypot((px - X) / a1, (py - Y) / b1), q2 = Math.hypot((px - X - 1) / a1, (py - Y - 1) / b1); return q < 1 ? r.m[c] : q2 < 1 ? r.m[4] : null; }, null); }); if (u < .1) motes(g, u * 5, 6, (v, i) => [x + (hash(i, 3) - .5) * 14, y - 8 * v], () => r.m[4]); });
    [[24, 13], [6, 24], [42, 23]].forEach(([x, y], i) => tuft(g, x, y, t + i * .3, r.g, 3, 4));
  }, .75);

  add('wool', { w: '#a08c94 #cdc2c2 #ebe2dc #fdf9f0 #ffffff', s: '#c8b4a8' }, (g, t, r) => {
    const P = [[13, 30, 8], [35, 30, 8], [24, 33, 9], [17, 19, 8], [31, 18, 8.4], [24, 11, 7], [24, 23, 8], [9, 37, 5], [39, 37, 5]].map(([x, y, R], i) => [x + .4 * wave(t, i * .2), y + .4 * wave(t, i * .3), R]);
    const L = new Grid(); billow(L, P, r.w, OUT); P.forEach(([x, y, R], i) => { const n = 26; for (let k = 0; k < n; k++) { const u = k / n, a = u * 8 + i * 1.7 + .5 * wave(t, i * .17), d = R * (.12 + .72 * u); const [px, py] = at(x, y, d, a); if (L.get(Math.floor(px), Math.floor(py)) >= 0) L.px(px, py, r.w[u > .75 ? 0 : 1]); } }); g.over(L);
    limb(g, [...Array(12)].map((_, i) => { const k = i / 11; return [34 + 11 * k, 40 + 3 * Math.sin(k * 8 - TAU * t) * k + 1.5 * k, 1.3]; }), r.w, OUT, k => frac(k * 7 - t) < .4 ? -.2 : undefined);
  });

  /* ================= SKY ================= */

  add('echo', { w: '#0f5a6a #1f9aa0 #4ae0cc #b8fff0', k: '#2a2440 #453c5e #6a5e84 #9488a8', b: '#2a1838 #744a84 #d4a8cc' }, (g, t, r) => {
    raw(g, (x, y) => { const L = 37 + 2.5 * Math.sin(y * .35) + 1.6 * hash(Math.floor(y / 4), 3); return x < L || x > 46 || y < 2 || y > 46 ? null : pick(r.k, clamp(.8 - (x - L) * .07 + (hash(Math.floor(x / 3), Math.floor(y / 5), 2) - .5) * .3, 0, .99)); }, OUT);
    const arc = (cx, d, dir, c, w) => raw(g, (x, y) => { const a = Math.atan2(y - 24, (x - cx) * dir), D = Math.hypot(x - cx, y - 24); return Math.abs(a) < .66 && Math.abs(D - d) < w && x < 37 && x > 3 ? c : null; }, OUT);
    for (let i = 0; i < 3; i++) { const u = frac(t + i / 3); arc(6, 7 + 27 * u, 1, r.w[3 - Math.floor(u * 1.9)], 1.7 - u * .6); } for (let i = 0; i < 2; i++) { const u = frac(t + i / 2 + .2); arc(44, 11 + 24 * u, -1, r.w[u < .5 ? 1 : 0], .95); }
    const f = Math.round(2 * wave(t * 3)); group(g, OUT, L => { L.disc(6, 24, 2.6, r.b[1]); L.line(4, 23, 1, 20 - f, r.b[1]); L.line(8, 23, 11, 20 - f, r.b[1]); L.line(1, 21 - f, 3, 25, r.b[1]); L.line(11, 21 - f, 9, 25, r.b[1]); L.px(4, 20, r.b[2]); L.px(7, 20, r.b[2]); L.px(7, 23, 0xffd23a); L.px(5, 23, 0xffd23a); });
  });
})(typeof window !== 'undefined' ? window : globalThis);
