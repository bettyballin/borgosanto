/* Borgo Santo · concept · the film layer, in one script
   1. The core (window.Film): one frame loop, scroll scenes, reveals, word masks, themes
   2. The opening and the page-wide pieces
   3. The scenes, in the order of the page: figures, houses, pool, table, Chiusure,
      land, getting here, finale, credits. Each runs through Film.part(), so a scene
      that fails stands still and the others play on.
   Styles: css/film.css. Nothing here runs without html.motion, set in the head. */

/* Borgo Santo · concept · film core
   Shared tools of the motion layer: one frame loop, damped scroll scenes, reveals,
   word masks and page themes. It runs only if the head has set html.motion. Without
   it every call does nothing and the page stands still (css/style.css).
   The opening and the page-wide pieces follow in this file, then the scenes. */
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
    ready: noop, part: noop, scene: noop, frame: noop, reveal: noop, inView: noop, split: noop, theme: noop, onPicture: noop, measure: noop, sharp: noop,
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

  // A function a scene handed over (measure, progress, near, a frame) that throws once the
  // page runs is logged once and taken out; the loop goes on for everything else.
  // (Film.part contains a fault during the scene's set-up.)
  let part = '';               // the scene being set up, by name
  const owner = new Map();     // frame function: its scene's name
  const fault = (what, name, err) => {
    console.error(`Film: a ${what} function${name ? ` of the ${name} scene` : ''} failed and is taken out.`, err);
  };

  const measure = () => {
    state.vh = innerHeight;
    state.vw = root.clientWidth;
    root.style.setProperty('--vh', state.vh + 'px');
    scenes.forEach(place);
    themes.forEach(place);
    for (const s of scenes) {
      if (!s.measure) continue;
      try { s.measure(s.el, state); } catch (err) { s.measure = null; fault('measure', s.part, err); }
    }
  };
  Film.measure = () => { dirty = true; };

  // A picture drawn larger than its HTML sizes: sizes = the width covering its box at its
  // largest lasting scale; more files from data-panel-srcset. Only at a scene's set-up
  // (the warm-up after load would fetch twice). Not with Save-Data.
  Film.sharp = (img, scale = 1) => {
    if (!img || (navigator.connection && navigator.connection.saveData)) return;
    const want = Math.ceil(Math.max(img.offsetWidth, img.offsetHeight * img.getAttribute('width') / img.getAttribute('height')) * scale);
    if (!want) return;
    if (img.dataset.panelSrcset) img.srcset += ', ' + img.dataset.panelSrcset;
    img.sizes = want + 'px';
  };

  // pin: the element is a tall track with a sticky stage; 0 when its top reaches the top
  // of the screen, 1 when its bottom reaches the bottom. Otherwise the element passes
  // through the screen: 0 as its top enters at the bottom, 1 as its bottom leaves at the top.
  const goal = (s) => (s.pin
    ? clamp((state.y - s.top) / Math.max(1, s.h - state.vh))
    : clamp((state.y + state.vh - s.top) / Math.max(1, s.h + state.vh)));

  const step = (now) => {
    // the head's failsafe may withdraw the film layer: then the engine stops where it stands
    if (!root.classList.contains('motion')) return;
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
        if (s.onNear) {
          try { s.onNear(near, s.el); } catch (err) { s.onNear = null; fault('near', s.part, err); }
        }
      }
      if (s.p !== s.sent) {
        s.sent = s.p;
        s.el.style.setProperty('--p', s.p.toFixed(4));
        if (s.progress) {
          try { s.progress(s.p, s.el, state); } catch (err) { s.progress = null; fault('progress', s.part, err); }
        }
      }
    }

    let name = '';
    const mid = y + state.vh * 0.5;
    for (const t of themes) if (mid >= t.top - t.lead * state.vh && mid < t.top + t.h + t.trail * state.vh) name = t.name;
    if (name !== theme) {
      theme = name;
      if (name) root.dataset.theme = name; else delete root.dataset.theme;
    }

    for (const f of subs) {
      try { f(state); } catch (err) { subs.delete(f); fault('frame', owner.get(f), err); owner.delete(f); }
    }
    requestAnimationFrame(step);
  };

  /* Film.scene(el, { pin, progress(p, el, state), near(isNear, el), measure(el, state), damp })
     Sets --p (0 to 1, damped) on el every frame it changes, and .is-near while el is within
     a quarter screen of the view. Put transforms on children, never on el itself. */
  Film.scene = (el, opts = {}) => {
    if (!el) return null;
    const s = { el, pin: !!opts.pin, progress: opts.progress, onNear: opts.near, measure: opts.measure, damp: opts.damp, p: null, sent: null, near: null, top: 0, h: 0, part };
    scenes.push(s);
    dirty = true;
    return s;
  };

  /* Film.frame(fn): fn(state) on every frame; returns a function that stops it */
  Film.frame = (fn) => {
    subs.add(fn);
    if (part) owner.set(fn, part);
    return () => { owner.delete(fn); return subs.delete(fn); };
  };

  /* Film.theme(el, name, { lead, trail }): html[data-theme=name] while the middle of the
     screen lies on el, or within lead (above it) or trail (below it) screen heights of it */
  Film.theme = (el, name, opts = {}) => {
    if (!el) return;
    themes.push({ el, name, lead: opts.lead || 0, trail: opts.trail || 0, top: 0, h: 0 });
    dirty = true;
  };

  /* Film.onPicture(key, on): a scene says one of its own pictures fills the screen behind
     the header. While any does, html[data-header="on-picture"] and the header stands on the
     picture as it does on the film (css/film.css). */
  const pictures = new Set();
  Film.onPicture = (key, yes) => {
    if (yes) pictures.add(key); else pictures.delete(key);
    if (pictures.size) root.dataset.header = 'on-picture'; else delete root.dataset.header;
  };

  /* 2. Reveals: [data-reveal] gets .is-in once, when it enters the view. Styles are in
     css/film.css; --i on the element staggers it. Focus inside shows it at once.
     A wipe waits clipped to nothing, and a clipped element never counts as visible to
     an IntersectionObserver: its parent is watched instead. A scene that opens a
     wipe itself (after its picture is decoded) marks it data-reveal-by. */
  const waiting = new Map();   // watched element: the elements it reveals
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      for (const el of waiting.get(e.target) || []) el.classList.add('is-in');
      waiting.delete(e.target);
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });

  Film.reveal = (scope = document) => {
    scope.querySelectorAll('[data-reveal]:not(.is-in):not([data-reveal-by])').forEach((el) => {
      const watched = el.dataset.reveal === 'wipe' && el.parentElement ? el.parentElement : el;
      if (!waiting.has(watched)) { waiting.set(watched, new Set()); io.observe(watched); }
      waiting.get(watched).add(el);
    });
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
     words stay in the text. Call it on headings and short statements only.
     Masks are inline blocks, and a line may break between any two of them: where a
     word runs on across an element's edge with no space (<i>osteria</i>, or
     a&nbsp;<i>bottega</i>), the element and the text glued to it are first kept
     together in a .nb (css/style.css: no wrapping inside). */
  const keep = (el) => {
    for (const node of [...el.childNodes]) {
      if (node.nodeType !== 1 || node.tagName === 'BR') continue;
      const prev = node.previousSibling;
      const next = node.nextSibling;
      const before = prev && prev.nodeType === 3 ? /\S+\u00a0$|[^\s\u00a0]+$/.exec(prev.nodeValue) : null;
      const after = next && next.nodeType === 3 ? /^[^\s\u00a0]+/.exec(next.nodeValue) : null;
      if (!before && !after) continue;
      const nb = document.createElement('span');
      nb.className = 'nb';
      node.replaceWith(nb);
      if (before) { prev.nodeValue = prev.nodeValue.slice(0, -before[0].length); nb.append(before[0]); }
      nb.append(node);
      if (after) { next.nodeValue = next.nodeValue.slice(after[0].length); nb.append(after[0]); }
    }
  };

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
    keep(el);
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

  /* Film.part(name, fn): a scene. fn runs as with Film.ready, on its own, so a fault
     stays the fault of that scene. The error is logged with the scene's name and the
     other scenes still run. What the scene had done before it failed is undone: its
     changes to the page (elements, text, classes, inline styles) are put back, and
     its scenes, frames and themes are dropped. Its starting states wait for its own
     classes, so it stands as on the still page. */
  Film.part = (name, fn) => Film.ready(() => {
    const had = { scenes: scenes.length, themes: themes.length, subs: new Set(subs), splits: new Set(splits) };
    const watch = new MutationObserver(noop);
    watch.observe(root, { subtree: true, childList: true, characterData: true, characterDataOldValue: true, attributes: true, attributeOldValue: true, attributeFilter: ['class', 'style', 'data-split'] });
    part = name;
    try {
      fn();
    } catch (err) {
      for (const m of watch.takeRecords().reverse()) {
        if (m.type === 'characterData') m.target.nodeValue = m.oldValue;
        else if (m.type === 'attributes') {
          if (m.oldValue === null) m.target.removeAttribute(m.attributeName);
          else m.target.setAttribute(m.attributeName, m.oldValue);
        } else {
          for (const n of m.addedNodes) n.remove();
          for (const n of m.removedNodes) m.target.insertBefore(n, m.nextSibling);
        }
      }
      scenes.splice(had.scenes);
      themes.splice(had.themes);
      for (const f of subs) if (!had.subs.has(f)) { subs.delete(f); owner.delete(f); }
      for (const el of splits) if (!had.splits.has(el)) splits.delete(el);
      dirty = true;
      console.error(`Film: the ${name} scene failed and stands still.`, err);
    } finally {
      part = '';
      watch.disconnect();
    }
  });

  const start = () => {
    // the head's failsafe may have withdrawn the film layer: then nothing starts
    if (!root.classList.contains('motion')) {
      root.classList.remove('motion', 'overture');
      queue.length = 0;
      return;
    }
    for (const fn of queue.splice(0)) {
      if (!root.classList.contains('motion')) return;
      try { fn(); } catch (err) { console.error(err); }
    }
    Film.started = true;
    root.classList.add('film-ready');
    Film.reveal();
    requestAnimationFrame(step);
  };

  // a deferred script runs while the document is already 'interactive': wait for
  // DOMContentLoaded, so the opening and every scene below have registered
  const parsed = new Promise((r) => {
    if (document.readyState === 'complete') r();
    else { document.addEventListener('DOMContentLoaded', r, { once: true }); addEventListener('load', r, { once: true }); }
  });
  const fonts = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))]);
  Promise.all([parsed, fonts]).then(start);

  // a phone's browser bar fires resize while scrolling; the split headings' lines
  // depend on the width only, so they are measured again only when it changes
  let lastW = root.clientWidth;
  addEventListener('resize', () => {
    dirty = true;
    if (root.clientWidth !== lastW) { lastW = root.clientWidth; for (const el of splits) index(el); }
  });
  addEventListener('load', () => { dirty = true; });
  new ResizeObserver(() => { dirty = true; }).observe(document.body || root);
})();

/* Borgo Santo · concept · the opening and the page-wide pieces of the film layer
   Runs only with html.motion (set in the head, never with reduced motion). Without it
   the first screen is the still page of css/style.css.

   1. The title card (html.overture, once a visit) and its lift
   2. The film: the hotel's own film on large screens, the five photographs elsewhere
   3. The film recedes into a print on the paper; title, sentence and reserve line arrive
   4. Header, progress with chapters, cursor ring, magnetic Reserve, Pause */
