// Builds public/Kairiin-Koddala-CV.pdf (cv.html) and public/Kairiin-Koddala-CV-et.pdf (cv-et.html). Run: node tools/cv/build.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [src, out] of [['cv.html', 'Kairiin-Koddala-CV.pdf'], ['cv-et.html', 'Kairiin-Koddala-CV-et.pdf']]) {
    await p.goto('file://' + path.join(__dirname, src));
    await p.pdf({ path: path.join(__dirname, '../../public', out), format: 'A4', printBackground: true, preferCSSPageSize: true });
  }
  await b.close();
})();
