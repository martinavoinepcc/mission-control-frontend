"""Accueils des versions 11 à 15 (2026-12-20) : la série « cinéma ».

Demande de Martin : 5 versions « cinematic AI website design ». Ce n'est pas un outil, c'est un style :
de grandes images plein écran qui bougent comme une caméra quand on défile, et une histoire en
quelques temps forts (accroche, révélation, preuve, bienfaits, appel à l'action).
Les sites de ce style font souvent générer leurs vidéos par une IA. Ici, c'est un centre dentaire :
on garde les vraies photos de la clinique et de l'équipe, et la « caméra » (déplacement, zoom,
fondus, projecteur) est faite par le navigateur au défilement (versions/cine.js).

V11 Bande-annonce  : noir, bandes de cinéma, grain de pellicule, cartons de titre, l'équipe en générique.
V12 Plan-séquence  : jour, une seule prise continue qui traverse la clinique, chapitres et barre de lecture.
V13 Documentaire   : entrevue de Dre Blanchette, bandeaux de nom à la télé, sous-titres, chapitres numérotés.
V14 Clair-obscur   : noir et blanc, un projecteur s'ouvre sur l'équipe et la couleur revient à la fin.
V15 Pellicule      : film argentique chaud, une bande de film défile de côté, planche contact des soins.

Les phrases présentées comme celles de la clinique passent par verbatim() (mot pour mot dans contenu/).
Les petits textes de mise en scène (« présente », « Chapitre 2 », « Générique »…) sont nouveaux : à valider.
"""

def actions_cine(cls_rdv='btn', cls_tel='btn outline'):
    return f'<div class="actions">{btn_rdv(cls_rdv)}{btn_tel(cls_tel)}</div>'

def status(): return '<div class="status" data-open-status aria-live="polite"></div>'

H1 = 'Vos dentistes à Beauport, ville de Québec'
SCENE = lambda d, eager=False, sizes='100vw': img('equipe-scene-2000.webp', 'L’équipe du Centre dentaire Blanchette', d, 2000, 1333, sizes, eager)
CEREC = lambda d: img('soin-cerec-1600.webp', 'Prise d’empreinte 3D à la caméra intra-orale, avec l’image de la dent à l’écran', d, 1600, 1068, '100vw')
RADIO = lambda d: img('soin-radiographie-1600.webp', 'Une radiographie est expliquée sur grand écran dans une salle de la clinique', d, 1600, 1068, '100vw')
DUO = lambda d: img('duo-dentistes-1024.webp', 'Dre Ariane Doré et Dre Marie-Josée Blanchette, dentistes', d, 1024, 683, '100vw')
# Portrait professionnel (veston noir). La photo en tenue blanche n'ouvre jamais une page (commentaire de Martin, 2026-12-17).
MJB = lambda d, sizes='100vw', eager=False: img('equipe/marie-josee-blanchette-640.webp', 'Dre Marie-Josée Blanchette, dentiste propriétaire', d, 640, 800, sizes, eager)
ENDO = lambda d: img('soin-endodontie-1600.webp', 'Traitement réalisé avec des loupes de grossissement', d, 1600, 1068, '100vw')
WIDE = lambda d: img('accueil-equipe-1600.webp', 'L’équipe du Centre dentaire Blanchette réunie à la clinique', d, 1600, 1012, '100vw')
FORMEL = lambda d, sizes='100vw': img('equipe-groupe-formel-1024.webp', 'L’équipe du Centre dentaire Blanchette réunie', d, 1024, 683, sizes)

def q_cerec(): return verbatim('Cette méthode de restauration est à ce jour la solution la plus esthétique, durable et économique qui soit disponible sur le marché, et ce désormais en un seul rendez-vous.', 'services/restauration-ceramique-cerec.md')
def q_radio(): return verbatim('Elle permet un diagnostic beaucoup plus précis et permet de mieux planifier les traitements à effectuer.', 'services/radiographie-numerique-3d.md')
def q_solea(): return verbatim('Plus de 99% des traitements Solea sont réalisables sans anesthésie, ce qui diminue considérablement votre temps de procédure chez le dentiste et permet souvent de tout régler en un seul rendez-vous.', 'services/laser-solea.md')
def q_mjb(): return verbatim('mes patients méritent ce qu’il y a de mieux et c’est pour eux que je l’ai fait.', 'services/laser-solea.md')
def q_fond(): return verbatim('Passionnée par la chirurgie dentaire, Dre Blanchette pratique la dentisterie depuis 2005 et est toujours à la recherche de perfectionnement tant au niveau médical qu’en tant que gestionnaire d’entreprise.', 'contenu-apropos.md')
def q_equipe(): return verbatim('Ce qui rend notre centre dentaire différent des autres est sans contredit la qualité et le dévouement de notre équipe passionnée et dynamique.', 'contenu-accueil.md')