(() => {
  'use strict';

  const Film = window.Film;
  if (!Film.on) return;

  const root = document.documentElement;
  const { clamp, map, mix, ease } = Film;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const noop = () => {};
  const store = {
    get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { if (v) sessionStorage.setItem(k, '1'); else sessionStorage.removeItem(k); } catch (e) { /* no storage */ } },
  };

  const FILM_URL = 'https://cdn.blastness.biz/video/1447/BorgoSanto_home2.mp4';
  const START = 1.2;      // s: past the fade from black (frames at 0.8 s are already full)
  const END = 56.8;       // s: before the fade to black; from here it dissolves back to START
  const HOLD = 4.8;       // s: a photograph holds
  const DISSOLVE = 2.2;   // s: and dissolves into the next
  const LIFE = DISSOLVE + HOLD + DISSOLVE;
  const PAUSE_KEY = 'borgo-santo-film-paused';

  // each photograph moves towards its subject, the direction alternating (% of its size)
  const DRIFT = { '': [-2.2, 1.2], pool: [2.4, -1.4], lane: [-2.5, -0.6], dough: [2.2, 1.4], abbey: [-2.5, -1] };

  const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
  const idle = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 1500 }) : setTimeout(r, 200)));
  const conn = navigator.connection || {};
  const saveData = !!conn.saveData;
  const wide = matchMedia('(min-width: 48em)');

  Film.ready(() => {
    const hero = $('.hero');
    const stage = hero && $('.hero-stage', hero);
    const film = stage && $('[data-film]', stage);
    const header = $('.site-header');
    const bar = $('.concept');

    /* ---------- Pause: the film, every drifting picture, for the visit ---------- */
    const why = new Set();   // what holds the film: user, tab, view
    if (store.get(PAUSE_KEY)) why.add('user');
    if (document.hidden) why.add('tab');
    const buttons = $$('.film-play, .film-pause');
    let photoMode = true;
    let onHold = noop;
    // from the opening to the header: 'film' while the film fills the screen, 'move' while
    // it recedes, 'rest' once the print lies still on the paper
    const shared = { phase: 'film' };

    const label = () => {
      const paused = why.has('user');
      root.classList.toggle('is-paused', paused);
      for (const b of buttons) {
        const d = b.dataset;
        const text = paused ? (photoMode ? d.playPhoto : d.playLabel) : (photoMode ? d.pausePhoto : d.pauseLabel);
        b.setAttribute('aria-label', text);
        if (b.classList.contains('film-play')) b.textContent = paused ? d.play : d.pause;
      }
    };
    const hold = (reason, yes) => {
      if (yes) why.add(reason); else why.delete(reason);
      label();
      onHold();
    };
    for (const b of buttons) {
      b.addEventListener('click', () => {
        const paused = !why.has('user');
        store.set(PAUSE_KEY, paused);
        hold('user', paused);
      });
    }
    document.addEventListener('visibilitychange', () => hold('tab', document.hidden));

    if (film) opening();
    pagePieces();
    label();
    // the head's failsafe drops html.motion unless this is set within 3 s of the parse
    Film.opened = true;

    /* ======================================================================
       1 to 3. The opening
       ====================================================================== */
    function opening() {
      const frame = $('.film-frame', film);
      const reelStage = $('.film-stage', film);
      const slot = $('.film-slot', film);
      const caption = $('.film-caption', film);
      const caps = $$('.film-cap:not(.film-cap-reel)', film);
      const reelCap = $('.film-cap-reel', film);
      const ui = $('.film-ui', stage);
      const scrim = $('.film-scrim', film);
      const where = $('.film-where', stage);
      const time = $('.film-time-in', stage);
      const h1 = $('h1', stage);
      const text = $('.hero-text', stage);
      const lede = text && $('.lede', text);
      const line = text && $('.reserve-line', text);
      const card = $('.overture', hero);
      const reel = [...($('template', film) || { content: { children: [] } }).content.children];
      const places = caps.map((c) => (($('.caption-place', c) || {}).textContent || '').replace(/\.$/, ''));

      /* 1. Title card ------------------------------------------------------- */
      const t0 = performance.now();
      let onLifted = null;
      const liftedP = new Promise((r) => { onLifted = r; });
      const open = () => { root.classList.add('is-open'); onLifted(); };
      // the subtitle, the cue and the controls wait for a picture to stand on: the first
      // photograph decoded, or the film playing (css/film.css: .film-ui.is-lit)
      const firstShot = $('.film-shot', reelStage);
      const decoded = firstShot ? firstShot.decode().catch(noop) : Promise.resolve();
      const lit = () => { if (ui) ui.classList.add('is-lit'); };
      decoded.then(lit);
      if (card && root.classList.contains('overture')) {
        let lifted = false;
        // the card plays once its wordmark is there. Without it by 1.5 s the card stays
        // bare paper, never half set, and lifts as soon as the picture beneath is ready.
        const mark = $('.overture-mark', card);
        const inner = $('.overture-in', card);
        const markReady = new Promise((r) => {
          if (!mark || mark.complete) r();
          else { mark.addEventListener('load', r, { once: true }); mark.addEventListener('error', r, { once: true }); }
          setTimeout(r, Math.max(0, 1500 - (performance.now() - t0)));
        }).then(() => {
          if (mark && !(mark.complete && mark.naturalWidth)) return 0;
          inner.classList.add('is-ready');
          return 1700;
        });
        // at the latest just before the CSS failsafe takes the card, 4.5 s into its own clock
        const failsafe = card.getAnimations ? card.getAnimations().find((a) => a.animationName === 'overture-gone') : null;
        const left = () => (failsafe && failsafe.currentTime != null ? 4400 - failsafe.currentTime : 3200);
        const lift = (quick) => {
          if (lifted) return;
          lifted = true;
          card.classList.add('is-lifting');
          if (quick) card.classList.add('is-quick');
          open();
          setTimeout(() => {
            root.classList.remove('overture');
            card.hidden = true;
          }, quick ? 700 : 1600);
          for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) removeEventListener(e, quickLift, true);
        };
        const quickLift = () => lift(true);
        for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, quickLift, { capture: true, passive: true });
        markReady.then((hold) => {
          const atLeast = new Promise((r) => setTimeout(r, hold));
          const atMost = new Promise((r) => setTimeout(r, Math.max(0, left())));
          return Promise.race([Promise.all([atLeast, decoded]), atMost]);
        }).then(() => lift(false));
      } else {
        root.classList.remove('overture');
        if (card) card.hidden = true;
        requestAnimationFrame(open);
      }

      /* 2. The film ---------------------------------------------------------- */
      const shots = [$('.film-shot', reelStage)];
      const ready = [Promise.resolve(shots[0])];
      const broken = [];
      let clock = 0;           // s of film time: stands still while the film is held
      let live = [{ k: 0, born: -DISSOLVE }];
      let nextAt = HOLD;       // when the next photograph starts to dissolve in
      let layer = 2;
      let reelOn = false;      // the photographs run as a film
      let video = null;
      let videoOn = false;

      const prepare = (k) => ready[k] || (ready[k] = new Promise((done) => {
        const img = reelStage.appendChild(reel[k - 1].cloneNode());
        img.decode().then(() => done(shots[k] = img), () => { img.remove(); broken[k] = true; done(null); });
      }));

      const showCap = (k) => {
        caps.forEach((c, n) => { c.hidden = n !== k; });
        if (reelCap) reelCap.hidden = true;
        if (where) where.textContent = places[k] || '';
      };

      const nextIndex = (k) => {
        for (let n = 1; n <= 5; n++) { const c = (k + n) % 5; if (!broken[c]) return c; }
        return k;
      };

      const startReel = () => {
        if (reelOn) return;
        reelOn = true;
        photoMode = true;
        label();
        // the second photograph after load, the others one at a time as each starts
        loaded.then(idle).then(() => prepare(1));
      };

      const drawShot = (s, age, push) => {
        const img = shots[s.k];
        if (!img) return;
        const u = clamp(age / LIFE);
        const [dx, dy] = DRIFT[img.dataset.shot || ''] || DRIFT[''];
        img.style.opacity = s.k === live[0].k && live.length === 1 ? '1' : clamp(age / DISSOLVE).toFixed(3);
        img.style.transform = push
          ? `scale(${(1 + 0.09 * ease.out(clamp(clock / 26))).toFixed(4)})`
          : `translate3d(${(dx * u).toFixed(3)}%, ${(dy * u).toFixed(3)}%, 0) scale(${(1.04 + 0.12 * u).toFixed(4)})`;
      };

      const tickReel = () => {
        if (!reelOn) {
          // large screens, until the film plays: the first photograph in a slow push
          if (!videoOn) drawShot(live[0], 0, true);
          return;
        }
        // the next photograph starts when it is due and decoded
        const cur = live[live.length - 1];
        if (clock >= nextAt) {
          const k = nextIndex(cur.k);
          if (k !== cur.k && shots[k]) {
            const img = shots[k];
            img.classList.add('is-next');
            img.style.zIndex = String(++layer);
            live.push({ k, born: clock });
            nextAt = clock + DISSOLVE + HOLD;
            showCap(k);
            prepare(nextIndex(k)).catch(noop);
          } else if (!ready[k]) prepare(k);
        }
        for (const s of live) drawShot(s, clock - s.born, false);
        // a photograph leaves once the next one is whole
        while (live.length > 1 && clock - live[1].born >= DISSOLVE) {
          const gone = live.shift();
          const img = shots[gone.k];
          img.classList.remove('is-current', 'is-next');
          img.style.opacity = '';
          live[0] && shots[live[0].k].classList.replace('is-next', 'is-current');
        }
        if (time) {
          const top = live[live.length - 1];
          time.style.transform = `scaleX(${clamp((clock - top.born) / (DISSOLVE + HOLD)).toFixed(4)})`;
        }
      };

      // The film itself: large screens, no Save-Data, H.264. The browser's guess at the connection only rules out 2g:
      // it reads "3g" on many good lines, so the film is tried and the stall watch below falls back to the photographs.
      const canFilm = () => wide.matches && !saveData && !/(^|-)2g$/.test(conn.effectiveType || '')
        && !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.42E01E"');

      let stall = 0;
      let fading = false;
      const giveUp = () => {
        clearTimeout(stall);
        if (video) { video.removeAttribute('src'); video.load(); video.remove(); }
        video = null;
        videoOn = false;
        showCap(live[live.length - 1].k);
        startReel();
      };
      const arm = () => { clearTimeout(stall); stall = setTimeout(giveUp, 6000); };

      const startVideo = () => {
        const v = (video = document.createElement('video'));
        v.className = 'film-video';
        v.muted = true;
        v.defaultMuted = true;
        v.playsInline = true;
        v.loop = true;
        v.preload = 'auto';
        v.disablePictureInPicture = true;
        for (const a of ['muted', 'playsinline', 'loop']) v.setAttribute(a, '');
        v.setAttribute('aria-hidden', 'true');
        v.setAttribute('tabindex', '-1');
        v.src = `${FILM_URL}#t=${START}`;
        v.addEventListener('playing', () => {
          clearTimeout(stall);
          lit();
          if (!videoOn) {
            videoOn = true;
            photoMode = false;
            label();
            caps.forEach((c) => { c.hidden = true; });
            if (reelCap) reelCap.hidden = false;
            if (where) where.textContent = '';
          }
          if (!fading) v.classList.add('is-on');
        });
        v.addEventListener('waiting', () => { if (!why.size) arm(); });
        v.addEventListener('error', giveUp);
        v.addEventListener('seeked', () => { fading = false; });
        reelStage.append(v);
        play();
      };

      const play = () => {
        if (!video) return;
        if (why.size) { clearTimeout(stall); video.pause(); return; }
        if (!videoOn) arm();
        const pr = video.play();
        if (pr) pr.catch((err) => { if (err && err.name === 'NotAllowedError') giveUp(); });
      };

      const tickVideo = () => {
        if (!video || !videoOn) return;
        const t = video.currentTime;
        // the film never fades to black: before its end it dissolves to the photograph and back to its start
        if (!fading && t >= END - 1.6) { fading = true; video.classList.remove('is-on'); }
        if (fading && t >= END) video.currentTime = START;
        else if (t < START - 0.05 && !video.seeking) video.currentTime = START;
        if (time) time.style.transform = `scaleX(${clamp((t - START) / (END - START)).toFixed(4)})`;
      };

      onHold = () => {
        if (video) play();
      };

      // out of view, the film rests
      Film.inView(stage, (seen) => hold('view', !seen));

      Film.frame((st) => {
        if (!why.size) clock += st.dt / 1000;
        tickReel();
        tickVideo();
      });

      if (canFilm()) Promise.all([loaded, liftedP.then(() => new Promise((r) => setTimeout(r, 1400)))]).then(idle).then(startVideo);
      else startReel();
      showCap(0);
      label();

      /* 3. The film recedes into the print ------------------------------------ */
      if (h1) Film.split(h1);
      let geo = null;
      const measure = () => {
        const sr = stage.getBoundingClientRect();
        const r = slot.getBoundingClientRect();
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const m = parseFloat(getComputedStyle(slot).paddingTop) || 0;
        const tw = Math.max(1, r.width - 2 * m);
        const th = Math.max(1, r.height - 2 * m);
        const s = Math.max(tw / W, th / H);
        const L = r.left - sr.left + m;
        const T = r.top - sr.top + m;
        geo = {
          W, H, s,
          dx: L + tw / 2 - W / 2,
          dy: T + th / 2 - H / 2,
          // the print's edges on the screen; the edge with the longest way to go leads
          to: [T, W - L - tw, H - T - th, L],
          lead: [T / H, (W - L - tw) / W, (H - T - th) / H, L / W].map((f) => f > 0.25),
        };
        // where the stage cannot hold title, print and sentence (short screens), the rest
        // follows under it: the track leaves room for what runs past the stage's foot
        let foot = 0;
        for (const el of [film, h1, text]) if (el) foot = Math.max(foot, el.offsetTop + el.offsetHeight);
        const pad = parseFloat(getComputedStyle(stage).paddingBottom) || 0;
        hero.style.setProperty('--tail', Math.max(0, Math.ceil(foot + pad - stage.clientHeight)) + 'px');
      };

      const once = new Set();
      const arrive = (el, now) => {
        if (!el || once.has(el)) return;
        once.add(el);
        if (now) el.classList.add('is-now');
        el.classList.add('is-in');
      };
      let first = true;
      let lastT = -1;

      const progress = (p) => {
        if (!geo) measure();
        const t = ease.inOut(map(p, 0.08, 0.78));
        if (t !== lastT) {
          lastT = t;
          if (!t) { frame.style.transform = ''; frame.style.clipPath = ''; }
          else {
            // the picture shrinks and travels as one; its frame closes edge by edge, the
            // leading edge sooner, so the film clears the title as it goes
            const tl = ease.inOut(map(p, 0.08, 0.6));
            const c = mix(1, geo.s, t);
            const cx = geo.W / 2 + geo.dx * t;
            const cy = geo.H / 2 + geo.dy * t;
            const e = geo.to.map((d, i) => d * (geo.lead[i] ? tl : t));
            // screen edges to the frame's own coordinates, never outside the picture
            const top = Math.max(0, (e[0] - cy) / c + geo.H / 2);
            const right = Math.max(0, geo.W / 2 - (geo.W - e[1] - cx) / c);
            const bottom = Math.max(0, geo.H / 2 - (geo.H - e[2] - cy) / c);
            const left = Math.max(0, (e[3] - cx) / c + geo.W / 2);
            frame.style.transform = `translate3d(${(geo.dx * t).toFixed(2)}px, ${(geo.dy * t).toFixed(2)}px, 0) scale(${c.toFixed(5)})`;
            frame.style.clipPath = `inset(${top.toFixed(2)}px ${right.toFixed(2)}px ${bottom.toFixed(2)}px ${left.toFixed(2)}px)`;
          }
        }
        if (ui) ui.classList.toggle('is-gone', p > 0.2);
        // the header stands on the film, steps away while it recedes, returns on the paper
        shared.phase = p < 0.1 ? 'film' : p < 0.8 ? 'move' : 'rest';
        if (scrim) scrim.classList.toggle('is-top-off', shared.phase !== 'film');
        // each arrives once, at its own pace; a reload in mid-page shows them at once
        if (p >= 0.36) arrive(h1, first);
        if (p >= 0.5) arrive(lede, first);
        if (p >= 0.58) arrive(line, first);
        if (p >= 0.7) arrive(caption, first);
        first = false;
      };

      Film.scene(hero, { pin: true, progress, measure: () => { geo = null; measure(); } });
      // focus never lands on something hidden: on the paper, the film steps aside at once,
      // and where the stage runs past the screen, the page follows the focus
      stage.addEventListener('focusin', (e) => {
        if (ui && ui.contains(e.target)) return;
        for (const el of [h1, lede, line, caption]) if (el) arrive(el, true);
        const rest = hero.offsetTop + hero.offsetHeight - innerHeight;
        if (rest > scrollY + 2) scrollTo({ top: rest, behavior: 'instant' });
        const r = e.target.getBoundingClientRect();
        if (r.bottom > innerHeight - 16) scrollBy({ top: r.bottom - innerHeight + 32, behavior: 'instant' });
      });
      addEventListener('load', () => { geo = null; });
    }

    /* ======================================================================
       4. Page-wide pieces
       ====================================================================== */
    function pagePieces() {
      const state = Film.state;
      const pause = $('.film-pause');
      const rail = $('.film-rail');
      const railName = rail && $('.film-rail-name', rail);
      const chapters = rail ? (rail.dataset.chapters || '').split('|') : [];
      const railMq = matchMedia('(min-width: 80em)');   // where css/film.css shows the rail
      const reserve = header && $('.reserve', header);
      const summary = reserve && $('summary', reserve);
      const summaryWord = summary && $('span', summary);

      // chapters: the sections in order, by id where they have one
      const marks = [
        ['.hero', 0], ['.figures', 0], ['#the-houses', 1], ['#the-pool', 2], ['#the-table', 3],
        ['#chiusure', 4], ['#the-land', 5], ['#getting-here', 6], ['#reserve', 7],
      ].map(([s, n]) => ({ el: $(s), n })).filter((m) => m.el);

      let barH = 0;
      let headH = 0;
      let heroEnd = 0;
      let docH = 1;
      const measure = () => {
        barH = bar ? bar.offsetHeight : 0;
        const open = reserve && reserve.open;
        if (!open && header) headH = header.offsetHeight;
        root.style.setProperty('--bar', barH + 'px');
        root.style.setProperty('--head', headH + 'px');
        const hero = $('.hero');
        heroEnd = hero ? hero.offsetTop + hero.offsetHeight - state.vh : 0;
        // innerHeight, not state.vh: on resize this runs before the core has measured again
        docH = Math.max(1, root.scrollHeight - innerHeight);
        for (const m of marks) m.top = m.el.getBoundingClientRect().top + scrollY;
      };
      measure();
      addEventListener('resize', measure);
      addEventListener('load', measure);
      new ResizeObserver(measure).observe(document.body);

      // the header: white on the film, away while the film recedes, ink on the paper;
      // after the opening it leaves on scrolling down and returns on scrolling up
      let lastY = scrollY;
      let travel = 0;
      let away = false;
      let white = true;     // white words on the film
      let jumped = 0;       // a jump by an in-page link is not a scroll down
      let chapter = -1;
      const heroScene = $('.hero');
      const jump = () => { jumped = performance.now(); away = false; };
      addEventListener('hashchange', jump);
      document.addEventListener('click', (e) => {
        const a = e.target instanceof Element && e.target.closest('a[href^="#"]');
        if (a) jump();
      });

      Film.frame((st) => {
        // never past the end: a pull past it springs back, and that is not a scroll up
        const y = Math.min(st.y, docH);
        const p = heroScene ? parseFloat(heroScene.style.getPropertyValue('--p')) || 0 : 1;
        const inOpening = y < heroEnd + 2;
        const open = reserve && reserve.open;
        if (header) {
          const off = Math.max(0, barH - y);
          header.style.setProperty('--bar-off', off + 'px');
          const phase = inOpening ? shared.phase : 'page';
          const aside = phase === 'move' && !open;
          // the words change colour only while the header is away: white for the film,
          // ink for the paper, by the half of the move nearer to each
          if (phase === 'film' || (aside && p < 0.45)) white = true;
          else white = false;
          header.classList.toggle('is-film', white && !open);
          header.classList.toggle('is-aside', aside);
          header.classList.toggle('is-solid', phase === 'page' || !!open);
          const dy = y - lastY;
          travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
          if (performance.now() - jumped < 1000) travel = 0;
          // on phones the print at rest fills the screen: past it the header goes with the scroll
          if (y < heroEnd + (wide.matches ? st.vh * 0.25 : 2) || open || header.contains(document.activeElement)) away = false;
          else if (travel > 24) away = true;
          else if (travel < -24) away = false;
          header.classList.toggle('is-away', away);
        }
        lastY = y;

        // on phones it comes and goes with the header, so it never stands on a line being read;
        // while the visitor has paused, it stays to play again
        if (pause) pause.classList.toggle('is-shown', (!inOpening || p > 0.7) && (!away || wide.matches || why.has('user')));

        if (rail && railMq.matches) {
          rail.style.setProperty('--page-p', clamp(y / docH).toFixed(4));
          rail.classList.toggle('is-on', !inOpening || p > 0.8);
          let n = 0;
          for (const m of marks) if (m.top <= y + st.vh * 0.5) n = m.n;
          if (n !== chapter) {
            const firstTime = chapter < 0;
            chapter = n;
            if (firstTime) railName.textContent = chapters[n] || '';
            else {
              railName.classList.add('is-changing');
              setTimeout(() => { railName.textContent = chapters[chapter] || ''; railName.classList.remove('is-changing'); }, 450);
            }
          }
        }
      });

      if (reserve) reserve.addEventListener('toggle', () => { if (!reserve.open) measure(); });

      // each section's pictures are fetched a screen and a half ahead, so that a scene
      // reached at reading pace or by a jump never opens on an empty frame
      for (const sec of $$('main > section')) {
        const lazy = $$('img[loading="lazy"]', sec);
        if (lazy.length) Film.inView(sec, (seen) => { if (seen) for (const img of lazy) img.loading = 'eager'; }, '0px 0px 150% 0px');
      }
      // and once the page has loaded and is idle, the rest are fetched one at a time in
      // the order of the page, so that on a slow line they are there before the visitor
      // is (not with Save-Data or on 2g). The scenes have set their sizes by then.
      if (!saveData && !/(^|-)2g$/.test(conn.effectiveType || '')) {
        loaded.then(idle).then(async () => {
          for (const img of $$('main img[loading="lazy"]')) {
            if (img.complete) continue;
            img.loading = 'eager';
            await new Promise((r) => {
              img.addEventListener('load', r, { once: true });
              img.addEventListener('error', r, { once: true });
              setTimeout(r, 8000);
            });
          }
        });
      }

      /* cursor ring and magnetic Reserve: fine pointers only */
      if (!Film.fine) return;
      const ring = $('.film-ring');
      const mouse = { x: -100, y: -100, seen: false };
      const at = { x: -100, y: -100 };
      addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        if (!mouse.seen) { mouse.seen = true; at.x = mouse.x; at.y = mouse.y; if (ring) ring.classList.add('is-on'); }
        if (summaryWord) {
          const r = summary.getBoundingClientRect();
          const dx = mouse.x - (r.left + r.right) / 2;
          const dy = mouse.y - (r.top + r.bottom) / 2;
          const d = Math.hypot(dx, dy);
          const reach = 80;     // 5rem
          const k = d < reach ? 1 - ease.smooth(map(d, reach * 0.55, reach)) : 0;
          const pull = Math.min(8, d * 0.25) * k;   // at most 0.5rem
          summaryWord.style.transform = k ? `translate(${((dx / (d || 1)) * pull).toFixed(2)}px, ${((dy / (d || 1)) * pull).toFixed(2)}px)` : '';
        }
      }, { passive: true });
      // it leaves with the pointer (and Reserve lets go of it), and over the film's own
      // controls it gives way to them
      const gone = () => {
        if (ring) ring.classList.remove('is-on');
        if (summaryWord) summaryWord.style.transform = '';
        mouse.seen = false;
      };
      document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) gone(); });
      document.documentElement.addEventListener('mouseleave', gone);
      addEventListener('blur', gone);
      document.addEventListener('pointerover', (e) => {
        if (!ring || !(e.target instanceof Element)) return;
        ring.classList.toggle('is-link', !!e.target.closest('a, button, summary, label, [role="button"]'));
        ring.classList.toggle('is-off', !!e.target.closest('.film-controls, .film-pause'));
      });
      if (ring) {
        Film.frame((st) => {
          if (!mouse.seen) return;
          const k = 1 - (1 - 0.2) ** (st.dt / 16.667);
          at.x += (mouse.x - at.x) * k;
          at.y += (mouse.y - at.y) * k;
          // the translate property, not transform: over a link the ring grows by its scale
          // property (css/film.css), and a transform would be scaled with it, so the ring
          // would stand at 1.8 times the pointer's place
          ring.style.translate = `${at.x.toFixed(1)}px ${at.y.toFixed(1)}px`;
        });
      }
    }
  });
})();


