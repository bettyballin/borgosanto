/* Borgo Santo · concept · scene: the land (#the-land)
   The statement read by scrolling, the collage in depth (--p on [data-collage]) and
   the seven numbered rows that rise in turn while their hairlines draw.
   css/scenes/land.css */
(() => {
  'use strict';
  const Film = window.Film;
  if (!Film) return;

  Film.ready(() => {
    const section = document.getElementById('the-land');
    if (!section || !Film.on) return;
    const { clamp, map, ease } = Film;

    /* 1. The statement, read by scrolling. Its words go from 22 % to full ink one
       after another while its middle crosses from 30 % below the middle of the
       screen to 12 % above it. The scene's damped --p gives the glide. */
    const title = section.querySelector('.title');
    Film.split(title);
    const words = [...title.querySelectorAll('.w-in')];
    const sent = words.map(() => -1);
    const WAVE = 2.2;   // how many words are on their way at once
    const read = Film.scene(title, {
      progress(p, el, st) {
        const h = read.h;
        const below = h / 2 + st.vh / 2 - p * (h + st.vh);   // the statement's middle, below the screen's middle, in px
        const r = map(below, st.vh * 0.3, -st.vh * 0.12);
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

    // prints open when their figure enters (the figure, because the frame is clipped to nothing)
    section.querySelectorAll('[data-wipe]').forEach((frame) => {
      const o = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        frame.classList.add('is-in');
        o.disconnect();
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
