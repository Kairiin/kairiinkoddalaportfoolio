// Work: slider <-> list toggle, drag to scroll.
const work = document.getElementById('work');
if (work) {
  work.querySelectorAll('[data-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      work.dataset.view = btn.dataset.set;
      work.querySelectorAll('[data-set]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    });
  });

  const slider = document.getElementById('slider');
  let down = false, startX = 0, startLeft = 0, moved = false;
  slider.addEventListener('pointerdown', (e) => { down = true; moved = false; startX = e.clientX; startLeft = slider.scrollLeft; });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) { moved = true; slider.classList.add('dragging'); }
    slider.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => { down = false; slider.classList.remove('dragging'); });
  slider.addEventListener('click', (e) => { if (moved) e.preventDefault(); }, true);
}

// Reveal on scroll.
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
