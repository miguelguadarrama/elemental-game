/* Shape families shared by Tier 4 onwards: materials, solids, flat work, fire and water, animals, people,
 * buildings, vehicles and worlds. lib.js holds the general shapes these are built from.
 *
 * Conventions
 *  - `rm` is a colour ramp (dark to light), `out` an outline colour or null, `v` a base brightness in 0..1.
 *  - `tex` adds surface detail. It returns undefined for no change, a number below 2 to lighten or darken,
 *    a colour, or null for a hole. */
(function (root) {
  'use strict';
  const { N, TAU, clamp, mix, frac, wave, hash, noise, ramp, pick, Grid, inPoly, lambert, sparkle } = root.EL;
  const { body, billow, ball, solid } = root.LIB;

  /* ================= MATERIALS ================= */
  const M = Object.fromEntries(Object.entries({
    out: '#15132a',
    wood: '#4a2a22 #6e4129 #97603a #be8850 #dfb374', bark: '#33211f #4e3329 #6d4a35 #8d6646 #ad865d',
    iron: '#23273a #3b425a #5a647e #828da6 #b1bccf #e2e9f2', steel: '#33415e #546788 #7f94b4 #aebfd6 #dbe6f2 #ffffff',
    dark: '#12121f #1f2033 #31344b #4a4f69 #6b718c', white: '#7f8db0 #aab6d0 #d0d9e8 #edf2f8 #ffffff',
    brass: '#6b3a16 #a0651d #d09a2e #f2c94e #ffeb9c', gold: '#8a4a12 #c97f18 #f5b52a #ffdc5c #fff6bd',
    copper: '#5c2418 #8f3e24 #c4643a #e89161 #ffc79c', bronze: '#4a2c14 #7a4c1e #ab7430 #d4a04c #f4d28a',
    brick: '#5a2020 #86332a #b14c36 #d06e4c #e99971', stone: '#383a52 #565a74 #7c819a #a5aabd #d0d3dd',
    leaf: '#143f34 #1d6640 #379447 #6bc04a #b6e567', grass: '#1f5a3a #38864a #6fb84c #b4dc6a', soil: '#2f1d1e #4c2f28 #6e4734 #916446 #b5875f',
    sand: '#a8713f #c98f52 #e8bd70 #f8d991 #fff0c0', water: '#10336f #155092 #1b76b4 #2ba3cd #63d1dc #c6f6f2', ice: '#3f86c8 #6db8e8 #9fdcf6 #c8f0fc #ffffff',
    fire: '#c22a18 #f0561a #ff8f22 #ffc83a #fff2a4', smoke: '#3b3d55 #5a5d78 #80849c #aaafc2 #d5d8e2', cloud: '#8494bd #a9b8d8 #cbd7ea #e8eff8 #ffffff',
    skin: '#8a4a34 #b96e4a #dd9a6c #f3c094', brown: '#4a2a20 #6e4230 #8f5c40 #b98560', hair: '#241726 #3c2630 #5c3b38',
    red: '#5e1428 #962033 #cc3540 #ee6455 #ffa186', blue: '#1a2566 #26429a #356bd0 #5e9cf0 #a6d2ff', green: '#12463a #1b6e48 #2fa057 #67cc6e #b4f09a',
    yellow: '#94520e #cf8716 #f4b92c #ffde62 #fff6bc', purple: '#2e1a5c #4e2f94 #7a50cc #a985f0 #dac4ff', pink: '#7a1f56 #b83a7c #e8649c #ff9cbc #ffd5de',
    teal: '#0d3f4c #14676c #219a92 #55cbb4 #aff2d4', orange: '#8a2e12 #c4511a #f07f26 #ffae4c #ffdc98',
    paper: '#a08050 #ccae78 #ead6a2 #f8ecc8 #fffbe8', leather: '#44231c #6b3a26 #935632 #b97a48 #dba670', bone: '#8c7a6a #bdac94 #e2d6ba #f7f0dc',
    glass: '#3a78a8 #6bb0d4 #a4dcee #d6f5fa #ffffff', screen: '#081c38 #0d3c66 #1677a4 #3cc6e0 #b6fbff', lamp: '#d8791c #ffb52e #ffe06a #fffad0',
    solar: '#0f1c50 #1a3484 #2a57b8 #4f8fe0 #a8d8ff', space: '#0b0a1f #161334 #2a2256 #4b3a86', moon: '#5a5c78 #8386a0 #aeb0c2 #d4d5dc #f4f4f2',
    neon: '#0a5c78 #12a0b8 #3ee6e6 #b4fff6 #ffffff', plasma: '#5a1aa0 #a030d8 #ee5cf0 #ffaef4 #ffffff', wool: '#a59aa8 #cbc1c6 #e9e3e0 #fbf8f2',
    concrete: '#4c4f60 #6d7182 #9094a2 #b3b6c0 #d6d8dc', lung: '#8c2c4c #cc5468 #f08c8c #ffc4b8'
  }).map(([k, v]) => [k, ramp(v)]));
  const OUT = M.out[0];

  /* Register an element. Its first ramp is also the colour of its card. */
  const add = (id, palette, draw, still) => root.ELEMENTS.push({ id, palette, draw, still, ramps: Object.fromEntries(Object.entries(palette).map(([k, v]) => [k, ramp(v)])) });

  /* ================= PAINTING ================= */
  const tone = (rm, v, x, y, tex) => {
    if (tex) { const q = tex(x, y, v); if (q === null) return null; if (q !== undefined) { if (q >= 2) return q; v += q; } }
    return pick(rm, clamp(v, 0, .99));
  };
  /* Like body, but keeps single-pixel detail. */
  function raw(g, shade, out) { const L = new Grid().paint(shade); if (out != null) L.outline(out); g.over(L); return L; }
  /* Draw several parts, then outline them as one object. */
  function group(g, out, fn, dx = 0, dy = 0) { const L = new Grid(); fn(L); if (out != null) L.outline(out); g.over(L, Math.round(dx), Math.round(dy)); return L; }
  function mirror(g, fn) { const L = new Grid(); fn(L); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; if (L.c[i] >= 0) g.px(N - 1 - x, y, L.c[i], L.a[i]); } }
  const rot = (pts, a, cx = 24, cy = 24) => pts.map(([x, y, ...z]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a), ...z]);
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];

  /* Flat plate with a lit upper-left edge and a shaded lower-right edge. */
  function plate(g, pts, rm, out = OUT, v = .55, tex, bevel = .2) {
    return raw(g, (x, y) => {
      if (!inPoly(pts, x, y)) return null;
      const lit = !inPoly(pts, x - 1, y) || !inPoly(pts, x, y - 1), dim = !inPoly(pts, x + 1, y) || !inPoly(pts, x, y + 1);
      return tone(rm, v + (lit ? bevel : dim ? -bevel : 0), x, y, tex);
    }, out);
  }
  /* The same as a rectangle with corners of radius rad. tex gets coordinates inside the box. */
  function box(g, X, Y, w, h, rm, out = OUT, v = .55, rad = 0, tex, bevel = .2) {
    const inside = (x, y) => { x -= X; y -= Y; if (x < 0 || y < 0 || x > w || y > h) return false; const a = Math.max(rad - x, x - w + rad, 0), b = Math.max(rad - y, y - h + rad, 0); return a * a + b * b <= rad * rad + .01; };
    return raw(g, (x, y) => !inside(x, y) ? null : tone(rm, v + (!inside(x - 1, y) || !inside(x, y - 1) ? bevel : !inside(x + 1, y) || !inside(x, y + 1) ? -bevel : 0), x - X, y - Y, tex), out);
  }
  /* Lit ellipse. */
  function egg(g, cx, cy, rx, ry, rm, out = OUT, tex, a = 0) {
    const c = Math.cos(a), s = Math.sin(a);
    return raw(g, (x, y) => {
      const u = ((x - cx) * c + (y - cy) * s) / rx, w = (-(x - cx) * s + (y - cy) * c) / ry, d = u * u + w * w; if (d > 1) return null;
      return tone(rm, .12 + .88 * lambert(u * c - w * s, u * s + w * c, Math.sqrt(1 - d)), u, w, tex);
    }, out);
  }
  /* Round limb through pts [x, y, radius], lit as a cylinder. tex(k along, q across). */
  function limb(g, pts, rm, out = OUT, tex, lift = 0) {
    const n = pts.length - 1;
    return raw(g, (x, y) => {
      let best = 1, nx = 0, ny = 0, k = 0, q = 0;
      for (let i = 0; i < n; i++) {
        const [ax, ay, ar] = pts[i], [bx, by, br] = pts[i + 1], dx = bx - ax, dy = by - ay, m = dx * dx + dy * dy || 1;
        const u = clamp(((x - ax) * dx + (y - ay) * dy) / m), r = ar + (br - ar) * u, ox = (x - ax - dx * u) / r, oy = (y - ay - dy * u) / r, d = Math.hypot(ox, oy);
        if (d < best) { best = d; nx = ox; ny = oy; k = (i + u) / n; q = dx * oy - dy * ox < 0 ? -d : d; }
      }
      return best < 1 ? tone(rm, lift + .14 + .84 * lambert(nx, ny, Math.sqrt(1 - best * best)), k, q, tex) : null;
    }, out);
  }
  /* Map fn(u, v) onto the quadrilateral A (top left), B, C, D (bottom left). */
  function quad(g, [A, B, C, D], fn, out = OUT) {
    const ex = B[0] - A[0], ey = B[1] - A[1], fx = D[0] - A[0], fy = D[1] - A[1], gx = A[0] - B[0] + C[0] - D[0], gy = A[1] - B[1] + C[1] - D[1];
    const X = (a, b, c, d) => a * d - b * c, k2 = X(gx, gy, fx, fy);
    return raw(g, (x, y) => {
      if (!inPoly([A, B, C, D], x, y)) return null;
      const hx = x - A[0], hy = y - A[1], k1 = X(ex, ey, fx, fy) + X(hx, hy, gx, gy), k0 = X(hx, hy, ex, ey);
      let v; if (Math.abs(k2) < .001) v = -k0 / k1; else { const w = Math.sqrt(Math.max(0, k1 * k1 - 4 * k0 * k2)); v = (-k1 - w) / (2 * k2); if (v < -.001 || v > 1.001) v = (-k1 + w) / (2 * k2); }
      const dx = ex + gx * v, dy = ey + gy * v, u = Math.abs(dx) > Math.abs(dy) ? (hx - fx * v) / dx : (hy - fy * v) / dy;
      return fn(clamp(u), clamp(v), x, y);
    }, out);
  }

  /* ================= SOLIDS ================= */
  /* Turned object: prof is [[y, radius], ...] from top to bottom. o.ry flattens the ends, o.cap is the ramp of the
   * open or closed top (false for none), o.rot is [angle, x, y]. tex(a, y): a runs -.5.. .5 around the front. */
  function lathe(g, cx, prof, rm, out = OUT, o = {}) {
    const ry = o.ry == null ? .28 : o.ry, y0 = prof[0][0], y1 = prof[prof.length - 1][0], n = prof.length;
    const R = y => { if (y <= y0) return prof[0][1]; for (let i = 1; i < n; i++) if (y <= prof[i][0]) { const [a, p] = prof[i - 1], [b, q] = prof[i]; return b === a ? q : mix(p, q, (y - a) / (b - a)); } return prof[n - 1][1]; };
    const [a, px, py] = o.rot || [0, 0, 0], c = Math.cos(a), s = Math.sin(a), top = R(y0);
    return raw(g, (X, Y) => {
      const x = px + (X - px) * c + (Y - py) * s, y = py - (X - px) * s + (Y - py) * c, dx = x - cx;
      if (o.cap !== false && top > .9 && ry > 0) { const e = (dx / top) ** 2 + ((y - y0) / (top * ry)) ** 2; if (e <= 1) return tone(o.cap || rm, o.cap ? (e > .62 ? .3 : .55 + dx / top * .2) : .8, dx / top, (y - y0) / (top * ry), o.capTex); }
      let r = R(y), q = dx / r; if (Math.abs(q) >= 1.25) return null;
      let ys = y - ry * r * Math.sqrt(Math.max(0, 1 - q * q)); r = R(ys); q = dx / r; if (Math.abs(q) >= 1) return null;
      const z = Math.sqrt(1 - q * q); ys = y - ry * r * z; if (ys < y0 || ys > y1) return null;
      const d = R(ys + .5) - R(ys - .5), nx = q * c + d * s, ny = q * s - d * c;
      return tone(rm, .1 + .9 * lambert(nx, ny, z), Math.asin(q) / Math.PI, ys, o.tex);
    }, out);
  }
  /* Box seen from the front, with its top and right side showing. */
  function crate(g, x, y, w, h, d, rm, out = OUT, o = {}) {
    const k = o.k || .6;
    return raw(g, (X, Y) => {
      const u = X - x, v = Y - y; if (u >= 0 && u <= w && v >= 0 && v <= h) return tone(o.rm || rm, .56 + (u < 1 || v < 1 ? .14 : 0), u, v, o.front);
      const e = -v / k; if (v < 0 && e <= d && u - e >= 0 && u - e <= w) return tone(o.rt || rm, .82, u - e, e / d, o.top);
      const s = u - w; if (s > 0 && s <= d && v + s * k >= 0 && v + s * k <= h) return tone(o.rs || rm, .24, s, v + s * k, o.side);
      return null;
    }, out);
  }
  /* Isometric block. (ox, oy) is the far corner of the top; a runs down-right, b down-left, h is the height.
   * top(u, v), left(u, depth), right(v, depth) add detail. */
  function iso(g, ox, oy, a, b, h, rm, out = OUT, o = {}) {
    return raw(g, (x, y) => {
      const X = x - ox, Y = (y - oy) * 2, u = (X + Y) / 2, v = (Y - X) / 2;
      if (u >= 0 && u <= a && v >= 0 && v <= b) return tone(o.rt || rm, .84, u, v, o.top);
      const p = X + b, q = y - oy - (p + b) / 2; if (p >= 0 && p < a && q >= 0 && q <= h) return tone(o.rl || rm, .54 + (q < 1 ? .1 : 0), p, q, o.left);
      const w = a - X, z = y - oy - (a + w) / 2; if (w >= 0 && w <= b && z >= 0 && z <= h) return tone(o.rr || rm, .22 + (z < 1 ? .1 : 0), b - w, z, o.right);
      return null;
    }, out);
  }
  const isoP = (ox, oy) => (u, v, z = 0) => [ox + u - v, oy + (u + v) / 2 - z];
  /* Pitched roof over an isometric block, ridge running along a. */
  function gable(g, ox, oy, a, b, h, rm, wall, out = OUT, over = 1.5) {
    const P = isoP(ox, oy), o = over;
    plate(g, [P(a, 0), P(a, b), P(a, b / 2, h)], wall, null, .22, null, 0);
    quad(g, [P(-o, b / 2, h), P(a + o, b / 2, h), P(a + o, b + o, -o * .5), P(-o, b + o, -o * .5)], (u, v) => pick(rm, .7 - v * .15 - (frac(v * 4) < .28 ? .22 : 0) - (hash(Math.floor(u * 7 + Math.floor(v * 4) * .5), Math.floor(v * 4), 3) - .5) * .16), out);
    plate(g, [P(a + o, b / 2, h), P(a + o, -o, -o * .5), P(a + o - 1.6, -o, -o * .5 + 1), P(a + o - 1.6, b / 2, h)], rm, out, .2, null, 0);
  }
  /* Signed distances for solid(). turn() spins a shape about the vertical axis. */
  const S = {
    sph: (x, y, z, r) => Math.hypot(x, y, z) - r,
    box: (x, y, z, a, b, c, r = 0) => { const p = Math.abs(x) - a + r, q = Math.abs(y) - b + r, s = Math.abs(z) - c + r; return Math.hypot(Math.max(p, 0), Math.max(q, 0), Math.max(s, 0)) + Math.min(0, Math.max(p, q, s)) - r; },
    cyl: (x, y, z, R, h, r = 0) => { const p = Math.hypot(x, z) - R + r, q = Math.abs(y) - h + r; return Math.hypot(Math.max(p, 0), Math.max(q, 0)) + Math.min(0, Math.max(p, q)) - r; },
    tor: (x, y, z, R, r) => Math.hypot(Math.hypot(x, z) - R, y) - r,
    turn: (f, a) => { const c = Math.cos(a), s = Math.sin(a); return (x, y, z) => f(x * c + z * s, y, z * c - x * s); }
  };
  const form = (g, dist, rm, out = OUT, pitch = .5, tex) => solid(g, dist, (l, x, y, z) => { let v = .1 + l * .9; if (tex) { const q = tex(x, y, z, l); if (q !== undefined) { if (q >= 2) return q; v += q; } } return pick(rm, clamp(v, 0, .99)); }, out, pitch);

  /* ================= FIRE, SMOKE, WATER, SKY ================= */
  function flame(g, x, y, w, h, t, rm = M.fire, out = M.red[0], p = 0) {
    return body(g, (px, py) => {
      const k = (y - py) / h; if (k < 0 || k > 1) return null;
      const c = x + w * .55 * k * Math.sin(TAU * (t * 2 - k * .9 + p)), half = w * Math.pow(Math.sin(Math.PI * Math.pow(k * .93 + .07, .62)), .8) * (1 + .16 * Math.sin(TAU * (t * 3 + k * 1.6 + p)));
      const d = Math.abs(px - c) / half; if (d > 1) return null;
      return pick(rm, clamp(1.12 - d * .62 - k * .62, 0, .99));
    }, out);
  }
  /* A bed of tongues. */
  function fire(g, x, y, w, h, t, rm = M.fire, out = M.red[0]) {
    group(g, out, L => { flame(L, x - w * .55, y, w * .5, h * .62, t, rm, null, .3); flame(L, x + w * .55, y, w * .5, h * .7, t, rm, null, .7); flame(L, x, y, w * .72, h, t, rm, null, 0); });
  }
  /* Puffs rising from (x, y), growing and thinning as they go. */
  function smoke(g, x, y, t, o = {}) {
    const { n = 5, rise = 18, dx = 5, r = 3.4, rm = M.smoke, out = OUT, p = 0, speed = 1 } = o, list = [];
    for (let i = 0; i < n; i++) { const u = frac(t * speed + i / n + p); list.push([x + dx * Math.pow(u, 1.3) + Math.sin(TAU * (u + i * .3)) * r * .3, y - rise * u, r * (.45 + .75 * u) * Math.min(1, (1 - u) * 4)]); }
    return billow(g, list.filter(q => q[2] > .6), rm, out);
  }
  /* Round pool with rings running outward. */
  function pool(g, cx, cy, rx, ry, t, rm = M.water, out = OUT, n = 2.4) {
    return raw(g, (x, y) => { const e = Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2); return e > 1 ? null : rm[clamp((frac(e * n - t) < .24 ? 3 : 2) - (e > .82 ? 1 : 0), 0, rm.length - 1)]; }, out);
  }
  /* Band of sea with a moving crest, from y down to y1. */
  function sea(g, y, t, o = {}) {
    const { x0 = 2, x1 = 46, y1 = 45, amp = 1.2, len = 15, rm = M.water, out = OUT, dir = 1, p = 0 } = o, top = x => y + amp * Math.sin(TAU * (x / len - dir * t + p));
    return raw(g, (x, Y) => {
      if (x < x0 || x > x1 || Y < top(x) || Y > y1 - Math.pow(Math.abs((x - (x0 + x1) / 2) / ((x1 - x0) / 2)), 6) * 4) return null;
      const d = Y - top(x); if (d < 1.1) return rm[rm.length - 1];
      return rm[clamp((frac((x + 6 * Math.sin(d * .9)) / len - dir * t + d * .13) < .2 && d > 2 ? 4 : d < 3 ? 3 : d < 7 ? 2 : 1), 0, rm.length - 1)];
    }, out);
  }
  /* Twinkling background specks, faint enough to stay out of the silhouette. */
  function stars(g, t, n = 12, seed = 5, c = 0xe8ecff) {
    for (let i = 0; i < n; i++) { const x = 1 + hash(i, seed) * 46, y = 1 + hash(i, seed + 1) * 46, k = .5 + .5 * wave(t, hash(i, seed + 2)); if (g.get(Math.floor(x), Math.floor(y)) < 0) g.px(x, y, c, 40 + 86 * k); }
  }
  /* Arcs travelling out from (x, y) between angles a0 and a1. */
  function arcs(g, x, y, a0, a1, R, t, c, n = 3, r0 = 3, w = 1.1) {
    g.paint((px, py) => { const d = Math.hypot(px - x, py - y), a = Math.atan2(py - y, px - x); let q = a; while (q < a0) q += TAU; if (q > a1 || d < r0 || d > R) return null; const k = frac((d - r0) / (R - r0) * n - t) * (R - r0) / n; return k < w ? (typeof c === 'number' ? c : c[clamp(Math.floor((1 - (d - r0) / (R - r0)) * c.length), 0, c.length - 1)]) : null; });
  }
  /* Soft glow behind a light source. */
  function glow(g, cx, cy, R, c, k = 1) {
    g.paint((x, y, ix, iy) => { const d = Math.hypot(x - cx, y - cy) / R; return d < 1 && ((ix + iy) % 2 === 0 || d < .45) && g.get(ix, iy) < 0 ? c : null; }, 90 * k);
  }

  /* ================= PLANTS ================= */
  function tree(g, x, foot, h, R, t = 0, o = {}) {
    const { rm = M.leaf, trunk = M.bark, out = OUT, p = 0, w = 2 } = o, s = .8 * wave(t, p), top = foot - h + R;
    limb(g, [[x, foot, w * 1.25], [x + .4, foot - h * .3, w * .85], [x + s * .4, top + R * .4, w * .7]], trunk, out);
    return billow(g, [[-.72, .32, .56, 0], [.74, .36, .54, .3], [-.42, -.3, .62, .5], [.44, -.28, .6, .8], [0, .12, .76, .2], [0, -.62, .5, .6]].map(([a, b, c, q]) => [x + a * R + s + .3 * wave(t, q), top + b * R + .3 * wave(t, q + .3), c * R]), rm, out);
  }
  function tuft(g, x, y, t, rm = M.grass, n = 3, h = 4) { for (let i = 0; i < n; i++) { const dx = (i - (n - 1) / 2); for (let k = 0; k < h - Math.abs(dx); k++) g.px(x + dx * (1 + k * .4) + wave(t, i * .1) * k * .22, y - k, rm[clamp(1 + Math.floor(k / h * rm.length), 0, rm.length - 1)]); } }

  /* ================= ANIMALS ================= */
  /* Four-legged animal walking to the right. The parts share one outline. Callbacks receive the joints. */
  function beast(g, t, o) {
    const q = Object.assign({ x: 23, foot: 43, len: 16, leg: 12, w: 2, chest: 6.6, mid: 6, hip: 6.2, rise: 0, neck: [6, -7, 3.4], head: [3.6, 3.2], snout: [4.5, 1.2, 2.1], stride: 3, lift: 2, rm: M.brown, out: OUT, eye: 0x120c1c, speed: 1 }, o);
    const bob = .5 * Math.sin(TAU * (t * 2 * q.speed)), y = q.foot - q.leg - q.mid * .45 + bob, H = [q.x - q.len / 2, y], C = [q.x + q.len / 2, y - q.rise];
    const n = [C[0] + q.neck[0], C[1] + q.neck[1] + .7 * wave(t, .1)], sn = [n[0] + q.snout[0], n[1] + q.snout[1]], J = { hip: H, chest: C, head: n, snout: sn, t, q };
    const far = q.rf || q.rm.map((_, i) => q.rm[Math.max(0, i - 1)]);
    const leg = (L, jx, jy, p, rm, hind) => {
      const a = TAU * (t * q.speed + p), fx = jx + q.stride * Math.cos(a), fy = q.foot - q.lift * Math.max(0, Math.sin(a)), kx = (jx + fx) / 2 + (hind ? -1 : .8) * (1 + .5 * Math.max(0, Math.sin(a))), ky = (jy + fy) / 2;
      limb(L, [[jx, jy, q.w * 1.5], [kx, ky, q.w], [fx, fy - q.w * .5, q.w * .85]], rm, null);
      if (q.hoof) { L.px(fx - 1, fy - 1, q.hoof); L.px(fx, fy - 1, q.hoof); if (q.w > 1.7) L.px(fx + 1, fy - 1, q.hoof); }
    };
    if (q.back) q.back(g, J);
    group(g, q.out, L => { leg(L, H[0] + 2.5, H[1] + 1, .5, far, true); leg(L, C[0] + 1.5, C[1] + 1, 0, far); });
    return group(g, q.out, L => {
      if (q.tail) q.tail(L, J);
      limb(L, [[H[0], H[1], q.hip], [(H[0] + C[0]) / 2, (H[1] + C[1]) / 2 + (q.sag || 0), q.mid], [C[0], C[1], q.chest]], q.rm, null, q.tex);
      leg(L, H[0] - .5, H[1] + q.hip * .3, .05, q.rm, true); leg(L, C[0] - 1, C[1] + q.chest * .3, .55, q.rm);
      if (q.mane) q.mane(L, J);
      limb(L, [[C[0] + 1, C[1] - 1, q.chest * .72], [n[0], n[1], q.neck[2]]], q.rm, null, q.texNeck);
      if (q.earBack) q.earBack(L, J);
      limb(L, [[n[0], n[1], q.head[0]], [sn[0], sn[1], q.snout[2]]], q.rm, null, q.texHead);
      if (q.eye != null) { L.px(n[0] + q.head[0] * .45, n[1] - q.head[1] * .25, q.eye); }
      L.px(sn[0] + q.snout[2] - 1.2, sn[1] - .6, q.nose || q.rm[0]);
      if (q.front) q.front(L, J);
    });
  }
  /* Bird. o.fly: wings beat, seen from the side. Otherwise perched on (x, y). Faces right. */
  function fowl(g, x, y, s, t, o = {}) {
    const { rm = M.brown, belly = null, beak = M.gold, wing = rm, out = OUT, fly = false, legs = true, neck = 0, tail = 1, span = 1 } = o, b = fly ? .8 * s * wave(t * 1, .25) : .3 * wave(t);
    y += b;
    const hx = x + 6.5 * s, hy = y - (4.5 + neck) * s, beat = Math.sin(TAU * t);
    const vane = (L, dx, up, rw, len) => {                              // spread wing of overlapping feathers
      for (let i = 5; i >= 0; i--) { const k = i / 5, a = -Math.PI / 2 - .5 - k * .75 * (1 - .3 * up), l = len * s * (1 - .42 * k) * span; const e = [x + dx * s - Math.cos(a) * -l * .55 - k * 3 * s, y - 1.5 * s - l * up * (1 - .35 * k)]; limb(L, [[x + dx * s, y - 1.5 * s, 2.1 * s], [(x + dx * s + e[0]) / 2 + 1.5 * s, (y - 1.5 * s + e[1]) / 2, 2 * s], [e[0], e[1], .8 * s]], rw, null, (u) => u > .8 ? -.2 : undefined); }
    };
    const dimW = wing.map((_, i) => wing[Math.max(0, i - 1)]);
    if (fly) group(g, out, L => vane(L, 2.5, .25 + .75 * beat, dimW, 15));
    if (legs && !fly) [-1.2, 1.6].forEach(d => { g.line(x + d * s, y + 4 * s, x + d * s, y + 8 * s - b, beak[1]); g.px(x + d * s + 1, y + 8 * s - b, beak[1]); });
    group(g, out, L => {
      for (let i = 0; i < 3; i++) limb(L, [[x - 5 * s, y, 2 * s], [x - (10 + 2.5 * tail) * s, y + (i - .6) * 1.7 * s - 1, .9 * s]], wing, null);
      limb(L, [[x - 5 * s, y, 2.6 * s], [x, y + .6 * s, 5 * s], [x + 4 * s, y - 1 * s, 4 * s]], rm, null, (k, q) => belly && q > .1 ? belly[clamp(Math.floor((1.1 - q * .5) * belly.length) - 1, 0, belly.length - 1)] : undefined);
      limb(L, [[x + 4 * s, y - 1.5 * s, 3.1 * s], [hx, hy, 2.9 * s]], rm, null);
      plate(L, [[hx + 2 * s, hy - 1.2 * s], [hx + 5.8 * s, hy + .7 * s], [hx + 2 * s, hy + 1.7 * s]], beak, null, .6);
      L.px(hx + 1 * s, hy - .8 * s, o.eye == null ? 0x120c1c : o.eye);
      if (!fly) limb(L, [[x + 1.5 * s, y - 1 * s, 2.7 * s], [x - 7 * s, y + 1.4 * s, 1.1 * s]], wing, null, (k, q) => Math.abs(q) > .75 ? -.25 : frac(k * 3.5) < .25 ? -.18 : undefined);
      if (o.head) o.head(L, hx, hy, s);
    });
    if (fly) group(g, out, L => vane(L, .5, .25 + .75 * beat, wing, 17));
    return [hx, hy];
  }

  /* ================= PEOPLE ================= */
  /* Figure standing on `foot`, h pixels tall. Arm angles are [shoulder, elbow], 0 hanging down, positive to the right.
   * Returns the hands and head, so tools can be placed. */
  function person(g, x, foot, h, t = 0, o = {}) {
    const s = h / 32, { skin = M.skin, hair = M.hair, top = M.leather, legs = M.leather, out = OUT, walk = 0, arms = [[-.35, -.1], [.35, .1]], robe = false, look = 1, bald = false } = o;
    const bob = (o.bob == null ? .4 : o.bob) * wave(t * (walk ? 2 : 1)) * s, sh = foot - 20.5 * s + bob, hip = foot - 11 * s + bob * .5, hy = foot - 26.5 * s + bob, R = 5.4 * s, lean = (o.lean || 0) * s, X = x + lean, hands = [];
    const arm = (L, side, [a, b]) => {
      const ex = X + side * 3.7 * s + Math.sin(a) * 5.4 * s, ey = sh + 1.4 * s + Math.cos(a) * 5.4 * s, px = ex + Math.sin(b) * 5.2 * s, py = ey + Math.cos(b) * 5.2 * s;
      limb(L, [[X + side * 3.5 * s, sh + 1.4 * s, 1.9 * s], [ex, ey, 1.6 * s], [px, py, 1.3 * s]], o.sleeve || top, null, k => k > (o.bare ? .15 : .82) ? skin[2] : undefined);
      hands.push([px, py]);
    };
    if (o.behind) o.behind(g, { x: X, X, sh, hip, hy, R, s });
    group(g, out, L => {
      const leg = (side, p) => { const a = walk ? walk * Math.sin(TAU * (t + p)) : side * .1; limb(L, [[x + side * 1.8 * s, hip, 2.4 * s], [x + side * 1.8 * s + Math.sin(a) * 5 * s, hip + 5.5 * s, 2 * s], [x + side * 1.9 * s + Math.sin(a) * 9 * s, foot - 1.4 * s - (walk ? Math.max(0, Math.cos(TAU * (t + p))) * 1.6 * s : 0), 1.7 * s]], legs, null, k => k > .82 ? (o.shoe || M.dark)[1] : undefined, side > 0 ? -.12 : 0); };
      if (!robe) { leg(1, .5); leg(-1, 0); }
      arm(L, look, arms[look > 0 ? 1 : 0]);
      if (robe) plate(L, [[X - 3.4 * s, sh - .5 * s], [X + 3.4 * s, sh - .5 * s], [x + 5.8 * s, foot], [x - 5.8 * s, foot]], top, null, .52, o.tex);
      else limb(L, [[X, sh + 2 * s, 4.1 * s], [x, hip, 3.5 * s]], top, null, o.tex);
      arm(L, -look, arms[look > 0 ? 0 : 1]);
      egg(L, X, hy, R, R * 1.02, skin, null);
      if (!bald) L.paint((px, py) => { const u = (px - X) / R, v = (py - hy) / R, d = u * u + v * v; return d < 1.12 && (v < -.32 - look * u * .22 || u * look < -.55) ? hair[u + v < -.7 ? Math.min(2, hair.length - 1) : 1] : null; });
      if (s > .55) { L.px(X + look * 1.2 * s - 1.4 * s, hy + .6 * s, 0x1a1020); L.px(X + look * 1.2 * s + 1.6 * s, hy + .6 * s, 0x1a1020); }
      if (o.front) o.front(L, { x: X, X, sh, hip, hy, R, s });
    });
    const res = { hands: look > 0 ? [hands[1], hands[0]] : hands, head: [X, hy], R, sh, hip, s };
    return res;
  }

  /* ================= MACHINES ================= */
  function wheel(g, x, y, R, a, o = {}) {
    const { tire = M.dark, rim = M.steel, tw = Math.max(1.4, R * .24), n = 6, out = OUT, disc = false, thick = .9 } = o;
    return raw(g, (px, py) => {
      const dx = px - x, dy = py - y, d = Math.hypot(dx, dy); if (d > R) return null;
      if (d > R - tw) return pick(tire, clamp(.42 - (dx + dy) / R * .3 + (d > R - 1 ? -.1 : .06), 0, .99));
      if (d < Math.max(1.1, R * .2)) return pick(rim, .7);
      const q = frac(((Math.atan2(dy, dx) - a) / TAU) * n), w = thick / (TAU * d / n);
      if (disc) return pick(rim, clamp(.55 - (dx + dy) / R * .3 - (q < .3 ? .2 : 0), 0, .99));
      return q < w || q > 1 - w ? pick(rim, .55 - dy / R * .2) : o.fill == null ? null : o.fill;
    }, out);
  }
  function gear(g, x, y, R, n, a, rm, out = OUT, o = {}) {
    const { th = Math.max(1.6, R * .2), hole = R * .26, ring = true } = o;
    return raw(g, (px, py) => {
      const dx = px - x, dy = py - y, d = Math.hypot(dx, dy), q = Math.abs(frac((Math.atan2(dy, dx) - a) / TAU * n) - .5), lim = R - th + th * clamp((q - .2) * 12);
      if (d > lim || d < hole) return null;
      const l = -(dx + dy) / d * .22;
      if (d > R - th - 1) return pick(rm, .52 + l); if (ring && d > R * .5 && d < R - th - 1) return pick(rm, .38 - l * .7);
      return pick(rm, clamp(.66 + l * .6 + (d < hole + 1.1 ? -.2 : 0), 0, .99));
    }, out);
  }
  /* Rows of lit windows, as a tex for box, crate or iso faces. */
  const windows = (o = {}) => (u, v) => {
    const { w = 2, h = 2, gx = 2, gy = 2, x0 = 2, y0 = 2, t = 0, lit = M.lamp, off = M.dark, x1 = 99, y1 = 99, k = .55, seed = 1 } = o, a = u - x0, b = v - y0;
    if (a < 0 || b < 0 || u > x1 || v > y1 || a % (w + gx) >= w || b % (h + gy) >= h) return undefined;
    const i = Math.floor(a / (w + gx)), j = Math.floor(b / (h + gy)), z = hash(i, j, seed); return z < k ? lit[wave(t, z * 7) > .92 ? 1 : 2] : off[2];
  };
  const bricks = (w = 5, h = 3, d = -.2) => (u, v) => { const j = Math.floor(v / h); return v % h < 1 || (u + (j % 2) * w / 2 + 50 * w) % w < 1 ? d : (hash(Math.floor((u + (j % 2) * w / 2) / w), j, 4) - .5) * .2; };
  const planks = (w = 4, d = -.2) => (u, v) => frac(u / w) < 1 / w ? d : (hash(Math.floor(u / w), 3) - .5) * .16;

  /* Cast bar of metal, seen from the front and above. gl moves a glint along it (0..1). */
  function ingot(g, x, y, w, h, rm, gl = -1, out = OUT) {
    const d = w * .2, k = h * .55, f = [[x, y + h], [x + d * .6, y], [x + w - d * .6, y], [x + w, y + h]], sh = q => a => Math.abs((a - x) / w - gl * 1.6 + .3 + q) < .09 ? .3 : 0;
    group(g, out, L => { plate(L, [[x + w - d * .6, y], [x + w - d * .6 + k, y - k], [x + w + k, y + h - k], [x + w, y + h]], rm, null, .2, null, .08); plate(L, f, rm, null, .5, sh(0), .12); plate(L, [[x + d * .6, y], [x + d * .6 + k, y - k], [x + w - d * .6 + k, y - k], [x + w - d * .6, y]], rm, null, .78, sh(-.1), .1); });
  }
  /* House front: (x, y) is the middle of its base. o: wall, roof, rh roof height, win ramp, door, chimney, tex. */
  function cottage(g, x, y, w, h, o = {}) {
    const { wall = M.paper, roof = M.red, rh = h * .8, lit = M.lamp, door = M.wood, over = 2, chimney = 0, n = 2, tex } = o, L = x - w / 2, T = y - h;
    if (chimney) box(g, x + w * chimney - 2, T - rh * .95, 4, rh * .8, M.brick, OUT, .5, 0, bricks(3, 2));
    plate(g, [[L, y], [L, T], [x, T - rh + 2], [L + w, T], [L + w, y]], wall, OUT, .62, tex);
    if (door) { box(g, x - 2, y - Math.min(8, h * .62), 4, Math.min(8, h * .62), door, OUT, .5); }
    for (let i = 0; i < n; i++) { const X = L + w * (n === 1 ? .5 : i ? .8 : .2) - 1.6; box(g, X, y - h * .72, 3.4, 3.6, lit, OUT, .6); }
    [-1, 1].forEach(s => plate(g, [[x, T - rh - 1], [x + s * (w / 2 + over), T + over * rh / w * 2 - 1], [x + s * (w / 2 + over), T + over * rh / w * 2 + 2], [x, T - rh + 3]], roof, OUT, s < 0 ? .68 : .38));
  }
  /* Fluted column. */
  function pillar(g, x, y0, y1, w, rm = M.white, out = OUT) {
    raw(g, (px, py) => { if (py < y0 || py > y1) return null; const e = py < y0 + 2 || py > y1 - 2 ? 1.2 : 0, u = (px - x) / (w / 2 + e); if (Math.abs(u) > 1) return null; return pick(rm, clamp(e ? .74 - u * .2 : .62 - u * .34 + (Math.floor(px - x + 40) % 2 ? .1 : -.08), 0, .99)); }, out);
  }

  /* Rocket with its nose at the top, or turned by a. (x, y) is the middle of the hull. */
  function rocket(g, x, y, h, t, o = {}) {
    const { a = 0, R = h * .17, rm = M.white, trim = M.red, burn = true, port = true, band } = o, y0 = y - h / 2, y1 = y + h / 2, T = p => rot(p, a, x, y);
    if (burn) { const L = new Grid(); limb(L, T([[x, y1 - 1, R * .75], [x + .5 * wave(t * 3), y1 + h * .16, R * .7], [x + .8 * wave(t * 2, .2), y1 + h * (.34 + .06 * wave(t * 4)), .5]]), M.fire, null, (k, q) => M.fire[clamp(Math.floor((1.15 - k * .8 - Math.abs(q) * .5) * 5), 0, 4)]); L.outline(M.red[0]); g.over(L); }
    [-1, 1].forEach(s => plate(g, T([[x + s * R * .7, y1 - h * .32], [x + s * R * 2, y1 - h * .02], [x + s * R * 1.9, y1 + h * .08], [x + s * R * .6, y1 - h * .04]]), trim, OUT, s < 0 ? .6 : .35));
    lathe(g, x, [[y0, .3], [y0 + h * .08, R * .42], [y0 + h * .2, R * .78], [y0 + h * .36, R], [y1 - h * .2, R], [y1, R * .74]], rm, OUT, { ry: .1, cap: false, rot: [a, x, y], tex: (u, v) => v < y0 + h * .17 ? pick(trim, .62 - u) : v > y1 - h * .06 ? M.iron[2] : band && v > band[0] + y0 && v < band[1] + y0 ? pick(trim, .6 - u) : undefined });
    if (port) { const [px, py] = T([[x, y0 + h * .42]])[0]; ball(g, px, py, Math.max(1.6, R * .46), M.glass, M.iron[1]); }
  }
  /* Dish aerial aimed along angle a. */
  function dish(g, x, y, R, a, rm = M.white, out = OUT, depth = .38) {
    const c = Math.cos(a), s = Math.sin(a);
    raw(g, (px, py) => { const u = (px - x) * c + (py - y) * s, v = -(px - x) * s + (py - y) * c, k = v / R; if (Math.abs(k) > 1) return null; const back = -R * .62 * (1 - k * k), rim = R * depth * Math.sqrt(1 - k * k); if (u < back || u > rim) return null; if (u > -rim) return pick(rm, clamp(.52 + k * .25 * (s < 0 ? -1 : 1) + u / R * .25 - (Math.abs(Math.hypot(u / (R * depth), k) - .62) < .07 ? .15 : 0), 0, .99)); return pick(rm, .3); }, out);
    const f = [x + c * R * .85, y + s * R * .85]; [-.7, .7].forEach(k => g.line(x - s * R * k + c * 1, y + c * R * k + s * 1, f[0], f[1], M.iron[3])); g.disc(f[0], f[1], 1.5, M.red[3]);
  }
  /* Solar panel on a quadrilateral, with a glint crossing it. */
  const panel = (g, q, t, nx = 4, ny = 3, out = OUT) => quad(g, q, (u, v) => { const a = frac(u * nx), b = frac(v * ny); if (a < .12 || b < .16) return M.solar[3]; return M.solar[Math.abs(u + v * .5 - (t * 2.4 - .4)) < .12 ? 4 : hash(Math.floor(u * nx), Math.floor(v * ny), 2) > .5 ? 2 : 1]; }, out);
  /* Car seen from the side, wheels turning. Hull and glass outlines are relative to (x, y) at road level, s scales. */
  function car(g, x, y, s, t, o = {}) {
    const { rm = M.red, glass = M.glass, hull, cab, out = OUT, R = 4.4, w = [-10.5, 10.5], tire = M.dark } = o, P = p => p.map(([a, b]) => [x + a * s, y + b * s + .3 * wave(t * 2)]);
    plate(g, P(cab || [[-9, -11], [-5.5, -18.5], [5, -18.5], [11, -11]]), rm, out);
    plate(g, P(o.win || [[-7.2, -11], [-4.6, -17], [-.6, -17], [-.6, -11]]), glass, null, .55, null, .1); plate(g, P(o.win2 || [[.8, -11], [.8, -17], [4.2, -17], [8.6, -11]]), glass, null, .45, null, .1);
    plate(g, P(hull || [[-19, -4], [-19.5, -9], [-17, -11.5], [11, -11.5], [18, -9.5], [20, -7], [20, -3.5], [18, -2.5], [-18, -2.5]]), rm, out, .5, o.tex);
    w.forEach(d => wheel(g, x + d * s, y - R * s + .2, R * s, TAU * t, { tire, n: 5, disc: true }));
    if (o.lights !== false) { const [a, b] = P([[18.4, -8], [-19, -8.4]]); g.px(a[0], a[1], M.lamp[3]); g.px(a[0], a[1] + 1, M.lamp[2]); g.px(b[0] + 1, b[1], M.red[4]); }
  }
  /* Display glass with content fn(u, v) in 0..1, and a moving scan line. */
  const glassy = (g, x, y, w, h, t, fn, out = M.dark[0]) => raw(g, (px, py) => { const u = (px - x) / w, v = (py - y) / h; if (u < 0 || v < 0 || u > 1 || v > 1) return null; const c = fn(u, v, px - x, py - y); return c == null ? M.screen[Math.abs(v - frac(t)) < .06 ? 2 : 1] : c; }, out);

  /* ================= WORLDS ================= */
  /* Turning globe. surf(lon 0..1, lat -1..1) returns [ramp, brightness]. */
  function globe(g, cx, cy, R, t, surf, o = {}) {
    const { out = OUT, tilt = .3, rim } = o, c = Math.cos(tilt), s = Math.sin(tilt);
    return raw(g, (x, y) => {
      const nx = (x - cx) / R, ny = (y - cy) / R, d = nx * nx + ny * ny; if (d > 1) return null;
      const nz = Math.sqrt(1 - d), a = nx * c + ny * s, b = -nx * s + ny * c, lon = frac(Math.atan2(a, nz) / TAU - t), [rm, v] = surf(lon, b), l = lambert(nx, ny, nz);
      if (rim && d > .84 && l > .3) return rim;
      return pick(rm, clamp(v * (.16 + 1.02 * l), 0, .99));
    }, out);
  }
  /* Noise that wraps around a globe. */
  const land = (lon, lat, f = 6, seed = 1) => .65 * noise(lon * f, lat * f * .5 + 9, seed, f) + .35 * noise(lon * f * 2, lat * f + 9, seed + 7, f * 2);
  /* Flat ring seen at a tilt. half: -1 the far side, 1 the near side, 0 both. */
  function hoop(g, cx, cy, R, w, flat, a, half, shade, out = null) {
    const c = Math.cos(a), s = Math.sin(a);
    return raw(g, (x, y) => { const u = (x - cx) * c + (y - cy) * s, v = (-(x - cx) * s + (y - cy) * c) / flat, d = Math.hypot(u, v); if (d > R || d < R - w || (half && v * half < 0)) return null; return typeof shade === 'number' ? shade : shade((d - R + w) / w, frac(Math.atan2(v, u) / TAU), v); }, out);
  }

  /* Tiny 3x5 lettering. */
  const FONT = { A: 11245, B: 27566, C: 14627, D: 27502, E: 31143, F: 31140, G: 14699, H: 23533, I: 29847, J: 4714, K: 23469, L: 18727, M: 24557, N: 27501, O: 11114, P: 27556, R: 27565, S: 14478, T: 29842, U: 23403, V: 23378, W: 23549, X: 23213, Y: 23186, Z: 29351, 0: 31599, 1: 11415, 2: 29671, 3: 29647, 4: 23497, 5: 31183, 6: 31215, 7: 29330, 8: 31727, 9: 31695, '+': 1488, '-': 448, ':': 1040, '!': 9346, '?': 25218, '.': 2, '/': 4772, '=': 3640 };
  function text(g, str, x, y, c, a) { [...str].forEach((ch, i) => { const b = FONT[ch] || 0; for (let k = 0; k < 15; k++) if (b >> (14 - k) & 1) g.px(x + i * 4 + k % 3, y + Math.floor(k / 3), c, a); }); }

  root.KIT = { M, OUT, add, tone, raw, group, mirror, rot, at, plate, box, egg, limb, quad, lathe, crate, iso, isoP, gable, S, form, flame, fire, smoke, pool, sea, stars, arcs, glow, tree, tuft, beast, fowl, person, wheel, gear, windows, bricks, planks, ingot, cottage, pillar, rocket, dish, panel, car, glassy, globe, land, hoop, text, sparkle };
})(typeof window !== 'undefined' ? window : globalThis);