def arts3(cls, d):
    return ''.join(f'''<a class="{cls} rv d{i % 3 + 1}" href="conseils/{a['slug']}/"><span>{a['minutes']} min de lecture</span><h3>{e(a['title'])}</h3></a>''' for i, a in enumerate(ARTICLES[:3]))

GRAIN = '<i class="cine-grain" aria-hidden="true"></i>'
def scroll_hint(): return '<span class="cine-scroll" aria-hidden="true">Défilez</span>'

# ================================================================== V11 — BANDE-ANNONCE
def home_v11(d):
    words = PHRASE.replace(',', '').split()
    phrase = ''.join(f'<span class="w" style="--i:{i}">{e(w)}{"," if w == "professionnelle" else ""}</span> ' for i, w in enumerate(words))
    cast = ''.join(f'''<a class="c11-cast rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 42vw, 200px')}<span class="r">{e(p['role'])}</span><b>{e(p['name'])}</b></a>''' for i, p in enumerate(TEAM))
    prog = ''.join(f'<li><a href="soins-dentaires/{s["slug"]}/"><span>{i + 1:02d}</span>{e(s["name"])}</a></li>' for i, s in enumerate(SERVICES))
    return f'''
<section class="cine c11-open" style="--len:430vh" data-var="--b|0:17;0.12:11;0.92:11;1:13" aria-labelledby="h1">
  <div class="cine-stage">
    <div class="shot" data-k="0:0,0,1.32;0.6:-2,1,1.08;1:-2,1,1.02">{SCENE(d, True)}</div>
    <i class="c11-shade" aria-hidden="true"></i>
    <i class="c11-bar top" aria-hidden="true"></i><i class="c11-bar bot" aria-hidden="true"></i>
    <p class="cine-beat c11-card sm" data-show="0,0.14">Centre dentaire Blanchette &amp; Associés <em>présente</em></p>
    <p class="cine-beat c11-card" data-show="0.2,0.36">Beauport. <span>Depuis 2008.</span></p>
    <p class="cine-beat c11-card big" data-show="0.42,0.66">{phrase}</p>
    <div class="cine-beat c11-end" data-show="0.72,1" data-fade="0.04">
      <h1 id="h1">{H1}</h1>
      {actions_cine('btn gold', 'btn ghost-light')}
      {status()}
    </div>
    <span class="c11-tc" data-tc="14" aria-hidden="true">00:00:00:00</span>
    {scroll_hint()}{GRAIN}
  </div>
</section>

<section class="cine c11-tech" style="--len:340vh" aria-labelledby="tech-t">
  <div class="cine-stage">
    <div class="shot" data-show="0,0.33" data-k="0:3,0,1.15;0.36:-2,0,1.04">{CEREC(d)}</div>
    <div class="shot" data-show="0.33,0.66" data-k="0.3:-3,1,1.04;0.7:3,-1,1.16">{RADIO(d)}</div>
    <div class="shot" data-show="0.66,1" data-k="0.63:0,3,1.12;1:0,0,1.02">{ENDO(d)}</div>
    <i class="c11-shade" aria-hidden="true"></i>
    <h2 class="c11-scene" id="tech-t">Scène 2 <span>La technologie</span></h2>
    <div class="cine-beat c11-cap" data-show="0.04,0.3"><b>CEREC 3D</b><p>{q_cerec()}</p><a class="link-arrow" href="soins-dentaires/restauration-ceramique-cerec/">La restauration en céramique {ICON['arrow']}</a></div>
    <div class="cine-beat c11-cap" data-show="0.37,0.63"><b>Radiographie numérique 3D</b><p>{q_radio()}</p><a class="link-arrow" href="soins-dentaires/radiographie-numerique-3d/">La radiographie 3D {ICON['arrow']}</a></div>
    <div class="cine-beat c11-cap" data-show="0.7,1" data-fade="0.04"><b>Laser Solea</b><p>{q_solea()}</p><a class="link-arrow" href="soins-dentaires/laser-solea/">Le laser Solea {ICON['arrow']}</a></div>
    {GRAIN}
  </div>
</section>

<section class="c11-sec" aria-labelledby="eq-t">
  <div class="wrap">
    <h2 class="c11-h rv" id="eq-t">La distribution</h2>
    <p class="c11-sub rv d1">{q_equipe()}</p>
    <div class="c11-casting">{cast}</div>
    <p class="c11-center"><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></p>
  </div>
</section>

<section class="c11-sec alt" aria-labelledby="soins-t">
  <div class="wrap">
    <h2 class="c11-h rv" id="soins-t">Au programme</h2>
    <p class="c11-sub rv d1">Dentisterie générale, esthétique et implantologie : {len(SERVICES)} soins sous le même toit.</p>
    <ol class="c11-prog rv">{prog}</ol>
  </div>
</section>

<section class="c11-sec" aria-labelledby="cons-t">
  <div class="wrap">
    <h2 class="c11-h rv" id="cons-t">En bonus</h2>
    <div class="c11-arts">{arts3('c11-art', d)}</div>
    <p class="c11-center"><a class="link-arrow" href="conseils/">Tous les conseils {ICON['arrow']}</a></p>
  </div>
</section>
{cta_band(d, 'Prochaine séance : la vôtre')}'''

