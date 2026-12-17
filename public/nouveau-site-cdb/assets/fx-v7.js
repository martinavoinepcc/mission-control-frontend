/* Version 7 — Guidée : le panneau des besoins. Un seul chemin ouvert à la fois.
   Sans JavaScript, tous les chemins restent affichés. */
(() => {
  const board = document.querySelector('[data-board]'); if (!board) return;
  const wide = matchMedia('(min-width: 1021px)');
  const btns = [...board.querySelectorAll('.nd > button')];
  const show = (b) => btns.forEach(x => x.setAttribute('aria-expanded', String(x === b)));
  btns.forEach((b, i) => {
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') === 'true';
      show(open ? null : b);
      if (!open && !wide.matches) requestAnimationFrame(() => {
        const y = b.getBoundingClientRect().top; if (y < 80 || y > innerHeight * .45) scrollBy({ top: y - 90, behavior: 'smooth' });
      });
    });
    b.addEventListener('keydown', (e) => {
      const k = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!k) return;
      e.preventDefault(); btns[(i + k + btns.length) % btns.length].focus();
    });
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') show(null); });
})();
