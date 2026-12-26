/* Tier 3, assembled from the shared library. Soil, also Tier 3, is in elements.js. */
(function (root) {
  'use strict';
  const { TAU, clamp, mix, smooth, frac, wave, hash, noise, cells, ramp, pick, Grid, inPoly, sparkle, blink } = root.EL;
  const { body, billow, ball, halo, mass, motes, solid, tube, leaf, shard, hollow } = root.LIB;
  const add = e => { e.ramps = Object.fromEntries(Object.entries(e.palette).map(([k, v]) => [k, ramp(v)])); root.ELEMENTS.push(e); };
  const oval = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;

  /* ================= LIFE ================= */

  add({
    id: 'algae',
    palette: { a: '#0f4a3a #177a48 #35a84a #7fd04c #c9f07a', rock: '#2c3350 #465274 #6b7c9c', b: '#8fe0ee #e4fbff', out: '#07283a' },
    draw(g, t, r) {
      [[-18, 24, .1, 0], [18, 22, .55, 0], [-10, 34, .35, 1], [11, 32, .8, 1], [0, 40, 0, 2]].forEach(([dx, h, p, lift]) => {   // ruffled blades fanning from one holdfast
        const pts = [];
        for (let i = 0; i <= 16; i++) {
          const k = i / 16, w = 3.2 * Math.pow(Math.sin(Math.PI * (.08 + .88 * k)), .6) + .8 * Math.sin(k * 26 + p * 9);
          pts.push([24 + dx * Math.pow(k, .8) + 2.8 * k * Math.sin(TAU * (t - k * .8 + p)), 43 - h * k, Math.max(.8, w)]);
        }
        tube(g, pts, (q, k) => r.a[clamp((Math.abs(q) < .22 ? 3 : q < 0 ? 2 : 1) + (lift > 1 ? 1 : 0) - (k < .2 ? 1 : 0), 0, 4)], r.out[0]);
      });
      [[18, 43, 3.4], [30, 43.5, 3], [24, 42.5, 4]].forEach(([x, y, R]) => ball(g, x, y, R, r.rock, r.out[0]));
      motes(g, t, 7, (u, i) => [6 + hash(i, 2) * 36 + wave(u * 2, i * .3), 40 - 38 * u], (u, i) => r.b[i % 2]);
    }
  });

  add({
    id: 'creature', still: 0.1,
    palette: { c: '#7a1f5c #b8336a #ea5a72 #ff9180 #ffc7a0 #fff0d8', out: '#360f38', glow: '#ff8fa0' },
    draw(g, t, r) {
      const beat = .5 + .5 * wave(t), rx = 16.5 - 3.6 * beat, ry = 14 + 2.4 * beat, top = 5 - 1.8 * beat, rim = top + ry;   // the bell squeezes, the body rises
      [[-10, .1, 13], [-5.5, .45, 19], [0, .8, 21], [5.5, .3, 19], [10, .65, 13]].forEach(([dx, p, len], i) => {
        const pts = [];
        for (let j = 0; j <= 12; j++) { const k = j / 12; pts.push([24 + dx * (rx / 16.5) * (1 - .25 * k) + 2.6 * k * Math.sin(TAU * (t - k * .9 + p)), rim - 1 + len * k, (i % 2 ? 2.2 : 1.6) * (1 - k * .65)]); }
        tube(g, pts, (q, k) => r.c[i % 2 ? (q < 0 ? 4 : 3) : k > .6 ? 3 : 2], r.out[0]);
      });
      body(g, (x, y) => {
        const nx = (x - 24) / rx, ny = (y - rim) / ry, d = Math.hypot(nx, ny);
        if (y > rim + 1.6 + 1.3 * Math.cos(nx * 10) || (y <= rim ? d > 1 : Math.abs(nx) > 1)) return null;
        if (y > rim - 1) return r.c[1];
        const inner = Math.hypot(nx * 1.7, (y - rim + 3) / (ry * .62));    // organs glowing through the bell
        if (inner < 1) return r.c[inner < .45 ? 5 : inner < .75 ? 4 : 3];
        return pick(r.c, clamp(.5 - nx * .28 - ny * .2 - (d > .9 ? .12 : 0) + (frac(Math.atan2(ny, nx) / TAU * 16) < .2 ? -.14 : 0), .17, .8));
      }, r.out[0]);
      [[-.5, -.62], [-.42, -.7], [-.58, -.5]].forEach(([a, b]) => g.px(24 + a * rx, rim + b * ry, r.c[5]));
      motes(g, t, 5, (u, i) => [5 + hash(i, 4) * 38, 44 - u * 38], () => r.glow[0]);
    }
  });

  add({
    id: 'fish',
    palette: { b: '#a8321e #e05a20 #fb8f2a #ffc04a #ffe9a0', fin: '#8c2430 #cf4326 #f77f2c', eye: '#1a1430 #ffffff', w: '#6fd0ee #d6f6ff', out: '#3a1020' },
    draw(g, t, r) {
      const mid = x => 24 + 2.8 * Math.pow(clamp((36 - x) / 32), 1.3) * Math.sin(TAU * (t + x / 38));
      const half = x => { const u = (43 - x) / 31; return u < 0 || u > 1 ? 0 : 1.6 + 8.6 * Math.pow(Math.sin(Math.PI * Math.pow(u, .72)), .85); };
      const rays = (x, y, s) => r.fin[frac((x * s + y) / 3) < .33 ? 1 : 2];
      body(g, (x, y) => { const d = y - mid(x), k = (15 - x) / 12; return k > 0 && k < 1 && Math.abs(d) < 2 + 8.5 * k && Math.abs(d) > (k - .5) * 9 ? rays(x, d, d > 0 ? .5 : -.5) : null; }, r.out[0]);   // forked tail
      body(g, (x, y) => { const d = mid(x) - y, k = (x - 17) / 15; return k > 0 && k < 1 && d > 0 && d < half(x) + 5.5 * Math.pow(Math.sin(Math.PI * Math.pow(k, 1.5)), .7) ? rays(x, y, -1) : null; }, r.out[0]);
      body(g, (x, y) => { const d = y - mid(x), k = (x - 18) / 9; return k > 0 && k < 1 && d > 0 && d < half(x) + 5 * (1 - k) * smooth(0, .25, k) ? rays(x, y, 1) : null; }, r.out[0]);
      body(g, (x, y) => {
        const h = half(x), d = (y - mid(x)) / h; if (!h || Math.abs(d) > 1) return null;
        if (x < 34 && x > 14 && d > -.8 && d < .5 && frac(x / 4 + (Math.floor((y - mid(x)) / 3) % 2 ? .5 : 0)) < .28 && frac((y - mid(x)) / 3) > .4) return r.b[1];
        if (Math.abs(x - 34.5 + 2.4 * d * d) < .7 && Math.abs(d) < .75) return r.b[0];     // gill
        return pick(r.b, clamp(d < -.55 ? .3 : d < .1 ? .5 : d < .6 ? .7 : .9, 0, .99));
      }, r.out[0]);
      const ey = mid(38) - 2;
      g.disc(38.5, ey, 2.2, r.eye[1]); g.disc(39, ey, 1.3, r.eye[0]); g.px(38, ey - 1, r.eye[1]);
      g.line(41, ey + 5, 43, ey + 4, r.b[0]);
      leaf(g, 30, mid(30) + 3, Math.PI * .8 + .3 * wave(t * 2), 8, 2.6, r.fin, r.out[0]);
      motes(g, t, 3, (u, i) => [44 + wave(u * 2, i * .3), 19 - 17 * u], (u, i) => r.w[i % 2]);
    }
  });

  add({
    id: 'microbe', still: 0.2,
    palette: { m: '#3a2a8c #5a48c4 #7f74ea #aaa8ff #dcdcff', in: '#e8508a #ff9ab0 #ffd9d0', food: '#2fb58a #8ff0b0', out: '#1a1450' },
    draw(g, t, r) {
      const tilt = -.62 + .07 * wave(t), ca = Math.cos(tilt), sa = Math.sin(tilt), cx = 24, cy = 24;
      const edge = a => { const c = Math.cos(a), s = Math.sin(a); return [18.5 * c, (9.2 + 1.8 * c) * s * (1 + .05 * wave(t, a / TAU * 2))]; };
      const put = ([u, v]) => [cx + u * ca - v * sa, cy + u * sa + v * ca];
      const hair = new Grid();
      for (let i = 0; i < 38; i++) {                                    // hairs beat in a travelling wave
        const a = TAU * i / 38, [u, v] = edge(a), b = a + .75 * Math.sin(TAU * (t * 2 - i * 3 / 38));
        const [x0, y0] = put([u, v]), [x1, y1] = put([u + Math.cos(b) * 4, v + Math.sin(b) * 4]);
        hair.line(x0, y0, x1, y1, r.m[3]);
      }
      g.over(hair);
      body(g, (x, y) => {
        const dx = x - cx, dy = y - cy, u = dx * ca + dy * sa, v = -dx * sa + dy * ca, c = u / 18.5, h = (9.2 + 1.8 * c) * Math.sqrt(Math.max(0, 1 - c * c)) * (1 + .05 * wave(t, Math.atan2(v, u) / TAU * 2));
        const d = Math.abs(v) / (h || .01); if (Math.abs(c) >= 1 || d > 1) return null;
        const e = Math.hypot(c, v / 10.5);
        if (e > .86) return r.m[dx + dy < 0 ? 4 : 3];
        if (v > 0 && Math.abs(u - 4 - v * .8) < 1.7) return r.m[0];        // feeding groove
        return r.m[e > .7 ? 1 : dx + dy < -6 ? 3 : 2];
      }, r.out[0]);
      const spot = (u, v, R, ra) => { const [x, y] = put([u, v]); ball(g, x, y, R, ra); };
      spot(-3, -2.5, 4.4, r.in);
      [[11.5, 0], [-12, .5]].forEach(([u, p]) => { const [x, y] = put([u, -1]), R = 1.3 + 1.2 * (.5 + .5 * wave(t, p)); g.disc(x, y, R + 1, r.m[1]); g.disc(x, y, R, r.m[4]); });   // pumping vacuoles
      [[-8, 4, .1], [3, -6, .4], [-1, 5.5, .7], [7, -3.5, .9]].forEach(([u, v, p]) => { const [x, y] = put([u + wave(t, p), v]); g.px(x, y, r.food[1]); g.px(x + 1, y, r.food[0]); g.px(x, y + 1, r.food[0]); });
      [[8, 9, .2], [40, 38, .6], [38, 43, .9]].forEach(([x, y, p]) => { const q = new Grid(), a = 2 * wave(t, p); q.disc(x + a, y, 1.7, r.food[0]); q.disc(x + a + 2, y + 1, 1.7, r.food[0]); q.px(x + a - 1, y - 1, r.food[1]); g.over(q.outline(r.out[0])); });
    }
  });

  add({
    id: 'plant',
    palette: { l: '#155038 #1f7a41 #3fa845 #86d04a #d6f58a', stem: '#1f6a3c #57b04a', soil: '#35211f #5b3628 #835a40', out: '#0c2a26' },
    draw(g, t, r) {
      const s = 1.6 * wave(t), at = k => [24 + s * k * k + 1.6 * Math.sin(k * 4), 41 - 31 * k];
      mass(g, 10, 38, x => 39.5 + 4.5 * ((x - 24) / 14) ** 2, 45, r.soil, r.out[0], 3);
      tube(g, [...Array(9)].map((_, i) => [...at(i / 8), 1.5 - i * .06]), q => r.stem[q < 0 ? 1 : 0], r.out[0]);
      [[.2, 1, 15, 4.4, 5], [.32, -1, 17, 4.8, 5], [.52, 1, 16, 4.4, 4], [.64, -1, 14, 4, 3], [.84, 1, 11, 3.2, 2], [.88, -1, 10, 3, 1]].forEach(([k, side, len, w, droop], i) => {
        const [x, y] = at(k), a = -.62 - i * .06 + .09 * wave(t, i * .13);
        leaf(g, x, y, side > 0 ? a : Math.PI - a, len, w, r.l, r.out[0], droop);
      });
      leaf(g, ...at(.96), -Math.PI / 2 + .12 * wave(t, .1), 8, 2.4, r.l, r.out[0]);
    }
  });

  /* ================= ROCK AND EARTH ================= */

  add({
    id: 'beach',
    palette: { sand: '#a8713f #c98f52 #e8bd70 #f8d991 #fff0c0', sea: '#10336f #155092 #1b76b4 #2ba3cd #63d1dc #b4f2e6', foam: '#cdf3f2 #ffffff', star: '#c23a3a #ff7a4a #ffc08a', out: '#1f1a38' },
    draw(g, t, r) {
      const skew = y => (39 - y) * .32, coast = y => 23 + 2.6 * Math.sin(y * .32 + 1), reach = 3.2 * wave(t);
      body(g, (x, y) => {
        const front = y > 38, u = x - skew(Math.min(y, 38)); if (y < 10 || y > 44 || u < 2 || u > 37) return null;
        const c = coast(Math.min(y, 38)) - reach, d = u - c;             // distance out to sea
        if (front) return d < 0 ? r.sand[y < 40 ? 1 : 0] : r.sea[y < 40 ? 1 : 0];
        if (d > 0) {
          if (d < 1.8 + .8 * hash(Math.floor(y / 2), 3)) return r.foam[1];
          const l = frac((d + 1.2 * Math.sin(y * .5)) / 7.5 + t);          // rollers coming in
          return l < .16 && hash(Math.floor(y / 5), 6) > .25 ? r.foam[0] : r.sea[clamp(Math.floor(4.8 - d * .24), 2, 4)];
        }
        if (u > coast(y) - 3.6) return r.sand[1];                         // sand still wet
        const n = noise(x * .5, y * .6, 3); return r.sand[n > .74 ? 4 : n < .2 ? 2 : 3];
      }, r.out[0]);
      const star = new Grid();
      star.paint((x, y) => { const dx = x - 14, dy = (y - 30) * 1.15, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + .3; return d < 3 + 2.3 * Math.cos(a * 5) ? r.star[d < 1.3 ? 2 : 1] : null; });
      g.over(star.outline(r.star[0]));
      [[20, 17], [21, 17], [20, 18], [21, 18], [22, 18], [13, 21], [9, 36], [17, 36]].forEach(([x, y], i) => g.px(x, y, i < 5 ? r.foam[i % 2] : r.sand[1]));
    }
  });

  add({
    id: 'boulder',
    palette: { b: '#3d2f35 #5e4a48 #80675a #a38870 #c4aa88 #e4d0a8', moss: '#2c5c3a #4f8a44 #8cc052', ground: '#2f2430 #4a3a40 #6b5650', out: '#1c141c' },
    draw(g, t, r) {
      mass(g, 3, 45, x => 38.5 + 4 * ((x - 24) / 21) ** 2 + noise(x * .5, 2, 7), 44.5, r.ground, r.out[0], 6);
      const a = .075 * wave(t), ca = Math.cos(a), sa = Math.sin(a), roll = 14 * a;
      const planes = [[-.6, -.6, .53, 13], [.45, -.7, .55, 13.4], [-.8, .25, .54, 13.6], [.1, .15, .98, 13], [.8, .2, .56, 13.8], [-.2, .8, .56, 13.4], [.12, -.99, 0, 13.6], [-.92, -.38, 0, 15.2], [.97, -.2, 0, 15], [.72, .69, 0, 14.6], [-.66, .75, 0, 14.8], [.66, -.75, 0, 15]];
      solid(g, (x, y, z) => {                                            // a sphere with its sides broken flat
        const X = x - roll, u = X * ca + y * sa, v = -X * sa + y * ca; let d = Math.hypot(u, v, z) - 17;
        for (const [i, j, k, m] of planes) d = Math.max(d, u * i + v * j + z * k - m);
        return d;
      }, (l, x, y) => {
        const X = x - roll, u = X * ca + y * sa, v = -X * sa + y * ca, n = noise(u * .4 + 9, v * .4 + 9, 5);
        const split = u - 5 - 1.6 * Math.sin(v * .8) + v * .35;           // the fracture that freed it
        if (v < 3 && Math.abs(split) < .9 * (1 - (v + 14) / 24)  + .3) return r.b[0];
        if (Math.hypot(u + 9, v - 5) < 3.2 * n + 1.2 || Math.hypot(u + 3, v + 12) < 4 * n + 1.6) return r.moss[n > .5 ? 2 : 1];
        return pick(r.b, clamp(.04 + l * .86 + (n - .5) * .2, 0, .99));
      }, r.out[0], .2);
      [[7, 41, 3], [41, 41.5, 2.6], [12, 43, 2]].forEach(([x, y, R]) => ball(g, x, y, R, r.b, r.out[0]));
    }
  });

  add({
    id: 'cave',
    palette: { rock: '#33283c #50405a #6f5b72 #957f8c #bda9a8', deep: '#07060f #100d1e #1c1830', w: '#155092 #2ba3cd #9fe8f0', out: '#17101f' },
    draw(g, t, r) {
      mass(g, 2, 46, x => 5 + 26 * Math.pow(Math.abs(x - 25) / 22, 2.2) + 5 * (hash(Math.floor((x + 1) / 5), 4) - .4), 44, r.rock, r.out[0], 12);
      const roof = x => 18 + 24 * Math.pow(Math.abs(x - 25) / 14, 2.6);
      const teeth = [[16.5, 9, 2.6], [22, 13, 3], [28.5, 8, 2.4], [33.5, 11, 2.6]], posts = [[17.5, 7, 3], [33, 10, 3]];
      const tooth = (x, y) => teeth.some(([fx, len, w]) => { const k = (y - roof(fx) + 1) / len; return k < 1 && Math.abs(x - fx) < w * (1 - k); }) || posts.some(([fx, len, w]) => { const k = (42 - y) / len; return k < 1 && Math.abs(x - fx) < w * (1 - k); });
      const mouth = (x, y) => Math.abs(x - 25) < 14 && y > roof(x) && y < 42, open = (x, y) => mouth(x, y) && !tooth(x, y);
      g.paint((x, y) => mouth(x, y) ? (tooth(x, y) ? r.rock[tooth(x + 1.5, y) && !tooth(x - 1.2, y) ? 3 : 1] : r.deep[1]) : null);
      const hole = (x, y) => [[0, 0], [2.6, 0], [-1, 0], [0, -2.6], [0, 1]].every(([a, b]) => open(x - a, y + b));   // thickness of the wall stays solid
      hollow(g, (x, y) => hole(x, y) ? r.deep[0] : null, 127);
      body(g, (x, y) => { const e = oval(x, y, 25, 41, 8, 2.8); return e > 1 ? null : r.w[Math.abs(Math.sqrt(e) - frac(t - .62) * 1.6) < .2 ? 2 : e > .5 ? 0 : 1]; });
      const u = t / .62; if (u < 1) { const y = roof(22) + 12 + 10 * u * u; g.px(22, y, r.w[2]); g.px(22, y + 1, r.w[1]); }   // a drip, then its ring
    }
  });

  add({
    id: 'cliff', still: 0.3,
    palette: { rock: '#4a2f38 #6e4844 #956750 #bd8d64 #e0b888', grass: '#2f6a3c #55993f #9ad052', w: '#10336f #155092 #1b76b4 #2ba3cd #63d1dc', foam: '#bfeeee #ffffff', out: '#1c1326' },
    draw(g, t, r) {
      const top = x => 6 + 1.4 * Math.sin(x * .25) + (x > 24 ? (x - 24) * .12 : 0);
      const face = y => 29 + 2.6 * (hash(Math.floor(y / 4), 6) - .5) - 7 * Math.exp(-(((y - 34) / 3.4) ** 2)) + (y < 12 ? 1 : 0);   // undercut by the surf
      body(g, (x, y) => {
        if (x < 3 || x > face(y) || y < top(x) || y > 43) return null;
        const d = y - top(x) - 1.6 * noise(x * .8, 2, 5);
        if (d < 3) return r.grass[d < 1 ? 2 : d < 2.2 ? 1 : 0];
        const col = Math.floor((x + 1.5 * noise(y * .25, 3, 2)) / 4.5), f = hash(col, Math.floor((y + col * 5) / 13), 8) - .5;   // tall broken columns
        return pick(r.rock, clamp(.68 - (x - 3) * .012 - (x > face(y) - 4.5 ? .2 : 0) + f * .34 - (frac((y + x * .15) / 11) < .1 ? .16 : 0) - (y > 30 ? .14 : 0), 0, .99));
      }, r.out[0]);
      const sea = x => 36.5 + 1.3 * Math.sin(TAU * (x / 16 + t)) ;
      body(g, (x, y) => { if (x < 3 || x > 46 || y < sea(x) || y > 44) return null; const d = y - sea(x); return r.w[d < 1 ? 4 : d < 2.6 ? 3 : d < 5 ? 2 : 1]; }, r.out[0]);
      const hit = Math.pow(Math.max(0, Math.sin(TAU * t)), .7);           // surf bursting on the foot
      if (hit > .1) billow(g, [[23, 37, 2.4], [26.5, 35.5 - 3 * hit, 2.8 * hit], [30, 35.5 - 7 * hit, 2.3 * hit], [31, 35.5 - 2 * hit, 2.6 * hit], [35, 37 - 2 * hit, 2 * hit], [28, 37.5, 2.4]], r.foam, r.out[0], .2);
      else billow(g, [[23, 37, 2.2], [27, 37.5, 2], [31, 37.8, 1.6]], r.foam, r.out[0], .2);
      if (t > .1 && t < .62) for (let i = 0; i < 8; i++) { const u = (t - .1) / .52; g.px(30 + (3 + 13 * hash(i, 1)) * u, 33 - (32 + 18 * hash(i, 2)) * u * (1 - u), r.foam[1]); }
      const b = Math.round(1.4 * Math.abs(wave(t * 2)));                 // a gull
      [[38, 14, .0], [43, 20, 1]].forEach(([x, y, k]) => { g.px(x, y, r.foam[1]); g.px(x - 1, y - (k ? 1 : b), r.foam[1]); g.px(x + 1, y - (k ? 1 : b), r.foam[1]); g.px(x - 2, y - (k ? 0 : 1), r.foam[1]); g.px(x + 2, y - (k ? 0 : 1), r.foam[1]); });
    }
  });

  add({
    id: 'crystal', still: 0.35,
    palette: { c: '#6a1f8c #a53cc4 #e06ae0 #ff9fe4 #ffd0f2 #ffffff', d: '#2f3aa0 #4a6ee0 #6fb0ff #a8e0ff #e4faff', base: '#3a3048 #5b4c68 #83718c', out: '#260c44' },
    draw(g, t, r) {
      [[15, 40, -.62, 21, 3.6, 'd', .1], [34, 40, .58, 23, 3.8, 'd', .5], [19, 41, -.24, 31, 4.4, 'c', .3], [31, 41, .22, 28, 4.2, 'c', .75], [25, 42, -.02, 39, 5.4, 'c', 0], [12.5, 42, -.95, 12, 2.6, 'c', .6], [36.5, 42, .98, 12, 2.6, 'c', .9]]
        .forEach(([x, y, a, len, w, k, p]) => shard(g, x, y, a, len, w, r[k], r.out[0], frac(t + p) * 90 - 10));   // light climbs each face in turn
      mass(g, 8, 41, x => 40 + 3 * Math.abs(x - 24.5) / 17 + 2 * (hash(Math.floor(x / 3), 4) - .5), 45, r.base, r.out[0], 9);
      [[25, 4, .05], [9, 25, .3], [40, 21, .55], [17, 14, .8]].forEach(([x, y, p]) => sparkle(g, x, y, 4 * blink(t, p, .2), r.c[5], r.c[4]));
    }
  });

  add({
    id: 'glacier',
    palette: { i: '#2f6fb8 #4f9fdc #86ccf0 #b9e8fa #e6faff #ffffff', rock: '#2a2742 #413c5e #5f587c #857d9c', snow: '#c3d3f0 #ffffff', w: '#155092 #2ba3cd #9fe8e4', out: '#141836' },
    draw(g, t, r) {
      const wall = (px, py, k, x0, x1, s) => mass(g, x0, x1, x => py + Math.abs(x - px) * k + 1.6 * (noise(x * .5, s, 3) - .5), 40, r.rock, r.out[0], s);
      wall(11, 4, 1.9, 2, 25, 2); wall(38, 8, 1.9, 23, 46, 5);
      [[11, 4, 7], [38, 8, 6]].forEach(([px, py, h]) => { for (let d = 0; d < h; d++) for (let x = -Math.floor(d * .6); x <= d * .6; x++) g.px(px + x, py + d + 1, r.snow[x < 1 ? 1 : 0]); });
      body(g, (x, y) => { const e = oval(x, y, 24, 41.5, 21, 3.6); return e > 1 ? null : r.w[frac(Math.sqrt(e) * 3 - t) < .25 ? 1 : 0]; }, r.out[0]);
      const cx = y => 24 + 3.6 * Math.sin((y - 6) * .16), w = y => 3.2 + 12.3 * smooth(14, 40, y);
      const snout = x => 39 + 2.4 * Math.sqrt(Math.max(0, 1 - ((x - cx(38)) / 16) ** 2)) + 1.2 * hash(Math.floor(x / 3), 5);
      body(g, (x, y) => {                                                // a river of ice, bowed by its own flow
        const u = (x - cx(y)) / w(y); if (Math.abs(u) > 1 || y < 17 + 2 * u * u || y > snout(x)) return null;
        if (y > snout(x) - 5) return r.i[hash(Math.floor(x / 2.5), 8) > .6 ? 0 : y > snout(x) - 1.5 ? 0 : 1];     // blue ice at the front
        if (y > snout(x) - 6.2) return r.i[5];
        const band = frac((y + 4 * u * u) / 6.4 - t), crack = band < .17 && Math.abs(u) > .12 + .3 * hash(Math.floor(y / 6), 3);
        if (Math.abs(Math.abs(u) - .5) < .06) return r.i[2];
        return r.i[crack ? 1 : band < .3 ? 5 : u < -.2 ? 4 : u < .55 ? 4 : 3];
      }, r.out[0]);
      motes(g, t, 5, (u, i) => [9 + hash(i, 6) * 30, 38 + u * 5], () => r.i[5], 9);
    }
  });

  add({
    id: 'ice',
    palette: { i: '#3f86c8 #6db8e8 #9fdcf6 #c8f0fc #ecfcff #ffffff', out: '#1c3a78' },
    draw(g, t, r) {
      const sweep = t * 100 - 20, spikes = [[6, 9, 2.4], [11, 16, 2.8], [16.5, 7, 2.2], [21.5, 19, 3], [27, 10, 2.4], [32, 15, 2.7], [36.5, 7, 2]];
      body(g, (x, y) => {                                                // hanging icicles
        for (const [sx, len, w] of spikes) { const d = y - 23, k = d / len; if (d > -1 && k < 1 && Math.abs(x - sx) < w * Math.pow(1 - Math.max(0, k), .8)) return r.i[x < sx - .6 ? 4 : x < sx + .7 ? 2 : 1]; }
        return null;
      }, r.out[0]);
      const T = [[11, 5], [46, 5], [39, 17], [3, 17]], F = [[3, 17], [39, 17], [39, 24], [3, 24]], S = [[39, 17], [46, 5], [46, 12], [39, 24]];
      const L = new Grid();
      L.poly(F, (x, y) => r.i[y < 18.2 ? 5 : Math.abs(x - y * .8 - sweep * .8) < 2 ? 4 : hash(Math.floor((x + y) / 5), 4) > .6 ? 2 : 3 - (y > 22 ? 1 : 0)]);
      L.poly(S, (x, y) => r.i[y > 20 ? 0 : 1]);
      L.poly(T, (x, y) => { const n = noise(x * .16 + y * .1, y * .3, 8); return r.i[Math.abs(x + y * .7 - sweep) < 2.6 ? 5 : n > .66 ? 5 : n < .3 ? 3 : 4]; });
      [[17, 15, 22, 11], [22, 11, 21, 8], [22, 11, 29, 9], [29, 9, 33, 12], [29, 9, 31, 6]].forEach(q => L.line(...q, r.i[1]));
      g.over(L.outline(r.out[0]));
      [[11, 39, 0], [21, 42, .45], [32, 38, .75]].forEach(([x, y0, p]) => { const u = frac(t + p); if (u > .55) { const d = (u - .55) / .45, y = y0 + 8 * d * d; g.px(x, y, r.i[4]); g.px(x, y + 1, r.i[2]); } else if (u > .2) g.px(x, y0, r.i[5]); });
    }
  });

  add({
    id: 'obsidian', still: 0.3,
    palette: { o: '#0d0a16 #1b1530 #2f2350 #4d3a80 #8268c4 #c9b8ff #ffffff', out: '#54468c' },
    draw(g, t, r) {
      const P = { a: [4, 37], b: [11, 17], c: [21, 2], d: [31, 13], e: [38, 10], f: [44, 33], h: [35, 46], i: [15, 45], k: [22, 24], l: [33, 30] };
      const faces = [['a b k i', 2, 6, 14], ['b c k', 4, 11, 0], ['c d k', 1, 30, 4], ['d e f l', 2, 45, 12], ['d l k', 0, 36, 12], ['k l h i', 1, 24, 52], ['l f h', 3, 48, 46]];
      const sweep = t * 120 - 30, L = new Grid();
      faces.forEach(([k, v, ox, oy]) => L.poly(k.split(' ').map(q => P[q]), (x, y) => {
        const d = Math.hypot(x - ox, y - oy), ring = frac(d / 8 + .15);    // glassy ripples spreading from each blow
        let s = v + (ring < .2 ? 2 : ring < .34 ? 1 : 0); if (Math.abs(x + y * .6 - sweep) < 2.4) s += 2;
        return r.o[clamp(s, 0, 5)];
      }));
      const line = (a, b, c) => L.line(...P[a], ...P[b], r.o[c]);
      line('b', 'k', 4); line('c', 'k', 5); line('a', 'b', 5); line('b', 'c', 5); line('k', 'l', 3); line('d', 'e', 5);
      g.over(L.outline(r.out[0]));
      [[14, 20], [13, 21], [13, 22], [12, 23], [12, 24], [36, 15], [37, 16], [37, 17]].forEach(([x, y]) => g.px(x, y, r.o[6]));
      [[21, 4, .15], [38, 11, .5], [22, 24, .8]].forEach(([x, y, p]) => sparkle(g, x, y, 4 * blink(t, p, .22), r.o[6], r.o[5]));
    }
  });

  add({
    id: 'pumice',
    palette: { p: '#6b5f68 #94868a #b9aaa6 #d8cabd #f2e8d6', pit: '#3a3040 #57495a', w: '#10336f #155092 #1b76b4 #2ba3cd #9fe8e4', out: '#231c30' },
    draw(g, t, r) {
      const b = 1.4 * wave(t), a = .06 * wave(t, .25);                  // light enough to bob on water
      body(g, (x, y) => { const e = oval(x, y, 24, 36.5, 22, 8); return e > 1 ? null : r.w[frac(Math.sqrt(e) * 2.6 - t) < .24 ? 3 : e > .7 ? 1 : 2]; }, r.out[0]);
      const pits = [];
      for (let i = 0; i < 30; i++) { const q = i * 2.4, d = Math.sqrt((i + .5) / 30) * .93; pits.push([Math.cos(q) * d * 16.5, Math.sin(q) * d * 14, .7 + 1.9 * hash(i, 3) * (1.15 - d * .6)]); }
      const float = body(g, (x, y) => {
        const X = x - 24, Y = y - 21 - b, u = X * Math.cos(a) + Y * Math.sin(a), v = -X * Math.sin(a) + Y * Math.cos(a), th = Math.atan2(v, u);
        const R = 1 + .07 * Math.sin(th * 3 + 1) + .05 * Math.sin(th * 7), nx = u / 17 / R, ny = v / 14.5 / R, d = nx * nx + ny * ny; if (d > 1) return null;
        for (const [px, py, pr] of pits) { const e = Math.hypot(u - px, v - py); if (e < pr) return r.pit[(u - px) + (v - py) > pr * .3 ? 1 : 0]; if (e < pr + .8 && (u - px) + (v - py) > pr * .6) return r.p[4]; }
        return pick(r.p, clamp(.62 - nx * .3 - ny * .42, 0, .99));
      }, r.out[0]);
      const line = x => 33.5 + .7 * Math.sin(TAU * (x / 12 - t)) - 3.2 * ((x - 24) / 18) ** 2 + 1;
      g.paint((x, y, ix, iy) => { if (y < line(x) || float.get(ix, iy) < 0) return null; return y < line(x) + 1.1 ? r.w[4] : r.w[2]; }, 215);
    }
  });

  add({
    id: 'river', still: 0.2,
    palette: { w: '#155092 #1b76b4 #2ba3cd #63d1dc #d6fbf3', g: '#1f5a3a #38864a #6fb84c #b4dc6a', mud: '#5a3a2a #94683f', out: '#0f2230' },
    draw(g, t, r) {
      const pts = [];
      for (let i = 0; i <= 26; i++) { const k = i / 26, z = Math.pow(k, 1.35); pts.push([24 + (5 + 5.5 * z) * Math.sin(k * 8.2 + .3), 4 + 48 * z, 2.2 + 9.5 * z]); }
      tube(g, pts, (q, k, x, y) => {
        const a = Math.abs(q); if (y > 45) return null;
        if (a > .66) return r.g[clamp((q < 0 ? 1 : 2) + (noise(x * .6, y * .8, 4) > .6 ? 1 : 0) - (a > .9 ? 1 : 0), 0, 3)];
        if (a > .57) return r.mud[q > 0 ? 1 : 0];
        const flow = frac(k * 7 - t + .35 * q * q + .1 * Math.sin(q * 9)), lane = hash(Math.floor((q + 1) * 5), 3);
        return r.w[flow < .13 && lane > .3 ? 4 : flow < .3 ? 3 : a > .42 ? 1 : 2];
      }, r.out[0]);
      [[33, 15], [10, 25], [40, 33]].forEach(([x, y], i) => { if (g.get(x, y) >= 0) { const s = Math.round(wave(t, i * .3) * .6); g.px(x + s, y - 2, r.g[3]); g.px(x, y - 1, r.g[3]); g.px(x + 2 + s, y - 1, r.g[3]); g.px(x + 1, y, r.g[0]); } });
    }
  });

  add({
    id: 'sand',
    palette: { s: '#a8662f #cc8a42 #e8b45c #f8d482 #ffedb4', d: '#7a4230 #945636 #b0703f', out: '#4a2424' },
    draw(g, t, r) {
      const dune = (px, py, x0, x1, base, seed) => {
        const rise = base - py, top = x => x < px ? base - rise * Math.pow(Math.sin(Math.PI / 2 * clamp((x - x0) / (px - x0))), 1.7) : py + rise * Math.pow(Math.sin(Math.PI / 2 * clamp((x - px) / (x1 - px))), 1.25);
        const foot = x => base + 2.6 * Math.sin(Math.PI * clamp((x - x0) / (x1 - x0)));
        body(g, (x, y) => {
          if (x < x0 || x > x1 || y < top(x) || y > foot(x)) return null;
          const k = clamp((y - py) / (rise + 2)), crest = px - 1 - 7 * Math.sin(Math.PI * Math.pow(k, .75)) + 5 * k;   // knife edge winding down to the foot
          if (x > crest) return r.d[x - crest < 1.5 ? 0 : k > .55 + .02 * (x - crest) ? 2 : 1];
          if (x > crest - 1.4 || y < top(x) + 1) return r.s[4];
          const bow = y * 1.1 - x * .28 + 1.3 * Math.sin(x * .33 + seed), rip = frac(bow / 5.5 - t);   // ripples creep downwind
          return r.s[rip < .19 && y > top(x) + 3 ? 1 : y < top(x) + 5 + 2 * Math.sin(x * .3) ? 3 : 2];
        }, r.out[0]);
      };
      dune(16, 22, 1.5, 32, 37, 3);
      dune(33, 17, 3, 46.5, 41, 0);
      motes(g, t, 16, (u, i) => { const h = hash(i, 5); return [33 + u * 14, 17 - 6 * h * Math.sin(Math.PI * u) + u * u * 9 * (1 - h) - h * 3 * u]; }, (u, i) => r.s[2 + i % 3]);
    }
  });

  /* ================= WATER ================= */

  add({
    id: 'geyser', still: 0.25,
    palette: { w: '#3f8fc8 #6fc0e4 #a4e2f2 #dcf8fc #ffffff', rock: '#4a3644 #705262 #9c7672 #c9a184 #ecd0a4', pool: '#1f8f98 #3ec0bd', out: '#1f2448' },
    draw(g, t, r) {
      const push = 1 + .08 * wave(t);
      const jet = [];
      for (let i = 0; i < 34; i++) {                                    // water thrown up, then falling outward
        const u = frac(t + i / 34), s = hash(i, 1) * 2 - 1, rise = (21 + 5 * hash(i, 2)) * push;
        jet.push([24 + s * (1.2 + 19 * u * u), 36 - rise * (1 - Math.pow(1 - 1.62 * u, 2)), (1.7 + 2.8 * Math.sin(Math.PI * Math.min(1, u * 1.25))) * (1 - smooth(.8, 1, u)), hash(i, 3) * 2]);
      }
      for (let i = 0; i < 9; i++) jet.push([24 + .5 * Math.sin(TAU * (t * 2 - i * .2)), 36 - i * 2.7, 2.7, 4]);
      billow(g, jet, r.w, r.out[0], .12);
      mass(g, 6, 42, x => 35.5 + 7 * Math.pow(Math.abs(x - 24) / 18, 1.2) + (Math.abs(x - 24) < 5 ? .8 : 0), 44, r.rock, r.out[0], 5);
      body(g, (x, y) => { const e = oval(x, y, 24, 36.6, 5.6, 1.8); return e > 1 ? null : r.pool[e < .5 ? 1 : 0]; }, r.out[0]);
      billow(g, [[24, 34, 3], [21.4, 35.4, 2 + .4 * wave(t)], [26.6, 35.4, 2 - .4 * wave(t)]], r.w, null, .3);
      [[17, 39.5, .1], [31, 39.5, .6]].forEach(([x, y, p]) => { for (let i = 0; i < 4; i++) g.px(x + (x < 24 ? -i : i), y + i * .9, r.w[frac(i / 4 - t + p) < .4 ? 4 : 1]); });
      motes(g, t, 12, (u, i) => { const s = i % 2 ? 1 : -1; return [24 + s * (4 + 17 * u * (.6 + .4 * hash(i, 8))), 14 - 34 * u * (.35 - u) * 1.5]; }, (u, i) => r.w[3 + i % 2]);
    }
  });

  add({
    id: 'rain',
    palette: { d: '#1c6fc0 #3aa4ea #8fdcfa #e4faff', c: '#5a6a94 #7c8db4 #a4b4d2 #ccd8ea #eef4fc', out: '#26305c' },
    draw(g, t, r) {
      body(g, (x, y) => { const e = oval(x, y, 24, 43, 17, 2.8); return e > 1 ? null : r.d[frac(Math.sqrt(e) * 2 - t) < .3 ? 2 : e > .6 ? 0 : 1]; }, r.out[0]);
      const L = new Grid();
      for (let i = 0; i < 10; i++) {
        const u = frac(t + i * .618), x = 7 + i * 3.7, y = 17 + 25 * u;
        if (y > 41) continue;
        L.px(x, y - 3, r.d[2]); L.px(x, y - 2, r.d[2]); L.disc(x + .5, y, 1.5, r.d[1]); L.px(x, y - 1, r.d[3]); L.px(x + 1, y, r.d[0]);
      }
      g.over(L.outline(r.out[0]));
      [[14, .2], [24, .55], [34, .85]].forEach(([x, p]) => { const u = frac(t + p) / .3; if (u < 1) [-1, 1].forEach(s => g.px(x + s * (1 + 3 * u), 41 - 4 * Math.sin(Math.PI * u), r.d[3])); });
      const base = [[11, 14, 6, 0], [19, 10, 7.5, .3], [29, 9.5, 7.5, .6], [37, 14, 6, .85], [24, 14, 7, .45]];
      billow(g, base.map(([x, y, R, p]) => [x + .5 * wave(t, p), y + .5 * wave(t, p + .25), R + .4 * wave(t, p + .5)]), r.c, r.out[0]);
    }
  });

  /* ================= SKY ================= */

  add({
    id: 'fog',
    palette: { f: '#8595ae #a6b5c6 #c6d2da #e2eaec #fafdfb', hill: '#1f3a40 #2f5450 #477262 #6a9474', out: '#3c4c66', dark: '#14242e' },
    draw(g, t, r) {
      mass(g, 5, 28, x => 8 + 30 * Math.pow(Math.abs(x - 17) / 14, 1.5) + noise(x * .5, 2, 3), 41, r.hill, r.dark[0], 3);
      mass(g, 21, 44, x => 13 + 27 * Math.pow(Math.abs(x - 34) / 13, 1.5) + noise(x * .5, 4, 3), 41, r.hill, r.dark[0], 6);
      const bank = (y0, amp, bottom, dir, x0, x1, lift, p) => {          // one rolling edge, solid below and frayed above
        const edge = x => { const e = (x - x0) / (x1 - x0); return y0 + amp * (Math.abs(Math.sin(Math.PI * ((x + p) / 11 - dir * t))) * -1.2 + .5 * Math.sin(TAU * (x / 22 + dir * t * 2 + p))) + 9 * Math.pow(Math.abs(e * 2 - 1), 5); };
        const inside = (x, y) => x > x0 && x < x1 && y > edge(x) && y < bottom - 7 * Math.pow(Math.abs((x - x0) / (x1 - x0) * 2 - 1), 6);
        g.paint((x, y, ix, iy) => (ix + iy) % 2 === 0 && !inside(x, y) && (inside(x, y + 2.6) || inside(x + 2, y) || inside(x - 2, y)) ? r.f[1] : null, 150);
        g.paint((x, y) => inside(x, y) ? pick(r.f, clamp(lift - (y - edge(x)) * .05, .02, .99)) : null, 238);
      };
      bank(24, 2, 36, 1, 7, 42, .62, 0);
      bank(30, 2.4, 40, -1, 3, 45, .8, 4);
      bank(36.5, 2.4, 45, 1, 2, 46, .98, 8);
      [[9, 16, 15, 0], [30, 9, 12, .5]].forEach(([x, y, w, p]) => {      // loose shreds higher up
        const cx = x + 4 * wave(t, p); g.paint((a, b, ix, iy) => { const e = oval(a, b, cx + 3, y, w / 1.7, 1.9 - .4 * Math.sin(a)); return e < .55 || (e < 1 && (ix + iy) % 2 === 0) ? r.f[2] : null; }, 200);
      });
    }
  });

  add({
    id: 'lightning', still: 0.05,
    palette: { y: '#f08a1e #ffc62e #ffe96a #fffbd0 #ffffff', v: '#4a3ac0 #8a7cff #d4ceff', out: '#3a1a5c' },
    draw(g, t, r) {
      const s = Math.floor(t * 4), hot = 1 - frac(t * 4), j = (i, k) => (hash(i, s, k) - .5) * 2.4;   // four strokes down one channel
      const P = [[29 + j(1, 1), 2], [11 + j(2, 1), 26 + j(2, 2)], [21.5, 25.5], [15 + j(4, 1), 46], [38 + j(5, 1), 18.5 + j(5, 2)], [27, 19], [36 + j(7, 1), 2]];
      const near = (x, y, m) => inPoly(P, x, y) || [[m, 0], [-m, 0], [0, m], [0, -m]].some(([a, b]) => inPoly(P, x + a, y + b));
      g.paint((x, y, ix, iy) => (ix + iy) % 2 === 0 && near(x, y, 2 + 3.4 * hot) ? r.v[1] : null, 110);
      const fork = (x, y, dir, seed) => {
        const pts = [[x, y, 1.5]]; for (let i = 1; i < 5; i++) pts.push([x + dir * i * 3.1 + (hash(i, s, seed) - .5) * 4, y + i * 3.6 + (hash(i, s, seed + 1) - .5) * 3, 1.5 - i * .22]);
        tube(g, pts, () => r.v[2], r.v[0]);
      };
      if (hot > .35) { fork(12, 25, -1, 5 + s); fork(33, 23, 1, 9 + s); }
      const L = new Grid().poly(P, (x, y) => {
        const inside = m => [[m, 0], [-m, 0], [0, m], [0, -m]].every(([a, b]) => inPoly(P, x + a, y + b));
        return r.y[inside(3) ? (hot > .5 ? 4 : 3) : inside(1.6) ? (hot > .5 ? 3 : 2) : inPoly(P, x + 1.4, y + 1.4) ? 2 : 1];
      });
      g.over(L.outline(r.out[0]));
    }
  });

  add({
    id: 'shadow',
    palette: { g: '#b8803c #dcaa54 #f6d27c #ffeeb0', dark: '#120d26 #1f1840', rock: '#3a3350 #5a5072 #857a98 #b8aec0 #efe6da', out: '#231a38' },
    draw(g, t, r) {
      const cx = 24, cy = 33, a = .42 + .34 * wave(t), len = 20 + 2 * wave(t, .25);   // the shadow swings as the light moves
      body(g, (x, y) => {
        const e = oval(x, y, cx, cy, 22, 10.5); if (e > 1) return oval(x, y - 2.5, cx, cy, 22, 10.5) < 1 && y > cy ? r.g[0] : null;
        return r.g[e > .88 ? 3 : noise(x * .4, y * .7, 5) > .68 ? 1 : 2];
      }, r.out[0]);
      hollow(g, (x, y) => {                                              // cut from the ground, so it shows as a gap in silhouette
        const dx = x - 17, dy = (y - 32) * 2, u = dx * Math.cos(a) + dy * Math.sin(a), v = -dx * Math.sin(a) + dy * Math.cos(a);
        const w = 6.6 + u * .05; return u > 0 && u < len + 5 && Math.abs(v) < w * (u > len ? Math.sqrt(Math.max(0, 1 - ((u - len) / 5) ** 2)) : 1) && oval(x, y, cx, cy, 21, 10.2) < 1 ? r.dark[1] : null;
      }, 125);
      body(g, (x, y) => {                                                // standing stone
        const k = (y - 5) / 29, w = 5.6 + 1.6 * k, c = 14.5 + noise(y * .3, 2, 4); if (k > 1 || Math.abs(x - c) > w || y < 6 + (x - c + w) * .75 + (x > c ? 2 : 0)) return null;
        const q = (x - c) / w; return pick(r.rock, clamp((q < -.45 ? .86 : q < .25 ? .6 : .2) + (noise(x * .6, y * .4, 7) - .5) * .3, 0, .99));
      }, r.out[0]);
    }
  });

  add({
    id: 'storm', still: 0.6,
    palette: { c: '#262a48 #3a4168 #565f8a #7a86ac #a6b2cc #d4deea', fl: '#fff3b0 #ffffff', bolt: '#f0a02a', w: '#5fb0dc #b4e4f6', out: '#12142c' },
    draw(g, t, r) {
      for (let i = 0; i < 11; i++) {                                     // rain driven sideways
        const u = frac(t * 2 + hash(i, 1)), x = 13 + i * 3.3 - 9 * u, y = 28 + 17 * u;
        g.line(x, y, x - 2, y + 4, r.w[i % 2]);
      }
      const flash = Math.max(blink(t, .55, .14), .8 * blink(t, .72, .1));
      const ring = (cy, rx, ry, n, R, dir, p) => [...Array(n)].map((_, i) => { const a = TAU * (i + dir * t) / n + p; return [24 + rx * Math.cos(a), cy + ry * Math.sin(a), R + .9 * Math.sin(a * 2 + p), 2.5 * Math.sin(a)]; });
      const cloud = new Grid(), deck = (list, lift) => billow(cloud, list, r.c, null, lift);   // three decks churning against each other
      deck([...ring(27, 11, 1.6, 9, 4.3, 1, 2), [24, 26, 6]], -.24);
      deck([...ring(19, 13.5, 2, 10, 5, -1, 1), [18, 19, 6], [30, 19, 6]], -.14);
      deck([...ring(10, 16.5, 1.8, 13, 4.8, 1, 0), [12, 9, 6], [24, 8, 6.6], [36, 9, 6]], -.02);
      g.over(cloud.outline(r.out[0]));
      if (flash > .3) {
        for (let y = 0; y < 34; y++) for (let x = 0; x < 48; x++) { const k = r.c.indexOf(g.get(x, y)); if (k >= 0 && Math.hypot(x - 26, (y - 24) * 1.3) < 15 * flash) g.px(x, y, k > 2 ? r.fl[0] : r.c[k + 3]); }   // lit from within
        tube(g, [[27, 29, 1.6], [22, 36, 1.5], [27, 36.5, 1.3], [23, 46, .8]], () => r.fl[1], r.bolt[0]);
      }
    }
  });

  add({
    id: 'sunlight', still: 0.1,
    palette: { l: '#f0a02a #ffc94a #ffe384 #fff6c8 #ffffff', c: '#8fa6d4 #b4c8e8 #d8e6f6 #f4faff #ffffff', out: '#4a5a94', warm: '#a8621a' },
    draw(g, t, r) {
      const sx = 19, sy = 10, beam = (x, y) => {                         // shafts fanning out below the cloud
        const a = (x - sx) / (y - sy + 8); for (let i = 0; i < 5; i++) { const c = -.36 + i * .245, w = .062 + .018 * wave(t, i * .37); if (Math.abs(a - c) < w) return Math.abs(a - c) / w; }
        return null;
      };
      g.paint((x, y) => { if (y < 17 || y > 45) return null; const b = beam(x, y); return b == null ? null : r.l[b < .5 ? 3 : 2]; }, 235);
      g.paint((x, y, ix, iy) => y > 39 && beam(x, y) != null && (ix + iy) % 2 ? r.l[1] : null, 160);
      body(g, (x, y) => { const d = Math.hypot(x - sx, y - sy); return d > 8.5 ? null : r.l[d < 4.5 ? 4 : d < 6.5 ? 3 : 2]; }, r.warm[0]);
      billow(g, [[9, 19, 5, 0], [17, 17, 6, .3], [27, 14, 7.5, .5], [36, 17, 6, .7], [42, 20.5, 3.6, .9], [24, 19.5, 5.5, .2], [32, 20, 5, .6]].map(([x, y, R, p]) => [x + .8 * wave(t, p), y + .3 * wave(t, p + .2), R + .3 * wave(t, p + .5)]), r.c, r.out[0]);
      motes(g, t, 9, (u, i) => [8 + hash(i, 3) * 32 + 2 * wave(u, i * .2), 44 - 18 * u], () => r.l[4]);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
