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
