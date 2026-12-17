/* Versions 4 à 6 — petits ajouts communs (la version 3 n'utilise pas ce fichier). */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Le héros apparaît tout de suite (il est déjà à l'écran)
  requestAnimationFrame(() => document.querySelectorAll('.hx .rv').forEach(el => el.classList.add('in')));
  // Parallaxe douce de la grande photo (version 5)
  const par = document.querySelector('[data-parallax]');
  if (par && !reduce) {
    let ticking = false;
    const run = () => {
      ticking = false;
      const y = Math.min(scrollY, innerHeight * 1.2);
      par.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  }
})();
