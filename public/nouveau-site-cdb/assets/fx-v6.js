/* Version 6 — effets « grand spectacle ». Tout est désactivé si l'appareil demande moins d'animations;
   l'inclinaison et les boutons magnétiques ne s'activent qu'avec une souris. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $$ = (s) => [...document.querySelectorAll(s)];

  // Barre de progression de lecture
  if (!reduce) {
    const bar = document.createElement('div');
    bar.className = 'fx-progress'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    let t = false;
    const upd = () => { t = false; const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
    addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  // Compteurs : « Depuis 2008 », « 99 % » montent jusqu'au vrai chiffre
  const nums = $$('.trust b, .tech .kpi').filter(el => /^\D*\d+\D*$/.test(el.textContent.trim()) && +el.textContent.match(/\d+/)[0] >= 10);
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((ens) => ens.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const el = en.target, txt = el.textContent, m = txt.match(/\d+/), end = +m[0];
      const start = end > 1900 ? end - 30 : 0, t0 = performance.now(), dur = 1400;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = txt.replace(m[0], String(Math.round(start + (end - start) * e)));
        if (p < 1) requestAnimationFrame(step); else el.textContent = txt;
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    nums.forEach(el => io.observe(el));
  }

  if (!fine || reduce) return;

  // Lueur qui suit la souris dans les cartes
  $$('.card, .acard, .tech').forEach(c => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  // Inclinaison des portraits de l'équipe
  $$('.tm, .member').forEach(t => {
    const ph = t.querySelector('.ph'); if (!ph) return;
    t.addEventListener('pointermove', (e) => {
      const r = ph.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      ph.style.setProperty('--ry', `${x * 10}deg`); ph.style.setProperty('--rx', `${-y * 10}deg`);
    });
    t.addEventListener('pointerleave', () => { ph.style.setProperty('--ry', '0deg'); ph.style.setProperty('--rx', '0deg'); });
  });

  // Boutons magnétiques (le bouton suit légèrement la souris)
  $$('.btn.mag').forEach(b => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
})();
