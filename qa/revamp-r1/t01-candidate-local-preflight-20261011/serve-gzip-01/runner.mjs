import http from 'node:http';
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, createWriteStream, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import assert from 'node:assert/strict';
import { verifyFrontendRetention } from '../../../web/scripts/frontend-retention.mjs';

const root = 'C:\\sgSHIOK2026';
assert.equal(process.cwd(), root);
const directory = resolve(root, 'qa/revamp-r1/t01-candidate-local-preflight-20261011');
const out = resolve(directory, 'serve-gzip-01');
mkdirSync(out);
const stage = resolve(root, 'tmp/vercel_source_phase4_gzip_20261011');
const web = resolve(stage, 'web');
const retention = verifyFrontendRetention(web, { requireBuild: true });
assert.deepEqual(retention.retainedBuildIds, ['bld_403kn1yag', 'bld_6ji4ku2ks']);
assert.equal(retention.files, 24);

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const archive = resolve(root, 'qa/frontend-assets/active-production-20261011-dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3');
const archiveManifest = JSON.parse(readFileSync(resolve(archive, 'frontend-assets.json')));
const oldFiles = new Map(archiveManifest.files.map(entry => ['/' + entry.path, {
  ...entry,
  bytes: readFileSync(resolve(archive, 'assets', entry.path)),
}]));
const html = readFileSync(resolve(directory, '02/document-7575FF1FD50A6B4092FF620A6209D6AB.html'));
const workerA = readFileSync(resolve(directory, '04/assets/sw.js'));
const workerB = readFileSync(resolve(web, 'public/sw.js'));
const currentPageFile = readdirSync(resolve(web, '.next/static/chunks/app')).find(name => /^page-.+\.js$/.test(name));
assert.ok(currentPageFile, 'candidate build must contain its current home route chunk');
const currentPageChunk = '/_next/static/chunks/app/' + currentPageFile;
const target = '/_next/static/chunks/ca4dcb09.c18d9e917ac3752d.js';
const oldTarget = oldFiles.get(target);
assert.ok(oldTarget, 'current production A archive must contain the deferred module');
const buildId = readFileSync(resolve(web, '.next/BUILD_ID'), 'utf8').trim();
assert.equal(buildId, retention.buildId);

const identity = {
  root,
  pid: process.pid,
  origin: 'http://127.0.0.1:4472',
  directory: out,
  buildA: 'bld_6ji4ku2ks',
  buildB: buildId,
  sourceB: stage,
  bPort: 4481,
  workerHashes: { A: sha(workerA), B: sha(workerB) },
  target,
  targetBytes: oldTarget.bytes.length,
  targetSha256: oldTarget.sha256,
  oldHtmlSha256: sha(html),
  currentPageChunk,
  retention,
  deploymentIdentityVerified: false,
  oldServing: 'Exact captured current-production HTML, worker, and archived static assets; B is the verified local stage.',
};

const child = spawn(process.execPath, [resolve(web, 'node_modules/next/dist/bin/next'), 'start', web, '-p', String(identity.bPort), '-H', '127.0.0.1'], {
  cwd: root,
  windowsHide: true,
  stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
});
identity.nextPid = child.pid;
child.stdout.pipe(createWriteStream(resolve(out, 'next.stdout.txt'), { flags: 'wx' }));
child.stderr.pipe(createWriteStream(resolve(out, 'next.stderr.txt'), { flags: 'wx' }));
const childExit = new Promise(done => child.on('exit', (code, signal) => done({ code, signal })));
child.on('error', error => { console.error(error); process.exitCode = 1; });

