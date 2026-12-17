// Quick health check of a page: node quick.mjs <size> <path> [reduced]
import { launch, sleep } from './cdp.mjs';
const [size = 'desktop', path = '/', reduced = ''] = process.argv.slice(2);
const b = await launch();
const p = await b.page({ size, reduced: reduced === 'reduced' });
await p.goto(path);
await sleep(reduced ? 1500 : 6500);
const info = await p.ev(`({ h: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth - document.documentElement.clientWidth, cls: document.documentElement.className, lang: document.documentElement.lang })`);
const max = info.h - p.size.height;
for (let y = 0; y <= max; y += Math.round(p.size.height * 0.8)) { await p.ev(`scrollTo({ top: ${y}, behavior: 'instant' })`); await sleep(reduced ? 60 : 350); }
const sw = await p.ev(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
const bad = [...p.requests.values()].filter((r) => (r.status && r.status >= 400) || (r.failed && !/ERR_ABORTED/.test(r.failed))).map((r) => `${r.status || r.failed} ${r.url.slice(0, 100)}`);
console.log(size, path, reduced, JSON.stringify({ ...info, swAfter: sw, errors: p.errors.slice(0, 6), bad: bad.slice(0, 6) }));
await b.close();
