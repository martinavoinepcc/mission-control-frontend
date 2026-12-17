/* Version 10 — Zéro garde-fou. Huit numéros : brossage du site, zoom dans le nom, cartes à collectionner, laser,
   gravité, roue des conseils, bouton interdit, générique. Chaque numéro ne tourne que lorsqu'il est à l'écran.
   Aucun clignotement rapide. Mouvements réduits ou script absent : la page reste complète et fixe. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, R = (a, b) => a + Math.random() * (b - a);

  // ---------- la roue marche même sans animations ----------
  const wheel = $('[data-wheel]');
  if (wheel) {
    const tips = JSON.parse($('[data-tips]', wheel).textContent), disc = $('.wh-d', wheel), btn = $('[data-spin]', wheel), out = $('.wh-out', wheel);
    let ang = 0, last = -1, busy = false;
    const reveal = (i) => {
      const t = tips[i]; out.classList.remove('pop'); void out.offsetWidth; out.classList.add('pop');
      $('.wh-t', out).textContent = t.t; const a = $('.link-arrow', out); a.href = t.u; a.firstChild.textContent = t.a + ' ';
      busy = false; btn.disabled = false; if (!reduce) { const b = wheel.getBoundingClientRect(); burst(b.left + b.width * .3, b.top + 60, 26, 620); fanfare(); }
    };
    btn.addEventListener('click', () => {
      if (busy) return; busy = true; btn.disabled = true;
      let i; do i = Math.floor(Math.random() * tips.length); while (i === last); last = i;
      const step = 360 / tips.length, goal = -(i * step + step / 2 + R(-.3, .3) * step);
      const from = ang, to = Math.floor(from / 360) * 360 - 360 * 5 + goal; ang = to;
      if (reduce) { disc.style.setProperty('--w', to + 'deg'); return reveal(i); }
      const t0 = performance.now(), D = 4300; let tick = Math.floor(from / step);
      const go = (now) => {
        const p = clamp((now - t0) / D), e = 1 - Math.pow(1 - p, 4), a = lerp(from, to, e); disc.style.setProperty('--w', a + 'deg');
        const k = Math.floor(a / step); if (k !== tick) { tick = k; tone(900, .03, 'square', .03); }
        p < 1 ? requestAnimationFrame(go) : reveal(i);
      }; requestAnimationFrame(go);
    });
  }
  // ---------- retourner une carte : toujours possible ----------
  const flip = (c, v) => { const on = c.classList.toggle('flip', v); $('.tc-t', c).setAttribute('aria-pressed', String(on)); };
  $$('[data-card]').forEach(c => c.addEventListener('click', (e) => { if (e.target.closest('a')) return; flip(c); tone(340, .09, 'triangle', .06, 620); }));
  const msg = $('[data-redmsg]'), red = $('.redb');
  if (reduce) { if (red) red.addEventListener('click', () => { msg.textContent = 'Rien ne bouge : votre appareil demande moins d’animations, et on respecte ça.'; }); const sh = $('[data-shake]'); if (sh) sh.hidden = true; const rl = $('[data-reload]'); if (rl) rl.hidden = true; const sf = $('[data-shuffle]'); if (sf) sf.hidden = true; return; }

  document.body.classList.add('fx');

  // ---------- son (coupé au départ) ----------
  let ac = null, sound = false;
  function tone(f, d = .1, type = 'sine', v = .06, to = f) { if (!sound) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); }
  let nb = null; function noise(d = .08, v = .05, f = 3500) { if (!sound) return; if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const a = nb.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = nb; b.type = 'bandpass'; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(ac.destination); s.start(t, Math.random() * .5, d); }
  function fanfare() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .22, 'triangle', .08), i * 90)); }
  const sb = $('.x-sound'); if (sb) sb.addEventListener('click', () => { sound = !sound; if (sound) { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } sb.setAttribute('aria-pressed', String(sound)); fanfare(); });

  // ---------- boucle : ne tourne que si l'élément est visible ----------
  const loop = (el, fn, margin = '0px') => { let on = false, raf = 0, last = 0; const step = (now) => { if (!on) { raf = 0; return; } const dt = Math.min(.04, (now - last) / 1000); last = now; fn(dt, now / 1000); raf = requestAnimationFrame(step); }; new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } }, { rootMargin: margin }).observe(el); };
  const once = (el, th, fn) => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { threshold: th }); o.observe(el); };

  // ---------- confettis de dents, par-dessus tout ----------
  const fx = document.createElement('canvas'); fx.className = 'x-fx'; fx.setAttribute('aria-hidden', 'true'); document.body.append(fx); const g = fx.getContext('2d');
  const TOOTH = new Path2D('M-9.6 -5C-10.4 -12 -4 -13.6 0 -10.8C4 -13.6 10.4 -12 9.6 -5C9.2 0 7.4 2 6.8 7C6.2 13 3 14 2.4 9C2 5.4 -2 5.4 -2.4 9C-3 14 -6.2 13 -6.8 7C-7.4 2 -9.2 0 -9.6 -5Z');
  const COL = ['#ffc24b', '#ff7a45', '#ff4d6d', '#4fd1c9', '#128c89']; let parts = [], running = false;
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); fx.width = innerWidth * d; fx.height = innerHeight * d; g.setTransform(d, 0, 0, d, 0, 0); }; size(); addEventListener('resize', size);
  function burst(x, y, n = 30, v = 700, rain = false) { for (let i = 0; i < n; i++) { const a = rain ? Math.PI / 2 : R(-Math.PI, 0) * .9 - .15, s = R(.35, 1) * v; parts.push({ x: rain ? R(0, innerWidth) : x, y: rain ? R(-900, -20) : y, vx: rain ? R(-40, 40) : Math.cos(a) * s, vy: rain ? R(60, 260) : Math.sin(a) * s, r: R(0, 6.3), w: R(-7, 7), s: rain ? R(1.2, 3.4) : R(.7, 1.7), t: rain || Math.random() < .5, c: COL[i % 5], l: rain ? 6 : R(1.4, 2.4) }); } if (parts.length > 700) parts = parts.slice(-700); if (!running) { running = true; let last = performance.now(); const f = (now) => { const dt = Math.min(.04, (now - last) / 1000); last = now; g.clearRect(0, 0, innerWidth, innerHeight); parts = parts.filter(p => p.l > 0 && p.y < innerHeight + 60); for (const p of parts) { p.l -= dt; p.vy += 1150 * dt; p.vx *= .992; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.w * dt; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.scale(p.s, p.s); g.globalAlpha = clamp(p.l * 2.5); if (p.t) { g.fillStyle = '#fff'; g.fill(TOOTH); g.lineWidth = 1.4; g.strokeStyle = '#0b2e2d'; g.stroke(TOOTH); } else { g.fillStyle = p.c; g.fillRect(-6, -3.5, 12, 7); } g.restore(); } if (parts.length) requestAnimationFrame(f); else { running = false; g.clearRect(0, 0, innerWidth, innerHeight); } }; requestAnimationFrame(f); } }

  // ---------- 1. brosser le site ----------
  const hero = $('[data-brush]');
  if (hero) {
    const cv = $('.x-goo', hero), c = cv.getContext('2d'), br = $('.x-brosse', hero), hud = $('.x-hud', hero), pct = $('[data-pct]', hero), btn = $('[data-skip]', hero), bar = $('.x-bottom', hero);
    let W, H, SH, rad, cells, cols, rows, done, total, clean = false, px = 0, py = 0, lx = null, ly = null, auto = 0, user = 0, emb = [], swish = 0, fall = -1;
    const reset = () => {
      W = cv.width = hero.clientWidth; H = cv.height = hero.clientHeight; SH = H - bar.offsetHeight; rad = clamp(W * .062, 44, 104);
      cols = Math.ceil(W / 30); rows = Math.ceil(SH / 30); cells = new Uint8Array(cols * rows); done = 0; total = cols * rows; clean = false; fall = -1; auto = 0; lx = null; emb = []; user = performance.now() - 300;
      const gr = c.createLinearGradient(0, 0, W * .5, H); gr.addColorStop(0, '#ffd45f'); gr.addColorStop(.45, '#ffb03a'); gr.addColorStop(1, '#ff7a45'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.fillStyle = gr; c.fillRect(0, 0, W, H);
      const rn = (i) => { const s = Math.sin(i * 78.233) * 43758.5453; return s - Math.floor(s); };
      for (let i = 0; i < 46; i++) { const x = rn(i) * W, y = rn(i + 50) * SH, r = 20 + rn(i + 100) * rad * 1.5; c.fillStyle = `rgba(${i % 3 ? '255,226,140' : '232,96,30'},${i % 3 ? .34 : .2})`; c.beginPath(); c.ellipse(x, y, r * 1.5, r, rn(i + 9) * 3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x - r * .5, y - r * .42, r * .26, r * .11, -.5, 0, 7); c.fill(); }
      hero.classList.remove('clean'); hud.classList.remove('go'); btn.textContent = 'Passer'; pct.textContent = '0 %'; cv.style.transform = ''; br.classList.remove('on');
    };
    const wipe = (x, y) => {
      if (lx === null) { lx = x; ly = y; }
      c.globalCompositeOperation = 'destination-out'; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#000'; c.lineWidth = rad * 2; c.beginPath(); c.moveTo(lx, ly); c.lineTo(x + .1, y); c.stroke();
      for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + R(-1, 1) * rad * 1.15, y + R(-1, 1) * rad * 1.15, R(3, rad * .22), 0, 7); c.fill(); }
      const n = Math.max(1, Math.ceil(Math.hypot(x - lx, y - ly) / 24)), q = Math.ceil(rad / 30);
      for (let k = 0; k <= n; k++) { const ax = lerp(lx, x, k / n) / 30, ay = lerp(ly, y, k / n) / 30; for (let j = Math.floor(ay - q); j <= ay + q; j++) for (let i = Math.floor(ax - q); i <= ax + q; i++) if (i >= 0 && j >= 0 && i < cols && j < rows && !cells[j * cols + i] && Math.hypot(i + .5 - ax, j + .5 - ay) * 30 < rad) { cells[j * cols + i] = 1; done++; } }
      const d = Math.hypot(x - lx, y - ly); swish += d; if (swish > 130) { swish = 0; noise(.09, .05); if (!clean) burst(hero.getBoundingClientRect().left + x, hero.getBoundingClientRect().top + y, 1, 320); }
      lx = x; ly = y; const p = done / total; pct.textContent = Math.round(Math.min(1, p / .62) * 100) + ' %'; if (p > .03) hud.classList.add('go'); if (p > .62) finish();
    };
    const finish = () => { if (clean) return; clean = true; fall = 0; btn.textContent = 'Resalir'; br.classList.remove('on'); setTimeout(() => { hero.classList.add('clean'); const b = hero.getBoundingClientRect(); burst(b.left + W * .3, b.top + SH * .75, 40, 900); burst(b.left + W * .7, b.top + SH * .75, 40, 900); fanfare(); }, 420); };
    const place = (x, y, a) => { br.style.transform = `translate(${x - br.offsetWidth * .19}px, ${y - br.offsetHeight * .5}px) rotate(${a}deg)`; br.style.transformOrigin = '19% 50%'; };
    hero.addEventListener('pointermove', (e) => { if (clean) return; const b = hero.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (y > SH + 30 || e.target.closest('button')) { lx = null; return; } if (performance.now() - user > 900) lx = null; user = performance.now(); px = x; py = y; br.classList.add('on'); place(x, y, 14 + Math.sin(x * .05) * 9); wipe(x, y); });
    btn.addEventListener('click', () => { clean ? reset() : finish(); });
    loop(hero, (dt, t) => {
      if (clean) {
        if (fall >= 0) { fall += dt; cv.style.transform = `translateY(${Math.pow(fall, 2) * 190}%)`; if (fall > .9) { fall = -1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); cv.style.transform = ''; } return; }
        if (emb.length < 46) emb.push({ x: R(0, W), y: SH + 10, v: R(50, 190), s: R(1.4, 4.4), p: R(0, 6), c: COL[Math.floor(R(0, 3))] });
        c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; emb = emb.filter(e => e.y > SH * .38);
        for (const e of emb) { e.y -= e.v * dt; c.globalAlpha = clamp((e.y - SH * .38) / (SH * .5)) * .9; c.fillStyle = e.c; c.beginPath(); c.arc(e.x + Math.sin(t * 2 + e.p) * 16, e.y, e.s, 0, 7); c.fill(); } c.globalAlpha = 1; return;
      }
      if (performance.now() - user < 1800) return;
      const N = Math.ceil(SH / (rad * 1.55)), T = N * (W < 720 ? .52 : .92); auto += dt; const u = clamp(auto / T) * N, row = Math.min(N - 1, Math.floor(u)), k = u - row, e = k * k * (3 - 2 * k), dir = row % 2;
      const x = lerp(-rad * .3, W + rad * .3, dir ? 1 - e : e), y = (row + .5 + (k - .5) * .6) / N * SH + Math.sin(auto * 22) * rad * .3; if (auto <= dt * 1.5) lx = null;
      br.classList.add('on'); place(x, y, dir ? 10 : 24); wipe(x, y); if (auto > T && !clean) finish();
    });
    reset(); let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; const was = clean; reset(); if (was) { clean = true; hero.classList.add('clean'); c.clearRect(0, 0, W, H); btn.textContent = 'Resalir'; } } });
  }

  // ---------- 2. à travers le nom ----------
  const zoom = $('[data-zoom]');
  if (zoom) {
    const inn = $('.x-zoom-in', zoom), svg = $('.x-mask', zoom), zg = $('[data-zoomg]', zoom), txt = $('text', zg); let fxp = 640, fyp = 430, VH = 900, sc0 = 1;
    const fit = () => { const w = inn.clientWidth, h = inn.clientHeight; VH = 1600 * h / w; svg.setAttribute('viewBox', `0 0 1600 ${VH}`); $$('rect', svg).forEach(r => { r.setAttribute('y', -200); r.setAttribute('height', VH + 400); }); $('mask', svg).setAttribute('y', -200); $('mask', svg).setAttribute('height', VH + 400); txt.setAttribute('y', VH / 2 + 95); const b = txt.getBBox(); sc0 = Math.min(1.25, 1500 / b.width); try { const h5 = txt.getExtentOfChar(5); fxp = h5.x + h5.width * .24; fyp = VH / 2; } catch (e) { fxp = 800; } };
    fit(); if (document.fonts) document.fonts.ready.then(fit); addEventListener('resize', fit);
    loop(zoom, () => { const r = zoom.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - innerHeight)), q = clamp(p / .78), s = sc0 * Math.exp(Math.log(95) * q * q * (1.6 - .6 * q)); inn.style.setProperty('--p', p.toFixed(4)); const cx = lerp(800, fxp, clamp(q * 4)), k = clamp(q * 2.2); zg.setAttribute('transform', `translate(${lerp(800 - (800 - fxp) * sc0, 800, k)} ${VH / 2}) scale(${s}) translate(${-fxp} ${-fyp})`); svg.style.visibility = q >= 1 ? 'hidden' : ''; const im = $('img', inn); im.style.transform = `scale(${1.35 - .35 * p})`; void cx; }, '200px');
  }

  // ---------- 3. les cartes ----------
  const deck = $('[data-pack]');
  if (deck) {
    const grid = $('.tcs', deck), pack = $('[data-open]', deck), cards = () => $$('[data-card]', deck); let opened = false;
    const open = () => { if (opened) return; opened = true; pack.classList.add('open'); noise(.25, .12, 2200); const pb = pack.getBoundingClientRect(), cx = pb.left + pb.width / 2, cy = pb.top + pb.height / 2; burst(cx, cy, 70, 1000); setTimeout(() => { grid.classList.add('out'); cards().forEach((c, i) => { const b = c.getBoundingClientRect(); c.animate([{ opacity: 0, transform: `translate(${cx - b.left - b.width / 2}px, ${cy - b.top - b.height / 2}px) rotate(${R(-50, 50)}deg) scale(.5)` }, { opacity: 1, offset: .2 }, { opacity: 1, transform: 'none' }], { duration: 900, delay: i * 85, easing: 'cubic-bezier(.2,1.35,.4,1)', fill: 'backwards' }); setTimeout(() => tone(380 + i * 60, .08, 'triangle', .05), i * 85); }); fanfare(); }, 330); setTimeout(() => { pack.style.display = 'none'; const f = cards()[0]; if (f) { flip(f, true); setTimeout(() => flip(f, false), 1700); } }, 2100); };
    pack.addEventListener('click', open); once(pack, .6, () => setTimeout(open, 1300));
    $('[data-shuffle]', deck).addEventListener('click', () => { if (!opened) return open(); const cs = cards(), a = cs.map(c => c.getBoundingClientRect()); for (let i = cs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cs[i], cs[j]] = [cs[j], cs[i]]; } const was = new Map(cards().map((c, i) => [c, a[i]])); cs.forEach(c => { flip(c, false); grid.append(c); }); const gb = grid.getBoundingClientRect(); cs.forEach((c, i) => { const n = c.getBoundingClientRect(), o = was.get(c), mx = gb.left + gb.width / 2 - n.left - n.width / 2, my = gb.top + gb.height / 2 - n.top - n.height / 2; c.animate([{ transform: `translate(${o.left - n.left}px, ${o.top - n.top}px)` }, { transform: `translate(${mx + R(-30, 30)}px, ${my + R(-30, 30)}px) rotate(${R(-180, 180)}deg)`, offset: .45 }, { transform: 'none' }], { duration: 1150, delay: i * 25, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' }); setTimeout(() => noise(.05, .06, 2600), i * 45); }); });
    if (fine) deck.addEventListener('pointermove', (e) => { const c = e.target.closest('[data-card]'); cards().forEach(x => { if (x !== c && x.classList.contains('hot')) { x.classList.remove('hot'); x.style.setProperty('--rx', '0deg'); x.style.setProperty('--ry', '0deg'); } }); if (!c) return; const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; c.classList.add('hot'); c.style.setProperty('--ry', ((x - .5) * 26).toFixed(1) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 22).toFixed(1) + 'deg'); c.style.setProperty('--mx', (x * 100).toFixed(0)); });
  }

  // ---------- 4. le laser ----------
  const las = $('[data-laser]');
  if (las) {
    const cv = $('canvas', las), c = cv.getContext('2d'), words = $$('[data-burn]', las).map(el => ({ el, b: 0 })); let W = 0, H = 0, ax = 0, ay = 0, tx = 0, ty = 0, seen = -9, sp = [], hum = 0, doneAt = 0, start = 0;
    const fit = () => { W = cv.width = las.clientWidth; H = cv.height = las.clientHeight; }; new ResizeObserver(fit).observe(las); fit(); ax = W * .7; ay = H * .3;
    const aim = (e) => { const b = las.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; seen = performance.now(); }; las.addEventListener('pointermove', aim); las.addEventListener('pointerdown', aim);
    $('[data-reload]', las).addEventListener('click', () => { words.forEach(w => { w.b = 0; w.el.style.setProperty('--b', 0); }); las.classList.remove('done'); doneAt = 0; start = 0; tone(200, .3, 'sawtooth', .05, 900); });
    loop(las, (dt, t) => {
      start += dt; const lb = las.getBoundingClientRect(), vis = lb.top < innerHeight * .45 && lb.bottom > innerHeight * .5, man = performance.now() - seen < 1700, next = words.find(w => w.b < 1);
      const box = (w) => { const b = w.el.getBoundingClientRect(); return { x: b.left - lb.left, y: b.top - lb.top, w: b.width, h: b.height }; };
      let hit = null;
      if (man) { hit = words.find(w => { const b = box(w); return w.b < 1 && tx > b.x - 20 && tx < b.x + b.w + 20 && ty > b.y && ty < b.y + b.h; }); }
      else if (next && vis && start > .9) { hit = next; }
      if (hit) { const b = box(hit); tx = man ? tx : b.x; const ex = b.x + (hit.b * 1.12 - .06) * b.w, ey = b.y + b.h * (.52 + Math.sin(t * 17) * .22); ax = lerp(ax, ex, .34); ay = lerp(ay, ey, .34); if (Math.abs(ax - ex) < 90) { hit.b = Math.min(1, hit.b + dt / (man ? .75 : 1.15)); hit.el.style.setProperty('--b', hit.b.toFixed(3)); for (let i = 0; i < 5; i++) sp.push({ x: ax, y: ay, vx: R(-260, 260), vy: R(-420, 60), l: R(.3, 1), c: i % 2 ? '#ffc24b' : '#ff7a45' }); hum += dt; if (hum > .07) { hum = 0; tone(1500, .07, 'sawtooth', .02, 900); } } }
      else if (man) { ax = lerp(ax, tx, .4); ay = lerp(ay, ty, .4); }
      words.forEach(w => w.el.classList.toggle('hit', w === hit));
      if (!next && !doneAt) { doneAt = t; las.classList.add('done'); burst(lb.left + W / 2, lb.top + H * .5, 110, 1200); fanfare(); }
      c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; const on = hit || (man && !doneAt);
      if (on) { const ox = W * .97, oy = -20, f = .86 + .14 * Math.sin(t * 40); [[26, 'rgba(79,209,201,.16)'], [11, 'rgba(79,235,225,.4)'], [3.5, '#f2ffff']].forEach(([w, s]) => { c.strokeStyle = s; c.lineWidth = w * f; c.lineCap = 'round'; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ax, ay); c.stroke(); }); const gr = c.createRadialGradient(ax, ay, 0, ax, ay, 90); gr.addColorStop(0, '#fff'); gr.addColorStop(.18, 'rgba(180,255,250,.9)'); gr.addColorStop(1, 'rgba(79,209,201,0)'); c.fillStyle = gr; c.beginPath(); c.arc(ax, ay, 90, 0, 7); c.fill(); }
      sp = sp.filter(s => s.l > 0).slice(-260); for (const s of sp) { s.l -= dt * 1.5; s.vy += 900 * dt; s.x += s.vx * dt; s.y += s.vy * dt; c.globalAlpha = clamp(s.l * 1.6); c.fillStyle = s.c; c.fillRect(s.x, s.y, 4, 4); } c.globalAlpha = 1;
    });
  }

  // ---------- 5. la gravité ----------
  const pit = $('[data-pit]');
  if (pit) {
    const box = $('.pit', pit), els = $$('.ball', box); box.classList.add('live'); let W = 0, H = 0, live = false, held = null, hx = 0, hy = 0, moved = 0, calm = 0;
    const B = els.map((el, i) => ({ el, i, n: el.textContent.length, x: 0, y: 0, vx: 0, vy: 0, a: 0, r: 60 }));
    const fit = () => { W = box.clientWidth; H = box.clientHeight; const m = W < 720, base = Math.sqrt(W * H * (m ? .6 : .46) / (B.length * Math.PI)); B.forEach(b => { b.r = clamp(base * (.8 + clamp((b.n - 7) / 16) * .36), m ? 41 : 56, m ? 60 : 112); b.el.style.width = b.el.style.height = b.r * 2 + 'px'; b.el.style.fontSize = clamp(b.r * .24, 13, 23) + 'px'; }); calm = 0; };
    const drop = () => { B.forEach((b, i) => { b.x = R(b.r, W - b.r); b.y = -b.r - i * 95; b.vx = R(-160, 160); b.vy = 0; }); live = true; calm = 0; };
    fit(); new ResizeObserver(() => { const w = W; fit(); if (w !== W && live) B.forEach(b => { b.x = clamp(b.x, b.r, W - b.r); }); }).observe(box); B.forEach(b => b.el.style.transform = 'translate(-400px,-400px)'); once(box, .12, drop);
    $('[data-shake]', pit).addEventListener('click', () => { B.forEach(b => { b.vx += R(-1100, 1100); b.vy -= R(700, 1700); }); calm = 0; tone(160, .25, 'square', .05, 70); });
    box.addEventListener('pointerdown', (e) => { const el = e.target.closest('.ball'); if (!el || e.button) return; held = B[els.indexOf(el)]; const b = box.getBoundingClientRect(); hx = e.clientX - b.left; hy = e.clientY - b.top; moved = 0; calm = 0; held.lx = hx; held.ly = hy; });
    addEventListener('pointermove', (e) => { if (!held) return; const b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; moved += Math.hypot(x - hx, y - hy); hx = x; hy = y; calm = 0; });
    const drp = () => { held = null; }; addEventListener('pointerup', drp); addEventListener('pointercancel', drp);
    box.addEventListener('click', (e) => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } moved = 0; }, true);
    loop(box, (dt) => {
      if (!live || calm > 1.5) return; const n = 4, h = dt / n; let en = 0;
      for (let s = 0; s < n; s++) {
        for (const b of B) { if (b === held && moved > 8) { b.vx = (hx - b.x) * 16; b.vy = (hy - b.y) * 16; } else b.vy += 2300 * h; b.vx *= .9985; b.x += b.vx * h; b.y += b.vy * h; if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * .45; } if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * .45; } if (b.y > H - b.r) { b.y = H - b.r; if (b.vy > 260) tone(90 + b.i * 9, .07, 'sine', .05, 60); b.vy = b.vy > 60 ? -b.vy * .42 : 0; b.vx *= .985; } }
        for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], b = B[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, o = a.r + b.r - d; if (o <= 0) continue; const nx = dx / d, ny = dy / d, ma = b.r * b.r / (a.r * a.r + b.r * b.r), mb = 1 - ma; a.x -= nx * o * ma * .9; a.y -= ny * o * ma * .9; b.x += nx * o * mb * .9; b.y += ny * o * mb * .9; const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v < 0) { const k = -(1 + (v < -80 ? .35 : 0)) * v; a.vx -= nx * k * ma; a.vy -= ny * k * ma; b.vx += nx * k * mb; b.vy += ny * k * mb; } }
      }
      for (const b of B) { en = Math.max(en, Math.hypot(b.vx, b.vy)); b.a = lerp(b.a, clamp(b.vx * .05, -38, 38), .12); b.el.style.transform = `translate(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px) rotate(${b.a.toFixed(1)}deg)`; }
      calm = en < 14 && !held ? calm + dt : 0;
    });
  }

  // ---------- 7. le bouton interdit ----------
  if (red) {
    const main = $('main') || document.body; let n = 0, busy = false;
    const acts = [
      ['Ah ben bravo. Il pleut des dents.', () => { burst(0, 0, 210, 0, true); return 2600; }],
      ['Bon. Maintenant la page fait des tonneaux.', () => { const root = document.documentElement, y = scrollY - (main.getBoundingClientRect().top + scrollY) + innerHeight / 2; root.style.overflowX = 'hidden'; main.style.transformOrigin = `50% ${y}px`; const a = main.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 2400, easing: 'cubic-bezier(.6,-.2,.3,1.2)' }); a.onfinish = () => { root.style.overflowX = ''; main.style.transformOrigin = ''; }; tone(200, 1.2, 'sine', .05, 900); return 2500; }],
      ['La grosse brosse est sortie. Écartez-vous.', () => { const b = document.createElement('div'); b.className = 'x-balai'; b.setAttribute('aria-hidden', 'true'); b.innerHTML = $('.x-brosse').innerHTML; document.body.append(b); const w = innerWidth; b.animate([{ transform: 'translateX(105vw) rotate(6deg)' }, { transform: 'translate(-10vw, 18vh) rotate(-6deg)', offset: .5 }, { transform: 'translate(-110vw, 0) rotate(4deg)' }], { duration: 2800, easing: 'ease-in-out' }).onfinish = () => b.remove(); let k = 0; const iv = setInterval(() => { burst(w * (1 - k / 14), innerHeight * .4, 12, 620); noise(.12, .08); if (++k > 13) clearInterval(iv); }, 190); return 2900; }],
      ['Tout le monde danse. C’est votre faute.', () => { document.body.classList.add('danse'); setTimeout(() => document.body.classList.remove('danse'), 6000); let k = 0; const iv = setInterval(() => { tone([262, 330, 392, 330][k % 4], .14, 'square', .035); if (++k > 23) clearInterval(iv); }, 240); return 6100; }],
      ['On vous aime bien, vous. Appelez-nous : 418-663-3333.', () => { burst(innerWidth * .2, innerHeight, 80, 1500); burst(innerWidth * .8, innerHeight, 80, 1500); fanfare(); return 1500; }],
    ];
    red.addEventListener('click', () => { if (busy) return; busy = true; const [m, f] = acts[n++ % acts.length]; msg.textContent = m; tone(120, .25, 'sawtooth', .09, 50); hop(); setTimeout(() => { busy = false; }, f()); });
  }

  // ---------- 8. le générique ----------
  const cr = $('.x-credits'); if (cr) new IntersectionObserver(([e]) => cr.classList.toggle('on', e.isIntersecting), { threshold: .3 }).observe(cr);

  // ---------- la mascotte : une dent qui regarde tout ----------
  let mas = null; function hop() { if (!mas) return; mas.classList.remove('hop'); void mas.offsetWidth; mas.classList.add('hop'); tone(300, .2, 'sine', .06, 760); setTimeout(() => mas.classList.remove('hop'), 720); }
  if (fine && innerWidth > 1420) {
    mas = document.createElement('div'); mas.className = 'x-mascotte'; mas.setAttribute('aria-hidden', 'true');
    mas.innerHTML = '<svg viewBox="0 0 100 112"><path d="M10 34C8 8 34 2 50 12C66 2 92 8 90 34C89 52 82 62 79 82C76 104 66 112 61 92C58 76 42 76 39 92C34 112 24 104 21 82C18 62 11 52 10 34Z" fill="#fff" stroke="#0b2e2d" stroke-width="4"/><g><circle cx="35" cy="38" r="11" fill="#dff6f3"/><circle cx="65" cy="38" r="11" fill="#dff6f3"/><g data-eyes fill="#0b2e2d"><circle cx="35" cy="38" r="6"/><circle cx="65" cy="38" r="6"/></g></g><path d="M38 57Q50 68 62 57" fill="none" stroke="#0b2e2d" stroke-width="4" stroke-linecap="round"/><g class="lun"><path d="M18 30H82V36C82 48 56 50 54 37H46C44 50 18 48 18 36Z" fill="#0b2e2d"/><path d="M25 35L33 33M60 35L68 33" stroke="#4fd1c9" stroke-width="3" stroke-linecap="round"/></g></svg>';
    document.body.append(mas); const eyes = $('[data-eyes]', mas);
    addEventListener('pointermove', (e) => { const b = mas.getBoundingClientRect(), a = Math.atan2(e.clientY - b.top - 34, e.clientX - b.left - 42); eyes.setAttribute('transform', `translate(${(Math.cos(a) * 5).toFixed(1)} ${(Math.sin(a) * 5).toFixed(1)})`); }, { passive: true });
    mas.addEventListener('click', () => { hop(); const b = mas.getBoundingClientRect(); burst(b.left + 42, b.top, 24, 800); });
    if (las) new IntersectionObserver(([e]) => mas.classList.toggle('shades', e.isIntersecting), { threshold: .4 }).observe(las);
  }
})();
