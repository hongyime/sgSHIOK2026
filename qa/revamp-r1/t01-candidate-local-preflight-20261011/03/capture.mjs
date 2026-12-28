import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';

const root = 'C:\\sgSHIOK2026';
if (process.cwd() !== root) throw Error('Wrong root');
const out = resolve(process.argv[2]);
mkdirSync(out, { recursive: true });
const profile = resolve(root, 'tmp/t01-production-capture-profile-20261011-03');
mkdirSync(profile, { recursive: false });

const report = {
  root,
  out,
  profile,
  startedAt: new Date().toISOString(),
  urls: [
    'https://sgshiok.hong-yi.me/?debugMap=1&postal=018956',
    'https://sgshiok.hong-yi.me/moderation',
  ],
  pages: [],
  requests: [],
  responses: [],
  errors: [],
  files: [],
};
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const chrome = spawn(
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  [
    '--headless=new', '--no-first-run', '--no-sandbox', '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader', '--disable-background-networking',
    '--disable-component-update', '--disable-sync', '--remote-debugging-port=0',
    '--user-data-dir=' + profile, 'about:blank',
  ],
  { cwd: root, windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'], env: { ...process.env, TEMP: profile, TMP: profile } },
);
let stderr = '';
chrome.stderr.on('data', bytes => { stderr += bytes; });
const delay = ms => new Promise(resolveDelay => setTimeout(resolveDelay, ms));
let ws;
let id = 0;
const pending = new Map();
const loaded = new Set();
const saved = new Set();
const send = (method, params = {}) => new Promise((resolveSend, rejectSend) => {
  const key = ++id;
  const timer = setTimeout(() => {
    pending.delete(key);
    rejectSend(Error('CDP timeout ' + method));
  }, 30000);
  pending.set(key, {
    resolve: value => { clearTimeout(timer); resolveSend(value); },
    reject: error => { clearTimeout(timer); rejectSend(error); },
  });
  ws.send(JSON.stringify({ id: key, method, params }));
});
const evaluate = async expression => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
};
const waitFor = async (name, expression, timeout = 120000) => {
  const until = Date.now() + timeout;
  while (Date.now() < until) {
    const value = await evaluate(expression);
    if (value) return value;
    await delay(250);
  }
  throw Error(name + ' timeout');
};
const saveBodies = async label => {
  for (const response of report.responses) {
    let pathname;
    try { pathname = new URL(response.url).pathname; } catch { continue; }
    if (!loaded.has(response.id) || saved.has(response.id) ||
        !(pathname.startsWith('/_next/static/') || pathname.startsWith('/maplibre/6.4.1/'))) continue;
    saved.add(response.id);
    try {
      const body = await send('Network.getResponseBody', { requestId: response.id });
      const bytes = Buffer.from(body.body, body.base64Encoded ? 'base64' : 'utf8');
      const relative = pathname.replace(/^\/+/, '').split('/').join(sep);
      const path = resolve(out, 'assets', relative);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, bytes, { flag: 'wx' });
      report.files.push({ path, url: response.url, status: response.status, bytes: bytes.length, sha256: sha(bytes), kind: 'asset', page: label });
    } catch (error) {
      report.errors.push({ page: label, url: response.url, error: 'asset body: ' + error.message });
    }
  }
};

try {
  let endpoint;
  for (let index = 0; index < 120; index++) {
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
    if (message.method === 'Runtime.exceptionThrown') {
      report.errors.push({ error: message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text });
    }
    if (message.method === 'Network.requestWillBeSent') {
      const request = message.params.request;
      report.requests.push({ id: message.params.requestId, url: request.url, method: request.method, type: message.params.type });
    }
    if (message.method === 'Network.responseReceived') {
      const response = message.params.response;
      report.responses.push({ id: message.params.requestId, url: response.url, status: response.status, type: message.params.type, mimeType: response.mimeType, fromServiceWorker: response.fromServiceWorker });
    }
    if (message.method === 'Network.loadingFinished') loaded.add(message.params.requestId);
    if (message.method === 'Network.loadingFailed') {
      report.errors.push({ id: message.params.requestId, error: message.params.errorText });
    }
  };
  for (const domain of ['Page', 'Runtime', 'Network', 'ServiceWorker']) await send(domain + '.enable');

  await send('Page.navigate', { url: report.urls[0] });
  const home = await waitFor('selected production route', `(()=>{const m=window.__shiokRouteMap,d=window.__shiokRouteDebug;if(!m||!d)return null;let f=[];try{f=m.queryRenderedFeatures({layers:['shiokest-route-line']})}catch{};return document.querySelector('main')?.dataset.mapStatus==='ready'&&f.filter(x=>x.properties?.render_key===d.routeKey).length===4?{url:location.href,status:document.querySelector('main')?.dataset.mapStatus,key:d.routeKey,features:f.length,controller:navigator.serviceWorker.controller?.scriptURL||null}:null})()`);
  report.pages.push({ name: 'home', ...home });
  await delay(1500);
  await saveBodies('home');
  const homeScreenshot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(resolve(out, 'production-home.png'), Buffer.from(homeScreenshot.data, 'base64'), { flag: 'wx' });

  await send('Page.navigate', { url: report.urls[1] });
  const moderation = await waitFor('moderation route', `(()=>location.pathname.startsWith('/moderation')&&document.readyState==='complete'&&document.querySelector('main')?{url:location.href,title:document.title,text:document.body.innerText.slice(0,500),controller:navigator.serviceWorker.controller?.scriptURL||null}:null)`);
  report.pages.push({ name: 'moderation', ...moderation });
  await delay(1500);
  await saveBodies('moderation');
  const moderationScreenshot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(resolve(out, 'production-moderation.png'), Buffer.from(moderationScreenshot.data, 'base64'), { flag: 'wx' });
  report.capturedAt = new Date().toISOString();
} catch (error) {
  report.failure = error.stack || error.message;
  console.error(error);
} finally {
  report.finishedAt = new Date().toISOString();
  try {
    if (ws && ws.readyState === WebSocket.OPEN) {
      await send('Page.close').catch(() => {});
      ws.close();
    }
  } catch {}
  chrome.kill();
  await new Promise(resolveExit => {
    if (chrome.exitCode !== null) resolveExit();
    else {
      const timer = setTimeout(resolveExit, 5000);
      chrome.once('exit', () => { clearTimeout(timer); resolveExit(); });
    }
  });
  report.chromeExit = { code: chrome.exitCode, signal: chrome.signalCode };
  writeFileSync(resolve(out, 'capture.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
}
if (report.failure || report.pages.length !== 2) process.exitCode = 1;
else console.log(JSON.stringify({ out: report.out, pages: report.pages, assets: report.files.filter(file => file.kind === 'asset').length, errors: report.errors.length }));
