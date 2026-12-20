/* Versions 16 à 20 — petits effets communs : chiffres qui comptent, anneau qui se remplit.
   Rien ne bouge si l'appareil demande moins d'animations. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('insp-on');
  const nums = [...document.querySelectorAll('[data-count]')];
  const ring = document.querySelector('.c17-w.w2');
  if (reduce) { if (ring) ring.classList.add('in'); return; }
  if (ring) setTimeout(() => ring.classList.add('in'), 500);
  const io = new IntersectionObserver((es) => es.forEach(en => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target, end = Number(el.dataset.count), start = end > 1000 ? end - 30 : 0, t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), v = Math.round(start + (end - start) * (1 - Math.pow(1 - k, 3)));
      el.textContent = String(v);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: .4 });
  nums.forEach(n => io.observe(n));
})();
