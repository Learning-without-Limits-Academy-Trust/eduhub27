// Renders the speaker areas sign landscape at 1920 x 1080, and a sharper 3840 x 2160 copy.
//   node docs/print/speaker-areas/render-landscape.cjs
const path = require('path');
let chromium;
try{ ({ chromium } = require('playwright')); }catch{ ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const dir = __dirname;
(async () => {
  const b = await chromium.launch();
  for (const [scale, name] of [[1, 'EduHub-speaker-areas-1920x1080.png'], [2, 'EduHub-speaker-areas-3840x2160.png']]) {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: scale });
    await p.goto('file://' + path.join(dir, 'sign-landscape.html'));
    await p.waitForTimeout(1800);
    const overflow = await p.evaluate(() => [...document.querySelectorAll('.main')].map(el => Math.round(el.getBoundingClientRect().bottom - 1080 + 0) + '/' + (el.scrollHeight - el.clientHeight)));
    console.log(name, 'overflow (page, card):', overflow.join(', '));
    await p.screenshot({ path: path.join(dir, name) });
    await p.close();
  }
  await b.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