# ================================================================== V12 — PLAN-SÉQUENCE
def home_v12(d):
    chap = ['Accueil', 'CEREC', 'Radiographie', 'Dentistes', 'L’équipe']
    ticks = ''.join(f'<li style="--at:{i / 4:.2f}">{c}</li>' for i, c in enumerate(chap))
    svcs = ''.join(svc_card(s, i, 'soins-dentaires/') for i, s in enumerate(SERVICES[:6]))
    return f'''
<section class="cine c12-take" style="--len:720vh" aria-labelledby="h1">
  <div class="cine-stage">
    <div class="shot" data-show="0,0.2" data-k="0:-4,0,1.14;0.24:4,0,1.04">{SCENE(d, True)}</div>
    <div class="shot" data-show="0.2,0.4" data-k="0.18:-5,0,1.16;0.44:4,0,1.05">{CEREC(d)}</div>
    <div class="shot" data-show="0.4,0.6" data-k="0.38:-5,0,1.05;0.64:3,-2,1.18">{RADIO(d)}</div>
    <div class="shot" data-show="0.6,0.8" data-k="0.58:-6,0,1.18;0.84:2,0,1.06">{DUO(d)}</div>
    <div class="shot" data-show="0.8,1" data-k="0.78:0,0,1.25;1:0,0,1">{WIDE(d)}</div>
    <i class="c12-veil" aria-hidden="true"></i>
    <div class="cine-beat c12-panel" data-show="0,0.17">
      <span class="eyebrow">Une seule prise · 900 Bd Raymond, Beauport</span>
      <h1 id="h1">{H1}</h1>
      <p>Derrière chaque sourire, il y a une équipe qui prend soin de vous.</p>
      {actions_cine()}
      {status()}
    </div>
    <div class="cine-beat c12-panel" data-show="0.23,0.37"><span class="eyebrow">CEREC 3D</span><h2>Une restauration complète en un seul rendez-vous</h2><p>{q_cerec()}</p><a class="link-arrow" href="soins-dentaires/restauration-ceramique-cerec/">En savoir plus {ICON['arrow']}</a></div>
    <div class="cine-beat c12-panel" data-show="0.43,0.57"><span class="eyebrow">Radiographie numérique 3D</span><h2>Voir plus clair, mieux planifier</h2><p>{q_radio()}</p><a class="link-arrow" href="soins-dentaires/radiographie-numerique-3d/">En savoir plus {ICON['arrow']}</a></div>
    <div class="cine-beat c12-panel" data-show="0.63,0.77"><span class="eyebrow">Dre Ariane Doré et Dre Marie-Josée Blanchette</span><h2>Fondé en 2008 à Beauport</h2><p>{q_fond()}</p><a class="link-arrow" href="equipe/">Rencontrer l’équipe {ICON['arrow']}</a></div>
    <div class="cine-beat c12-panel" data-show="0.83,1" data-fade="0.04"><span class="eyebrow">Fin de la prise</span><h2>{PHRASE}</h2>{actions_cine()}</div>
    <div class="c12-player" aria-hidden="true"><i class="c12-bar"></i><ol>{ticks}</ol><span class="c12-tc" data-tc="42">00:00:00:00</span></div>
    {scroll_hint()}
  </div>
</section>

<section class="section" aria-labelledby="soins-t">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Nos soins dentaires</span><h2 class="h-2" id="soins-t">Dentisterie générale, esthétique et implantologie</h2></div><a class="link-arrow" href="soins-dentaires/">Voir les {len(SERVICES)} soins {ICON['arrow']}</a></div>
    <div class="grid-3">{svcs}</div>
  </div>
</section>

<section class="section mist" aria-labelledby="eq-t">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Notre équipe</span><h2 class="h-2" id="eq-t">Faites la connaissance de nos professionnelles</h2></div><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></div>
    <div class="team-row">{team_cards(d)}</div>
  </div>
</section>

<section class="section" aria-labelledby="cons-t">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Nos conseils d’expert</span><h2 class="h-2" id="cons-t">Des réponses pratiques, avant et après votre visite</h2></div><a class="link-arrow" href="conseils/">Tous les conseils {ICON['arrow']}</a></div>
    <div class="grid-3">{''.join(art_card(a, i, 'conseils/', True) for i, a in enumerate(ARTICLES[:3]))}</div>
  </div>
</section>
{cta_band(d)}'''

