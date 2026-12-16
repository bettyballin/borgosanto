#!/usr/bin/env node
/**
 * shot.mjs: look at a page the way a visitor's browser does, without any dependency.
 *
 * Starts the locally installed Chrome in headless mode, opens the page at real device sizes
 * (a phone is laid out at phone width, which plain `--window-size` cannot do), and writes
 *   • one screenshot of the first screen per size,
 *   • one full-page screenshot per size (with --full),
 *   • a JSON report: horizontal overflow, what is visible on the first screen, text contrast,
 *     images (broken, missing dimensions, missing alt), loaded fonts, transferred bytes,
 *     failed requests and console errors.
 *
 * Usage
 *   node tools/shot.mjs <file-or-url> --out <dir> [--name en] [--sizes desktop,mobile] [--full] [--strict]
 *                       [--click "<css selector>"] [--reduced-motion]
 *
 * --click presses the first element that matches the selector (for example the control that opens a menu)
 * and saves one more screenshot per size, `<name>-<size>-open.jpg`, so that the opened state can be checked.
 * --reduced-motion opens the page as a visitor who has asked for reduced motion would see it
 * (CDP Emulation.setEmulatedMedia, prefers-reduced-motion: reduce).
 * --full scrolls through the page (instantly, even where the page asks for smooth scrolling), then waits
 * up to 3 s for the animations and transitions that are due to finish, so that the full-page screenshot
 * shows entrances finished rather than halfway.
 * Pages that load fonts need http(s): serve the project root (npm start) and pass the URL.
 *
 * Sizes: desktop 1440x900, laptop 1280x720, tablet 768x1024, mobile 390x844 (2x), small 320x640.
 * --strict exits with code 1 when the report contains a hard fault (see `faults` in the report).
 * Environment: CHROME = path to the browser binary, SHOT_TMP = folder for the temporary profile.
 */
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SIZES = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false },
  laptop: { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false },
  tablet: { width: 768, height: 1024, deviceScaleFactor: 1, mobile: true },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, mobile: true },
  small: { width: 320, height: 640, deviceScaleFactor: 1, mobile: true },
};
const MAX_FULL_HEIGHT = 14000;

// ---------------------------------------------------------------------------
// Arguments
// ---------------------------------------------------------------------------
const argv = process.argv.slice(2);
const VALUE_FLAGS = new Set(['out', 'name', 'sizes', 'click']);
const opts = {};
const positional = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (!a.startsWith('--')) positional.push(a);
  else if (VALUE_FLAGS.has(a.slice(2))) opts[a.slice(2)] = argv[++i];
  else opts[a.slice(2)] = true;
}
const flag = (name, fallback) => (opts[name] === undefined ? fallback : opts[name]);
const target = positional[0];
if (!target) {
  console.error('usage: node tools/shot.mjs <file-or-url> --out <dir> [--name en] [--sizes desktop,mobile] [--full] [--strict] [--click "<selector>"] [--reduced-motion]');
  process.exit(2);
}
const url = /^(https?|file):/.test(target) ? target : pathToFileURL(resolve(target)).href;
const outDir = resolve(String(flag('out', 'shots')));
const name = String(flag('name', 'page'));
const sizes = String(flag('sizes', 'desktop,mobile')).split(',').map((s) => s.trim()).filter(Boolean);
const full = Boolean(flag('full', false));
const strict = Boolean(flag('strict', false));
const clickSelector = flag('click', null);
const reducedMotion = Boolean(flag('reduced-motion', false));
for (const s of sizes) if (!SIZES[s]) { console.error(`unknown size "${s}". Known: ${Object.keys(SIZES).join(', ')}`); process.exit(2); }

const chromePath = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chromePath)) { console.error(`Chrome not found at ${chromePath}. Set CHROME to the browser binary.`); process.exit(2); }

// ---------------------------------------------------------------------------
// Code that runs inside the page
// ---------------------------------------------------------------------------
const WAIT_FOR_ASSETS = (eager) => `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  if (${eager}) {
    document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += innerHeight) { scrollTo({ top: y, behavior: 'instant' }); await sleep(120); }
    scrollTo({ top: 0, behavior: 'instant' });
  }
  try { await document.fonts.ready; } catch (e) {}
  const pending = [...document.images].filter((i) => !i.complete && (${eager} || i.loading !== 'lazy'));
  await Promise.race([
    Promise.all(pending.map((i) => new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); }))),
    sleep(15000),
  ]);
  await sleep(450);
  return true;
})()`;

