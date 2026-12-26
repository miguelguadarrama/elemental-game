/* Shared shapes and materials, so new elements are assembled rather than drawn from scratch. */
(function (root) {
  'use strict';
  const { N, TAU, clamp, frac, hash, wave, pick, Grid, puffs, lambert } = root.EL;

  /* Paint a shape on its own layer, outline it, and lay it over g. */
  function body(g, shade, out) {
    const L = new Grid().paint(shade).tidy();
    if (out != null) L.outline(out);
    g.over(L);
    return L;
  }
  /* Soft mass of puffs [x, y, radius]: cloud, steam, smoke, foam, foliage. */
  function billow(g, list, ramp, out, lift = 0) {
    return body(g, (x, y) => { const p = puffs(list, x, y); return p ? pick(ramp, clamp(.22 + p.v * .74 + lift, 0, .99)) : null; }, out);
  }
  /* Lit ball. */
  function ball(g, cx, cy, R, ramp, out) {
    return body(g, (x, y) => {
      const nx = (x - cx) / R, ny = (y - cy) / R, d = nx * nx + ny * ny;
      return d > 1 ? null : pick(ramp, clamp(.15 + lambert(nx, ny, Math.sqrt(1 - d)) * .85, 0, .99));
    }, out);
  }
  /* Dithered halo of light. */
  function halo(g, cx, cy, inner, outer, colour, alpha = 110) {
    g.paint((x, y, ix, iy) => { const d = Math.hypot(x - cx, y - cy); return d > inner && d < outer && (ix + iy) % 2 === 0 ? colour : null; }, alpha);
  }
  /* Rock or earth with vertical facets between a top edge and a floor. */
  function mass(g, x0, x1, top, floor, ramp, out, seed = 1) {
    return body(g, (x, y) => {
      if (x < x0 || x > x1 || y < top(x) || y > floor) return null;
      const facet = hash(Math.floor((x + (y - top(x)) * .45) / 4), seed) - .5;
      const v = .62 - .016 * (x - x0) - (y - top(x)) * .012 + facet * .3 + (y - top(x) < 1.3 ? .22 : 0);
      return pick(ramp, clamp(v, 0, .99));
    }, out);
  }
  /* Looping specks. place(u, i) returns [x, y] for life stage u in 0..1. */
  function motes(g, t, n, place, colour, seed = 3) {
    for (let i = 0; i < n; i++) { const u = frac(t + hash(i, seed)), [x, y] = place(u, i); g.px(x, y, colour(u, i)); }
  }

  /* Conifer standing on (x, foot): three stacked skirts and a stub of trunk. */
  function pine(g, x, foot, h, leaf, trunk, out, sway = 0) {
    return body(g, (px, py) => {
      const d = py - (foot - h), k = d / (h - 2), dx = px - x - sway * (1 - k);
      if (d < 0 || py > foot) return null;
      if (k > 1) return Math.abs(dx) < 1.2 ? trunk : null;
      const w = .5 + h * (.13 * k + .24 * frac(k * 3 - .001));
      return Math.abs(dx) < w ? pick(leaf, clamp(.55 - dx / w * .4 - frac(k * 3) * .15, 0, .99)) : null;
    }, out);
  }
  /* Smooth solid from a signed distance field, seen from above and to the front.
   * dist(x, y, z): negative inside; x right, y down, z toward the viewer; the origin is the canvas centre.
   * shade(light, x, y, z) returns a colour, with light in 0..1. */
  function solid(g, dist, shade, out, pitch = .55) {
    const c = Math.cos(pitch), s = Math.sin(pitch), e = .4;
    return body(g, (px, py) => {
      const X = px - 24, V = py - 24;
      for (let k = 0, q = 34; k < 48 && q > -34; k++) {                 // march into the screen
        const y = V * c - q * s, z = V * s + q * c, d = dist(X, y, z);
        if (d < .06) {
          const nx = dist(X + e, y, z) - d, ny = dist(X, y + e, z) - d, nz = dist(X, y, z + e) - d;
          return shade(lambert(nx, ny * c + nz * s, nz * c - ny * s), X, y, z);
        }
        q -= Math.max(d, .06);
      }
      return null;
    }, out);
  }

  /* Bent, tapering limb through pts [x, y, radius]: strand, stem, tentacle, river, bolt.
   * shade(q, k, x, y): q runs -1..1 from side to side, k runs 0..1 along the length. */
  function tube(g, pts, shade, out) {
    const n = pts.length - 1;
    return body(g, (x, y) => {
      let best = 1, q = 0, k = 0;
      for (let i = 0; i < n; i++) {
        const [ax, ay, ar] = pts[i], [bx, by, br] = pts[i + 1], dx = bx - ax, dy = by - ay, m = dx * dx + dy * dy || 1;
        const u = clamp(((x - ax) * dx + (y - ay) * dy) / m), r = ar + (br - ar) * u, ox = x - ax - dx * u, oy = y - ay - dy * u, d = Math.hypot(ox, oy) / r;
        if (d < best) { best = d; q = (dx * oy - dy * ox < 0 ? -d : d); k = (i + u) / n; }
      }
      return best < 1 ? shade(q, k, x, y) : null;
    }, out);
  }
  /* Pointed leaf growing from (x, y) at angle a, drooping by `bend` pixels at the tip. */
  function leaf(g, x, y, a, len, w, ramp, out, bend = 0) {
    const ca = Math.cos(a), sa = Math.sin(a);
    return body(g, (px, py) => {
      const dx = px - x, u = (dx * ca + (py - y) * sa) / len; if (u < 0 || u > 1) return null;
      const dy = py - y - bend * u * u, k = clamp((dx * ca + dy * sa) / len), v = -dx * sa + dy * ca, half = w * Math.sin(Math.PI * Math.pow(k, .75));
      if (Math.abs(v) > half) return null;
      const up = ca >= 0 ? -v : v;                                      // the side facing the light
      return pick(ramp, clamp(Math.abs(v) < .6 ? .92 : (up > 0 ? .66 : .36) + (frac(k * 4 - Math.abs(v) / w * .5) < .25 ? -.12 : 0), 0, .99));
    }, out);
  }
  /* Six-sided crystal standing on (x, y), leaning by angle a from upright. */
  function shard(g, x, y, a, len, w, ramp, out, glint = -9) {
    const ca = Math.cos(a), sa = Math.sin(a);
    return body(g, (px, py) => {
      const dx = px - x, dy = py - y, up = dx * sa - dy * ca, v = (dx * ca + dy * sa) / w, tip = len - w * 1.5;
      if (up < 0 || up > len || Math.abs(v) > (up > tip ? (len - up) / (w * 1.5) : 1)) return null;
      const face = v < -.35 ? .62 : v < .4 ? .82 : .3;
      return pick(ramp, clamp(face - (up > tip ? -.12 : (1 - up / len) * .3) + (Math.abs(up - glint) < 1.6 ? .25 : 0), 0, .99));
    }, out);
  }
  /* Opening you can see through: replaces what is there, and is cut out of the silhouette. */
  function hollow(g, shade, alpha = 120) {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = shade(x + .5, y + .5); if (c != null) { g.c[y * N + x] = c; g.a[y * N + x] = alpha; } }
  }

  root.LIB = { body, billow, ball, halo, mass, motes, pine, solid, tube, leaf, shard, hollow };
})(typeof window !== 'undefined' ? window : globalThis);
