/* The opening backdrop: bare land, a cave with a fire, a river and a distant volcano.
 * Pixel art, 120 rows high; the width follows the window so it reframes on phones.
 * paintScene(canvas, t) with t in seconds. */
(function (root) {
  'use strict';
  const H = 120, HORIZON = 78;
  const { hash, noise, clamp, frac, TAU } = root.EL;

  root.paintScene = function (canvas, time = 0) {
    const W = Math.max(120, Math.round(H * canvas.clientWidth / canvas.clientHeight) || 320);
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    const c = canvas.getContext('2d');
    const rect = (col, x, y, w = 1, h = 1) => { c.fillStyle = col; c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h)); };
    const narrow = W < 220, spread = narrow ? 50 : 66;                 // tighter hill on phones
    const caveX = Math.round(W * (narrow ? .62 : W < 300 ? .72 : .64)), peakX = Math.round(W * (narrow ? .92 : .9));
    const flick = .5 + .3 * Math.sin(time * 9.3) + .2 * Math.sin(time * 23.7);

    // sky, stars, clouds
    const sky = ['#10122b', '#181942', '#25235a', '#3b2f6e', '#5d3f7c', '#8a517f', '#bd6a76', '#e8926c'], band = HORIZON / sky.length;
    sky.forEach((col, i) => {
      rect(col, 0, i * band, W, band + 1);
      if (i) for (let y = 0; y < 3; y++) for (let x = y % 2; x < W; x += 2 + y) rect(sky[i - 1], x, i * band + y);   // dithered seam
    });
    for (let i = 0; i < W / 4; i++) {
      const on = Math.sin(time * 1.3 + i * 2.1) > -.7;
      rect(on ? '#e9e4ff' : '#7b76b0', hash(i, 1) * W, hash(i, 2) * 40);
    }
    for (let i = 0; i < 5; i++) {
      const w = 26 + hash(i, 3) * 30, x = (hash(i, 4) * (W + 80) + time * (1.2 + hash(i, 5))) % (W + 80) - 60, y = 24 + hash(i, 6) * 34;
      for (let j = 0; j < 4; j++) rect(j ? '#8f5e93aa' : '#b97a9a99', x + j * 5 - (j % 2) * 8, y + j * 2, w - j * 6, 2);
    }

    // volcano, its glow and its smoke
    for (let y = 40; y < HORIZON; y++) {
      const half = 5 + (y - 40) * 1.25 + noise(y * .4, 1, 2) * 3;
      rect('#2c2350', peakX - half, y, half * 2);
      rect('#453064', peakX - half, y, half * .5);
    }
    rect('#ff8a3a', peakX - 4, 39, 9, 2); rect('#ffd36a', peakX - 2, 39, 4);
    c.globalAlpha = .18 + .06 * flick; rect('#ff7a3a', peakX - 9, 33, 19, 7); c.globalAlpha = 1;
    for (let i = 0; i < 9; i++) {
      const u = frac(time * .06 + i / 9), r = 2 + u * 7;
      c.globalAlpha = .55 * (1 - u);
      rect('#6d5a7e', peakX - r + u * 34 + Math.sin(u * 9 + i) * 2, 36 - u * 30, r * 2, r);
      c.globalAlpha = 1;
    }

    // far ridges
    [['#3a2b5c', 16, 61, .030], ['#261f45', 10, 71, .055]].forEach(([col, amp, base, f], k) => {
      for (let x = 0; x < W; x++) rect(col, x, base - amp * noise(x * f, k, 7), 1, HORIZON);
    });

    // land
    rect('#2a1e2e', 0, HORIZON, W, H - HORIZON);
    for (let i = 0; i < W * 1.4; i++) rect(i % 3 ? '#3b2a37' : '#1f1624', hash(i, 11) * W, HORIZON + 2 + hash(i, 12) * (H - HORIZON - 2), 1 + hash(i, 13) * 3);

    // river, winding from the horizon to the near edge
    for (let y = HORIZON; y < H; y++) {
      const k = (y - HORIZON) / (H - HORIZON), cx = W * .46 - 70 * k * k + 16 * Math.sin(k * 5), half = 2 + 26 * k * k;
      rect('#17325a', cx - half - 1, y, half * 2 + 2);
      rect(k < .3 ? '#6b5d8c' : '#27568a', cx - half, y, half * 2);
      for (let i = 0; i < 3; i++) {
        const u = frac(hash(y, i) + time * (.12 + .1 * k));
        if (hash(y, i + 5) > .45) rect(k < .3 ? '#f0a880' : '#6fc3dd', cx - half + u * (half * 2 - 3), y, 1 + k * 4);
      }
    }

    // the hill and the cave
    const hill = x => { const u = (x - caveX) / spread; return Math.abs(u) >= 1 ? H : 108 - 62 * Math.pow(1 - u * u, .8) - 7 * (noise(x * .09, 3, 4) - .5); };
    for (let x = Math.max(0, caveX - spread); x < Math.min(W, caveX + spread); x++) {
      const top = hill(x);
      for (let y = Math.floor(top); y < 108; y += 3) {
        const n = hash(Math.floor((x + y * .5) / 7), Math.floor(y / 6), 8);
        rect(y - top < 3 ? '#7a5468' : ['#4a3046', '#3f293e', '#543850'][Math.floor(n * 3)], x, y, 1, 3);
      }
    }
    const mouth = (x, y) => ((x - caveX) / 25) ** 2 + ((y - 108) / 33) ** 2;
    for (let y = 72; y < 108; y++) for (let x = caveX - 28; x < caveX + 28; x++) {
      const e = mouth(x, y) + .12 * (noise(x * .2, y * .2, 9) - .5);
      if (e > 1.12) continue;
      const d = Math.hypot(x - caveX, (y - 104) * 1.3) / (24 + 5 * flick);
      rect(e > 1 ? '#8a5a60' : d < .35 ? '#b4532c' : d < .6 ? '#76301f' : d < .85 ? '#421a1c' : '#160b14', x, y);
    }

    // campfire: logs, flames, sparks, light on the ground, smoke
    c.globalAlpha = .12 + .08 * flick;
    for (let r = 34; r > 8; r -= 8) rect('#ff9a3a', caveX - r, 106 - r * .12, r * 2, r * .28);
    c.globalAlpha = 1;
    rect('#4a2a22', caveX - 9, 106, 18, 3); rect('#6d3f29', caveX - 7, 105, 6, 2); rect('#6d3f29', caveX + 2, 105, 6, 2);
    [['#c22f1c', 7, 17], ['#f4761a', 5, 13], ['#ffc93a', 3, 9], ['#fff3b0', 1.5, 5]].forEach(([col, w, h], k) => {
      for (let y = 0; y < h; y++) {
        const v = y / h, sway = Math.sin(time * 7 - v * 5 + k) * 2.2 * v;
        const half = w * (1 - v) * (.8 + .4 * noise(y * .5 - time * 9, k, 6));
        rect(col, caveX - half + sway, 105 - y, half * 2);
      }
    });
    for (let i = 0; i < 9; i++) {
      const u = frac(time * .45 + hash(i, 21));
      if (u < .8) rect(u < .4 ? '#ffd36a' : '#e4572a', caveX + (hash(i, 22) - .5) * 14 + Math.sin(u * 9 + i) * 3, 94 - u * 30);
    }
    for (let i = 0; i < 6; i++) {
      const u = frac(time * .09 + i / 6);
      c.globalAlpha = .3 * (1 - u);
      rect('#b9a5b5', caveX - 4 + 22 * u * u + Math.sin(u * 8 + i) * 3, 80 - u * 50, 3 + u * 7, 3 + u * 3);
      c.globalAlpha = 1;
    }

    // foreground boulders
    [[.04, 116, 17], [.2, 120, 11], [.83, 118, 14], [.97, 112, 19]].forEach(([fx, y, R], i) => {
      for (let j = -R; j <= 0; j++) {
        const half = Math.sqrt(R * R - j * j) * (1 + .2 * noise(j * .3, i, 3));
        rect('#140e1c', fx * W - half, y + j * .7, half * 2);
        rect('#3a2a40', fx * W - half, y + j * .7, Math.max(1, half * clamp(-j / R) * .6));
      }
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
