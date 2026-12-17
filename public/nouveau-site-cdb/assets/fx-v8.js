/* Version 8 — En douceur : la ligne agitée qui s'apaise de gauche à droite. Rien d'autre ne bouge par script. */
(() => {
  const path = document.querySelector('[data-wave]'); if (!path) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = 420, W = 1200, MID = 110;
  const rnd = Array.from({ length: N + 1 }, (_, i) => { const s = Math.sin(i * 127.1) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; });
  const draw = (t) => {
    let d = '';
    for (let i = 0; i <= N; i++) {
      const k = i / N, rough = Math.pow(Math.max(0, 1 - k * 1.9), 1.4);              // nervosité : s'éteint au milieu
      const jag = rnd[(i + Math.floor(t * 14)) % N] * 92 * rough * (.55 + .45 * Math.sin(i * .21 + t * 3));
      const calm = Math.sin(k * 13 - t * .8) * 30 * Math.min(1, k * 1.5);
      d += (i ? 'L' : 'M') + (k * W).toFixed(1) + ' ' + (MID + jag + calm).toFixed(1);
    }
    path.setAttribute('d', d);
  };
  draw(1.3);
  if (reduce) return;
  let on = false, raf = 0;
  const loop = (now) => { draw(now / 1000); raf = on ? requestAnimationFrame(loop) : 0; };
  new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(path.closest('figure'));
})();
