// Targeted strip: node strip.mjs <size> <path> <outdir>  — calm scroll, frames at chosen places
import { launch, sleep } from './cdp.mjs';
const [size = 'desktop', path = '/site/home-film/', out = 'strip'] = process.argv.slice(2);
const b = await launch();
const p = await b.page({ size });
await p.goto(path);
await sleep(7000);
const pos = await p.ev(`(() => { const top = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : null; }; const bot = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().bottom + scrollY) : null; }; return { vh: innerHeight, H: document.documentElement.scrollHeight, heroB: bot('.hero'), figT: top('.figures'), figB: bot('.figures'), housesT: top('#the-houses'), housesB: bot('#the-houses'), tableB: bot('#the-table'), chiT: top('#chiusure'), landB: bot('#the-land'), getT: top('#getting-here'), getB: bot('#getting-here'), resT: top('#reserve') }; })()`);
console.log(JSON.stringify(pos));
const vh = pos.vh;
const lin = (a, z, n) => Array.from({ length: n }, (_, i) => Math.round(a + (z - a) * i / (n - 1)));
const targets = [
  ...lin(pos.heroB - vh * 1.1, pos.figT + vh * 0.9, 6).map((y, i) => [`a${i}-hero-to-figures`, y]),
  ...lin(pos.housesB - vh * 2.2, pos.housesB - vh * 0.6, 3).map((y, i) => [`b${i}-cast-list`, y]),
  ...lin(pos.tableB - vh * 1.3, pos.chiT + vh * 0.5, 4).map((y, i) => [`c${i}-table-to-dusk`, y]),
  ...lin(pos.getT - vh * 0.7, pos.getB - vh * 0.5, 7).map((y, i) => [`d${i}-getting`, y]),
];
let y = 0;
for (const [name, ty] of targets) {
  while (y < ty) { y = Math.min(ty, y + 90); await p.ev(`scrollTo({ top: ${y}, behavior: 'instant' })`); await sleep(40); }
  if (y > ty) { y = ty; await p.ev(`scrollTo({ top: ${y}, behavior: 'instant' })`); }
  await sleep(1300);
  await p.shot(`${out}/${name}.jpg`);
}
console.log('errors:', JSON.stringify(p.errors.slice(0, 8)));
await b.close();
