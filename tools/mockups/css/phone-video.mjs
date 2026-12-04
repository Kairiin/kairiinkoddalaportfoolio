// Phone walkthrough video: screens (png) push in one after another inside frame/iphone15.svg, looping.
// Usage: [BG=#e6e4e1] node css/phone-video.mjs <out.mp4> <hold-seconds> <screen1.png> <screen2.png> ...
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright');
const [out, holdS, ...shots] = process.argv.slice(2);
const here = new URL('./', import.meta.url).pathname;
const frame = path.resolve(here, '../frame/iphone15.svg');
const dir = fs.mkdtempSync('/tmp/phonevid-');
const fps = 30, hold = +holdS * fps, move = 14;           // frames per hold / per push
const SX = 7.338, SY = 30.081, SW = 423.249, SH = 862.674; // screen rect in the 452x916 frame
const imgs = shots.map((s, i) => `<img class="s" id="s${i}" src="file://${path.resolve(s)}">`).join('');
fs.writeFileSync(`${dir}/p.html`, `<body style="margin:0;background:${process.env.BG || '#e6e4e1'}">
<style>.s{position:absolute;top:0;left:50%;height:100%;width:auto;transform:translateX(-50%);will-change:transform}</style>
<div id="v" style="position:relative;width:452px;height:916px">
<img src="file://${frame}" style="position:absolute;inset:0">
<div id="scr" style="position:absolute;left:${SX}px;top:${SY}px;width:${SW}px;height:${SH}px;overflow:hidden;border-radius:0 0 54px 54px;background:#fafafa">${imgs}</div></div>`);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 452, height: 916 }, deviceScaleFactor: 2 });
await p.goto(`file://${dir}/p.html`);
await p.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
const n = shots.length, ease = (x) => 1 - Math.pow(1 - x, 3);
const total = n * (hold + move);
for (let f = 0; f < total; f++) {
  const seg = Math.floor(f / (hold + move)), r = f % (hold + move);
  const k = r < hold ? 0 : ease((r - hold) / move);      // push progress to the next screen
  await p.evaluate(([seg, k, n, W]) => {
    for (let i = 0; i < n; i++) {
      const el = document.getElementById('s' + i);
      const rel = i - seg - k, wrap = ((rel % n) + n + n / 2) % n - n / 2; // shortest, looping
      el.style.transform = `translateX(calc(-50% + ${wrap * W}px))`;
      el.style.visibility = Math.abs(wrap) < 1.01 ? 'visible' : 'hidden';
    }
  }, [seg, k, n, SW]);
  await p.locator('#v').screenshot({ path: `${dir}/f${String(f).padStart(4, '0')}.png` });
}
await b.close();
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', `${dir}/f%04d.png`, '-an', '-vf', 'scale=904:-2,format=yuv420p',
  '-c:v', 'libx264', '-crf', '23', '-preset', 'slow', '-movflags', '+faststart', out]);
fs.rmSync(dir, { recursive: true });
console.log('wrote', out, total, 'frames');
