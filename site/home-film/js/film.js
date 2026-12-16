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
  if (!Film || !Film.on) return;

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
  const desk = matchMedia('(min-width: 64em)');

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
    const shared = { onFilm: true, filmTop: 0 };   // from the opening to the header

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
      if (card && root.classList.contains('overture')) {
        let lifted = false;
        const first = $('.film-shot', reelStage);
        const decoded = first ? first.decode().catch(noop) : Promise.resolve();
        // the card's clock starts when its wordmark is there (at the latest 0.8 s in)
        const mark = $('.overture-mark', card);
        const inner = $('.overture-in', card);
        const markReady = new Promise((r) => {
          if (!mark || mark.complete) r();
          else { mark.addEventListener('load', r, { once: true }); mark.addEventListener('error', r, { once: true }); }
          setTimeout(r, Math.max(0, 1500 - (performance.now() - t0)));
        }).then(() => { inner.classList.add('is-ready'); return performance.now(); });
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
        markReady.then((t1) => {
          const atLeast = new Promise((r) => setTimeout(r, Math.max(0, 1700 - (performance.now() - t1))));
          const atMost = new Promise((r) => setTimeout(r, Math.max(0, 3200 - (performance.now() - t1))));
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
        // phones: the sentence and the reserve line follow under the stage
        if (text) hero.style.setProperty('--tail', desk.matches ? '0px' : text.offsetHeight + 'px');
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
        // the header is white only while the film still fills the screen
        shared.onFilm = p < 0.14;
        if (scrim) scrim.classList.toggle('is-top-off', !shared.onFilm);
        shared.filmTop = t ? geo.to[0] * (geo.lead[0] ? ease.inOut(map(p, 0.08, 0.6)) : t) : 0;
        // each arrives once, at its own pace; a reload in mid-page shows them at once
        if (p >= 0.36) arrive(h1, first);
        if (desk.matches) {
          if (p >= 0.5) arrive(lede, first);
          if (p >= 0.58) arrive(line, first);
        }
        if (p >= 0.7) arrive(caption, first);
        first = false;
      };

      Film.scene(hero, { pin: true, progress, measure: () => { geo = null; measure(); } });
      // phones: the sentence and reserve line arrive as they come into view
      if (text) Film.inView(text, (seen) => { if (seen && !desk.matches) { arrive(lede); arrive(line); } }, '0px 0px -10% 0px');
      // focus never lands on something hidden: on the paper, the film steps aside at once
      stage.addEventListener('focusin', (e) => {
        if (ui && ui.contains(e.target)) return;
        for (const el of [h1, lede, line, caption]) if (el) arrive(el, true);
        if (desk.matches && hero.offsetTop + hero.offsetHeight - innerHeight > scrollY + 2) {
          scrollTo({ top: hero.offsetTop + hero.offsetHeight - innerHeight, behavior: 'instant' });
        }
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
        docH = Math.max(1, root.scrollHeight - state.vh);
        for (const m of marks) m.top = m.el.getBoundingClientRect().top + scrollY;
      };
      measure();
      addEventListener('resize', measure);
      addEventListener('load', measure);
      new ResizeObserver(measure).observe(document.body);

      // the header: white on the film, ink on paper; away on scrolling down after the opening
      let lastY = scrollY;
      let travel = 0;
      let away = false;
      let chapter = -1;
      const heroScene = $('.hero');

      Film.frame((st) => {
        const y = st.y;
        const p = heroScene ? parseFloat(heroScene.style.getPropertyValue('--p')) || 0 : 1;
        const inOpening = y < heroEnd + 2;
        const open = reserve && reserve.open;
        if (header) {
          const off = Math.max(0, barH - y);
          header.style.setProperty('--bar-off', off + 'px');
          // white on the film; on paper while the receding film still lies under it; then ink on the page
          const onFilm = inOpening && shared.onFilm && !open;
          const under = inOpening && !onFilm && shared.filmTop < headH + barH && p < 0.78;
          header.classList.toggle('is-film', onFilm);
          header.classList.toggle('is-solid', !inOpening || under || !!open);
          const dy = y - lastY;
          travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
          if (y < heroEnd + st.vh * 0.25 || open || header.contains(document.activeElement)) away = false;
          else if (travel > 24) away = true;
          else if (travel < -24) away = false;
          header.classList.toggle('is-away', away);
        }
        lastY = y;

        if (pause) pause.classList.toggle('is-shown', !inOpening || p > 0.7);

        if (rail && rail.offsetParent !== null) {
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
      document.addEventListener('pointerout', (e) => { if (!e.relatedTarget && ring) { ring.classList.remove('is-on'); mouse.seen = false; } });
      document.addEventListener('pointerover', (e) => {
        if (!ring || !(e.target instanceof Element)) return;
        ring.classList.toggle('is-link', !!e.target.closest('a, button, summary, label, [role="button"]'));
      });
      if (ring) {
        Film.frame((st) => {
          if (!mouse.seen) return;
          const k = 1 - (1 - 0.2) ** (st.dt / 16.667);
          at.x += (mouse.x - at.x) * k;
          at.y += (mouse.y - at.y) * k;
          ring.style.transform = `translate3d(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px, 0)`;
        });
      }
    }
  });
})();
