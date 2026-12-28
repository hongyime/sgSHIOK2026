import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
const root='C:\\sgSHIOK2026'; if(process.cwd()!==root) throw Error('Wrong root');
const out=resolve(process.argv[2]); mkdirSync(out,{recursive:true});
const profile=resolve(root,'tmp/t01-production-capture-profile-20261011-02'); mkdirSync(profile,{recursive:false});
const report={root,out,profile,startedAt:new Date().toISOString(),url:'https://sgshiok.hong-yi.me/?debugMap=1&postal=018956',requests:[],responses:[],errors:[],files:[]};
const sha=b=>createHash('sha256').update(b).digest('hex');
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--no-first-run','--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--disable-component-update','--disable-sync','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{cwd:root,windowsHide:true,stdio:['ignore','ignore','pipe'],env:{...process.env,TEMP:profile,TMP:profile}});
let stderr=''; chrome.stderr.on('data',b=>{stderr+=b;});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
let ws,closed=false,id=0;const pending=new Map(),loaded=new Set(),docIds=[];
const send=(method,params={})=>new Promise((resolve,reject)=>{const key=++id;const timer=setTimeout(()=>{pending.delete(key);reject(Error('CDP timeout '+method));},30000);pending.set(key,{resolve:v=>{clearTimeout(timer);resolve(v);},reject:e=>{clearTimeout(timer);reject(e);}});ws.send(JSON.stringify({id:key,method,params}));});
const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
const waitFor=async(name,expression,timeout=120000)=>{const until=Date.now()+timeout;let value;while(Date.now()<until){value=await evaluate(expression);if(value)return value;await delay(250);}throw Error(name+' timeout: '+JSON.stringify(value));};
try{
 let endpoint; for(let i=0;i<120;i++){endpoint=/DevTools listening on (ws:\/\/[^\s]+)/.exec(stderr)?.[1];if(endpoint)break;await delay(250);} if(!endpoint)throw Error('Chrome CDP endpoint missing');
 const tabs=await(await fetch('http://'+new URL(endpoint).host+'/json')).json();const tab=tabs.find(t=>t.type==='page');if(!tab)throw Error('Page target missing');
 ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((ok,no)=>{const t=setTimeout(()=>no(Error('CDP open timeout')),15000);ws.onopen=()=>{clearTimeout(t);ok();};ws.onerror=()=>{clearTimeout(t);no(Error('CDP socket error'));};});
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(!p)return;pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);return;}
  if(m.method==='Runtime.exceptionThrown')report.errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
  if(m.method==='Network.requestWillBeSent'){const q=m.params.request;report.requests.push({id:m.params.requestId,url:q.url,method:q.method,type:m.params.type,initiator:m.params.initiator?.type,stack:m.params.initiator?.stack?.callFrames?.slice(0,3).map(f=>({url:f.url,functionName:f.functionName,lineNumber:f.lineNumber}))});}
  if(m.method==='Network.responseReceived'){const r=m.params.response;const entry={id:m.params.requestId,url:r.url,status:r.status,type:m.params.type,mimeType:r.mimeType,fromServiceWorker:r.fromServiceWorker};report.responses.push(entry);if(m.params.type==='Document')docIds.push(m.params.requestId);}
  if(m.method==='Network.loadingFinished')loaded.add(m.params.requestId);
 };
 for(const domain of ['Page','Runtime','Network','ServiceWorker'])await send(domain+'.enable');
 await send('Page.navigate',{url:report.url});
 const state=await waitFor('selected route',`(()=>{const m=window.__shiokRouteMap,d=window.__shiokRouteDebug;if(!m||!d)return null;let f=[];try{f=m.queryRenderedFeatures({layers:['shiokest-route-line']})}catch{};return document.querySelector('main')?.dataset.mapStatus==='ready'&&f.filter(x=>x.properties?.render_key===d.routeKey).length===4?{url:location.href,status:document.querySelector('main')?.dataset.mapStatus,key:d.routeKey,timeOrigin:performance.timeOrigin,features:f.length,text:document.body.innerText.slice(0,1800),controller:navigator.serviceWorker.controller?.scriptURL,buildId:document.querySelector('script[src*="/_next/static/"]')?.src.split('/_next/static/')[1]?.split('/')[0]||null}:null})()`);
 report.page=state; report.capturedAt=new Date().toISOString();
 for(const id of docIds.filter(x=>loaded.has(x))){try{const b=await send('Network.getResponseBody',{requestId:id});const bytes=Buffer.from(b.body,b.base64Encoded?'base64':'utf8');const path=resolve(out,'document-'+id+'.html');writeFileSync(path,bytes,{flag:'wx'});report.files.push({path,bytes:bytes.length,sha256:sha(bytes),kind:'document'});}catch(e){report.errors.push('document body: '+e.message);}}
 const html=await evaluate('document.documentElement.outerHTML');const liveHtml=Buffer.from(html,'utf8');writeFileSync(resolve(out,'post-hydration.html'),liveHtml,{flag:'wx'});report.files.push({path:resolve(out,'post-hydration.html'),bytes:liveHtml.length,sha256:sha(liveHtml),kind:'post-hydration'});
 const nextPaths=[...new Set(report.requests.map(x=>{try{return new URL(x.url).pathname}catch{return null}}).filter(p=>p&&p.startsWith('/_next/static/')))];
 report.nextAssets=nextPaths.map(path=>{const q=report.responses.filter(x=>{try{return new URL(x.url).pathname===path}catch{return false}});return{path,responses:q.map(x=>({status:x.status,type:x.type,mimeType:x.mimeType}))};});
 report.maplibreRequests=report.requests.filter(x=>{try{return new URL(x.url).pathname.startsWith('/maplibre/')}catch{return false;}}).map(x=>({url:x.url,type:x.type}));
 report.completeRequests=report.requests.length;
 await send('Page.captureScreenshot',{format:'png'}).then(x=>writeFileSync(resolve(out,'production-A.png'),Buffer.from(x.data,'base64'),{flag:'wx'}));
} catch(e){report.failure=e.stack||e.message;console.error(e);} finally{
 report.finishedAt=new Date().toISOString();
 try{if(ws&&ws.readyState===WebSocket.OPEN){await send('Page.close').catch(()=>{});ws.close();}}catch{}
 if(!closed){chrome.kill();await new Promise(r=>{if(chrome.exitCode!==null)r();else{const t=setTimeout(r,5000);chrome.once('exit',()=>{clearTimeout(t);r();});}});}
 report.chromeExit={code:chrome.exitCode,signal:chrome.signalCode};
 writeFileSync(resolve(out,'capture.json'),JSON.stringify(report,null,2)+'\\n',{flag:'wx'});
}
if(report.failure||!report.page)process.exitCode=1; else console.log(JSON.stringify({out:report.out,page:report.page,assets:report.nextAssets?.length,errors:report.errors.length}));
