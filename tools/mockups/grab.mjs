// Takes sharp viewport screenshots of live pages for mockup screens: node grab.mjs name=url ...
import { createRequire } from 'module';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const out = new URL('./screens/', import.meta.url).pathname;
const b = await chromium.launch();
for (const arg of process.argv.slice(2)) {
  const [name, url] = arg.split('=');
  for (const [tag, vp, dsf, mobile] of [['d', { width: 1440, height: 900 }, 2, false], ['m', { width: 390, height: 844 }, 3, true]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dsf, isMobile: mobile, hasTouch: mobile });
    const p = await ctx.newPage();
    try { await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 }); } catch (e) { console.log('slow', url, e.message.slice(0, 60)); }
    await p.getByRole('button', { name: /Nõustun|Accept/i }).click({ timeout: 3000 }).catch(() => {});
    await p.waitForTimeout(2500);
    await p.screenshot({ path: `${out}${name}-${tag}.jpg`, type: 'jpeg', quality: 95 });
    console.log('ok', name, tag, (await p.title()));
    await ctx.close();
  }
}
await b.close();
