// Minimal CDP harness for the review: headless Chrome, one page per call, no dependencies.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';

export const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
// Chrome profiles and other throwaway files go here; set SCRATCH to choose the place.
export const SCRATCH = process.env.SCRATCH || join(tmpdir(), 'borgo-look');
export const BASE = process.env.BASE || 'http://localhost:8130';
export const SIZES = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false },
  laptop: { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false },
  tablet: { width: 768, height: 1024, deviceScaleFactor: 1, mobile: true },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, mobile: true },
  small: { width: 320, height: 640, deviceScaleFactor: 1, mobile: true },
};
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch({ flags = [] } = {}) {
  mkdirSync(SCRATCH, { recursive: true });
  const profile = mkdtempSync(join(SCRATCH, 'prof-'));
  const chrome = spawn(CHROME, ['--headless=new', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--mute-audio',
    `--user-data-dir=${profile}`, '--remote-debugging-port=0', ...flags, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await new Promise((res, rej) => {
    let buf = '';
    const t = setTimeout(() => rej(new Error('no devtools port')), 20000);
    chrome.stderr.on('data', (d) => { buf += d; const m = /DevTools listening on (ws:\/\/\S+)/.exec(buf); if (m) { clearTimeout(t); res(m[1]); } });
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id); msg.error ? rej(new Error(msg.error.message)) : res(msg.result); return; }
    if (msg.method) for (const h of listeners.get(msg.method) || []) h(msg.params, msg.sessionId);
  };
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params, ...(sessionId ? { sessionId } : {}) })); });
  const on = (method, h) => { if (!listeners.has(method)) listeners.set(method, new Set()); listeners.get(method).add(h); return () => listeners.get(method).delete(h); };
  const close = async () => { try { await send('Browser.close'); } catch (e) {} try { ws.close(); } catch (e) {} try { chrome.kill('SIGKILL'); } catch (e) {} try { rmSync(profile, { recursive: true, force: true }); } catch (e) {} };

  async function page({ size = 'desktop', reduced = false, media = null, js = true, block = [], cache = true, net = null } = {}) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const S = (m, p) => send(m, p, sessionId);
    const onS = (m, h) => on(m, (p, sid) => { if (sid === sessionId) h(p); });
    await S('Page.enable'); await S('Runtime.enable'); await S('Network.enable'); await S('Log.enable');
    if (!cache) await S('Network.setCacheDisabled', { cacheDisabled: true });
    const sz = typeof size === 'string' ? SIZES[size] : size;
    await S('Emulation.setDeviceMetricsOverride', sz);
    await S('Emulation.setTouchEmulationEnabled', { enabled: Boolean(sz.mobile) });
    const features = [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }];
    await S('Emulation.setEmulatedMedia', { media: media || '', features });
    if (!js) await S('Emulation.setScriptExecutionDisabled', { value: true });
    if (block.length) await S('Network.setBlockedURLs', { urls: block });
    if (net) await S('Network.emulateNetworkConditions', { offline: false, ...net });
    const requests = new Map();
    const errors = [];
    onS('Network.requestWillBeSent', (p) => { if (!requests.has(p.requestId)) requests.set(p.requestId, { url: p.request.url, t: p.timestamp, bytes: 0, type: p.type }); });
    onS('Network.responseReceived', (p) => { const r = requests.get(p.requestId); if (r) { r.status = p.response.status; r.type = p.type; r.mime = p.response.mimeType; } });
    onS('Network.loadingFinished', (p) => { const r = requests.get(p.requestId); if (r) { r.bytes = p.encodedDataLength; r.done = p.timestamp; } });
    onS('Network.loadingFailed', (p) => { const r = requests.get(p.requestId); if (r) { r.failed = p.errorText; r.blocked = p.blockedReason; } });
    onS('Runtime.exceptionThrown', (p) => errors.push('exception: ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text)));
    onS('Runtime.consoleAPICalled', (p) => { if (p.type === 'error' || p.type === 'warning') errors.push(p.type + ': ' + p.args.map((a) => a.value ?? a.description ?? '').join(' ')); });
    onS('Log.entryAdded', (p) => { if (p.entry.level === 'error') errors.push(`${p.entry.source}: ${p.entry.text}`); });

    const ev = async (expression, awaitPromise = true) => {
      const r = await S('Runtime.evaluate', { expression, awaitPromise, returnByValue: true, userGesture: true });
      if (r.exceptionDetails) throw new Error('page: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
      return r.result.value;
    };
    const shot = async (file, params = {}) => {
      mkdirSync(dirname(file), { recursive: true });
      const { data } = await S('Page.captureScreenshot', { format: file.endsWith('.png') ? 'png' : 'jpeg', quality: 80, ...params });
      writeFileSync(file, Buffer.from(data, 'base64'));
      return file;
    };
    const goto = async (url, { wait = 'load', timeout = 60000 } = {}) => {
      const done = new Promise((res) => { const off = onS(wait === 'load' ? 'Page.loadEventFired' : 'Page.domContentEventFired', () => { off(); res(); }); setTimeout(res, timeout); });
      await S('Page.navigate', { url: url.startsWith('http') ? url : BASE + url });
      await done;
    };
    const setReduced = (v) => S('Emulation.setEmulatedMedia', { media: media || '', features: [{ name: 'prefers-reduced-motion', value: v ? 'reduce' : 'no-preference' }] });
    const mouse = async (type, x, y, extra = {}) => S('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: type === 'mouseMoved' ? 0 : 1, ...extra });
    const click = async (x, y) => { await mouse('mouseMoved', x, y); await mouse('mousePressed', x, y); await mouse('mouseReleased', x, y); };
    const key = async (k, code = k, keyCode = 0, mods = 0) => {
      const text = k === 'Enter' ? '\r' : k === ' ' ? ' ' : undefined;
      await S('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key: k, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode, modifiers: mods, ...(text ? { text } : {}) });
      await S('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode, modifiers: mods });
    };
    const tab = (shift = false) => key('Tab', 'Tab', 9, shift ? 8 : 0);
    const closePage = async () => { try { await send('Target.closeTarget', { targetId }); } catch (e) {} };
    return { S, onS, ev, shot, goto, setReduced, mouse, click, key, tab, requests, errors, close: closePage, size: sz, sessionId, targetId };
  }
  return { send, on, page, close };
}

// Record a screencast from a page and return frames [{t (s, wall), data}] until stop() is called.
export function screencast(p, { maxWidth, maxHeight, quality = 80 } = {}) {
  const frames = [];
  const off = p.onS('Page.screencastFrame', async (f) => {
    frames.push({ t: f.metadata.timestamp, data: f.data, scrollY: f.metadata.scrollOffsetY });
    try { await p.S('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {}
  });
  const start = () => p.S('Page.startScreencast', { format: 'jpeg', quality, maxWidth: maxWidth || p.size.width * (p.size.deviceScaleFactor || 1), maxHeight: maxHeight || p.size.height * (p.size.deviceScaleFactor || 1), everyNthFrame: 1 });
  const stop = async () => { try { await p.S('Page.stopScreencast'); } catch (e) {} off(); return frames; };
  return { start, stop, frames };
}

export const save = (file, b64) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, Buffer.from(b64, 'base64')); return file; };
