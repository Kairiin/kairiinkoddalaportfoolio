// Renders mockup stills (and optional looping mp4s) for every portfolio project.
// Usage: python3 prep.py && node render.mjs [project-slug ...] [--video]
import { createRequire } from 'module';
import { spawn, execSync } from 'child_process';
import fs from 'fs';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright');
const root = new URL('../../', import.meta.url).pathname;
const out = root + 'public/img/mockups/';
fs.mkdirSync(out, { recursive: true });
import { scenes } from './scenes.js';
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
