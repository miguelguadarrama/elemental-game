/* Tier 6, assembled from lib.js and families.js. */
(function (root) {
  'use strict';
  const { TAU, clamp, mix, smooth, frac, wave, hash, noise, cells, pick, Grid, inPoly, lambert, sparkle, blink } = root.EL;
  const { body, billow, ball, halo, mass, motes, pine, tube, leaf, shard, hollow } = root.LIB;
  const { M, OUT, add, tone, raw, group, mirror, rot, at, plate, box, egg, limb, quad, lathe, crate, iso, isoP, gable, S, form, flame, fire, smoke, pool, sea, stars, arcs, glow, tree, tuft, beast, fowl, person, wheel, gear, windows, bricks, planks, ingot, cottage, pillar, rocket, dish, panel, car, glassy, globe, land, hoop, text } = root.KIT;

  const ground = (g, rm = M.grass, y = 42) => mass(g, 3, 45, x => y + 2 * ((x - 24) / 21) ** 2, 46, rm, OUT, 3);
  const hoof = 0x1c141c;

  /* ================= FOUR LEGS ================= */

  add('bison', { f: '#2a1814 #4a2a1c #744426 #a0653a #cc915c', d: '#160e14 #2c1a1a #442a24 #603e30', h: '#8c8072 #d8cdb4', g: '#38864a #6fb84c' }, (g, t, r) => {
    ground(g);
    beast(g, t, { rm: r.f, x: 20, len: 18, leg: 10, w: 1.9, chest: 9.6, mid: 7.4, hip: 6.6, rise: 4, neck: [9, 5, 5.4], head: [6, 5.6], snout: [3, 4.6, 3.2], stride: 2.4, hoof, eye: null, nose: 0x0e0a10,
      tail: (L, J) => limb(L, [[J.hip[0] - 5, J.hip[1] - 2, 1.1], [J.hip[0] - 8, J.hip[1] + 4, .8], [J.hip[0] - 9 + wave(t), J.hip[1] + 9, 1.4]], r.f, null),
      tex: (k, q) => k > .56 ? (noise(k * 26, q * 5 + 9, 3) > .55 ? -.06 : -.2) : undefined, texNeck: () => -.26, texHead: () => -.22,
      front: (L, J) => { const [x, y] = J.head; billow(L, [[x - 6, y - 5, 5], [x - 1, y - 5.4, 4.4], [x - 5, y + 2, 4.6], [x - 1 + .4 * wave(t), y + 10, 3], [x + .5 + .7 * wave(t), y + 13, 1.8]], r.d, null, .02); limb(L, [[x - 2, y - 5, 1.8], [x - .5, y - 9, 1.5], [x + 2, y - 11, .8]], r.h, r.d[0]); L.px(x + 3, y, 0xffd9a0); L.px(x + 4, y, 0x0e0a10); } });
  });

  add('boar', { f: '#241a1c #42302c #664a3c #8c6a52 #b89478', b: '#1a1216', t: '#fff4d8 #cdb890', n: '#d08a80 #8a4a4a', m: '#2f1d1e #4c2f28 #6e4734 #916446' }, (g, t, r) => {
    egg(g, 24, 42, 21, 4.4, r.m, OUT, (u, v) => frac(Math.hypot(u, v * 1.4) * 2 - t) < .16 ? .2 : undefined);
    beast(g, t, { rm: r.f, x: 19, len: 15, leg: 8, w: 1.7, chest: 8.6, mid: 8, hip: 6.8, rise: 1.5, neck: [8, 2, 5.6], head: [5.4, 5], snout: [8.5, 3.6, 2.5], stride: 2.4, hoof, eye: null, nose: 0xd08a80,
      tail: (L, J) => limb(L, [[J.hip[0] - 6, J.hip[1] - 1, .9], [J.hip[0] - 9, J.hip[1] + 2, .7], [J.hip[0] - 9 + wave(t * 2), J.hip[1] + 6, 1.1]], r.f, null),
      tex: (k, q) => noise(k * 24, q * 4 + 6, 5) > .64 ? -.16 : undefined,
      front: (L, J) => { const [x, y] = J.head, [a, b] = J.snout; for (let i = 0; i < 15; i++) { const px = 13 + i * 1.3, py = J.chest[1] - 7.6 + Math.abs(i - 9) * .35; L.line(px, py + 1, px - 1.6, py - 3 - (i % 3), r.b[0]); } plate(L, [[x - 4, y - 3], [x - 4, y - 9], [x + 1, y - 4]], r.f, null, .3); L.px(x + 2, y - 2, 0xffd9a0); L.px(x + 2, y - 1, 0x0e0a10); egg(L, a + 1.2, b, 1.6, 2.4, r.n, null); L.px(a + 1.5, b, 0x5a2a2a); limb(L, [[a - 3, b + 2, 1.1], [a - 1, b, .9], [a - 1, b - 3, .5]], r.t.concat(0xffffff), OUT); } });
  });

  add('goat', { f: '#8a7a78 #b8aaa4 #dcd2c8 #f4eee4 #ffffff', h: '#3c2c2a #6e5444 #a48a6c', e: '#ffd23a', k: '#33304a #4e4b68 #6f6c88 #9592a8' }, (g, t, r) => {
    mass(g, 4, 45, x => (x < 17 ? 41 : x < 32 ? 38.5 : 35) + 1.2 * noise(x * .5, 2, 3), 46, r.k, OUT, 5);
    beast(g, t, { rm: r.f, x: 19, len: 14, leg: 13, w: 1.4, chest: 6, mid: 5.6, hip: 5.6, rise: 1.4, neck: [6, -7, 3.4], head: [3.8, 3.6], snout: [5, 2.6, 2], foot: 40, stride: 1.6, lift: 2.4, hoof, eye: null,
      tail: (L, J) => limb(L, [[J.hip[0] - 4, J.hip[1] - 3, 1.8], [J.hip[0] - 8, J.hip[1] - 6 + wave(t * 2) * .7, 1]], r.f, null),
      front: (L, J) => { const [x, y] = J.head; [[0, r.h], [2, r.h]].forEach(([o, rm]) => limb(L, [[x - 1 + o, y - 3, 1.7], [x - 2 + o, y - 9, 1.5], [x - 6 + o, y - 13, 1.2], [x - 11 + o, y - 12, .6]], rm, OUT, k => frac(k * 8) < .35 ? -.24 : undefined)); limb(L, [[x - 2, y - .5, 1.3], [x - 6, y + 1.5, .8]], r.f, null, null, -.2); limb(L, [[J.snout[0] - 1.5, J.snout[1] + 2, 1.3], [J.snout[0] - 2 + .8 * wave(t), J.snout[1] + 7, .5]], r.f, null); L.px(x + 2, y - 1, r.e[0]); L.px(x + 3, y - 1, 0x140e18); } });
  });

  add('horse', { f: '#3c1a14 #6c301c #a04e28 #cc7a42 #eeac74', m: '#1a1018 #34202a #54363c', g: '#8a4634 #c98f52 #e8bd70' }, (g, t, r) => {
    mass(g, 3, 45, x => 43 + 1.5 * ((x - 24) / 21) ** 2, 46, r.g, OUT, 3);
    beast(g, t, { rm: r.f, x: 18, len: 17, leg: 15, w: 1.6, chest: 6.4, mid: 5.6, hip: 6.6, rise: 0, neck: [8, -13, 3.2], head: [3.6, 3.4], snout: [6, 4.4, 2], stride: 6.5, lift: 4.5, hoof, eye: 0x120c1c,
      tail: (L, J) => [[0, 2], [.12, 0], [.24, -2]].forEach(([p, o]) => limb(L, [[J.hip[0] - 5, J.hip[1] - 3, 2], [J.hip[0] - 10, J.hip[1] - 4 + o + 1.4 * wave(t, p), 1.8], [J.hip[0] - 15, J.hip[1] + 1 + o + 2.4 * wave(t, p + .2), .7]], r.m, null)),
      front: (L, J) => { const [x, y] = J.head, [cx, cy] = J.chest; for (let i = 0; i < 6; i++) { const k = i / 5, bx = mix(x - 2, cx - 1, k), by = mix(y - 3.4, cy - 5, k); limb(L, [[bx, by, 1.9], [bx - 5, by + 1 + 1.6 * wave(t, k * .5), 1.3], [bx - 8, by + 3 + 2.4 * wave(t, k * .5 + .2), .6]], r.m, null); } plate(L, [[x - 1.6, y - 2.6], [x - .4, y - 7], [x + 1.4, y - 2.6]], r.f, null, .5); L.line(x + 2, y - 2, x + 5, y + 2, 0xf6e8d8); } });
    motes(g, t, 7, (u, i) => [16 - 14 * u, 43 - 6 * hash(i, 2) * Math.sin(Math.PI * u)], () => r.g[2]);
  });

  add('mammoth', { f: '#2c1512 #562a1a #864424 #b86c3c #e09c64', t: '#b09a78 #eadcbc #fffbe8', s: '#a9b8d8 #e8eff8 #ffffff' }, (g, t, r) => {
    mass(g, 2, 46, x => 43 + 1.4 * Math.sin(x * .3), 46, r.s, OUT, 3);
    beast(g, t, { rm: r.f, x: 18, len: 16, leg: 12, w: 2.9, chest: 10, mid: 9.4, hip: 8.4, rise: 4.5, neck: [8.5, -5.5, 7], head: [7.4, 7], snout: [3, 4, 4], stride: 2, lift: 1.4, hoof: 0xd8c4a8, eye: null, nose: 0x562a1a,
      tail: (L, J) => limb(L, [[J.hip[0] - 7, J.hip[1] - 2, 1], [J.hip[0] - 10, J.hip[1] + 6 + wave(t), .8]], r.f, null),
      tex: (k, q) => frac(k * 9 + q * .3) < .3 ? -.13 : undefined,
      front: (L, J) => {
        const [x, y] = J.head, sw = 2 * wave(t);
        for (let i = 0; i < 9; i++) { const px = 8 + i * 3, l = 4 + 2.4 * hash(i, 3); limb(L, [[px, J.hip[1] + 6 - i * .35, 1.6], [px + .8 * wave(t, i * .1), J.hip[1] + 6 + l, .6]], r.f, null, null, -.12); }
        limb(L, [[x + 5, y + 3, 3.6], [x + 8, y + 11, 2.8], [x + 8 + sw * .5, y + 19, 2.2], [x + 5 + sw, y + 24, 1.8], [x + 2 + sw, y + 23, 1.4]], r.f, OUT, k => frac(k * 9) < .25 ? -.2 : undefined);
        egg(L, x - 4.5, y + 1, 3.2 + .5 * wave(t, .2), 5, r.f, r.f[0], () => -.16); egg(L, x, y - 6, 5, 3.6, r.f, null); L.px(x + 3, y - 1, 0x0e0a10); L.px(x + 3, y - 2, 0xffd9a0);
        limb(L, [[x + 3, y + 6, 1.8], [x + 5, y + 14, 1.8], [x + 11, y + 17, 1.5], [x + 15, y + 11, .7]], r.t, OUT);
      } });
  });

  add('rabbit', { f: '#6a4a3c #9c7258 #c89c78 #ecc8a0 #fff0d8', p: '#e88a8a #ffc0b4', g: '#1f5a3a #38864a #6fb84c #b4dc6a' }, (g, t, r) => {
    const j = Math.max(0, Math.sin(TAU * t)), y = -7 * j, st = 3 * j;
    mass(g, 4, 44, x => 41 + 2 * ((x - 24) / 20) ** 2, 46, r.g, OUT, 3); [[8, 41], [40, 41]].forEach(([x, Y], i) => tuft(g, x, Y, t + i * .4, r.g, 4, 6));
    group(g, OUT, L => {
      const E = (o, dim) => limb(L, [[32 + o, 17 + y, 2], [29 + o - st * .8, 9 + y + j * 2, 2.7], [26 + o - st * 2, 2.5 + y + 4 * j, 1.1]], r.f, r.f[0], (k, q) => !dim && k > .15 && k < .85 && Math.abs(q - .1) < .4 ? r.p[1] : dim ? -.2 : undefined);
      E(2.4, 1); ball(L, 8 - st * .3, 32 + y, 4, [r.f[2], r.f[4], 0xffffff], null);
      limb(L, [[15, 33 + y, 8.6], [22, 31 + y, 7.6], [29, 29 + y, 5.6]], r.f, null); limb(L, [[30, 32 + y, 2.4], [32 + st, 37 + y, 1.9], [34 + st, 40 + y + j, 1.7]], r.f, null);
      egg(L, 15, 34 + y, 6.6, 6, r.f, null, (u, v) => { const d = Math.hypot(u, v); return d > .86 && u > -.3 ? -.3 : .06; }); limb(L, [[14 - st, 40 + y + j * 1.4, 2], [21 - st * 2.4, 40.4 + y + j * 2.4, 1.8]], r.f, null, null, .06);
      egg(L, 34, 21 + y, 6.6, 5.8, r.f, null); E(-.6, 0); egg(L, 39, 23.4 + y, 3, 2.8, [r.f[3], r.f[4], 0xffffff], null); L.px(41, 22 + y, r.p[0]); L.px(40, 22 + y, r.p[0]); L.disc(36, 19.6 + y, 1.4, 0x1a0e16); L.px(35, 18.6 + y, 0xffffff);
    });
  }, .75);

  add('sheep', { w: '#a08c94 #cabcc0 #eae2e0 #fdf9f4 #ffffff', k: '#1e1620 #3a2c36 #5c4a50 #80696a', g: '#38864a #6fb84c' }, (g, t, r) => {
    ground(g);
    [[13, .5], [18, .05], [30, 0], [35, .55]].forEach(([x, p], i) => { const a = TAU * (t + p), fx = x + 1.8 * Math.cos(a), fy = 43 - 1.6 * Math.max(0, Math.sin(a)); limb(g, [[x, 32, 1.8], [fx, fy, 1.5]], r.k, OUT, null, i % 2 ? 0 : -.2); });
    const b = .4 * wave(t * 2), P = [[24, 25, 9], [13, 27, 6.4], [35, 25, 6.4], [10, 22, 5], [16, 18, 6], [24, 15.6, 6.4], [32, 17, 6], [38, 21, 5], [18, 31, 5.6], [27, 32, 5.6], [34, 30, 5]].map(([x, y, R], i) => [x + .3 * wave(t, i * .3), y + b, R + .25 * wave(t, i * .17)]);
    ball(g, 6, 24 + b, 3, r.w, OUT); billow(g, P, r.w, OUT);
    group(g, OUT, L => { limb(L, [[38, 17 + b, 4.4], [42, 23 + b, 3]], r.k, null, null, .1); limb(L, [[36, 17 + b, 1.8], [32, 20 + b + .8 * wave(t), 1]], r.k, r.k[0]); billow(L, [[35, 12 + b, 3.2], [39, 11 + b, 3.4], [42, 13.4 + b, 2.4]], r.w, null); L.px(40, 17 + b, 0xffffff); L.px(41, 17 + b, 0x0e0a10); L.px(44, 24 + b, 0xc08a8a); });
  });

  add('wolf', { f: '#262c42 #454e6a #6c7894 #98a4bc #c8d2e0', w: '#c8d2e0 #f2f6fa', e: '#ffc83a', s: '#a9b8d8 #e8eff8 #ffffff' }, (g, t, r) => {
    mass(g, 3, 45, x => 42.6 + 1.2 * Math.sin(x * .24 + 2), 46, r.s, OUT, 3);
    beast(g, t, { rm: r.f, x: 19, len: 15, leg: 13, w: 1.6, chest: 6.8, mid: 5, hip: 5.4, rise: 1, neck: [7.5, -6.5, 4.4], head: [4.6, 4.2], snout: [6.6, 1.8, 1.7], stride: 4, lift: 2.6, eye: null, nose: 0x0e0a14,
      tail: (L, J) => limb(L, [[J.hip[0] - 4, J.hip[1] - 1, 1.8], [J.hip[0] - 9, J.hip[1] + 2 + wave(t), 2.8], [J.hip[0] - 14, J.hip[1] + 6 + 1.6 * wave(t, .1), .8]], r.f, null, k => k > .8 ? .3 : undefined),
      tex: (k, q) => q > .5 ? r.w[0] : q < -.4 ? -.16 : noise(k * 20, q * 4 + 3, 3) > .66 ? -.12 : undefined, texNeck: (k, q) => q > .35 ? r.w[k > .5 ? 1 : 0] : undefined, texHead: (k, q) => q > .3 ? r.w[1] : undefined,
      front: (L, J) => { const [x, y] = J.head; plate(L, [[x - 4, y - 2], [x - 2.6, y - 9], [x + .6, y - 3]], r.f, null, .45); plate(L, [[x - .4, y - 3], [x + 1.6, y - 8.4], [x + 3, y - 2.4]], r.f, null, .62); L.px(x + 2.4, y - 1, r.e[0]); L.px(x + 3.4, y - 1, 0x0e0a14); [[-3, 3], [-1, 5], [-4, 6]].forEach(([a, b]) => limb(L, [[x + a - 1, y + b - 2, 1.8], [x + a - 2, y + b + 2, .7]], [r.f[2], r.f[3], r.w[0], r.w[1]], null)); } });
  });

  /* ================= OTHER ANIMALS ================= */

  add('bat', { b: '#2a1838 #4c2c5c #744a84 #a478ac #d4a8cc', w: '#3c1c48 #6a3068 #9a4a80 #c87a9c', e: '#ffd23a #ffffff' }, (g, t, r) => {
    const f = wave(t * 2), y = 1.8 * wave(t * 2, .35), half = L => {
      const sh = [28, 20 + y], tip = [45, 15 + y - 9 * f], mid = [36, 10 + y - 5 * f], P = [[24, 17 + y], sh, mid, tip]; for (let i = 0; i < 4; i++) { const k = (i + 1) / 4, x = mix(45, 26, k), b = mix(tip[1], 33 + y, k); P.push([mix(45, 26, k - .13), b - 5 - 2 * f * (1 - k)], [x, b + 3]); }
      plate(L, P, r.w, OUT, .5, (px, py) => (px - 24) * -.008); [[38, 19], [33, 26], [28, 30]].forEach(([a, b], i) => L.line(...mid, a, b + y - 3 * f * (1 - i / 3), r.w[0])); L.line(...sh, ...mid, r.b[3]); L.line(...mid, ...tip, r.b[3]);
    };
    half(g); mirror(g, half);
    [-1, 1].forEach(s => plate(g, [[24 + s * 1, 13 + y], [24 + s * 6, 5 + y], [24 + s * 7, 14 + y]], r.b, OUT, s < 0 ? .6 : .4));
    egg(g, 24, 26 + y, 5.4, 8, r.b); ball(g, 24, 16.5 + y, 6.4, r.b, OUT); [-1, 1].forEach(s => { g.disc(24 + s * 2.6, 16 + y, 1.4, r.e[0]); g.px(24 + s * 2.6 - (s > 0 ? 0 : 0), 16 + y, 0x140a18); g.px(24 + s * 1.4 - (s > 0 ? 0 : 0), 20 + y, r.e[1]); }); g.px(23.6, 18 + y, 0xf0a0a0); g.px(24.2, 18 + y, 0xf0a0a0); [-1, 1].forEach(s => g.line(24 + s * 2, 34 + y, 24 + s * 2, 36 + y, r.b[3]));
  });

  add('bird', { b: '#123a8c #1f66d0 #3c9cf4 #86ccff #d8f2ff', c: '#c04a1a #f08038 #ffb870 #ffe6c0', k: '#7a4a1a #f0a02a' }, (g, t, r) => { fowl(g, 22, 30, 1.42, t, { fly: true, rm: r.b, wing: r.b, belly: r.c, beak: M.gold }); motes(g, t, 3, (u, i) => [8 - 6 * u + i * 2, 36 + 8 * u - i * 3], () => r.b[3]); }, .2);

  add('snake', { s: '#1c4a2a #2f8038 #62b83e #a8de54 #e8f8a0', b: '#8a1a2a #d83a3a #ffa04a', t: '#ff5a7a', g: '#a8713f #e8bd70' }, (g, t, r) => {
    const pat = (k, q) => { const z = frac(k * 9); return Math.abs(q) < .5 - Math.abs(z - .5) ? r.b[1] : Math.abs(q) < .72 - Math.abs(z - .5) ? r.b[0] : undefined; }, w = .5 * wave(t);
    egg(g, 23, 40.5, 20, 4, r.g); const coil = (cy, R, h, a0, a1, wd, k0) => limb(g, [...Array(17)].map((_, i) => { const a = mix(a0, a1, i / 16); return [22 + (R + w * .6) * Math.cos(a), cy + h * Math.sin(a), wd]; }), r.s, OUT, (k, q) => pat(k + k0, q));
    limb(g, [[38, 38, 2.6], [43, 40, 1.6], [46, 36 + wave(t * 2), .7]], r.s, OUT, pat); coil(36, 15, 5, Math.PI, 0, 4, 0); coil(36, 15, 5, Math.PI, TAU, 4, 0); coil(36.5, 15, 5, 0, Math.PI, 4.2, .4); coil(30, 10.5, 3.6, Math.PI, TAU, 3.8, .1); coil(30, 10.5, 3.8, 0, Math.PI, 3.9, .3);
    const hx = 31 + 2 * wave(t), hy = 9 + .8 * wave(t * 2); limb(g, [[17, 27, 3.8], [16 - w, 20, 3.5], [21, 13, 3.2], [27, 10, 3.1], [hx, hy, 3.3]], r.s, OUT, pat); limb(g, [[hx - 1, hy, 3.8], [hx + 5, hy + 1, 3], [hx + 8, hy + 1.6, 1.9]], r.s, OUT); g.disc(hx + 3, hy - 1, 1.3, 0xffe06a); g.px(hx + 3, hy - 1, 0x140e18);
    const k = blink(t, .1, .22) + blink(t, .45, .22); if (k > .15) { const X = hx + 10, l = 4 * k; g.line(X, hy + 2, X + l, hy + 2, r.t[0]); g.px(X + l + 1, hy + 1, r.t[0]); g.px(X + l + 1, hy + 3, r.t[0]); }
  });

  add('turtle', { s: '#2a3a1c #4c6424 #7c8e34 #b0b44c #e4dc84', k: '#1c4a34 #2f7a48 #5cb060 #a0dc84', p: '#d8c080 #f4e6b0', g: '#a8713f #e8bd70' }, (g, t, r) => {
    egg(g, 24, 41, 21, 4, r.g); const b = .5 * wave(t * 2), L = (x, y, p, d) => { const a = TAU * (t + p); limb(g, [[x, y, 3.4], [x + d + 2 * Math.cos(a), 40 - 1.6 * Math.max(0, Math.sin(a)), 2.8]], r.k, OUT); };
    L(14, 33, .5, -2); L(30, 33, 0, 2); limb(g, [[8, 34, 1.8], [2, 36 + wave(t) * .6, .7]], r.k, OUT);
    limb(g, [[31, 31 + b, 3.8], [38, 26 + b, 3.6], [41, 24 + b, 4.4], [43.5, 25 + b, 3.2]], r.k, OUT, (k, q) => noise(k * 12, q * 4 + 3, 3) > .68 ? -.2 : undefined); g.disc(42, 22.6 + b, 1.2, 0x140e18); g.px(41.6, 21.8 + b, 0xffffff); g.line(43, 27 + b, 46, 26 + b, r.k[0]);
    raw(g, (x, y) => { const u = (x - 21) / 16.5, v = (y - 32 - b) / 18; if (Math.abs(u) > 1 || v > .14 || u * u + v * v > 1) return null; if (v > .02) return r.p[v > .08 ? 0 : 1]; const c = cells(u * 2.2 + 9.4, v * 2.1 + 9, 4), l = lambert(u, v, Math.sqrt(Math.max(0, 1 - u * u - v * v))); return pick(r.s, clamp(.1 + l * .84 + (c.edge < .14 ? -.3 : c.edge < .28 ? .1 : 0), 0, .99)); }, OUT);
    L(12, 35, 0, -2); L(28, 35, .5, 2);
  });

  add('whale', { w: '#142a5c #22488c #3a70b8 #6ca4dc #b0d8f4', b: '#a8c4dc #e8f4fa', s: '#8fe0ee #ffffff', o: '#0c1838' }, (g, t, r) => {
    const y = 1.2 * wave(t), fl = 3 * wave(t, .2), H = x => { const u = (46 - x) / 40; return u < 0 || u > 1 ? 0 : 1.2 + 11.5 * Math.pow(Math.sin(Math.PI * Math.pow(u, .56)), .85); }, mid = x => 29 + y + Math.pow(clamp((20 - x) / 18), 1.7) * (-14 + fl);
    const T = mid(4); limb(g, [[8, mid(8), 2], [4, T - 3, 2.6], [1, T - 9, .8]], r.w, r.o[0]); limb(g, [[8, mid(8), 2], [12, T - 5, 2.6], [15, T - 10, .8]], r.w, r.o[0]);
    raw(g, (x, Y) => { const h = H(x), d = (Y - mid(x)) / h; if (!h || Math.abs(d) > 1) return null; if (x > 20 && d > .3 + (43 - x) * .008) return r.b[frac((x * .3 + Y) / 2.6) < .36 ? 0 : 1]; return pick(r.w, clamp(.58 - d * .46 + (hash(Math.floor(x / 2), Math.floor(Y / 2), 4) > .95 ? .2 : 0), 0, .99)); }, r.o[0]);
    limb(g, [[27, 35 + y, 3], [23, 41 + y - fl * .4, 2.4], [18, 44 + y - fl * .8, .8]], r.w, r.o[0]); g.disc(38, 30 + y, 1.3, 0x0a0a18); g.px(37.4, 29 + y, 0xffffff); g.line(33, 34 + y, 43, 31 + y, r.o[0]);
    const bl = []; for (let i = 0; i < 10; i++) { const u = frac(t + i / 10), s = i % 2 ? 1 : -1; bl.push([31 + s * 8 * u * u, 15 + y - 13 * Math.sin(Math.PI * Math.min(1, u * .8)), 1.6 + 1.6 * u * (1 - u) * 3]); } billow(g, bl, [r.s[0], r.s[1], r.s[1]], r.w[1], .2); motes(g, t, 5, (u, i) => [22 + 18 * hash(i, 2), 6 + 12 * u * u], () => r.s[0]);
  });

  add('primate', { f: '#2c1814 #542e1e #84502e #b47a48 #dcac78', s: '#b87850 #e8b488 #ffdcb4', l: '#1d6640 #379447 #6bc04a' }, (g, t, r) => {
    const a = .3 * wave(t); limb(g, [[0, 6, 2.8], [24, 5, 2.4], [48, 8, 2]], M.bark, OUT); leaf(g, 39, 8, .7 + .1 * wave(t), 10, 3.4, r.l, OUT, 1); leaf(g, 7, 7, 1.9 + .1 * wave(t, .3), 9, 3.2, r.l, OUT, 1);
    const R = p => rot(p, a, 24, 6), J = (p, tex, li) => limb(g, R(p), r.f, OUT, tex, li);
    J([[27, 36, 1.7], [35, 42, 1.5], [40, 37, 1.3], [38, 32, 1.1], [35, 34, .9]]); J([[27, 33, 2.8], [33, 36, 2.3], [30, 41, 1.9]], null, -.14); J([[28, 24, 2.6], [35, 28 + 2 * wave(t, .3), 2.1], [38, 23 + 3 * wave(t, .3), 1.9]], null, -.1);
    J([[24, 25, 6], [24, 33, 5.6]], (k, q) => Math.abs(q + .1) < .46 && k > .2 ? r.s[1] : undefined); J([[20, 33, 3], [15, 37, 2.4], [18, 43, 2]]);
    J([[20.5, 24, 2.8], [16, 15, 2.2], [20, 6, 2.1]]); const [[hx, hy]] = R([[25, 17]]); [-1, 1].forEach(s => ball(g, hx + s * 6.6, hy, 2.5, r.s, OUT)); ball(g, hx, hy, 6.6, r.f, OUT);
    raw(g, (x, y) => { const u = x - hx, v = y - hy, e = Math.min(Math.hypot((u + 2.2) / 2.8, (v + .6) / 2.8), Math.hypot((u - 2.2) / 2.8, (v + .6) / 2.8), Math.hypot(u / 4.2, (v - 3) / 3)); return e < 1 ? r.s[v > 4.4 ? 0 : u + v < 0 ? 2 : 1] : null; }, null); const op = blink(t, .6, .1) < .4; [-2, 2].forEach(s => { g.px(hx + s, hy - .4, op ? 0x160c14 : r.s[0]); g.px(hx + s, hy + .6, op ? 0x160c14 : r.s[1]); }); g.line(hx - 2, hy + 4, hx + 1, hy + 4, r.f[1]);
  });

  /* ================= PLANTS ================= */

  add('berry', { b: '#2e1a5c #54309c #8450cc #b88cf0 #f0dcff', l: '#1d6640 #379447 #6bc04a #b6e567', v: '#4e3329 #8d6646' }, (g, t, r) => {
    const s = .8 * wave(t); limb(g, [[8, 6, 1.5], [20, 5, 1.7], [30, 7, 1.5], [44, 3, 1]], r.v, OUT); limb(g, [[24, 5, 1.4], [24 + s * .3, 13, 1.1]], r.v, OUT); limb(g, [[36, 6, .7], [41, 10, .7], [38, 14, .7], [42, 17 + s, .6]], r.l, OUT);
    [[0, 1], [1, 2], [2, 3], [3, 4]].length; const rows = [[15, 4], [21, 5], [27, 4], [33, 3], [39, 2], [43.6, 1]]; let i = 0; rows.forEach(([y, n], j) => { for (let k = 0; k < n; k++, i++) { const x = 24 + (k - (n - 1) / 2) * 6.6 + s * (y - 8) / 18; ball(g, x, y + (k % 2) * 1.2, 4.2, r.b, r.b[0]); g.px(x - 1.6, y - 2 + (k % 2) * 1.2, 0xffffff); if (blink(t, hash(i, 3), .16) > .4) g.px(x - .6, y - 2 + (k % 2) * 1.2, 0xffffff); } void j; });
    leaf(g, 20, 6, 2.5 + .08 * wave(t, .2), 16, 7.6, r.l, OUT, 3); leaf(g, 27, 7, .35 + .08 * wave(t, .5), 14, 6.4, r.l, OUT, 3);
  });

  add('cotton', { c: '#9aa4c4 #c8d0e4 #eaeef8 #ffffff #ffffff', h: '#4a2a1c #7a4a2a #ac7644 #d8a86c', l: '#1d6640 #379447 #6bc04a' }, (g, t, r) => {
    const s = 1.1 * wave(t), cx = 24 + s; limb(g, [[23, 47, 1.7], [24, 38, 1.5], [cx, 28, 1.6]], r.h, OUT); leaf(g, 24, 43, -.4 + .05 * wave(t), 15, 5, r.l, OUT, 2); leaf(g, 23, 41, Math.PI + .35, 14, 4.6, r.l, OUT, 2);
    [[-2.7, 15], [-.45, 15], [-1.57, 9], [2.6, 12], [.5, 12]].forEach(([a, L]) => leaf(g, cx, 27, a, L + 3, 4.2, r.h, OUT, a > -1.7 && a < -1.5 ? 0 : 2));
    billow(g, [[-8, -3, 6.4], [8, -3, 6.4], [-5, -11, 6.6], [5.4, -11, 6.6], [0, -15, 5.6], [0, -5, 7.6], [-3, 2, 4.6], [4, 2, 4.6]].map(([x, y, R], i) => [cx + x, 23 + y, R + .35 * wave(t, i * .23)]), r.c, OUT);
    [[-1.9, 10], [-1.25, 10], [2.9, 9], [.25, 9]].forEach(([a, L]) => leaf(g, cx, 29, a, L, 2.6, r.h, OUT, 0)); motes(g, t, 5, (u, i) => [cx + 6 + 14 * u, 16 - 10 * hash(i, 2) + 4 * wave(u, i * .3)], () => r.c[3]);
  });

  add('rice', { r: '#8c7a3a #c4b058 #ecdc8c #fffbd8', l: '#2a6a34 #4c9c3e #8ccc50 #d0ec80', w: '#155092 #1b76b4 #2ba3cd #63d1dc #c6f6f2', m: '#4c2f28 #6e4734' }, (g, t, r) => {
    pool(g, 24, 40, 21, 5.5, t, r.w); [[12, -9, .1], [36, 9, .5], [20, -4, .3], [30, 5, .7]].forEach(([x, ln, p]) => { const s = 1.4 * wave(t, p); limb(g, [0, .35, .7, 1].map(u => [x + (24 - x) * .5 * (1 - u) + (ln + s) * u * u, 41 - 25 * u + 5 * u * u, 1.8 * (1 - u) + .4]), r.l, OUT); });
    [[21, -1, 0, 34], [27, 1, .35, 36], [24, -1, .6, 27]].forEach(([x, d, p, h]) => { const s = 1.3 * wave(t, p), Q = u => [x + d * (16 * Math.pow(u, 2.4)) + s * u * u, 41 - h * Math.sin(Math.min(1, u * 1.12) * Math.PI / 2) + (u > .66 ? 46 * (u - .66) ** 2 * 1.4 : 0)]; limb(g, [...Array(11)].map((_, i) => [...Q(i / 10), .9]), r.l, OUT); for (let i = 0; i < 12; i++) { const [a, b] = Q(.62 + .38 * i / 11), z = i % 2; limb(g, [[a + (z ? 1 : -1), b + 1, .9], [a + (z ? 2 : -2) + d * .5, b + 3.6, 1.7], [a + (z ? 2 : -2) + d * .6, b + 5.6, .6]], r.r, OUT); } });
  });

  add('wheat', { w: '#7e4812 #c08420 #f0bc40 #ffe07a #fff8c8', s: '#94701e #d0aa3c #f0d468' }, (g, t, r) => {
    const s = 1.4 * wave(t), P = u => [15 + 16 * u + (6 + s) * u * u, 48 - 38 * u];
    limb(g, [0, .25, .5].map(u => [...P(u), 1.5]), r.s, OUT); leaf(g, ...P(.12), -2.3 + .05 * s, 17, 2.6, r.s, OUT, 3); leaf(g, ...P(.2), -.35 + .05 * s, 17, 2.6, r.s, OUT, 4);
    for (let i = 0; i < 9; i++) { const u = .42 + .6 * i / 9; [-1, 1].forEach(d => { const [x, y] = P(u), a = -1.05 + s * .02 + d * .52, [ex, ey] = at(x, y, 9, a), [bx, by] = at(ex, ey, 11 - i * .4, a + d * -.1); g.line(ex, ey, bx, by, r.w[3]); }); }
    for (let i = 0; i < 9; i++) { const u = .42 + .6 * i / 9; [-1, 1].forEach(d => { const [x, y] = P(u), a = -1.05 + s * .02 + d * .62, [mx, my] = at(x, y, 4.4, a), [ex, ey] = at(x, y, 9, a); limb(g, [[x, y, 1.6], [mx, my, 3], [ex, ey, .7]], r.w, OUT, (k, q) => Math.abs(q) < .16 && k > .2 ? -.18 : undefined); }); }
    const [x, y] = P(1.04); limb(g, [[x - 1, y + 1, 2.4], [x + 3, y - 6, .7]], r.w, OUT);
  });

  /* ================= MATERIALS FROM LIFE ================= */

  add('fiber', { f: '#5a5a2a #8c8840 #c0b464 #e8dc94 #fff8cc', t: '#7a4a2a #b8804c' }, (g, t, r) => {
    for (let i = 0; i < 17; i++) { const o = (i - 8) / 8, z = (i * 7) % 17, s = 1.4 * wave(t, z * .06), c = (z % 5); const P = []; for (let k = 0; k <= 10; k++) { const u = k / 10, sp = Math.abs(u - .34) * 1.7; P.push([24 + o * (3 + 15 * Math.pow(sp, 1.3)) + (u > .4 ? s * (u - .4) * 2.4 : 0) + 1.2 * Math.sin(u * 7 + z), 4 + 41 * u + z % 4 - 2, 1.25 - .5 * Math.abs(u - .4)]); } limb(g, P, r.f, z % 3 ? null : r.f[0], null, c * .06 - .16); }
    raw(g, (x, y) => { const d = Math.abs(x - 24); return d > 6 || y < 14 || y > 21 ? null : r.t[frac((y + x * .35) / 2.4) < .4 ? 0 : 1]; }, OUT); limb(g, [[29, 17, 1], [34, 19, .9], [36 + wave(t), 24, .7]], r.t, OUT);
  });

  add('fur', { f: '#4a2c24 #84563e #b88660 #e4bc90 #fff0d4', w: '#ffffff' }, (g, t, r) => {
    const tufts = []; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { const x = 6 + i * 4.4 + (j % 2) * 2.2, y = 7 + j * 4.2, e = Math.hypot((x - 24) / 20, (y - 22) / 19); if (e < 1) tufts.push([x, y, e, i + j * 9]); }
    tufts.forEach(([x, y, e, i]) => { const w = wave(t, -(x * .8 + y * .4) / 48), dx = 2.2 + 3 * w, l = 8 + 2.4 * hash(i, 3); limb(g, [[x, y - 2, 3.4], [x + dx * .4, y + l * .4, 2.8], [x + dx, y + l, .5]], r.f, e > .78 ? r.f[0] : null, (k) => k > .75 ? .22 : k < .25 ? -.2 : undefined, w * .16 - .04); });
  });

  add('honey', { h: '#8a3c08 #d07410 #ffac1e #ffd84a #fff4a8', c: '#a8661a #dca040 #f8d078' }, (g, t, r) => {
    const H = (x, y) => { const s = 9.4, q = Math.round((x - 24) / (s * .866) ), row = y - 17 - (Math.abs(q) % 2) * s / 2, k = Math.round(row / s), dx = Math.abs(x - 24 - q * s * .866), dy = Math.abs(row - k * s); return [q, k, Math.max(dy, dx * .866 + dy * .5) / (s / 2)]; };
    const fill = (q, k) => hash(q + 9, k + 9, 4) > .28;
    raw(g, (x, y) => { let [q, k, d] = H(x, y); if (d > 1) d = 1; const Y = 17 + k * 9.4 + (Math.abs(q) % 2) * 4.7; if (Math.abs(q) > 2 || Y < 4 || Y > (Math.abs(q) > 1 ? 28 : 33)) return null; if (d > .78) return r.c[(x + y) % 9 < 3 ? 2 : 1]; if (!fill(q, k)) return d > .55 && y < Y ? r.h[0] : r.c[0]; const gl = Math.abs(frac((x + y) / 60 - t) - .5) < .06; return r.h[gl ? 4 : d < .5 && y < Y ? 3 : y > Y + 2.4 ? 1 : 2]; }, OUT);
    [[16, 31, 6, .1], [24, 35, 9, 0], [32, 30, 7, .5]].forEach(([x, y, l, p]) => { const L = l + 2.4 * wave(t, p); limb(g, [[x, y - 3, 2.6], [x, y + L * .5, 1.7], [x, y + L, 2.6]], r.h, r.h[0], (k, q) => q < -.2 && q > -.6 ? .2 : undefined, .1); });
  });

  add('resin', { a: '#6a2408 #b8500e #f08a1c #ffc04a #fff0a0', k: '#2a120c #4a2214', b: '#2c1a1c #4e3029 #7a4c33' }, (g, t, r) => {
    raw(g, (x, y) => { const u = (x - 24) / 17, k = (y - 3) / 42; if (k < 0 || k > 1) return null; const w = 17.5 * Math.pow(Math.sin(Math.PI * Math.pow(k, 1.55) * .92 + .12), .74) * (1 + .03 * wave(t, k)), q = (x - 24) / w; if (Math.abs(q) > 1) return null; void u; const l = lambert(q, (k - .62) * 1.7, Math.sqrt(1 - q * q)), in2 = Math.hypot(q + .1 - .25, (k - .7) * 2.2); return pick(r.a, clamp(.2 + l * .52 + (q * q > .72 ? -.1 : 0) + (in2 < .8 ? .24 : 0) + (Math.abs(x + y * .5 - (t * 90 - 10)) < 2 ? .2 : 0), 0, .99)); }, r.a[0]);
    group(g, null, L => { egg(L, 25, 32, 3, 4.4, [r.k[0], r.k[1], r.k[1]], null, (u, v) => frac(v * 2) < .25 ? .4 : undefined); L.disc(25, 26, 2, r.k[0]); [[-1, 29, -5, 26], [-1, 32, -6, 33], [-1, 34, -5, 39], [1, 29, 5, 26], [1, 32, 6, 33], [1, 34, 5, 39]].forEach(([a, b, c, d]) => L.line(25 + a * 2, b, 25 + c, d, r.k[0])); L.line(24, 25, 22, 21, r.k[0]); L.line(26, 25, 28, 21, r.k[0]); });
    raw(g, (x, y) => { const d = Math.hypot((x - 17.5) / 2.6, (y - 26) / 6.5); return d < 1 && d > .1 ? r.a[4] : null; }, null); [[33, 20], [30, 41], [18, 39]].forEach(([x, y]) => { g.disc(x, y, 1.4, r.a[3]); g.px(x - 1, y - 1, r.a[4]); }); sparkle(g, 18, 20, 4 * blink(t, .2, .25), 0xffffff, r.a[4]);
  });

  add('silk', { s: '#8a90b8 #b8c0dc #e0e6f4 #ffffff #ffffff', p: '#e4c4e0 #ffe6f4', b: '#4e3329 #8d6646', l: '#379447 #6bc04a' }, (g, t, r) => {
    limb(g, [[2, 9, 2], [24, 7, 1.8], [46, 11, 1.3]], r.b, OUT); leaf(g, 38, 10, -.6 + .08 * wave(t), 9, 3, r.l, OUT, 1); const a = .1 * wave(t), R = p => rot(p, a, 24, 7);
    [[-7, 0], [-3, 0], [3, 0], [8, 0]].forEach(([d]) => g.line(24 + d * 1.7, 8, ...R([[24 + d * .5, 17]])[0], r.s[2]));
    const [[cx, cy]] = R([[24, 27]]); egg(g, cx, cy, 8.6, 13, r.s, r.s[0], (u, v) => { const k = frac((v * 13 + u * 8 * (Math.floor(v * 3 + 9) % 2 ? 1 : -1)) / 3.4); return Math.abs(frac(v * .4 + u * .15 + .5 - t) - .5) < .06 ? r.p[1] : k < .2 ? -.24 : k > .85 ? .1 : undefined; }, a);
    for (let i = 0; i < 4; i++) { const P = []; for (let k = 0; k <= 12; k++) { const u = k / 12; P.push([cx + 6 * (i % 2 ? 1 : -1) + (i - 1.5) * 9 * u + 2 * Math.sin(TAU * (u - t + i * .25)) * u, cy + 6 + 14 * Math.sin(u * 1.4), .8]); } limb(g, P, [r.s[1], r.s[3], r.p[1]], null, k => Math.abs(frac(k - t) - .5) < .12 ? .4 : undefined); }
  });

  add('wax', { w: '#a8741a #dcaa38 #f8d664 #ffee9c #fffbdc', h: '#e8b840' }, (g, t, r) => {
    const m = .5 + .5 * wave(t); const hexTop = (cx, cy, R) => [...Array(6)].map((_, i) => [cx + R * Math.cos(i * TAU / 6), cy + R * .46 * Math.sin(i * TAU / 6)]);
    const cake = (cx, cy, R, h, k) => { const T = hexTop(cx, cy, R); group(g, OUT, L => { [[2, 3], [1, 2], [0, 1]].forEach(([a, b], i) => plate(L, [T[b], T[a], [T[a][0], T[a][1] + h], [T[b][0], T[b][1] + h]], r.w, null, [.62, .46, .26][i], null, .1)); plate(L, T, r.w, null, .84, (x, y) => { const u = (x - cx) / R, v = (y - cy) / R / .46, c = Math.hypot(u, v); return k && c < .62 && c > .5 ? -.22 : undefined; }, .1); }); };
    cake(24, 34, 19, 8.5, 0); cake(24, 22, 15, 8.5, 0); cake(24, 11, 11, 8, 1);
    [[14, 24, 5], [32, 26, 7], [22, 28, 4], [38, 38, 4], [18, 40, 3.5], [27, 17, 4]].forEach(([x, y, l], i) => limb(g, [[x, y, 1.8], [x, y + l * (.5 + .5 * wave(t, i * .3) * .6 + .3), 2]], r.w, null, null, .12)); void m; sparkle(g, 16, 9, 3 * blink(t, .3, .25), 0xffffff, r.w[4]);
  });

  /* ================= ROCK ================= */

  add('chalk', { c: '#8c94a8 #bcc4d0 #e2e6ea #fafbfa #ffffff', b: '#1c3a3c #2a5450 #3c6c64', w: '#5a3a2a #8d6646' }, (g, t, r) => {
    const Q = u => [7 + 20 * u, 33 + 6 * Math.sin(u * 13) * (1 - u * .4)], u = smooth(0, .82, t) * 1; plate(g, [[3, 17], [45, 12], [46, 40], [4, 45]], r.b, OUT, .45, (x, y) => noise(x * .3, y * .5, 4) > .68 ? .14 : undefined);
    const fade = 1 - smooth(.88, 1, t); for (let i = 0; i < 90; i++) { const k = i / 90; if (k > u) break; const [x, y] = Q(k); if (hash(i, 3) < .86 * fade + .02) { g.px(x, y, r.c[3]); if (i % 2) g.px(x, y + 1, r.c[1]); } }
    const back = smooth(.86, 1, t), [px, py] = Q(u * (1 - back)); const lift = Math.sin(Math.PI * back) * 6; [[0, 0]].forEach(() => plate(g, [[0, 0], [-1, -7], [3, -15], [11, -20], [19, -17], [19, -8], [11, -2], [4, 1]].map(([a, b]) => [px + a * .95, py + b - lift]), r.c, OUT, .66, (x, y) => (hash(Math.floor((x - px + (y - py) * .5) / 5), Math.floor((y - py + lift) / 6), 5) - .5) * .4 - (x - px - 8) * .014));
    motes(g, t * 2, 7, (v, i) => [px + (hash(i, 2) - .5) * 8, py + 1 + 8 * v], () => r.c[3]);
  }, .7);

  add('flint', { f: '#14182a #283048 #434e6a #687690 #9cacc0 #e0eaf0', c: '#c8b898 #f4ead0 #ffffff', s: '#ffb03a #fff0a0' }, (g, t, r) => {
    const P = [[6, 30], [9, 14], [21, 5], [35, 8], [44, 21], [41, 36], [27, 44], [12, 41]], I = P.map(([x, y]) => [24.5 + (x - 24.5) * .82, 25 + (y - 25) * .82]);
    plate(g, P, r.c, OUT, .5, (x, y) => noise(x * .5, y * .5, 3) > .6 ? -.2 : undefined);
    plate(g, I, r.f, r.f[0], .45, (x, y) => { const a = Math.hypot(x - 12, y - 12), b = Math.hypot(x - 41, y - 15), c = Math.hypot(x - 28, y - 45), m = Math.min(a, b * 1.05, c * 1.1), src = m === a ? 0 : m === b * 1.05 ? 1 : 2; const rg = frac(m / 5.4); return [.16, -.1, -.2][src] + (rg < .16 ? .24 : rg < .3 ? .1 : 0) - (Math.abs(a - b * 1.05) < .8 || Math.abs(a - c * 1.1) < .8 ? .25 : 0); }, .1);
    const h = blink(t, 0, .4); for (let i = 0; i < 12; i++) { const u = clamp(t / .5), a = -.2 - 2.4 * hash(i, 3), d = 4 + 20 * u * hash(i, 4); if (u < 1) { const [x, y] = at(36, 12, d, a); g.px(x, y + 8 * u * u, r.s[i % 2]); } } sparkle(g, 36, 12, 7 * h, 0xffffff, r.s[1]); sparkle(g, 18, 18, 3 * blink(t, .6, .25), 0xffffff, r.f[5]);
  }, .12);

  add('malachite', { m: '#063a34 #0c6650 #149668 #3cc884 #90ecb0 #dcffe4', k: '#33304a #4e4b68 #6f6c88 #9592a8' }, (g, t, r) => {
    const C = [[16, 20, 11], [31, 17, 10.4], [25, 32, 11.6], [10, 34, 7.4], [39, 32, 7.8]]; mass(g, 4, 45, x => 34 + 5 * Math.abs(x - 24) / 21, 45, r.k, OUT, 4);
    raw(g, (x, y) => { let b = 9, w; for (const c of C) { const d = Math.hypot(x - c[0], y - c[1]) / c[2]; if (d < b) { b = d; w = c; } } if (b > 1) return null; const nx = (x - w[0]) / w[2], ny = (y - w[1]) / w[2], a = Math.atan2(ny, nx), q = frac(b * w[2] / 3.2 + .16 * Math.sin(a * 3 + w[0]) - 0); const l = lambert(nx, ny, Math.sqrt(1 - b * b)); const sh = Math.abs(b - frac(t + w[0] * .13) * 1.4) < .07 ? .22 : 0; return pick(r.m, clamp(.06 + l * .6 + (q < .36 ? .26 : q < .52 ? -.14 : .06) + sh, 0, .99)); }, r.m[0]);
    [[14, 14, .2], [30, 11, .5], [24, 25, .8]].forEach(([x, y, p]) => sparkle(g, x, y, 3 * blink(t, p, .22), 0xffffff, r.m[4]));
  });

  add('marble', { m: '#8c90a8 #b8bccc #dcdfe8 #f6f7fa #ffffff', v: '#6c6484 #a49cb8', g: '#c8a45a' }, (g, t, r) => {
    const vein = (a, b, s) => { const n = Math.abs(noise(a * .13 + 3, b * .13 + a * .06, s) - .5), m = Math.abs(noise(a * .24, b * .2 + 7, s + 3) - .5); return n < .022 ? r.v[0] : n < .05 ? r.v[1] : m < .02 ? r.g[0] : m < .04 ? -.12 : undefined; }, gl = q => Math.abs(q - (t * 70 - 14)) < 2.2 ? .3 : 0;
    const f = s => (a, b) => { const v = vein(a, b, s), k = gl(a + b * .4); return v === undefined ? k : v < 2 ? v + k : k ? r.m[4] : v; }; iso(g, 24, 4, 21, 21, 7, r.m, OUT, { top: f(2), left: f(5), right: f(7) }); iso(g, 24, 16, 17, 17, 13, r.m, OUT, { top: () => null, left: f(9), right: f(11) }); iso(g, 24, 27, 21, 21, 0, r.m, null, { top: () => null });
  });

  add('pearl', { p: '#9a86b8 #c8b4d8 #ecdcee #fffafa #ffffff', i: '#a8e8e0 #ffc8dc #fff0b8', s: '#7a3a54 #b8647a #e89ca0 #ffd0c4 #fff0e4' }, (g, t, r) => {
    raw(g, (x, y) => { const dx = x - 24, dy = y - 44, d = Math.hypot(dx, dy * 1.02), a = Math.atan2(-dy, dx), k = a / Math.PI; if (y > 45 || d > 38 - 6 * Math.abs(k - .5) * 2 * Math.abs(k - .5) * 2 + 1.6 * Math.abs(Math.sin(a * 9)) || Math.abs(dx) > 21.5 || k < .04 || k > .96) return null; const f = frac(k * 9), R = d / 38; return pick(r.s, clamp(.34 + R * .42 + (f < .2 ? -.22 : f < .5 ? .1 : 0) - dx * .006, 0, .99)); }, OUT);
    raw(g, (x, y) => { const nx = (x - 24) / 11.5, ny = (y - 30) / 11.5, d = nx * nx + ny * ny; if (d > 1) return null; const l = lambert(nx, ny, Math.sqrt(1 - d)), q = frac(noise(nx * 1.6 + 5, ny * 1.6 + 5, 3) * 1.4 + t); if (d > .3 && d < .9 && q < .32) return r.i[q < .1 ? 0 : q < .2 ? 1 : 2]; return pick(r.p, clamp(.12 + l * .84 + (d > .8 && nx + ny > .5 ? .22 : 0), 0, .99)); }, r.s[0]);
    g.disc(20, 25, 2.4, 0xffffff); sparkle(g, 20, 25, 6 * blink(t, .25, .3), 0xffffff, r.i[2]); mass(g, 13, 35, x => 40.5 + 1.4 * Math.sin(x), 45, r.s, OUT, 3);
  });

  add('reef', { a: '#8a1a3a #d0384a #ff6a5a #ffa27a', b: '#4a2a9a #8a5ae0 #c8a0ff', c: '#a8560e #f0a01e #ffd84a', d: '#0d5a5a #18988a #4ae0b0', k: '#1c2c4c #2c4468 #4a688c', w: '#0c2a5c #10447c #1b6cac #63d1dc #c6f6f2', f: '#ffd23a #ff7a2a #ffffff' }, (g, t, r) => {
    raw(g, (x, y) => { const top = 6 + 1.1 * Math.sin(TAU * (x / 15 - t)); if (x < 2 || x > 46 || y < top || y > 45 - 3 * Math.pow(Math.abs(x - 24) / 22, 6)) return null; return y - top < 1.2 ? r.w[4] : y - top < 2.6 ? r.w[3] : Math.abs(frac((x - y * .5) / 17 + .1 * wave(t)) - .5) < .11 && y < 30 ? r.w[2] : r.w[y > 26 ? 0 : 1]; }, OUT);
    mass(g, 3, 45, x => 34 - 5 * Math.sin(x * .19 + .6) + 1.5 * noise(x * .6, 2, 3), 44, r.k, r.w[0], 4);
    const fan = (x, y, R, rm, p) => raw(g, (a, b) => { const u = a - x - .8 * wave(t, p) * (y - b) / R, v = y - b, d = Math.hypot(u, v); if (v < 0 || d > R || Math.abs(u) > v * 1.1 + 1) return null; return rm[d > R - 1.2 ? rm.length - 1 : frac(Math.atan2(u, v) * 3.4) < .3 || frac(d / 2.6) < .2 ? 0 : 1]; }, r.w[0]);
    fan(10, 34, 14, r.b, 0); billow(g, [[21, 33, 4.6], [27, 34, 4], [24, 30, 3.4]], r.c, r.w[0]); [[36, 34, -2, 15], [39, 35, 2, 12], [33, 35, -5, 10], [36, 25, 4, 5]].forEach(([x, y, d, h]) => limb(g, [[x, y, 2], [x + d, y - h, 1.5]], r.a, r.w[0]));
    for (let i = 0; i < 6; i++) limb(g, [[14 + i * 2, 39, 1], [14 + i * 2.2 + wave(t, i * .12) * 1.5, 34 - i % 2 * 2, 1]], r.d, i ? null : r.w[0]);
    [[0, 17, 1, 0], [.45, 22, -1, 1], [.7, 13, 1, 0]].forEach(([p, y, d, c]) => { const u = frac(t + p), x = d > 0 ? 4 + 40 * u : 44 - 40 * u, Y = y + 1.5 * wave(t * 2, p); if (x > 6 && x < 42) group(g, r.w[0], L => { L.disc(x, Y, 2, r.f[c]); L.px(x + d, Y - 1, 0x140e18); L.px(x - d * 3, Y - 1, r.f[c]); L.px(x - d * 3, Y + 1, r.f[c]); L.px(x - d * 2, Y, r.f[c]); L.line(x, Y - 2, x, Y + 1, r.f[2]); }); });
  });
})(typeof window !== 'undefined' ? window : globalThis);
