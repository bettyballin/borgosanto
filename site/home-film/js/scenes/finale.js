/* Borgo Santo · concept · scene: finale (brief 5.7). Owner: finale.
   The page turns to ink from Reserve to the end; the last shot opens and, on large
   screens, plays the film's last shot (the hills at dusk); the three choices rise as
   three enormous rows, and their rings are magnetic on fine pointers.
   Styles: css/scenes/finale.css. Needs js/film-core.js. */
Film.ready(() => {
  'use strict';

  const section = document.querySelector('#reserve[data-finale]');
  if (!section || !Film.on) return;

  const root = document.documentElement;
  const { clamp } = Film;

  /* 1. Ink from Reserve to the end of the page, the credits included. Film.theme
     measures what it is given with getBoundingClientRect(): this stand-in starts at
     the top of Reserve and runs past the end of the document. */
  Film.theme({
    getBoundingClientRect() {
      const r = section.getBoundingClientRect();
      return { top: r.top, height: 1e7 };
    },
  }, 'dusk');

  /* 2. The three choices in word masks */
  section.querySelectorAll('.booking-mark').forEach((el) => Film.split(el));
  Film.reveal(section);

  /* 3. The last shot */
  const shot = section.querySelector('.finale-shot');
  const zoom = shot && shot.querySelector('.finale-shot-zoom');
  let shotNear = false;
  let shotSeen = false;

  if (shot) {
    Film.scene(shot, {
      near: (near) => { shotNear = near; if (near) makeFilm(); sync(); },
      measure: (el, state) => { section.style.setProperty('--fvw', state.vw + 'px'); },
    });
    // opens once, when its centre line is well inside the screen
    Film.inView(shot, (seen) => {
      shotSeen = seen;
      if (seen) shot.classList.add('is-open');
      sync();
    }, '0px 0px -22% 0px');
  }

  /* The film's last shot: from 49.8 s (just after the cut to the hills) to 56.2 s
     (before it fades to black). It dissolves out over the photograph, returns to the
     start and dissolves in again. Large screens only, never with Save-Data or a slow
     connection. It is made when the band comes near, so it has loaded before it shows;
     if it fails, or stalls for 6 s while in view, the photograph stays. */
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
    if (wanted()) {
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
    v.addEventListener('progress', hold);
    v.addEventListener('durationchange', hold);
    v.addEventListener('loadedmetadata', hold);
    v.addEventListener('canplay', hold);
    v.addEventListener('playing', () => {
      clearTimeout(stall);
      if (!looping && v.currentTime >= START - 0.3) v.classList.add('is-playing');
    });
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
      if (!v.paused && v.currentTime >= START - 0.3 && !looping) v.classList.add('is-playing');
      if (!looping || v.currentTime > START + 0.5) return;
      looping = false;
      if (!v.paused) v.classList.add('is-playing');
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
    document.addEventListener('pointerleave', () => { px = -1e5; py = -1e5; });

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
});
