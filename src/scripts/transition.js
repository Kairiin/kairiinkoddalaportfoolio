// Pixelated page transition: squares fill in at random, navigate, then dissolve on the next page.
// The cover is only built when a transition actually runs.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let cover = null;
let cells = [];

const build = () => {
  if (cover) return;
  cover = document.createElement('div');
  cover.className = 'px-cover';
  document.body.appendChild(cover);
  const cols = window.innerWidth < 760 ? 10 : 20;
  const size = window.innerWidth / cols;
  const rows = Math.ceil(window.innerHeight / size);
  cover.style.setProperty('--cols', cols);
  cover.style.gridTemplateRows = `repeat(${rows}, ${size}px)`;
  cells = Array.from({ length: cols * rows }, () => {
    const s = document.createElement('span');
    cover.appendChild(s);
    return s;
  });
};

const run = (on, done) => {
  const order = cells.map((_, i) => i).sort(() => Math.random() - 0.5);
  const step = 380 / cells.length;
  order.forEach((idx, n) => setTimeout(() => cells[idx].classList.toggle('on', on), n * step));
  setTimeout(done, 420);
};

// Arriving: if we left via the transition, start covered and dissolve.
if (!reduce && sessionStorage.getItem('px') === '1') {
  sessionStorage.removeItem('px');
  build();
  cells.forEach((c) => c.classList.add('on'));
  cover.classList.add('is-active');
  requestAnimationFrame(() => run(false, () => { cover.classList.remove('is-active'); cover.remove(); cover = null; cells = []; }));
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;
  if (url.pathname === location.pathname) return; // same-page anchors scroll normally
  e.preventDefault();
  build();
  cover.classList.add('is-active');
  sessionStorage.setItem('px', '1');
  run(true, () => { location.href = url.href; });
});

// Back/forward cache: make sure we never show a stuck cover.
window.addEventListener('pageshow', (e) => {
  if (e.persisted && cover) { cells.forEach((c) => c.classList.remove('on')); cover.classList.remove('is-active'); }
});