# ================================================================== V13 — DOCUMENTAIRE
def home_v13(d):
    rail = ''.join(f'''<a class="c13-face" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 66vw, 300px')}<span class="lt"><b>{e(p['name'])}</b><span>{e(p['role'])}</span></span></a>''' for p in TEAM)
    soins = ''.join(f'<li><a href="soins-dentaires/{s["slug"]}/"><span class="tc">{i + 1:02d}</span><b>{e(s["name"])}</b><span class="ex">{e(s["excerpt"])}…</span></a></li>' for i, s in enumerate(SERVICES))
    return f'''
<section class="cine c13-open" style="--len:380vh" aria-labelledby="h1">
  <div class="cine-stage">
    <div class="c13-frame">
      <div class="shot" data-k="0:0,3,1.12;1:0,0,1.02">{MJB(d, '(max-width: 720px) 100vw, 50vw', True)}</div>
      <span class="c13-rec" aria-hidden="true"><i></i>REC <span data-tc="20">00:00:00:00</span></span>
      <div class="cine-beat c13-lt" data-show="0.16,1" data-fade="0.03"><b>Dre Marie-Josée Blanchette</b><span>Dentiste propriétaire · fondatrice du centre, 2008</span></div>
      <p class="cine-beat c13-sub" data-show="0.34,0.62">« …{q_mjb()} »</p>
    </div>
    <div class="c13-side">
      <p class="cine-beat c13-chap" data-show="0,0.3"><span>Chapitre 1</span>Une clinique fondée à Beauport</p>
      <p class="cine-beat c13-chap" data-show="0.34,0.62"><span>Laser Solea</span>{verbatim("Une visite chez le dentiste sans piqûre, sans engourdissement", "services/laser-solea.md")}.</p>
      <div class="cine-beat c13-title" data-show="0.68,1" data-fade="0.04">
        <h1 id="h1">{H1}</h1>
        <p>{PHRASE}.</p>
        {actions_cine()}
        {status()}
      </div>
    </div>
    {scroll_hint()}
  </div>
</section>

<section class="cine c13-team" style="--len:300vh" data-var="--x|0.05:0;0.95:1" aria-labelledby="eq-t">
  <div class="cine-stage">
    <div class="c13-head wrap"><h2 class="c13-h" id="eq-t"><span>Chapitre 2</span>Les visages de la clinique</h2><p>{q_equipe()}</p></div>
    <div class="c13-rail">{rail}</div>
    <p class="c13-more wrap"><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></p>
  </div>
</section>

<section class="c13-sec" aria-labelledby="soins-t">
  <div class="wrap">
    <h2 class="c13-h rv" id="soins-t"><span>Chapitre 3</span>Les soins, un par un</h2>
    <ol class="c13-list rv">{soins}</ol>
  </div>
</section>

<section class="c13-sec dark" aria-labelledby="tech-t">
  <div class="wrap c13-two">
    <figure class="rv">{CEREC(d).replace('sizes="100vw"', 'sizes="(max-width: 1020px) 100vw, 560px"')}<figcaption>Prise d’empreinte 3D à la caméra intra-orale.</figcaption></figure>
    <div class="rv d1"><h2 class="c13-h" id="tech-t"><span>Chapitre 4</span>La technologie au fauteuil</h2><p>{q_cerec()}</p><p>{q_radio()}</p><a class="link-arrow" href="soins-dentaires/">Tous les soins {ICON['arrow']}</a></div>
  </div>
</section>

<section class="c13-sec" aria-labelledby="cons-t">
  <div class="wrap">
    <h2 class="c13-h rv" id="cons-t"><span>Chapitre 5</span>De retour à la maison</h2>
    <div class="c13-arts">{arts3('c13-art', d)}</div>
    <p><a class="link-arrow" href="conseils/">Tous les conseils {ICON['arrow']}</a></p>
  </div>
</section>
{cta_band(d, 'Générique de fin : votre rendez-vous')}'''

