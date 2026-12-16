/* Borgo Santo · concept · scene 5.5 · Chiusure at dusk, and the abbey (owner: dusk)
   1. The page turns to ink while the section covers the middle of the screen, and the
      statement rises once the light has turned.
   2. The village print opens upwards beside its text (data-reveal in the markup).
   3. The abbey as a pan: a pinned stage, the photograph travelling from the hills on its
      left to the abbey on its right, settling from 1.06 to 1; then the card rises. */
Film.ready(() => {
  'use strict';

  const sec = document.getElementById('chiusure');
  if (!sec || !Film.on) return;

  const { clamp, map, mix, ease } = Film;
  const saveData = !!(navigator.connection && navigator.connection.saveData);

  /* 1. Dusk, and the statement */
  Film.theme(sec, 'dusk');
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

  // A frame that waits for its wipe is clipped to nothing, and an IntersectionObserver
  // never sees it enter. Watch its figure instead, with the margins of css/film.css.
  if (villageFrame) {
    const o = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      villageFrame.classList.add('is-in');
      o.disconnect();
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
    o.observe(villageFrame.parentElement);
  }

  /* 3. The abbey */
  const pan = sec.querySelector('.pan');
  const stage = sec.querySelector('.pan-stage');
  const frame = sec.querySelector('.pan-frame');
  const img = frame && frame.querySelector('img');
  if (!pan || !img) return;
  if (!saveData && img.dataset.panelSrcset) img.srcset += ', ' + img.dataset.panelSrcset;

  // The abbey in the photograph, as shares of its width and height (1920 x 1080):
  // the long range of buildings runs from 0.52 to 0.815, the tower stands at 0.78.
  const ABBEY = { x0: 0.52, x1: 0.815, cx: 0.675, y0: 0.54, y1: 0.8 };
  const RATIO = 1080 / 1920;
  const g = { W: 0, H: 0, vw: 0, vh: 0, x1: 0, y: 0, panel: false, lift: 0 };
  let shown = false;

  const measure = (el, st) => {
    const vw = st.vw;
    const vh = st.vh;
    const left = sec.querySelector('.diptych').getBoundingClientRect().left;
    sec.style.setProperty('--dusk-vw', vw + 'px');
    sec.style.setProperty('--dusk-bleed', Math.round(left) + 'px');

    // landscape screens of 64em and wider hold the card beside the abbey; others stack
    const panel = vw < 1024 || vw / vh < 1.25;
    pan.classList.toggle('is-panel', panel);
    pan.classList.toggle('is-cardmode', !panel);

    // 160 % of the width on wide screens (the abbey waits at the right edge), never less
    // than the full height (on a phone that is about 385 % of the width: a long pan)
    let W = Math.max(vw * (panel ? 1 : 1.6), vh / RATIO);
    let H = W * RATIO;
    if (H < vh) { H = vh; W = H / RATIO; }
    W = Math.ceil(W);
    H = Math.ceil(H);
    sec.style.setProperty('--pan-w', W + 'px');
    sec.style.setProperty('--pan-h', H + 'px');
    img.sizes = W + 'px';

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
    near: (near) => {
      if (near && img.decode) img.decode().catch(() => {});
    },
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
