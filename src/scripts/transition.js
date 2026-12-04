// Pixelated page transition: squares fill in at random, navigate, then dissolve on the next page.
// The cover is only built when a transition actually runs.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let cover = null;
let cells = [];

// Light palette: lilac and paper tones, so the sweep feels airy rather than a black wipe.
const palette = ['#b9a7ff', '#cbbdff', '#d9d0ff', '#e9e4ff', '#f3f1ee', '#ffffff', '#a493ff'];
const SWEEP = 320; // ms for the wave to cross the screen
const FADE = 170;  // ms each pixel takes to fade
const TOTAL = SWEEP + 70 + FADE;

// origin: where the wave starts, as fractions of the viewport.
const build = (ox = 0.5, oy = 0.5) => {
  if (cover) return;
  cover = document.createElement('div');
  cover.className = 'px-cover';
  document.body.appendChild(cover);
  const cols = window.innerWidth < 760 ? 22 : 48;
  const size = window.innerWidth / cols;
  const rows = Math.ceil(window.innerHeight / size);
  cover.style.setProperty('--cols', cols);
  cover.style.setProperty('--fade', FADE + 'ms');
  cover.style.gridTemplateRows = `repeat(${rows}, ${size}px)`;
  const cx = ox * (cols - 1), cy = oy * (rows - 1);
  const far = Math.hypot(Math.max(cx, cols - 1 - cx), Math.max(cy, rows - 1 - cy)) || 1;
  cells = Array.from({ length: cols * rows }, (_, i) => {
    const s = document.createElement('span');
    const d = Math.hypot((i % cols) - cx, Math.floor(i / cols) - cy) / far;
    s.style.setProperty('--d', Math.round(d * SWEEP + Math.random() * 70) + 'ms');
    s.style.setProperty('--c', palette[Math.floor(Math.random() * palette.length)]);
    cover.appendChild(s);
    return s;
  });
};

const run = (on, done) => {
  // Two frames so the starting state is painted before the transition begins.
  requestAnimationFrame(() => requestAnimationFrame(() => cells.forEach((c) => c.classList.toggle('on', on))));
  setTimeout(done, TOTAL + 40);
};

// Arriving: if we left via the transition, start covered and dissolve.
if (!reduce && sessionStorage.getItem('px') === '1') {
  const [ox, oy] = (sessionStorage.getItem('px-origin') || '0.5,0.5').split(',').map(Number);
  sessionStorage.removeItem('px');
  build(ox, oy);
  cells.forEach((c) => { c.style.transition = 'none'; c.classList.add('on'); });
  cover.classList.add('is-active');
  cover.offsetWidth; // flush, then re-enable the fade
  cells.forEach((c) => (c.style.transition = ''));
  run(false, () => { cover.classList.remove('is-active'); cover.remove(); cover = null; cells = []; });
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;
  if (url.pathname === location.pathname) return; // same-page anchors scroll normally
  e.preventDefault();
  const ox = e.clientX / window.innerWidth || 0.5, oy = e.clientY / window.innerHeight || 0.5;
  try { sessionStorage.setItem('px-origin', ox.toFixed(3) + ',' + oy.toFixed(3)); } catch {}
  build(ox, oy);
  cover.classList.add('is-active');
  sessionStorage.setItem('px', '1');
  run(true, () => { location.href = url.href; });
});

// Back/forward cache: make sure we never show a stuck cover.
window.addEventListener('pageshow', (e) => {
  if (e.persisted && cover) { cells.forEach((c) => c.classList.remove('on')); cover.classList.remove('is-active'); }
});
