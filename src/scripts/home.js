// Work: carousel / grid / list toggle.
const work = document.getElementById('work');
if (work) {
  work.querySelectorAll('[data-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      work.dataset.view = btn.dataset.set;
      work.querySelectorAll('[data-set]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    });
  });
}

// Case studies: give every part of a section its own staggered entrance.
document.querySelectorAll('.case-main h2, .case-body > *, .case-label, .case-next a').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.setProperty('--d', `${(i % 4) * 70}ms`);
});

// Reveal on scroll, once.
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Work carousel: arrows, progress bar and drag-to-scroll (mouse; touch scrolls natively).
const track = document.querySelector('.work-grid');
if (track) {
  const prog = document.getElementById('carouselProg');
  const step = () => (track.querySelector('.work-card')?.offsetWidth || 400) + 24;
  document.getElementById('carouselPrev')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  document.getElementById('carouselNext')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    if (prog) prog.style.width = 20 + 80 * (max > 0 ? track.scrollLeft / max : 0) + '%';
  };
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();

  let down = false, sx = 0, sl = 0, moved = 0;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || work.dataset.view !== 'carousel') return;
    down = true; moved = 0; sx = e.clientX; sl = track.scrollLeft;
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const d = e.clientX - sx;
    moved = Math.max(moved, Math.abs(d));
    if (moved > 6) track.classList.add('is-drag');
    track.scrollLeft = sl - d;
  });
  addEventListener('pointerup', () => { down = false; track.classList.remove('is-drag'); });
  track.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); moved = 0; } }, true);
}