/* ==========================================================================
   Scene: Three figures
   ========================================================================== */
/* Borgo Santo · concept · scene 5.1: three figures
   From 48em a pinned triptych (css/film.css). The rail holds the first
   panel, travels to the second over p 0.06 to 0.40, holds it, and travels to the
   third over 0.60 to 0.94: two camera moves, each smooth, with a rest between.
   Every numeral stands finished from the moment its panel enters, and rolls once
   like an odometer (1.6 s, expo, 150 ms a digit) when its panel arrives at the
   centre: each column turns from its own digit back to it. Below 48em it rolls as
   it enters. The slate and the heading are set as the stage comes up into the view,
   so the frame is composed before it pins. The real number stays in the text. */
Film.part('figures', () => {
  'use strict';

  const section = document.querySelector('.figures[data-scene="figures"]');
  if (!section || !Film.on) return;

  const { clamp, map, ease } = Film;
  const stage = section.querySelector('.figures-stage');
  const panels = [...section.querySelectorAll('.figure')];
  const wide = matchMedia('(min-width: 48em)');
  section.classList.add('is-film');

  /* 1. Odometers over the real numbers */
  panels.forEach((panel) => {
    const num = panel.querySelector('.figure-number');
    const value = num && num.textContent.trim();
    if (!/^\d+$/.test(value || '')) { panel.classList.add('is-rolled'); return; }
    const real = document.createElement('span');
    real.className = 'odo-real';
    real.textContent = value;
    const odo = document.createElement('span');
    odo.className = 'odo';
    odo.setAttribute('aria-hidden', 'true');
    const digits = value.split('');
    digits.forEach((d, i) => {
      const col = odo.appendChild(document.createElement('span'));
      col.className = 'odo-col';
      const sizer = col.appendChild(document.createElement('span'));
      sizer.className = 'odo-sizer';
      sizer.textContent = d;
      const strip = col.appendChild(document.createElement('span'));
      strip.className = 'odo-strip';
      // from its own digit round to it again: the ones turn twice, the others once
      const cells = [Number(d)];
      for (let t = digits.length - 1 - i === 0 ? 2 : 1; t > 0; t--) for (let k = 1; k <= 10; k++) cells.push((Number(d) + k) % 10);
      cells.forEach((c) => { strip.appendChild(document.createElement('span')).textContent = c; });
      strip.style.setProperty('--n', cells.length - 1);
      strip.style.setProperty('--k', i);
    });
    num.replaceChildren(real, odo);
  });

  const roll = (panel) => panel.classList.add('is-rolled');

  /* 2. The slate: 1 / 3 and three ticks (aria-hidden: the list says it all) */
  const slate = document.createElement('div');
  slate.className = 'fig-slate';
  slate.setAttribute('aria-hidden', 'true');
  slate.innerHTML = '<span class="fig-count"><span class="fig-now">1</span><span>/</span><span>3</span></span><span class="fig-ticks"><i></i><i></i><i></i></span>';
  stage.append(slate);
  const now = slate.querySelector('.fig-now');
  const ticks = [...slate.querySelectorAll('.fig-ticks i')];
  let shown = 1;

  /* 3. The rail */
  const rail = (p) => {
    if (p < 0.5) return ease.smooth(map(p, 0.06, 0.40));
    return 1 + ease.smooth(map(p, 0.60, 0.94));
  };

  let top = 0;
  let lastT = -1;
  const here = panels.map(() => false);

  const scene = Film.scene(section, {
    pin: true,
    measure: (el, state) => {
      section.style.setProperty('--fw', state.vw + 'px');
      top = el.getBoundingClientRect().top + scrollY;
      lastT = -1;
    },
    progress: (p, el, state) => {
      if (!wide.matches) return;
      const t = rail(p);
      if (Math.abs(t - lastT) < 0.0002) return;
      lastT = t;
      stage.style.setProperty('--t', t.toFixed(4));
      panels.forEach((panel, i) => {
        const o = i - t;
        const d = Math.abs(o);
        panel.style.setProperty('--o', o.toFixed(4));
        panel.style.setProperty('--d', Math.min(1, d).toFixed(3));
        ticks[i].style.setProperty('--f', clamp(1 - d).toFixed(3));
        // the first panel is at the centre as soon as the stage nears the top
        const centred = i === 0 ? d < 0.12 && state.y > top - state.vh * 0.05 : d < 0.15;
        if (centred) roll(panel);
        if (!here[i] && d < 0.3 && (i > 0 || state.y > top - state.vh * 0.85)) { here[i] = true; panel.classList.add('is-here'); }
        else if (here[i] && (d > 0.62 || (i === 0 && state.y < top - state.vh * 0.95))) { here[i] = false; panel.classList.remove('is-here'); }
      });
      const n = Math.round(t) + 1;
      if (n !== shown) {
        shown = n;
        now.textContent = n;
        now.animate([{ opacity: 0, transform: 'translateY(0.7em)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: 'cubic-bezier(0.19, 1, 0.22, 1)' });
      }
    },
  });

  // before the stage is pinned, p stays 0: the first panel still has to be told
  Film.frame((state) => {
    if (!wide.matches || !scene) return;
    const on = state.y > top - state.vh * 0.85 && state.y < top + scene.h - state.vh * 0.4;
    section.classList.toggle('is-on', on);
    if (scene.p === 0) {
      const near = state.y > top - state.vh * 0.85;
      if (near !== here[0]) { here[0] = near; panels[0].classList.toggle('is-here', near); }
      if (state.y > top - state.vh * 0.05) roll(panels[0]);
    }
  });

  /* 4. Below 48em: no pin; each panel rolls and draws as it enters */
  const narrow = new IntersectionObserver((entries) => {
    if (wide.matches) return;
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-here');
      roll(e.target);
      narrow.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -22% 0px' });
  panels.forEach((panel) => narrow.observe(panel));

  // from phone to desktop width and back: the rail starts where the page is
  wide.addEventListener('change', () => {
    lastT = -1;
    panels.forEach((panel, i) => { here[i] = false; });
    if (!wide.matches) {
      stage.style.removeProperty('--t');
      panels.forEach((panel) => { panel.classList.add('is-here'); ['--o', '--d'].forEach((v) => panel.style.removeProperty(v)); });
    }
    Film.measure();
  });
});


/* ==========================================================================
   Scene: The houses
   ========================================================================== */
/* Borgo Santo · concept · scene 5.2: the houses
   The heading in word masks, "le case" drifting behind the pair, the two prints at
   two speeds (css/film.css), and the twelve names as a cast list: hairlines
   draw and names rise in turn, 60 ms apart. On fine pointers a matted print of the
   house under the pointer follows it with a glide and tilts with its speed (at most
   4 degrees), always in the label's column beside the names, never over them, the
   label or the header. Each row names its photograph (data-print). */
Film.part('houses', () => {
  'use strict';

  const section = document.querySelector('#the-houses[data-scene="houses"]');
  if (!section || !Film.on) return;

  const { clamp, mix } = Film;
  const pair = section.querySelector('.pair');
  const names = section.querySelector('.names');
  const rows = names ? [...names.querySelectorAll('li')] : [];

  /* 1. The statement in word masks; the names in masks too */
  Film.split(section.querySelector('.title'));
  rows.forEach((li) => Film.split(li.querySelector('a')));

  /* 2. "le case", pale, behind the prints */
  if (pair) {
    const word = document.createElement('div');
    word.className = 'houses-word';
    word.lang = 'it';
    word.setAttribute('aria-hidden', 'true');
    word.textContent = 'le case';
    pair.prepend(word);
    Film.scene(pair);
  }

  /* The two pictures are fetched and decoded while the figures are still on screen,
     so that nothing is decoded in the middle of the cut */
  const pictures = [...section.querySelectorAll('.plate img')];
  // Caterina's 16:9 photograph fills a 4:5 frame; it drifts up to 1.12
  Film.sharp(section.querySelector('.plate-minor img'), 1.12);
  const decoded = new Map();
  const warm = () => {
    pictures.forEach((img) => {
      if (decoded.has(img)) return;
      if (img.loading === 'lazy') img.loading = 'eager';
      decoded.set(img, (img.decode ? img.decode() : Promise.resolve()).catch(() => {}));
    });
  };
  Film.inView(section, (inView) => { if (inView) warm(); }, '0px 0px 150% 0px');

  /* The statement rises as soon as it enters, so the pale word never waits alone */
  const title = section.querySelector('.title');
  if (title) {
    const seen = Film.inView(title, (inView) => { if (inView) { title.classList.add('is-in'); seen.disconnect(); } });
  }

  /* The wipe of each print, once its picture is decoded (data-reveal-by: the core's
     reveal leaves these frames to the scene). Its plate is watched, a little sooner
     than the core would. */
  section.querySelectorAll('.plate [data-reveal="wipe"]').forEach((frame) => { frame.dataset.revealBy = 'houses'; });
  const wipes = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const frame = e.target.querySelector('[data-reveal="wipe"]');
      const img = e.target.querySelector('img');
      warm();
      if (frame) (decoded.get(img) || Promise.resolve()).then(() => frame.classList.add('is-in'));
      wipes.unobserve(e.target);
    }
  }, { threshold: 0.01 });
  section.querySelectorAll('.plate').forEach((plate) => wipes.observe(plate));

  /* 3. The rows rise in turn: those that enter together are 60 ms apart */
  const io = new IntersectionObserver((entries) => {
    let k = 0;
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.style.setProperty('--d', `${k * 60}ms`);
      e.target.classList.add('is-in');
      io.unobserve(e.target);
      k += 1;
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
  rows.forEach((li) => io.observe(li));

  // keyboard focus shows a row at once
  names && names.addEventListener('focusin', (e) => {
    const li = e.target.closest('li');
    if (li && !li.classList.contains('is-in')) li.classList.add('is-in', 'is-now');
  });

  /* 4. The print that follows the pointer */
  if (!Film.fine || !names) return;

  /* Each row names its house's photograph on the hotel's CDN (data-print) and the
     part of it the mat shows (data-print-at). The files are asked at a width that
     the mat enlarges by no more than 1.25 times: the 16:9 files under /top/ are
     shorter than the 4:3 files under /gallery/, so they are asked wider. */
  const sharp = devicePixelRatio > 1.4;
  const srcOf = (path) => {
    const w = /\/top\//.test(path) ? (sharp ? 960 : 640) : (sharp ? 800 : 480);
    // a file the page holds at least as wide (Patrizia, Caterina), not a second one
    for (const img of document.images) {
      const at = /,w=(\d+)(\/storage\/.*)$/.exec(img.currentSrc || '');
      if (at && at[2] === path && +at[1] >= w) return img.currentSrc;
    }
    return `https://cdn.blastness.biz/cdn-cgi/image/format=auto,w=${w}${path}`;
  };

  const print = document.createElement('div');
  print.className = 'houses-print';
  print.setAttribute('aria-hidden', 'true');
  document.body.append(print);
  const shots = new Map();          // row: { im, ready }, ready says whether it decoded
  const shotOf = (li) => {
    if (!shots.has(li)) {
      const im = document.createElement('img');
      im.alt = '';
      im.decoding = 'async';
      im.style.objectPosition = li.dataset.printAt || '';
      im.src = srcOf(li.dataset.print);
      print.append(im);
      shots.set(li, { im, ready: im.decode().then(() => true, () => false) });
    }
    return shots.get(li);
  };
  // the photographs are asked for as the list comes near, so that none is awaited under the pointer
  const near = Film.inView(names, (inView) => {
    if (!size) fit();
    if (!inView || size.w < 160) return;
    rows.forEach((li) => { if (li.dataset.print) shotOf(li); });
    near.disconnect();
  }, '0px 0px 50% 0px');

  // a print shows only once its picture is decoded; a picture that fails shows nothing
  const show = (li) => {
    if (!li) { print.classList.remove('is-on'); return; }
    shotOf(li).ready.then((ok) => requestAnimationFrame(() => {
      if (current !== li) return;
      for (const [k, shot] of shots) shot.im.classList.toggle('is-on', ok && k === li);
      print.classList.toggle('is-on', ok);
    }));
  };

  // the print stands in the label's column, a gap short of the names, inside the margin
  const GAP = 40;
  const label = section.querySelector('#names-title');
  const header = document.querySelector('.site-header');
  let size = null;
  const fit = () => {
    const left = names.getBoundingClientRect().left;
    const edge = label ? label.getBoundingClientRect().left : 40;
    const w = Math.min(272, left - GAP - edge);
    print.style.width = Math.max(0, Math.round(w)) + 'px';
    print.style.height = Math.max(0, Math.round(w * 21 / 17)) + 'px';
    size = { w, h: w * 21 / 17, x: left - GAP - w };
  };
  let px = 0; let py = 0;           // the pointer, anywhere on the page
  let known = false;
  let x = 0; let y = 0; let tilt = 0;
  let current = null;
  let placed = false;

  // centred on the pointer, but never over the list's label or the header while it is shown
  const target = (state) => {
    const above = Math.max(16,
      label ? label.getBoundingClientRect().bottom + 24 : 0,
      header ? header.getBoundingClientRect().bottom + 16 : 0);
    return [size.x, Math.max(above, Math.min(py - size.h * 0.5, state.vh - size.h - 16))];
  };

  const pick = (li) => {
    if (!size) fit();
    // no room beside the names (a narrow window), or a row with no photograph: no print
    const row = li && size.w >= 160 && li.dataset.print ? li : null;
    if (row === current) return;
    current = row;
    show(row);
  };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    known = true;
  }, { passive: true });
  document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) known = false; });
  names.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    pick(e.target.closest('li'));
  });
  names.addEventListener('pointerleave', () => pick(null));
  // the page scrolls under a still pointer: ask again which row is under it
  const under = () => {
    if (!known) return;
    const el = document.elementFromPoint(px, py);
    pick(el && names.contains(el) ? el.closest('li') : null);
  };
  addEventListener('scroll', under, { passive: true });
  // a new window size: the print hides and is fitted again for the row under the pointer
  let settle = 0;
  addEventListener('resize', () => {
    size = null;
    placed = false;
    if (current) { current = null; show(null); }
    clearTimeout(settle);
    settle = setTimeout(under, 250);
  });

  Film.frame((state) => {
    if (!current && !print.classList.contains('is-on')) { placed = false; return; }
    if (!size) fit();
    const [tx, ty] = target(state);
    if (!placed) { x = tx; y = ty; placed = true; }
    const k = 1 - (1 - 0.11) ** (state.dt / 16.667);
    const dx = (tx - x) * k;
    x += dx;
    y += (ty - y) * k;
    tilt = mix(tilt, clamp(dx * 0.35, -4, 4), 0.1);
    print.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
  });
});


