/* Borgo Santo · concept · scene: credits (brief 5.7). Owner: finale.
   The footer as end credits. When it is shorter than the screen (and the browser has
   scroll-driven animations) it waits beneath the page: .is-under, styles in
   css/scenes/credits.css. Its rows rise in turn as each is uncovered; the dusk theme
   that covers it is set by js/scenes/finale.js. Needs js/film-core.js. */
Film.ready(() => {
  'use strict';

  const footer = document.querySelector('footer.site-footer[data-credits]');
  if (!footer || !Film.on) return;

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
