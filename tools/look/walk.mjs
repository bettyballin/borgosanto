// Walk down a page in even steps and capture each stop: node walk.mjs <size> <path> <outdir> <frames>
import { launch, sleep } from './cdp.mjs';
const [size = 'desktop', path = '/site/home-film/index.html', out = 'walk', n = '25'] = process.argv.slice(2);
const b = await launch();
const p = await b.page({ size });
await p.goto(path);
await sleep(7500);
const info = await p.ev(`({ h: document.documentElement.scrollHeight, vh: innerHeight, sw: document.documentElement.scrollWidth - document.documentElement.clientWidth, motion: document.documentElement.className })`);
console.log(JSON.stringify(info));
for (let i = 0; i < +n; i++) {
  const y = Math.round((info.h - info.vh) * i / (+n - 1));
  await p.ev(`scrollTo({ top: ${y}, behavior: 'instant' })`);
  await sleep(1900);
  await p.shot(`${out}/${size}-${String(i).padStart(2, '0')}.jpg`);
}
const bad = [...p.requests.values()].filter((r) => (r.status && r.status >= 400) || (r.failed && !/ERR_ABORTED/.test(r.failed))).map((r) => `${r.status || r.failed} ${r.url.slice(0, 110)}`);
console.log('errors:', JSON.stringify(p.errors.slice(0, 12)));
console.log('bad requests:', JSON.stringify(bad.slice(0, 12)));
await b.close();