let active = 'A', stopping = false;
const nonce = randomUUID(), requests = [];
const note = (req, status, extra = {}) => requests.push({ at: new Date().toISOString(), method: req.method, path: req.url, active, status, ...extra });
const json = (res, status, body) => res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify(body));
const server = http.createServer((req, res) => {
  const url = new URL(req.url, identity.origin);
  if (url.pathname === '/__qa/status') { json(res, 200, { ...identity, active, nonce, requests }); return; }
  if (url.pathname === '/__qa/switch') {
    if (req.method !== 'POST' || req.headers['x-shiok-qa'] !== nonce || active !== 'A') { json(res, 403, {}); return; }
    active = 'B'; note(req, 204, { control: true }); res.writeHead(204).end(); return;
  }
  if (url.pathname === '/__qa/stop') {
    if (req.method !== 'POST' || req.headers['x-shiok-qa'] !== nonce || stopping) { json(res, 403, {}); return; }
    stopping = true; note(req, 204, { control: true }); res.writeHead(204).end();
    server.close(); server.closeIdleConnections(); child.kill();
    childExit.then(exit => writeFileSync(resolve(out, 'terminal.json'), JSON.stringify({ ...identity, active, requests, childExit: exit }, null, 2) + '\n', { flag: 'wx' }));
    return;
  }
  if (requests.length >= 6000) { json(res, 503, { error: 'Receipt capacity' }); return; }
  if (!['GET', 'HEAD'].includes(req.method) || url.pathname.startsWith('/api/')) { note(req, 405, { blocked: true }); json(res, 405, {}); return; }
  if (url.pathname === '/__qa/seed') {
    note(req, 200, { fixture: true }); res.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' })
      .end('<!doctype html><title>Retained-tab fixture seed</title><p>Local fixture seed.</p>'); return;
  }
  if (url.pathname === '/sw.js') {
    const worker = active === 'A' ? workerA : workerB;
    note(req, 200, { workerSha256: identity.workerHashes[active] });
    res.writeHead(200, { 'Content-Type': 'application/javascript', 'Service-Worker-Allowed': '/', 'Cache-Control': 'no-cache' })
      .end(req.method === 'HEAD' ? undefined : worker); return;
  }
  if (active === 'A' && !url.pathname.startsWith('/data/')) {
    const entry = oldFiles.get(url.pathname);
    const bytes = url.pathname === '/' ? html : entry?.bytes;
    if (!bytes) { note(req, 404, { oldStatic: true }); res.writeHead(404).end(); return; }
    const type = url.pathname === '/' ? 'text/html' : /\.css$/.test(url.pathname) ? 'text/css' : /\.mjs$/.test(url.pathname) ? 'application/javascript' : 'application/javascript';
    note(req, 200, { oldStatic: true, sha256: sha(bytes) });
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': url.pathname === '/' ? 'no-cache' : 'public,max-age=31536000,immutable' })
      .end(req.method === 'HEAD' ? undefined : bytes); return;
  }
  const activeAtStart = active;
  const upstream = http.request({ hostname: '127.0.0.1', port: identity.bPort, method: req.method, path: req.url,
    headers: { ...req.headers, host: `127.0.0.1:${identity.bPort}` }, timeout: 90000 }, response => {
    note(req, response.statusCode, { upstream: identity.bPort, activeAtStart });
    res.writeHead(response.statusCode, response.headers); response.pipe(res);
  });
  upstream.on('timeout', () => upstream.destroy(Error('Upstream timeout')));
  upstream.on('error', error => { note(req, 502, { error: error.message }); if (!res.headersSent) json(res, 502, { error: 'Upstream unavailable' }); else res.end(); });
  res.on('close', () => upstream.destroy()); req.pipe(upstream);
});

server.on('error', error => { console.error(error); child.kill(); process.exitCode = 1; });
try {
  const until = Date.now() + 90000;
  let direct, retained;
  while (Date.now() < until) {
    try {
      direct = await fetch(`http://127.0.0.1:${identity.bPort}${target}`, { signal: AbortSignal.timeout(5000) });
      break;
    } catch { await new Promise(done => setTimeout(done, 500)); }
  }
  assert.equal(direct?.status, 200, 'candidate B fallback rewrite must serve the old production URL');
  const directBytes = Buffer.from(await direct.arrayBuffer());
  const directPath = resolve(web, '.next/static', target.slice('/_next/static/'.length));
  assert.equal(existsSync(directPath), false, 'old chunk must not be present in the candidate build output');
  assert.equal(directBytes.length, oldTarget.bytes.length);
  assert.equal(sha(directBytes), oldTarget.sha256);
  retained = await fetch(`http://127.0.0.1:${identity.bPort}/_retained${target}`, { signal: AbortSignal.timeout(15000) });
  const retainedBytes = Buffer.from(await retained.arrayBuffer());
  assert.equal(retained.status, 200);
  assert.equal(sha(retainedBytes), oldTarget.sha256);
  identity.candidateDirectStatus = direct.status;
  identity.candidateDirectBytes = directBytes.length;
  identity.candidateDirectSha256 = sha(directBytes);
  identity.candidateRetainedStatus = retained.status;
  identity.candidateRetainedBytes = retainedBytes.length;
  identity.candidateFallback = 'Next fallback rewrite; original path absent from .next build output and both URLs return the pinned archived body.';
  writeFileSync(resolve(out, 'runner.mjs'), readFileSync(new URL(import.meta.url)), { flag: 'wx' });
  server.listen(4472, '127.0.0.1', () => {
    writeFileSync(resolve(out, 'started.json'), JSON.stringify(identity, null, 2) + '\n', { flag: 'wx' });
    console.log(JSON.stringify(identity));
  });
} catch (error) { child.kill(); server.close(); throw error; }
