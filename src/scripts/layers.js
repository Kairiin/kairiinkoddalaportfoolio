// Pointer height (over the hero) decides how deep you see: UI -> UX -> code.
const root = document.getElementById('layers');
if (root) {
  const hero = root.closest('.hero') || root;
  const device = root.querySelector('.layers-device');
  const [ui, ux, code] = ['.layer-ui', '.layer-ux', '.layer-code'].map((s) => root.querySelector(s));
  const marks = [...root.querySelectorAll('.layers-meter span')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  let tx = 0, ty = 0, tp = 0, x = 0, y = 0, p = 0, last = 0, raf = 0, idx = -1;

  const aim = (cx, cy) => {
    const r = hero.getBoundingClientRect();
    tx = clamp(((cx - r.left) / r.width) * 2 - 1, -1, 1);
    ty = clamp(((cy - r.top) / r.height) * 2 - 1, -1, 1);
    tp = clamp(1 - cy / innerHeight, 0, 1); // viewport height: bottom = UI, top = code
    last = performance.now();
  };
  addEventListener('pointermove', (e) => aim(e.clientX, e.clientY), { passive: true });

  const draw = (t) => {
    // No input for a while (or on touch): the layers drift on their own.
    if (!reduce && t - last > 3500) {
      tp = 0.5 + 0.5 * Math.sin(t / 1800);
      tx = Math.sin(t / 2600) * 0.4;
      ty = Math.cos(t / 3100) * 0.3;
    }
    x += (tx - x) * 0.08; y += (ty - y) * 0.08; p += (tp - p) * 0.09;

    const a1 = clamp(p * 2, 0, 1), a2 = clamp(p * 2 - 1, 0, 1), spread = p * 110;
    ui.style.opacity = 1 - a1;
    ux.style.opacity = (1 - a2) * clamp(a1 * 1.4, 0, 1);
    code.style.opacity = clamp(a2 * 1.2, 0, 1);
    ui.style.transform = `translateZ(${spread}px) translateY(${-p * 10}px)`;
    ux.style.transform = `translateZ(${spread * 0.4}px)`;
    device.style.transform = `rotateX(${-y * 9 + p * 9}deg) rotateY(${x * 13}deg)`;

    const i = p < 0.33 ? 0 : p < 0.72 ? 1 : 2;
    if (i !== idx) { idx = i; marks.forEach((m, k) => m.classList.toggle('on', k === i)); }
    raf = requestAnimationFrame(draw);
  };

  // Only animate while the hero is on screen.
  new IntersectionObserver(([en]) => {
    cancelAnimationFrame(raf);
    if (en.isIntersecting) raf = requestAnimationFrame(draw);
  }).observe(root);
}
