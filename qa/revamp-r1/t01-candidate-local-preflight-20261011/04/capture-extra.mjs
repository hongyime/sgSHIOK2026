import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';

const root = 'C:\\sgSHIOK2026';
if (process.cwd() !== root) throw Error('Wrong root');
const out = resolve(process.argv[2]);
mkdirSync(out, { recursive: true });
const profile = resolve(root, 'tmp/t01-production-capture-profile-20261011-04');
mkdirSync(profile, { recursive: false });
const paths = [
  '/sw.js?capture=t01-20261011',
  '/maplibre/6.4.1/LICENSE.txt',
  '/maplibre/6.4.1/maplibre-gl-shared.mjs',
  '/maplibre/6.4.1/maplibre-gl-worker.mjs',
];
const report = { root, out, profile, startedAt: new Date().toISOString(), fetched: [], requests: [], responses: [], errors: [], files: [] };
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--no-first-run', '--no-sandbox', '--use-angle=swiftshader',
  '--enable-unsafe-swiftshader', '--disable-background-networking', '--disable-component-update',
  '--disable-sync', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank',
], { cwd: root, windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'], env: { ...process.env, TEMP: profile, TMP: profile } });
let stderr = '';
chrome.stderr.on('data', bytes => { stderr += bytes; });
const delay = ms => new Promise(done => setTimeout(done, ms));
let ws;
let sequence = 0;
const pending = new Map();
const loaded = new Set();
const send = (method, params = {}) => new Promise((resolveSend, rejectSend) => {
  const id = ++sequence;
  const timer = setTimeout(() => { pending.delete(id); rejectSend(Error('CDP timeout ' + method)); }, 30000);
  pending.set(id, { resolve: value => { clearTimeout(timer); resolveSend(value); }, reject: error => { clearTimeout(timer); rejectSend(error); } });
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async expression => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
};
const waitFor = async (name, expression, timeout = 120000) => {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    const value = await evaluate(expression);
    if (value) return value;
    await delay(250);
  }
  throw Error(name + ' timeout');
};

try {
  let endpoint;
  for (let attempt = 0; attempt < 120; attempt++) {
    endpoint = /DevTools listening on (ws:\/\/[^\s]+)/.exec(stderr)?.[1];
    if (endpoint) break;
    await delay(250);
  }
  if (!endpoint) throw Error('Chrome CDP endpoint missing');
  const tabs = await (await fetch('http://' + new URL(endpoint).host + '/json')).json();
  const tab = tabs.find(target => target.type === 'page');
  if (!tab) throw Error('Page target missing');
  ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ok, no) => {
    const timer = setTimeout(() => no(Error('CDP open timeout')), 15000);
    ws.onopen = () => { clearTimeout(timer); ok(); };
    ws.onerror = () => { clearTimeout(timer); no(Error('CDP socket error')); };
  });
  ws.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const request = pending.get(message.id);
      if (!request) return;
      pending.delete(message.id);
      if (message.error) request.reject(Error(message.error.message));
      else request.resolve(message.result);
      return;
    }
    if (message.method === 'Runtime.exceptionThrown') report.errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    if (message.method === 'Network.requestWillBeSent') report.requests.push({ id: message.params.requestId, url: message.params.request.url, type: message.params.type });
    if (message.method === 'Network.responseReceived') {
      const response = message.params.response;
      report.responses.push({ id: message.params.requestId, url: response.url, status: response.status, type: message.params.type, mimeType: response.mimeType });
    }
    if (message.method === 'Network.loadingFinished') loaded.add(message.params.requestId);
    if (message.method === 'Network.loadingFailed' && message.params.errorText !== 'net::ERR_ABORTED') report.errors.push(message.params.errorText);
  };
  for (const domain of ['Page', 'Runtime', 'Network', 'ServiceWorker']) await send(domain + '.enable');
  await send('Page.navigate', { url: 'https://sgshiok.hong-yi.me/?debugMap=1&postal=018956' });
  report.page = await waitFor('selected production route', `(()=>{const m=window.__shiokRouteMap,d=window.__shiokRouteDebug;if(!m||!d)return null;let f=[];try{f=m.queryRenderedFeatures({layers:['shiokest-route-line']})}catch{};return document.querySelector('main')?.dataset.mapStatus==='ready'&&f.filter(x=>x.properties?.render_key===d.routeKey).length===4?{url:location.href,status:document.querySelector('main')?.dataset.mapStatus,features:f.length,controller:navigator.serviceWorker.controller?.scriptURL||null}:null})()`);
  const fetched = await evaluate(`(async()=>{const paths=${JSON.stringify(paths)};return await Promise.all(paths.map(async path=>{try{const response=await fetch(path,{cache:'no-store'});const body=await response.arrayBuffer();return{path,status:response.status,bytes:body.byteLength,type:response.headers.get('content-type')}}catch(error){return{path,error:String(error)}}}))})()`);
  report.fetched = fetched;
  await delay(1000);
  for (const response of report.responses) {
    let pathname;
    try { pathname = new URL(response.url).pathname; } catch { continue; }
    if (!loaded.has(response.id) || !(pathname === '/sw.js' || pathname.startsWith('/maplibre/6.4.1/'))) continue;
    try {
      const body = await send('Network.getResponseBody', { requestId: response.id });
      const bytes = Buffer.from(body.body, body.base64Encoded ? 'base64' : 'utf8');
      const path = resolve(out, 'assets', pathname.replace(/^\/+/, '').split('/').join(sep));
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, bytes, { flag: 'wx' });
      report.files.push({ path, url: response.url, status: response.status, bytes: bytes.length, sha256: sha(bytes) });
    } catch (error) {
      report.errors.push(response.url + ': ' + error.message);
    }
  }
} catch (error) {
  report.failure = error.stack || error.message;
  console.error(error);
} finally {
  report.finishedAt = new Date().toISOString();
  try { if (ws && ws.readyState === WebSocket.OPEN) { await send('Page.close').catch(() => {}); ws.close(); } } catch {}
  chrome.kill();
  await new Promise(done => {
    if (chrome.exitCode !== null) done();
    else { const timer = setTimeout(done, 5000); chrome.once('exit', () => { clearTimeout(timer); done(); }); }
  });
  report.chromeExit = { code: chrome.exitCode, signal: chrome.signalCode };
  writeFileSync(resolve(out, 'capture-extra.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
}
if (report.failure) process.exitCode = 1;
else console.log(JSON.stringify({ out: report.out, page: report.page, fetched: report.fetched, files: report.files.length, errors: report.errors.length }));
