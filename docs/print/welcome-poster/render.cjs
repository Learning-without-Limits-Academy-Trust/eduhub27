// Renders the welcome (arrival sign-in) poster from public/admin/desk/poster.html
// as an A4 PDF and a high-resolution PNG.   node docs/print/welcome-poster/render.cjs
const path = require('path'); const http = require('http'); const fs = require('fs');
let chromium;
try{ ({ chromium } = require('playwright')); }catch{ ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const pub = path.join(__dirname, '../../../public'); const dir = __dirname;
const types = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.png':'image/png', '.svg':'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(pub, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
srv.listen(0, async () => {
  const url = `http://127.0.0.1:${srv.address().port}/admin/desk/poster.html`;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 4 });
  await p.goto(url); await p.waitForTimeout(2000);
  await p.emulateMedia({ media: 'print' });
  await p.pdf({ path: path.join(dir, 'EduHub-2027-welcome-sign-in-poster-A4.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await p.locator('.poster').screenshot({ path: path.join(dir, 'EduHub-2027-welcome-sign-in-poster-A4.png') });
  console.log(await p.evaluate(() => { const el = document.querySelector(".poster"); return el.getBoundingClientRect().height + " tall, content " + el.scrollHeight; }));
  await b.close(); srv.close();
});