/* ==========================================================================
   Scene: The pool
   ========================================================================== */
/* Borgo Santo · concept · scene: the pool (brief 5.3)
   A window of 3:4 on paper opens until the photograph holds the whole screen, then a
   paper card rises with the caption, the credit and the link.

   With p the progress of the pinned track (Film.scene, damped):
     enter        the window wipes open upwards as the stage comes into view (1.8 s)
     0    to 0.10 paper and words; the picture in the window breathes
     0.10 to 0.62 the window opens to the whole screen (ease in-out) and covers the words;
                  the picture settles from 1.18 to 1 and pans from the cypress, held in the
                  window, to the whole view
     0.62 to 1    the picture holds the screen and pushes in to 1.06
     0.68         the card rises (it leaves again below 0.64)
     leaving      once the stage lets go, the card steps back and the picture closes from
                  its foot half again as fast as the page rises, a shutter going up, so the
                  table follows on clean paper with no strip of picture left behind

   Measuring happens on resize only; per frame the script writes one clip-path on the
   frame and one transform on the photograph. The photograph is laid out at its largest
   scale and only ever scaled down, so it is as sharp as its file at every position. */
Film.part('pool', () => {
  'use strict';

  const sec = document.getElementById('the-pool');
  if (!sec || !Film.on) return;
  const track = sec.querySelector('.pool-track');
  const stage = sec.querySelector('.pool-stage');
  const win = sec.querySelector('.pool-window');
  const frame = sec.querySelector('.plate-frame');
  const img = frame && frame.querySelector('img');
  const card = sec.querySelector('figcaption');
  const more = sec.querySelector('.head .more');
  if (!track || !stage || !win || !frame || !img || !card) return;

  const { clamp, map, mix, ease } = Film;
  const root = document.documentElement;

  const MAX = 1.18;              // scale of the picture in the closed window
  const PUSH = 0.06;             // the push once it holds the screen
  const OPEN = [0.10, 0.62];     // p over which the window opens
  const CARD_IN = 0.68;
  const CARD_OUT = 0.64;
  const ENTER_MS = 1800;         // the window's own entrance
  // where the cypress stands in the photograph (share of its width and height): the
  // closed window is centred on it, as far as the photograph allows
  const FOCUS = { x: 0.578, y: 0.69 };
  // where the whole view comes to rest: on a portrait screen, which shows only a slice
  // of the photograph, the slice with the cypress and the water; on a wide one, the centre
  const REST = { x: 0.56, y: 0.6 };
  const RATIO = (+img.getAttribute('width') || 16) / (+img.getAttribute('height') || 9);
  // the file is 1920 px wide: never shown wider than 1.25 times that, so a large
  // screen gets less of the push (and none past 2400 px)
  const LARGEST = 1.25 * (+img.getAttribute('width') || 1920);

  // The film layout. The link joins the caption on the card, so that the paper card
  // holds the caption, the credit and "Read about the pool".
  sec.classList.add('is-film');
  if (more) card.append(more);

  // The statement in word masks, the label rising
  const title = sec.querySelector('.title');
  const label = sec.querySelector('.section-label');
  if (title) { Film.split(title); title.dataset.reveal = 'words'; }
  if (label) label.dataset.reveal = 'rise';
  Film.reveal(sec);

  // geometry, in px, measured on resize
  const g = { W: 0, H: 0, wx: 0, wy: 0, ww: 0, wh: 0, cw: 0, ch: 0 };
  let p = 0;
  let enter = 0;         // 0 to 1, the window's entrance
  let enterStart = 0;
  let entered = false;
  let near = false;
  let breathT = 0;       // time of the breathing drift, s; stands still while paused
  let lastClip = '';
  let lastTf = '';
  let trackTop = 0;
  let trackH = 0;
  let onPic = false;
  let lastY = -1;
  let asked = 0;         // the widest sizes written so far, px

  const measure = () => {
    const tr = track.getBoundingClientRect();
    trackTop = tr.top + scrollY;
    trackH = tr.height;
    const sr = stage.getBoundingClientRect();
    const wr = win.getBoundingClientRect();
    g.W = sr.width;
    g.H = sr.height;
    g.wx = wr.left - sr.left;
    g.wy = wr.top - sr.top;
    g.ww = wr.width;
    g.wh = wr.height;
    // the photograph at scale 1 covers the stage
    g.cw = Math.max(g.W, g.H * RATIO);
    g.ch = g.cw / RATIO;
    // laid out at its largest scale, centred on the stage
    const iw = g.cw * MAX;
    const ih = g.ch * MAX;
    sec.style.setProperty('--pool-iw', iw.toFixed(2) + 'px');
    sec.style.setProperty('--pool-ih', ih.toFixed(2) + 'px');
    sec.style.setProperty('--pool-ix', ((g.W - iw) / 2).toFixed(2) + 'px');
    sec.style.setProperty('--pool-iy', ((g.H - ih) / 2).toFixed(2) + 'px');
    // ask for the file that fills that box at this screen's density (up to 1920w); only
    // ever larger, so a phone's bar that comes and goes does not fetch the picture again
    if (Math.ceil(iw) > asked) { asked = Math.ceil(iw); img.sizes = asked + 'px'; }
    lastClip = lastTf = '';
    render();
  };

  const px = (v) => (Math.abs(v) < 0.5 ? '0' : v.toFixed(2) + 'px');

  const render = () => {
    if (!g.W) return;
    const t = ease.inOut(map(p, OPEN[0], OPEN[1]));
    const push = ease.smooth(map(p, OPEN[1], 1));
    const e = ease.inOut(enter);

    // the window, from its place on the paper to the whole stage
    const L = mix(g.wx, 0, t);
    const T = mix(g.wy, 0, t);
    const R = mix(g.W - g.wx - g.ww, 0, t);
    const y = scrollY;
    const stageTop = y < trackTop ? trackTop - y : Math.min(0, trackTop + trackH - g.H - y);
    const lift = Math.max(0, -stageTop) * 0.5;
    const B = mix(g.H - g.wy - g.wh, 0, t) + lift;
    // entering, the window wipes open upwards from its foot
    const Te = mix(g.H - B, T, e);
    const clip = `inset(${px(Te)} ${px(R)} ${px(B)} ${px(L)})`;
    if (clip !== lastClip) { frame.style.clipPath = clip; lastClip = clip; }

    // the photograph: settles from MAX to 1, then pushes in; breathes a little while
    // it stands; settles a touch more while the window enters
    const breath = 0.5 - 0.5 * Math.cos((breathT / 22) * Math.PI * 2);
    let s = mix(MAX, 1, t) * (1 + PUSH * push) * (1 + 0.014 * breath) * (1 + 0.07 * (1 - e));
    s = Math.min(s, MAX, Math.max(1, LARGEST / g.cw));
    const w = g.cw * s;
    const h = g.ch * s;
    // the cypress in the middle of the closed window, panning to the centred view
    const ox0 = g.wx + g.ww / 2 - g.W / 2 - (FOCUS.x - 0.5) * w;
    const oy0 = g.wy + g.wh / 2 - g.H / 2 - (FOCUS.y - 0.5) * h;
    const ox1 = clamp(-(REST.x - 0.5) * w, (g.W - w) / 2, (w - g.W) / 2);
    const oy1 = clamp(-(REST.y - 0.5) * h, (g.H - h) / 2, (h - g.H) / 2);
    let ox = mix(ox0, ox1, t) + Math.sin((breathT / 31) * Math.PI * 2) * g.W * 0.004;
    let oy = mix(oy0, oy1, t);
    // never show an edge: the photograph always covers the open part of the window
    ox = clamp(ox, g.W - R - g.W / 2 - w / 2, L - g.W / 2 + w / 2);
    oy = clamp(oy, g.H - B - g.H / 2 - h / 2, Te - g.H / 2 + h / 2);
    const tf = `translate3d(${ox.toFixed(2)}px, ${oy.toFixed(2)}px, 0) scale(${(s / MAX).toFixed(5)})`;
    if (tf !== lastTf) { img.style.transform = tf; lastTf = tf; }

    sec.style.setProperty('--pool-t', t.toFixed(4));
    sec.classList.toggle('is-open', t > 0.98 && e > 0.98);

    // while the open picture lies behind the header, the header stands on the picture
    const pic = t > 0.97 && e > 0.9 && stageTop <= 0 && stageTop + g.H - lift > 80;
    if (pic !== onPic) { onPic = pic; if (Film.onPicture) Film.onPicture('pool', pic); }

    // the card
    const leaving = stageTop < -g.H * 0.06;
    if (p >= CARD_IN && e > 0.9 && !leaving && !sec.classList.contains('is-card')) sec.classList.add('is-card');
    else if ((p < CARD_OUT || leaving) && sec.classList.contains('is-card') && !card.contains(document.activeElement)) sec.classList.remove('is-card');
  };

  Film.scene(track, {
    pin: true,
    measure,
    progress: (v) => {
      p = v;
      // a reload in the middle of the scene: the window is already open
      if (!entered && v > 0) { entered = true; enter = 1; }
      render();
    },
    near: (n) => {
      near = n;
      if (!n && onPic) { onPic = false; if (Film.onPicture) Film.onPicture('pool', false); }
    },
  });

  // The picture is fetched and decoded while the houses are still on screen, so the
  // window never opens on an empty frame
  let ready = img.complete && img.naturalWidth > 0;
  let waiting = false;
  let warmed = false;
  const warm = () => {
    if (warmed) return;
    warmed = true;
    if (img.loading === 'lazy') img.loading = 'eager';
    const done = () => { ready = true; if (waiting) { waiting = false; enterStart = performance.now() + 150; } };
    (img.decode ? img.decode() : Promise.resolve()).then(done, done);
  };
  Film.inView(sec, (inView) => { if (inView) warm(); }, '0px 0px 250% 0px');

  // The window's entrance: once, as the stage comes up into the view, and not before
  // the picture is ready
  Film.inView(stage, (inView) => {
    if (!inView || entered) return;
    entered = true;
    if (ready) enterStart = performance.now() + 150;
    else { waiting = true; enterStart = Infinity; warm(); }
  }, '0px 0px -18% 0px');

  // one frame loop for the entrance and the breathing; it writes only when something moves
  Film.frame((st) => {
    if (!near) return;
    let moved = false;
    if (entered && enter < 1) {
      enter = clamp((st.now - enterStart) / ENTER_MS);
      moved = true;
    }
    if (!root.classList.contains('is-paused') && !document.hidden) {
      breathT += st.dt / 1000;
      moved = true;
    }
    // the shutter follows the page even while the breathing is paused
    if (st.y !== lastY) { lastY = st.y; moved = true; }
    if (moved) render();
  });

  // Keyboard: the link on the card can be reached at any point of the scene. If focus
  // arrives while the card is hidden, the scene moves on to where the card stands.
  card.addEventListener('focusin', () => {
    sec.classList.add('is-card');
    if (p >= CARD_IN) return;
    const r = track.getBoundingClientRect();
    const span = r.height - innerHeight;
    if (span > 0) scrollTo({ top: Math.round(scrollY + r.top + span * 0.8), behavior: 'instant' });
  });
  card.addEventListener('focusout', () => {
    requestAnimationFrame(() => { if (p < CARD_OUT && !card.contains(document.activeElement)) sec.classList.remove('is-card'); });
  });

});


