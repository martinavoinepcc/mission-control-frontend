/* Centre dentaire Blanchette — interactions (maquette). Aucune dépendance. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;
  const CLINIC = {
    tel: '+14186633333', telLabel: '418-663-3333',
    mail: 'reception@centredentaireblanchette.ca',
    messenger: 'https://m.me/119052761557792?ref=bouton_rdv',
    // heures réelles : lundi à jeudi 8 h à 17 h, vendredi 8 h à 14 h
    hours: { 1: [8, 17], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 14] }
  };
  const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3600);
  }
  window.cdbToast = toast;

  /* ---------- Préchargeur (une fois par visite) ---------- */
  const pre = $('.preloader');
  let seen = false;
  try { seen = sessionStorage.getItem('cdb-seen') === '1'; } catch (e) {}
  if (pre) {
    if (seen || reduce) { pre.remove(); }
    else {
      try { sessionStorage.setItem('cdb-seen', '1'); } catch (e) {}
      document.body.classList.add('locked');
      const finish = () => { pre.classList.add('done'); document.body.classList.remove('locked'); setTimeout(() => pre.remove(), 1300); document.dispatchEvent(new Event('cdb:ready')); };
      setTimeout(finish, 1500);
    }
  }
  const ready = !pre || seen || reduce;

  /* ---------- Transitions entre pages ---------- */
  const curtain = $('.curtain');
  if (curtain && !reduce) {
    if (sessionStorage && (() => { try { return sessionStorage.getItem('cdb-nav') === '1'; } catch (e) { return false; } })()) {
      curtain.classList.add('cover');
      try { sessionStorage.removeItem('cdb-nav'); } catch (e) {}
      requestAnimationFrame(() => requestAnimationFrame(() => { curtain.classList.remove('cover'); curtain.classList.add('leave'); setTimeout(() => curtain.classList.remove('leave'), 900); }));
    }
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/^https?:/.test(url.protocol)) return;
      if (url.pathname === location.pathname && url.hash) return;
      if (!url.pathname.includes('/nouveau-site-cdb/') && location.pathname.includes('/nouveau-site-cdb/')) return;
      e.preventDefault();
      try { sessionStorage.setItem('cdb-nav', '1'); } catch (err) {}
      curtain.classList.add('cover');
      setTimeout(() => { location.href = url.href; }, 480);
    });
    window.addEventListener('pageshow', (ev) => { if (ev.persisted) curtain.classList.remove('cover', 'leave'); });
  }

  /* ---------- En-tête ---------- */
  const header = $('.header');
  let lastY = scrollY;
  function onScrollHeader() {
    const y = scrollY;
    if (!header) return;
    header.classList.toggle('scrolled', y > 30);
    if (!document.body.classList.contains('menu-open')) header.classList.toggle('hide', y > 400 && y > lastY + 4);
    if (y < lastY - 4 || y < 400) header.classList.remove('hide');
    lastY = y;
  }

  /* ---------- Menu mobile ---------- */
  const burger = $('.burger');
  if (burger) {
    const setMenu = (open) => {
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      $('.mmenu').setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('locked', open);
    };
    burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
    $$('.mmenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false); });
  }

  /* ---------- Texte découpé en mots ---------- */
  $$('[data-split]').forEach(el => {
    const walk = (node) => {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.textContent = part; w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    el.classList.add('split');
    $$('.w > span', el).forEach((s, i) => { s.style.transitionDelay = (0.05 + i * 0.045) + 's'; });
  });

  /* ---------- Révélations au défilement ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { const t = en.target; if (!t.dataset.rvProxy) t.classList.add('in'); (t._rvKids || []).forEach(k => k.classList.add('in')); io.unobserve(t); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  /* Un élément masqué par clip-path ne « croise » jamais l'écran : on observe son parent à la place. */
  const startReveals = () => {
    $$('.rv, .split, .mask-img').forEach(el => io.observe(el));
    $$('.clip-up').forEach(el => { const par = el.parentElement; if (!par.matches('.rv, .split, .mask-img')) par.dataset.rvProxy = '1'; (par._rvKids = par._rvKids || []).push(el); io.observe(par); });
  };
  if (ready) startReveals(); else document.addEventListener('cdb:ready', () => setTimeout(startReveals, 250), { once: true });

  /* ---------- Mots qui s'allument ---------- */
  const statements = $$('[data-words]');
  statements.forEach(el => {
    const ems = (el.dataset.words || '').split('|').map(s => s.trim().toLowerCase()).filter(Boolean);
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="wd${ems.some(e => w.toLowerCase().replace(/[.,]/g, '') === e) ? ' em' : ''}">${w}</span>`).join(' ');
  });

  /* ---------- Compteurs ---------- */
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target; cio.unobserve(el);
      const to = parseFloat(el.dataset.count); const from = parseFloat(el.dataset.from || 0);
      if (reduce) { el.textContent = to; return; }
      const t0 = performance.now(), dur = 1800;
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(from + (to - from) * e); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.4 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- Boucle de défilement : parallaxe, photo qui s'ouvre, défilement horizontal ---------- */
  const parallax = $$('[data-parallax]');
  const expands = $$('.expand');
  const hs = $$('.hscroll');
  const readbar = $('.readbar');
  const wide = () => innerWidth > 900 && !reduce;
  function sizeH() {
    hs.forEach(h => {
      const track = $('.track', h);
      if (!wide()) { h.style.height = ''; track.style.transform = ''; return; }
      const dist = track.scrollWidth - innerWidth;
      h.style.height = (innerHeight + Math.max(0, dist)) + 'px';
      h._dist = dist;
    });
  }
  function frame() {
    const vh = innerHeight;
    onScrollHeader();
    if (!reduce) parallax.forEach(el => {
      const r = el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
      const sp = parseFloat(el.dataset.parallax) || 0.1;
      el.style.transform = `translate3d(0, ${((r.top + r.height / 2) - vh / 2) * -sp}px, 0) scale(${el.dataset.scale || 1})`;
    });
    expands.forEach(ex => {
      const r = ex.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      const e = 1 - Math.pow(1 - Math.min(1, p * 1.35), 3);
      ex.style.setProperty('--ci', (18 * (1 - e)) + '%');
      ex.style.setProperty('--cx', (22 * (1 - e)) + '%');
      ex.style.setProperty('--cr', (300 * (1 - e)) + 'px');
      ex.style.setProperty('--cs', (1.25 - 0.25 * e).toFixed(3));
      ex.style.setProperty('--co', Math.max(0, (p - 0.45) / 0.35).toFixed(3));
    });
    if (wide()) hs.forEach(h => {
      const r = h.getBoundingClientRect(); const dist = h._dist || 0;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, h.offsetHeight - vh)));
      $('.track', h).style.transform = `translate3d(${-dist * p}px,0,0)`;
      h.style.setProperty('--p', p.toFixed(3));
    });
    if (readbar) {
      const art = $('article'); if (art) { const r = art.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh))); readbar.style.setProperty('--rp', p.toFixed(3)); }
    }
  }
  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; frame(); }); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', () => { sizeH(); req(); });
  addEventListener('load', () => { sizeH(); req(); });
  sizeH(); frame();

  /* ---------- Mots qui s'allument (au défilement) ---------- */
  if (statements.length) {
    const lit = () => statements.forEach(el => {
      const r = el.getBoundingClientRect(); const vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const wds = $$('.wd', el); const n = Math.round(p * wds.length * 1.1);
      wds.forEach((w, i) => w.classList.toggle('lit', reduce || i < n));
    });
    addEventListener('scroll', () => requestAnimationFrame(lit), { passive: true }); lit();
  }

  /* ---------- Phrases qui tournent ---------- */
  $$('.rbox').forEach(box => {
    const items = $$('span', box); if (items.length < 2) return;
    let i = 0; items[0].classList.add('on');
    setInterval(() => {
      const cur = items[i]; cur.classList.remove('on'); cur.classList.add('out');
      setTimeout(() => cur.classList.remove('out'), 900);
      i = (i + 1) % items.length; items[i].classList.add('on');
    }, 2600);
  });

  /* ---------- Heures d'ouverture en direct (heure de Québec) ---------- */
  function nowQc() {
    const s = new Date().toLocaleString('en-CA', { timeZone: 'America/Toronto', hour12: false, weekday: 'short', hour: '2-digit', minute: '2-digit' });
    const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const m = s.match(/(\w{3}).*?(\d{1,2}):(\d{2})/);
    if (!m) { const d = new Date(); return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 }; }
    return { day: map[m[1]], h: (parseInt(m[2], 10) % 24) + parseInt(m[3], 10) / 60 };
  }
  function openStatus() {
    const { day, h } = nowQc(); const today = CLINIC.hours[day];
    if (today && h >= today[0] && h < today[1]) return { open: true, text: 'Ouvert maintenant', sub: `Jusqu’à ${today[1]} h aujourd’hui` };
    if (today && h < today[0]) return { open: false, text: 'Fermé pour l’instant', sub: `Ouvre aujourd’hui à ${today[0]} h` };
    for (let k = 1; k <= 7; k++) { const d = (day + k) % 7; if (CLINIC.hours[d]) return { open: false, text: 'Fermé pour l’instant', sub: `Ouvre ${k === 1 ? 'demain' : JOURS[d]} à ${CLINIC.hours[d][0]} h` }; }
    return { open: false, text: 'Fermé', sub: '' };
  }
  $$('[data-open-status]').forEach(el => {
    const s = openStatus();
    el.innerHTML = `<span class="st ${s.open ? 'is-open' : ''}"><i></i>${s.text}</span><small>${s.sub}</small>`;
  });
  const dnow = nowQc().day;
  $$('.hours li[data-day]').forEach(li => li.classList.toggle('today', parseInt(li.dataset.day, 10) === dnow));

  /* ---------- Carrousel à glisser ---------- */
  $$('[data-drag]').forEach(el => {
    let down = false, sx = 0, sl = 0, moved = 0, v = 0, lx = 0, raf;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = lx = e.clientX; sl = el.scrollLeft; cancelAnimationFrame(raf); });
    addEventListener('pointermove', e => {
      if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      if (moved > 5) el.classList.add('grabbing');
      v = e.clientX - lx; lx = e.clientX; el.scrollLeft = sl - dx;
    });
    addEventListener('pointerup', () => {
      if (!down) return; down = false;
      setTimeout(() => el.classList.remove('grabbing'), 0);
      const glide = () => { v *= 0.94; el.scrollLeft -= v; if (Math.abs(v) > 0.5) raf = requestAnimationFrame(glide); };
      if (!reduce) glide();
    });
    el.addEventListener('click', e => { if (moved > 5) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  /* ---------- Boutons magnétiques ---------- */
  if (fine && !reduce) $$('[data-magnetic]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* ---------- Curseur ---------- */
  if (fine && !reduce) {
    const c = document.createElement('div'); c.className = 'cursor'; c.innerHTML = '<b></b>';
    const d = document.createElement('div'); d.className = 'cursor-dot';
    document.body.append(c, d); root.classList.add('has-cursor');
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('pointermove', e => { if (!e.clientX && !e.clientY) return; root.classList.add('cursor-live'); mx = e.clientX; my = e.clientY; d.style.transform = `translate(${mx}px,${my}px)`; }, { passive: true });
    const loop = () => { cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18; c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('pointerover', e => {
      const lab = e.target.closest('[data-cursor]');
      const hot = e.target.closest('a, button, input, select, textarea, label');
      c.classList.toggle('label', !!lab); $('b', c).textContent = lab ? lab.dataset.cursor : '';
      c.classList.toggle('big', !lab && !!hot);
    });
    document.addEventListener('pointerleave', () => root.classList.remove('cursor-live'));
  }

  /* ---------- Copier ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const txt = b.dataset.copy;
    try { await navigator.clipboard.writeText(txt); toast('Copié : ' + txt); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Copié : ' + txt); } catch (er) { toast(txt); } ta.remove(); }
  }));

  /* ---------- Équipe : filtres, inclinaison, fenêtre bio ---------- */
  const grid = $('.team-grid');
  if (grid) {
    const chips = $$('.chip');
    chips.forEach(ch => ch.addEventListener('click', () => {
      const f = ch.dataset.filter;
      chips.forEach(c => c.setAttribute('aria-pressed', String(c === ch)));
      const items = $$('.member, .group-label', grid);
      const first = new Map(items.map(el => [el, el.getBoundingClientRect()]));
      items.forEach(el => el.classList.toggle('is-hidden', !(f === 'all' || el.dataset.group === f)));
      if (reduce) return;
      items.forEach(el => {
        if (el.classList.contains('is-hidden')) return;
        const a = first.get(el), b = el.getBoundingClientRect();
        if (!a.width) { el.animate([{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.75,.15,1)' }); return; }
        el.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.2,.75,.15,1)' });
      });
    }));
    if (fine && !reduce) $$('.member .ph').forEach(ph => {
      ph.addEventListener('pointermove', e => {
        const r = ph.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        ph.style.transform = `perspective(900px) rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 10}deg)`;
        ph.style.setProperty('--mx', (x * 100) + '%'); ph.style.setProperty('--my', (y * 100) + '%');
      });
      ph.addEventListener('pointerleave', () => { ph.style.transform = ''; });
    });

    const bio = $('#bio'), scrim = $('.scrim');
    const data = JSON.parse($('#team-data').textContent);
    const withBio = data.filter(p => p.bio);
    let lastFocus = null, current = -1;
    const esc = s => s.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    function openBio(slug, push = true) {
      const idx = withBio.findIndex(p => p.slug === slug); if (idx < 0) return;
      const p = withBio[idx]; current = idx; lastFocus = document.activeElement;
      $('.bp img', bio).src = p.img; $('.bp img', bio).alt = 'Portrait de ' + p.name;
      $('.bt', bio).innerHTML = `
        <span class="eyebrow">${esc(p.role)}</span>
        <h2 class="h-l" id="bio-title">${esc(p.name)}</h2>
        ${p.creds.length ? `<ul class="creds">${p.creds.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
        ${p.paras.map(t => `<p class="lead">${esc(t)}</p>`).join('')}
        ${p.quote.length ? `<blockquote class="quote">${p.quote.map(t => `<p>${esc(t)}</p>`).join('')}</blockquote>` : ''}
        <div class="navb">
          <button class="btn ghost sm" data-step="-1" type="button">← Précédent</button>
          <button class="btn ghost sm" data-step="1" type="button">Suivant →</button>
          <a class="btn emerald sm" href="${CLINIC.messenger}" target="_blank" rel="noopener">Prendre rendez-vous</a>
        </div>`;
      $$('[data-step]', bio).forEach(b => b.addEventListener('click', () => { const n = withBio[(current + parseInt(b.dataset.step, 10) + withBio.length) % withBio.length]; $('.bt', bio).scrollTop = 0; openBio(n.slug); }));
      bio.classList.add('open'); scrim.classList.add('on'); document.body.classList.add('locked');
      bio.setAttribute('aria-hidden', 'false');
      if (push) history.replaceState(null, '', '#' + p.slug);
      setTimeout(() => $('.x', bio).focus({ preventScroll: true }), 60);
    }
    function closeBio() {
      if (!bio.classList.contains('open')) return;
      bio.classList.remove('open'); scrim.classList.remove('on'); document.body.classList.remove('locked');
      bio.setAttribute('aria-hidden', 'true');
      history.replaceState(null, '', location.pathname + location.search);
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
    $$('.member[data-slug]').forEach(m => m.addEventListener('click', () => openBio(m.dataset.slug)));
    $('.x', bio).addEventListener('click', closeBio);
    scrim.addEventListener('click', closeBio);
    document.addEventListener('keydown', e => {
      if (!bio.classList.contains('open')) return;
      if (e.key === 'Escape') closeBio();
      if (e.key === 'ArrowRight') $('[data-step="1"]', bio).click();
      if (e.key === 'ArrowLeft') $('[data-step="-1"]', bio).click();
      if (e.key === 'Tab') {
        const f = $$('button, a[href]', bio); const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    if (location.hash.length > 1) setTimeout(() => openBio(decodeURIComponent(location.hash.slice(1)), false), ready ? 300 : 1700);
  }

  /* ---------- Formulaire de contact (maquette : ouvre le courriel) ---------- */
  const form = $('#contact-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    const check = (name, test, msg) => {
      const f = form.elements[name]; const box = f.closest('.field'); const err = $('.err', box);
      const good = test(f.value.trim()); box.classList.toggle('bad', !good); err.textContent = good ? '' : msg; if (!good && ok) { f.focus(); ok = false; }
    };
    check('nom', v => v.length > 1, 'Indiquez votre nom.');
    check('telephone', v => v === '' || v.replace(/\D/g, '').length >= 10, 'Numéro à 10 chiffres, s’il vous plaît.');
    check('courriel', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Adresse courriel invalide.');
    check('message', v => v.length > 4, 'Écrivez votre message ou question.');
    if (!ok) return;
    const v = n => form.elements[n].value.trim();
    const sujet = `Demande de rendez-vous${v('service') ? ' — ' + v('service') : ''} — ${v('nom')}`;
    const corps = `Nom : ${v('nom')}\nTéléphone : ${v('telephone') || '—'}\nCourriel : ${v('courriel')}\nService : ${v('service') || '—'}\n\n${v('message')}`;
    const href = `mailto:${CLINIC.mail}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    form.dataset.mailto = href;
    toast('Votre application de courriel s’ouvre avec votre message prêt à envoyer.');
    location.href = href;
  });

  /* ---------- Clavardage « Brigitte » (maquette) ---------- */
  const fab = $('.chat-fab'), chat = $('.chat');
  if (fab && chat) {
    const body = $('.cb', chat);
    const bub = $('.bub', fab);
    setTimeout(() => { if (!chat.classList.contains('open')) { bub.classList.add('on'); setTimeout(() => bub.classList.remove('on'), 5200); } }, 6500);
    const add = (html, who = 'bot') => { const m = document.createElement('div'); m.className = 'msg ' + who; m.innerHTML = html; body.appendChild(m); body.scrollTop = body.scrollHeight; return m; };
    const botSay = (html, after) => {
      const t = add('<i></i><i></i><i></i>'); t.classList.add('typing');
      setTimeout(() => { t.remove(); add(html); if (after) after(); body.scrollTop = body.scrollHeight; }, reduce ? 50 : 750);
    };
    const quick = (items) => { const q = document.createElement('div'); q.className = 'qr'; q.innerHTML = items; body.appendChild(q); body.scrollTop = body.scrollHeight; bindQ(q); };
    const MAIN = `<button type="button" data-q="rdv">Prendre/Annuler RDV</button><button type="button" data-q="urgence">J’ai une urgence</button><button type="button" data-q="question">J’ai une question</button>`;
    const LINKS = {
      msg: `<a href="${CLINIC.messenger}" target="_blank" rel="noopener" data-cta="messenger">Ouvrir Messenger</a>`,
      tel: `<a href="tel:${CLINIC.tel}" data-cta="tel">Appeler le ${CLINIC.telLabel}</a>`,
      mail: `<a href="mailto:${CLINIC.mail}" data-cta="mail">Écrire un courriel</a>`
    };
    const REPLIES = {
      rdv: ['Prendre/Annuler RDV', 'Pour prendre ou annuler un rendez-vous, écrivez-nous sur Messenger ou appelez la réception.', LINKS.msg + LINKS.tel],
      urgence: ['J’ai une urgence', 'Pour une urgence, appelez-nous directement. Nous sommes ouverts du lundi au jeudi de 8 h à 17 h et le vendredi de 8 h à 14 h.', LINKS.tel],
      question: ['J’ai une question', 'Posez-nous votre question par courriel ou sur Messenger, et l’équipe vous répond.', LINKS.mail + LINKS.msg]
    };
    function bindQ(q) {
      $$('button[data-q]', q).forEach(b => b.addEventListener('click', () => {
        const r = REPLIES[b.dataset.q]; q.remove(); add(r[0], 'me');
        botSay(r[1], () => { quick(r[2] + '<button type="button" data-q="menu">Autre chose</button>'); });
      }));
      $$('button[data-q="menu"]', q).forEach(b => b.addEventListener('click', () => { q.remove(); botSay('Comment puis-je vous aider?', () => quick(MAIN)); }));
    }
    let started = false;
    const setChat = (open) => {
      chat.classList.toggle('open', open); fab.setAttribute('aria-expanded', String(open)); chat.setAttribute('aria-hidden', String(!open));
      bub.classList.remove('on');
      if (open && !started) { started = true; botSay('Bonjour, je suis Brigitte, votre assistante virtuelle. Comment puis-je vous aider aujourd’hui?', () => quick(MAIN)); }
      if (open) setTimeout(() => $('.ch button', chat).focus({ preventScroll: true }), 300);
    };
    fab.addEventListener('click', () => setChat(!chat.classList.contains('open')));
    $('.ch button', chat).addEventListener('click', () => { setChat(false); fab.focus(); });
    $('.cf form', chat).addEventListener('submit', e => {
      e.preventDefault(); const inp = $('input', chat); const t = inp.value.trim(); if (!t) return;
      add(t.replace(/[<>&]/g, ''), 'me'); inp.value = '';
      botSay('Merci! Dans cette maquette, la discussion en direct n’est pas encore branchée. Pour une réponse rapide, écrivez-nous sur Messenger ou appelez-nous.', () => quick(LINKS.msg + LINKS.tel));
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && chat.classList.contains('open')) setChat(false); });
  }

  /* ---------- Pastille maquette ---------- */
  const pill = $('.preview-pill button');
  if (pill) pill.addEventListener('click', () => pill.parentElement.remove());
})();
