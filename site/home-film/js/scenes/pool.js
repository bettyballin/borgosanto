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

   Measuring happens on resize only; per frame the script writes one clip-path on the
   frame and one transform on the photograph. The photograph is laid out at its largest
   scale and only ever scaled down, so it is as sharp as its file at every position. */
Film.ready(() => {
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

  const measure = () => {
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
    // ask for the file that fills that box at this screen's density (up to 1920w)
    img.sizes = Math.ceil(iw) + 'px';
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
    const B = mix(g.H - g.wy - g.wh, 0, t);
    // entering, the window wipes open upwards from its foot
    const Te = mix(g.H - B, T, e);
    const clip = `inset(${px(Te)} ${px(R)} ${px(B)} ${px(L)})`;
    if (clip !== lastClip) { frame.style.clipPath = clip; lastClip = clip; }

    // the photograph: settles from MAX to 1, then pushes in; breathes a little while
    // it stands; settles a touch more while the window enters
    const breath = 0.5 - 0.5 * Math.cos((breathT / 22) * Math.PI * 2);
    let s = mix(MAX, 1, t) * (1 + PUSH * push) * (1 + 0.014 * breath) * (1 + 0.07 * (1 - e));
    s = Math.min(s, MAX);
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

    // the card
    if (p >= CARD_IN && !sec.classList.contains('is-card')) sec.classList.add('is-card');
    else if (p < CARD_OUT && sec.classList.contains('is-card') && !card.contains(document.activeElement)) sec.classList.remove('is-card');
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
    near: (n) => { near = n; },
  });

  // The window's entrance: once, as the stage comes up into the view
  Film.inView(stage, (inView) => {
    if (!inView || entered) return;
    entered = true;
    enterStart = performance.now() + 150;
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
