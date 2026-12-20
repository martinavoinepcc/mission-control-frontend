/* Versions 11 à 15 — moteur « cinéma » commun.
   Une scène (.cine) est un long bloc; sa scène visible (.cine-stage) reste collée à l'écran
   pendant qu'on défile. La position dans le bloc (0 à 1) pilote la caméra :
   - .shot[data-k="0:0,0,1.05;1:-4,2,1.2"]  : déplacement (x %, y %) et zoom de la photo, image par image
   - [data-show="0.1,0.4"]                    : visible seulement entre ces deux moments (fondu)
   - [data-var="--r|0:0;1:100"]               : variable CSS interpolée (projecteur, bandes noires, flou…)
   - [data-tc="12"]                            : minuterie de film (00:00:00) sur 12 secondes
   Rien ne bouge si l'appareil demande moins d'animations : la page s'affiche alors à plat. */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { root.classList.add('cine-static'); return; }
  root.classList.add('cine-on');

  const parse = (s, n) => s.split(';').map(t => t.trim()).filter(Boolean).map(t => {
    const [p, v] = t.split(':');
    const vals = v.split(',').map(Number);
    while (vals.length < n) vals.push(vals[vals.length - 1]);
    return [Number(p), vals];
  }).sort((a, b) => a[0] - b[0]);
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const at = (keys, p) => {
    if (p <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      if (p <= keys[i][0]) {
        const [p0, a] = keys[i - 1], [p1, b] = keys[i];
        const t = ease((p - p0) / Math.max(1e-6, p1 - p0));
        return a.map((x, j) => x + (b[j] - x) * t);
      }
    }
    return keys[keys.length - 1][1];
  };
  const win = (el) => {
    const [a, b] = el.dataset.show.split(',').map(Number);
    const f = Number(el.dataset.fade || .05);
    return p => p < a - f || p > b + f ? 0 : p < a ? (p - a + f) / f : p > b ? (b + f - p) / f : 1;
  };
  const pad = n => String(Math.floor(n)).padStart(2, '0');

  const scenes = [...document.querySelectorAll('.cine')].map(el => ({
    el,
    shots: [...el.querySelectorAll('.shot[data-k]')].map(s => ({ s, keys: parse(s.dataset.k, 3) })),
    shows: [...el.querySelectorAll('[data-show]')].map(s => ({ s, w: win(s) })),
    vars: [...el.querySelectorAll('[data-var]'), ...(el.dataset.var ? [el] : [])].map(s => {
      const [name, k] = s.dataset.var.split('|');
      return { s, name, keys: parse(k, 1) };
    }),
    tcs: [...el.querySelectorAll('[data-tc]')],
    last: -1,
  }));
  if (!scenes.length) return;

  const draw = () => {
    ticking = false;
    const vh = innerHeight;
    for (const sc of scenes) {
      const r = sc.el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      const span = Math.max(1, r.height - vh);
      const p = Math.min(1, Math.max(0, -r.top / span));
      if (Math.abs(p - sc.last) < 0.0005) continue;
      sc.last = p;
      sc.el.style.setProperty('--p', p.toFixed(4));
      for (const { s, keys } of sc.shots) {
        const [x, y, z] = at(keys, p);
        s.style.transform = `translate3d(${x}%, ${y}%, 0) scale(${z})`;
      }
      for (const { s, w } of sc.shows) {
        const o = w(p);
        s.style.opacity = o.toFixed(3);
        s.classList.toggle('on', o > .5);
        if (!s.classList.contains('shot')) s.style.transform = `translate3d(0, ${((1 - o) * 18).toFixed(1)}px, 0)`;
      }
      for (const { s, name, keys } of sc.vars) s.style.setProperty(name, at(keys, p)[0].toFixed(3));
      for (const t of sc.tcs) {
        const sec = p * Number(t.dataset.tc);
        t.textContent = `00:${pad(sec / 60)}:${pad(sec % 60)}:${pad((sec % 1) * 24)}`;
      }
    }
  };
  let ticking = false;
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', () => { scenes.forEach(s => s.last = -1); ask(); });
  draw();
})();
