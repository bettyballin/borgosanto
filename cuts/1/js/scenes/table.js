/* Borgo Santo · concept · scene: the table (#the-table)
   The heading in word masks, the collage in depth (--p on [data-collage]) and the
   four places as rows that rise in turn while their hairlines draw. css/scenes/table.css */
(() => {
  'use strict';
  const Film = window.Film;
  if (!Film) return;

  Film.ready(() => {
    const section = document.getElementById('the-table');
    if (!section || !Film.on) return;

    // the statement and the names, in word masks. Masks may part between two inline
    // blocks: keep an italic word together with the punctuation after it (<i>osteria</i>,)
    // and with a word joined to it by a no-break space (a&nbsp;<i>bottega</i>).
    const title = section.querySelector('.title');
    const keep = (...parts) => { const s = document.createElement('span'); s.className = 'nb'; s.append(...parts); return s; };
    for (const node of [...title.childNodes]) {
      if (node.nodeType !== 3) continue;
      const prev = node.previousSibling;
      const lead = /^[^\s]+/.exec(node.nodeValue);
      if (lead && prev && prev.nodeType === 1) {
        node.nodeValue = node.nodeValue.slice(lead[0].length);
        const k = keep();
        prev.replaceWith(k);
        k.append(prev, lead[0]);
      }
      const next = node.nextSibling;
      const tail = /\S+\u00a0$/.exec(node.nodeValue);
      if (tail && next && next.nodeType === 1) {
        node.nodeValue = node.nodeValue.slice(0, -tail[0].length);
        const k = keep();
        next.replaceWith(k);
        k.append(tail[0], next);
      }
    }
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

    // prints open when their figure enters (the figure, because the frame is clipped to nothing)
    section.querySelectorAll('[data-wipe]').forEach((frame) => {
      const o = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        frame.classList.add('is-in');
        o.disconnect();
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
