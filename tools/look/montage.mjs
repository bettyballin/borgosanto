// One sheet from many frames, each labelled with its file name: node montage.mjs out.jpg cols width file1 file2 ...
import { launch, sleep } from './cdp.mjs';
import { writeFileSync } from 'node:fs';
import { resolve, basename } from 'node:path';
const [out, cols, width, ...files] = process.argv.slice(2);
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;background:#888;font:13px sans-serif}
.g{display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;padding:6px}figure{margin:0;background:#fff}img{display:block;width:100%}
figcaption{padding:2px 4px}</style></head><body><div class="g">${files.map((f) => `<figure><img src="file://${resolve(f)}"><figcaption>${basename(f)}</figcaption></figure>`).join('')}</div></body></html>`;
const tmp = resolve(out.replace(/\.\w+$/, '.html'));
writeFileSync(tmp, html);
const b = await launch();
const p = await b.page({ size: { width: +width, height: 800, deviceScaleFactor: 1, mobile: false } });
await p.S('Page.navigate', { url: 'file://' + tmp });
await sleep(700);
const h = await p.ev(`(async () => { await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); return document.documentElement.scrollHeight; })()`);
await p.S('Emulation.setDeviceMetricsOverride', { width: +width, height: h, deviceScaleFactor: 1, mobile: false });
await sleep(300);
await p.shot(resolve(out));
console.log(out, h);
await b.close();