# ================================================================== V14 — CLAIR-OBSCUR
def home_v14(d):
    slides = [w.strip() for w in re.search(r'^Slides: (.+)$', read('contenu-accueil.md'), re.M).group(1).split('/')]
    beats = ''.join(f'<p class="cine-beat c14-word" data-show="{0.08 + i * 0.17:.2f},{0.2 + i * 0.17:.2f}">{e(s)}</p>' for i, s in enumerate(slides))
    team = ''.join(f'''<a class="c14-tm rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 45vw, 230px')}<b>{e(p['name'])}</b><span>{e(p['role'])}</span></a>''' for i, p in enumerate(TEAM))
    soins = ''.join(f'<li><a href="soins-dentaires/{s["slug"]}/">{e(s["name"])}</a></li>' for s in SERVICES)
    return f'''
<section class="cine c14-open" style="--len:420vh" data-var="--r|0:14;0.62:58;0.78:160;1:160" aria-labelledby="h1">
  <div class="cine-stage">
    <div class="c14-lit" data-var="--c|0.7:0;0.9:1">
      <div class="shot" data-k="0:0,0,1.2;1:0,0,1.02">{SCENE(d, True)}</div>
    </div>
    <p class="cine-beat c14-pre" data-show="0,0.06" data-fade="0.03">Centre dentaire Blanchette</p>
    {beats}
    <div class="cine-beat c14-end" data-show="0.78,1" data-fade="0.04">
      <h1 id="h1">{H1}</h1>
      <p>{PHRASE}.</p>
      {actions_cine('btn light', 'btn ghost-light')}
      {status()}
    </div>
    {scroll_hint()}
  </div>
</section>

<section class="cine c14-spot" style="--len:220vh" data-var="--mx|0:12;1:88" aria-labelledby="t1">
  <div class="cine-stage">
    <div class="c14-beam">{CEREC(d)}</div>
    <div class="c14-txt"><h2 id="t1">Une restauration complète en un seul rendez-vous</h2><p>{q_cerec()}</p><a class="link-arrow" href="soins-dentaires/restauration-ceramique-cerec/">CEREC 3D {ICON['arrow']}</a></div>
  </div>
</section>

<section class="cine c14-spot r" style="--len:220vh" data-var="--mx|0:88;1:12" aria-labelledby="t2">
  <div class="cine-stage">
    <div class="c14-beam">{RADIO(d)}</div>
    <div class="c14-txt"><h2 id="t2">Radiographie numérique 3D</h2><p>{q_radio()}</p><a class="link-arrow" href="soins-dentaires/radiographie-numerique-3d/">La radiographie 3D {ICON['arrow']}</a></div>
  </div>
</section>

<section class="c14-sec" aria-labelledby="eq-t">
  <div class="wrap">
    <h2 class="c14-h rv" id="eq-t">Sous les projecteurs</h2>
    <p class="c14-p rv d1">{q_equipe()}</p>
    <div class="c14-team">{team}</div>
    <p><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></p>
  </div>
</section>

<section class="c14-sec" aria-labelledby="soins-t">
  <div class="wrap">
    <h2 class="c14-h rv" id="soins-t">Tous les soins</h2>
    <ul class="c14-list rv">{soins}</ul>
  </div>
</section>

<section class="c14-sec" aria-labelledby="cons-t">
  <div class="wrap">
    <h2 class="c14-h rv" id="cons-t">Conseils</h2>
    <div class="c14-arts">{arts3('c14-art', d)}</div>
  </div>
</section>
{cta_band(d, 'Il nous fera un plaisir de vous accueillir', 'Contactez-nous dès maintenant pour prendre un rendez-vous. Il nous fera un plaisir de vous accueillir dans notre clinique dentaire à Beauport.')}'''

