// Scroll to the element that holds a piece of text, capture it in place and report how it sits:
//   node see-text.mjs <size> <path> <outdir> <prefix> "snippet" "snippet" ...
// For each snippet: the box of the element, whether it is cut off or outside the screen, its font size and line count.
import { launch, sleep } from './cdp.mjs';
const [size = 'desktop', path = '/site/home-film/index.html', out = 'see', prefix = 'en', ...snips] = process.argv.slice(2);
const b = await launch();
const p = await b.page({ size });
await p.goto(path);
await sleep(7500);
const find = (s) => `(() => {
  const want = ${JSON.stringify(s)};
  const norm = (t) => t.replace(/\\u00a0/g, ' ').replace(/\\s+/g, ' ');
  let best = null;
  for (const el of document.querySelectorAll('main *, header *, footer *')) {
    if (el.closest('[aria-hidden="true"]')) continue;
    if (!norm(el.textContent).includes(want)) continue;
    if ([...el.children].some((c) => norm(c.textContent).includes(want))) continue;
    best = el; break;
  }
  if (!best) return null;
  window.__seen = best;
  const r = best.getBoundingClientRect();
  return { top: r.top + scrollY, h: r.height };
})()`;
const measure = `(() => {
  const el = window.__seen, r = el.getBoundingClientRect(), cs = getComputedStyle(el);
  const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
  let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity);
  return { tag: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''),
    x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height),
    font: Math.round(parseFloat(cs.fontSize)), lines: Math.round(r.height / lh), opacity: +o.toFixed(2),
    offscreen: r.left < -1 || r.right > innerWidth + 1, cut: el.scrollWidth > el.clientWidth + 1,
    sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth };
})()`;
let i = 0;
for (const s of snips) {
  i++;
  let at = await p.ev(find(s));
  if (!at) { console.log(`${prefix}-${i} NOT FOUND: ${s}`); continue; }
  for (let k = 0; k < 3; k++) {
    await p.ev(`scrollTo({ top: Math.max(0, ${Math.round(at.top + at.h / 2)} - innerHeight / 2), behavior: 'instant' })`);
    await sleep(k === 2 ? 2200 : 500);
    at = await p.ev(`(() => { const r = window.__seen.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; })()`);
  }
  const m = await p.ev(measure);
  await p.shot(`${out}/${prefix}-${size}-${String(i).padStart(2, '0')}.jpg`);
  console.log(`${prefix}-${size}-${String(i).padStart(2, '0')} ${JSON.stringify(m)} :: ${s}`);
}
console.log('errors:', JSON.stringify(p.errors.slice(0, 8)));
await b.close();
