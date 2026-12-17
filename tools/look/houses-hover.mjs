// Rest a moving pointer on every house name and say what the print and the ring do.
// node tools/look/houses-hover.mjs <path> <outdir> [WxH]   e.g. /site/home/index.html shots/cut-2/hover 1440x900
// Prints JSON: per row the photograph shown, its natural width, the crop, whether the print
// covers the label or the header, and how far the ring stands from the pointer.
import { launch, sleep } from './cdp.mjs';

const [path = '/site/home/index.html', out = '', dim = '1440x900'] = process.argv.slice(2);
const [w, h] = dim.split('x').map(Number);
const b = await launch();
const res = { path, size: dim, rows: [], errors: [], failed: [] };
try {
  const p = await b.page({ size: { width: w, height: h, deviceScaleFactor: 1, mobile: false } });
  await p.goto(path);
  await sleep(2500);
  const top = await p.ev(`document.querySelector('.houses .names').getBoundingClientRect().top + scrollY`);
  await p.ev(`scrollTo(0, ${top} - ${h} * 0.3)`);
  await sleep(2000);
  const names = await p.ev(`[...document.querySelectorAll('.houses .names li a')].map((a) => a.textContent)`);
  let last = [w - 20, h - 20];
  for (const n of names) {
    const find = `[...document.querySelectorAll('.houses .names li a')].find((a) => a.textContent === ${JSON.stringify(n)})`;
    await p.ev(`(() => { const a = ${find}; scrollBy(0, a.getBoundingClientRect().top - ${h} * 0.5); })()`);
    await sleep(700);
    const to = await p.ev(`(() => { const r = ${find}.getBoundingClientRect(); return [r.left + Math.min(r.width / 2, 60), r.top + r.height / 2]; })()`);
    // a moving mouse: twelve steps from where it last stood
    for (let i = 1; i <= 12; i++) {
      await p.mouse('mouseMoved', last[0] + (to[0] - last[0]) * i / 12, last[1] + (to[1] - last[1]) * i / 12);
      await sleep(24);
    }
    last = to;
    await sleep(1300);
    const s = await p.ev(`(() => {
      const pr = document.querySelector('.houses-print');
      if (!pr) return { none: true };
      const B = pr.getBoundingClientRect();
      const im = pr.querySelector('img.is-on');
      const L = document.querySelector('#names-title').getBoundingClientRect();
      const H = document.querySelector('.site-header').getBoundingClientRect();
      const ring = document.querySelector('.film-ring');
      const R = ring ? ring.getBoundingClientRect() : null;
      const hit = (a, c) => a.left < c.right && a.right > c.left && a.top < c.bottom && a.bottom > c.top;
      return {
        on: pr.classList.contains('is-on') && Number(getComputedStyle(pr).opacity) > 0.9,
        file: im ? im.currentSrc.replace(/^.*\\/storage\\/1447/, '') : null,
        natural: im ? im.naturalWidth : 0,
        at: im ? getComputedStyle(im).objectPosition : null,
        box: [B.left, B.top, B.width, B.height].map(Math.round),
        overLabel: hit(B, L),
        overHeader: H.bottom > 0 && hit(B, H),
        ring: R ? [Math.round(R.left + R.width / 2), Math.round(R.top + R.height / 2), Math.round(R.width)] : null,
      };
    })()`);
    s.name = n;
    s.pointer = to.map(Math.round);
    if (s.ring) s.ringOff = Math.round(Math.hypot(s.ring[0] - to[0], s.ring[1] - to[1]));
    res.rows.push(s);
    if (out) {
      // the clip is in page coordinates, so the scroll position is added
      const sy = await p.ev('scrollY');
      await p.shot(`${out}/${String(res.rows.length).padStart(2, '0')}-${n.toLowerCase()}.jpg`, { clip: { x: 0, y: sy + Math.max(0, Math.min(h - 460, to[1] - 230)), width: Math.min(w, 1100), height: 460, scale: 1 } });
    }
  }
  res.errors = p.errors;
  res.failed = [...p.requests.values()].filter((r) => r.failed || (r.status && r.status >= 400)).map((r) => r.url);
  res.overflowX = await p.ev(`document.documentElement.scrollWidth - innerWidth`);
  await p.close();
} finally { await b.close(); }
console.log(JSON.stringify(res, null, 1));
