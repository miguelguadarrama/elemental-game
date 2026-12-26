/* Tier 8, assembled from lib.js and families.js. */
(function (root) {
  'use strict';
  const { TAU, clamp, mix, smooth, frac, wave, hash, noise, cells, pick, Grid, inPoly, lambert, sparkle, blink } = root.EL;
  const { body, billow, ball, halo, mass, motes, pine, tube, leaf, shard, hollow } = root.LIB;
  const { M, OUT, add, tone, raw, group, mirror, rot, at, plate, box, egg, limb, quad, lathe, crate, iso, isoP, gable, S, form, flame, fire, smoke, pool, sea, stars, arcs, glow, tree, tuft, beast, fowl, person, wheel, gear, windows, bricks, planks, ingot, cottage, pillar, rocket, dish, panel, car, glassy, globe, land, hoop, text } = root.KIT;

  /* ================= PEOPLE AND ANIMALS ================= */

  add('dog', { f: '#5a2c14 #944e20 #cc7c34 #f0aa58 #ffd498', w: '#dcd0c4 #fff8ea', c: '#d8344a', g: '#1f5a3a #38864a #6fb84c' }, (g, t, r) => {
    mass(g, 4, 44, x => 42 + 1.8 * ((x - 24) / 20) ** 2, 46, r.g, OUT, 3);
    beast(g, t, { rm: r.f, x: 19, len: 13, leg: 11, w: 1.8, chest: 6.2, mid: 5.2, hip: 5.6, rise: .6, neck: [6.5, -9, 4], head: [5.8, 5.4], snout: [6, 2, 2.6], stride: 2.6, eye: null, nose: 0x140c12, stretch: 1,
      tail: (L, J) => { const w = 3 * wave(t * 3); limb(L, [[J.hip[0] - 4, J.hip[1] - 3, 1.9], [J.hip[0] - 8, J.hip[1] - 9 + w * .3, 1.9], [J.hip[0] - 6 + w, J.hip[1] - 15, 1]], r.f, null, k => k > .7 ? r.w[1] : undefined); },
      tex: (k, q) => q > .45 ? r.w[1] : k > .1 && k < .42 && q < 0 ? -.2 : undefined, texNeck: (k, q) => k < .4 && q > .1 ? r.w[1] : undefined, texHead: (k, q) => q > .3 || k > .7 ? r.w[k > .7 && q > .4 ? 0 : 1] : undefined,
      front: (L, J) => { const [x, y] = J.head, e = .8 * wave(t * 3, .2); limb(L, [[x - 2.6, y - 4, 2], [x - 5.4, y - 1 + e, 2.8], [x - 5, y + 4 + e, 1.8]], r.f, r.f[0], null, -.16); L.disc(x + 2.6, y - .6, 1.2, 0x140c12); L.px(x + 2, y - 1.6, 0xffffff); limb(L, [[x - 5, y + 6, 1.2], [x + 1, y + 7.6, 1.2]], [r.c[0], r.c[0]], null); const p = .5 + .5 * wave(t * 3); L.line(x + 6, y + 5, x + 6, y + 6 + 2 * p, 0xff8a9a); L.line(x + 7, y + 5, x + 7, y + 6 + 2 * p, 0xe85a74); } });
  });

  add('human', { s: '#7a3a24 #b06a42 #dc9c68 #f4c896', h: '#1e1218 #3a2226 #5c3830', c: '#4a2414 #86481e #c07a34 #e8b060 #ffdc9c', b: '#2a6a9c #5ab0d8', g: '#1f5a3a #38864a #6fb84c' }, (g, t, r) => {
    mass(g, 6, 42, x => 43 + 1.6 * ((x - 24) / 18) ** 2, 46, r.g, OUT, 3); const w = .35 * wave(t * 2);
    const p = person(g, 24, 44, 43, t, { skin: r.s, hair: r.h, top: r.c, legs: r.s, bare: true, sleeve: r.c, arms: [[-.5, -.15], [2.3 + w * .3, 2.75 + w]], shoe: r.c, tex: (k, q) => k > .86 ? -.25 : hash(Math.floor(k * 9), Math.floor(q * 4), 3) > .82 ? -.16 : undefined, front: (L, o) => { L.line(o.X - 5, o.hip - 3, o.X + 4, o.hip - 3, r.b[0]); [-2, 0, 2].forEach(d => L.px(o.X + d, o.sh + 1.6 + (d ? 0 : 1), r.b[1])); L.line(o.X - 1, o.hy + 3.6, o.X + 2, o.hy + 3.6, r.s[0]); limb(L, [[o.X - 5.4, o.hy - 3, 2.4], [o.X - 6.4, o.hy + 3, 2], [o.X - 5.4, o.hy + 7, 1.2]], r.h, null); } });
    const [x, y] = p.hands[0]; plate(g, [[x - 3, y], [x - 1, y - 6], [x + 3, y - 6], [x + 4, y], [x + 1, y + 2]], M.stone, OUT, .6);
  });

  add('hunter', { c: '#3a2418 #6a4426 #a4733c #d8a868 #f8dca4', s: '#7a3a24 #b06a42 #dc9c68 #f4c896', w: '#454e6a #98a4bc #e2e9f2', g: '#8a6a2a #c4a23c #e8d068' }, (g, t, r) => {
    mass(g, 3, 45, x => 42.5 + 1.6 * ((x - 24) / 21) ** 2, 46, r.g, OUT, 3); const a = .06 * wave(t);
    const spear = L => { const R = p => rot(p, a, 26, 24); limb(L, R([[1, 25, 1], [38, 21, 1]]), M.wood, OUT); plate(L, R([[37, 18.4], [47, 20], [37, 23.6]]), M.steel, OUT, .6); L.disc(...R([[37, 21]])[0], 1.4, r.s[0]); };
    person(g, 22, 44, 36, t, { skin: r.s, hair: r.w, top: r.c, legs: r.c, lean: 4, walk: .7, arms: [[-1 + a, 1.5 + a], [1 + a, 2 + a]], shoe: r.c, tex: (k, q) => noise(k * 9, q * 4 + 3, 4) > .64 ? -.18 : undefined, behind: (G, o) => limb(G, [[o.X - 3, o.sh, 4], [o.X - 6, o.sh + 8, 3.4], [o.X - 9 - wave(t), o.sh + 14, 1.4]], r.w, OUT), front: (L, o) => { [-1, 1].forEach(s => plate(L, [[o.X + s * 1.5, o.hy - 5], [o.X + s * 4 - 1, o.hy - 9.5], [o.X + s * 5, o.hy - 3.6]], r.w, null, .5)); limb(L, [[o.X - 3, o.hy + 4.6, 2.2], [o.X + 3, o.hy + 5, 2]], r.w, null); } });
    spear(g); [8, 14, 36, 41].forEach((x, i) => tuft(g, x, 45, t + i * .2, r.g, 4, 9 + i % 2 * 3));
  });

  add('sleep', { n: '#4a2f1c #7a5230 #b0823e #dcb45c', b: '#22306c #3c54a4 #6a88d8 #a4bcf4 #dce6ff', z: '#8fa8f0 #ffffff', d: '#141838 #1e2450', y: '#f0a02a' }, (g, t, r) => {
    raw(g, (x, y) => { const d = Math.hypot(x - 24, y - 24); return d > 22.5 ? null : r.d[d > 20.5 ? 1 : 0]; }, OUT); for (let i = 0; i < 9; i++) { const [x, y] = at(24, 24, 5 + 15 * hash(i, 2), -Math.PI * hash(i, 3)); g.px(x, y, wave(t, hash(i, 4)) > 0 ? 0xffffff : r.b[2]); }
    const b = .5 + .5 * wave(t), R = 9 + .7 * b; egg(g, 23, 28 - .5 * b, R * 1.3, R, r.b, OUT, (u, v) => u < .1 && v > -.3 && frac((u + v * 1.4) * 2.6) < .24 ? -.2 : v > .4 && u > .1 ? .2 : undefined); limb(g, [[12, 27, 2.4], [5, 24, 1]], r.b, OUT);
    ball(g, 32, 24 - .4 * b, 6.2, r.b, OUT); g.line(32, 24, 35, 24, 0x141838); g.px(31, 23, 0x141838); plate(g, [[36.6, 25], [40, 27.4], [35.6, 28]], [r.y[0], r.y[0]], OUT, .5);
    for (let i = 0; i < 30; i++) { const x = 8 + hash(i, 1) * 32, y = 34 + 8 * hash(i, 2) * Math.sqrt(1 - ((x - 24) / 17) ** 2), s = (hash(i, 3) - .5) * 3; limb(g, [[x - 5, y + s, .9], [x + 5, y - s, .9]], [r.n[i % 4], r.n[i % 4]], i < 12 ? OUT : null); }
    for (let i = 0; i < 2; i++) { const u = frac(t + i / 2), s = Math.floor(2 + 3.4 * u), x = Math.round(33 + 7 * u), y = Math.round(16 - 15 * u); for (let k = 0; k <= s; k++) { g.px(x + k, y, r.z[1]); g.px(x + s - k, y + k, r.z[1]); g.px(x + k, y + s, r.z[1]); } }
  });

  /* ================= FIRE AND LIGHT ================= */

  add('campfire', { f: '#c22a18 #f0561a #ff8f22 #ffc83a #fff2a4', b: '#33211f #5e3829 #8f5c40 #bd8658', k: '#383a52 #565a74 #7c819a #a5aabd' }, (g, t, r) => {
    glow(g, 24, 26, 22, r.f[1], .55); [[8, 38, 3.4], [14, 35.6, 3], [34, 35.6, 3], [40, 38, 3.4]].forEach(([x, y, R]) => egg(g, x, y, R * 1.2, R, r.k)); fire(g, 24, 38, 13, 35, t, r.f);
    limb(g, [[9, 41, 2.8], [34, 34.5, 2.6]], r.b, OUT, k => k > .55 && noise(k * 22, t < .5 ? 1 : 2, 3) > .56 ? r.f[1] : undefined); limb(g, [[39, 41, 2.8], [14, 34.5, 2.6]], r.b, OUT, k => k > .55 && noise(k * 22, t < .5 ? 3 : 4, 3) > .56 ? r.f[2] : undefined);
    [[10, 42.6, 3.6], [18, 44, 3.4], [26.5, 44.4, 3.4], [35, 43.4, 3.6]].forEach(([x, y, R]) => egg(g, x, y, R * 1.25, R * .85, r.k)); motes(g, t, 9, (u, i) => [15 + 18 * hash(i, 2) + 4 * wave(u, i * .3), 24 - 24 * u], u => r.f[u < .5 ? 3 : 1]);
  });

  add('lamp', { s: '#7a4a3a #b87e5c #e4b48c #fadcb8 #fff6e4', f: '#c22a18 #f0561a #ff8f22 #ffc83a #fff2a4', o: '#b06a14 #e8a02a' }, (g, t, r) => {
    glow(g, 33, 17, 15, r.f[2], .8); raw(g, (x, y) => { const e = Math.hypot((x - 23) / 20, (y - 28) / 5.4); return e > 1 ? null : e > .86 ? r.s[4] : e > .74 ? r.s[1] : r.o[Math.abs(e - frac(t) * .8) < .06 ? 1 : 0]; }, OUT);
    raw(g, (x, y) => { const u = (x - 23) / 20, v = (y - 28) / 15.6, e = 5.4 * Math.sqrt(Math.max(0, 1 - u * u)); if (Math.abs(u) > 1 || y < 28 + e * .9 || u * u + v * v > 1) return null; const a = Math.atan2(y - 48, x - 23), f = frac(a * 6); return pick(r.s, clamp(.66 - u * .28 - v * .3 + (f < .2 ? -.24 : f < .5 ? .08 : 0), 0, .99)); }, OUT);
    limb(g, [[24, 29, 1.2], [31, 27, 1.2], [34, 24, 1]], M.paper, OUT); flame(g, 34, 25.5, 5.4, 19, t, r.f); egg(g, 23, 44, 7, 1.8, r.s);
  });

  add('torch', { f: '#c22a18 #f0561a #ff8f22 #ffc83a #fff2a4', b: '#33211f #5e3829 #8f5c40 #bd8658', r: '#6a2408 #b8500e #f08a1c' }, (g, t, r) => {
    glow(g, 30, 15, 17, r.f[1], .6); limb(g, [[9, 46, 2.2], [27, 21, 3]], r.b, OUT, (k, q) => frac(k * 5 + q * .2) < .14 ? -.24 : undefined); fire(g, 30.5, 22, 9.5, 23, t, r.f);
    limb(g, [[25, 25, 4.2], [30, 18, 4.8]], r.r, OUT, (k, q) => frac(k * 3 - q * .5) < .3 ? -.24 : blink(t, .2, .8) * .14); limb(g, [[21.5, 28.6, 3.1], [23, 26.6, 3.3]], M.leather, OUT); motes(g, t, 7, (u, i) => [23 + 14 * hash(i, 2) + 3 * wave(u, i * .3), 14 - 13 * u], u => r.f[u < .5 ? 3 : 1]); const u = frac(t * 1); g.px(28, 24 + 20 * u * u, r.f[2]); g.px(28, 25 + 20 * u * u, r.f[1]);
  });

  /* ================= WEAPONS AND TOOLS ================= */

  const lash = (g, pts, rm) => limb(g, pts, rm, OUT, k => frac(k * 4) < .4 ? -.24 : undefined);
  add('arrow', { f: '#b01e2c #ec3a3a #ff8a70', w: '#d0d9e8 #ffffff', b: '#4a2a22 #97603a #dfb374', s: '#2f3a56 #54637e #98acc0 #e4eef4' }, (g, t, r) => {
    const v = .5 * wave(t * 4), R = p => rot(p, -.72).map(([x, y, ...z]) => [x + v, y + v, ...z]); for (let i = 0; i < 5; i++) { const u = frac(t * 2 + i / 5), o = (i - 2) * 5; const [a, b] = R([[8 - 16 * u, 24 + o], [15 - 16 * u, 24 + o]]); g.line(...a, ...b, r.w[0], 150); }
    limb(g, R([[-1, 24, 1.3], [40, 24, 1.3]]), r.b, OUT); [-1, 1].forEach(s => plate(g, R([[0, 24 + s], [-5, 24 + s * 6], [7, 24 + s * 6], [13, 24 + s]]), r.f, OUT, s < 0 ? .7 : .35, (x, y) => { const [[u]] = rot([[x - v, y - v]], .72); return frac(u / 3) < .3 ? -.22 : undefined; })); lash(g, R([[37, 24, 2.2], [40, 24, 2.2]]), M.leather);
    plate(g, R([[40, 24], [42, 18.6], [52, 24]]), r.s, null, .8); plate(g, R([[40, 24], [42, 29.4], [52, 24]]), r.s, null, .35); group(g, OUT, L => { plate(L, R([[39, 24], [42, 18.6], [52, 24]]), r.s, null, .75); plate(L, R([[39, 24], [42, 29.4], [52, 24]]), r.s, null, .3); });
  });

  const swing = t => t < .5 ? -.5 * smooth(0, .4, t) + .0 : -.5 + .5 * smooth(.5, .62, t);
  add('axe', { f: '#1c2438 #3a4864 #64768e #9cb0c0 #dce8ee', b: '#4a2a22 #6e4129 #97603a #be8850 #dfb374', c: '#fff0c0' }, (g, t, r) => {
    const a = swing(t) + .12, R = p => rot(p, a, 14, 44).map(([x, y, ...z]) => [x - 7, y + 1, ...z]); limb(g, R([[12, 46, 2.4], [20, 30, 2.1], [31, 9, 2.5]]), r.b, OUT, k => frac(k * 6) < .12 ? -.2 : undefined);
    group(g, OUT, L => { const F = [[25, 8], [33, 3], [45, 6], [47, 16], [42, 25], [33, 21], [24, 15]], c = [36, 13]; F.forEach((p, i) => plate(L, R([p, F[(i + 1) % 7], c]), r.f, null, [.86, .8, .62, .3, .22, .42, .7][i], null, .1)); [[45, 8], [46, 12], [46, 16], [44, 20], [42, 23]].forEach(p => L.disc(...R([p])[0], 1.2, r.f[4])); });
    [[[26, 8], [35, 19]], [[24, 14], [36, 7]]].forEach(p => lash(g, R(p.map(q => [...q, 1.5])), M.leather)); const h = blink(t, .6, .18); if (h > .1) sparkle(g, ...R([[46, 18]])[0], 5 * h, 0xffffff, r.c[0]);
  });

  add('hammer', { s: '#383a52 #5a5e78 #828799 #aeb2c0 #dcdee6', b: '#4a2a22 #6e4129 #97603a #be8850 #dfb374', c: '#fff0c0 #ffc83a' }, (g, t, r) => {
    const a = swing(t) + .5, R = p => rot(p, a, 12, 42).map(([x, y, ...z]) => [x - 5, y, ...z]), h = blink(t, .6, .25); mass(g, 20, 45, x => 40 + 1.6 * Math.abs(x - 33) / 11, 45.5, r.s, OUT, 5); limb(g, R([[10, 45, 2.4], [16, 28, 2.1], [23, 9, 2.4]]), r.b, OUT, k => frac(k * 5) < .12 ? -.2 : undefined);
    const [c] = R([[24, 12]]); limb(g, R([[14, 9, 6.4], [24, 12, 7.4], [35, 16, 6.8]]), r.s, OUT, (k, q) => (hash(Math.floor(k * 5), Math.floor(q * 2 + 2), 4) - .5) * .22); [[[21, 4], [18.6, 18]], [[27, 5], [25, 20]]].forEach(p => lash(g, R(p.map(q => [...q, 1.4])), M.leather)); void c; if (h > .1) for (let i = 0; i < 8; i++) { const [x, y] = at(33, 40, 5 + 14 * clamp((t - .6) / .25), -Math.PI * (.1 + i * .11)); g.px(x, y, r.c[i % 2]); g.px(x + 1, y, r.c[i % 2]); }
  });

  add('bow', { b: '#4a2412 #84451c #bc7430 #e8a850 #ffd88c', c: '#f8ecc8', a: '#97603a #dfb374', s: '#54637e #c0d0dc', f: '#ec3a3a #ff8a70' }, (g, t, r) => {
    const d = t < .55 ? smooth(.05, .5, t) : t < .62 ? 1 - smooth(.55, .59, t) : .1 * Math.sin((t - .62) * 60) * Math.exp(-(t - .62) * 9), k = clamp(d), tipX = 19 - 4 * k, ty = 4 + 2.4 * k, sx = tipX - 13 * d;
    const P = [[tipX, ty, 1], [21, ty + 1.4, 1.5], [30 - k, 13, 2.3], [34, 24, 2.7], [30 - k, 35, 2.3], [21, 46.6 - ty, 1.5], [tipX, 48 - ty, 1]]; const fly = t > .56 ? (t - .56) * 190 : 0, X = sx + fly;
    g.line(tipX, ty, sx, 24, r.c[0]); g.line(sx, 24, tipX, 48 - ty, r.c[0]); limb(g, P, r.b, OUT, (u, q) => Math.abs(u - .5) < .07 ? r.f[frac(u * 60) < .5 ? 0 : 1] : frac(u * 12) < .12 ? -.2 : undefined);
    if (X < 52) { limb(g, [[X, 24, 1.1], [X + 28, 24, 1.1]], r.a, OUT); plate(g, [[X + 27, 21], [X + 34, 24], [X + 27, 27]], r.s, OUT, .7); [-1, 1].forEach(s => plate(g, [[X, 24 + s], [X - 2, 24 + s * 4], [X + 4, 24 + s * 4], [X + 8, 24 + s]], r.f, OUT, .5)); }
  }, .5);

  add('harpoon', { b: '#8c7a6a #c0ae94 #e6dabe #fbf5e2 #ffffff', w: '#4a2a22 #97603a #dfb374', c: '#946234 #cc9a58 #f0cc8c' }, (g, t, r) => {
    const v = .8 * wave(t), R = p => rot(p, -.8).map(([x, y, ...z]) => [x + v, y - v, ...z]); limb(g, [...Array(24)].map((_, i) => { const k = i / 23, [[x, y]] = R([[22, 26]]); return [x + 1 + 17 * Math.sin(k * 5.6) * k, y + 3 + 14 * k + 5 * Math.sin(k * 11 + TAU * t) * k * (1 - k), 1.1]; }), r.c, OUT, k => frac(k * 18) < .4 ? -.2 : undefined);
    limb(g, R([[-4, 24, 2], [24, 24, 2.2]]), r.w, OUT); group(g, OUT, L => { limb(L, R([[23, 24, 2.4], [40, 24, 2.2], [53, 24, .6]]), r.b, null); [[29, 1], [35, 1], [41, 1], [32, -1], [38, -1], [44, -1]].forEach(([x, s]) => plate(L, R([[x + 5, 24 + s], [x - 3, 24 + s * 6], [x + 0, 24 + s]]), r.b, null, s < 0 ? .8 : .5, null, 0)); }); lash(g, R([[20, 24, 2.8], [26, 24, 2.8]]), r.c);
  });

  add('spear', { s: '#1c2438 #3a4864 #64768e #9cb0c0 #e8f2f6', b: '#4a2a22 #6e4129 #97603a #be8850 #dfb374', f: '#c22a18 #ff8a5a' }, (g, t, r) => {
    const a = .05 * wave(t), R = p => rot(p, a, 24, 46); limb(g, R([[24, 50, 1.9], [24.6, 30, 1.7], [24, 14, 1.8]]), r.b, OUT, k => frac(k * 7) < .1 ? -.24 : undefined); group(g, OUT, L => { const T = [24, -1], A = [17, 9], B = [21, 18], C = [27, 18], D = [31, 9], m = [24, 11]; [[T, A, m, .8], [A, B, m, .62], [T, m, D, .4], [D, m, C, .24], [B, C, m, .44]].forEach(([a1, b, c, v]) => plate(L, R([a1, b, c]), r.s, null, v, (x, y) => Math.abs(y - (t * 40 - 10)) < 1.6 ? .3 : undefined, .1)); }); lash(g, R([[24, 16.6, 3], [24, 22, 2.8]]), M.leather);
    [[-1, 0], [1, .3]].forEach(([s, p]) => { const [[x, y]] = R([[24 + s * 2.4, 22]]); limb(g, [[x, y, 1], [x + s * 3, y + 6, 1.8], [x + s * (3 + 2 * wave(t, p)), y + 12, .6]], r.f, OUT); });
  });

  add('knife', { s: '#1c2438 #3a4864 #64768e #9cb0c0 #e8f2f6', h: '#4a2412 #84451c #bc7430 #e8a850', a: '#6a2408 #b8500e #f08a1c #ffc04a' }, (g, t, r) => {
    const R = p => rot(p, .72), sw = t * 70 - 16; plate(g, R([[20, 24], [19, 10], [22, 0], [28, -4], [30, 8], [29, 24]]), r.s, OUT, .5, (x, y) => { const [[u, v]] = rot([[x, y]], -.72), e = 30 - Math.abs(v - 10) * .05 - u; return (u < 23.5 ? -.16 : .08) + (e < 2.6 ? (frac(v / 3.6) < .35 ? -.1 : .3) : 0) + (Math.abs(v - (26 - sw * .8)) < 1.8 ? .26 : 0); }, .12);
    limb(g, R([[24.6, 25, 4.4], [24, 35, 3.8], [25, 47, 4.4]]), r.h, OUT, k => frac(k * 7) < .3 ? -.24 : undefined); limb(g, R([[20.4, 24, 2.4], [29, 24, 2.4]]), r.a, OUT); limb(g, R([[21.6, 26, 1.4], [21.4, 29.6, 1.6]]), r.a, null); sparkle(g, ...R([[27, -1]])[0], 5 * blink(t, .05, .25), 0xffffff, r.s[3]);
  });

  add('scraper', { o: '#0d0a16 #241a40 #46307a #7a58bc #b89cf0 #ffffff', h: '#8a5a3a #c08a5a #e8bc8c #fbe0bc' }, (g, t, r) => {
    const u = .5 + .5 * wave(t), dx = -7 + 14 * u; raw(g, (x, y) => { const e = Math.hypot((x - 24) / 22.5, (y - 36) / 9) + .06 * Math.sin(Math.atan2(y - 36, x - 24) * 7); if (e > 1) return null; return e > .9 ? r.h[0] : Math.abs(y - 36 - 1.2 * Math.sin(x)) < 4 && x < 20 + dx ? r.h[3] : r.h[noise(x * .5, y, 3) > .55 ? 2 : 1]; }, OUT);
    const P = [[17, 34], [13, 24], [16, 12], [24, 5], [32, 10], [36, 22], [33, 33], [25, 37]].map(([x, y]) => [x + dx, y - 1]), c = [24 + dx, 19]; group(g, 0x7a58bc, L => { P.forEach((p, i) => plate(L, [p, P[(i + 1) % 8], c], r.o, null, [.55, .7, .8, .4, .22, .3, .5, .66][i], (x, y) => (frac(Math.hypot(x - p[0], y - p[1]) / 6) < .16 ? .18 : 0) + (Math.abs(x - dx + (y - 20) * .5 - 24 - 14 * wave(t, .2)) < 1.6 ? .22 : 0), .1)); [[17, 33], [20, 35], [23, 36.5], [27, 36], [31, 34]].forEach(([x, y]) => L.disc(x + dx, y - 1, 1.3, r.o[4])); });
    motes(g, t * 2, 6, (v, i) => [22 + dx + 9 * hash(i, 2) + 6 * v, 35 - 8 * v * (1 - v) * 3], () => r.h[2]);
  });

  add('hook', { b: '#8c7a6a #c0ae94 #e6dabe #fbf5e2 #ffffff', c: '#946234 #cc9a58 #f0cc8c' }, (g, t, r) => {
    const a = .13 * wave(t), R = p => rot(p, a, 27, -4); limb(g, [[26, -3, 1.1], ...R([[27, 7, 1.1]])], r.c, OUT, k => frac(k * 4) < .4 ? -.2 : undefined); const P = [[28, 11, 2.6], [29, 22, 2.9], [28.4, 31, 3.2], [23, 38, 3.4], [15, 37, 3.1], [11, 30, 2.6], [12, 21, 1]]; limb(g, R(P), r.b, OUT, k => frac(k * 7) < .1 ? -.12 : undefined); plate(g, R([[11.6, 20], [10, 30], [18, 29]]), r.b, OUT, .6); limb(g, R([[11, 31, 2.4], [12, 21, .8]]), r.b, null); lash(g, R([[26, 8, 1.6], [30, 12, 1.6]]), r.c); lash(g, R([[30, 8, 1.6], [26, 12, 1.6]]), r.c); sparkle(g, ...R([[12, 19]])[0], 4 * blink(t, .3, .25), 0xffffff, r.b[3]);
  });

  add('needle', { b: '#8c7a6a #c0ae94 #e6dabe #fbf5e2 #ffffff', c: '#b01e2c #ec3a3a #ff9a80' }, (g, t, r) => {
    const R = p => rot(p, -.78); const th = f => limb(g, [...Array(26)].map((_, i) => { const k = i / 25, [[x, y]] = R([[4, 24]]); return f ? [x + 2 + 30 * k, y + 1 - 9 * Math.sin(k * Math.PI * 2.1) * (1 - k * .2) + 1.4 * Math.sin(TAU * (t - k)) * k + 1.5 * k, 1.1] : null; }), r.c, OUT, (k, q) => frac(k * 20 - q * .4) < .35 ? -.18 : undefined); th(true);
    limb(g, R([[1, 24, 2.6], [6, 24, 2.8], [16, 24, 2.3], [54, 24, .7]]), r.b, OUT, (k, q) => k < .22 && k > .07 && Math.abs(q) < .42 ? 0x1a1426 : undefined); const [[ex, ey]] = R([[5, 24]]); limb(g, [[ex - 1, ey + 3, 1], [ex, ey, 1], [ex + 3, ey + 2, 1.1]], r.c, null); sparkle(g, ...R([[50, 24]])[0], 5 * blink(t, .5, .3), 0xffffff, r.b[3]);
  });

  /* ================= CLOTH AND CORD ================= */

  const drape = (g, x, y, w, h, t, shade, out = OUT, amp = 1.6) => raw(g, (px, py) => { const u = (px - x) / w; if (u < 0 || u > 1) return null; const d = amp * Math.sin(TAU * (u * 1.3 - t)), v = (py - y - d) / h; if (v < 0 || v > 1) return null; return shade(u, v, -amp * .11 * Math.cos(TAU * (u * 1.3 - t)), px, py); }, out);
  add('blanket', { a: '#6a2420 #a03c2c #d06a40 #f0a06a #ffd0a0', b: '#c8b090 #f4e4c4', c: '#2a4a6a #4a7ca0' }, (g, t, r) => {
    const br = 1 + .03 * wave(t); iso(g, 24, 13, 19, 17, 6, r.a, OUT, { left: (u, z) => frac(z / 2) < .5 ? -.12 : undefined }); iso(g, 24, 8 - br * .6, 19, 17, 8, r.a, OUT, { top: (u, v) => { const s = Math.floor(v / 2.1); return s === 2 || s === 5 ? r.b[1] : s === 3 || s === 4 ? (frac(u / 4) < .5 ? r.c[1] : r.b[0]) : frac((u + v) / 3) < .3 ? -.1 : undefined; }, left: (u, z) => z > 3.4 && z < 4.6 ? -.3 : z > 5.6 ? -.1 : undefined, right: (v, z) => { const s = Math.floor((17 - v) / 2.1); return z > 3.4 && z < 4.6 ? -.1 : s === 2 || s === 5 ? r.b[0] : s === 3 || s === 4 ? r.c[0] : undefined; } });
    for (let i = 0; i < 9; i++) { const x = 7.6 + i * 2.1, y = 26 + i * 1.05; g.line(x, y, x - 1 + wave(t, i * .1), y + 4, r.b[1]); } billow(g, [0, 1, 2].map(i => { const u = frac(t + i / 3); return [22 + i * 4 + 2 * wave(u), 9 - 8 * u, 1.5 * (1 - u)]; }).filter(p => p[2] > .7), [0xf0a06a, 0xffd0a0], null);
  });

  add('cloth', { c: '#9a8468 #cdb692 #ecdab8 #fdf3dc #ffffff', s: '#c88a3a' }, (g, t, r) => {
    limb(g, [[2, 7, 1.6], [46, 5, 1.5]], M.wood, OUT); drape(g, 6, 6, 36, 34, t, (u, v, l, x, y) => { const fr = v > .93; if (fr) return Math.floor(x) % 2 ? null : r.c[2]; const X = Math.floor(x), Y = Math.floor(y), over = (Math.floor(X / 2) + Math.floor(Y / 2)) % 2; return pick(r.c, clamp(.6 + l * 1.6 + (over ? .09 : -.09) - (v > .8 && v < .86 ? .24 : 0) - (u > .95 ? .15 : 0), 0, .99)); });
    [9, 20, 31, 40].forEach(x => limb(g, [[x, 5, 1.3], [x, 9, 1.3]], M.brown, OUT));
  });

  add('hide', { h: '#4a2616 #7c4726 #ac6e3e #d49c62 #f0c890', d: '#5a3420', c: '#f0cc8c' }, (g, t, r) => {
    const b = 1 + .02 * wave(t), posts = [[4, 4], [44, 4], [3, 44], [45, 44]]; posts.forEach(([x, y]) => 0); limb(g, [[5, 48, 1.7], [5, 2, 1.5]], M.wood, OUT); limb(g, [[43, 48, 1.7], [43, 2, 1.5]], M.wood, OUT); limb(g, [[2, 6, 1.5], [46, 6, 1.5]], M.wood, OUT); limb(g, [[2, 43, 1.5], [46, 43, 1.5]], M.wood, OUT);
    const edge = a => { const c = Math.cos(a), s = Math.sin(a); let R = 11.5 + 1.2 * Math.sin(a * 3 + 1); for (const [q, w, l] of [[-.72, .26, 9.5], [-2.42, .26, 9.5], [.8, .26, 9.5], [2.34, .26, 9.5], [-1.57, .3, 4], [1.57, .14, 6]]) { let d = Math.abs(a - q); d = Math.min(d, TAU - d); R += l * Math.exp(-((d / w) ** 2)); } return [c, s, R * b]; };
    for (let i = 0; i < 14; i++) { const a = -Math.PI + TAU * (i + .5) / 14, [c, s, R] = edge(a), k = Math.min(Math.abs(18 / (c || .01)), Math.abs(18 / (s || .01))); g.line(24 + c * (R - 1), 24 + s * (R - 1), 24 + c * k, 24.5 + s * k, r.c[0]); }
    raw(g, (x, y) => { const [, , R] = edge(Math.atan2(y - 24, x - 24)), d = Math.hypot(x - 24, y - 24) / R; if (d > 1) return null; return d > .88 ? r.h[4] : pick(r.h, clamp(.56 - (x - 24 + y - 24) * .007 + (Math.abs(x - 24) < 1 && y > 10 && y < 38 ? -.16 : 0) + (noise(x * .28 + 3, y * .28 + 3, 5) > .62 ? -.22 : 0) + .05 * wave(t, d), 0, .99)); }, OUT);
  });

  add('net', { c: '#6a4a2a #a87c4a #dcb478 #fbe2b4', f: '#26364e #7f9cb8 #dcebf4', w: '#2ba3cd #9fe8f0' }, (g, t, r) => {
    limb(g, [[3, 5, 1.7], [45, 5, 1.7]], M.wood, OUT); const Q = (i, j) => { const v = j / 7, u = i / 8 - .5; return [24 + u * 40 * (1 - .42 * v * v) + 1.6 * wave(t, v * .5) * v, 6 + 34 * v + 5 * v * (1 - 4 * u * u) + .8 * wave(t, i * .1)]; };
    [[20, 32, 0], [28, 36, .4], [25, 27, .7]].forEach(([x, y, p]) => { const w = wave(t * 3, p), X = x + wave(t) * 1.4; group(g, OUT, L => { egg(L, X, y, 5, 2.7, r.f, null); plate(L, [[X - 4, y], [X - 8, y - 3 + w], [X - 8, y + 3 + w]], r.f, null, .5); L.px(X + 3, y - 1, 0x140e18); }); });
    const L = new Grid(); for (let j = 0; j < 7; j++) for (let i = 0; i <= 8; i++) { if ((i + j) % 2) continue; const a = Q(i, j); if (i < 8) L.line(...a, ...Q(i + 1, j + 1), r.c[2]); if (i > 0) L.line(...a, ...Q(i - 1, j + 1), r.c[1]); } for (let j = 0; j <= 7; j++) for (let i = 0; i <= 8; i++) if ((i + j) % 2 === 0) { const [x, y] = Q(i, j); L.px(x, y, r.c[3]); L.px(x + 1, y, r.c[3]); } g.over(L); for (let i = 0; i < 8; i++) limb(g, [[...Q(i, 0), .9], [...Q(i + 1, 0), .9]], r.c, null); const e = [...Array(9)].map((_, i) => [...Q(i, 7), 1.1]); limb(g, e, r.c, OUT);
    motes(g, t * 2, 6, (u, i) => [12 + 24 * hash(i, 2), 40 + 7 * u * u], (u, i) => r.w[i % 2]);
  });

  add('rope', { c: '#5a3a1e #946234 #cc9a58 #f0cc8c #fff0c8' }, (g, t, r) => {
    const tw = (n) => (k, q) => { const z = frac(k * n - q * .5 - t); return z < .2 ? -.34 : z < .5 ? .1 : undefined; }; const ring = (cy, R, a0, a1, n) => limb(g, [...Array(15)].map((_, i) => { const a = mix(a0, a1, i / 14); return [24 + R * Math.cos(a), cy + R * .34 * Math.sin(a), 3.1]; }), r.c, OUT, tw(n));
    [37, 32, 27].forEach((y, i) => { ring(y, 17 - i * .8, Math.PI, TAU, 9); }); [37, 32, 27].forEach((y, i) => ring(y, 17 - i * .8, 0, Math.PI, 9)); limb(g, [[14, 24, 3], [15, 15, 2.9], [23, 8, 2.9], [32, 11, 2.9], [31, 19, 2.8], [23, 21, 2.7], [18, 16 + wave(t) * .6, 2.6]], r.c, OUT, tw(9)); for (let i = -2; i <= 2; i++) g.line(17, 15 + wave(t) * .6, ...at(17, 15 + wave(t) * .6, 6, -2.4 + i * .3), r.c[2 + (i & 1)]);
  });

  add('fishing-line', { c: '#97603a #dfb374', l: '#e8f4ff', w: '#10336f #155092 #1b76b4 #2ba3cd #63d1dc #c6f6f2', s: '#6e4129 #b87a44 #e8b478', f: '#d8344a #ffffff' }, (g, t, r) => {
    const bob = 1.4 * wave(t * 2), k = blink(t, .55, .3); limb(g, [[8, 14, 2.4], [9, 3, 2]], r.s, OUT); limb(g, [[8, 14, 2.4], [9, 24, 2]], r.s, OUT); limb(g, [[4, 13.6, 5.6], [14, 13.6, 5.6]].map(([x, y, w]) => [x + 0, y, w]), r.c, OUT, k2 => frac(k2 * 7 + t) < .4 ? -.24 : undefined);
    const P = [...Array(15)].map((_, i) => { const u = i / 14; return [18 + 16 * u, 13 + 15 * u * u + 6 * Math.sin(Math.PI * u) * (.7 + .3 * wave(t)) + (bob + 3 * k) * u]; }); P.forEach((p, i) => i && g.line(...P[i - 1], ...p, r.l[0])); sea(g, 30, t, { rm: r.w, amp: .9 }); g.line(34, 31 + bob, 35, 41 + bob, r.l[0], 150); ball(g, 34, 29.6 + bob + 3 * k, 3, [r.f[0], r.f[0], 0xff8a80], OUT); g.line(32, 30.6 + bob + 3 * k, 36, 30.6 + bob + 3 * k, r.f[1]);
    raw(g, (x, y) => { const e = Math.hypot((x - 34) / (5 + 8 * frac(t * 2)), (y - 32.4) / (1.4 + 2 * frac(t * 2))); return Math.abs(e - 1) < .16 && y > 31 ? r.w[5] : null; }, null); g.disc(35, 42 + bob, 1.4, 0x3b425a);
  });

  add('fish-trap', { b: '#5a3216 #8e5626 #c48a42 #ecbe74 #ffe6ae', w: '#10336f #155092 #1b76b4 #2ba3cd #63d1dc #c6f6f2', f: '#a8321e #fb8f2a #ffd890' }, (g, t, r) => {
    raw(g, (x, y) => { const e = Math.hypot((x - 24) / 23, (y - 25) / 20); return e > 1 ? null : frac((x + 3 * Math.sin(y * .5)) / 13 - t) < .16 && hash(Math.floor(y / 3), 4) > .4 ? r.w[4] : r.w[e > .88 ? 1 : 2]; }, OUT);
    const R = y => { const k = (y - 9) / 31; return k; }; void R; raw(g, (x, y) => { const k = (x - 12) / 33; if (k < 0 || k > 1) return null; const H = 13 * Math.pow(1 - k * .82, 1.1) + 1, c = 25 + 0 * k, d = (y - c) / H; if (Math.abs(d) > 1) return null; const rib = frac(k * 8) < .2, st = frac((d + 1) * 3.6 * 1.01) < .24; if (rib || st || Math.abs(d) > .88) return pick(r.b, clamp(.62 - d * .34 + (rib ? .08 : 0), 0, .99)); return null; }, OUT);
    egg(g, 12, 25, 4.8, 14, r.b, OUT, (u, v) => { const d = Math.hypot(u, v); return d < .34 ? 0x0a1830 : d < .84 ? (frac(Math.atan2(v, u) / TAU * 12) < .34 ? undefined : r.w[0]) : .1; });
    const fish = (x, y, w) => group(g, OUT, L => { egg(L, x, y, 4, 2.2, r.f, null); plate(L, [[x - 3, y], [x - 7, y - 3 + w], [x - 7, y + 3 + w]], r.f, null, .4); L.px(x + 2, y - 1, 0x140e18); }); fish(25 + 1.6 * wave(t), 24 + .8 * wave(t * 2), wave(t * 3)); const u = t; if (u < .72) fish(-4 + 20 * u / .72, 26, wave(t * 4)); limb(g, [[45, 25, 1.2], [47, 14, 1], [46, 5, .9]], M.leather, OUT);
  }, .4);

  add('raft', { b: '#4a2a22 #6e4129 #97603a #be8850 #dfb374 #f4d8a4', c: '#cc9a58 #fff0c8', w: '#10336f #155092 #1b76b4 #2ba3cd #63d1dc #c6f6f2' }, (g, t, r) => {
    const a = .05 * wave(t), y = 1.2 * wave(t, .2); sea(g, 27, t, { rm: r.w, amp: 1.4 }); const R = p => rot(p, a, 24, 30).map(([x, v, ...z]) => [x, v + y, ...z]);
    for (let i = 0; i < 6; i++) { const o = i * 3.7, x = 13 - i * 1.7; limb(g, R([[x, 19 + o, 2.7], [x + 27, 19 + o - 1, 2.7]]), r.b, OUT, (k) => frac(k * 5 + i * .37) < .1 ? -.2 : undefined); const [[ex, ey]] = R([[x + 27.6, 18 + o]]); egg(g, ex, ey, 1.9, 2.8, r.b, OUT, (u, v) => frac(Math.hypot(u, v) * 1.8) < .4 ? .1 : .34); }
    [18, 35].forEach(x => lash(g, R([[x, 16, 1.5], [x - 8, 38.6, 1.5]]), r.c)); limb(g, R([[10, 40, 1.2], [38, 5, 1.2]]).slice(), M.wood, OUT); sea(g, 39.5, t, { rm: r.w, amp: 1, p: .4 });
  });

  add('sandals', { b: '#5a3216 #8e5626 #c48a42 #ecbe74 #ffe0a4', c: '#5a2a1c #a8602e #e8a860' }, (g, t, r) => {
    const one = (cx, cy, a, m, p) => { const lift = Math.max(0, wave(t, p)), y = cy - 3.4 * lift, U = (x, v) => { const [[u, w]] = rot([[x, v]], -a, cx, y); return [(u - cx) * m, w - y]; }; raw(g, (px, py) => { const e = Math.hypot((px - cx) / 9, (py - cy - 1) / 19); return lift > .15 && e < 1 && (Math.floor(px) + Math.floor(py)) % 2 ? 0x0a0916 : null; }, null);
      raw(g, (px, py) => { const [u, v] = U(px, py), k = (v + 19) / 38; if (k < 0 || k > 1) return null; const w = 5 + 3.6 * Math.exp(-(((k - .26) / .24) ** 2)) + 1.4 * Math.exp(-(((k - .84) / .16) ** 2)) - 2.4 * Math.exp(-((k / .07) ** 2)), c = -1.4 * Math.sin(k * 3) + .8; if (Math.abs(u - c) > w) return null; if (Math.abs(u - c) > w - 1.3) return r.b[1]; const j = Math.floor(v / 2.4); return pick(r.b, clamp(.6 - u * .015 + ((Math.floor(u / 2.4 + 20) + j + 40) % 2 ? .1 : -.12), 0, .99)); }, OUT);
      const Q = p2 => rot(p2.map(([u, v, w]) => [cx + u * m, y + v, w]), a, cx, y); limb(g, Q([[-1, -11, 1.3], [-5, -3, 1.3], [-6.4, 3, 1.3]]), r.c, OUT); limb(g, Q([[-1, -11, 1.3], [5, -4, 1.3], [5.4, 3, 1.3]]), r.c, OUT); limb(g, Q([[-6, 5, 1.2], [0, 3, 1.4], [5, 5, 1.2]]), r.c, OUT); limb(g, Q([[-5.6, 9, 1.2], [0, 13, 1.2], [5, 9, 1.2]]), r.c, OUT); };
    one(13, 25, -.12, 1, 0); one(35, 24, .12, -1, .5);
  });

  add('snare', { c: '#6a4a2a #a87c4a #dcb478 #fbe2b4', b: '#4e3329 #6d4a35 #8d6646 #ad865d', l: '#1d6640 #379447 #6bc04a', g: '#1f5a3a #38864a #6fb84c #b4dc6a', d: '#6e4734 #916446' }, (g, t, r) => {
    mass(g, 3, 45, x => 40 + 2.4 * ((x - 24) / 21) ** 2, 46, r.g, OUT, 3); raw(g, (x, y) => Math.abs(y - 43 - (x - 24) * .03) < 1.5 && x > 4 && x < 44 ? r.d[(Math.floor(x) + Math.floor(y)) % 3 ? 1 : 0] : null, null);
    const s = 1 + .1 * wave(t), b = 1.4 * wave(t); limb(g, [[7, 42, 2.4], [7, 24, 2], [12, 10, 1.6], [22 + b * .4, 5 + b * .4, 1.2], [29, 10 + b, .8]], r.b, OUT); leaf(g, 9, 18, -2.6, 8, 2.8, r.l, OUT, 1); leaf(g, 17, 7, -1.1, 8, 2.8, r.l, OUT, 1); limb(g, [[41, 43, 1.8], [40, 30, 1.6]], r.b, OUT); limb(g, [[40, 31, 1.3], [33, 28, 1.2]], r.b, OUT);
    const tw = k => frac(k * 14) < .4 ? -.22 : undefined; limb(g, [[29, 10 + b, 1.1], [29, 21, 1.1]], r.c, OUT, k => frac(k * 5) < .4 ? -.22 : undefined); limb(g, [...Array(21)].map((_, i) => { const a = -Math.PI / 2 + TAU * i / 20; return [28 + 9.4 * s * Math.cos(a), 31 + 9.6 * Math.sin(a), 1.2]; }), r.c, OUT, tw); lash(g, [[29, 19, 1.9], [28.4, 23, 2]], r.c); tuft(g, 15, 42, t, r.g, 4, 7); tuft(g, 36, 44, t + .4, r.g, 3, 4);
  });

  add('necklace', { c: '#946234 #dcb478', a: '#8a76b0 #bca8d4 #ecdcf0 #ffffff', b: '#0d4a5a #1a9a9c #5ee0c8 #d8fff0', d: '#8a2e12 #e06a26 #ffb45a #ffe8b8' }, (g, t, r) => {
    const s = .8 * wave(t), Q = u => { const x = -1 + 2 * u; return [24 + 21 * x * (1 - .3 * Math.pow(Math.abs(x), 3)) + s * (1 - x * x), 5 + 29 * Math.pow(1 - x * x, .62)]; }; limb(g, [...Array(25)].map((_, i) => [...Q(i / 24), .9]), r.c, OUT); limb(g, [[...Q(.01), .9], [20, 3, .9], [27, 5, .9], [...Q(.99), .9]], r.c, OUT);
    const N = 15; for (let i = 0; i < N; i++) { const u = .07 + .86 * i / (N - 1), [x, y] = Q(u), m = Math.abs(i - 7); if (m === 0) continue; const R = 3.7 - m * .24; ball(g, x, y, R, [r.a, r.b, r.a, r.d][m % 4], OUT); if (blink(t, u, .16) > .4) g.px(x - 1, y - 1, 0xffffff); }
    const [x, y] = Q(.5); plate(g, [[x - 4, y - 1], [x + 4, y - 1], [x + 3, y + 8], [x, y + 13], [x - 3, y + 8]], M.bone, OUT, .7); g.px(x - .5, y + 1, 0x3a2a2a); [4, 6.5].forEach(d => g.line(x - 2, y + d, x + 1, y + d, M.bone[0]));
  });

  /* ================= VESSELS, FOOD, SOUND ================= */

  add('dye', { d: '#4a0e4c #8a1e7c #c83ca8 #f478cc #ffc0e4', p: '#5a2a1c #8e4a2c #c07244 #e4a270 #fbd0a4', c: '#d0c0a8 #fff4dc' }, (g, t, r) => {
    const dip = 3.4 * wave(t); lathe(g, 24, [[21, 17], [27, 19], [35, 16.6], [43, 10]], r.p, OUT, { ry: .26, cap: r.d, tex: (a, y) => y > 25.6 && y < 29 ? (frac(a * 11) < .5 ? -.24 : .16) : undefined, capTex: (u, v) => { const q = Math.hypot(u, v); return q > .88 ? r.p[3] : frac(q * 2.2 + Math.atan2(v, u) / TAU - t) < .3 ? r.d[3] : r.d[2]; } });
    raw(g, (x, y) => { const c = 24 + 1.4 * Math.sin(y * .3 + TAU * t), w = 7 + 1.2 * Math.sin(y * .22); if (y < 1 + dip * .4 || y > 22 || Math.abs(x - c) > w) return null; const f = Math.sin((x - c) * 1.1), wet = y > 11 + dip + 1.2 * Math.sin(x); return wet ? r.d[f > .2 ? 3 : f > -.5 ? 2 : 1] : r.c[f > -.3 ? 1 : 0]; }, OUT); raw(g, (x, y) => { const e = Math.hypot((x - 24) / 10, (y - 23) / 2.4); return e < 1 && y > 21.5 ? r.d[e > .75 ? 3 : 1] : null; }, null); motes(g, t, 4, (u, i) => [19 + i * 3, 13 + 8 * u], () => r.d[3]); limb(g, [[33, 25, 1.6], [34.4, 32 + 1.4 * wave(t, .3), 1.8]], r.d, null);
  });

  add('pottery', { p: '#6a2416 #a4462a #d87a48 #f4b080 #ffdcb8', k: '#2a1420 #4a2430', w: '#fbe8c8' }, (g, t, r) => {
    lathe(g, 24, [[40, 15], [43, 15]], M.stone, OUT, { ry: .26, tex: a => frac(a * 5 + t * 1) < .3 ? -.2 : undefined }); const s = .3 * wave(t * 2);
    lathe(g, 24, [[4, 8.4], [6, 7.4], [9, 6], [12, 7], [17, 12.6 + s], [23, 15.6 + s], [29, 14.8], [35, 10.4], [39, 7.6]], r.p, OUT, { ry: .24, cap: r.k, tex: (a, y) => { const A = a + t; if (y > 15.2 && y < 16.4 || y > 27 && y < 28.2) return r.k[1]; if (y > 17.6 && y < 26) return Math.abs(frac(A * 6) - .5) * 14 > Math.abs(y - 21.8) * 1 + 0 && Math.abs(Math.abs(frac(A * 6) - .5) * 16 - Math.abs(y - 21.8) * 1.6 - 1.4) < 1.5 ? r.w[0] : undefined; if (y > 30 && y < 32) return frac(A * 14) < .5 ? r.k[1] : undefined; return frac(y / 3 + a) < .12 ? -.08 : undefined; } });
  });

  add('mortar-and-pestle', { s: '#383a52 #5a5e78 #828799 #aeb2c0 #dcdee6', g: '#8a2a4a #d84a5a #ff9a7a' }, (g, t, r) => {
    const a = TAU * t, px = 24 + 5 * Math.cos(a), py = 22 + 1.6 * Math.sin(a); lathe(g, 24, [[22, 18], [26, 18.4], [33, 15], [38, 8], [40, 8], [42, 12]], r.s, OUT, { ry: .28, cap: r.s, tex: (u, y) => y > 26 && y < 27.6 ? -.2 : (hash(Math.floor(u * 20), Math.floor(y / 2), 3) - .5) * .18, capTex: (u, v) => Math.hypot(u, v) > .84 ? .36 : Math.hypot(u, v) > .7 ? -.1 : noise(u * 7 + 9 + Math.cos(a), v * 5 + 9, 3) > .5 ? r.g[1] : r.g[0] });
    limb(g, [[px, py + 1, 4.4], [24 + 11 + 2 * Math.cos(a), 7, 2.8], [37 + 2 * Math.cos(a), 2, 3.2]], r.s, OUT, null, .08); raw(g, (x, y) => { const e = Math.hypot((x - 24) / 15, (y - 22) / 4.2); return e < 1 && y > 23.5 && Math.abs(x - px) < 6 ? r.g[hash(Math.floor(x), Math.floor(y), 2) > .5 ? 1 : 2] : null; }, null); motes(g, t * 2, 5, (u, i) => [15 + i * 4, 20 - 9 * u * (1 - u) * 3], (u, i) => r.g[1 + i % 2]);
  });

  add('grinding-stone', { s: '#4a3a40 #6e5a58 #968078 #bea898 #e0d0bc', h: '#383a52 #5a5e78 #828799 #aeb2c0 #dcdee6', g: '#b87c1e #f0bc40 #ffe8a0', f: '#fff4d8' }, (g, t, r) => {
    const u = wave(t), P = isoP(24, 17); iso(g, 24, 13, 20, 18, 7, r.s, OUT, { top: (a, b) => { const d = Math.abs(b - 9); return d < 6 && a > 2 && a < 18.6 ? (noise(a * .8, b * .8, 3) > .6 ? r.f[0] : -.34 + d * .05) : undefined; } }); const [x, y] = P(9 + 5 * u, 9);
    limb(g, [[x - 9, y + 1.5 - 2, 4.4], [x + 9, y - 7.6 - 2, 4.4]].map(([a, b, c]) => [a, b + 2, c]), r.h, OUT, k => (hash(Math.floor(k * 7), 3) - .5) * .16); for (let i = 0; i < 12; i++) { const [a, b] = P(17 - 8 * hash(i, 2) + 1.4 * u, 4 + 10 * hash(i, 3)); g.px(a, b, r.g[1 + i % 2]); g.px(a + 1, b, r.g[i % 2]); } for (let i = 0; i < 12; i++) { const v = frac(t + i / 12), [a, b] = P(20 + 1.4 * v, 5 + 9 * hash(i, 5)); g.px(a, b + 9 * v, r.f[0]); } [[34, 39], [37, 40], [31, 41], [35, 42], [39, 41.4], [33, 43]].forEach(([a, b]) => { g.px(a, b, r.f[0]); g.px(a + 1, b, r.f[0]); });
  });

  add('meat', { m: '#6a1420 #a42a32 #d8504a #f48672 #ffbca4', f: '#e8d0b8 #fff4e4', b: '#c0ae94 #fbf5e2 #ffffff' }, (g, t, r) => {
    const a = -.62 + .04 * wave(t), R = p => rot(p, a); group(g, OUT, L => { limb(L, R([[36, 24, 2.8], [46, 24, 2.6]]), r.b, null); ball(L, ...R([[47, 21.6]])[0], 3.4, r.b, null); ball(L, ...R([[47, 26.6]])[0], 3.4, r.b, null); });
    limb(g, R([[13, 24, 13], [22, 24, 12], [31, 24, 6.4], [37, 24, 3.4]]), r.m, OUT, (k, q) => { const z = noise(k * 8 + 3, q * 2.4 + 5, 4); return Math.abs(q) > .9 ? r.f[0] : z > .72 ? r.f[1] : Math.abs(z - .5) < .035 ? r.f[0] : undefined; }); const [[cx, cy]] = R([[11, 24]]); egg(g, cx - .4, cy + .4, 7, 10.6, r.m, r.f[1], (u, v) => { const d = Math.hypot(u, v); return d > .84 ? r.f[1] : Math.hypot(u, v + .1) < .3 ? r.b[1] : noise(u * 4 + 9, v * 4 + 9, 6) > .66 ? r.f[0] : .1; }, a); sparkle(g, cx - 2, cy - 5, 3 * blink(t, .3, .3), 0xffffff, r.m[4]);
  });

  add('flute', { b: '#8c7a6a #c0ae94 #e6dabe #fbf5e2 #ffffff', n: '#3ee6c8 #ffb84a #ff7ab0' }, (g, t, r) => {
    const a = -.62, R = p => rot(p, a, 24, 28); limb(g, R([[0, 28, 4.6], [6, 28, 3.8], [40, 28, 3.6], [47, 28, 4.4]]), r.b, OUT, (k, q) => frac(k * 5) < .03 ? -.2 : undefined); [15, 22, 29, 36].forEach((x, i) => { const [[u, v]] = R([[x, 27]]), on = frac(t * 2 + i * .27) < .5; g.disc(u, v, 1.8, on ? 0x2a1a24 : M.skin[2]); if (!on) g.px(u - 1, v - 1, M.skin[3]); }); const [[ex, ey]] = R([[0, 28]]); g.disc(ex, ey, 2.4, 0x2a1a24);
    for (let i = 0; i < 3; i++) { const u = frac(t + i / 3), x = 30 + 13 * u * (i % 2 ? .3 : 1) - 8 * i * .6, y = 17 - 15 * u + 2 * wave(u * 2), c = r.n[i]; group(g, OUT, L => { L.disc(x, y + 4, 1.8, c); L.line(x + 1, y + 3, x + 1, y - 3, c); L.line(x + 2, y - 3, x + 4, y - 1, c); }); }
  });

  add('rattle', { b: '#5a3216 #8e5626 #c48a42 #ecbe74 #ffe6ae', c: '#c22a3a #f07a5a', s: '#fff0c0' }, (g, t, r) => {
    const a = .42 * wave(t * 2), R = p => rot(p, a + .35, 22, 46), [[x, y]] = R([[22, 16]]); limb(g, R([[22, 47, 2.4], [22, 27, 2]]), M.wood, OUT, k => frac(k * 6) < .3 ? -.16 : undefined); egg(g, x, y, 12, 13, r.b, OUT, (u, v) => { const j = Math.floor((v + 1) * 5), f = frac((v + 1) * 5); return f < .22 ? -.26 : Math.abs(v) < .1 ? r.c[Math.floor(u * 8 + 20) % 2] : (Math.floor(u * 6 / Math.sqrt(1.05 - v * v) + 20 + j) % 2 ? .1 : -.06); }, a + .35); lash(g, R([[22, 27, 2.8], [22, 31, 2.6]]), [r.c[0], r.c[1]]);
    const v = Math.abs(wave(t * 2, .25)); if (v < .6) [-1, 1].forEach(s => { [0, 1, 2].forEach(i => { const b = -Math.PI / 2 + s * (1 + i * .34), p = at(x, y, 16, b), q = at(x, y, 20, b); g.line(...p, ...q, r.s[0]); }); });
  });

  /* ================= MARKS, MATERIALS, SHELTER ================= */

  add('cave-painting', { k: '#5a3a2c #8a5e40 #b8865c #dcb084 #f4d4a8', o: '#5a1810 #a8341a #e0642c', b: '#1c1218', y: '#f0a83a' }, (g, t, r) => {
    const fl = .06 * wave(t * 3) + .04 * wave(t * 5, .3); raw(g, (x, y) => { const a = Math.atan2(y - 24, x - 24), R = 21.5 + 1.6 * Math.sin(a * 5 + 1) + 1.2 * Math.sin(a * 9); const d = Math.hypot(x - 24, (y - 24) * 1.06); if (d > R) return null; return pick(r.k, clamp(.66 + fl - d * .012 - (y - 24) * .006 + (noise(x * .2, y * .24, 5) - .5) * .5 + (cells(x * .1, y * .1, 7).edge < .05 ? -.25 : 0), 0, .99)); }, OUT);
    const dy = .4 * wave(t), A = (x, y) => [x, y + dy], ink = (p, c) => limb(g, p.map(([x, y, w]) => [...A(x, y), w]), [c, c], null); const leg = 1.2 * wave(t * 2);
    ink([[13, 23, 3], [20, 21.6, 3.4], [28, 19.6, 5], [33, 21, 3.8]], r.o[1]); ink([[33, 22, 4], [38, 26, 2.6]], r.o[1]); ink([[24, 17, 2], [29, 14.6, 2.6], [33, 16.4, 2]], r.o[0]); [[11.5, 25, -1], [16, 25, 1], [27, 24, -1], [32, 24, 1]].forEach(([x, y, s]) => ink([[x, y, 1.1], [x + s * leg, 34, .7]], r.o[1])); ink([[10, 23, 1], [7, 28, .7]], r.b[0]); ink([[34, 18, .9], [38, 15, .7], [38, 12, .6]], r.b[0]); for (let i = 0; i < 26; i++) { const u = i / 25; g.px(...A(9 + 25 * u, 20 - 7 * Math.sin(u * 2.2) + 1), r.b[0]); } g.px(...A(36, 23), r.y[0]);
    [[12, 38], [17, 40], [22, 38.6], [27, 40], [32, 38.4]].forEach(([x, y], i) => { g.disc(x, y, 1.3, r.o[i % 2 ? 1 : 2]); }); ink([[36, 33, .7], [40, 29, .7]], r.b[0]); ink([[34, 36, .7], [39, 32, .7]], r.b[0]);
  });

  const hand = (cx, cy, s) => (x, y) => { const X = (x - cx) / s, Y = (y - cy) / s; const seg = (ax, ay, bx, by, w) => { const dx = bx - ax, dy = by - ay, u = clamp(((X - ax) * dx + (Y - ay) * dy) / (dx * dx + dy * dy)); return Math.hypot(X - ax - dx * u, Y - ay - dy * u) - w; }; return Math.min(seg(0, 5, 0, 9, 7), seg(-5, 0, -7.5, -12, 2.1), seg(-1.6, -1, -2.4, -16.4, 2.2), seg(2, -1, 3, -15.4, 2.1), seg(5.4, 1, 8.4, -10, 1.9), seg(-5, 7, -13, 0, 2.3), seg(0, 10, 0, 20, 4.8)); };
  add('handprint', { o: '#7a2414 #b8401c #e8743a #ffa86a', k: '#4a3a40 #75605a #a08a7a #c8b49c #e8d8c0' }, (g, t, r) => {
    const h = hand(24, 25, 1), b = .5 + .5 * wave(t); raw(g, (x, y) => { const a = Math.atan2(y - 24, x - 24), R = 22 + 1.1 * Math.sin(a * 5) + .9 * Math.sin(a * 11 + 1); if (Math.hypot(x - 24, y - 24) > R) return null; const d = h(x, y); if (d < 0) return pick(r.k, clamp(.74 - (x + y - 48) * .008 + (noise(x * .3, y * .3, 5) - .5) * .3, 0, .99)); const n = noise(x * .8, y * .8, 6) + (hash(Math.floor(x), Math.floor(y), 3) - .5) * .5, s = 1.12 - d / (8.5 + 1.6 * b); if (n < s) return r.o[d < 1.4 ? 0 : d < 4 ? (n < s - .5 ? 0 : 1) : n < s - .35 ? 1 : 2]; return pick(r.k, clamp(.56 - (x + y - 48) * .008 + (noise(x * .3, y * .3, 5) - .5) * .4, 0, .99)); }, OUT);
    motes(g, t, 12, (u, i) => { const a = i * 2.4, d = 12 + 10 * u; return at(24, 24, d, a); }, (u, i) => r.o[2 + i % 2]);
  });

  add('ivory', { v: '#8c7458 #c8b088 #ecdcb8 #fdf6e0 #ffffff' }, (g, t, r) => {
    const T = (m, o) => { const P = [...Array(15)].map((_, i) => { const k = i / 14, a = 2.35 - k * 3.5; return [24 + m * (1 + 17 * Math.cos(a) * 1), 25 + o + 17.5 * Math.sin(a), 4.9 * Math.pow(1 - k, .62) + .6]; }); limb(g, P, r.v, OUT, (k, q) => (Math.abs(frac(k - t) - .5) < .04 && q < .2 ? .3 : 0) + (k < .1 ? -.24 : frac(k * 9 + q * .1) < .1 ? -.08 : 0) + (Math.abs(q - .35) < .08 ? -.1 : 0)); egg(g, P[0][0], P[0][1], 3.4, 4.6, r.v, OUT, (u, v) => { const d = Math.hypot(u, v); return d < .4 ? -.5 : frac(d * 3) < .4 ? -.1 : .1; }, m > 0 ? .7 : -.7); }; T(-1, -1); T(1, 1);
    sparkle(g, 38, 10, 4 * blink(t, .35, .25), 0xffffff, r.v[3]);
  });

  add('ochre', { o: '#5a1810 #942e18 #d05a2a #f08a4a #ffc08a', p: '#c04a20 #f07a3a', y: '#d89a2a #ffd070', s: '#565a74 #7c819a #a5aabd' }, (g, t, r) => {
    egg(g, 24, 38, 21.5, 6.4, r.s, OUT, (u, v) => Math.hypot(u, v) > .86 ? .1 : .2); raw(g, (x, y) => { const e = Math.hypot((x - 25) / 17, (y - 38) / 4.6) + .3 * (noise(x * .5, y * .7, 4) - .5); return e < .9 ? r.p[noise(x * .7, y, 2) > .55 ? 1 : 0] : null; }, null);
    const P = [[9, 34], [8, 22], [15, 12], [26, 7], [37, 13], [40, 25], [36, 35], [22, 38]], c = [22, 21]; group(g, OUT, L => P.forEach((p, i) => plate(L, [p, P[(i + 1) % 8], c], r.o, null, [.5, .74, .82, .66, .36, .2, .26, .34][i], (x, y) => { const z = frac((x * .5 + y + 2 * Math.sin(x * .3)) / 7); return z < .16 ? r.y[0] : noise(x * .5, y * .5, 6) > .7 ? -.16 : undefined; }, .1)));
    for (let i = 0; i < 14; i++) { const u = frac(t + i / 14), x = 12 + 26 * hash(i, 2); g.px(x + 2 * wave(u), 30 + 8 * u, r.o[2 + i % 3]); } [[8, 40, 2], [40, 39, 2.4]].forEach(([x, y, R]) => ball(g, x, y, R, r.o, OUT));
  });

  add('shelter', { k: '#2c2438 #4c4058 #70627a #9a8a9a #c8b8bc', h: '#4a2616 #7c4726 #ac6e3e #d49c62', f: '#f0561a #ffb03a #fff0a0', g: '#38864a #6fb84c' }, (g, t, r) => {
    const gl = .5 + .5 * wave(t * 2); mass(g, 2, 46, x => 8 + 9 * Math.pow(Math.abs(x - 21) / 24, 2) + 3 * noise(x * .3, 2, 5), 44, r.k, OUT, 8); raw(g, (x, y) => { const T = 23 + 7 * ((x - 25) / 17) ** 2 + 1.4 * Math.sin(x * .7); if (Math.abs(x - 25) > 16.5 || y < T || y > 42) return null; const d = Math.hypot(x - 31, y - 38) / (17 + 2 * gl); return d < .3 ? r.f[1] : d < .6 ? 0x9a3a1c : d < .9 ? 0x4a1f24 : 0x1a1224; }, r.k[0]); fire(g, 32, 41, 5, 12, t);
    plate(g, [[5, 20], [22, 22], [19 + .6 * wave(t), 43], [3, 43]], r.h, OUT, .5, (x, y) => frac((x + 1.4 * Math.sin(y * .3)) / 5) < .22 ? -.2 : noise(x * .4, y * .4, 3) > .68 ? .16 : undefined); limb(g, [[4, 21, 1.4], [24, 22.4, 1.3]], M.wood, OUT); limb(g, [[21, 22, 1.2], [23, 43, 1.3]], M.wood, OUT); smoke(g, 32, 22, t, { n: 4, rise: 17, dx: 3, r: 2.4 }); for (let x = 3; x < 46; x++) if (hash(x, 9) > .3) g.px(x, 43 + hash(x, 3) * 2, r.g[x % 2]);
  });

  add('tent', { h: '#5a3420 #94602f #c8924e #ecc484 #ffe8bc', p: '#6e4129 #be8850', d: '#a8341a #2a5a7a', f: '#f0561a #ffb03a #fff0a0', g: '#1f5a3a #38864a #6fb84c' }, (g, t, r) => {
    mass(g, 3, 45, x => 42 + 1.6 * ((x - 24) / 21) ** 2, 46, r.g, OUT, 3); [[-6, -9], [-2, -11], [3, -11], [7, -8]].forEach(([a, b]) => limb(g, [[24, 11, 1], [24 + a, 11 + b, .9]], r.p, OUT)); smoke(g, 25, 6, t, { n: 4, rise: 9, dx: 4, r: 1.8 }); const gl = .5 + .5 * wave(t * 2);
    raw(g, (x, y) => { const k = (y - 8) / 35; if (k < 0 || k > 1) return null; const w = 2 + 18 * k, u = (x - 24) / w; if (Math.abs(u) > 1 || (y > 41.5 && Math.abs(u) > .97)) return null; const dw = 1 + 6.6 * (y - 23) / 20; if (y > 23 && Math.abs(x - 26) < dw) return y > 40 - 9 * gl * .3 && Math.abs(x - 26) < 4 ? r.f[2] : Math.abs(x - 26) < dw * .6 ? r.f[1] : r.f[0]; const seam = Math.abs(frac((u + 1) * 2.5) - .5); if (y > 32 && y < 36) return frac(u * 5 + (y - 32) * .12) < .5 ? r.d[0] : r.h[3]; if (y > 37 && y < 38.4) return r.d[1]; return pick(r.h, clamp(.62 - u * .34 + (seam < .05 ? -.24 : 0) + (noise(x * .4, y * .4, 6) - .5) * .2, 0, .99)); }, OUT);
    plate(g, [[25, 22], [33 + .8 * wave(t), 43], [37, 43]], r.h, OUT, .34);
  });

  add('wood', { w: '#5a321c #935c30 #c98c4c #eec07c #fff0c0', b: '#33211f #4e3329 #6d4a35 #8d6646' }, (g, t, r) => {
    const end = (x, y, R, sh) => egg(g, x, y, R * .8, R, r.w, OUT, (u, v) => { const d = Math.hypot(u, v); return d > .88 ? r.b[1] : (frac(d * 3.6) < .32 ? -.16 : .2) + (Math.abs(Math.atan2(v, u) - .6) < .09 && d > .2 ? -.3 : 0) + (sh && Math.abs(d - frac(t) * 1.1) < .1 ? .2 : 0); }); const log = (x, y, x2, y2, R) => { limb(g, [[x2, y2, R], [x, y, R]], r.b, OUT, (k, q) => frac(q * 2.4 + .35 * Math.sin(k * 9)) < .24 ? -.22 : (hash(Math.floor(k * 6), Math.floor(q * 3 + 3), 3) - .5) * .16); end(x, y, R, true); };
    log(29, 36, 40, 29, 7.8); log(12, 36, 24, 29, 7.8); log(21, 22, 34, 14, 8); const f = smooth(0, .3, t) * (1 - smooth(.85, 1, t)); motes(g, t * 2, 6, (u, i) => [20 + 12 * hash(i, 2) + 5 * u, 12 - 9 * u * (1 - u) * 3 + 6 * u], () => r.w[3]); void f;
  });
})(typeof window !== 'undefined' ? window : globalThis);
