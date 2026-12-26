/* The rest of Tier 2, assembled from the shared library. */
(function (root) {
  'use strict';
  const { TAU, clamp, mix, smooth, frac, wave, hash, noise, ramp, pick, Grid, sparkle, blink } = root.EL;
  const { body, billow, ball, halo, mass, motes, pine } = root.LIB;
  const add = e => { e.ramps = Object.fromEntries(Object.entries(e.palette).map(([k, v]) => [k, ramp(v)])); root.ELEMENTS.push(e); };

  add({
    id: 'heat', still: 0.2,
    palette: { h: '#7a1420 #c52a22 #f06a1c #ffb12e #ffe98a', out: '#43101c' },
    draw(g, t, r) {
      halo(g, 24, 36, 8, 20, r.h[1], 90);
      [[12, 0], [24, .33], [36, .66]].forEach(([bx, p], i) => {          // three shimmering ribbons
        const top = i === 1 ? 4 : 10;
        body(g, (x, y) => {
          if (y < top || y > 36) return null;
          const k = (36 - y) / (36 - top), cx = bx + 3.4 * Math.sin(TAU * (y / 17 + t + p)), w = 3.2 * (1 - .65 * k);
          return Math.abs(x - cx) < w ? r.h[clamp(Math.floor(4.4 - k * 3 + (x < cx ? .5 : -.5)), 1, 4)] : null;
        }, r.out[0]);
      });
      body(g, (x, y) => { const e = ((x - 24) / 17) ** 2 + ((y - 41) / 4) ** 2; return e > 1 ? null : r.h[e < .25 ? 4 : e < .6 ? 3 : 2]; }, r.out[0]);
    }
  });

  add({
    id: 'hot-spring', still: 0.1,
    palette: { w: '#0f4f86 #1c7fc0 #2fb4d8 #6fe0d8 #d8fff0', min: '#a8431f #e07a24 #f7b733 #b9c94a', rock: '#3b2f3f #5a4a57 #7d6a6e #a38d86 #c9b4a2', st: '#9a93b4 #c4bfd8 #e8e5f2 #ffffff', out: '#231a2c' },
    draw(g, t, r) {
      const reach = (x, y) => { const dx = (x - 24) / 20.3, dy = (y - 34) / 9.8, a = Math.atan2(dy, dx); return Math.hypot(dx, dy) * (1 + .05 * Math.sin(a * 3 + 1) + .04 * Math.sin(a * 7)); };
      body(g, (x, y) => {                                               // crust with rings of heat-loving colour
        const e = reach(x, y);
        if (e > 1) return reach(x, y - 2.5) < 1 && y > 34 ? r.rock[x < 20 ? 1 : 0] : null;
        if (e > .9) return r.rock[x + y < 50 ? 4 : 3];
        if (e > .81) return r.min[0];
        if (e > .72) return r.min[1];
        if (e > .64) return r.min[2];
        if (e > .57) return r.min[3];
        const ring = frac(e * 3.2 - t);
        return r.w[clamp((e > .46 ? 3 : e > .3 ? 2 : 1) + (ring < .2 ? 1 : 0), 0, 4)];
      }, r.out[0]);
      [[6, 28.5, 3.4], [42, 30, 3.7], [38, 26, 2.6], [10, 40.5, 3], [37.5, 41, 3.4]].forEach(([x, y, R]) => ball(g, x, y, R, r.rock, r.out[0]));
      [[19, 33, 0], [29, 35, .35], [24, 31, .7]].forEach(([x, y, p]) => {   // bubbles breaking
        const u = frac(t - p); if (u < .4) g.disc(x, y, 1 + u * 3, r.w[4]);
      });
      for (let i = 0; i < 3; i++) {                                     // flat wisps of steam peel off and thin out
        const u = frac(t + i / 3), grow = Math.pow(Math.sin(Math.PI * u), .6), W = 10.5 * grow, cx = 24 + (i % 2 ? 4 : -4) * (1 - u) + 3 * wave(u, i / 2);
        if (W > 2) body(g, (x, y) => {
          const k = (x - cx) / W; if (Math.abs(k) >= 1) return null;
          const v = (y - (26 - 23 * u) - 1.5 * Math.sin(x * .42 + i * 2 - TAU * u)) / (2.7 * grow * Math.pow(1 - k * k, .6));
          return Math.abs(v) < 1 ? pick(r.st, clamp(.72 - v * .4 - k * .15, 0, .99)) : null;
        }, r.out[0]);
      }
    }
  });

  add({
    id: 'island',
    palette: { sea: '#10336f #155092 #1b76b4 #2ba3cd #9fe8e4', sand: '#a8713f #d29c55 #f0c877 #ffe7ab', leaf: '#14503a #1f7a41 #46ab45 #9edb52', trunk: '#4a2a22 #7d5234 #a97a4c', out: '#0d1b3a' },
    draw(g, t, r) {
      body(g, (x, y) => {
        const e = ((x - 24) / 22) ** 2 + ((y - 37) / 8.5) ** 2; if (e > 1) return null;
        const s = frac(y / 3.4 + .25 * Math.sin(x * .4) - t);
        return r.sea[s < .2 ? 3 : e > .75 ? 1 : 2];
      }, r.out[0]);
      body(g, (x, y) => { const e = ((x - 23) / 14) ** 2 + ((y - 36) / 6.5) ** 2; return e > 1 || y > 37 ? null : pick(r.sand, clamp(.75 - (x - 23) * .018 - (y - 31) * .04, 0, .99)); }, r.out[0]);
      const sway = 1.2 * wave(t);
      body(g, (x, y) => { if (y < 14 || y > 32) return null; const k = (32 - y) / 18, cx = 21 + 5 * k * k + sway * k; return Math.abs(x - cx) < 1.9 - k * .6 ? r.trunk[Math.floor(y) % 3 === 0 ? 0 : x < cx ? 2 : 1] : null; }, r.out[0]);
      const hx = 26 + sway, hy = 13;
      [[-12, 5], [-9, -5], [2, -9], [11, -3], [11, 7]].forEach(([dx, dy], i) => {
        const L = new Grid();
        for (let j = 0; j <= 14; j++) {
          const u = j / 14, x = hx + dx * u, y = hy + dy * u - 5 * Math.sin(Math.PI * u) + u * wave(t, i * .2);
          L.disc(x, y, 2.4 * (1 - u) + .7, r.leaf[i % 2 ? 2 : 1]); L.px(x, y - 1, r.leaf[3]);
        }
        g.over(L.outline(r.out[0]));
      });
      [[hx - 1, hy + 2], [hx + 2, hy + 2]].forEach(([x, y]) => ball(g, x, y, 2, r.trunk, r.out[0]));
      for (let x = 8; x < 39; x++) if (hash(x, 4) > .35) g.px(x, 37 + wave(t, x * .09), r.sea[4]);
    }
  });

  add({
    id: 'lake',
    palette: { w: '#155092 #1b76b4 #2ba3cd #63d1dc #d6fbf3', far: '#33305a #4b4a7a #6b6c9c #8f94bd', snow: '#c3d3f0 #ffffff', grass: '#2f6a3c #4a9145 #7dbb4e #b4dc6a', soil: '#4a2a22 #7d5234', leaf: '#123d38 #1c5a44 #2f7d4c #58a558', out: '#141732' },
    draw(g, t, r) {
      const peaks = x => Math.min(6 + Math.abs(x - 19) * 1.25, 12 + Math.abs(x - 32) * 1.1);
      mass(g, 20, 43, x => 12 + Math.abs(x - 32) * 1.1, 26, r.far, r.out[0], 5);
      mass(g, 4, 33, x => 6 + Math.abs(x - 19) * 1.25, 26, r.far, r.out[0], 2);
      [[19, 6, 5], [32, 12, 3]].forEach(([px, py, h]) => { for (let d = 0; d < h; d++) for (let x = -Math.floor(d * .7); x <= d * .7; x++) g.px(px + x, py + d, r.snow[x < 1 ? 1 : 0]); });
      const edge = (x, y, rx, ry) => { const dx = (x - 24) / rx, dy = (y - 33) / ry, a = Math.atan2(dy, dx); return Math.hypot(dx, dy) * (1 + .05 * Math.sin(a * 3 + 2) + .035 * Math.sin(a * 5)); };
      body(g, (x, y) => {
        if (edge(x, y, 17, 7.5) < 1) {
          if (edge(x, y - 1.3, 17, 7.5) > 1) return r.w[0];               // shade under the far bank
          const glint = frac(y / 3 + .3 * Math.sin(x * .35) - t) < .2 && hash(Math.floor(x / 4), Math.floor(y)) > .55;
          const mirrored = 2 * 25.5 - y > peaks(x + .8 * Math.sin(y * 1.4 - TAU * t));   // peaks upside down in the water
          return r.w[glint ? 4 : mirrored ? 1 : y > 37 ? 2 : 3];
        }
        const e = edge(x, y, 20.6, 10.4);
        if (e < 1) return r.grass[clamp(Math.floor(2.6 - (x - 24) * .035 + (noise(x * .5, y * .7, 4) - .5) * 1.6), 0, 3)];
        return y > 33 && edge(x, y - 2.5, 20.6, 10.4) < 1 ? r.soil[x < 22 ? 1 : 0] : null;
      }, r.out[0]);
      const s = .5 * wave(t);
      pine(g, 36.5, 28, 10, r.leaf, r.soil[1], r.out[0], s);
      pine(g, 6.5, 33, 13, r.leaf, r.soil[1], r.out[0], s);
      pine(g, 41, 34, 14, r.leaf, r.soil[1], r.out[0], s);
    }
  });

  add({
    id: 'light', still: 0.1,
    palette: { l: '#e08a1e #ffc93a #ffe884 #fff8cf #ffffff', out: '#7a4a12' },
    draw(g, t, r) {
      halo(g, 24, 24, 8, 17 + wave(t), r.l[1]);
      body(g, (x, y) => {
        const dx = x - 24, dy = y - 24, d = Math.hypot(dx, dy); if (d < 11 || d > 23) return null;
        const a = Math.atan2(dy, dx) / TAU - t / 4, k = frac(a * 8), long = Math.floor(frac(a) * 8) % 2 === 0;
        const len = (long ? 23 : 18.5) + 1.2 * wave(t, long ? 0 : .5), w = .3 * (1 - (d - 11) / (len - 11));
        return d < len && Math.abs(k - .5) < w ? r.l[d < 16 ? 2 : 1] : null;
      }, r.out[0]);
      body(g, (x, y) => { const d = Math.hypot(x - 24, y - 24); return d > 9.5 ? null : r.l[d < 5 + .5 * wave(t * 2) ? 4 : d < 7.5 ? 3 : 2]; }, r.out[0]);
    }
  });

  add({
    id: 'snow',
    palette: { s: '#4f6fb0 #82a9dc #b8d8f4 #e4f4ff #ffffff', out: '#233a70' },
    draw(g, t, r) {
      const flake = (cx, cy, R, turn) => {
        const L = new Grid();
        for (let k = 0; k < 6; k++) {
          const a = TAU * (k / 6 + turn), ca = Math.cos(a), sa = Math.sin(a);
          L.line(cx, cy, cx + ca * R, cy + sa * R, r.s[3]);
          if (R > 8) [.5, .75].forEach(f => [-1, 1].forEach(s => {
            const b = a + s * .9, x = cx + ca * R * f, y = cy + sa * R * f;
            L.line(x, y, x + Math.cos(b) * R * .26, y + Math.sin(b) * R * .26, r.s[2]);
          }));
        }
        L.disc(cx, cy, Math.max(1, R * .17), r.s[4]);
        g.over(L.outline(r.out[0]));
      };
      flake(20, 26, 17, t / 6);
      flake(40.5, 8 + wave(t, .3), 5, -t / 6);
      flake(41, 40 + wave(t, .7), 4, t / 6);
      motes(g, t, 12, (u, i) => [3 + hash(i, 5) * 42 + wave(u, i * .1), 2 + u * 44], () => r.s[4]);
    }
  });

  add({
    id: 'volcano', still: 0.35,
    palette: { rock: '#2b1a28 #432a38 #633f48 #87594f #b07d68', hot: '#8c1420 #e0431c #ff9a24 #ffe066', sm: '#3c3646 #5b5466 #837b8c #aea6b4 #cfc8d0', out: '#160b16' },
    draw(g, t, r) {
      const plume = [];
      for (let i = 0; i < 18; i++) {                                    // column that opens into a cap
        const u = frac(t + i / 18), side = (i * 7 % 18) / 8.5 - 1, open = smooth(.3, .95, u);
        plume.push([24 + side * (2 + 13 * open), 21 - 14.5 * Math.pow(u, .75) + 3 * open * Math.abs(side), (2.6 + 3.4 * u) * (1 - smooth(.82, 1, u)), hash(i, 2) * 3]);
      }
      billow(g, plume, r.sm, r.out[0]);
      const W = y => 6 + 15.5 * Math.pow(clamp((y - 21) / 22), 1.45);   // flanks flare toward the foot
      mass(g, 2, 46, x => { const d = Math.abs(x - 24) - 6 + 1.6 * (noise(x * .45, 3, 4) - .5); return d <= 0 ? 21 : 21 + 22 * Math.pow(d / 15.5, 1 / 1.45); }, 43, r.rock, r.out[0], 11);
      body(g, (x, y) => { const e = ((x - 24) / 6.8) ** 2 + ((y - 21.5) / 2.3) ** 2; return e > 1 ? null : r.hot[e < .35 ? 3 : e < .75 ? 2 : 1]; }, r.out[0]);
      [[21, -.42, 19, 2.3], [24.5, .1, 12, 1.9], [27.5, .5, 16, 2.1]].forEach(([x0, lean, len, wide], i) => body(g, (x, y) => {   // lava streams
        const d = y - 22; if (d < 0 || d > len) return null;
        const cx = x0 + lean * d + 1.2 * Math.sin(d * .5 + i * 2), w = wide * (1 - .45 * d / len), off = Math.abs(x - cx);
        return off < w && off < W(y) ? r.hot[off > w - .8 ? 1 : frac(d / 6 - t + i / 3) < .35 ? 3 : 2] : null;
      }));
      motes(g, t, 9, (u, i) => { const s = i % 2 ? 1 : -1; return [24 + s * (3 + (8 + 9 * hash(i, 7)) * u), 20 - (30 + 22 * hash(i, 6)) * u * (1 - u) + 12 * u * u]; }, u => r.hot[u < .4 ? 3 : u < .7 ? 2 : 1]);
    }
  });

  add({
    id: 'wave', still: 0.15,
    palette: { w: '#0b1f4e #155092 #1b76b4 #2ba3cd #63d1dc #b4f2e6', foam: '#bfeeee #ffffff', out: '#081638' },
    draw(g, t, r) {
      const lean = 1.2 * wave(t);
      const hollow = (x, y) => Math.hypot((x - 29 - lean) / 1.05, y - 26) < 10;
      const curl = (x, y) => Math.hypot(x - 24 - lean, y - 23) < 18 && !hollow(x, y) && (y < 24 || x < 25);
      const base = x => 33 + 2.2 * Math.sin(TAU * (x / 26 - t));
      body(g, (x, y) => {
        const swell = y >= base(x) && y <= 43 && x > 2 && x < 46;
        const tail = x > 3 && x < 24 && y > 23 + Math.pow((20 - x) / 9, 2) * 5 && y < 40;
        if (!curl(x, y) && !swell && !tail) return null;
        const d = Math.hypot(x - 29 - lean, y - 26);
        if (curl(x, y) && !swell) { const s = frac(d / 3.6 - t); return r.w[clamp((s < .25 ? 4 : 2) + (d < 12.5 ? 1 : 0) - (x < 11 ? 1 : 0), 0, 5)]; }
        const band = y - base(x);
        return r.w[band < 1.2 ? 4 : band < 4 ? 3 : band < 7 ? 2 : 1];
      }, r.out[0]);
      const lip = [];
      for (let i = 0; i <= 9; i++) { const a = TAU * (.57 + i * .046); lip.push([24 + lean + Math.cos(a) * 17, 23 + Math.sin(a) * 17, 2.1 + 1.4 * hash(i, 2) + .5 * wave(t, i * .17)]); }
      lip.push([37 + lean, 14 + wave(t), 3.4], [39 + lean, 18, 2.4]);
      billow(g, lip, r.foam, r.out[0], .2);
      motes(g, t, 11, (u, i) => [37 + lean + u * 8 * hash(i, 4), 15 + u * u * 20 - 6 * u * hash(i, 8)], () => r.foam[1]);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
