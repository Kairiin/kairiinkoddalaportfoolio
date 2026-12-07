// Renders the CSS mockups to PNG (no server or GPU needed: plain Chromium screenshot of a local file).
// Usage: node css/render.mjs [scene ...]   -> public/img/mockups/<scene>.jpg (3840x2400)
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright');
const here = new URL('./', import.meta.url).pathname, out = new URL('../../../public/img/mockups/', import.meta.url).pathname;
fs.mkdirSync(out, { recursive: true });
const names = [...fs.readFileSync(here + 'scenes.js', 'utf8').matchAll(/^\s{2}'([\w-]+)': \{/gm)].map(m => m[1]);
const only = process.argv.slice(2), b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1200 }, deviceScaleFactor: 2 });
for (const n of names) {
  if (only.length && !only.includes(n)) continue;
  await p.goto(`file://${here}index.html?scene=${n}`);
  await p.evaluate(() => window.ready);
  await p.locator('#stage').screenshot({ path: `${out}${n}.jpg`, type: 'jpeg', quality: 95 });
  console.log('still', n);
}
await b.close();