/* ==========================================================================
   Scene: The table
   ========================================================================== */
/* Borgo Santo · concept · scene: the table (#the-table)
   The heading in word masks, the collage in depth (--p on [data-collage]) and the
   four places as rows that rise in turn while their hairlines draw. css/film.css */
(() => {
  'use strict';
  Film.part('table', () => {
    const section = document.getElementById('the-table');
    if (!section || !Film.on) return;
    section.classList.add('is-set');   // the hidden starting states in css wait for this

    // the statement and the names, in word masks
    const title = section.querySelector('.title');
    Film.split(title);
    section.querySelectorAll('.ledger-name').forEach((el) => Film.split(el));

    // the collage: --p drives both prints and the pale words, each at its own speed
    Film.scene(section.querySelector('[data-collage]'));

    // rows and the rule above them: those that enter together rise one after another
    const rows = [...section.querySelectorAll('[data-line], [data-row]')];
    const io = new IntersectionObserver((entries) => {
      const fresh = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      fresh.forEach((e, k) => {
        e.target.style.setProperty('--i', k);
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
    rows.forEach((el) => io.observe(el));

    // prints open when their figure enters (the figure, because the frame is clipped to
    // nothing), and only once the picture is decoded: a frame never opens on an empty mat.
    // The pictures are fetched while the scene is still three screens away.
    const pictures = [...section.querySelectorAll('[data-wipe] img')];
    // the bar's 16:9 photograph fills a 4:5 frame; it drifts up to 1.1
    Film.sharp(section.querySelector('.plate-minor [data-wipe] img'), 1.1);
    const warm = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      pictures.forEach((img) => { img.loading = 'eager'; });
      warm.disconnect();
    }, { rootMargin: '300% 0px 300% 0px' });
    warm.observe(section);
    section.querySelectorAll('[data-wipe]').forEach((frame) => {
      const img = frame.querySelector('img');
      const o = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        o.disconnect();
        const open = () => frame.classList.add('is-in');
        if (img && img.decode) img.decode().then(open, open); else open();
      }, { rootMargin: '0px 0px -14% 0px', threshold: 0.01 });
      o.observe(frame.parentElement);
    });

    // a link reached by keyboard shows its row at once
    section.addEventListener('focusin', (e) => {
      const row = e.target instanceof Element && e.target.closest('[data-row]');
      if (row) { row.classList.add('is-in', 'is-now'); io.unobserve(row); }   // even mid-rise: focus never lands on a fading link
    });

    Film.reveal(section);
  });
})();


