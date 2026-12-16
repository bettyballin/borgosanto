/* Borgo Santo · concept · film core
   Shared tools of the motion layer: one frame loop, damped scroll scenes, reveals,
   word masks and page themes. It runs only if the head has set html.motion. Without
   it every call does nothing and the page stands still (css/style.css).
   The opening and the page-wide pieces are in js/film.js, the scenes in js/scenes/. */
(() => {
  'use strict';

  const root = document.documentElement;
  const noop = () => {};
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  // map(v, a, b): where v lies between a and b, as 0 to 1 (or as c to d)
  const map = (v, a, b, c = 0, d = 1) => c + (d - c) * clamp((v - a) / (b - a || 1));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = {
    out: (t) => 1 - (1 - t) ** 3,
    expo: (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t)),
    inOut: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
    smooth: (t) => t * t * (3 - 2 * t),
  };

  const on = root.classList.contains('motion');
  const Film = (window.Film = {
    on,
    started: false,
    fine: on && matchMedia('(hover: hover) and (pointer: fine)').matches,
    clamp, map, mix, ease,
    state: null,
    ready: noop, scene: noop, frame: noop, reveal: noop, inView: noop, split: noop, theme: noop, measure: noop,
  });
  if (!on) return;

  /* 1. One frame loop. state: y (scroll), vh, vw, vel (px per ms, smoothed), dt, now */
  const state = (Film.state = { y: scrollY, vh: innerHeight, vw: root.clientWidth, vel: 0, dt: 16.7, now: performance.now() });
  const DAMP = 0.085;   // share of the remaining way a scene covers in one 60 Hz frame: the glide
  const scenes = [];
  const themes = [];
  const subs = new Set();
  let dirty = true;
  let theme = '';

  const place = (s) => {
    const r = s.el.getBoundingClientRect();
    s.top = r.top + scrollY;
    s.h = r.height;
  };

  const measure = () => {
    state.vh = innerHeight;
    state.vw = root.clientWidth;
    root.style.setProperty('--vh', state.vh + 'px');
    scenes.forEach(place);
    themes.forEach(place);
    for (const s of scenes) if (s.measure) s.measure(s.el, state);
  };
  Film.measure = () => { dirty = true; };

  // pin: the element is a tall track with a sticky stage; 0 when its top reaches the top
  // of the screen, 1 when its bottom reaches the bottom. Otherwise the element passes
  // through the screen: 0 as its top enters at the bottom, 1 as its bottom leaves at the top.
  const goal = (s) => (s.pin
    ? clamp((state.y - s.top) / Math.max(1, s.h - state.vh))
    : clamp((state.y + state.vh - s.top) / Math.max(1, s.h + state.vh)));

  const step = (now) => {
    const dt = Math.min(100, Math.max(1, now - state.now));
    const y = scrollY;
    state.vel = mix(state.vel, (y - state.y) / dt, 0.25);
    state.y = y;
    state.dt = dt;
    state.now = now;
    if (dirty) { dirty = false; measure(); }
    const k = 1 - (1 - DAMP) ** (dt / 16.667);

    for (const s of scenes) {
      const g = goal(s);
      if (s.p === null || s.damp === false || Math.abs(g - s.p) < 0.0004) s.p = g;
      else s.p += (g - s.p) * k;
      const near = y + state.vh * 1.25 > s.top && y < s.top + s.h + state.vh * 0.25;
      if (near !== s.near) {
        s.near = near;
        s.el.classList.toggle('is-near', near);
        if (s.onNear) s.onNear(near, s.el);
      }
      if (s.p !== s.sent) {
        s.sent = s.p;
        s.el.style.setProperty('--p', s.p.toFixed(4));
        if (s.progress) s.progress(s.p, s.el, state);
      }
    }

    let name = '';
    const mid = y + state.vh * 0.5;
    for (const t of themes) if (mid >= t.top && mid < t.top + t.h) name = t.name;
    if (name !== theme) {
      theme = name;
      if (name) root.dataset.theme = name; else delete root.dataset.theme;
    }

    for (const f of subs) f(state);
    requestAnimationFrame(step);
  };

  /* Film.scene(el, { pin, progress(p, el, state), near(isNear, el), measure(el, state), damp })
     Sets --p (0 to 1, damped) on el every frame it changes, and .is-near while el is within
     a quarter screen of the view. Put transforms on children, never on el itself. */
  Film.scene = (el, opts = {}) => {
    if (!el) return null;
    const s = { el, pin: !!opts.pin, progress: opts.progress, onNear: opts.near, measure: opts.measure, damp: opts.damp, p: null, sent: null, near: null, top: 0, h: 0 };
    scenes.push(s);
    dirty = true;
    return s;
  };

  /* Film.frame(fn): fn(state) on every frame; returns a function that stops it */
  Film.frame = (fn) => { subs.add(fn); return () => subs.delete(fn); };

  /* Film.theme(el, name): while el covers the middle of the screen, html[data-theme=name] */
  Film.theme = (el, name) => { if (el) { themes.push({ el, name, top: 0, h: 0 }); dirty = true; } };

  /* 2. Reveals: [data-reveal] gets .is-in once, when it enters the view. Styles are in
     css/film.css; --i on the element staggers it. Focus inside shows it at once. */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });

  Film.reveal = (scope = document) => {
    scope.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
  };

  document.addEventListener('focusin', (e) => {
    if (!(e.target instanceof Element)) return;
    for (let el = e.target.closest('[data-reveal]'); el; el = el.parentElement && el.parentElement.closest('[data-reveal]')) {
      if (!el.classList.contains('is-in')) el.classList.add('is-in', 'is-now');
    }
  });

  /* Film.inView(el, fn, margin): fn(true or false, el) as el enters and leaves the view */
  Film.inView = (el, fn, margin = '0px') => {
    if (!el) return null;
    const o = new IntersectionObserver((entries) => { for (const e of entries) fn(e.isIntersecting, el); }, { rootMargin: margin });
    o.observe(el);
    return o;
  };

  /* 3. Word masks: Film.split(el) wraps every word in .w > .w-in and numbers its line in
     --l, so the words of one line rise together (css/film.css). The markup inside el is
     kept, and so are no-break spaces. Assistive tech still reads the sentence: the
     words stay in the text. Call it on headings and short statements only. */
  const index = (el) => {
    let line = -1;
    let last = null;
    el.querySelectorAll('.w').forEach((w) => {
      const r = w.getBoundingClientRect();
      const c = r.top + r.height / 2;
      if (last === null || Math.abs(c - last) > r.height * 0.5) { line += 1; last = c; }
      w.style.setProperty('--l', line);
    });
    el.style.setProperty('--lines', line + 1);
  };

  const splits = new Set();
  Film.split = (el) => {
    if (!el || el.dataset.split) return;
    el.dataset.split = '1';
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      if (!n.nodeValue.trim()) continue;
      const frag = document.createDocumentFragment();
      for (const part of n.nodeValue.split(/([ \t\n\r]+)/)) {
        if (!part) continue;
        if (/^[ \t\n\r]+$/.test(part)) { frag.append(' '); continue; }
        const w = document.createElement('span');
        const inner = document.createElement('span');
        w.className = 'w';
        inner.className = 'w-in';
        inner.textContent = part;
        w.append(inner);
        frag.append(w);
      }
      n.replaceWith(frag);
    }
    index(el);
    splits.add(el);
  };

  /* 4. Start. Film.ready(fn) runs fn once the document is parsed and the fonts are in
     (or after 1.2 s), before the first frame. */
  const queue = [];
  Film.ready = (fn) => { if (Film.started) fn(); else queue.push(fn); };

  const start = () => {
    for (const fn of queue.splice(0)) {
      try { fn(); } catch (err) { console.error(err); }
    }
    Film.started = true;
    root.classList.add('film-ready');
    Film.reveal();
    requestAnimationFrame(step);
  };

  const parsed = new Promise((r) => (document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', r, { once: true }) : r()));
  const fonts = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))]);
  Promise.all([parsed, fonts]).then(start);

  addEventListener('resize', () => { dirty = true; for (const el of splits) index(el); });
  addEventListener('load', () => { dirty = true; });
  new ResizeObserver(() => { dirty = true; }).observe(document.body || root);
})();
