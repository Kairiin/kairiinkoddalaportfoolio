import { tr } from './i18n.js';
// Pixel field: the page-transition grid lights up near the cursor and fades out in steps, on every page.
// It sits on top of the page (multiply blend, never blocks clicks). Can be switched off in the footer; the choice is remembered.
// Skipped for touch screens and reduced motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const KEY = 'px-hover';

if (!reduce.matches && fine.matches) {
  let on = true;
  try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) {}

  const cv = document.createElement('canvas');
  cv.className = 'px-field';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let cols = 0, rows = 0, size = 0, dpr = 1, a = new Float32Array(0), raf = 0, last = 0;
  const color = getComputedStyle(document.documentElement).getPropertyValue('--lilac').trim() || '#b9a7ff';

  const fit = () => {
    const w = window.innerWidth, h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cols = w < 760 ? 22 : 48; // same grid as the page transition
    size = w / cols;
    rows = Math.ceil(h / size);
    a = new Float32Array(cols * rows);
  };
  fit();
  addEventListener('resize', fit);

  const draw = (t) => {
    const dt = Math.min(t - last, 50); last = t;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = color;
    let live = false;
    for (let i = 0; i < a.length; i++) {
      if (a[i] <= 0) continue;
      a[i] -= dt / 900;
      if (a[i] <= 0) { a[i] = 0; continue; }
      live = true;
      ctx.globalAlpha = Math.ceil(a[i] * 4) / 4; // stepped fade: stays pixel-like
      const c = i % cols, r = Math.floor(i / cols), s = size * dpr;
      const x0 = Math.round(c * s), y0 = Math.round(r * s);
      ctx.fillRect(x0, y0, Math.round((c + 1) * s) - x0, Math.round((r + 1) * s) - y0); // integer edges: no seams
    }
    raf = live ? requestAnimationFrame(draw) : 0;
  };

  addEventListener('pointermove', (e) => {
    if (!on || e.pointerType === 'touch') return;
    if (e.target.closest && e.target.closest('[data-no-pixels]')) return;
    const cx = Math.floor(e.clientX / size), cy = Math.floor(e.clientY / size);
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const x = cx + dx, y = cy + dy;
      if (x < 0 || y < 0 || x >= cols || y >= rows) continue;
      if (dx * dx + dy * dy > 10 || Math.random() > 0.38) continue;
      a[y * cols + x] = 1;
    }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); }
  }, { passive: true });

  // Footer switch
  const slot = document.querySelector('[data-pixel-toggle]');
  if (slot) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'px-toggle';
    const paint = () => { b.textContent = tr(on ? 'Pixels: on' : 'Pixels: off'); b.setAttribute('aria-pressed', String(on)); };
    paint();
    b.addEventListener('click', () => {
      on = !on;
      try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {}
      if (!on) { a.fill(0); ctx.clearRect(0, 0, cv.width, cv.height); }
      paint();
    });
    slot.appendChild(b);
  }
}
