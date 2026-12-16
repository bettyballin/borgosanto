/* Borgo Santo · concept A · motion: large and slow, never busy. Runs only if the head set
   html.motion; moves transform, opacity and clip-path only. Without it the page still
   shows everything (css/style.css 25.6). */

(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const EASE_IN_OUT = 'cubic-bezier(0.65, 0, 0.35, 1)';
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const noop = () => {};
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  let on = false;
  let armed = false;

  /* 1. Entrances, once, at 15% in view, 90 ms apart in a section; a print waits up to
     1.5 s for its picture. Keep the list in step with css/style.css 25.3. */
  const targets = $$('.section-label, .names-block > .label, .title, .head > .intro, .figure, .names-block > .more, .ledger-row, .leaf-title, .leaf-body, .leaf-abbey > .leaf-text, .spread-text, .arranged > :not(.plate), .distances, .booking-choice, .access-body > *, .plate, .names');
  const pending = new Set(targets);

  const show = (el, now) => {
    pending.delete(el);
    io.unobserve(el);
    el.classList.add('is-in');
    if (now) el.classList.add('is-now');
    if (el.matches('.figure')) now || still.matches ? el.classList.add('is-counted') : roll(el);
  };

  const io = new IntersectionObserver((entries) => {
    const seen = new Map();
    for (const e of entries) {
      const el = e.target;
      if (!e.isIntersecting || e.intersectionRatio < 0.14) continue;
      const section = el.closest('section');
      const n = seen.get(section) || 0;
      seen.set(section, n + 1);
      el.style.setProperty('--d', Math.min(n, 6) * (el.matches('.figure') ? 150 : 90) + 'ms');
      io.unobserve(el);
      const img = el.matches('.plate') && el.querySelector('img');
      Promise.race([img && img.decode(), new Promise((r) => setTimeout(r, img ? 1500 : 0))]).catch(noop).then(() => pending.has(el) && show(el));
    }
  }, { threshold: [0, 0.15] });

  // Focus never lands on something hidden
  const onFocus = (event) => {
    for (let el = event.target; el instanceof Element; el = el.parentElement) {
      if (pending.has(el)) show(el, true);
      for (const a of el.getAnimations()) if (!a.id) try { a.finish(); } catch (e) { /* endless */ }
    }
  };

  /* 2. Figures roll like an odometer over the real number, which stays in the text */
  function roll(fig) {
    const num = fig.querySelector('.figure-number');
    const text = num && num.firstChild;
    if (!text || !/^\d+$/.test(text.data)) return fig.classList.add('is-counted');
    const head = num.parentElement.getBoundingClientRect();
    const box = num.getBoundingClientRect();
    const range = document.createRange();
    const odo = document.createElement('span');
    odo.className = 'odo';
    odo.setAttribute('aria-hidden', 'true');
    const digits = text.data.split('');
    const rolls = digits.map((d, i) => {
      range.setStart(text, i);
      range.setEnd(text, i + 1);
      const r = range.getBoundingClientRect();
      const col = odo.appendChild(document.createElement('span'));
      const strip = col.appendChild(document.createElement('span'));
      const cells = [' ']; // blank first; the ones turn twice, the tens once
      for (let t = Math.max(0, 2 - (digits.length - 1 - i)); t > 0; t--) cells.push(...'0123456789');
      for (let k = 0; k <= Number(d); k++) cells.push(k);
      strip.textContent = cells.join('\n');
      col.style.cssText = `left:${r.left - head.left}px;top:${box.top - head.top}px;width:${r.width}px;height:${box.height}px`;
      return strip.animate([{ transform: `translateY(${(100 * (cells.length - 1)) / cells.length}%)` }, { transform: 'none' }],
        { duration: 1400, delay: parseFloat(fig.style.getPropertyValue('--d')) || 0, easing: EASE_OUT, fill: 'both' }).finished;
    });
    num.parentElement.append(odo);
    Promise.all(rolls).catch(noop).then(() => { fig.classList.add('is-counted'); odo.remove(); });
  }

  /* 3. Film: each photograph fades in over 1.8 s, holds 7 s and zooms slowly. Numbers
     2 to 5 wait in a <template>, come in after load one at a time and are decoded
     before they are due; never with Save-Data. */
  const film = document.querySelector('[data-film]');
  const frame = film && film.querySelector('.film-frame');
  const stage = film && film.querySelector('.film-stage');
  const button = film && film.querySelector('.film-toggle');
  const caps = film ? $$('.film-cap', film) : [];
  const reel = film ? [...film.querySelector('template').content.children] : [];
  const shots = film ? [stage.querySelector('.film-shot')] : [];
  const ready = [Promise.resolve(shots[0])];
  const broken = [];
  const zooms = new Map();
  const why = new Set(); // what holds the film: user, hover, focus, view, tab
  const KEY = 'borgo-santo-film-paused';
  let run = 0;

  const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
  const idle = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 2000 }) : setTimeout(r, 300)));

  // A cut under way ends and none starts in a hold: two photographs never freeze
  const animate = (el, keyframes, options, cut) => {
    const a = el.animate(keyframes, { id: cut ? 'cut' : 'film', ...options });
    a.finished.catch(noop);
    if (why.size && !cut) a.pause();
    return a;
  };
  const wait = (ms) => animate(frame, null, { duration: ms }).finished;
  const zoom = (img) => {
    if (zooms.has(img)) zooms.get(img).cancel();
    zooms.set(img, animate(img, [{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }], { duration: 9000, fill: 'forwards' }));
  };

  const hold = (reason, yes) => {
    if (yes) why.add(reason); else why.delete(reason);
    for (const a of document.getAnimations()) if (a.id === 'film') {
      if (why.size && a.playState === 'running') a.pause();
      else if (!why.size && a.playState === 'paused') a.play();
    }
  };

  const prepare = (k) => ready[k] || (ready[k] = new Promise((done) => {
    const img = stage.appendChild(reel[k - 1].cloneNode());
    img.decode().then(() => done(shots[k] = img), () => { img.remove(); done(null); });
  }));

  async function cross(from, k) {
    const to = shots[k];
    to.classList.add('is-next');
    zoom(to);
    const fade = animate(to, [{ opacity: 0 }, { opacity: 1 }], { duration: 1800, easing: EASE_IN_OUT, fill: 'forwards' }, 1);
    const out = animate(caps[from], [{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: EASE_IN_OUT, fill: 'forwards' }, 1);
    await out.finished;
    caps[from].hidden = true;
    out.cancel();
    caps[k].hidden = false;
    await animate(caps[k], [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: EASE_IN_OUT }, 1).finished;
    await fade.finished;
    shots[from].classList.remove('is-current');
    to.classList.replace('is-next', 'is-current');
    fade.cancel();
    zooms.get(shots[from]).cancel();
  }

  async function loop(id) {
    let i = 0;
    zoom(shots[0]);
    for (;;) {
      let k = (i + 1) % 5;
      while (broken[k] && k !== i) k = (k + 1) % 5;
      const gate = (ready[k] ? Promise.resolve() : (k === 1 ? loaded.then(idle) : Promise.resolve()).then(() => wait(2500))).then(() => prepare(k));
      gate.catch(noop);
      await wait(7000);
      const img = await gate;
      if (why.size) await wait(1);
      if (id !== run) return;
      if (!img) broken[k] = true;
      else if (k !== i) { await cross(i, k); i = k; }
    }
  }

  const label = () => {
    const paused = why.has('user');
    button.textContent = button.dataset[paused ? 'play' : 'pause'];
    button.setAttribute('aria-label', button.dataset[paused ? 'playLabel' : 'pauseLabel']);
  };

  const startFilm = () => {
    if (!film || saveData) return;
    const id = ++run;
    label();
    button.hidden = false;
    loop(id).catch(noop);
  };

  // Back to the first photograph, standing still
  const stopFilm = () => {
    if (!film) return;
    run++;
    for (const a of document.getAnimations()) if (a.id) a.cancel();
    shots.forEach((s, n) => { if (s) { s.classList.toggle('is-current', !n); s.classList.remove('is-next'); } });
    caps.forEach((c, n) => { c.hidden = n > 0; });
    button.hidden = true;
  };

  const armFilm = () => {
    try { if (sessionStorage.getItem(KEY)) why.add('user'); } catch (e) { /* no storage */ }
    if (document.hidden) why.add('tab');
    button.addEventListener('click', () => {
      const paused = !why.has('user');
      try { if (paused) sessionStorage.setItem(KEY, '1'); else sessionStorage.removeItem(KEY); } catch (e) { /* none */ }
      if (!paused) why.delete('focus');
      hold('user', paused);
      label();
    });
    film.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') hold('hover', true); });
    film.addEventListener('pointerleave', () => hold('hover', false));
    film.addEventListener('focusin', () => hold('focus', true));
    film.addEventListener('focusout', (e) => { if (!film.contains(e.relatedTarget)) hold('focus', false); });
    new IntersectionObserver(([e]) => hold('view', !e.isIntersecting)).observe(film);
    document.addEventListener('visibilitychange', () => hold('tab', document.hidden));
  };

  /* 4. Scroll, read before write, once a frame: the film closes to the page width over
     60% of a screen (--settle 0 to 1); prints in view drift (--drift -1 to 1). */
  const live = new Set();
  const pio = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) live.add(e.target); else live.delete(e.target);
    tick();
  }, { rootMargin: '25% 0px' });
  let queued = false;
  let settle = -1;

  const tick = () => {
    if (queued || !on) return;
    queued = true;
    requestAnimationFrame(draw);
  };

  function draw() {
    queued = false;
    const vh = innerHeight;
    const boxes = [...live].map((el) => [el, el.getBoundingClientRect()]);
    const s = Math.min(1, Math.max(0, scrollY / (0.6 * vh)));
    if (frame && s !== settle) {
      settle = s;
      frame.style.setProperty('--settle', (s * s * (3 - 2 * s)).toFixed(4));
    }
    for (const [el, r] of boxes) {
      const p = (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2);
      el.style.setProperty('--drift', Math.max(-1, Math.min(1, -p)).toFixed(4));
    }
  }

  /* 5. Start, stop: reduced motion is honoured at once; back from it, nothing replays */
  function start(late) {
    if (!armed) {
      armed = true;
      targets.forEach((el) => io.observe(el));
      $$('.names').forEach((ul) => [...ul.children].forEach((li, i) => li.style.setProperty('--i', i)));
      for (const img of saveData ? [] : $$('img[data-panel-sizes]')) {
        if (img.dataset.panelSrcset) img.srcset += ', ' + img.dataset.panelSrcset;
        img.sizes = img.dataset.panelSizes;
      }
      $$('.plate-frame').forEach((el) => pio.observe(el));
      addEventListener('scroll', tick, { passive: true });
      addEventListener('resize', tick, { passive: true });
      document.addEventListener('focusin', onFocus);
      if (film) armFilm();
    }
    if (late) [...pending].forEach((el) => show(el, true));
    root.classList.add('motion', 'motion-ready');
    on = true;
    startFilm();
    tick();
  }

  still.addEventListener('change', () => {
    if (!still.matches) {
      $$('.is-in, .hero').forEach((el) => el.classList.add('is-now'));
      return start(!root.classList.contains('motion-ready'));
    }
    on = false;
    stopFilm();
    $$('.odo').forEach((o) => o.getAnimations({ subtree: true }).forEach((a) => a.finish()));
  });

  // After 2.4 s the stylesheet shows everything anyway
  if (root.classList.contains('motion') && !still.matches) start(performance.now() > 2400);
})();
