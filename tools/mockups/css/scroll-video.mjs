// Scroll-through video: a tall full-page image scrolls inside the MacBook frame (frame/macbook.svg), eased, looping.
// Usage: [BG=#e6e4e1] node css/scroll-video.mjs <tall-image.png> <out.mp4> [seconds=10] [fps=30]   (BG = page background colour)
// The image is scaled to the screen width; the page scrolls top -> bottom -> top with holds at both ends.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright');
const [img, out, secs = '10', fps = '30'] = process.argv.slice(2);
const here = new URL('./', import.meta.url).pathname;
const frame = path.resolve(here, '../frame/macbook.svg');
const dir = fs.mkdtempSync('/tmp/scrollvid-');
const n = Math.round(+secs * +fps);
// Screen rect inside the 1349x724 frame
const SX = 137.867, SY = 46.307, SW = 1071.57, SH = 624.772;
const html = `<body style="margin:0;background:${process.env.BG || "#e6e4e1"}">
<div id="v" style="position:relative;width:1349px;height:724px">
<img src="file://${frame}" style="position:absolute;inset:0">
<div style="position:absolute;left:${SX}px;top:${SY}px;width:${SW}px;height:${SH}px;overflow:hidden;border-radius:4px 4px 2px 2px;background:#fff">
<img id="pg" src="file://${path.resolve(img)}" style="display:block;width:100%;height:auto;will-change:transform"></div></div>`;
fs.writeFileSync(`${dir}/p.html`, html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1349, height: 724 }, deviceScaleFactor: 2 });
await p.goto(`file://${dir}/p.html`);
await p.evaluate(() => document.getElementById('pg').decode());
const maxScroll = await p.evaluate((h) => Math.max(0, document.getElementById('pg').getBoundingClientRect().height - h), SH);
const ease = (x) => x * x * (3 - 2 * x);
for (let i = 0; i < n; i++) {
  const t = i / n;                                   // 0..1 loop
  const tri = t < 0.5 ? t * 2 : 2 - t * 2;           // 0 -> 1 -> 0
  const k = ease(Math.min(1, Math.max(0, (tri - 0.12) / 0.76))); // hold 12% at each end
  await p.evaluate((y) => (document.getElementById('pg').style.transform = `translateY(${-y}px)`), k * maxScroll);
  await p.locator('#v').screenshot({ path: `${dir}/f${String(i).padStart(4, '0')}.png` });
}
await b.close();
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', fps, '-i', `${dir}/f%04d.png`, '-an', '-vf', 'scale=1600:-2,format=yuv420p',
  '-c:v', 'libx264', '-crf', '24', '-preset', 'slow', '-movflags', '+faststart', out]);
fs.rmSync(dir, { recursive: true });
console.log('wrote', out, 'scroll px', Math.round(maxScroll));
