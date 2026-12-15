/* Borgo Santo · concept study B
   Progressive enhancement only. The reserve chooser is a <details> element and works without this file.
   With it, the chooser also closes on Escape and when the visitor clicks or tabs away from it. */
(() => {
  const chooser = document.querySelector('details.reserve');
  if (!chooser) return;
  const toggle = chooser.querySelector('summary');

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && chooser.open) {
      chooser.open = false;
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (chooser.open && !chooser.contains(event.target)) chooser.open = false;
  });

  chooser.addEventListener('focusout', (event) => {
    if (chooser.open && event.relatedTarget && !chooser.contains(event.relatedTarget)) chooser.open = false;
  });
})();
