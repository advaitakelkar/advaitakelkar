// Self-check for functions/Advaita-Kelkar-Portfolio-2027.pdf.js against a local stub.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { serve } from '../functions/Advaita-Kelkar-Portfolio-2027.pdf.js';

const body = '%PDF-1.7 stub';
const server = createServer((req, res) => {
  if (req.url === '/redirect') return res.writeHead(302, { Location: '/ok' }).end();
  const status = { '/ok': 200, '/boom': 500 }[req.url] ?? 404;
  res.writeHead(status, { 'Content-Type': 'application/octet-stream', 'Content-Length': body.length });
  res.end(req.method === 'HEAD' ? undefined : body);
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const base = `http://127.0.0.1:${server.address().port}`;
const get = (url, method = 'GET') => serve(new Request('https://x.test/p.pdf', { method }), url);

const ok = await get(`${base}/redirect`);
assert.equal(ok.status, 200);
assert.equal(ok.headers.get('content-type'), 'application/pdf');
assert.equal(ok.headers.get('content-disposition'), 'inline; filename="Advaita-Kelkar-Portfolio-2027.pdf"');
assert.equal(ok.headers.get('content-length'), String(body.length));
assert.equal(await ok.text(), body);
const head = await get(`${base}/ok`, 'HEAD');
assert.equal(head.status, 200);
assert.equal(head.headers.get('content-length'), String(body.length));
assert.equal(await head.text(), '');
assert.equal((await get(`${base}/missing`)).status, 404);
assert.equal((await get('')).status, 404);
assert.equal((await get(`${base}/boom`)).status, 502);
assert.equal((await get('http://127.0.0.1:1/')).status, 502);
assert.equal((await get(`${base}/ok`, 'POST')).status, 405);
server.close();
console.log('Portfolio function checks passed.');