/* ==========================================================================
   Scene: Chiusure at dusk, and the abbey
   ========================================================================== */
/* Borgo Santo · concept · scene 5.5 · Chiusure at dusk, and the abbey (owner: dusk)
   1. The page turns to ink while the section covers the middle of the screen, and the
      statement rises once the light has turned.
   2. The village print opens upwards beside its text (data-reveal in the markup).
   3. The abbey as a pan: a pinned stage, the photograph travelling from the hills on its
      left to the abbey on its right, settling from 1.06 to 1; then the card rises. */
Film.part('chiusure', () => {
  'use strict';

  const sec = document.getElementById('chiusure');
  if (!sec || !Film.on) return;
  // the starting states in css/film.css wait for this: without the script, the still layout
  sec.classList.add('is-set');

  const { clamp, map, mix, ease } = Film;
  const saveData = !!(navigator.connection && navigator.connection.saveData);

  /* 1. Dusk, and the statement. Dusk holds until the section has left the screen,
     so the abbey's card leaves on ink. */
  Film.theme(sec, 'dusk', { trail: 0.5 });
  const title = sec.querySelector('.dusk-statement');
  Film.split(title);

  let lit = false;
  const stopWatch = Film.frame((st) => {
    if (lit) return;
    const top = sec.getBoundingClientRect().top;
    // the theme turns when the section's top passes the middle; the words follow
    if (top < st.vh * 0.5) {
      lit = true;
      sec.classList.add('is-dusk');
      title.classList.add('is-in');
      stopWatch();
    }
  });

  /* 2. The village: a tall print, so its photograph is drawn wider than its frame */
  const village = sec.querySelector('.leaf-village img');
  const villageFrame = sec.querySelector('.leaf-village .plate-frame');
  if (village && !saveData && village.dataset.panelSrcset) village.srcset += ', ' + village.dataset.panelSrcset;

  /* 3. The abbey */
  const pan = sec.querySelector('.pan');
  const stage = sec.querySelector('.pan-stage');
  const frame = sec.querySelector('.pan-frame');
  const img = frame && frame.querySelector('img');
  if (!pan || !img) return;
  if (!saveData && img.dataset.panelSrcset) img.srcset += ', ' + img.dataset.panelSrcset;

  // Both photographs are fetched once the section is about two screens away, so neither
  // the print nor the pinned stage is ever an empty frame; the pan's photograph shows
  // once it is decoded.
  const warm = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    warm.disconnect();
    if (village) village.loading = 'eager';
    img.loading = 'eager';
    const show = () => frame.classList.add('is-ready');
    if (img.decode) img.decode().then(show, show); else show();
  }, { rootMargin: '0px 0px 200% 0px' });
  warm.observe(sec);

  // The abbey in the photograph, as shares of its width and height (1920 x 1080):
  // the long range of buildings runs from 0.52 to 0.815, the tower stands at 0.78.
  const ABBEY = { x0: 0.52, x1: 0.815, cx: 0.675, y0: 0.54, y1: 0.8 };
  const RATIO = 1080 / 1920;
  const g = { W: 0, H: 0, vw: 0, vh: 0, x1: 0, y: 0, panel: false, lift: 0 };
  let shown = false;

  let asked = 0;          // the widest sizes written so far, px
  const measure = (el, st) => {
    const vw = st.vw;
    // the stage's own height (100dvh, or 100svh where dvh is unknown): the abbey is
    // framed for the stage, which is not always innerHeight
    const vh = stage.clientHeight || st.vh;
    const left = sec.querySelector('.diptych').getBoundingClientRect().left;
    sec.style.setProperty('--dusk-vw', vw + 'px');
    sec.style.setProperty('--dusk-bleed', Math.round(left) + 'px');

    // landscape screens of 64em and wider hold the card beside the abbey; others stack
    const panel = vw < 1024 || vw / vh < 1.25;
    pan.classList.toggle('is-panel', panel);
    pan.classList.toggle('is-cardmode', !panel);

    // 160 % of the width on wide screens (the abbey waits at the right edge), never less
    // than the full height (on a phone that is about 385 % of the width: a long pan).
    // The source is 1920 px wide: never drawn larger than 1.25 times, so a large screen
    // pans less rather than show it soft.
    let W = Math.max(Math.min(vw * (panel ? 1 : 1.6), 1920 * 1.25), vh / RATIO);
    let H = W * RATIO;
    if (H < vh) { H = vh; W = H / RATIO; }
    W = Math.ceil(W);
    H = Math.ceil(H);
    sec.style.setProperty('--pan-w', W + 'px');
    sec.style.setProperty('--pan-h', H + 'px');
    // only ever larger: a bar that comes and goes must not make the browser fetch again
    if (W > asked) { asked = W; img.sizes = W + 'px'; }

    // vertically: keep the roadside poles under the lower edge where the picture allows
    const y = -Math.round(clamp(H * 0.905 - vh, 0, H - vh));

    // where the abbey comes to rest: right of the card on wide screens, centred on narrow ones
    let target;
    let cx = ABBEY.cx;
    if (panel) {
      // too wide for a narrow screen: frame the church and its tower
      cx = 0.69;
      target = vw * 0.5;
    } else {
      const card = stage.querySelector('.pan-card').getBoundingClientRect();
      const half = ((ABBEY.x1 - ABBEY.x0) * W) / 2;
      target = Math.max(vw * 0.6, card.right + vw * 0.04 + half);
      target = Math.min(target, vw - half - vw * 0.03);
    }
    const x1 = -clamp(cx * W - target, 0, W - vw);

    // on a stacked stage the photograph lifts so that the abbey stays above the card
    let lift = 0;
    if (panel) {
      const cardTop = vh - stage.querySelector('.pan-card').offsetHeight;
      const abbeyBottom = y + ABBEY.y1 * H;
      lift = clamp(abbeyBottom + vh * 0.03 - cardTop, 0, Math.max(0, H + y - 1));
      // but not so far that the abbey's top slips under the header
      lift = Math.min(lift, Math.max(0, y + ABBEY.y0 * H - 72));
    }
    sec.style.setProperty('--lift', Math.round(lift) + 'px');
    Object.assign(g, { W, H, vw, vh, x1, y, panel, lift });

    // the img's size changed: lay its frame out again before the next paint
    render(g.p == null ? 0 : g.p);
  };

  // a reduced-motion preference set during the visit: the photograph stands still at once
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const onStill = () => { if (still.matches) img.style.transform = ''; };
  if (still.addEventListener) still.addEventListener('change', onStill);

  const render = (p) => {
    g.p = p;
    if (still.matches) return;
    // the pan: from the left edge to the abbey, p 0.05 to 0.75, smooth at both ends
    const q = ease.smooth(map(p, 0.05, 0.75));
    const x = mix(0, g.x1, q);
    const s = mix(1.06, 1, ease.out(map(p, 0, 0.75)));
    // scale about the middle of the screen; the picture always covers the stage
    let tx = (g.vw / 2) * (1 - s) + s * x;
    let ty = (g.vh / 2) * (1 - s) + s * g.y;
    tx = Math.min(0, Math.max(g.vw - g.W * s, tx));
    ty = Math.min(0, Math.max(g.vh - g.H * s, ty));
    img.style.transform = s === 1
      ? `translate3d(${Math.round(tx)}px, ${Math.round(ty)}px, 0)`
      : `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(5)})`;

    // the card: up at 0.6, down again only well before it
    if (!shown && p >= 0.6) { shown = true; pan.classList.add('is-card'); }
    else if (shown && p < 0.5) { shown = false; pan.classList.remove('is-card'); }
  };

  Film.scene(pan, {
    pin: true,
    measure,
    progress: (p) => render(p),
  });

  // While the stage stands behind the header, the header is set as it is on the film;
  // once less of the picture than the header's height is left, it is paper again
  const header = document.querySelector('.site-header');
  let behind = false;
  Film.frame(() => {
    const r = stage.getBoundingClientRect();
    const on = r.top <= 1 && r.bottom > (header ? header.offsetHeight : 80);
    if (on === behind) return;
    behind = on;
    if (Film.onPicture) Film.onPicture('abbey', on);
  });

  // the village photograph fills a 4:5 frame: ask for the width it is drawn at
  if (village && villageFrame) {
    const fit = () => {
      const r = villageFrame.getBoundingClientRect();
      const drawn = Math.max(r.width, (r.height / 1080) * 1920);
      if (drawn) village.sizes = Math.ceil(drawn) + 'px';
    };
    fit();
    addEventListener('resize', fit);
  }
});


