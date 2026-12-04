// Pixels, part two. "What's behind the pixels": project images start under a paper-coloured pixel grid
// that dissolves cell by cell the first time they scroll into view. The footer gets a dithered pixel edge.
// Both are skipped for reduced motion (the edge is still drawn, it is static).
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Dissolve reveal
if (!reduce) {
  const hosts = [
    ...[...document.querySelectorAll('.work-card .media')].map((el) => [el, 16, 10]),
    ...[...document.querySelectorAll('.home-banner')].map((el) => [el, 24, 10]),
  ];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const cover = en.target.querySelector(':scope > .px-reveal');
      if (!cover) return;
      cover.classList.add('go');
      setTimeout(() => cover.remove(), 1500);
    });
  }, { threshold: 0.25 });

  hosts.forEach(([el, cols, rows]) => {
    const cover = document.createElement('div');
    cover.className = 'px-reveal';
    cover.setAttribute('aria-hidden', 'true');
    cover.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    cover.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const s = document.createElement('span');
      s.style.transitionDelay = `${Math.round((c + r) * 28 + Math.random() * 260)}ms`;
      cover.appendChild(s);
    }
    el.appendChild(cover);
    io.observe(el);
  });
}

// 2. Dithered edge above the footer: sparse pixels at the top, solid at the bottom, then the dark section.
const closing = document.querySelector('.closing');
if (closing) {
  const cv = document.createElement('canvas');
  cv.className = 'px-edge';
  cv.setAttribute('aria-hidden', 'true');
  closing.prepend(cv);
  const draw = () => {
    const w = closing.clientWidth, cols = w < 760 ? 22 : 48, size = w / cols, rows = 7;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr); cv.height = Math.round(rows * size * dpr);
    cv.style.height = rows * size + 'px';
    const ctx = cv.getContext('2d');
    const ink = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#141414';
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; // fixed pattern, no jitter on resize
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (rnd() > Math.pow((r + 0.6) / rows, 1.6)) continue;
      const s = size * dpr, x0 = Math.round(c * s), y0 = Math.round(r * s);
      ctx.fillStyle = ink;
      ctx.fillRect(x0, y0, Math.round((c + 1) * s) - x0, Math.round((r + 1) * s) - y0);
    }
  };
  draw();
  addEventListener('resize', draw);
}