// After a scroll-through: wait, at most 3 s, for the animations and transitions that will end by then.
const SETTLE = `(async () => {
  const left = (a) => { const t = a.effect && a.effect.getComputedTiming(); return t && Number.isFinite(t.endTime) ? t.endTime - (t.localTime || 0) : Infinity; };
  const due = document.getAnimations().filter((a) => a.playState === 'running' && left(a) <= 3000);
  await Promise.race([Promise.all(due.map((a) => a.finished.catch(() => {}))), new Promise((r) => setTimeout(r, 3000))]);
  return due.length;
})()`;

const INSPECT = `(async () => {
  const vw = innerWidth, vh = innerHeight;
  const label = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\\s+/).slice(0, 2).join('.') : '');
  const rectOf = (e) => { const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), height: Math.round(r.height) }; };
  const shown = (e) => { if (e.checkVisibility && !e.checkVisibility({ checkVisibilityCSS: true })) return false; const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05 && r.width > 0 && r.height > 0; };
  const onFirstScreen = (sel) => { const e = document.querySelector(sel); if (!e || !shown(e)) return { found: Boolean(e), visible: false }; const r = rectOf(e); return { found: true, visible: r.top >= 0 && r.bottom <= vh && r.left >= 0 && r.right <= vw, top: r.top, bottom: r.bottom }; };

  // Horizontal overflow
  const overflowing = [...document.querySelectorAll('body *')].filter((e) => { if (!shown(e)) return false; const r = e.getBoundingClientRect(); return r.right > vw + 1 || r.left < -1; }).slice(0, 8).map((e) => ({ el: label(e), ...rectOf(e) }));

  // Text contrast (WCAG 2.1). Text that sits on a picture cannot be measured here and is listed separately.
  const parse = (s) => { const m = /rgba?\\(([^)]+)\\)/.exec(s); if (!m) return null; const p = m[1].split(/[,\\s\\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const lum = (c) => { const a = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
  const backdrop = (el) => {
    const layers = []; let picture = false;
    for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.backgroundImage && cs.backgroundImage !== 'none') picture = true; const c = parse(cs.backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break; } }
    let base = [255, 255, 255];
    for (let i = layers.length - 1; i >= 0; i--) { const c = layers[i]; base = [0, 1, 2].map((k) => c[k] * c[3] + base[k] * (1 - c[3])); }
    const r = el.getBoundingClientRect();
    const cx = Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(vh - 1, Math.max(0, r.top + r.height / 2));
    if (r.top < vh && r.bottom > 0) { const stack = document.elementsFromPoint(cx, cy); const at = stack.indexOf(el); for (const s of stack.slice(at + 1)) { if (['IMG', 'VIDEO', 'PICTURE', 'CANVAS'].includes(s.tagName)) { if (!el.contains(s) && !s.contains(el)) picture = true; } } }
    return { rgb: base, picture };
  };
  const seen = new Map(); const onPictures = [];
  for (const el of document.querySelectorAll('body *')) {
    if (!shown(el) || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue;
    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').replace(/\\s+/g, ' ').trim();
    if (!text) continue;
    const cs = getComputedStyle(el); const fg = parse(cs.color); if (!fg) continue;
    const bg = backdrop(el);
    if (bg.picture) { if (onPictures.length < 12) onPictures.push({ el: label(el), text: text.slice(0, 48) }); continue; }
    const mix = [0, 1, 2].map((k) => fg[k] * fg[3] + bg.rgb[k] * (1 - fg[3]));
    const l1 = lum(mix), l2 = lum(bg.rgb); const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const px = parseFloat(cs.fontSize); const large = px >= 24 || (px >= 18.66 && Number(cs.fontWeight) >= 700);
    const need = large ? 3 : 4.5;
    if (ratio < need) { const key = cs.color + '|' + bg.rgb.map(Math.round).join(',') + '|' + (large ? 'L' : 'S'); if (!seen.has(key)) seen.set(key, { el: label(el), text: text.slice(0, 48), color: cs.color, background: 'rgb(' + bg.rgb.map(Math.round).join(', ') + ')', ratio: Math.round(ratio * 100) / 100, needed: need, fontPx: Math.round(px) }); }
  }

  // Largest contentful paint (which element, not how fast: local files say little about speed)
  const lcp = await new Promise((res) => { let v = null; try { new PerformanceObserver((l) => { const e = l.getEntries().pop(); v = { ms: Math.round(e.startTime), el: e.element ? label(e.element) : null, url: e.url ? e.url.split('/').pop().slice(0, 60) : '' }; }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {} setTimeout(() => res(v), 250); });

  const images = [...document.images].map((i) => ({ file: (i.currentSrc || i.src).split('/').pop().slice(0, 60), natural: i.naturalWidth + 'x' + i.naturalHeight, shown: Math.round(i.getBoundingClientRect().width) + 'x' + Math.round(i.getBoundingClientRect().height), alt: i.getAttribute('alt'), hasDimensions: i.hasAttribute('width') && i.hasAttribute('height'), lazy: i.loading === 'lazy', broken: i.complete && i.naturalWidth === 0, top: Math.round(i.getBoundingClientRect().top) }));
  // Controls smaller than 44 px on one side. Links inside running text are left out.
  const inRunningText = (e) => getComputedStyle(e).display === 'inline' && [...e.parentElement.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
  const smallTargets = [...document.querySelectorAll('a[href], button, summary, input, select, [role="button"]')].filter((e) => shown(e) && !inRunningText(e)).map((e) => ({ e, r: e.getBoundingClientRect() })).filter(({ r }) => r.width < 44 || r.height < 44).slice(0, 20).map(({ e, r }) => ({ el: label(e), text: (e.innerText || e.getAttribute('aria-label') || '').replace(/\\s+/g, ' ').trim().slice(0, 32), width: Math.round(r.width), height: Math.round(r.height) }));
  const headings = [...document.querySelectorAll('h1,h2,h3')].filter(shown).map((h) => h.tagName.toLowerCase() + ': ' + h.innerText.replace(/\\s+/g, ' ').trim().slice(0, 80));
  return {
    viewport: { width: vw, height: vh, devicePixelRatio },
    lang: document.documentElement.lang, title: document.title,
    robots: (document.querySelector('meta[name="robots"]') || {}).content || null,
    page: { scrollWidth: document.documentElement.scrollWidth, scrollHeight: document.documentElement.scrollHeight },
    horizontalOverflow: document.documentElement.scrollWidth > vw + 1,
    overflowing,
    firstScreen: { h1: onFirstScreen('h1'), reserve: onFirstScreen('[data-reserve]'), wordmark: onFirstScreen('[data-wordmark]') },
    headings,
    landmarks: { main: document.querySelectorAll('main').length, header: document.querySelectorAll('header').length, footer: document.querySelectorAll('footer').length, nav: document.querySelectorAll('nav').length, skipLink: Boolean(document.querySelector('a[href^="#"].skip, a.skip-link, [data-skip]')) },
    contrastFailures: [...seen.values()],
    smallTargets,
    textOnPictures: onPictures,
    images,
    fonts: [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '') + ' ' + f.weight + ' ' + f.style))],
    lcp,
  };
})()`;

