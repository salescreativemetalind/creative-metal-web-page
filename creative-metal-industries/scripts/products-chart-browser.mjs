// Run from the app root. No network downloads or build step.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';

const root = path.resolve('.vercel/output/static');
const chrome = process.env.CHROME || fs.globSync(`${os.homedir()}/.cache/ms-playwright/chromium-*/chrome-linux64/chrome`).sort().at(-1);
if (!chrome) throw Error('Set CHROME to a cached Chromium executable');
const server = http.createServer((req,res)=>{
  // The static output cannot serve Vercel functions. Model only the reviews read API.
  if(req.method==='GET' && new URL(req.url,'http://localhost').pathname==='/api/reviews') {
    return res.writeHead(200,{'content-type':'application/json'}).end(JSON.stringify({ok:true,data:{reviews:[],total:0,page:1,totalPages:0,avgRating:0,ratingDist:[]}}));
  }
  let file = path.join(root,new URL(req.url,'http://localhost').pathname);
  if (fs.statSync(file,{throwIfNoEntry:false})?.isDirectory()) file += '/index.html';
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.setHeader('content-type',({'.css':'text/css','.js':'text/javascript','.html':'text/html','.svg':'image/svg+xml'})[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});
server.listen(0,'127.0.0.1'); await once(server,'listening');
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'responsive-profile-'));
const child=spawn(chrome,['--headless','--no-sandbox','--disable-dev-shm-usage','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','--remote-debugging-port=0',`--user-data-dir=${profile}`,'about:blank'],{stdio:'ignore'});

try {
  const portFile=path.join(profile,'DevToolsActivePort');
  for(let i=0;i<100 && !fs.existsSync(portFile);i++) await wait(100);
  const port=fs.readFileSync(portFile,'utf8').split('\n')[0];
  const targets=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl); await once(ws,'open');
  const errors=[]; let id=0; const pending=new Map();
  ws.onmessage=({data})=>{const m=JSON.parse(data); if(m.method==='Runtime.exceptionThrown' || (m.method==='Runtime.consoleAPICalled' && m.params.type==='error')) errors.push(m.params); if(m.method==='Network.responseReceived' && m.params.response.url.startsWith('http://127.0.0.1:') && m.params.response.status>=400) errors.push([m.params.response.status,m.params.response.url]); if(pending.has(m.id)){pending.get(m.id)(m); pending.delete(m.id)}};
  async function call(method,params={}){const n=++id;const m=await new Promise(resolve=>{pending.set(n,resolve);ws.send(JSON.stringify({id:n,method,params}))}); if(m.error)throw Error(m.error.message);return m.result}
  async function evaluate(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description);return r.result.value}
  const base = `http://127.0.0.1:${server.address().port}`;
  const selector = '#ss-pipe-schedule-chart';
  const url = `${base}/products${selector}`;
  const chart = `document.querySelector('${selector}')`;
  const pressed = `document.querySelector('.pt-tab[aria-pressed="true"]')?.textContent.trim()`;
  async function check(label, expression) {
    for (let i = 0; i < 100; i++) {
      if (await evaluate(expression)) { console.log(`PASS ${label}`); return; }
      await wait(50);
    }
    console.error(await evaluate(`({pressed:${pressed},hidden:${chart}?.hidden,focus:document.activeElement.outerHTML.slice(0,160),url:location.href})`));
    throw Error(label);
  }
  async function enter() {
    for (const type of ['keyDown', 'keyUp']) await call('Input.dispatchKeyEvent', {type, key:'Enter', code:'Enter', windowsVirtualKeyCode:13, text:type === 'keyDown' ? '\r' : ''});
  }
  await call('Runtime.enable');
  await call('Network.enable');
  for(const width of [375,1440]) {
    console.log('Chart viewport',width);
    await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
    await call('Emulation.setScriptExecutionDisabled', {value:true});
    await call('Page.navigate', {url});
    await check('static chart and main', `document.querySelector('main#main-content[tabindex="-1"]') && ${chart}?.offsetHeight && ${chart}.querySelectorAll('tbody tr').length === 12 && ${chart}.textContent.includes('33.32')`);
    await call('Emulation.setScriptExecutionDisabled', {value:false});
    const active = `${chart} && document.activeElement === ${chart} && ${pressed} === 'SS Pipe SCH' && ${chart}.getBoundingClientRect().top < innerHeight`;
    await call('Page.navigate',{url:'about:blank'});
    await check('reset', `location.href === 'about:blank'`);
    await call('Page.navigate',{url});
    await check('direct fragment',active);
    await evaluate('window.beforeReload=true');
    await call('Page.reload');
    await check('refresh with fragment', `!window.beforeReload && ${active}`);
    await evaluate(`document.querySelector('.pt-tab').focus()`);
    await enter();
    await check('keyboard switch to MS Angle', `${pressed} === 'MS Angle' && ${chart}.hidden && document.activeElement.matches('.pt-tab')`);
    for(const source of ['/ss-pipe-supplier','/ss-304-316l-pipe-supplier-india']) {
      await call('Page.navigate', {url:base+source});
      const link = `document.querySelector('a[href="/products${selector}"]')`;
      await check(source+' link ready', `location.pathname===${JSON.stringify(source)} && document.readyState === 'complete' && !!${link}`);
      await evaluate(`window.sameDocument = true; ${link}.focus()`);
      await enter();
      await check('keyboard SPA entry', `window.sameDocument && ${active}`);
    }
  }
  const paths=[...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
  if(paths.length!==51 || new Set(paths).size!==51)throw Error('Expected 51 unique sitemap routes');
  for(const route of (process.env.P11_SMOKE ? paths.slice(0,2) : paths)){
    await call('Page.navigate',{url:base+route});
    await check(route+' ready',`location.pathname===${JSON.stringify(route)} && document.readyState==='complete'`);
    try { await skip(route); } catch(e) { errors.push(e.message); }
  }
  async function skip(label){
    for(const type of ['keyDown','keyUp'])await call('Input.dispatchKeyEvent',{type,key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
    await check(label+' first Tab',`document.activeElement.matches('a[href="#main-content"]')`);
    await enter();
    await check(label+' skip focus',`document.activeElement.matches('main#main-content')`);
  }
  await call('Page.navigate',{url:base+'/sitemap'});
  await check('sitemap ready',`location.pathname==='/sitemap' && document.readyState==='complete'`);
  await evaluate(`window.spaProbe=true;document.querySelector('a[href="/ss-pipe-supplier"]').click()`);
  await check('skip SPA destination',`window.spaProbe && location.pathname==='/ss-pipe-supplier'`);
  try { await skip('SPA'); } catch(e) { errors.push(e.message); }
  if(errors.length)throw Error(JSON.stringify(errors));
  ws.close();
} finally {
  child.kill(); server.closeAllConnections(); server.close(); await once(child,'exit');
  fs.rmSync(profile,{recursive:true,force:true});
}
