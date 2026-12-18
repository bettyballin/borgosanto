/* Borgo Santo · concept A · progressive enhancement only.
   The reservation chooser is a <details> element and works without this file.
   With it, the chooser also closes on Escape and on a click outside it. */

(() => {
  const chooser = document.querySelector('.reserve');
  if (!chooser) return;
  const summary = chooser.querySelector('summary');

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !chooser.open) return;
    chooser.open = false;
    summary.focus();
  });

  document.addEventListener('click', (event) => {
    if (chooser.open && !chooser.contains(event.target)) chooser.open = false;
  });
})();

/* On phones the photographs come lighter. The hotel's image server is asked for a lower quality setting
   (about half the bytes), and a screen of three pixels to the point is served as one of two.
   A picture that has already arrived keeps its file; one still on its way starts again, lighter. */
(() => {
  if (!matchMedia('(max-width: 43.99em)').matches) return;
  const k = Math.max(1, devicePixelRatio / 2);
  const light = (s) => s.replace(/format=auto,w=/g, 'format=auto,quality=60,w=')
    .replace(/ (\d+)w/g, (m, w) => ' ' + Math.round(w * k) + 'w');
  // the photographs waiting in a <template> for the opening are lightened too
  const held = [...document.querySelectorAll('template')].flatMap((t) => [...t.content.querySelectorAll('img[srcset]')]);
  for (const img of [...document.querySelectorAll('img[srcset]'), ...held]) {
    if (img.complete && img.naturalWidth) continue;
    img.srcset = light(img.srcset);
    if (img.dataset.panelSrcset) img.dataset.panelSrcset = light(img.dataset.panelSrcset);
  }
})();