// ---------------------------------------------------------------------------
// Chrome DevTools Protocol over the built-in WebSocket
// ---------------------------------------------------------------------------
const profile = mkdtempSync(join(process.env.SHOT_TMP || tmpdir(), 'shot-profile-'));
const chrome = spawn(chromePath, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--mute-audio', `--user-data-dir=${profile}`, '--remote-debugging-port=0', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const cleanup = () => { try { chrome.kill('SIGKILL'); } catch (e) {} try { rmSync(profile, { recursive: true, force: true }); } catch (e) {} };
process.on('exit', cleanup);
process.on('SIGINT', () => process.exit(130));

const wsUrl = await new Promise((res, rej) => {
  let buf = '';
  const timer = setTimeout(() => rej(new Error('Chrome did not open its debugging port within 20 s')), 20000);
  chrome.stderr.on('data', (d) => { buf += d; const m = /DevTools listening on (ws:\/\/\S+)/.exec(buf); if (m) { clearTimeout(timer); res(m[1]); } });
  chrome.on('exit', (code) => { clearTimeout(timer); rej(new Error(`Chrome exited early (code ${code})`)); });
});

const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('could not connect to Chrome')); });
let nextId = 0;
const pending = new Map();
const listeners = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id); msg.error ? rej(new Error(`${msg.error.message}`)) : res(msg.result); return; }
  if (msg.method) for (const h of listeners.get(msg.method) || []) h(msg.params);
};
const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const id = ++nextId; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) })); });
const on = (method, h) => { if (!listeners.has(method)) listeners.set(method, new Set()); listeners.get(method).add(h); return () => listeners.get(method).delete(h); };
const once = (method, ms) => new Promise((res, rej) => { const timer = setTimeout(() => { off(); rej(new Error(`timed out waiting for ${method}`)); }, ms); const off = on(method, (p) => { clearTimeout(timer); off(); res(p); }); });

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const S = (method, params) => send(method, params, sessionId);
await S('Page.enable'); await S('Runtime.enable'); await S('Network.enable'); await S('Log.enable');
await S('Network.setCacheDisabled', { cacheDisabled: true });
if (reducedMotion) await S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

