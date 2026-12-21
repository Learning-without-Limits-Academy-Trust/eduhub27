// Renders the A4 room list as a PDF and a high-resolution PNG.   node docs/print/room-list/render.cjs
const path = require('path');
let chromium;
try{ ({ chromium } = require('playwright')); }catch{ ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const dir = __dirname;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 3 });
  await p.goto('file://' + path.join(dir, 'rooms.html')); await p.waitForTimeout(1800);
  console.log('spare space at the bottom (px):', await p.evaluate(() => document.querySelector('.foot').getBoundingClientRect().top - document.querySelector('.area.orange').getBoundingClientRect().bottom), 'clipped rows:', await p.evaluate(() => [...document.querySelectorAll('.area')].filter(a => a.scrollHeight > a.clientHeight + 1).length), 'page overflow:', await p.evaluate(() => document.body.scrollHeight - 1123), 'times row overflow:', await p.evaluate(() => Math.round(document.querySelector('.times span:last-child').getBoundingClientRect().right - (794 - 53))));
  await p.screenshot({ path: path.join(dir, 'EduHub-2027-room-list-A4.png') });
  await p.pdf({ path: path.join(dir, 'EduHub-2027-room-list-A4.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
