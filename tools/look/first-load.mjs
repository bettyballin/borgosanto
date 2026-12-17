// What a first visit transfers up to the load event, without the film.
// node tools/look/first-load.mjs <size> <path>     e.g. desktop /site/home/index.html
// Local text files (HTML, CSS, JS, SVG) are counted gzipped, as the real host sends them;
// everything else is counted as transferred. Also says what follows in the 20 s after load.
import { gzipSync } from 'node:zlib';
import { launch, sleep } from './cdp.mjs';

const [size = 'desktop', path = '/site/home/index.html'] = process.argv.slice(2);
const b = await launch();
const out = { size, path };
try {
  const p = await b.page({ size, cache: false });
  let loadT = 0;
  p.onS('Page.loadEventFired', (e) => { loadT = e.timestamp; });
  await p.goto(path);
  await sleep(1200);
  const weigh = async (id, r) => {
    const local = /^http:\/\/localhost/.test(r.url);
    const text = /html|css|javascript|json|svg|text\/plain/.test(r.mime || '');
    if (local && text) {
      try { const body = await p.S('Network.getResponseBody', { requestId: id }); return gzipSync(Buffer.from(body.body, body.base64Encoded ? 'base64' : 'utf8')).length; } catch (e) { return r.bytes; }
    }
    return r.bytes;
  };
  const film = (r) => /\.mp4(\?|$)/.test(r.url) || r.type === 'Media';
  const first = [];
  for (const [id, r] of p.requests) {
    if (film(r) || !r.done || r.done > loadT + 0.05) continue;
    first.push({ kb: await weigh(id, r) / 1024, type: r.type, url: r.url.replace(/^https?:\/\/[^/]+/, '').slice(-60) });
  }
  out.toLoad = { requests: first.length, kb: Math.round(first.reduce((a, r) => a + r.kb, 0)) };
  out.byType = {};
  for (const r of first) out.byType[r.type] = Math.round(((out.byType[r.type] || 0) + r.kb) * 10) / 10;
  out.largest = first.sort((a, c) => c.kb - a.kb).slice(0, 6).map((r) => `${Math.round(r.kb)} KB ${r.url}`);
  await sleep(20000);
  let after = 0; let n = 0;
  for (const [, r] of p.requests) { if (film(r) || !r.done || r.done <= loadT + 0.05) continue; after += r.bytes / 1024; n++; }
  out.afterLoadWithin20s = { requests: n, kb: Math.round(after) };
  out.errors = p.errors;
  await p.close();
} finally { await b.close(); }
console.log(JSON.stringify(out, null, 1));
