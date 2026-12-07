// Greeting intro: "Hello" is typed, then greetings flip past quickly and land on "Tere".
// The black cover then fades out and the hero parts animate in (CSS, keyed off .intro-pending).
const html = document.documentElement;
const overlay = document.getElementById('introOverlay');
const word = document.getElementById('introWord');

if (overlay && word && html.classList.contains('intro-pending')) {
  const flip = ['Hola', 'Salut', 'Hallo', 'Olá', 'Hej'];
  const final = 'Tere';
  let done = false;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  const finish = () => {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    try { sessionStorage.setItem('kuia-intro', '1'); } catch {}
    html.classList.remove('intro-pending'); // fades the cover, starts the hero entrance
  };

  // 1. type "Hello"
  const hello = html.lang === 'et' ? 'Hei' : 'Hello';
  let t = 250;
  for (let i = 1; i <= hello.length; i++) {
    later(() => { word.textContent = hello.slice(0, i); word.classList.add('typing'); }, t);
    t += 70;
  }
  t += 250;
  later(() => word.classList.remove('typing'), t);

  // 2. flip through the greetings
  flip.forEach((w) => { later(() => { word.textContent = w; }, t); t += 100; });

  // 3. land on Tere, hold, leave
  later(() => { word.textContent = final; }, t);
  t += 350;
  later(finish, t);

  // Any click, tap or key skips it.
  addEventListener('pointerdown', finish, { once: true });
  addEventListener('keydown', finish, { once: true });
}
