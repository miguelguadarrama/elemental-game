/* The first 20 elements of GAME_DESIGN.md, section 6, in list order.
 * Each entry: identity + recipe, the five art layers from section 10 (as notes),
 * its palette (dark -> light) and draw(g, t, ramps). */
(function (root) {
  'use strict';
  const { N, TAU, clamp, mix, smooth, frac, mod, wave, hash, noise, fbm, cells, hex, ramp, pick, Grid, inPoly, lambert, relief, puffs, smin, sparkle, blink } = root.EL;
  const E = [];
  const add = e => { e.ramps = Object.fromEntries(Object.entries(e.palette).map(([k, v]) => [k, ramp(v)])); E.push(e); };

  /* ================= TIER 0: ORIGINS ================= */

  add({
    id: 'fire', name: 'Fire', tier: 0, recipe: null,
    art: { shape: 'three flame tongues', material: 'fire', motion: 'flicker', details: 'nested heat, loose embers' },
    palette: { heat: '#5a1022 #b3202a #e8481f #fb8a1e #ffc93a #fff3b0', out: '#3a0a1c' },
    draw(g, t, r) {
      const tongues = [ // x, height, width, lean, phase, speed
        [14.5, 23, 7, -5, .30, 1, 38.5], [33.5, 26, 7.5, 5, .72, 1, 39], [24, 39, 14.5, 2, 0, 1, 43.5], [19, 30, 8, -5, .5, 1, 42]];
      const inside = (x, y, s) => tongues.some(([bx, h, w, lean, ph, sp, y0]) => {
        const H = h * s * (1 + .07 * wave(t * 2, ph)), W = w * (s * .85 + .15) * (s < 1 ? .94 : 1);
        const v = (y0 - (1 - s) * 5 - y) / H; if (v < 0 || v > 1) return false;
        const prof = v < .27 ? Math.sqrt(1 - ((.27 - v) / .27) ** 2) : (k => Math.pow(1 - k, 1.5) * (1 + 1.15 * k))((v - .27) / .73);
        const cx = mix(bx, 24, (1 - s) * .45) + lean * v * v + 3.6 * v * Math.sin(TAU * (t * sp + ph - v * 1.05));
        return Math.abs(x - cx) < W * prof;
      });
      const levels = [[1, 1], [.86, 2], [.68, 3], [.49, 4], [.29, 5]];
      g.paint((x, y) => { let c = null; for (const [s, i] of levels) if (inside(x, y, s)) c = r.heat[i]; return c; });
      g.tidy().outline(r.out[0]);
      for (let i = 0; i < 6; i++) {                                 // embers
        const u = frac(t + i / 6 + hash(i) * .1), x = 9 + hash(i, 3) * 30 + 2.5 * wave(u, hash(i, 5)), y = 27 - u * 25;
        if (u < .82) { g.px(x, y, r.heat[u < .3 ? 5 : u < .6 ? 4 : 2]); if (u < .35) g.px(x, y + 1, r.heat[3]); }
      }
    }
  });

  add({
    id: 'water', name: 'Water', tier: 0, recipe: null,
    art: { shape: 'drop', material: 'liquid', motion: 'wobble', details: 'window glint, light pooled in the belly' },
    palette: { w: '#123a7c #1a5cb0 #2284d8 #38aef0 #74d8fa #c4f5ff', out: '#0c2456', hi: '#ffffff' },
    draw(g, t, r) {
      const R = 14.6 + .45 * wave(t), yc = 29.2 + .3 * wave(t), tip = 3.5 - .8 * wave(t), sway = 1.5 * wave(t, .2);
      const half = y => y < tip || y > yc + R ? 0 : y < yc ? R * Math.sin(Math.PI / 2 * Math.pow((y - tip) / (yc - tip), 1.42)) : Math.sqrt(R * R - (y - yc) ** 2);
      const cx = y => 24 + sway * (y < yc ? ((yc - y) / (yc - tip)) ** 2 : 0);
      g.paint((x, y) => {
        const w = half(y), dx = x - cx(y); if (Math.abs(dx) >= w) return null;
        const nx = dx / w, ny = y > yc ? (y - yc) / R : (y - yc) / (yc - tip) * .75;
        const edge = Math.hypot(nx, y > yc ? ny : 0);
        let v = .43 + .22 * nx + .30 * ny;                          // light passes through and pools low right
        const cres = Math.hypot(x - 20.5, y - 25.5);                // caustic crescent
        if (cres > 13.2 && edge < .93) v += .24 + .05 * wave(t, x * .03);
        if (edge > .93) v -= .2;
        v += .05 * Math.sin(TAU * (y / 13 - t) + x * .22);
        return pick(r.w, clamp(v, 0, .99));
      });
      g.tidy().outline(r.out[0]);
      const h = [[15, 23], [14, 24], [15, 24], [16, 22], [13, 25], [14, 25], [13, 26], [14, 26], [13, 27], [14, 27], [13, 28], [16, 23], [17, 21], [17, 22], [18, 20]];
      h.forEach(([x, y]) => g.px(x, y, r.hi[0]));
      g.px(14, 31, r.hi[0]); g.px(14, 32, r.w[5]); g.px(15, 32, r.w[5]);
      const b = frac(t + .2), by = 38 - b * 14;                     // one rising bubble
      if (b < .85) { g.px(27, by, r.w[5]); g.px(28, by, r.w[4]); g.px(27, by + 1, r.w[4]); }
    }
  });

  add({
    id: 'earth', name: 'Earth', tier: 0, recipe: null,
    art: { shape: 'floating chunk of ground', material: 'layered rock and dirt', motion: 'hover', details: 'strata, falling crumbs' },
    palette: { side: '#2e1a1c #4a2a22 #6d3f29 #94592f #ba7a3c #d9a157', top: '#8a5a30 #b27f42 #d2a55c #ecca84', out: '#1f1015' },
    draw(g, t, r) {
      const b = Math.round(1.2 * wave(t)), top = 14 + b;
      const rim = x => 5.2 * Math.sqrt(Math.max(0, 1 - ((x - 24) / 20.5) ** 2));
      const depth = x => { const u = Math.abs(x - 23) / 20.5; return 27 * Math.pow(Math.max(0, 1 - u), .72) + 5 * (hash(Math.floor(x / 3), 4) - .55) * (u < .92 ? 1 : 0); };
      g.paint((x, y, ix) => {                                       // sides
        const d = y - (top + rim(x)); if (Math.abs(x - 24) > 20.5 || d < 0 || d > depth(x)) return null;
        const bend = d + 2.4 * noise(x * .16, 1, 5) + .12 * (x - 24), band = Math.floor(bend / 4.6);
        const col = Math.floor((x + 1.5 * noise(y * .3, 2, 8)) / 5), facet = hash(col, band, 21) - .5;
        let v = .66 - .019 * (x - 6) - d * .009 + facet * .2 + (hash(band, 9) - .5) * .26;
        if (frac(bend / 4.6) < .2) v -= .15;
        if (d < 1.2) v += .16;
        return pick(r.side, clamp(v, 0, .99));
      });
      g.paint((x, y) => {                                           // top face
        const e = ((x - 24) / 20.5) ** 2 + ((y - top) / 5.4) ** 2; if (e > 1) return null;
        let v = .6 + .5 * (fbm(x * .22, (y - top) * .5, 3) - .5) - (x - 24) * .006;
        if (e > .82 && y < top) v += .16;
        return pick(r.top, clamp(v, 0, .99));
      });
      g.tidy();
      [[15, 0], [30, -2], [34, 2], [22, 3]].forEach(([x, y]) => { g.px(x, top + y, r.top[3]); g.px(x + 1, top + y, r.top[3]); g.px(x, top + y + 1, r.side[2]); g.px(x + 1, top + y + 1, r.side[2]); });
      g.outline(r.out[0]);
      const rocks = new Grid();                                     // satellites
      [[7, 34, 2.2, .1], [41, 32, 2.7, .45], [35, 41, 1.6, .7]].forEach(([x, y, R, p]) => {
        const yy = y + 1.5 * wave(t, p);
        rocks.paint((a, c) => Math.abs(a - x) + Math.abs(c - yy) * .9 + Math.max(Math.abs(a - x), Math.abs(c - yy)) * .5 < R * 1.35 ? (a - x + c - yy < -.6 ? r.side[4] : a - x + c - yy < 1.4 ? r.side[3] : r.side[1]) : null);
      });
      rocks.outline(r.out[0]); g.over(rocks);
      for (let i = 0; i < 3; i++) { const u = frac(t + i / 3); if (u < .7) g.px(15 + i * 7, 38 + u * 12 - i % 2 * 2, r.side[3]); }
    }
  });

  add({
    id: 'air', name: 'Air', tier: 0, recipe: null,
    art: { shape: 'three-armed whirl', material: 'pale vapour', motion: 'slow spin', details: 'motes carried round' },
    palette: { a: '#5b8fc4 #86bbe2 #b4dff5 #dcf5fd #ffffff', out: '#34588f' },
    draw(g, t, r) {
      g.paint((x, y) => {
        const dx = x - 24, dy = y - 24, d = Math.hypot(dx, dy); if (d > 21.5 || d < 1) return null;
        const u = frac((Math.atan2(dy, dx) / TAU - t / 3) * 3 + 1.45 * Math.log(d / 3) );
        const k = d / 21.5, th = .60 * Math.pow(1 - k, .42) + .02;  // arms thin out toward the tips
        if (d < 3.4) return r.a[4];
        if (u > th) return null;
        const q = u / th;                                           // 0 = leading edge
        return r.a[q < .2 ? 1 : q < .42 ? 2 : q < .74 ? 3 : 4];
      });
      g.tidy(2).outline(r.out[0]);
      for (let i = 0; i < 6; i++) {
        const a = TAU * (i / 6 + t / 3 + hash(i % 2) * .06), d = 15 + 6 * hash(i, 2);
        const x = 24 + Math.cos(a) * d, y = 24 + Math.sin(a) * d;
        if (g.get(Math.floor(x), Math.floor(y)) < 0) g.px(x, y, r.a[3]);
      }
    }
  });

  /* ================= TIER 1 ================= */

  add({
    id: 'steam', name: 'Steam', tier: 1, recipe: ['fire', 'water'],
    art: { shape: 'rising plume', material: 'hot vapour', motion: 'billow upward', details: 'boiling pool, spat droplets' },
    palette: { s: '#8d86a8 #b3adc6 #d5d1df #f0ecef #ffffff', warm: '#c08a94 #e2aea8 #f7d3c0 #ffeedd', w: '#17508f #2784cc #5fc3f0 #c4f5ff', out: '#55507a', wo: '#102f63' },
    draw(g, t, r) {
      const pool = new Grid();
      pool.paint((x, y) => {
        const e = ((x - 24) / 15.5) ** 2 + ((y - 40.5) / 4.6) ** 2; if (e > 1) return null;
        const q = frac(Math.sqrt(e) * 2 - t);
        return e > .84 ? r.w[y < 40.5 ? 1 : 0] : q < .22 ? r.w[3] : q < .5 ? r.w[2] : r.w[1];
      }).outline(r.wo[0]);
      g.over(pool);
      const list = [], n = 20;
      for (let i = 0; i < n; i++) {
        const u = frac(t + i / n + hash(i, 1) * .03), a = hash(i, 2) * 2 - 1, spread = 1 + 11 * Math.pow(u, 1.25);
        const R = (2.4 + 5.8 * Math.pow(u, .8) * (.7 + .6 * hash(i, 3))) * (1 - smooth(.7, 1, u)) * smooth(0, .06, u);
        list.push([24 + a * spread + 2.6 * Math.sin(TAU * (u * .9 + .1)), 39.5 - 35 * u, R, hash(i, 4) * 4]);
      }
      const vap = new Grid();
      vap.paint((x, y) => {
        const p = puffs(list, x, y); if (!p) return null;
        const v = clamp(.2 + p.v * .72 - (x - 24) * .008, 0, .99);
        return pick(y + 1.2 * Math.sin(x) > 35 ? r.warm : r.s, v);
      });
      vap.tidy(2).outline(r.out[0]); g.over(vap);
      for (let i = 0; i < 4; i++) {
        const u = frac(t + i / 4), s = i % 2 ? 1 : -1, x = 24 + s * (5 + u * (7 + i * 1.5)), y = 38 - 26 * u * (1 - u) * (.7 + .2 * i);
        if (u < .9) { g.px(x, y, r.w[3]); g.px(x, y + 1, r.w[2]); }
      }
    }
  });

  add({
    id: 'lava', name: 'Lava', tier: 1, recipe: ['fire', 'earth'],
    art: { shape: 'slumped molten dome', material: 'cooling crust over glow', motion: 'creep and pulse', details: 'drifting plates, bursting bubbles' },
    palette: { hot: '#8c1420 #cf2f1c #f4661a #ffa526 #ffdd55 #fff6c0', rock: '#241420 #38202a #523038 #744646', out: '#1a0c18' },
    draw(g, t, r) {
      const dome = x => (24 + 3 * noise(x * .3, 2, 6)) * Math.pow(Math.max(0, 1 - Math.abs((x - 24) / 18) ** 1.9), .8);
      const pool = (x, y) => ((x - 24) / 21.5) ** 2 + ((y - 38) / 6.2) ** 2 + .22 * (noise(x * .25, y * .3, 3) - .5);
      g.paint((x, y) => {
        const h = dome(x), inDome = h > 0 && y > 39 - h && y < 39, e = pool(x, y);
        if (!inDome && e > 1) return null;
        const pulse = .07 * wave(t, x * .02 + y * .03);
        if (inDome) {
          const nx = (x - 24) / 18, ny = (39 - y) / 26;             // wrap the plates round the dome
          const sx = Math.asin(clamp(nx, -.99, .99)) * 1.75, sy = (1 - ny) * 3.6;
          const c = cells(sx + 7 + .25 * noise(y * .3, 1, 4), sy + 10, 11, t), edge = c.edge;
          const run = Math.min(Math.abs(x - 25 - 3.2 * Math.sin(y * .23 + .5)), y > 26 ? Math.abs(x - 14.5 - 2 * Math.sin(y * .3)) : 9);
          const stream = 1.7 + 3 * (1 - ny);                        // rivers widen on the way down
          if (run < stream) return pick(r.hot, clamp(1.05 - run / stream * .5 - .22 * ny + .16 * Math.sin(TAU * (y / 9 - t * 2) + x * .6), .2, .99));
          const gap = .045 + .15 * (1 - ny) + pulse * .5;
          if (edge > gap) {
            const lit = lambert(nx * .9, -.55 * ny - .1, .7) + (c.id - .5) * .22;
            return edge < gap + .09 ? r.rock[3] : pick(r.rock, clamp(lit * .95 - .1, 0, .8));
          }
          return pick(r.hot, clamp(1.02 - edge / gap * .62 - .18 * ny + pulse, 0, .99));
        }
        const flow = fbm(x * .16 + 2 * Math.abs(x - 24) * .02, y * .35, 9, 2);
        let v = .82 - e * .5 + (flow - .5) * .6 + pulse;
        if (y > 41.2) v -= .2;
        return pick(r.hot, clamp(v, 0, .99));
      });
      g.tidy();
      [[8, .15], [38, .55], [30, .85]].forEach(([x, p], i) => {     // bubbles swelling in the pool
        const u = frac(t - p); if (u < .55) { const R = 1 + u * 4; g.disc(x, 38.5 + i % 2, R, r.hot[3]); g.disc(x - .5, 38 + i % 2, R - 1, r.hot[4]); g.px(x - 1, 37 + i % 2, r.hot[5]); }
        else if (u < .85) { const k = (u - .55) / .3; [-1, 0, 1].forEach(s => g.px(x + s * (1 + k * 4), 36 - 9 * Math.sin(Math.PI * k) * (s ? .7 : 1), r.hot[4])); }
      });
      g.outline((x, y) => y > 40 ? r.hot[0] : r.out[0]);
    }
  });

  add({
    id: 'energy', name: 'Energy', tier: 1, recipe: ['fire', 'air'],
    art: { shape: 'star core in crossed orbits', material: 'plasma', motion: 'orbit and pulse', details: 'comet-tailed charges' },
    palette: { core: '#c22a8c #f0587e #ff9a5c #ffd65a #fff7c4 #ffffff', arc: '#3b2a86 #6a46d8 #a07cff #dccbff #ffffff', out: '#2a1458' },
    draw(g, t, r) {
      const front = new Grid(), back = new Grid();
      [[-.55, 0], [.55, .42]].forEach(([rot, ph], k) => {
        const n = 220, head = frac(t + ph);
        for (let i = 0; i < n; i++) {
          const u = i / n, a = TAU * u, ex = 21 * Math.cos(a), ey = 6.6 * Math.sin(a);
          const x = 24 + ex * Math.cos(rot) - ey * Math.sin(rot), y = 24 + ex * Math.sin(rot) + ey * Math.cos(rot);
          const lag = frac(head - u), L = Math.sin(a) > 0 ? front : back;
          const v = lag < .06 ? 3 : lag < .18 ? 2 : 1;
          const ix = Math.floor(x), iy = Math.floor(y), old = L.get(ix, iy);
          if (old < 0 || r.arc.indexOf(old) < v) L.px(ix, iy, r.arc[v]);
        }
        const a = TAU * head, ex = 21 * Math.cos(a), ey = 6.6 * Math.sin(a);
        const x = Math.floor(24 + ex * Math.cos(rot) - ey * Math.sin(rot)), y = Math.floor(24 + ex * Math.sin(rot) + ey * Math.cos(rot));
        const L = Math.sin(a) > 0 ? front : back;
        for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) L.px(x + i, y + j, i && j ? r.arc[2] : r.arc[4]);
      });
      back.outline(r.out[0]);
      const pulse = 1 + .1 * wave(t * 2), core = new Grid();
      core.paint((x, y) => {
        const dx = Math.abs(x - 24), dy = Math.abs(y - 24), d = Math.hypot(dx, dy);
        const star = Math.pow(dx, .62) + Math.pow(dy, .62);         // four long points
        const ang = Math.atan2(y - 24, x - 24), corona = 9 * pulse + 1.1 * Math.sin(ang * 7 + TAU * t) + .7 * Math.sin(ang * 5 - TAU * t * 2);
        if (d > corona && star > 6.3 * Math.pow(pulse, .6)) return null;
        const q = Math.min(d / corona, star / 6.9);
        return d < 3.6 * pulse ? r.core[5] : r.core[q < .5 ? 4 : q < .66 ? 3 : q < .82 ? 2 : q < .94 ? 1 : 0];
      }).tidy();
      core.outline(r.out[0]);
      front.outline(r.out[0]);
      g.over(back).over(core).over(front);
    }
  });

  add({
    id: 'mud', name: 'Mud', tier: 1, recipe: ['water', 'earth'],
    art: { shape: 'splat', material: 'wet, glossy', motion: 'bubble and plop', details: 'flung blobs, sky glints' },
    palette: { m: '#2b1a18 #44291f #5f3b28 #7d5234 #9c6c45 #c49a6c', gl: '#e8d6b8 #ffffff', out: '#1c0f10' },
    draw(g, t, r) {
      const lobes = a => 1 + .10 * Math.sin(a * 6 + .4) + .06 * Math.sin(a * 4 + 2.6) + .03 * Math.sin(a * 2 + TAU * t);
      const flat = (x, y, cy) => { const dx = (x - 24) / 19, dy = (y - cy) / 10.5; return Math.hypot(dx, dy) / lobes(Math.atan2(dy, dx)); };
      const bub = [[16, 29, 6.8, 0], [32.5, 31, 5.4, .4], [26, 25, 4.2, .7]].map(([x, y, R, p]) => { const u = frac(t + p); return [x, y, u < .78 ? R * Math.pow(u / .78, .55) : 0, u]; });
      g.paint((x, y) => {
        const e = flat(x, y, 30.5);
        if (e >= 1) return flat(x, y, 34) < 1 ? r.m[flat(x, y, 32.4) < 1 ? 1 : 0] : null;      // thick front lip
        const lit = (x - 24) * .5 + (y - 30.5);
        if (e > .87) return r.m[lit < -5 ? 5 : lit < 3 ? 4 : 3];    // wet raised edge
        if (e > .74) return r.m[lit < 0 ? 2 : 3];
        const swirl = frac(e * 2.1 + Math.atan2((y - 30.5) * 1.8, x - 24) / TAU - t);            // lazy stir
        let k = swirl < .22 ? 3 : 2;
        for (const b of bub) if (!b[2]) { const d = Math.hypot(x - b[0], (y - b[1]) * 1.8), w = (b[3] - .78) * 42; if (Math.abs(d - w) < 1) k = 4; else if (d < w) k = 1; }
        return r.m[k];
      });
      for (const [bx, by, R] of bub) {                              // domes sitting on the surface
        if (R < 1.2) continue;
        g.paint((x, y) => {
          const nx = (x - bx) / R, ny = (y - by) / (y < by ? R : R * .45), d = nx * nx + ny * ny; if (d > 1) return null;
          if (d > .74 && (nx > .1 || ny > 0)) return r.m[1];
          return pick(r.m, clamp(.22 + lambert(nx, y < by ? ny : 0, Math.sqrt(1 - d)) * .72, 0, .99));
        });
      }
      [[6, 18, 2.2, 2], [41, 16, 2.7, 3], [33, 11, 1.7, 1], [13, 12, 1.5, 1]].forEach(([x, y, R, tail], i) => {
        const yy = y + 1.4 * wave(t, i * .23);                      // flung drops, tails pointing at the splat
        g.disc(x, yy, R, r.m[2]); for (let j = 0; j < tail; j++) g.px(x + (x < 24 ? 1 : -1) * j * .6 - .5, yy + R + j, r.m[2]);
        g.disc(x - .5, yy - .5, R - 1, r.m[4]);
      });
      g.tidy().outline(r.out[0]);
      bub.forEach(([x, y, R]) => { if (R > 2.8) { const a = x - R * .45, b = y - R * .5; g.px(a, b, r.gl[1]); g.px(a + 1, b, r.gl[1]); g.px(a, b + 1, r.gl[1]); g.px(a - 1, b + 2, r.gl[0]); } });
      [[10, 24, 4], [21, 37, 6], [24, 38, 5], [39, 27, 2]].forEach(([x, y, w]) => { for (let i = 0; i < w; i++) g.px(x + i, y, r.gl[0]); });
    }
  });

  add({
    id: 'mist', name: 'Mist', tier: 1, recipe: ['water', 'air'],
    art: { shape: 'stacked drifting bands', material: 'thin vapour', motion: 'slide past each other', details: 'see-through edges, fine droplets' },
    palette: { m: '#6f8fae #94b4c9 #b9d3dd #dcecee #f6fdfb', out: '#466585' },
    draw(g, t, r) {
      const bands = [[26, 9, 11, 2.3, 0], [19, 16, 15, 2.9, .35], [28, 23.5, 17, 3.3, .7], [21, 31.5, 18.5, 3.4, .15], [27, 39.5, 14, 2.8, .55]];
      const at = (x, y, grow) => {
        for (let i = 0; i < bands.length; i++) {
          const [bx, by, w, h, p] = bands[i], cx = bx + 2.6 * wave(t, p), u = (x - cx) / (w + grow);
          if (Math.abs(u) >= 1) continue;
          const y0 = by + .9 * Math.sin(TAU * (x / 24 - t + p)), hh = (h + grow * .6) * Math.pow(1 - u * u, .38) + .5 * Math.sin(x * .5 + i * 2);
          const q = (y - y0) / hh; if (Math.abs(q) < 1) return { q, u, i };
        }
      };
      g.paint((x, y, ix, iy) => { const b = at(x, y, 3.5); return b && !at(x, y, 0) && (ix + iy) % 2 === 0 ? r.m[1] : null; }, 110);
      const solid = new Grid();
      solid.paint((x, y) => { const b = at(x, y, 0); return b ? pick(r.m, clamp(.74 - b.q * .42 - Math.abs(b.u) * .12 - b.u * .06, 0, .99)) : null; });
      solid.tidy().outline(r.out[0], 200); g.over(solid);
      for (let i = 0; i < 7; i++) { const x = 5 + hash(i, 7) * 38, y = 6 + hash(i, 8) * 36, b = blink(t, i / 7, .5); if (b > .35) g.px(x, y, r.m[4]); }
    }
  });

  add({
    id: 'dust', name: 'Dust', tier: 1, recipe: ['earth', 'air'],
    art: { shape: 'dust devil', material: 'loose grains', motion: 'wind upward', details: 'frayed ribbon, flung specks' },
    palette: { d: '#7a5a48 #a07d5c #c4a178 #dfc49a #f4e3c0', out: '#573c36' },
    draw(g, t, r) {
      const mid = y => 24 + 3.6 * Math.sin(TAU * (y / 44 + t)) * (y < 40 ? 1 : .6), wide = y => 2.6 + 16 * Math.pow(clamp((41 - y) / 35), 1.25);
      const ring = (x, y, back) => {                                // a ribbon wound round a leaning funnel
        let yy = y; for (let k = 0; k < 2; k++) { const u = clamp((x - mid(yy)) / wide(yy), -1, 1); yy = y - (back ? -1 : 1) * Math.sqrt(1 - u * u) * (1 + wide(yy) * .2); }
        const u = (x - mid(yy)) / wide(yy); if (Math.abs(u) > 1 || yy < 6 || yy > 41) return null;
        const turn = Math.asin(u) / TAU * (back ? -1 : 1) + (back ? .5 : 0), coil = Math.pow((41 - yy) / 35, .8) * 5;
        return { u, q: frac(coil + turn - t), k: (41 - yy) / 35 };
      };
      const G = new Grid();
      G.paint((x, y, ix, iy) => { const b = ring(x, y, true); return b && b.q < .56 ? r.d[b.q < .14 || hash(ix, iy, 2) < .1 ? 1 : 0] : null; });
      G.paint((x, y, ix, iy) => {
        const f = ring(x, y, false); if (!f || f.q > .66) return null;
        if (Math.abs(f.u) > .86 && hash(ix, iy, 3) < .4 * f.k) return null;                       // frayed edges
        const v = .98 - f.q * .75 - f.u * .24 + (hash(ix, iy, 5) < .08 ? -.22 : 0);
        return pick(r.d, clamp(v, .2, .99));
      });
      const foot = [[17, 40, 3.4, 0], [31, 40.2, 3.6, .4], [24, 40, 4.2, .7], [11.5, 41.5, 2.2, .2], [37, 41.6, 2.3, .9]].map(([x, y, R, p], i) => [x + wave(t, p), y, R + .5 * wave(t, p + .3), i > 2 ? 0 : i]);
      G.paint((x, y) => { const p = y < 43 ? puffs(foot, x, y) : null; return p ? pick(r.d, clamp(.14 + p.v * .8, 0, .99)) : null; });
      g.over(G.tidy().outline(r.out[0]));
      for (let i = 0; i < 26; i++) {                                // grains flung round the outside
        const y = 7 + 34 * hash(i, 1), a = TAU * (t + hash(i, 2)), x = mid(y) + Math.cos(a) * (wide(y) + 2 + 4 * hash(i, 3)), yy = y + 2 * Math.sin(a);
        if (Math.sin(a) < -.5 || g.get(Math.floor(x), Math.floor(yy)) >= 0) continue;
        const c = r.d[1 + (i % 4)]; g.px(x, yy, c); if (i % 4 === 0) { g.px(x + 1, yy, c); g.px(x, yy + 1, r.d[1]); g.px(x + 1, yy + 1, r.d[1]); }
      }
    }
  });

  add({
    id: 'sea', name: 'Sea', tier: 1, recipe: ['water', 'water'],
    art: { shape: 'bowl of ocean', material: 'deep water', motion: 'rolling swell', details: 'foam lines, light sinking into the dark' },
    palette: { w: '#0b1f4e #10336f #155092 #1b76b4 #2ba3cd #63d1dc #b4f2e6', foam: '#bfeeee #ffffff', out: '#081638' },
    draw(g, t, r) {
      const R = 21, cy = 22;
      const rows = [ // base y, amplitude, wavelength, direction, phase, colour step
        [14.5, 2.4, 14, -1, .1, 5], [20, 2.5, 17, -1, .55, 4], [26.5, 2.7, 20, -1, .2, 3], [33.5, 2.5, 21, -1, .7, 2]];
      const surf = ([b, A, l, dir, ph], x) => b - A * (1 - 1.7 * Math.abs(Math.sin(Math.PI * (x / l + dir * t + ph)))) ;
      g.paint((x, y) => {
        const d = Math.hypot(x - 24, y - cy); if (d > R || y < surf(rows[0], x)) return null;
        let i = 0; while (i < 3 && y >= surf(rows[i + 1], x)) i++;
        const s = y - surf(rows[i], x), crest = 1 - Math.abs(Math.sin(Math.PI * (x / rows[i][2] + rows[i][3] * t + rows[i][4])));
        if (crest > .42 && s < .6 + crest * 2) return r.foam[s < 1 || crest > .8 ? 1 : 0];
        if (s < 1) return r.w[Math.min(6, rows[i][5] + 2)];
        let k = rows[i][5]; if (s < 2.2 + crest * 2.2) k++; if (i === 3 && s > 5) k--; if (i === 3 && s > 8.5) k--;
        if (d > R - 1.4 && y > cy + 4) k = Math.max(0, k - 1);
        if (i === 3 && s > 3 && frac((x - y * .45) / 9.5 + .1) < .2 && y < 40) k++;
        return r.w[clamp(k, 0, 6)];
      });
      g.tidy().outline(r.out[0]);
      [[14, 23, .1], [33, 28, .45], [22, 34, .75]].forEach(([x, y, p]) => { const b = blink(t, p, .35); if (b > .3) { g.px(x, y, r.foam[1]); if (b > .7) { g.px(x - 1, y, r.w[6]); g.px(x + 1, y, r.w[6]); } } });
    }
  });

  add({
    id: 'wind', name: 'Wind', tier: 1, recipe: ['air', 'air'],
    art: { shape: 'three curling gusts', material: 'streaming air', motion: 'streaks race through', details: 'tapered tails, torn wisps' },
    palette: { a: '#3f8a96 #6dbcbc #a5e0d6 #dcf8ee #ffffff', out: '#22566b' },
    draw(g, t, r) {
      const gust = (x0, y0, x1, R, dir, ph) => {
        const pts = [], len = x1 - x0, total = len + R * 4.9;
        for (let s = 0; s <= total; s += .4) {
          if (s < len) { const k = s / len; pts.push([x0 + s, y0 + 1.3 * Math.sin(TAU * (s / 26 - t + ph)) * (1 - k) * Math.min(1, k * 3), s / total]); }
          else { const a = (s - len) / (R * 4.9), th = a * TAU * .86, q = R * (1 - .52 * a); pts.push([x1 + Math.sin(th) * q, y0 + dir * (-R + Math.cos(th) * q), s / total]); }
        }
        const L = new Grid();
        L.paint((x, y) => {
          let best = 9, bp = null;
          for (const p of pts) { const w = 2.35 * Math.min(1, .28 + p[2] * 2.2) * (p[2] > .8 ? 1 - (p[2] - .8) * 1.6 : 1), d = Math.hypot(x - p[0], y - p[1]) / w; if (d < best) { best = d; bp = p; } }
          if (best > 1) return null;
          const run = frac(bp[2] * 1.5 - t + ph), off = (y - bp[1]);
          let k = off < -.6 ? 3 : off < .7 ? 2 : 1;
          if (run < .3) k++;
          return r.a[k];
        });
        g.over(L.tidy().outline(r.out[0]));
      };
      gust(3, 20, 26, 6.6, 1, 0);
      gust(7, 27.5, 35, 5.2, 1, .4);
      gust(2, 34.5, 23, 4.6, -1, .75);
      for (let i = 0; i < 5; i++) {
        const u = frac(t + i / 5), x = -4 + u * 54, y = [8, 13, 43, 38, 16][i], w = 3 + 2 * (i % 3);
        for (let k = 0; k < w; k++) if (g.get(Math.floor(x + k), y) < 0) g.px(x + k, y, r.a[k > w - 3 ? 3 : 1]);
      }
    }
  });

  add({
    id: 'mountain', name: 'Mountain', tier: 1, recipe: ['earth', 'earth'],
    art: { shape: 'twin peaks', material: 'faceted rock', motion: 'cloud drifts round the summit', details: 'snowcaps, ridgelines, foothills' },
    palette: { lit: '#6a5a72 #8a7488 #ab929c #cdb6b4', dark: '#2f2a46 #403959 #554b6c #6c6080', snow: '#8fa3d0 #c3d3f0 #f4f8ff #ffffff', foot: '#3d3140 #5b4650 #7d6362', c: '#b9c4dc #e6ecf6 #ffffff', out: '#1c1830' },
    draw(g, t, r) {
      const cloud = (u, y, back) => {
        const k = Math.pow(Math.sin(Math.PI * u), .6), x = mix(7, 41, u), G = new Grid();   // forms and dissolves inside the frame
        const l = [[-6, .5, 2.6], [-2, -1, 3.8], [3, -.3, 3.2], [7, .8, 2.2]].map(([a, b, R]) => [x + a * k, y + b * k, R * k]);
        if (k < .3) return;
        G.paint((a, b) => { if (b > y + 1.8) return null; const p = puffs(l, a, b); return p ? r.c[p.v > .62 ? 2 : p.v > .3 ? 1 : 0] : null; });
        g.over(G.outline(back ? r.dark[3] : r.lit[1]));
      };
      const peak = (px, py, half, base, seed, snow) => {
        const G = new Grid(), h = base - py;
        G.paint((x, y) => {
          const d = y - py + .2; if (d < 0 || y > base) return null;
          const jag = 2.6 * (noise(d * .33, seed, 2) - .5) * Math.min(1, d / 9) ** 2 + 1.5 * (hash(Math.floor(d / 3), seed) - .5) * Math.min(1, d / 9) ** 2;
          const L = px - half * Math.pow(d / h, .97) - jag, R = px + half * Math.pow(d / h, 1) + jag;
          if (x < L || x > R) return null;
          const ridge = px + d * .10 + 4.4 * (noise(d * .19, seed + 5, 4) - .5) * Math.min(1, d / 6);
          const lit = x < ridge, away = Math.abs(x - ridge);
          const gully = noise((away - d * .62) * .30 + (lit ? 0 : 40), d * .07, seed + 9);
          const line = snow * h + 5.5 * (noise(x * .42, seed, 6) - .5) + (Math.floor(x + seed) % 5 < 2 ? 2.4 : 0) - away * .28;
          if (d < line) return r.snow[lit ? (gully > .38 ? 3 : 2) : (gully > .52 ? 1 : 0)];
          return lit ? pick(r.lit, clamp(.32 + gully * .75 - d * .006, 0, .99)) : pick(r.dark, clamp(.12 + gully * .85, 0, .99));
        });
        g.over(G.tidy().outline(r.out[0]));
      };
      const u = t;                                                  // goes behind on the way back
      cloud(1 - frac(u + .5), 23, true);
      peak(35, 14, 10.5, 42, 3, .3);
      peak(11, 21, 11, 42, 8, .2);
      peak(23, 3, 18, 43, 1, .36);
      const F = new Grid();
      F.paint((x, y) => { const e = 39.5 + 2.4 * Math.sin(x * .33 + 1) + 1.2 * Math.sin(x * .8), l = Math.abs(x - 24) < 22; return l && y > e && y < 44 ? r.foot[y < e + 1.2 ? 2 : y < e + 2.8 ? 1 : 0] : null; });
      g.over(F.outline(r.out[0]));
      cloud(u, 28, false);
    }
  });

  /* ================= TIER 2 (first seven) ================= */

  add({
    id: 'stone', name: 'Stone', tier: 2, recipe: ['lava', 'water'],
    art: { shape: 'chipped boulder', material: 'hard flat facets', motion: 'a glint crosses it', details: 'cracks, flecks, a small companion' },
    palette: { s: '#33374a #4a5064 #666e80 #868f9c #a9b1b8 #ccd2d2 #eef0ea', out: '#1d1f30' },
    draw(g, t, r) {
      const P = { a: [6, 33], b: [8, 21], c: [17, 11], d: [29, 8], e: [39, 15], f: [43, 28], h: [38, 40], i: [24, 43], j: [11, 41], k: [16, 23], l: [30, 20], m: [33, 33], n: [19, 35] };
      const faces = [['b c k', 4], ['c d l k', 5], ['d e l', 4], ['a b k n', 4], ['k l m n', 3], ['l e f m', 2], ['a n j', 1], ['n m i j', 1], ['m f h', 1], ['m h i', 0]];
      const sweep = t * 110 - 25;
      faces.forEach(([k, v]) => g.poly(k.split(' ').map(q => P[q]), (x, y, ix, iy) => {
        let s = v; const n = noise(x * .45, y * .45, 12);
        if (n > .76) s++; else if (n < .2) s--;
        if (Math.abs(x + y - sweep) < 2.2) s++;
        return r.s[clamp(s, 0, 6)];
      }));
      g.tidy(2);
      const edge = (a, b, c) => g.line(P[a][0], P[a][1], P[b][0], P[b][1], r.s[c]);
      edge('k', 'l', 6); edge('b', 'k', 6); edge('l', 'e', 5);
      [[25, 21], [24, 22], [24, 23], [25, 24], [26, 25], [26, 26], [25, 27], [27, 26], [28, 27]].forEach(([x, y]) => { g.px(x, y, r.s[1]); g.px(x + 1, y + 1, r.s[4]); });
      [[25, 21], [24, 22], [24, 23], [25, 24], [26, 25], [26, 26], [25, 27], [27, 26], [28, 27]].forEach(([x, y]) => g.px(x, y, r.s[1]));
      [[36, 24], [36, 25], [37, 26], [37, 27], [12, 29], [13, 30], [13, 31]].forEach(([x, y]) => g.px(x, y, r.s[1]));
      g.outline(r.out[0]);
      const p = new Grid();
      p.poly([[2, 41], [4, 37], [8, 36], [12, 39], [12, 43], [4, 44]], (x, y) => r.s[y < 38.5 ? 5 : x < 7 ? 4 : x < 10 ? 3 : 1]).outline(r.out[0]);
      g.over(p);
      sparkle(g, 18, 14, 3 * blink(t, .3, .22), r.s[6], r.s[5]);
    }
  });

  add({
    id: 'clay', name: 'Clay', tier: 2, recipe: ['mud', 'fire'],
    art: { shape: 'pinched lump with a thumbed hollow', material: 'soft satin', motion: 'gives under pressure', details: 'thumbprints, a pinched-off ball' },
    palette: { c: '#5e2a33 #84393a #a94f42 #c76a50 #db8a69 #ebae8b #f8d3b4', out: '#451c26' },
    draw(g, t, r) {
      const q = wave(t), cx = 23.5, my = 17.5 + .8 * q, by = 43, RX = 14.2 + .5 * q, RY = 5;
      const lip = a => 1 + .07 * Math.sin(a * 3 + .8) + .05 * Math.sin(a * 5 + 2);
      const mouth = (x, y, k) => { const dx = (x - cx) / (RX * k), dy = (y - my) / (RY * (k < 1 ? k * .86 : 1)); return Math.hypot(dx, dy) / lip(Math.atan2(dy, dx)); };
      const half = y => { const k = (y - my) / (by - my); return k < 0 || k > 1 ? 0 : (RX + 5.6 * Math.sin(Math.PI * Math.pow(k, .8)) - 2.4 * k * k) * (k > .84 ? Math.sqrt(1 - ((k - .84) / .16) ** 2 * .42) : 1) + .7 * Math.sin(y * .7 + 1); };
      const dents = [[12, 30, 3.4], [21, 32, 3.7], [30.5, 31, 3.4]];
      g.paint((x, y) => {
        const m = mouth(x, y, 1);
        if (m < 1) {                                                // rim, then the thumbed hollow
          const inn = mouth(x, y - .7, .72);
          if (inn < 1) return pick(r.c, clamp(.06 + (x - cx) * .014 + (y - my) * .055 + .1, 0, .6));
          return r.c[(x - cx) * .5 + (y - my) < 3.5 ? 6 : 5];
        }
        const w = half(y), nx = (x - cx) / w; if (y < my || Math.abs(nx) >= 1) return null;
        const ny = (y - 27) / 18; let v = lambert(nx, ny * .8, Math.sqrt(Math.max(.02, 1 - nx * nx))) * .82 + .1;
        for (const [dx, dy, R] of dents) {                          // thumbprints: dark on the lit side, bright on the far lip
          const e = Math.hypot(x - dx, (y - dy) * .8) / R, k = ((x - dx) + (y - dy)) / R; if (e < 1) v += -.13 + k * .16; else if (e < 1.28 && k > .3) v += .13;
        }
        return pick(r.c, clamp(v, 0, .9));
      });
      g.tidy(2).outline(r.out[0]);
      const b = new Grid(), bx = 41, yy = 40, R = 4.4;
      b.paint((x, y) => { const nx = (x - bx) / R, ny = (y - yy) / R, d = nx * nx + ny * ny; return d < 1 ? pick(r.c, clamp(lambert(nx, ny, Math.sqrt(1 - d)) * .85 + .1, 0, .99)) : null; });
      g.over(b.tidy().outline(r.out[0]));
    }
  });

  add({
    id: 'cloud', name: 'Cloud', tier: 2, recipe: ['mist', 'air'],
    art: { shape: 'flat-bottomed cumulus', material: 'dense vapour', motion: 'slow billow', details: 'sunlit crown, violet belly' },
    palette: { c: '#7d8cc4 #9fafdb #c2d0ee #e0eafa #f6faff #ffffff', out: '#4c5a96' },
    draw(g, t, r) {
      const base = [[10, 30, 7, 0], [17, 23, 8.5, .2], [27, 18, 10.5, .45], [36, 25, 8, .7], [40, 31, 5.5, .9], [24, 29, 9.5, .1], [32, 31, 7.5, .55], [15, 32, 6.5, .35]];
      const l = base.map(([x, y, R, p], i) => [x + .7 * wave(t, p), y + .8 * wave(t, p + .25), R + .5 * wave(t, p + .5), i > 4 ? 3 : 0]);
      g.paint((x, y) => {
        if (y > 37 - .8 * Math.abs(Math.sin(x * .3))) return null;
        const p = puffs(l, x, y); if (!p) return null;
        return pick(r.c, clamp(.30 + p.v * .66 - smooth(24, 38, y) * .42 + (24 - y) * .004, 0, .99));
      });
      g.tidy(2).outline(r.out[0]);
      const s = new Grid();                                          // a scrap drifting off the edge
      const u = wave(t); s.paint((x, y) => y < 42 ? (p => p ? r.c[p.v > .55 ? 4 : 2] : null)(puffs([[33 + u, 42, 2.6], [37 + u, 41.6, 3], [41 + u, 42.3, 2]], x, y)) : null);
      g.over(s.outline(r.out[0]));
    }
  });

  add({
    id: 'ash', name: 'Ash', tier: 2, recipe: ['dust', 'fire'],
    art: { shape: 'smouldering heap', material: 'soft powder', motion: 'flakes rise, embers breathe', details: 'buried glow, thread of smoke' },
    palette: { a: '#2c2930 #46424a #65606a #87828a #aca7ab #d2cecd', hot: '#7a1f22 #d8481f #ff9a2e #ffe07a', sm: '#5a5664 #7d7986', out: '#18151d' },
    draw(g, t, r) {
      const top = x => { const u = Math.abs(x - 23.5) / 21; return u >= 1 ? 99 : 43.5 - 19 * Math.pow(1 - u * u, 1.35) - 5 * (noise(x * .2, 3, 2) - .5) * (1 - u); };
      for (let y = 25; y > 1; y--) {                                // smoke thread behind the heap
        const k = (25 - y) / 24, x = 24 + (1 + 5 * k) * Math.sin(TAU * (y / 17 + t)) , w = k < .3 ? 2 : k < .7 ? 3 : 2;
        for (let i = 0; i < w; i++) if (!(k > .75 && (y + i) % 2)) g.px(x + i, y, r.sm[i === 0 ? 1 : 0], 220);
      }
      const heap = new Grid();
      const H = (x, y) => { const e = y - top(x); return e < 0 || y > 43.5 ? 0 : 1 + 6 * Math.pow(clamp(e / 22), .55) + 4 * fbm(x * .17, y * .26, 7, 2) - Math.abs(x - 23.5) * .12; };
      heap.paint((x, y, ix, iy) => {
        if (y < top(x) || y > 43.5) return null;
        const nx = (x - 23.5) / 21, up = clamp((43.5 - y) / 20);
        let v = .74 * lambert(nx * .9, -up * .7 + .1, .75) + .34 * relief(H, x, y, 1.5) - .12;
        const n = hash(ix, iy, 31); if (n < .05) v -= .2; else if (n > .95) v += .2;
        return pick(r.a, clamp(v, .17, .99));
      });
      [[17, 35, 0], [18, 35, 0], [18, 36, 0], [19, 36, 0], [28, 31, .3], [29, 32, .3], [29, 31, .3], [31, 38, .6], [32, 38, .6], [33, 39, .6], [33, 38, .6], [11, 40, .8], [12, 40, .8], [23, 27, .5], [24, 28, .5], [23, 28, .5], [23, 40, .2], [24, 40, .2], [24, 41, .2]].forEach(([x, y, p], i) => {
        const b = .5 + .5 * wave(t, p); heap.px(x, y, r.hot[clamp(Math.floor(b * 2.6 + (i % 3 === 1 ? 1 : 0)), 0, 3)]);
      });
      g.over(heap.outline(r.out[0]));
      for (let i = 0; i < 9; i++) {                                 // flakes
        const u = frac(t + hash(i, 1)), x = 7 + 34 * hash(i, 2) + 3 * wave(u, hash(i, 3)), y = 34 - 30 * u;
        if (u > .1 && u < .92 && y < top(x) - 2) { g.px(x, y, r.a[3 + i % 3]); if (i % 3 === 0) g.px(x + (wave(u * 2) > 0 ? 1 : 0), y + (wave(u * 2) > 0 ? 0 : 1), r.a[3]); }
      }
    }
  });

  add({
    id: 'salt', name: 'Salt', tier: 2, recipe: ['sea', 'fire'],
    art: { shape: 'cluster of cubes', material: 'clear crystal', motion: 'glints hop between corners', details: 'stepped faces, spilled grains' },
    palette: { top: '#c9dcf4 #e6f2fd #ffffff', left: '#8fb0dc #b2cdec #d8e8f8', right: '#5d74b0 #7b92c8 #a1b5de', rose: '#e9b9cf #f7dbe4', out: '#333f78' },
    draw(g, t, r) {
      const cube = (cx, cy, s, h, rose) => {                        // cy = centre of the top face
        const G = new Grid(), w = s, q = s / 2;
        const T = [[cx, cy - q], [cx + w, cy], [cx, cy + q], [cx - w, cy]];
        G.poly([[cx - w, cy], [cx, cy + q], [cx, cy + q + h], [cx - w, cy + h]], (x, y) => { const u = (x - cx + w) / w, v = (y - cy - u * q) / h; return u > .24 && u < .8 && v > .2 && v < .78 ? (u < .36 || v < .32 ? r.left[0] : r.left[1]) : v > .85 ? r.left[0] : r.left[2]; });
        G.poly([[cx, cy + q], [cx + w, cy], [cx + w, cy + h], [cx, cy + q + h]], (x, y) => { const u = (x - cx) / w, v = (y - cy - (1 - u) * q) / h; return u > .22 && u < .78 && v > .2 && v < .78 ? (rose ? r.rose[0] : r.right[2]) : v > .85 ? r.right[0] : r.right[1]; });
        G.poly(T, (x, y) => { const d = Math.abs(x - cx) / w + Math.abs(y - cy) / q; return d > .66 ? r.top[2] : d > .46 ? r.top[0] : r.top[1]; });
        for (let i = 0; i < h; i++) G.px(cx - .5, cy + q + i, r.top[2]);
        g.over(G.outline(r.out[0]));
      };
      cube(32, 13, 9, 11, 0);
      cube(14, 18, 8, 10, 1);
      cube(25, 22, 12, 14, 1);
      cube(38, 32, 7, 7, 0);
      cube(10, 34, 6, 6, 0);
      [[20, 42], [27, 44], [33, 43], [3, 44], [46, 43], [16, 44]].forEach(([x, y]) => { g.px(x, y, r.top[2]); g.px(x + 1, y, r.right[1]); });
      [[32, 9, 0], [14, 14, .2], [25, 28, .4], [37, 22, .6], [38, 29, .8], [10, 32, .9]].forEach(([x, y, p]) => sparkle(g, x, y, 4 * blink(t, p, .22), r.top[2], r.top[1]));
    }
  });

  add({
    id: 'life', name: 'Life', tier: 2, recipe: ['sea', 'energy'],
    art: { shape: 'first cell, dividing', material: 'glowing membrane', motion: 'one becomes two, and back', details: 'twin nuclei, spindle threads' },
    palette: { b: '#0f5a5c #15807a #25aa8c #55d29a #a2f0ae #e4ffd0', nu: '#c9742a #ffb13a #ffe36e #fffbd2', out: '#0a3444', halo: '#3fd6a0' },
    draw(g, t, r) {
      const k = .5 - .5 * Math.cos(TAU * t), s = 3.5 + 7 * k, R = 14.6 - 3.3 * k, tilt = -.42, ca = Math.cos(tilt), sa = Math.sin(tilt);
      const c = [[24 - ca * s, 24 - sa * s], [24 + ca * s, 24 + sa * s]];
      const sd = (x, y) => { const a = Math.atan2(y - 24, x - 24), w = .5 * Math.sin(a * 5 + TAU * t) + .35 * Math.sin(a * 3 - TAU * t); return smin(Math.hypot(x - c[0][0], y - c[0][1]) - R, Math.hypot(x - c[1][0], y - c[1][1]) - R, 5) + w; };
      g.paint((x, y, ix, iy) => { const d = sd(x, y); return d > 1.5 && d < 4.2 && (ix + iy) % 2 === 0 ? r.halo[0] : null; }, 90);
      const cell = new Grid();
      cell.paint((x, y) => {
        const d = sd(x, y); if (d > 0) return null;
        const gx = sd(x + 1, y) - sd(x - 1, y), gy = sd(x, y + 1) - sd(x, y - 1), dir = (-gx - gy) * .35;   // + toward top left
        if (d > -1.5) return r.b[dir > .1 ? 5 : 4];
        if (d > -3) return r.b[1];
        const glow = Math.min(Math.hypot(x - c[0][0], y - c[0][1]), Math.hypot(x - c[1][0], y - c[1][1]));
        return r.b[glow < 6.3 ? 3 : d > -5.5 && dir < 0 ? 1 : 2];
      });
      cell.tidy();
      if (k > .15) for (let i = -1; i <= 1; i++) {                  // spindle
        const n = 24; for (let j = 0; j <= n; j++) { const u = j / n, b = Math.sin(Math.PI * u) * i * 3.6; if (j % 3) cell.px(mix(c[0][0], c[1][0], u) - sa * b, mix(c[0][1], c[1][1], u) + ca * b, r.b[4]); }
      }
      c.forEach(([x, y], i) => {
        const p = 4.1 + .35 * wave(t * 2, i * .5);
        cell.paint((a, b) => { const nx = (a - x) / p, ny = (b - y) / p, d = nx * nx + ny * ny; return d < 1 ? r.nu[d > .72 ? (nx + ny > 0 ? 0 : 1) : nx + ny < -.25 ? 3 : nx + ny < .45 ? 2 : 1] : null; });
      });
      [[-7, 5, 0], [8, -5, 1], [-3, -8, 0], [3, 8, 1], [7, 4, 1], [-8, -3, 0]].forEach(([dx, dy, i], j) => {
        const x = c[i][0] + dx + .8 * wave(t, j * .17), y = c[i][1] + dy; if (sd(x, y) < -3) { cell.px(x, y, r.b[5]); cell.px(x + 1, y, r.b[4]); }
      });
      g.over(cell.outline(r.out[0]));
      [[7, 38, 0], [41, 9, .35], [38, 40, .6], [8, 10, .8]].forEach(([x, y, p], i) => { const yy = y - 2 * wave(t, p); if (sd(x, yy) > 3) { g.px(x, yy, r.b[5]); g.px(x + 1, yy, r.b[3]); g.px(x, yy + 1, r.b[3]); if (i % 2) g.px(x + 1, yy + 1, r.b[2]); } });
    }
  });

  add({
    id: 'soil', name: 'Soil', tier: 2, recipe: ['mud', 'dust'],
    art: { shape: 'cut block of ground', material: 'crumbly layers', motion: 'crumbs hop, moisture glints', details: 'dark crumbs over subsoil and pebbles' },
    palette: { hum: '#21151a #35211f #4b2f27 #664332 #835a40', sub: '#48291f #633828 #7f4a30 #9c613c', low: '#5f3d2e #80563a #a0714a #c0935f', peb: '#5e5a68 #97929a #d8d3cc', out: '#160d12' },
    draw(g, t, r) {
      const cx = 24, ty = 15, w = 20.5, q = 10, h = 18;
      const chip = x => 1.4 * hash(Math.floor(x / 2), 5);
      g.paint((x, y, ix, iy) => {
        const u = (x - cx) / w; if (Math.abs(u) > 1) return null;
        const edge = ty + q * (1 - Math.abs(u)), d = y - edge, left = u < 0;
        const up = ty - q * (1 - Math.abs(u)) - 2.6 * Math.pow(noise(x * .38, 7, 5), 1.5) + 1.2;
        if (y < up || d > h - chip(x + 60)) return null;
        if (d < 0) {                                                // tilled top
          const c = cells(x * .27, y * .42, 6);
          let v = c.edge < .16 ? .1 : .34 + .4 * c.id + (cells(x * .27 + .16, y * .42 + .2, 6).edge > c.edge ? .16 : -.06);
          return pick(r.hum, clamp(v, .05, .99));
        }
        const wob = 2.6 * (noise(x * .2, 4, 3) - .5), sh = left ? .12 : -.22, n = noise(x * .55, y * .55, 8) - .5;
        if (d < 5 + wob + 1.5 * hash(ix, 3)) return pick(r.hum, clamp(.36 + sh + n * .55 + (d < 1 ? .3 : 0), 0, .99));
        if (d < 11.5 + wob * 1.3) return pick(r.sub, clamp(.56 + sh * 1.3 + n * .5, 0, .99));
        return pick(r.low, clamp(.56 + sh * 1.4 + n * .5, 0, .99));
      });
      g.tidy();
      [[6, 28, 3, 2], [13, 32, 4, 3], [20, 36, 2, 2], [31, 33, 4, 3], [39, 27, 3, 2], [27, 38, 2, 1]].forEach(([x, y, w, h]) => {
        const k = x < 24 ? 1 : 0;                                   // pebbles: lit cap, body, shadow
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (w > 2 && j === 0 && (i === 0 || i === w - 1)) continue; g.px(x + i, y + j, r.peb[j === 0 ? k + 1 : i === w - 1 ? 0 : k]); }
        for (let i = 0; i < w; i++) g.px(x + i, y + h, r.hum[1]);
      });
      [[8, 24], [9, 25], [9, 26], [10, 27], [36, 27], [35, 28], [35, 29], [34, 30]].forEach(([x, y]) => g.px(x, y, r.low[x < 24 ? 2 : 1]));   // hair-thin channels
      g.outline(r.out[0]);
      [[17, 12, 0], [28, 16, .35], [33, 12, .6], [23, 8, .8]].forEach(([x, y, p]) => {
        const u = frac(t - p) / .35, up = u < 1 ? 5 * Math.sin(Math.PI * u) : 0;
        g.px(x, y - up, r.hum[4]); g.px(x + 1, y - up, r.hum[3]); g.px(x, y + 1 - up, r.hum[2]); g.px(x + 1, y + 1 - up, r.hum[1]);
      });
      [[13, 16, .1], [25, 20, .5], [30, 9, .75]].forEach(([x, y, p]) => { if (blink(t, p, .3) > .5) g.px(x, y, r.low[3]); });
    }
  });

  root.ELEMENTS = E;
})(typeof window !== 'undefined' ? window : globalThis);
