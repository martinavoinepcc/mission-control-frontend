/* Centre dentaire Blanchette — interactions (maquette). Aucune dépendance. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');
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

  /* ---------- En-tête ---------- */
  const header = $('.header');
  let lastY = scrollY;
  function onScrollHeader() {
    const y = scrollY;
    if (!header) return;
    header.classList.toggle('scrolled', y > 30);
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

  /* ---------- Apparition douce au défilement ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
  $$('.rv').forEach(el => io.observe(el));

  /* ---------- Défilement : en-tête et barre de lecture ---------- */
  const readbar = $('.readbar');
  function frame() {
    onScrollHeader();
    if (readbar) { const art = $('article'); if (art) { const r = art.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); readbar.style.setProperty('--rp', p.toFixed(3)); } }
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; frame(); }); } }, { passive: true });
  frame();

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
    el.innerHTML = `<span class="st ${s.open ? 'is-open' : ''}"><i></i>${s.text}</span><span>${s.sub}</span>`;
  });
  const dnow = nowQc().day;
  $$('.hours li[data-day]').forEach(li => li.classList.toggle('today', parseInt(li.dataset.day, 10) === dnow));

  /* ---------- Copier ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const txt = b.dataset.copy;
    try { await navigator.clipboard.writeText(txt); toast('Copié : ' + txt); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Copié : ' + txt); } catch (er) { toast(txt); } ta.remove(); }
  }));

  /* ---------- Équipe : filtres et fenêtre bio ---------- */
  const grid = $('.team-grid');
  if (grid) {
    const chips = $$('.chip');
    chips.forEach(ch => ch.addEventListener('click', () => {
      const f = ch.dataset.filter;
      chips.forEach(c => c.setAttribute('aria-pressed', String(c === ch)));
      const items = $$('.member, .group-label', grid);
      items.forEach(el => el.classList.toggle('is-hidden', !(f === 'all' || el.dataset.group === f)));
      if (reduce) return;
      items.forEach(el => { if (!el.classList.contains('is-hidden')) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' }); });
    }));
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
        <h2 id="bio-title">${esc(p.name)}</h2>
        ${p.creds.length ? `<ul class="creds">${p.creds.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
        ${p.paras.map(t => `<p>${esc(t)}</p>`).join('')}
        ${p.quote.length ? `<blockquote class="quote">${p.quote.map(t => `<p>${esc(t)}</p>`).join('')}</blockquote>` : ''}
        <div class="navb">
          <button class="btn outline sm" data-step="-1" type="button">← Précédent</button>
          <button class="btn outline sm" data-step="1" type="button">Suivant →</button>
          <a class="btn sm" href="${CLINIC.messenger}" target="_blank" rel="noopener">Prendre rendez-vous</a>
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
    if (location.hash.length > 1) setTimeout(() => openBio(decodeURIComponent(location.hash.slice(1)), false), 300);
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
