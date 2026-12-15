/* Borgo Santo · concept C · progressive enhancement only.
   The reservation chooser is a <details> element and works without this file.
   With it, the chooser also closes on Escape, on a press outside it,
   and when the keyboard focus moves on. */
(() => {
  const chooser = document.querySelector('details.reserve');
  if (!chooser) return;
  const summary = chooser.querySelector('summary');

  const close = (returnFocus) => {
    if (!chooser.open) return;
    chooser.open = false;
    if (returnFocus) summary.focus();
  };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close(chooser.contains(document.activeElement));
  });

  document.addEventListener('click', (event) => {
    if (!chooser.contains(event.target)) close(false);
  });

  chooser.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !chooser.contains(event.relatedTarget)) close(false);
  });
})();
