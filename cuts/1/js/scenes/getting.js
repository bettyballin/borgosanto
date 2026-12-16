/* Borgo Santo · concept · scene: getting here (#getting-here)
   The heading in word masks and the distances as rows that rise in turn while their
   hairlines and leaders draw. The hamlet from above opens by data-reveal="wipe". css/scenes/getting.css */
(() => {
  'use strict';
  const Film = window.Film;
  if (!Film) return;

  Film.ready(() => {
    const section = document.getElementById('getting-here');
    if (!section || !Film.on) return;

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

    // prints open when their figure enters (the figure, because the frame is clipped to nothing)
    section.querySelectorAll('[data-wipe]').forEach((frame) => {
      const o = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        frame.classList.add('is-in');
        o.disconnect();
      }, { rootMargin: '0px 0px -14% 0px', threshold: 0.01 });
      o.observe(frame.parentElement);
    });

    Film.reveal(section);
  });
})();
