// Builds public/Kairiin-Koddala-CV.pdf from cv.html. Run: node tools/cv/build.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'cv.html'));
  await p.pdf({ path: path.join(__dirname, '../../public/Kairiin-Koddala-CV.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
