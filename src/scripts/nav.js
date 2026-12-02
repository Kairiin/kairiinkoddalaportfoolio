// Mobile menu toggle.
const header = document.getElementById('siteHeader');
const toggle = document.getElementById('navToggle');

if (header && toggle) {
  const close = () => {
    header.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
  };

  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close' : 'Menu';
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

// Local Tallinn time.
document.querySelectorAll('[data-clock]').forEach((clock) => {
  const tick = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Tallinn',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZoneName: 'shortOffset',
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t)?.value;
    clock.textContent = `${get('hour')}:${get('minute')} ${get('timeZoneName')}`;
  };

  tick();
  setInterval(tick, 30000);
});
