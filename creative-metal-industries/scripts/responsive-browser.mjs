// Run from the app root. No network downloads or build step.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';

const pages = ['','ss-pipe-supplier','stainless-steel-supplier-vadodara','ms-angle-channel-supplier-vadodara','ss-sheet-supplier-vadodara','ms-beam-ismb-supplier-india','ms-flat-bar-supplier-india','ss-304-316l-pipe-supplier-india','inconel-718-supplier-india','carbon-steel-pipe-supplier-india','duplex-2205-plate-supplier-india'];
const viewports = [[320,800],[375,812],[768,1024],[1024,768],[1440,1000]];
const root = path.resolve('.vercel/output/static');
const out = process.env.OUT || fs.mkdtempSync(path.join(os.tmpdir(),'responsive-'));
fs.mkdirSync(out,{recursive:true}); console.log(out);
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
const rows=[];
try {
  const portFile=path.join(profile,'DevToolsActivePort');
  for(let i=0;i<100 && !fs.existsSync(portFile);i++) await wait(100);
  const port=fs.readFileSync(portFile,'utf8').split('\n')[0];
  const targets=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl); await once(ws,'open');
  let id=0; const pending=new Map();
  let exceptions=[];
  ws.onmessage=({data})=>{const m=JSON.parse(data); if(m.method==='Runtime.exceptionThrown') exceptions.push(m.params.exceptionDetails); if(m.method==='Network.responseReceived' && m.params.response.url.startsWith('http://127.0.0.1:') && m.params.response.status>=400) exceptions.push([m.params.response.status,m.params.response.url]); if(m.method==='Runtime.consoleAPICalled' && m.params.type==='error') exceptions.push(m.params.args); if(pending.has(m.id)){pending.get(m.id)(m); pending.delete(m.id)}};
  async function call(method,params={}){const n=++id;const m=await new Promise(resolve=>{pending.set(n,resolve);ws.send(JSON.stringify({id:n,method,params}))}); if(m.error)throw Error(m.error.message);return m.result}
  async function evaluate(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description);return r.result.value}
  await call('Runtime.enable');
  await call('Network.enable');
  for(const page of (process.env.P11_SMOKE ? ['',pages.at(-1)] : pages)) for(const [width,height] of (process.env.P11_SMOKE ? [viewports[1]] : viewports)){
    exceptions=[];
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
    const url=`http://127.0.0.1:${server.address().port}/${page ? page+'/' : ''}`;
    await call('Page.navigate',{url});
    for(let i=0;i<100 && !await evaluate(`location.href===${JSON.stringify(url)} && document.readyState==='complete'`);i++) await wait(50);
    if(process.env.CSS) await evaluate(`document.head.appendChild(document.createElement('style')).textContent=${JSON.stringify(fs.readFileSync(process.env.CSS,'utf8'))}`);
    const row=await evaluate(`(async()=>{await document.fonts.ready;const client=document.documentElement.clientWidth,scroll=document.documentElement.scrollWidth;const rects=[...document.querySelectorAll('footer .footer-grid,footer .footer-bottom-links,footer .footer-bottom-links a,.i718-fields,.i718-fields label,.i718-fields input,.flat-diagram,.flat-diagram span,main input[type=number]')].map(e=>{const {left,right}=e.getBoundingClientRect();return {tag:e.tagName,cls:e.className,left,right,client:e.clientWidth,scroll:e.scrollWidth}});return {client,scroll,rects,h1:document.querySelector('h1')?.textContent}})()`);
    row.ok=!!row.h1 && row.client>0 && row.scroll<=row.client && row.rects.every(e=>e.left>=-1 && e.right<=row.client+1 && e.scroll<=e.client+1);
    if(page.startsWith('inconel')) row.ok &&= row.rects.filter(e=>e.tag==='INPUT').length===4;
    row.images=await evaluate(`Promise.all([...document.images].map(async img=>{
      img.loading='eager';try{await img.decode()}catch{}
      return {src:img.currentSrc || img.src, width:img.naturalWidth,height:img.naturalHeight};
    }))`);
    row.ok &&= row.images.length>0 && row.images.every(img=>(img.width>0 && img.height>0) || (!page && new URL(img.src).hostname==='cdn.lohalive.com'));
    if(!process.env.LAYOUT_ONLY){
      row.contact=await evaluate(`(async()=>{
        const hrefs=[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'));
        const home=await fetch('/');const doc=new DOMParser().parseFromString(await home.text(),'text/html');
        const form=hrefs.some(h=>new URL(h,location.href).href===location.origin+'/#contact') && home.ok && !!doc.getElementById('contact');
        const phone=hrefs.includes('tel:+919998280619');
        const whatsapp=hrefs.some(h=>new URL(h,location.href).origin==='https://wa.me' && new URL(h,location.href).pathname==='/919998280619');
        return {form,phone,whatsapp,ok:form && phone && whatsapp};
      })()`);
      row.ok &&= row.contact.ok;
      const faq=!page ? await evaluate(`(()=>{const b=document.querySelector('.faq-question');if(!b)return false;const state=()=>b.getAttribute('aria-expanded');const initial=state();b.click();const changed=state()!==initial;b.click();return changed && state()===initial})()`) : await evaluate(`(()=>{const d=document.querySelector('main details:has(summary)');if(!d)return null;const s=d.querySelector('summary');d.open=false;s.click();const opened=d.open;s.click();return opened&&!d.open})()`);
      row.faq=faq;row.ok &&= faq!==false;
      const expectsCalculator = !['','ss-pipe-supplier','stainless-steel-supplier-vadodara'].includes(page);
      const calc=await evaluate(`(async()=>{
        const field=document.querySelector('main input[type=number]');
        if(!field)return null;
        const section=field.closest('section'), initial=field.value, before=section.innerText;
        const set=value=>{field.value=value;field.dispatchEvent(new Event('input',{bubbles:true}))};
        const observe=async predicate=>{
          const start=performance.now();
          while(!predicate()){
            if(performance.now()-start>=2000)return null;
            await new Promise(resolve=>setTimeout(resolve,20));
          }
          return Math.round(performance.now()-start);
        };
        set('0');
        const invalidMs=await observe(()=>section.innerText!==before);
        set(initial);
        const restoredMs=await observe(()=>section.innerText===before);
        return {invalidMs,restoredMs,ok:invalidMs!==null && restoredMs!==null};
      })()`);
      row.calculator=calc?.ok ?? (expectsCalculator ? false : null);
      row.calculatorTiming=calc;
      row.ok &&= row.calculator!==false;
      if(width<=960 && !page && !await evaluate(`!!document.querySelector('[aria-controls="mobile-nav"]')`)){
        row.menu=await evaluate(`(()=>{const t=document.querySelector('.hamburger'),m=document.querySelector('.mobile-menu');if(!t?.offsetWidth)return false;t.click();const open=m?.classList.contains('open');m?.querySelector('.mobile-close')?.click();return open && !m.classList.contains('open')})()`);
        row.ok &&=row.menu;
      } else if(width<=960){
        const trigger='[aria-controls="mobile-nav"]';
        const state=()=>evaluate(`(()=>{const t=document.querySelector('${trigger}'), menu=document.getElementById('mobile-nav');return {expanded:t?.getAttribute('aria-expanded'),inside:menu?.contains(document.activeElement),restored:!!t && document.activeElement===t}})()`);
        const clicked=await evaluate(`(()=>{const t=document.querySelector('${trigger}');if(!t?.offsetWidth)return false;t.focus();t.click();return true})()`);
        const open=await state();
        for(const type of ['keyDown','keyUp']) await call('Input.dispatchKeyEvent',{type,key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
        const closed=await state();
        row.menu={clicked,open,closed,ok:clicked && open.expanded==='true' && open.inside && closed.expanded==='false' && !closed.inside && closed.restored};
        row.ok &&=row.menu.ok;
      }
      if(page.startsWith('duplex-2205')) {row.duplex=await evaluate(`(()=>{const faq=document.querySelector('details:has(summary)'),summary=faq?.querySelector('summary');if(faq?.open)summary.click();summary?.click();const opened=faq?.open;summary?.click();const faqPassed=opened && !faq.open;const section=document.querySelector('section[aria-labelledby="estimate"]');if(!section)return {ok:false,error:'Missing calculator'};const inputs=section.querySelectorAll('input'), result=section.querySelector('[aria-live]'),set=(i,v)=>{inputs[i].value=v;inputs[i].dispatchEvent(new Event('input',{bubbles:true}))};['1000','1000','10','2','100'].forEach((v,i)=>set(i,v));const priced=result.innerText;set(3,'0');const invalid=result.innerText;set(3,'2');set(4,'');const restored=result.innerText;return {faqPassed,priced,invalid,restored,ok:faqPassed && priced.includes('₹15,600') && priced.includes('156 kg') && invalid.includes('positive') && restored.includes('Total:') && !restored.includes('₹')}})()`);row.ok &&=row.duplex.ok;}
    }
    row.exceptions=exceptions; row.ok &&= exceptions.length===0;
    rows.push({page,width,height,...row});
    if(process.env.SHOTS==='1'){const shot=await call('Page.captureScreenshot');fs.writeFileSync(path.join(out,`${page}-${width}x${height}.png`),Buffer.from(shot.data,'base64'))}
  }
  // Navigate via internal links without a reload: head tags must update in the same document.
  await evaluate('window.__releaseNavigationProbe = true');
  exceptions=[];
  const navigations=[];
  for(const [path,image] of [['/ss-pipe-supplier','/og-image.jpg'],['/carbon-steel-pipe-supplier-india','/img/cs_seamless_pipe.png'],['/duplex-2205-plate-supplier-india','/img/duplex-2205-flat-products.webp']]){
    const clicked=await evaluate(`(()=>{const a=document.querySelector('a[href="${path}"]');if(!a)return false;a.click();return true})()`);
    let state;
    for(let i=0;i<80;i++){
      state=await evaluate(`(()=>{const vals=s=>[...document.querySelectorAll(s)].map(n=>n.content);return {path:location.pathname,sameDocument:!!window.__releaseNavigationProbe,og:vals('meta[property="og:image"]'),twitter:vals('meta[name="twitter:image"]'),url:vals('meta[property="og:url"]')}})()`);
      if(state.path===path && state.og[0]?.endsWith(image))break;
      await wait(50);
    }
    const absolute='https://www.creativemetalind.com';
    navigations.push({requestedPath:path,clicked,...state,ok:clicked && state.sameDocument && state.path===path && [state.og,state.twitter].every(v=>v.length===1 && v[0]===absolute+image) && state.url.length===1 && state.url[0]===absolute+path});
  }
  fs.writeFileSync(path.join(out,'navigation.json'),JSON.stringify(navigations,null,2));
  if(exceptions.length){console.error('SPA errors:',exceptions);process.exitCode=1;}
  if(navigations.some(n=>!n.ok))process.exitCode=1;
  ws.close();
} finally {fs.writeFileSync(path.join(out,'rects.json'),JSON.stringify(rows,null,2));child.kill();server.closeAllConnections();server.close();await once(child,'exit');fs.rmSync(profile,{recursive:true,force:true})}
const failures=rows.filter(r=>!r.ok);console.log(`${rows.length-failures.length}/${rows.length} passed`);if(failures.length)process.exitCode=1;
