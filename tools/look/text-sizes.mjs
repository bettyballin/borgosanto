// How much text a page shows, by font size: node text-sizes.mjs <size> <path> [open]
// Counts the characters of every visible text node (what a reader sees without opening anything;
// with "open" as third argument every <details> is opened and every [popover] shown first).
// Prints JSON: page height, characters in all, characters set under 14 px, a table by size,
// and the count of details, popovers, buttons, svg and table rows.
import { launch, sleep, SIZES } from './cdp.mjs';
const [size = 'desktop', path = '/site/dashboard/index.html', open = ''] = process.argv.slice(2);
const b = await launch();
const p = await b.page({ size: SIZES[size] || SIZES.desktop });
await p.goto(path);
await sleep(1800);
if (open === 'open') {
  await p.ev(`(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); document.querySelectorAll('[popover]').forEach((e) => { try { e.showPopover(); } catch (_) {} }); })()`);
  await sleep(400);
}
const out = await p.ev(`(() => {
  // checkVisibility also knows the closed <details> (its content is content-visibility: hidden, but keeps its boxes)
  const seen = (e) => { if (!e.getClientRects().length) return false; if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: false })) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const by = {}; let chars = 0, small = 0, words = 0;
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const t = n.textContent.replace(/\\s+/g, ' ').trim();
    const e = n.parentElement;
    if (t.length < 1 || !e || e.closest('script,style,template,[hidden]') || !seen(e)) continue;
    const fs = parseFloat(getComputedStyle(e).fontSize);
    const k = fs.toFixed(1);
    by[k] = by[k] || { nodes: 0, chars: 0, sample: '' };
    by[k].nodes++; by[k].chars += t.length; if (!by[k].sample && t.length > 8) by[k].sample = t.slice(0, 70);
    chars += t.length; words += t.split(' ').length; if (fs < 14) small += t.length;
  }
  return JSON.stringify({ height: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth - innerWidth, chars, words, under14: small, by,
    details: document.querySelectorAll('details').length, popovers: document.querySelectorAll('[popover]').length, buttons: document.querySelectorAll('button').length,
    svg: document.querySelectorAll('svg').length, rows: document.querySelectorAll('tr').length });
})()`);
console.log(out);
console.error('errors', JSON.stringify(p.errors.slice(0, 8)));
await b.close();