# ================================================================== V15 — PELLICULE
def home_v15(d):
    frames = [
        ('equipe-scene-2000.webp', 2000, 1333, 'L’équipe du Centre dentaire Blanchette', 'L’équipe'),
        ('duo-dentistes-1024.webp', 1024, 683, 'Dre Ariane Doré et Dre Marie-Josée Blanchette, dentistes', 'Les dentistes'),
        ('soin-cerec-1600.webp', 1600, 1068, 'Prise d’empreinte 3D à la caméra intra-orale', 'CEREC 3D'),
        ('soin-radiographie-1600.webp', 1600, 1068, 'Une radiographie expliquée sur grand écran', 'Radiographie 3D'),
        ('salle-soins-800.webp', 800, 534, 'Salle de soins de la clinique', 'Salle de soins'),
        ('soin-endodontie-1600.webp', 1600, 1068, 'Traitement réalisé avec des loupes de grossissement', 'Endodontie'),
        ('equipe-groupe-formel-1024.webp', 1024, 683, 'L’équipe du Centre dentaire Blanchette réunie', 'Toute l’équipe'),
    ]
    strip = ''.join(f'''<figure class="c15-f"><span class="no" aria-hidden="true">{i + 1}A</span>{img(fn, alt, d, w, h, '(max-width: 720px) 78vw, 46vw', i < 2)}<figcaption>{cap}</figcaption></figure>''' for i, (fn, w, h, alt, cap) in enumerate(frames))
    sheet = ''.join(f'''<a class="c15-sheet rv d{i % 3 + 1}" href="soins-dentaires/{s['slug']}/"><span class="no">{i + 1:02d}</span><b>{e(s['name'])}</b><span>{e(s['excerpt'])}…</span></a>''' for i, s in enumerate(SERVICES))
    team = ''.join(f'''<a class="c15-print rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 42vw, 220px')}<b>{e(p['name'])}</b><span>{e(p['role'])}</span></a>''' for i, p in enumerate(TEAM))
    return f'''
<section class="cine c15-open" style="--len:420vh" data-var="--x|0.1:0;0.95:1" aria-labelledby="h1">
  <div class="cine-stage">
    <i class="c15-leak" aria-hidden="true"></i>
    <div class="c15-head wrap">
      <span class="c15-tag">Développé à Beauport depuis 2008</span>
      <h1 id="h1">{H1}</h1>
      <p class="c15-phrase">{PHRASE}</p>
      {actions_cine()}
      {status()}
    </div>
    <div class="c15-film"><div class="c15-strip">{strip}</div></div>
    {GRAIN}{scroll_hint()}
  </div>
</section>

<section class="c15-sec" aria-labelledby="ab-t">
  <div class="wrap c15-two">
    <div class="rv"><span class="c15-tag">Négatif no 1</span><h2 class="c15-h" id="ab-t">Fondé en 2008 par Dre Marie-Josée Blanchette</h2><p>{q_fond()}</p><a class="link-arrow" href="a-propos/">Notre centre {ICON['arrow']}</a></div>
    <figure class="c15-print big rv d1"><div class="ph">{MJB(d, '(max-width: 1020px) 80vw, 420px')}</div><b>Dre Marie-Josée Blanchette</b><span>Dentiste propriétaire</span></figure>
  </div>
</section>

<section class="c15-sec dark" aria-labelledby="soins-t">
  <div class="wrap">
    <span class="c15-tag">Planche contact</span>
    <h2 class="c15-h rv" id="soins-t">Nos {len(SERVICES)} soins dentaires</h2>
    <div class="c15-contact">{sheet}</div>
  </div>
</section>

<section class="c15-sec" aria-labelledby="eq-t">
  <div class="wrap">
    <span class="c15-tag">Tirages</span>
    <h2 class="c15-h rv" id="eq-t">Faites la connaissance de nos professionnelles</h2>
    <div class="c15-prints">{team}</div>
    <p><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></p>
  </div>
</section>

<section class="c15-sec" aria-labelledby="cons-t">
  <div class="wrap">
    <span class="c15-tag">Notes de tournage</span>
    <h2 class="c15-h rv" id="cons-t">Nos conseils d’expert</h2>
    <div class="c15-arts">{arts3('c15-art', d)}</div>
  </div>
</section>
{cta_band(d)}'''

HOMES.update({'v11': home_v11, 'v12': home_v12, 'v13': home_v13, 'v14': home_v14, 'v15': home_v15})
