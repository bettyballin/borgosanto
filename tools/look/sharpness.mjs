// How far is each photograph enlarged beyond its file? Scrolls the page like a wheel and keeps,
// per image, the largest drawn width against the width of the file the browser chose.
// node tools/look/sharpness.mjs <WxH[@dpr]> <path>     e.g. 1440x900 /site/home/index.html
// A factor above about 1.25 looks soft. Prints JSON, worst first.
import { launch, sleep } from './cdp.mjs';

const [dim = '1440x900', path = '/site/home/index.html'] = process.argv.slice(2);
const [wh, dprS = '1'] = dim.split('@');
const [w, h] = wh.split('x').map(Number);
const dpr = Number(dprS);
const b = await launch();
const out = { dim, path };
try {
  const p = await b.page({ size: { width: w, height: h, deviceScaleFactor: dpr, mobile: w < 800 } });
  await p.goto(path);
  await sleep(7000);
  await p.ev(`window.__seen = new Map(); window.__look = () => { for (const im of document.images) {
    if (!im.currentSrc || !im.naturalWidth || !im.complete) continue;
    const r = im.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight || r.width < 40) continue;
    const cs = getComputedStyle(im);
    if (cs.visibility === 'hidden' || Number(cs.opacity) < 0.5) continue;
    // with object-fit: cover the file is scaled to cover the box: the larger of the two ratios counts
    // the file's real width: what the URL asks (w=), never more than the original named in the file name;
    // naturalWidth alone would mislead, because the browser corrects it by the sizes attribute
    const askedW = Number((/w=(\\d+)/.exec(im.currentSrc) || [])[1]) || 0;
    const origW = Number((/\\/(\\d{3,4})-?[^\\/]*$/.exec(im.currentSrc) || [])[1]) || 0;
    const fileW = askedW ? (origW ? Math.min(askedW, origW) : askedW) : im.naturalWidth;
    const fileH = fileW * im.naturalHeight / im.naturalWidth;
    const fx = r.width * devicePixelRatio / fileW, fy = r.height * devicePixelRatio / fileH;
    const f = cs.objectFit === 'cover' ? Math.max(fx, fy) : fx;
    const k = im.currentSrc.replace(/^.*\\/storage\\/1447/, '').replace(/^.*\\//, '');
    const old = window.__seen.get(k);
    if (!old || f > old.f) window.__seen.set(k, { f, file: Math.round(fileW), drawn: Math.round(r.width * devicePixelRatio), asked: (/w=(\\d+)/.exec(im.currentSrc) || [])[1] || '', where: (im.closest('section') || {}).id || (im.closest('[class]') || {}).className || '', y: Math.round(scrollY) });
  } }; 0`);
  const H = await p.ev(`document.documentElement.scrollHeight`);
  for (let y = 0; y <= H - h; y += 90) {
    await p.ev(`scrollTo(0, ${y}); window.__look(); 0`);
    await sleep(40);
    if (y % 900 === 0) { await sleep(450); await p.ev(`window.__look(); 0`); }
  }
  await sleep(600);
  const rows = await p.ev(`(window.__look(), [...window.__seen].map(([k, v]) => ({ k, ...v })))`);
  out.images = rows.sort((a, c) => c.f - a.f).map((r) => `${r.f.toFixed(2)}x  drawn ${r.drawn}  file ${r.file}  asked ${r.asked}  ${r.k}  [${r.where}] y=${r.y}`);
  out.soft = rows.filter((r) => r.f > 1.25).length;
  out.errors = p.errors;
  await p.close();
} finally { await b.close(); }
console.log(JSON.stringify(out, null, 1));
