// Short synthesized sound effects. Nothing is loaded or played before a gesture.
const Sound = (() => {
  let ctx, out;
  function enable(on) {
    if (!ctx && on && window.AudioContext) {
      ctx = new AudioContext();
      out = ctx.createGain();
      out.connect(ctx.destination);
    }
    if (ctx) {
      if (on && ctx.state === 'suspended') ctx.resume();
      out.gain.setTargetAtTime(on ? 0.24 : 0, ctx.currentTime, 0.01);
    }
  }
  function tone(a, b, duration, delay = 0, volume = 0.5, type = 'sine') {
    const s = ctx.createOscillator(),
      g = ctx.createGain(),
      t = ctx.currentTime + delay;
    s.type = type;
    s.frequency.setValueAtTime(a, t);
    s.frequency.exponentialRampToValueAtTime(b, t + duration);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(volume, t + 0.013);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    s.connect(g).connect(out);
    s.start(t);
    s.stop(t + duration);
  }
  return {
    enable,
    play(name) {
      if (!ctx) return;
      switch (name) {
        case 'tap':
          tone(520, 350, 0.09, 0, 0.25);
          break;
        case 'place':
          tone(320, 760, 0.22);
          tone(630, 1480, 0.23, 0.03, 0.18);
          break;
        case 'merge':
          tone(140, 1010, 0.7, 0, 0.5, 'triangle');
          tone(180, 1420, 0.6, 0.07, 0.36);
          break;
        case 'fizzle':
          tone(210, 49, 0.39, 0, 0.42, 'triangle');
          tone(150, 60, 0.3, 0.08, 0.23);
          break;
        case 'burst':
          tone(165, 55, 0.5);
          [760, 1140, 1520, 2280].forEach((f, i) => tone(f * 0.98, f, 1.12, i * 0.065, 0.45 / (1 + i * 0.4)));
          break;
        case 'known':
          tone(700, 700, 0.38);
          tone(1050, 1050, 0.4, 0.06, 0.32);
          break;
      }
    },
  };
})();
