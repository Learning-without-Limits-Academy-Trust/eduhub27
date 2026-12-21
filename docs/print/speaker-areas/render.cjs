// Renders the speaker areas sign at 1080 x 1920, and a sharper 2160 x 3840 copy.
//   node docs/print/speaker-areas/render.cjs
const path = require('path');
let chromium;
try{ ({ chromium } = require('playwright')); }catch{ ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const dir = __dirname;
(async () => {
  const b = await chromium.launch();
  for (const [scale, name] of [[1, 'EduHub-speaker-areas-1080x1920.png'], [2, 'EduHub-speaker-areas-2160x3840.png']]) {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
    await p.goto('file://' + path.join(dir, 'sign.html'));
    await p.waitForTimeout(1800);
    const overflow = await p.evaluate(() => [...document.querySelectorAll('.main')].map(el => Math.round(el.getBoundingClientRect().bottom - 1920 + 0) + '/' + (el.scrollHeight - el.clientHeight)));
    console.log(name, 'overflow (page, card):', overflow.join(', '));
    await p.screenshot({ path: path.join(dir, name) });
    await p.close();
  }
  await b.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
