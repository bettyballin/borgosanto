/* Borgo Santo · concept · scene 5.1: three figures
   From 48em a pinned triptych (css/scenes/figures.css). The rail holds the first
   panel, travels to the second over p 0.06 to 0.40, holds it, and travels to the
   third over 0.60 to 0.94: two camera moves, each smooth, with a rest between.
   Every numeral rolls like an odometer (1.6 s, expo, 150 ms a digit) when its panel
   comes within half a panel of the centre, so that it settles as the panel does;
   below 48em, as it enters. The real number stays in the text. */
Film.ready(() => {
  'use strict';

  const section = document.querySelector('.figures[data-scene="figures"]');
  if (!section || !Film.on) return;

  const { clamp, map, ease } = Film;
  const stage = section.querySelector('.figures-stage');
  const panels = [...section.querySelectorAll('.figure')];
  const wide = matchMedia('(min-width: 48em)');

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
      // from nothing: the ones turn twice, the tens once, then each column runs to its digit
      const cells = [''];
      for (let t = Math.max(0, 2 - (digits.length - 1 - i)); t > 0; t--) for (let k = 0; k < 10; k++) cells.push(k);
      for (let k = 0; k <= Number(d); k++) cells.push(k);
      cells.forEach((c) => { strip.appendChild(document.createElement('span')).textContent = c === '' ? '\u00a0' : c; });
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
        const centred = i === 0 ? d < 0.12 && state.y > top - state.vh * 0.3 : d < 0.45;
        if (centred) roll(panel);
        if (!here[i] && d < 0.3 && (i > 0 || state.y > top - state.vh * 0.45)) { here[i] = true; panel.classList.add('is-here'); }
        else if (here[i] && (d > 0.62 || (i === 0 && state.y < top - state.vh * 0.6))) { here[i] = false; panel.classList.remove('is-here'); }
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
    const on = state.y > top - state.vh * 0.35 && state.y < top + scene.h - state.vh * 0.4;
    section.classList.toggle('is-on', on);
    if (scene.p === 0) {
      const near = state.y > top - state.vh * 0.45;
      if (near !== here[0]) { here[0] = near; panels[0].classList.toggle('is-here', near); }
      if (state.y > top - state.vh * 0.3) roll(panels[0]);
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