// Per-load bookkeeping
let requests = new Map(); let failed = []; let consoleErrors = [];
on('Network.responseReceived', (p) => { requests.set(p.requestId, { url: p.response.url, type: p.type, status: p.response.status, bytes: 0 }); });
on('Network.loadingFinished', (p) => { const r = requests.get(p.requestId); if (r) r.bytes = p.encodedDataLength; });
on('Network.loadingFailed', (p) => { if (!p.canceled) failed.push({ url: (requests.get(p.requestId) || {}).url || p.requestId, error: p.errorText }); });
on('Runtime.exceptionThrown', (p) => { consoleErrors.push(`exception: ${p.exceptionDetails.text} ${p.exceptionDetails.exception?.description?.split('\n')[0] ?? ''}`.trim()); });
on('Runtime.consoleAPICalled', (p) => { if (p.type === 'error') consoleErrors.push('console.error: ' + p.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 200)); });
on('Log.entryAdded', (p) => { if (p.entry.level === 'error') consoleErrors.push(`${p.entry.source}: ${p.entry.text}`.slice(0, 240)); });

mkdirSync(outDir, { recursive: true });
const evaluate = async (expression) => { const r = await S('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('page script failed: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result.value; };
const shoot = async (file, params) => { const { data } = await S('Page.captureScreenshot', { format: 'jpeg', quality: 82, ...params }); writeFileSync(join(outDir, file), Buffer.from(data, 'base64')); return join(outDir, file); };

const report = { url, checkedAt: new Date().toISOString(), reducedMotion, sizes: {}, files: [], faults: [] };
try {
  for (const sizeName of sizes) {
    const size = SIZES[sizeName];
    // a blank page first, so that no request of the previous size lands in this size's first load
    const blank = once('Page.loadEventFired', 10000).catch(() => {});
    await S('Page.navigate', { url: 'about:blank' });
    await blank;
    requests = new Map(); failed = []; consoleErrors = [];
    await S('Emulation.setDeviceMetricsOverride', { width: size.width, height: size.height, deviceScaleFactor: size.deviceScaleFactor, mobile: size.mobile });
    await S('Emulation.setTouchEmulationEnabled', { enabled: size.mobile });
    const loaded = once('Page.loadEventFired', 45000);
    await S('Page.navigate', { url });
    await loaded;
    await evaluate(WAIT_FOR_ASSETS(false));
    const facts = await evaluate(INSPECT);
    report.files.push(await shoot(`${name}-${sizeName}.jpg`, {}));

    const byType = {}; let total = 0;
    for (const r of requests.values()) { byType[r.type] = (byType[r.type] || 0) + r.bytes; total += r.bytes; }
    const badStatus = [...requests.values()].filter((r) => r.status >= 400).map((r) => ({ url: r.url, status: r.status }));
    facts.firstLoad = { requests: requests.size, transferredKB: Math.round(total / 102.4) / 10, byTypeKB: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 102.4) / 10])), note: 'bytes over the network before any scrolling; local files count as 0' };
    facts.failedRequests = [...failed, ...badStatus];
    facts.consoleErrors = [...new Set(consoleErrors)];

    if (full) {
      await evaluate(WAIT_FOR_ASSETS(true));
      facts.settledAnimations = await evaluate(SETTLE);
      await S('Emulation.setDeviceMetricsOverride', { width: size.width, height: size.height, deviceScaleFactor: 1, mobile: size.mobile });
      const { cssContentSize } = await S('Page.getLayoutMetrics');
      const height = Math.min(Math.ceil(cssContentSize.height), MAX_FULL_HEIGHT);
      report.files.push(await shoot(`${name}-${sizeName}-full.jpg`, { captureBeyondViewport: true, clip: { x: 0, y: 0, width: size.width, height, scale: 1 } }));
      const after = await evaluate(`[...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => (i.currentSrc || i.src).split('/').pop())`);
      facts.brokenAfterScroll = after;
    }

    if (clickSelector) {
      await S('Emulation.setDeviceMetricsOverride', { width: size.width, height: size.height, deviceScaleFactor: size.deviceScaleFactor, mobile: size.mobile });
      const pressed = await evaluate(`(async () => { scrollTo({ top: 0, behavior: 'instant' }); const e = document.querySelector(${JSON.stringify(clickSelector)}); if (!e) return false; e.click(); await new Promise((r) => setTimeout(r, 450)); return true; })()`);
      facts.click = { selector: clickSelector, found: pressed };
      if (pressed) {
        report.files.push(await shoot(`${name}-${sizeName}-open.jpg`, {}));
        facts.click.overflowWhenOpen = await evaluate('document.documentElement.scrollWidth > innerWidth + 1');
      }
    }

    report.sizes[sizeName] = facts;
    const where = `[${sizeName}] `;
    if (facts.horizontalOverflow) report.faults.push(where + `page is ${facts.page.scrollWidth}px wide in a ${facts.viewport.width}px viewport: ${facts.overflowing.map((o) => o.el).join(', ')}`);
    for (const i of facts.images) { if (i.broken) report.faults.push(where + `broken image ${i.file}`); if (i.alt === null) report.faults.push(where + `image without alt attribute: ${i.file}`); if (!i.hasDimensions) report.faults.push(where + `image without width/height: ${i.file}`); }
    for (const b of facts.brokenAfterScroll || []) report.faults.push(where + `broken image after scrolling: ${b}`);
    for (const c of facts.contrastFailures) report.faults.push(where + `contrast ${c.ratio}:1 (needs ${c.needed}) for "${c.text}" ${c.color} on ${c.background}`);
    for (const f of facts.failedRequests) report.faults.push(where + `request failed: ${f.url} ${f.status || f.error}`);
    for (const e of facts.consoleErrors) report.faults.push(where + e);
    if (!facts.firstScreen.h1.found) report.faults.push(where + 'no h1 on the page');
    if (facts.click && !facts.click.found) report.faults.push(where + `nothing matches --click ${clickSelector}`);
    if (facts.click && facts.click.overflowWhenOpen) report.faults.push(where + 'the page scrolls sideways once the control is opened');
  }
} finally {
  writeFileSync(join(outDir, `${name}-report.json`), JSON.stringify(report, null, 2));
  try { await send('Browser.close'); } catch (e) {}
  ws.close();
}