/* ==========================================================================
   Scene: The land
   ========================================================================== */
/* Borgo Santo · concept · scene: the land (#the-land)
   The statement read by scrolling, the collage in depth (--p on [data-collage]) and
   the seven numbered rows that rise in turn while their hairlines draw.
   css/film.css */
(() => {
  'use strict';
  Film.part('land', () => {
    const section = document.getElementById('the-land');
    if (!section || !Film.on) return;
    section.classList.add('is-set');   // the hidden starting states in css wait for this
    const { clamp, map, ease } = Film;

    /* 1. The statement, read by scrolling. Its words go from 22 % to full ink one
       after another while its middle crosses from 30 % below the middle of the
       screen to 12 % above it. From 64em the statement stays in view (sticky) while
       the intro rises beside it, and the reading stretches over that hold. The
       head is the scene, because a sticky title cannot be measured in place.
       The scene's damped --p gives the glide. */
    const head = section.querySelector('.head');
    const title = head.querySelector('.title');
    Film.split(title);
    const words = [...title.querySelectorAll('.w-in')];
    const sent = words.map(() => -1);
    const WAVE = 2.2;   // how many words are on their way at once
    let hold = 0;       // px of scrolling during which the statement stays in view
    let th = 0;         // the statement's height
    const read = Film.scene(head, {
      measure() {
        th = title.offsetHeight;
        hold = getComputedStyle(title).position === 'sticky' ? Math.max(0, head.offsetHeight - th) : 0;
      },
      progress(p, el, st) {
        const top = st.vh - p * (read.h + st.vh);   // the head's top in the screen, in px
        const below = top + th / 2 - st.vh / 2;     // the statement's middle, below the screen's middle, without the hold
        const r = map(below, st.vh * 0.3, -st.vh * 0.12 - hold * 0.8);
        const n = words.length;
        words.forEach((w, i) => {
          const t = clamp((r * (n + WAVE) - i) / WAVE);
          const o = Math.round((0.22 + 0.78 * ease.smooth(t)) * 1000) / 1000;
          if (o !== sent[i]) { sent[i] = o; w.style.opacity = o; }
        });
      },
    });

    /* 2. The collage, and the cyclists' block (only so that its print drifts while near) */
    Film.scene(section.querySelector('[data-collage]'));
    Film.scene(section.querySelector('.arranged'));

    /* 3. The subtitle in word masks */
    Film.split(section.querySelector('.subtitle'));

    /* 4. Rows and the rule above them: those that enter together rise one after another */
    const rows = [...section.querySelectorAll('[data-line], [data-row]')];
    const io = new IntersectionObserver((entries) => {
      const fresh = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      fresh.forEach((e, k) => {
        e.target.style.setProperty('--i', k);
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
    rows.forEach((el) => io.observe(el));

    // prints open when their figure enters (the figure, because the frame is clipped to
    // nothing), and only once the picture is decoded: a frame never opens on an empty mat.
    // The pictures are fetched while the scene is still three screens away.
    const pictures = [...section.querySelectorAll('[data-wipe] img')];
    // drawn wider than the HTML sizes (the cyclists in a 4:5 frame); drift 1.1
    pictures.forEach((img) => Film.sharp(img, 1.1));
    const warm = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      pictures.forEach((img) => { img.loading = 'eager'; });
      warm.disconnect();
    }, { rootMargin: '300% 0px 300% 0px' });
    warm.observe(section);
    section.querySelectorAll('[data-wipe]').forEach((frame) => {
      const img = frame.querySelector('img');
      const o = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        o.disconnect();
        const open = () => frame.classList.add('is-in');
        if (img && img.decode) img.decode().then(open, open); else open();
      }, { rootMargin: '0px 0px -14% 0px', threshold: 0.01 });
      o.observe(frame.parentElement);
    });

    section.addEventListener('focusin', (e) => {
      const row = e.target instanceof Element && e.target.closest('[data-row]');
      if (row) { row.classList.add('is-in', 'is-now'); io.unobserve(row); }   // even mid-rise: focus never lands on a fading link
    });

    Film.reveal(section);
  });
})();


/* ==========================================================================
   Scene: Getting here
   ========================================================================== */
/* Borgo Santo · concept · scene: getting here (#getting-here)
   The heading in word masks and the distances as rows that rise in turn while their
   hairlines and leaders draw. The hamlet from above opens slowly. css/film.css */
(() => {
  'use strict';
  Film.part('getting', () => {
    const section = document.getElementById('getting-here');
    if (!section || !Film.on) return;
    section.classList.add('is-set');   // the hidden starting states in css wait for this

    // the statement, in word masks
    Film.split(section.querySelector('.title'));

    // rows and the rule above them: those that enter together rise one after another
    const rows = [...section.querySelectorAll('[data-line], [data-row]')];
    const io = new IntersectionObserver((entries) => {
      const fresh = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      fresh.forEach((e, k) => {
        e.target.style.setProperty('--i', k);
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
    rows.forEach((el) => io.observe(el));

    // prints open when their figure enters (the figure, because the frame is clipped to
    // nothing), and only once the picture is decoded: a frame never opens on an empty mat.
    // The pictures are fetched while the scene is still three screens away.
    const pictures = [...section.querySelectorAll('[data-wipe] img')];
    // in the film the hamlet from above is drawn over seven columns in a square frame, so the
    // 4:3 picture is a third wider than the frame: a larger file than the still page's
    pictures.forEach((img) => { img.sizes = '(min-width: 105em) 76rem, (min-width: 64em) calc((100vw - 5rem) * 0.74), (min-width: 44em) calc((100vw - 5rem) * 0.5), 68vw'; });
    const warm = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      pictures.forEach((img) => { img.loading = 'eager'; });
      warm.disconnect();
    }, { rootMargin: '300% 0px 300% 0px' });
    warm.observe(section);
    section.querySelectorAll('[data-wipe]').forEach((frame) => {
      const img = frame.querySelector('img');
      const o = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        o.disconnect();
        const open = () => frame.classList.add('is-in');
        if (img && img.decode) img.decode().then(open, open); else open();
      }, { rootMargin: '0px 0px -14% 0px', threshold: 0.01 });
      o.observe(frame.parentElement);
    });

    // from 64em the address card is docked to the picture's edge, just above its caption
    // (css/film.css reads --cap); the scene's .is-near lets the picture drift
    const caption = section.querySelector('.plate-minor .caption');
    if (caption) new ResizeObserver(() => section.style.setProperty('--cap', caption.offsetHeight + 'px')).observe(caption);
    Film.scene(section);

    Film.reveal(section);
  });
})();


/* ==========================================================================
   Scene: The finale: Reserve and Accessibility
   ========================================================================== */
/* Borgo Santo · concept · scene: finale (brief 5.7). Owner: finale.
   The page turns to ink from Reserve to the end; the last shot opens and, on large
   screens, plays the film's last shot (the hills at dusk); the three choices rise as
   three enormous rows, and their rings are magnetic on fine pointers.
   Styles: css/film.css. */
