import { tr } from './i18n.js';
// Mullast demo: hold the stone, two slow "electrical waves" set the pitch of soft bells.
const stone = document.getElementById('stone');
const state = document.getElementById('circ-state');
if (stone && state) {
  // A minor triad over two octaves (tintinnabuli-like): low wave value -> low bell, peak -> high bell.
  const notes = [220, 261.63, 329.63, 440, 523.25, 659.25];
  const waves = [{ period: 3100, last: -1 }, { period: 4700, last: -1 }];
  let ctx = null, timer = null, t0 = 0;

  const bell = (freq) => {
    const now = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, now);
    out.gain.exponentialRampToValueAtTime(0.16, now + 0.01);
    out.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
    out.connect(ctx.destination);
    [[1, 1], [2.76, 0.35], [5.4, 0.12]].forEach(([m, g]) => {
      const o = ctx.createOscillator(), gg = ctx.createGain();
      o.type = 'sine'; o.frequency.value = freq * m; gg.gain.value = g;
      o.connect(gg); gg.connect(out); o.start(now); o.stop(now + 2.5);
    });
  };

  const tick = () => {
    const t = performance.now() - t0;
    waves.forEach((w, i) => {
      const v = Math.sin((2 * Math.PI * t) / w.period + i * 1.7); // -1 (low) .. 1 (peak)
      const idx = Math.round(((v + 1) / 2) * (notes.length - 1));
      if (idx !== w.last) { w.last = idx; if (ctx) bell(notes[idx]); }
    });
  };

  const start = () => {
    if (timer) return;
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch (e) { ctx = null; }
    t0 = performance.now(); waves.forEach((w) => (w.last = -1));
    stone.classList.add('on');
    state.textContent = tr('The circuit is closed. The bells are ringing.');
    tick(); timer = setInterval(tick, 120);
  };
  const stop = () => {
    clearInterval(timer); timer = null;
    stone.classList.remove('on');
    state.textContent = tr('The circuit is open.');
  };

  stone.addEventListener('pointerdown', (e) => { e.preventDefault(); start(); });
  ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach((ev) => stone.addEventListener(ev, stop));
  stone.addEventListener('keydown', (e) => { if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); if (!e.repeat) start(); } });
  stone.addEventListener('keyup', (e) => { if (e.code === 'Space' || e.key === ' ') stop(); });
}
