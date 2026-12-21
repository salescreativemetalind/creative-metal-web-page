// Run with NODE_PATH pointing to existing axe-core and puppeteer-core, and CHROME_PATH set.
const {createServer} = require('node:http');
const {readFile} = require('node:fs/promises');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.resolve(__dirname, '../.vercel/output/static');
const contrastRoutes = [
  "/carbon-steel-pipe-supplier-india",
  "/duplex-2205-plate-supplier-india",
  "/inconel-718-supplier-india",
  "/ms-angle-channel-supplier-vadodara",
  "/ms-beam-ismb-supplier-india",
  "/ms-flat-bar-supplier-india",
  "/ss-304-316l-pipe-supplier-india",
  "/ss-sheet-supplier-vadodara",
  "/stainless-steel-supplier-vadodara"
];
const server = createServer(async (req, res) => {
  let file = path.resolve(root, '.' + new URL(req.url, 'http://localhost').pathname);
  if (file !== root && !file.startsWith(root + path.sep)) return res.writeHead(403).end();
  if (!path.extname(file)) file = path.join(file, 'index.html');
  try { res.setHeader('Content-Type', ({'.js':'text/javascript','.css':'text/css','.html':'text/html'})[path.extname(file)] || 'application/octet-stream'); res.end(await readFile(file)); } catch { res.writeHead(404).end(); }
});
(async () => {
  await new Promise(r => server.listen(0,'127.0.0.1',r));
  const browser = await puppeteer.launch({executablePath:process.env.CHROME_PATH, args:['--no-sandbox']});
  try { for (const width of [1280,390]) for (const route of ['/','/ss-pipe-supplier', ...contrastRoutes]) {
    const page = await browser.newPage(); const origin = 'http://127.0.0.1:'+server.address().port;
    await page.setRequestInterception(true); page.on('request',r => r.url().startsWith(origin+'/') || r.url().startsWith('data:') ? r.continue() : r.abort());
    await page.setViewport({width,height:900}); const response = await page.goto(origin+route,{waitUntil:'networkidle2'}); if(response.status()!==200) throw Error(route);
    await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
    const rules = contrastRoutes.includes(route) ? ['color-contrast'] : ['aria-hidden-focus','color-contrast','target-size','heading-order','label-content-name-mismatch'];
    const violations = await page.evaluate(async rules => (await axe.run(document,{runOnly:rules})).violations.map(v=>[v.id,v.nodes.map(n=>[n.target,n.failureSummary])]), rules);
    console.log(width,route,JSON.stringify(violations)); if(violations.length) process.exitCode=1;
    if (!contrastRoutes.includes(route)) for(let i=0;i<20;i++){await page.keyboard.press('Tab'); if(await page.evaluate(()=>!!document.activeElement.closest('[aria-hidden="true"], [inert]'))) throw Error('Keyboard entered hidden content: '+route);}
    if (route === '/') {
      for (const selector of ['.hss-dot', '.cat-banner-dot']) {
        await page.focus(selector);
        await page.keyboard.press('Tab');
        await page.keyboard.press('Enter');
        if (!await page.evaluate(sel => document.activeElement.matches(sel) && document.activeElement.getAttribute('aria-pressed') === 'true', selector)) {
          throw Error('Keyboard could not select the next ' + selector);
        }
      }
    }
    await page.close();
  }} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
