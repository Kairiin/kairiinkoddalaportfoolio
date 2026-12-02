// Renders mockup stills (and optional looping mp4s) for every portfolio project.
// Usage: node render.mjs [project-slug ...] [--video]
import { createRequire } from 'module';
import { spawn, execSync } from 'child_process';
import fs from 'fs';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright');
const root = new URL('../../', import.meta.url).pathname;
const out = root + 'public/img/mockups/';
fs.mkdirSync(out, { recursive: true });
const I = n => '/public/img/' + n;
const lap = (img, x = -0.9) => ({ type: 'laptop', img, pos: [x, 0, -0.3], ry: 0.2, scale: 1.1 });
const tab = (img, x = 3.1) => ({ type: 'tablet', img, pos: [x, 0, 1.4], ry: -0.28, scale: 0.95, lean: 0.14 });
const scenes = {
  'ole-valmis': { color: '#f2b2a4', dist: 12, look: [0, 0.9, 0], devices: [
    { type: 'phone', img: I('cs/ov-start.jpg'), pos: [-2.5, 0, -0.4], ry: 0.32, scale: 1.45 },
    { type: 'phone', img: I('cs/ov-welcome.jpg'), pos: [0, 0, 0.5], ry: 0, scale: 1.6 },
    { type: 'phone', img: I('cs/ov-progress.jpg'), pos: [2.5, 0, -0.4], ry: -0.32, scale: 1.45 }] },
  'transparent': { color: '#2f5d63', tint: 0.62, dist: 13, look: [0.3, 1.1, 0], devices: [lap(I('tr/land.jpg')), tab(I('tr/tool.jpg'))] },
  'olly': { color: '#f2c14e', tint: 0.5, dist: 13, look: [0.3, 1.1, 0], devices: [lap(I('olly/after-home.jpg')), tab(I('olly/after-compare.jpg'), 3.2)] },
  'sheldcube': { color: '#c9dcc0', tint: 0.3, dist: 14, look: [0, 1.1, 0], devices: [
    { type: 'tablet', img: I('sc/nav.jpg'), pos: [-3.5, 0, 0.6], ry: 0.3, scale: 0.9, lean: 0.14 },
    { type: 'laptop', img: I('sc/cover.jpg'), pos: [0.7, 0, -0.6], ry: -0.12, scale: 1.1 },
    { type: 'tablet', img: I('sc/cards-after.jpg'), pos: [4.0, 0, 1.2], ry: -0.34, scale: 0.8, lean: 0.14 }] },
  'mta': { color: '#0b2540', tint: 0.72, dist: 13, look: [0.3, 1.1, 0], devices: [lap(I('cs/mta-home.jpg')), tab(I('cs/mta-guide.jpg'))] },
  'mullast': { color: '#c9ad62', tint: 0.5, dist: 14, look: [0, 1.1, 0], devices: [
    { type: 'phone', img: I('cs/ml-touch.jpg'), pos: [-3.7, 0, 0.9], ry: 0.34, scale: 1.3 },
    { type: 'laptop', img: I('mullast.jpg'), pos: [0.3, 0, -0.5], ry: -0.1, scale: 1.1 },
    { type: 'phone', img: I('cs/ml-walk.jpg'), pos: [3.9, 0, 0.9], ry: -0.34, scale: 1.3 }] },
  'filter': { color: '#a53355', tint: 0.62, dist: 12, look: [0, 0.9, 0], devices: [
    { type: 'phone', img: I('filter-poster.jpg'), pos: [-1.5, 0, 0.2], ry: 0.25, scale: 1.6 },
    { type: 'phone', img: I('filter-poster.jpg'), pos: [1.7, 0, -0.5], ry: -0.25, scale: 1.45 }] },
  'more': { color: '#d9d4ca', tint: 0.2, dist: 13, look: [0, 1.1, 0], devices: [
    { type: 'poster', img: I('poster.jpg'), pos: [-3, 0, 0.4], ry: 0.25, scale: 1.25, lean: 0.12 },
    { type: 'laptop', img: I('kultuurimalestised.jpg'), pos: [1.4, 0, -0.4], ry: -0.16, scale: 1.05 }] },
};
const only = process.argv.slice(2).filter(a => !a.startsWith('--')), video = process.argv.includes('--video');
const srv = spawn('python3', ['-m', 'http.server', '8765'], { cwd: root, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1200 } });
p.on('pageerror', e => console.log('ERR', e.message));
p.on('console', m => m.type() === 'error' && console.log('CONSOLE', m.text()));
await p.goto('http://localhost:8765/tools/mockups/index.html');
await p.waitForFunction('window.ready');
for (const [name, cfg] of Object.entries(scenes)) {
  if (only.length && !only.includes(name)) continue;
  await p.evaluate(c => window.setup(c), cfg);
  await p.locator('canvas').screenshot({ path: `${out}${name}.png` });
  console.log('still', name);
  if (video) {
    const tmp = `/tmp/mk-${name}`; fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp);
    const N = 90;
    for (let i = 0; i < N; i++) {
      await p.evaluate(t => window.render(t), i / N);
      await p.locator('canvas').screenshot({ path: `${tmp}/${String(i).padStart(3, '0')}.png` });
    }
    execSync(`ffmpeg -y -loglevel error -framerate 30 -i ${tmp}/%03d.png -vf scale=1280:-2 -c:v libx264 -pix_fmt yuv420p -crf 20 -movflags +faststart ${out}${name}.mp4`);
    console.log('video', name);
  }
}
await b.close(); srv.kill();