Film.part('finale', () => {
  'use strict';

  const section = document.querySelector('#reserve[data-finale]');
  if (!section || !Film.on) return;
  // the last shot waits for this in css/film.css: without the script it is not shown
  section.classList.add('is-set');

  const root = document.documentElement;
  const { clamp } = Film;

  /* 1. Ink from Reserve to the end of the page, the credits included. Film.theme
     measures what it is given with getBoundingClientRect(): this stand-in starts at
     the top of Reserve and runs past the end of the document. The page turns a quarter
     screen early, after the last distance of Getting here; the band waits for the ink. */
  Film.theme({
    getBoundingClientRect() {
      const r = section.getBoundingClientRect();
      return { top: r.top, height: 1e7 };
    },
  }, 'dusk', { lead: 0.25 });

  /* 2. The three choices in word masks */
  section.querySelectorAll('.booking-mark').forEach((el) => Film.split(el));
  Film.reveal(section);

  /* 3. The last shot */
  const shot = section.querySelector('.finale-shot');
  const zoom = shot && shot.querySelector('.finale-shot-zoom');
  let shotNear = false;
  let shotSeen = false;

  if (shot) {
    // it covers the band and its overscan, settling from 1.24
    Film.sharp(shot.querySelector('.finale-shot-img'), 1.04);
    Film.scene(shot, {
      near: (near) => { shotNear = near; if (near) makeFilm(); sync(); },
      measure: (el, state) => { section.style.setProperty('--fvw', state.vw + 'px'); },
    });

    // It opens once, when its centre line is well inside the screen and the page has
    // been ink for 1.2 s (the colours take 1.4 s): the band never opens on a turning page.
    // Measured, not observed: a band clipped to its centre line never intersects.
    let inkSince = 0;
    let seenSince = 0;
    Film.frame((state) => {
      const r = shot.getBoundingClientRect();
      const seen = r.top + r.height / 2 < state.vh * 0.78 && r.bottom > 0;
      if (seen !== shotSeen) { shotSeen = seen; sync(); }
    });
    const stopOpen = Film.frame((state) => {
      const ink = root.dataset.theme === 'dusk';
      inkSince = ink ? inkSince || state.now : 0;
      seenSince = shotSeen ? seenSince || state.now : 0;
      if (!seenSince) return;
      // should the theme never turn, the band still opens after 2.5 s in view
      if ((inkSince && state.now - inkSince > 1200) || state.now - seenSince > 2500) {
        shot.classList.add('is-open');
        stopOpen();
      }
    });
  }

  /* The film's last shot: from 49.8 s (just after the cut to the hills) to 56.2 s
     (before it fades to black). It dissolves out over the photograph, returns to the
     start and dissolves in again. Large screens only, never with Save-Data or a slow
     connection. It is made when the band comes near and plays only once the whole shot
     has loaded; until then, and if it fails or stalls for 6 s, the photograph stays. */
  const SRC = 'https://cdn.blastness.biz/video/1447/BorgoSanto_home2.mp4';
  const START = 49.8;
  const END = 56.2;
  const conn = navigator.connection || {};
  const filmOk = !!zoom
    && matchMedia('(min-width: 48em)').matches
    && !conn.saveData
    && !/(^|-)2g$/.test(conn.effectiveType || '');
  let video = null;
  let failed = false;
  let looping = false;
  let stall = 0;
  let loaded = false;

  const fail = () => {
    failed = true;
    clearTimeout(stall);
    if (video) {
      video.classList.remove('is-playing');
      const v = video;
      video = null;
      setTimeout(() => { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }, 1700);
    }
  };
  const watch = () => { clearTimeout(stall); stall = setTimeout(fail, 6000); };

  const wanted = () => shotNear && shotSeen && !document.hidden && !root.classList.contains('is-paused');

  function sync() {
    if (!video) return;
    // it plays only once the whole shot is in, so it never stops on a frozen frame
    if (wanted() && loaded) {
      if (video.paused) { watch(); video.play().catch(() => {}); }
    } else {
      clearTimeout(stall);
      if (!video.paused) video.pause();
    }
  }

  function makeFilm() {
    if (video || failed || !filmOk) return;
    const v = (video = document.createElement('video'));
    v.className = 'finale-shot-video';
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('aria-hidden', 'true');
    v.setAttribute('tabindex', '-1');
    v.disablePictureInPicture = true;
    v.preload = 'auto';
    // Hold the film to its last shot. A seek asked for before the file is seekable there
    // lands at 0: try again as data arrives, at most 12 times, then keep the photograph.
    let tries = 0;
    const seekable = () => { const r = v.seekable; for (let i = 0; i < r.length; i++) if (r.start(i) <= START && r.end(i) > START + 1) return true; return false; };
    const hold = () => {
      if (v.seeking || v.currentTime >= START - 0.3) return;
      if (!seekable()) return;
      if (++tries > 12) { fail(); return; }
      v.currentTime = START;
    };
    // the shot is in when one buffered range holds it from start to end
    const whole = () => {
      if (loaded) return;
      const r = v.buffered;
      for (let i = 0; i < r.length; i++) {
        if (r.start(i) <= START + 0.1 && r.end(i) >= END) { loaded = true; sync(); return; }
      }
    };
    v.addEventListener('progress', () => { hold(); whole(); });
    v.addEventListener('canplaythrough', whole);
    v.addEventListener('durationchange', hold);
    v.addEventListener('loadedmetadata', hold);
    v.addEventListener('canplay', hold);
    // The film shows only once a frame of its last shot has really been drawn: never a
    // black or frozen frame over the photograph.
    const reveal = () => {
      if (looping || v.paused || v.currentTime < START - 0.3) return;
      const show = (now, meta) => {
        if (video === v && !looping && !v.paused && (!meta || meta.mediaTime >= START - 0.3)) v.classList.add('is-playing');
      };
      if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(show); else show();
    };
    v.addEventListener('playing', () => { clearTimeout(stall); reveal(); });
    v.addEventListener('waiting', () => { if (wanted()) watch(); });
    v.addEventListener('timeupdate', () => {
      // a seek made before the data arrives can be lost: hold the film to its last shot
      if (v.currentTime < START - 0.3) { hold(); return; }
      if (looping || v.currentTime < END) return;
      looping = true;
      v.classList.remove('is-playing');
      setTimeout(() => { if (video === v) v.currentTime = START; }, 1700);
    });
    v.addEventListener('seeked', () => {
      if (looping && v.currentTime <= START + 0.5) looping = false;
      reveal();
    });
    v.addEventListener('ended', () => { if (video === v) { looping = true; v.currentTime = START; v.play().catch(() => {}); } });
    v.addEventListener('error', fail);
    v.src = SRC + '#t=' + START;
    zoom.append(v);
    sync();
  }

  document.addEventListener('visibilitychange', sync);
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['class'] });

  /* 4. Magnetic rings (fine pointers): within 7rem a ring leans towards the pointer,
     at most 0.75rem, and glides back when it leaves. */
  if (Film.fine) {
    const rings = [...section.querySelectorAll('.booking-ring')].map((el) => ({ el, cx: 0, cy: 0, x: 0, y: 0, sx: null, sy: null }));
    let px = -1e5;
    let py = -1e5;
    let rem = 16;
    addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; }, { passive: true });
    root.addEventListener('mouseleave', () => { px = -1e5; py = -1e5; });

    Film.scene(section.querySelector('.booking-choices'), {
      damp: false,
      measure: (el, state) => {
        rem = parseFloat(getComputedStyle(root).fontSize) || 16;
        for (const r of rings) {
          const b = r.el.getBoundingClientRect();
          r.cx = b.left + b.width / 2 - r.x;
          r.cy = b.top + b.height / 2 - r.y + state.y;
        }
      },
    });

    Film.frame((state) => {
      const reach = 7 * rem;
      const most = 0.75 * rem;
      for (const r of rings) {
        const dx = px - r.cx;
        const dy = py - (r.cy - state.y);
        const d = Math.hypot(dx, dy);
        let tx = 0;
        let ty = 0;
        if (d < reach) {
          const k = (1 - d / reach) * 0.45;
          tx = clamp(dx * k, -most, most);
          ty = clamp(dy * k, -most, most);
        }
        const f = 1 - (1 - 0.12) ** (state.dt / 16.667);
        r.x += (tx - r.x) * f;
        r.y += (ty - r.y) * f;
        if (Math.abs(r.x) < 0.05 && Math.abs(tx) < 0.05) r.x = 0;
        if (Math.abs(r.y) < 0.05 && Math.abs(ty) < 0.05) r.y = 0;
        const sx = r.x.toFixed(2);
        const sy = r.y.toFixed(2);
        if (sx !== r.sx || sy !== r.sy) {
          r.sx = sx;
          r.sy = sy;
          r.el.style.setProperty('--mx', sx + 'px');
          r.el.style.setProperty('--my', sy + 'px');
        }
      }
    });
  }
  /* 5. Pause never stands on a word, a link or the wordmark: over the rows, the
     accessibility lines and the credits it rises (--pause-lift on <html>); wherever it
     would still cover something it ducks (.is-ducked) until its place is free for 0.6 s. */
  const pause = document.querySelector('.film-pause');
  const footer = document.querySelector('footer.site-footer');
  if (pause) {
    const access = document.getElementById('accessibility');
    const guarded = [
      ...section.querySelectorAll('.booking-mark, .booking-note, .booking-ring'),
      ...(access ? access.querySelectorAll('.section-label, p') : []),
      ...(footer ? footer.querySelectorAll('dt, dd, .colophon p, .credits-mark img') : []),
    ];
    const range = document.createRange();
    // the lines of text, not their boxes: a short line leaves the corner free
    const boxes = (el) => {
      if (el.tagName === 'IMG' || el.classList.contains('booking-ring')) return [el.getBoundingClientRect()];
      range.selectNodeContents(el);
      return range.getClientRects();
    };
    // every line of text (read once the scenes are set up), the controls, the wordmark
    let texts = null;
    let things = null;
    const mine = (el) => pause.contains(el) || !!el.closest('.houses-print, .film-ring, script, noscript');
    const meets = (r, z) => r.width > 0 && r.height > 0 && r.right > z[0] && r.left < z[2] && r.bottom > z[1] && r.top < z[3];
    // shown, and on top there (not under a stage, nor out of its mask)
    const seen = (el, r, z) => {
      let o = 1;
      for (let e = el; e && e !== root; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.visibility === 'hidden' || (o *= +cs.opacity) < 0.02) return false;
      }
      const top = document.elementsFromPoint((Math.max(r.left, z[0]) + Math.min(r.right, z[2])) / 2,
        (Math.max(r.top, z[1]) + Math.min(r.bottom, z[3])) / 2).find((e) => !pause.contains(e));
      return !!top && (el.contains(top) || top.contains(el));
    };
    const covers = (z) => {
      if (!texts) {
        texts = [];
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = walk.nextNode(); n; n = walk.nextNode()) if (n.data.trim() && !mine(n.parentElement)) texts.push(n);
        things = [...document.querySelectorAll('a, button, summary, input, select, .credits-mark img')].filter((el) => !mine(el));
      }
      for (const n of texts) {
        range.selectNodeContents(n);
        if (!meets(range.getBoundingClientRect(), z)) continue;
        for (const r of range.getClientRects()) if (meets(r, z) && seen(n.parentElement, r, z)) return true;
      }
      return things.some((el) => { const r = el.getBoundingClientRect(); return meets(r, z) && seen(el, r, z); });
    };
    const GAP = 12;
    let lift = 0;
    let lastY = -1;
    let lastT = 0;
    let ducked = false;
    let free = 0;
    Film.frame((state) => {
      // after a scroll, and every 0.25 s (words rise in place, the button slides)
      if (state.y === lastY && state.now - lastT < 250) return;
      lastY = state.y;
      lastT = state.now;
      const shown = pause.classList.contains('is-shown');
      const cs = getComputedStyle(pause);
      const lifts = cs.translate !== 'none';   // not on phones (under the header)
      const top = section.getBoundingClientRect().top;
      let want = 0;
      if (lifts && top < state.vh && shown) {
        const right = root.clientWidth - parseFloat(cs.right);
        const left = right - pause.offsetWidth;
        const bottom = state.vh - parseFloat(cs.bottom);
        const height = pause.offsetHeight;
        const most = state.vh * 0.45;
        // rise until nothing is covered, each time just above what was in the way
        for (let pass = 0; pass < 8; pass++) {
          const b = bottom - want;
          let hit = null;
          for (const el of guarded) {
            for (const r of boxes(el)) {
              if (meets(r, [left - GAP, b - height - GAP, right + GAP, b + GAP]) && (!hit || r.top < hit.top)) hit = r;
            }
          }
          if (!hit) break;
          want = bottom + GAP - hit.top;
        }
        if (want > most) want = 0;
      }
      want = Math.round(want);
      if (want !== lift) {
        lift = want;
        root.style.setProperty('--pause-lift', want + 'px');
      }
      // where it will stand after the lift and where it is on its way, 6 px round
      let duck = false;
      if (shown) {
        const r = pause.getBoundingClientRect();
        const x = parseFloat(cs.left);
        const y = parseFloat(cs.top) - (lifts ? lift : 0);
        duck = covers([Math.min(x, r.left) - 6, Math.min(y, r.top) - 6,
          Math.max(x + pause.offsetWidth, r.right) + 6, Math.max(y + pause.offsetHeight, r.bottom) + 6]);
      }
      if (duck) free = 0;
      else if (!free) free = state.now;
      const next = duck || (ducked && state.now - free < 600);
      if (next !== ducked) pause.classList.toggle('is-ducked', (ducked = next));
      if (ducked && !duck) lastT = state.now - 150;
    });
  }
});


/* ==========================================================================
   Scene: The credits (the footer)
   ========================================================================== */
/* Borgo Santo · concept · scene: credits (brief 5.7). Owner: finale.
   The footer as end credits. When it is shorter than the screen (and the browser has
   scroll-driven animations) it waits beneath the page: .is-under, styles in
   css/film.css. Its rows rise in turn as each is uncovered; the dusk theme
   that covers it is set by the finale scene in js/film.js. */
Film.part('credits', () => {
  'use strict';

  const footer = document.querySelector('footer.site-footer[data-credits]');
  if (!footer || !Film.on) return;
  // the rows wait for this in css/film.css: without the script they stand in place
  footer.classList.add('is-set');

  const { clamp } = Film;
  const canUnder = !!(window.CSS && CSS.supports('animation-timeline: view()'));
  const items = [...footer.querySelectorAll('[data-credit], .credits-mark')].map((el) => ({ el, off: 0, h: 0, done: false }));
  const geo = { top: 0, h: 0, under: false };

  const check = (state) => {
    if (items.every((it) => it.done)) return;
    const T = geo.top - state.y;                       // the footer's top on the screen
    const shown = clamp(state.vh - T, 0, geo.h);       // how much of it is uncovered
    const end = T + geo.h <= state.vh + 2;             // the page has reached its end
    for (const it of items) {
      if (it.done) continue;
      const hit = end || (geo.under
        ? shown > geo.h - it.off - it.h * 0.35         // under the page: as it is uncovered
        : T + it.off + it.h * 0.25 < state.vh * 0.9);  // in the flow: as it enters
      if (hit) { it.done = true; it.el.classList.add('is-in'); }
    }
  };
  Film.scene(footer, {
    damp: false,
    measure: (el, state) => {
      footer.classList.remove('is-under');
      const r = footer.getBoundingClientRect();
      geo.top = r.top + state.y;
      geo.h = r.height;
      for (const it of items) {
        const b = it.el.getBoundingClientRect();
        it.off = b.top - r.top;
        it.h = b.height;
      }
      geo.under = canUnder && geo.h <= state.vh;
      footer.classList.toggle('is-under', geo.under);
      check(state);
    },
    progress: (p, el, state) => check(state),
  });

  /* Under the page, the footer's links could take the focus while the page still
     covers them: show the whole footer first. */
  footer.addEventListener('focusin', () => {
    for (const it of items) { it.done = true; it.el.classList.add('is-in', 'is-now'); }
    if (!geo.under) return;
    const end = document.documentElement.scrollHeight - innerHeight;
    if (scrollY < end - 1) scrollTo({ top: end, behavior: 'instant' });
  });
});
