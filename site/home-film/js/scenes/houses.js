/* Borgo Santo · concept · scene 5.2: the houses
   The heading in word masks, "le case" drifting behind the pair, the two prints at
   two speeds (css/scenes/houses.css), and the twelve names as a cast list: hairlines
   draw and names rise in turn, 60 ms apart. On fine pointers a matted print of
   Patrizia or Caterina follows the pointer with a glide and tilts with its speed
   (at most 4 degrees). It uses the files the two prints above have already loaded. */
Film.ready(() => {
  'use strict';

  const section = document.querySelector('#the-houses[data-scene="houses"]');
  if (!section || !Film.on) return;

  const { clamp, mix } = Film;
  const pair = section.querySelector('.pair');
  const names = section.querySelector('.names');
  const rows = names ? [...names.querySelectorAll('li')] : [];

  /* 1. The statement in word masks; the names in masks too */
  Film.split(section.querySelector('.title'));
  rows.forEach((li) => Film.split(li.querySelector('a')));

  /* 2. "le case", pale, behind the prints */
  if (pair) {
    const word = document.createElement('div');
    word.className = 'houses-word';
    word.lang = 'it';
    word.setAttribute('aria-hidden', 'true');
    word.textContent = 'le case';
    pair.prepend(word);
    Film.scene(pair);
  }

  /* The wipe of each print: a frame clipped to nothing never counts as visible to an
     IntersectionObserver in Chrome, so its plate (unclipped) is watched instead */
  const wipes = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const frame = e.target.querySelector('[data-reveal="wipe"]');
      if (frame) frame.classList.add('is-in');
      wipes.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
  section.querySelectorAll('.plate').forEach((plate) => wipes.observe(plate));

  /* 3. The rows rise in turn: those that enter together are 60 ms apart */
  const io = new IntersectionObserver((entries) => {
    let k = 0;
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.style.setProperty('--d', `${k * 60}ms`);
      e.target.classList.add('is-in');
      io.unobserve(e.target);
      k += 1;
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
  rows.forEach((li) => io.observe(li));

  // keyboard focus shows a row at once
  names && names.addEventListener('focusin', (e) => {
    const li = e.target.closest('li');
    if (li && !li.classList.contains('is-in')) li.classList.add('is-in', 'is-now');
  });

  /* 4. The print that follows the pointer */
  if (!Film.fine || !names) return;

  const photos = {};
  section.querySelectorAll('.plate').forEach((plate) => {
    const place = plate.querySelector('.caption-place');
    const img = plate.querySelector('img');
    if (place && img) photos[place.textContent.replace(/\W+/g, '').toLowerCase()] = img;
  });
  const keyOf = (li) => {
    const a = li && li.querySelector('a');
    return a ? a.textContent.replace(/\W+/g, '').toLowerCase() : '';
  };

  const print = document.createElement('div');
  print.className = 'houses-print';
  print.setAttribute('aria-hidden', 'true');
  document.body.append(print);
  const shots = new Map();

  const show = (key) => {
    const src = photos[key];
    for (const [k, im] of shots) im.classList.toggle('is-on', k === key);
    if (!src) { print.classList.remove('is-on'); return; }
    if (!shots.has(key)) {
      const im = document.createElement('img');
      im.alt = '';
      im.decoding = 'async';
      im.src = src.currentSrc || src.src;
      print.append(im);
      shots.set(key, im);
      requestAnimationFrame(() => im.classList.add('is-on'));
    }
    print.classList.add('is-on');
  };

  const W = () => print.offsetWidth;
  const H = () => print.offsetHeight;
  let size = null;
  let px = 0; let py = 0;           // the pointer
  let x = 0; let y = 0; let tilt = 0;
  let current = '';
  let inside = false;
  let placed = false;

  const target = (state) => {
    const gap = 40;
    let tx = px + gap;
    if (tx + size.w > state.vw - 16) tx = px - gap - size.w;
    const ty = clamp(py - size.h * 0.55, 16, state.vh - size.h - 16);
    return [tx, ty];
  };

  const pick = (li) => {
    const key = li ? keyOf(li) : '';
    if (key === current) return;
    current = key;
    show(photos[key] ? key : '');
  };

  names.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    inside = true;
    pick(e.target.closest('li'));
  });
  names.addEventListener('pointerleave', () => { inside = false; pick(null); });
  // the page scrolls under a still pointer: ask again which row is under it
  addEventListener('scroll', () => {
    if (!inside) return;
    const el = document.elementFromPoint(px, py);
    if (!el || !names.contains(el)) { inside = false; pick(null); return; }
    pick(el.closest('li'));
  }, { passive: true });
  addEventListener('resize', () => { size = null; });

  Film.frame((state) => {
    if (!current && !print.classList.contains('is-on')) { placed = false; return; }
    if (!size) size = { w: W(), h: H() };
    const [tx, ty] = target(state);
    if (!placed) { x = tx; y = ty; placed = true; }
    const k = 1 - (1 - 0.11) ** (state.dt / 16.667);
    const dx = (tx - x) * k;
    x += dx;
    y += (ty - y) * k;
    tilt = mix(tilt, clamp(dx * 0.35, -4, 4), 0.1);
    print.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
  });
});
