// Pixel hover field: squares (same grid as the page transition) switch on near the cursor and fade out in steps.
// Use on any element with [data-pixels]. Skipped for touch and reduced motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');

document.querySelectorAll('[data-pixels]').forEach((host) => {
  if (reduce.matches || !fine.matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'px-field';
  cv.setAttribute('aria-hidden', 'true');
  host.prepend(cv);
  const ctx = cv.getContext('2d');
  let cols = 0, rows = 0, size = 0, dpr = 1, a = new Float32Array(0), raf = 0, last = 0;
  const token = host.dataset.pixels || '--ink'; // data-pixels="--lilac" picks a colour token
  const ink = () => getComputedStyle(document.documentElement).getPropertyValue(token).trim() || '#141414';

  const fit = () => {
    const w = host.clientWidth, h = host.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cols = window.innerWidth < 760 ? 22 : 48; // same grid as the page transition
    size = w / cols;
    rows = Math.ceil(h / size);
    a = new Float32Array(cols * rows);
  };
  fit();
  new ResizeObserver(fit).observe(host);

  const draw = (t) => {
    const dt = Math.min(t - last, 50); last = t;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = ink();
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

  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    const cx = Math.floor((e.clientX - r.left) / size), cy = Math.floor((e.clientY - r.top) / size);
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const x = cx + dx, y = cy + dy;
      if (x < 0 || y < 0 || x >= cols || y >= rows) continue;
      if (dx * dx + dy * dy > 10 || Math.random() > 0.38) continue;
      a[y * cols + x] = 1;
    }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); }
  });
});
