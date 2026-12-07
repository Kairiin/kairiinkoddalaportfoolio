// Click-to-enlarge for wide diagrams: <figure class="zoom"> opens the image at full size in a scrollable dialog.
const figs = document.querySelectorAll('figure.zoom');
if (figs.length) {
  const dlg = document.createElement('dialog');
  dlg.className = 'zoom-dlg';
  dlg.setAttribute('aria-label', 'Enlarged image');
  dlg.innerHTML = '<button type="button" class="zoom-close">Close</button><div class="zoom-scroll" tabindex="0"><img alt=""></div>';
  document.body.appendChild(dlg);
  const big = dlg.querySelector('img');
  dlg.querySelector('.zoom-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  figs.forEach((f) => {
    const img = f.querySelector('img');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'zoom-btn';
    b.setAttribute('aria-label', 'Enlarge: ' + (img.alt || 'image'));
    const cap = f.querySelector('figcaption');
    if (cap) cap.textContent += ' Click to enlarge.';
    img.replaceWith(b);
    b.appendChild(img);
    b.addEventListener('click', () => { big.src = img.currentSrc || img.src; big.alt = img.alt; dlg.showModal(); });
  });
}
