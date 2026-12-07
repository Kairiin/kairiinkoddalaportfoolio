import { tr } from './i18n.js';
// Mobile menu toggle.
const header = document.getElementById('siteHeader');
const toggle = document.getElementById('navToggle');

if (header && toggle) {
  const close = () => {
    header.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = tr('Menu');
  };

  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? tr('Close') : tr('Menu');
  });

  header.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', close);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('open')) {
      close();
      toggle.focus();
    }
  });
}
