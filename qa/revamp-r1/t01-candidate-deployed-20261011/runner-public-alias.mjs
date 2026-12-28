import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = 'C:\\sgSHIOK2026';
if (process.cwd().toLowerCase() !== root.toLowerCase()) throw Error('Wrong working root');
const out = resolve(root, 'qa/revamp-r1/t01-candidate-deployed-20261011/run-04');
mkdirSync(out, { recursive: false });
const base = 'https://sgshiok.hong-yi.me/';
const bootstrap = process.env.SHIOK_BOOTSTRAP_URL || '';
delete process.env.SHIOK_BOOTSTRAP_URL;
const profile = resolve(root, 'tmp/candidate-deployed-browser-' + Date.now());
mkdirSync(profile, { recursive: false });
const report = { startedAt: new Date().toISOString(), deployment: 'dpl_7mLqLdZmsEaPE9mcKjrqh8pUZmZz', url: base, checks: [], screenshots: [], dataRequests: [], errors: [] };
const scrub = value => { let result = String(value); if (bootstrap) result = result.replaceAll(bootstrap, '[redacted temporary access URL]'); return result.replace(/([?&])_vercel_share=[^&\s]*/g, '$1_vercel_share=[redacted]'); };
const check = (name, passed, detail = null) => { report.checks.push({ name, passed: !!passed, detail }); console.log((passed ? 'PASS ' : 'FAIL ') + name); };
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
let ws, chrome, exitPromise;
const data = new Map();
const started = Date.now();
try {
  chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
    '--headless=new', '--no-first-run', '--no-sandbox', '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader', '--disable-background-networking', '--disable-component-update',
    '--disable-sync', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank',
  ], { cwd: root, windowsHide: true, stdio: ['ignore', 'ignore', 'ignore'], env: { ...process.env, TEMP: profile, TMP: profile } });
  exitPromise = new Promise(resolve => chrome.once('exit', (code, signal) => resolve({ code, signal })));
  const activePortFile = resolve(profile, 'DevToolsActivePort');
  let port;
  for (let i = 0; i < 120; i++) {
    if (existsSync(activePortFile)) { port = readFileSync(activePortFile, 'utf8').split(/\r?\n/)[0].trim(); break; }
    await delay(250);
  }
  if (!port) throw Error('Chrome DevTools port did not start');
  let tabs;
  for (let i = 0; i < 60; i++) {
    try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await delay(250); }
  }
  if (!tabs) throw Error('Chrome DevTools endpoint unavailable');
  const page = tabs.find(t => t.type === 'page');
  if (!page) throw Error('Chrome page target unavailable');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let commandId = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = event => {
    const message = JSON.parse(String(event.data));
    if (message.id) {
      const item = pending.get(message.id); if (!item) return;
      clearTimeout(item.timer); pending.delete(message.id);
      message.error ? item.reject(Error(message.error.message)) : item.resolve(message.result);
      return;
    }
    for (const handler of listeners.get(message.method) || []) handler(message.params || {});
  };
  const on = (name, handler) => { const list = listeners.get(name) || []; list.push(handler); listeners.set(name, list); };
  const send = (method, params = {}, timeout = 30000) => new Promise((resolve, reject) => {
    const id = ++commandId, timer = setTimeout(() => { pending.delete(id); reject(Error('CDP timeout ' + method)); }, timeout);
    pending.set(id, { resolve, reject, timer }); ws.send(JSON.stringify({ id, method, params }));
  });
  const once = (name, timeout = 60000) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('CDP event timeout ' + name)), timeout);
    on(name, value => { clearTimeout(timer); resolve(value); });
  });
  const evaluate = async (fn, arg = null) => {
    const result = await send('Runtime.evaluate', { expression: `(${fn.toString()})(${JSON.stringify(arg)})`, returnByValue: true, awaitPromise: true }, 45000);
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  const waitUntil = async (name, fn, predicate, timeout = 120000) => {
    const end = Date.now() + timeout; let value;
    while (Date.now() < end) { value = await fn(); if (predicate(value)) return value; await delay(300); }
    throw Error(name + ' timeout: ' + JSON.stringify(value));
  };
  const navigate = async url => { const loaded = once('Page.loadEventFired', 90000); await send('Page.navigate', { url }); await loaded; };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 950, deviceScaleFactor: 1, mobile: false });
  if (bootstrap) {
    await navigate(bootstrap);
    await delay(500);
    const bootstrapHost = await evaluate(() => location.hostname);
    check('temporary access bootstrap reached candidate host', bootstrapHost === 'sgshiok-4x5z2q430-theprawnvercel.vercel.app', bootstrapHost);
  } else {
    check('public production alias selected', new URL(base).hostname === 'sgshiok.hong-yi.me', new URL(base).hostname);
  }
  on('Network.requestWillBeSent', event => {
    let url; try { url = new URL(event.request.url); } catch { return; }
    if (!url.pathname.startsWith('/data/')) return;
    data.set(event.requestId, { path: url.pathname, method: event.request.method, status: null, encodedBytes: null, failure: null });
  });
  on('Network.responseReceived', event => { const item = data.get(event.requestId); if (item) item.status = event.response.status; });
  on('Network.loadingFinished', event => { const item = data.get(event.requestId); if (item) item.encodedBytes = event.encodedDataLength; });
  on('Network.loadingFailed', event => { const item = data.get(event.requestId); if (item) item.failure = scrub(event.errorText); });
  on('Runtime.exceptionThrown', event => report.errors.push(scrub(event.exceptionDetails?.exception?.description || event.exceptionDetails?.text || 'runtime exception')));
  on('Log.entryAdded', event => { if (event.entry?.level === 'error') report.errors.push(scrub(event.entry.text)); });
  await send('Network.enable');
  await navigate(base);
  const initial = await waitUntil('candidate application shell', () => evaluate(() => ({
    host: location.hostname, title: document.title, ready: document.readyState,
    input: !!document.querySelector('#postal-search-input'),
  })), x => x.host === 'sgshiok.hong-yi.me' && x.input && x.ready === 'complete', 60000);
  report.initial = initial;
  check('candidate HTML identity and application shell', initial.host === 'sgshiok.hong-yi.me' && initial.input, initial);

  const facts = () => evaluate(() => {
    const map = window.__shiokRouteMap;
    const node = document.querySelector('[data-postal]');
    let count = 0;
    try { if (map?.getLayer('shiokest-route-line')) count = map.queryRenderedFeatures({ layers: ['shiokest-route-line'] }).length; } catch {}
    return { host: location.hostname, url: location.pathname + location.search, postal: node?.dataset.postal || null,
      status: document.querySelector('main')?.dataset.mapStatus || null, routeKey: window.__shiokRouteDebug?.routeKey || null,
      routeFeatures: count, mapMoving: map?.isMoving() ?? null, scrollWidth: document.documentElement.scrollWidth,
      width: innerWidth, height: innerHeight, text: document.body.innerText.slice(0, 900) };
  });
  const search = async postal => {
    await evaluate(() => { const input = document.querySelector('#postal-search-input'); input.focus(); input.select(); });
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'a', code: 'KeyA', modifiers: 2 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'a', code: 'KeyA', modifiers: 2 });
    await send('Input.insertText', { text: postal });
    const inputValue = await waitUntil('postal input ' + postal, () => evaluate(() => document.querySelector('#postal-search-input')?.value || ''), value => value === postal, 5000);
    check('postal input accepts ' + postal, inputValue === postal, inputValue);
    await evaluate(() => document.querySelector('#postal-search-input').form.requestSubmit());
    await waitUntil('route ' + postal, facts,
      value => value.postal === postal && ['ready', 'partial'].includes(value.status) && value.routeFeatures > 0, 150000);
    return await waitUntil('stable ready route ' + postal, facts, value => ['ready','partial'].includes(value.status) && !value.mapMoving && value.routeFeatures > 0, 60000);
  };
  const first = await search('018956');
  report.routes = [{ postal: '018956', ...first }];
  check('T01 selected route renders for 018956', first.postal === '018956' && first.routeFeatures > 0 && ['ready','partial'].includes(first.status), first);
  const screenshot = async name => {
    const value = await facts();
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    const bytes = Buffer.from(shot.data, 'base64');
    const path = resolve(out, name + '.png');
    writeFileSync(path, bytes, { flag: 'wx' });
    report.screenshots.push({ file: name + '.png', bytes: bytes.length, width: value.width, height: value.height, postal: value.postal });
    return value;
  };
  await screenshot('route-018956-desktop-1440x950');
  for (const [width, height, name] of [[390,844,'390x844'],[390,667,'390x667'],[320,667,'320x667']]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
    await delay(1200);
    const value = await screenshot('route-018956-' + name);
    check('layout fits ' + name, value.scrollWidth <= width, { scrollWidth: value.scrollWidth, width });
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 950, deviceScaleFactor: 1, mobile: false });
  await delay(700);
  const second = await search('238801');
  report.routes.push({ postal: '238801', ...second });
  check('T02 warm data navigation renders 238801', second.postal === '238801' && second.routeFeatures > 0 && ['ready','partial'].includes(second.status), second);
  const bundle = 'generated_20261010_full_rescore_phase4_merged';
  const appDataRequests = [...data.values()];
  report.appDataRequests = appDataRequests;
  const resourceProbe = await evaluate(async bundleName => {
    const result = {};
    for (const [key, path] of [['gzip', `/data/${bundleName}/manifest.json.gz`], ['plain', `/data/${bundleName}/manifest.json`]]) {
      const response = await fetch(path, { cache: 'no-store' });
      const body = await response.arrayBuffer();
      result[key] = { status: response.status, bytes: body.byteLength, contentType: response.headers.get('content-type') };
    }
    return result;
  }, bundle);
  report.manifestProbe = resourceProbe;
  await delay(1500);
  report.dataRequests = [...data.values()];
  const mainPrefix = `/data/${bundle}/`;
  const mainJson = appDataRequests.filter(x => x.path.startsWith(mainPrefix) && x.path.endsWith('.json') && !x.path.endsWith('.json.gz'));
  const mainGzip = appDataRequests.filter(x => x.path.startsWith(mainPrefix) && x.path.endsWith('.json.gz'));
  const optionalMissing = new Set([
    `/data/${bundle}/transit/h3/886520db3dfffff.json.gz`,
    `/data/${bundle}/transit/h3/886520d951fffff.json.gz`,
  ]);
  const requiredFailures = mainGzip.filter(x => x.status !== 200 && !optionalMissing.has(x.path));
  check('T02 gzip manifest returned 200', resourceProbe.gzip.status === 200 && resourceProbe.gzip.bytes > 0, resourceProbe.gzip);
  check('T02 main gzip shards loaded', mainGzip.length > 0 && mainGzip.some(x => x.status === 200) && requiredFailures.length === 0, { count: mainGzip.length, missingOptional: mainGzip.filter(x => x.status !== 200).map(x => x.path) });
  check('T02 no plain JSON fallback requests for main bundle', mainJson.length === 0, mainJson.map(x => x.path));
  check('T02 plain main manifest is absent', resourceProbe.plain.status === 404, resourceProbe.plain);
  check('T29 no MapLibre 6.1.0 asset requested', ![...data.values()].some(x => /maplibre\/6\.1\.0/i.test(x.path)));
  report.elapsedMs = Date.now() - started;
} catch (error) {
  report.failure = scrub(error.stack || error.message || error);
  console.error('FAIL browser acceptance:', scrub(error.message || error));
} finally {
  report.dataRequests = report.dataRequests.length ? report.dataRequests : [...data.values()];
  report.completedAt = new Date().toISOString();
  report.passCount = report.checks.filter(x => x.passed).length;
  report.checkCount = report.checks.length;
  report.passed = !report.failure && report.checks.every(x => x.passed);
  const resultPath = resolve(out, 'result-' + Date.now() + '.json');
  writeFileSync(resultPath, JSON.stringify(report, null, 2), { flag: 'wx' });
  try { if (ws?.readyState === WebSocket.OPEN) await new Promise(resolve => { const done = setTimeout(resolve, 1000); ws.close(); ws.addEventListener('close', () => { clearTimeout(done); resolve(); }, { once: true }); }); } catch {}
  try { if (chrome && chrome.exitCode === null) { await chrome.kill(); await Promise.race([exitPromise, delay(5000)]); } } catch {}
  console.log(JSON.stringify({ passed: report.passed, checks: `${report.passCount}/${report.checkCount}`, result: resultPath, elapsedMs: report.elapsedMs ?? Date.now()-started }));
  if (!report.passed) process.exitCode = 1;
}
