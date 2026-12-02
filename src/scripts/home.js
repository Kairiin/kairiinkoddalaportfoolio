// Work: grid <-> list toggle.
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