// A short summary for the terminal; the full report is in the JSON file.
for (const [sizeName, f] of Object.entries(report.sizes)) {
  const fs = f.firstScreen;
  console.log(`${sizeName.padEnd(8)} ${f.viewport.width}x${f.viewport.height}  page height ${f.page.scrollHeight}px  first screen: h1 ${fs.h1.visible ? 'visible' : 'NOT fully visible'}, reserve ${fs.reserve.found ? (fs.reserve.visible ? 'visible' : 'NOT visible') : 'not marked'}, wordmark ${fs.wordmark.found ? (fs.wordmark.visible ? 'visible' : 'NOT visible') : 'not marked'}  first load ${f.firstLoad.transferredKB} KB in ${f.firstLoad.requests} requests`);
  if (SIZES[sizeName].mobile && f.smallTargets.length) console.log(`         controls under 44 px, check by eye: ${f.smallTargets.map((t) => `"${t.text || t.el}" ${t.width}x${t.height}`).slice(0, 8).join(', ')}`);
  if (f.textOnPictures.length) console.log(`         text on pictures, check by eye: ${f.textOnPictures.map((t) => `"${t.text}"`).slice(0, 5).join(', ')}`);
}
console.log(report.faults.length ? `\n${report.faults.length} fault(s):\n- ${report.faults.join('\n- ')}` : '\nno faults found');
console.log(`\nfiles:\n- ${report.files.join('\n- ')}\n- ${join(outDir, `${name}-report.json`)}`);
cleanup();
process.exit(strict && report.faults.length ? 1 : 0);
