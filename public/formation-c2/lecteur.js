'use strict';
/* Lecteur de leçons animées — Formation C2.
   Une leçon = un fichier audio de narration + des scènes faites de « temps forts » (beats).
   Chaque temps fort a une heure de début (t) et révèle l'élément suivant du gabarit visuel.
   Tout l'affichage se déduit de l'heure courante de l'audio : reculer ré-affiche simplement l'état
   correspondant. Règle : on peut reculer librement, jamais avancer au-delà du point le plus loin
   déjà écouté (sauf une fois la leçon terminée).

   Format (produit par tools/formation-c2-video/construire.py) :
   { id, module, titre, duree, audio, scenes:[ { g:'gabarit', chap:'titre du chapitre', acc:'#couleur',
       d:{…données du gabarit…}, beats:[ { t:secondes, say:'texte narré', k:temps fort } ] } ] } */
window.LV = (function(){
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const K = (it, def) => ' data-k="' + (it && it.k != null ? it.k : def) + '"';
  const tete = d => '<div class="hd">' + (d.kick ? '<div class="kick">' + esc(d.kick) + '</div>' : '') + (d.titre ? '<h2 class="tt">' + esc(d.titre) + '</h2>' : '') + (d.sous ? '<div class="sous">' + esc(d.sous) + '</div>' : '') + '</div>';

  /* ─────────── Gabarits visuels ─────────── */
  const G = {
    titre: d => (d.num ? '<div class="num">' + esc(d.num) + '</div>' : '') + '<div class="kick">' + esc(d.kick || '') + '</div><h2>' + esc(d.titre) + '</h2><div class="trait"></div>' + (d.sous ? '<div class="sous"' + K(d.sousK != null ? { k:d.sousK } : null, 1) + '>' + esc(d.sous) + '</div>' : ''),
    points: d => tete(d) + '<ul>' + d.items.map((it, i) => '<li data-f' + K(it, i + 1) + '><span class="pc">' + esc(it.n || (i + 1)) + '</span><div><b>' + esc(it.t) + '</b>' + (it.s ? '<span>' + esc(it.s) + '</span>' : '') + '</div></li>').join('') + '</ul>',
    frise: d => tete(d) + '<div class="fr"><div class="jauge"></div>' + d.ev.map((e, i) => '<div class="ev" data-f' + K(e, i + 1) + '><span class="dt">' + esc(e.d) + '</span><b>' + esc(e.t) + '</b>' + (e.s ? '<span>' + esc(e.s) + '</span>' : '') + '</div>').join('') + '</div>',
    chaine: d => { let k = 0; return tete(d) + '<div class="ch">' + d.rangs.map((r, i) => (i ? '<div class="fl"' + K(r[0], k + 1) + '>▼</div>' : '') + '<div class="rang">' + r.map(b => { if(b.k == null) k++; return '<div class="bx' + (b.civ ? ' civ' : '') + '"' + K(b, k) + '><b>' + esc(b.t) + '</b>' + (b.s ? '<span>' + esc(b.s) + '</span>' : '') + '</div>'; }).join('') + '</div>').join('') + '</div>'; },
    echelle: d => tete(d) + '<div class="ec">' + d.marches.map((m, i) => '<div class="mar' + (m.nat ? ' nat' : '') + '" style="width:' + (m.w || (100 - i * 11)) + '%"' + K(m, i + 1) + '><b>' + esc(m.t) + '</b>' + (m.s ? '<span>' + esc(m.s) + '</span>' : '') + '</div>' + (d.coupe && d.coupe.apres === i ? '<div class="coupe"' + K(d.coupe, i + 2) + '>' + esc(d.coupe.t) + '</div>' : '')).join('') + '</div>',
    duo: d => { const col = (c, cl, off) => '<div class="col ' + cl + '"><div class="p-tete"' + K(c, 0) + '>' + esc(c.t) + '</div>' + c.items.map((x, i) => { const it = typeof x === 'string' ? { t:x } : x; return '<div class="it" data-f' + K(it, d.pair ? i + 1 : 2 * i + 1 + off) + '>' + esc(it.t) + '</div>'; }).join('') + '</div>'; return tete(d) + '<div class="cols">' + col(d.a, 'a', 0) + col(d.b, 'b', 1) + '</div>'; },
    cycle: d => { const n = d.noeuds.length; return '<div class="tt">' + tete(d) + '</div><div class="cy"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="1.2" stroke-dasharray="2 2"/><circle class="arc" cx="50" cy="50" r="36" fill="none" stroke="var(--lv-acc,#7CCBE6)" stroke-width="1.6" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 50 50)" style="transition:stroke-dasharray .8s cubic-bezier(.2,.7,.2,1)"/></svg>' + d.noeuds.map((nd, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return '<div class="nd" style="left:' + (50 + 36 * Math.cos(a)) + '%;top:' + (50 + 36 * Math.sin(a)) + '%"' + K(nd, i + 1) + '><b>' + esc(nd.t) + '</b>' + (nd.s ? '<span>' + esc(nd.s) + '</span>' : '') + '</div>'; }).join('') + (d.centre ? '<div class="centre"' + K(d.centreK != null ? { k:d.centreK } : null, n + 1) + '>' + esc(d.centre) + '</div>' : '') + '</div>'; },
    chiffre: d => (d.kick ? '<div class="kick">' + esc(d.kick) + '</div>' : '') + '<div class="gros" data-k="0">' + esc(d.gros) + '</div>' + (d.leg ? '<div class="leg" data-k="1">' + esc(d.leg) + '</div>' : '') + (d.det ? '<div class="det" data-k="2">' + esc(d.det) + '</div>' : ''),
    citation: d => '<blockquote data-k="0">' + esc(d.texte) + '</blockquote>' + (d.qui ? '<div class="qui" data-k="1">' + esc(d.qui) + '</div>' : ''),
    curseur: d => tete(d) + '<div><div class="pole"><span>' + esc(d.g) + '</span><span>' + esc(d.dr) + '</span></div><div class="ax">' + d.pts.map((p, i) => '<div class="mq" style="left:' + p.x + '%"' + K(p, i + 1) + '><i>' + esc(p.t) + '</i></div>').join('') + '</div></div><div class="cartes">' + d.pts.map((p, i) => '<div class="ca" data-f' + K(p, i + 1) + '><b>' + esc(p.t) + '</b><span>' + esc(p.s || '') + '</span></div>').join('') + '</div>',
    tableau: d => tete(d) + '<table><thead><tr>' + d.cols.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' + d.lignes.map((l, i) => '<tr data-f data-k="' + (i + 1) + '">' + l.map((c, j) => '<td>' + (j ? esc(c) : '<b>' + esc(c) + '</b>') + '</td>').join('') + '</tr>').join('') + '</tbody></table>',
    question: d => '<div class="kick">' + esc(d.kick || '') + '</div><div class="q" data-k="0">' + esc(d.q) + '</div><svg class="anneau" data-k="1" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,.15)"/><circle class="tour" cx="50" cy="50" r="42" stroke="var(--lv-acc,#7CCBE6)" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 50 50)"/></svg><div class="rep" data-k="2">' + esc(d.rep) + '</div>',
    reseau: d => { const c = d.centre, Y = y => (100 * y / 72), pt = i => i < 0 || i == null ? c : d.noeuds[i];
      const ligne = (a, b, k, casse) => '<line class="ln' + (casse ? ' casse' : '') + '" pathLength="1" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" data-k="' + k + '"/>';
      return tete(d) + '<div class="rs"><svg viewBox="0 0 100 72" preserveAspectRatio="none">' + d.noeuds.map((n, i) => n.seul ? '' : ligne(pt(n.de), n, n.k != null ? n.k : i + 1, n.casse)).join('') + (d.liens || []).map(l => ligne(d.noeuds[l[0]], d.noeuds[l[1]], l[2])).join('') + '</svg>'
        + (d.portee ? '<div class="por" style="left:' + c.x + '%;top:' + Y(c.y) + '%;width:' + 2 * d.portee.r + '%;height:' + Math.min(96, Y(2 * d.portee.r)) + '%" data-k="' + d.portee.k + '"><i>' + esc(d.portee.t || '') + '</i></div>' : '')
        + d.noeuds.map((n, i) => (n.casse ? '<div class="x" style="left:' + (pt(n.de).x + n.x) / 2 + '%;top:' + Y((pt(n.de).y + n.y) / 2) + '%" data-k="' + (n.k != null ? n.k : i + 1) + '">✕</div>' : '') + '<div class="nd2' + (n.casse ? ' perdu' : '') + '" style="left:' + n.x + '%;top:' + Y(n.y) + '%" data-k="' + (n.k != null ? n.k : i + 1) + '">' + esc(n.t) + '</div>').join('')
        + '<div class="nd2 ctr" style="left:' + c.x + '%;top:' + Y(c.y) + '%" data-k="0">' + esc(c.t) + '</div>' + (d.alerte ? '<div class="alr" style="top:' + (d.alerte.y != null ? Y(d.alerte.y) : 30) + '%" data-k="' + d.alerte.k + '">' + esc(d.alerte.t) + '</div>' : '') + '</div>'; },
    recap: d => tete(d) + '<ul>' + d.items.map((it, i) => '<li' + K(typeof it === 'object' ? it : null, i + 1) + '>' + esc(typeof it === 'object' ? it.t : it) + '</li>').join('') + '</ul>'
  };

  const IC = {
    jeu:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/></svg>',
    recul:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M3.5 3.5v4h4"/><text x="12.2" y="15.4" font-size="7.2" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text></svg>',
    plein:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'
  };
  const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const TXT = {
    fr: { lire:'Lire', pause:'Pause', recul:'Reculer de 10 secondes', cc:'Sous-titres', vitesse:'Vitesse de lecture', plein:'Plein écran', bloque:'Tu peux reculer autant que tu veux, mais pas avancer au-delà de ce que tu as déjà écouté.', fin:'Leçon terminée', quiz:'Passer le questionnaire', revoir:'Revoir la leçon', charge:'Chargement de la narration…', erreur:'La narration ne se charge pas. Vérifie ta connexion, puis réessaie.', tourne:'Astuce : tourne ton téléphone pour un affichage plus grand.' },
    en: { lire:'Play', pause:'Pause', recul:'Back 10 seconds', cc:'Captions', vitesse:'Playback speed', plein:'Full screen', bloque:'You can go back as much as you like, but not skip ahead of what you have already heard.', fin:'Lesson complete', quiz:'Take the quiz', revoir:'Watch again', charge:'Loading narration…', erreur:'The narration will not load. Check your connection, then try again.', tourne:'Tip: rotate your phone for a larger view.' }
  };

  function monter(racine, lecon, etat, opt){
    opt = opt || {}; etat = etat || {};
    const T = TXT[opt.langue === 'en' ? 'en' : 'fr'];
    let max = Math.min(etat.max || 0, lecon.duree), fini = !!etat.fini, sceneIdx = -1, stepVu = -1, beatVu = -1, cc = !!opt.cc, dernierEnvoi = 0, verrou = null, mort = false, raf = 0;
    /* Index à plat des temps forts. */
    const beats = []; lecon.scenes.forEach((s, i) => s.beats.forEach((b, j) => beats.push({ t:b.t, s:i, k:b.k != null ? b.k : j + 1, say:b.say, fin:b.t + (b.d || 0) })));
    const debuts = lecon.scenes.map(s => s.beats[0].t);

    racine.innerHTML = '<div class="lv pause" tabindex="0"><div class="lv-stage">'
      + lecon.scenes.map((s, i) => '<section class="sc g-' + s.g + '" data-s="' + i + '"' + (s.acc ? ' style="--lv-acc:' + esc(s.acc) + '"' : '') + '>' + (G[s.g] || G.points)(s.d || {}) + '</section>').join('')
      + '<div class="lv-chap"></div><div class="lv-cc" hidden><span></span></div><button type="button" class="lv-gros" aria-label="' + T.lire + '"><i>' + IC.jeu + '</i></button></div>'
      + '<div class="lv-bar"><div class="lv-piste" role="slider" aria-label="Progression" aria-valuemin="0" aria-valuemax="' + Math.round(lecon.duree) + '"><div class="p-fond"></div><div class="p-vu"></div><div class="p-lu"></div>'
      + debuts.slice(1).map(t => '<div class="p-cran" style="left:' + (100 * t / lecon.duree) + '%"></div>').join('') + '<div class="p-tete"></div></div>'
      + '<button type="button" data-a="jeu" aria-label="' + T.lire + '">' + IC.jeu + '</button><button type="button" data-a="recul" aria-label="' + T.recul + '">' + IC.recul + '</button><span class="lv-temps"></span><span style="flex:1"></span>'
       + '<button type="button" data-a="vit" aria-label="' + T.vitesse + '">1×</button><button type="button" data-a="cc" aria-pressed="' + cc + '" aria-label="' + T.cc + '">CC</button><button type="button" data-a="plein" aria-label="' + T.plein + '">' + IC.plein + '</button><div class="lv-msg" aria-live="polite"></div></div></div>';
    const el = racine.firstChild, stage = el.querySelector('.lv-stage'), scenes = [...el.querySelectorAll('.sc')], gros = el.querySelector('.lv-gros'), msg = el.querySelector('.lv-msg'),
      piste = el.querySelector('.lv-piste'), bJeu = el.querySelector('[data-a=jeu]'), temps = el.querySelector('.lv-temps'), ccEl = el.querySelector('.lv-cc'), chap = el.querySelector('.lv-chap');
    const audio = new Audio(); audio.preload = 'auto'; audio.src = lecon.audio;
    if(etat.pos && etat.pos < lecon.duree - 2) audio.currentTime = Math.min(etat.pos, max);
    let msgH = 0; const dire = (m, ms) => { msg.textContent = m || ''; clearTimeout(msgH); if(m && ms) msgH = setTimeout(() => { msg.textContent = ''; }, ms); };
    dire(T.charge);
    audio.addEventListener('canplay', () => { if(msg.textContent === T.charge) dire(window.matchMedia('(orientation:portrait)').matches ? T.tourne : '', 6000); });
    audio.addEventListener('error', () => dire(T.erreur));

    function envoyer(force){ const n = Date.now(); if(!force && n - dernierEnvoi < 5000) return; dernierEnvoi = n; if(opt.surProgres) opt.surProgres({ pos: audio.currentTime, max, fini }); }
    function borner(){ if(!fini && audio.currentTime > max + 1.5){ audio.currentTime = max; dire(T.bloque, 4500); } }
    audio.addEventListener('seeking', borner);
    audio.addEventListener('ratechange', () => { if(audio.playbackRate > 1.501) audio.playbackRate = 1.5; });
    audio.addEventListener('play', () => { el.classList.remove('pause'); gros.hidden = true; bJeu.innerHTML = IC.pause; bJeu.setAttribute('aria-label', T.pause); if(navigator.wakeLock) navigator.wakeLock.request('screen').then(v => { verrou = v; }).catch(() => {}); boucle(); });
    audio.addEventListener('pause', () => { el.classList.add('pause'); bJeu.innerHTML = IC.jeu; bJeu.setAttribute('aria-label', T.lire); if(!audio.ended) gros.hidden = false; if(verrou){ verrou.release().catch(() => {}); verrou = null; } envoyer(true); });
    audio.addEventListener('ended', () => { fini = true; max = lecon.duree; envoyer(true); carteFin(); if(opt.surFin) opt.surFin(); });
    function carteFin(){
      if(stage.querySelector('.lv-fin')) return;
      const d = document.createElement('div'); d.className = 'lv-fin';
      d.innerHTML = '<div style="font-size:2.4rem">✓</div><h3>' + T.fin + '</h3><div>' + esc(lecon.titre) + '</div><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">' + (opt.lienQuiz ? '<a class="btn btn-primary" href="' + opt.lienQuiz + '">' + T.quiz + '</a>' : '') + '<button type="button" class="btn btn-ghost" data-a="revoir" style="color:#fff;border-color:rgba(255,255,255,.3)">' + T.revoir + '</button></div>';
      stage.appendChild(d); gros.hidden = true;
    }
    function jeu(){ if(audio.paused){ const f = stage.querySelector('.lv-fin'); if(f) f.remove(); if(audio.ended || audio.currentTime >= lecon.duree - .2) audio.currentTime = 0; audio.play().catch(() => dire(T.erreur)); } else audio.pause(); }

    /* Affichage déduit de l'heure courante. */
    function peindre(t){
      let bi = -1; for(let i = 0; i < beats.length; i++){ if(beats[i].t <= t + .02) bi = i; else break; }
      const s = bi < 0 ? 0 : beats[bi].s, step = bi < 0 ? 0 : beats[bi].k;
      if(s !== sceneIdx){
        scenes.forEach((sc, i) => { sc.classList.toggle('act', i === s); sc.classList.toggle('avant', i < s); });
        sceneIdx = s; stepVu = -1; chap.textContent = (s + 1) + ' / ' + scenes.length + (lecon.scenes[s].chap ? ' · ' + lecon.scenes[s].chap : '');
      }
      if(step !== stepVu){
        const sc = scenes[s]; let nMax = 0;
        sc.querySelectorAll('[data-k]').forEach(n => { const k = +n.dataset.k; if(n.hasAttribute('data-f')) nMax = Math.max(nMax, k); n.classList.toggle('on', k <= step); n.classList.toggle('cur', k === step); n.classList.toggle('passe', n.hasAttribute('data-f') && k < step && k > 0); });
        const j = sc.querySelector('.jauge'); if(j){ const p = Math.min(100, 100 * step / Math.max(1, nMax)) + '%'; if(getComputedStyle(sc.querySelector('.fr')).flexDirection === 'row'){ j.style.width = 'calc(' + p + ' - .8em)'; j.style.height = ''; } else { j.style.height = 'calc(' + p + ' - .8em)'; j.style.width = ''; } }
        const arc = sc.querySelector('.arc'); if(arc){ const n = sc.querySelectorAll('.nd').length; arc.setAttribute('stroke-dasharray', Math.min(100, 100 * step / n) + ' 100'); }
        stepVu = step;
      }
      const tour = scenes[s].querySelector('.tour'); if(tour && bi >= 0){ const b = beats.filter(x => x.s === s && x.k === 1)[0], f = beats.filter(x => x.s === s && x.k === 2)[0]; if(b && f) tour.setAttribute('stroke-dasharray', Math.max(0, Math.min(100, 100 * (t - b.t) / (f.t - b.t))) + ' 100'); }
      if(bi !== beatVu){ beatVu = bi; ccEl.firstChild.textContent = bi >= 0 ? beats[bi].say : ''; }
      ccEl.hidden = !cc || bi < 0 || t > beats[bi].fin + .6;
      const pc = x => (100 * Math.min(1, x / lecon.duree)) + '%';
      piste.querySelector('.p-lu').style.width = pc(t); piste.querySelector('.p-vu').style.width = pc(fini ? lecon.duree : max); piste.querySelector('.p-tete').style.left = pc(t);
      temps.textContent = fmt(t) + ' / ' + fmt(lecon.duree); piste.setAttribute('aria-valuenow', Math.round(t));
    }
    function boucle(){
      cancelAnimationFrame(raf);
      const tic = () => { if(mort) return; const t = audio.currentTime; if(!audio.seeking && !audio.paused && t <= max + 1.5) max = Math.max(max, t); peindre(t); envoyer(false); if(!audio.paused) raf = requestAnimationFrame(tic); };
      tic();
    }
    audio.addEventListener('seeked', () => peindre(audio.currentTime));
    audio.addEventListener('timeupdate', () => { borner(); if(audio.paused) peindre(audio.currentTime); });
    audio.addEventListener('loadedmetadata', () => peindre(audio.currentTime));

    function aller(t){ t = Math.max(0, Math.min(t, fini ? lecon.duree - .05 : max)); audio.currentTime = t; peindre(t); }
    function versTemps(ev){ const r = piste.getBoundingClientRect(); const x = (ev.clientX - r.left) / r.width * lecon.duree; if(!fini && x > max + 1.5){ dire(T.bloque, 4500); aller(max); } else aller(x); }
    let glisse = false;
    piste.addEventListener('pointerdown', ev => { glisse = true; piste.setPointerCapture(ev.pointerId); versTemps(ev); });
    piste.addEventListener('pointermove', ev => { if(glisse) versTemps(ev); });
    piste.addEventListener('pointerup', () => { glisse = false; });
    function plein(){
      const actif = document.fullscreenElement === el || el.classList.contains('plein');
      if(actif){ if(document.fullscreenElement) document.exitFullscreen(); el.classList.remove('plein'); document.documentElement.style.overflow = ''; return; }
      const fin = () => { try { if(screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); } catch(_){} };
      if(el.requestFullscreen) el.requestFullscreen().then(fin).catch(() => { el.classList.add('plein'); document.documentElement.style.overflow = 'hidden'; });
      else { el.classList.add('plein'); document.documentElement.style.overflow = 'hidden'; }   // iPhone : plein écran simulé
    }
    el.addEventListener('click', ev => {
      const b = ev.target.closest('[data-a]');
      if(b){ const a = b.dataset.a; if(a === 'jeu') jeu(); else if(a === 'recul') aller(audio.currentTime - 10); else if(a === 'cc'){ cc = !cc; b.setAttribute('aria-pressed', cc); peindre(audio.currentTime); if(opt.surCc) opt.surCc(cc); } else if(a === 'plein') plein(); else if(a === 'vit'){ const v = [1, 1.25, 1.5, 0.75], n = v[(v.indexOf(audio.playbackRate) + 1) % v.length]; audio.playbackRate = n; audio.preservesPitch = true; b.textContent = String(n).replace('.', ',') + '×'; } else if(a === 'revoir'){ stage.querySelector('.lv-fin').remove(); aller(0); jeu(); } return; }
      if(ev.target.closest('.lv-stage') && !ev.target.closest('.lv-fin a')) jeu();
    });
    el.addEventListener('keydown', ev => { if(ev.key === ' '){ ev.preventDefault(); jeu(); } else if(ev.key === 'ArrowLeft') aller(audio.currentTime - 10); else if(ev.key === 'f') plein(); });
    if('mediaSession' in navigator){
      try {
        navigator.mediaSession.metadata = new MediaMetadata({ title: lecon.titre, artist: 'Formation C2', album: 'Mission Control' });
        navigator.mediaSession.setActionHandler('play', jeu); navigator.mediaSession.setActionHandler('pause', jeu);
        navigator.mediaSession.setActionHandler('seekbackward', () => aller(audio.currentTime - 10));
        navigator.mediaSession.setActionHandler('seekforward', null); navigator.mediaSession.setActionHandler('seekto', d => aller(d.seekTime));
      } catch(_){}
    }
    peindre(audio.currentTime || 0); if(fini && (etat.pos || 0) >= lecon.duree - 2) carteFin();
    return { detruire(){ mort = true; cancelAnimationFrame(raf); envoyer(true); audio.pause(); audio.removeAttribute('src'); audio.load(); if(verrou) verrou.release().catch(() => {}); el.classList.remove('plein'); document.documentElement.style.overflow = ''; }, peindre, audio };
  }
  return { monter, G };
})();
