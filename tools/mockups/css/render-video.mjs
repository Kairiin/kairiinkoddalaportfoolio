// Renders a motion scene to MP4: poses the page at N progress steps (deterministic, no real-time capture), then ffmpeg.
// Usage: node css/render-video.mjs <scene> <out.mp4> [seconds=8] [fps=30]
import { createRequire } from 'module';
import fs from 'fs';
import { execFileSync } from 'child_process';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright');
const [scene, out, secs = '8', fps = '30'] = process.argv.slice(2);
const here = new URL('./', import.meta.url).pathname;
const dir = fs.mkdtempSync('/tmp/mockvid-');
const n = Math.round(+secs * +fps);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1200 } });
await p.goto(`file://${here}index.html?scene=${scene}`);
await p.evaluate(() => window.ready);
for (let i = 0; i < n; i++) {
  await p.evaluate((x) => window.setP(x), i / n);
  await p.locator('#stage').screenshot({ path: `${dir}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 });
}
await b.close();
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', fps, '-i', `${dir}/f%04d.jpg`, '-an', '-vf', 'scale=1440:-2',
  '-c:v', 'libx264', '-crf', '25', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
fs.rmSync(dir, { recursive: true });
console.log('wrote', out);
