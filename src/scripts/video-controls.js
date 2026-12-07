import { tr } from './i18n.js';
// Looping, muted videos get a pause button (WCAG 2.2.2); with "reduce motion" they start paused.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('video[autoplay]').forEach((v) => {
  const host = v.parentElement;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'vid-toggle';
  const sync = () => {
    b.textContent = tr(v.paused ? 'Play' : 'Pause');
    b.setAttribute('aria-label', tr(v.paused ? 'Play' : 'Pause') + ' ' + tr('video'));
  };
  b.addEventListener('click', () => (v.paused ? v.play() : v.pause()));
  v.addEventListener('play', sync);
  v.addEventListener('pause', sync);
  host.append(b);
  if (reduce.matches) v.pause();
  sync();
});
