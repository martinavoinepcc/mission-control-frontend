"""Accueils des versions 16 à 20 (2026-12-20) : la série « inspirée des gabarits ».

Martin a montré une page qui vend un paquet de gabarits animés (grigoletto-templates-pack.vercel.app)
et a demandé de s'en inspirer. On a repris des idées de mise en page et de mouvement, sans copier leur
code, leurs images ni leurs textes. Les photos et les textes restent ceux de la clinique.

V16 Grand titre      : un mot géant en lettres fines posé sur la photo d'équipe, cartes en verre givré.
V17 Vitrine          : fond sombre, la photo d'équipe entourée de petites cartes d'info qui flottent, chiffres qui comptent.
V18 Galerie          : fond crème, grand titre large et léger, deux rangées de photos qui glissent en sens contraire, FAQ.
V19 Diagonale        : coupe en diagonale entre un panneau sarcelle et la photo, index des soins en grosses lettres étroites.
V20 Monochrome       : tout en tons de sarcelle, photo principale avec un petit cadre incrusté, cadres décalés.

Les phrases de la clinique passent par verbatim(). Les petites questions de la FAQ et les titres de section sont nouveaux : à valider.
"""

def letters(word, cls='l'):
    return ''.join(f'<span class="{cls}" style="--i:{i}">{e(c)}</span>' for i, c in enumerate(word))

def facts_trio():
    return [('2008', 'Fondé à Beauport par Dre Marie-Josée Blanchette'),
            (str(len(SERVICES)), 'soins dentaires sous le même toit'),
            (str(len(TEAM)), 'professionnelles dans l’équipe')]

def q_ems(): return verbatim('La technologie EMS GBT a été conçue pour améliorer cette expérience.', 'services/nettoyage-ems-gbt.md')
def q_bus(): return verbatim('Si vous utilisez le transport en commun, sachez que le numéro des arrêts situés juste en face du Centre dentaire Blanchette sont les 5476, 5487 ainsi que le 3852.', 'contenu-contact.md')
def q_car(): return verbatim('Si vous prenez votre auto, sachez que nous sommes situés au coin des boulevards Raymond et Louis XIV.', 'contenu-contact.md')
def q_fin(): return verbatim('Le Centre Dentaire Blanchette a pensé à vous et vous offre l’accès à DentoPlan et ACCORD D : des plans de financement simples, flexibles et pratiques', 'contenu-apropos.md')

# ================================================================== V16 — GRAND TITRE
def home_v16(d):
    team = ''.join(f'''<a class="c16-tm rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 45vw, 220px')}<b>{e(p['name'])}</b><span>{e(p['role'])}</span></a>''' for i, p in enumerate(TEAM))
    soins = ''.join(f'<li><a href="soins-dentaires/{s["slug"]}/"><span>{i + 1:02d}</span>{e(s["name"])}</a></li>' for i, s in enumerate(SERVICES))
    return f'''
<section class="cine c16-hero" style="--len:190vh" data-var="--u|0:0;1:1" aria-labelledby="h1">
  <div class="cine-stage">
    <div class="shot" data-k="0:0,0,1.06;1:0,-2,1.16">{SCENE(d, True)}</div>
    <i class="c16-mist" aria-hidden="true"></i>
    <h1 class="c16-title" id="h1"><span class="pre">Vos dentistes à</span><span class="big" aria-hidden="true">{letters('Beauport')}</span><span class="sr">Beauport, </span><span class="post">ville de Québec</span></h1>
    <div class="c16-glass">
      <div class="c16-card"><span>Aujourd’hui</span>{status()}</div>
      <div class="c16-card"><span>Depuis 2008</span><p>Fondé à Beauport par Dre Marie-Josée Blanchette</p></div>
      <div class="c16-card"><span>CEREC 3D</span><p>Une restauration complète en un seul rendez-vous</p></div>
      <div class="c16-card cta">{actions_cine()}</div>
    </div>
  </div>
</section>

<section class="c16-sec" aria-labelledby="ph-t">
  <div class="wrap">
    <h2 class="c16-phrase rv" id="ph-t">{PHRASE}</h2>
    <p class="c16-p rv d1">{q_equipe()}</p>
    <div class="c16-team">{team}</div>
    <p class="c16-center"><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></p>
  </div>
</section>

<section class="c16-sec mist" aria-labelledby="tech-t">
  <div class="wrap">
    <h2 class="c16-h rv" id="tech-t">À l’avant-garde, en douceur</h2>
    <div class="c16-panels">
      <article class="c16-panel rv">{CEREC(d).replace('sizes="100vw"', 'sizes="(max-width: 1020px) 100vw, 600px"')}<div class="c16-cap"><b>CEREC 3D</b><p>{q_cerec()}</p><a class="link-arrow" href="soins-dentaires/restauration-ceramique-cerec/">En savoir plus {ICON['arrow']}</a></div></article>
      <article class="c16-panel rv d1">{RADIO(d).replace('sizes="100vw"', 'sizes="(max-width: 1020px) 100vw, 600px"')}<div class="c16-cap"><b>Radiographie numérique 3D</b><p>{q_radio()}</p><a class="link-arrow" href="soins-dentaires/radiographie-numerique-3d/">En savoir plus {ICON['arrow']}</a></div></article>
    </div>
  </div>
</section>

<section class="c16-sec" aria-labelledby="soins-t">
  <div class="wrap">
    <h2 class="c16-h rv" id="soins-t">Nos soins</h2>
    <ol class="c16-list rv">{soins}</ol>
  </div>
</section>

<section class="c16-sec mist" aria-labelledby="cons-t">
  <div class="wrap">
    <h2 class="c16-h rv" id="cons-t">Nos conseils d’expert</h2>
    <div class="c16-arts">{arts3('c16-art', d)}</div>
  </div>
</section>
{cta_band(d)}'''

# ================================================================== V17 — VITRINE
def home_v17(d):
    tiles = []
    for i, s in enumerate(SERVICES):
        ph = svc_photo(s['slug'], d, '(max-width: 720px) 90vw, 380px') if s['slug'] in SVC_PHOTO else f'<span class="c17-no" aria-hidden="true">{i + 1:02d}</span>'
        tiles.append(f'<a class="c17-svc rv d{i % 3 + 1}" href="soins-dentaires/{s["slug"]}/"><div class="pic">{ph}</div><b>{e(s["name"])}</b><span>{e(s["excerpt"])}…</span></a>')
    team = ''.join(f'''<a class="c17-tm rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 45vw, 220px')}<b>{e(p['name'])}</b><span>{e(p['role'])}</span></a>''' for i, p in enumerate(TEAM))
    nums = ''.join(f'<li class="rv d{i + 1}"><b data-count="{n}">{n}</b><span>{e(t)}</span></li>' for i, (n, t) in enumerate(facts_trio()))
    return f'''
<section class="c17-hero" aria-labelledby="h1">
  <div class="wrap c17-grid">
    <div class="c17-text">
      <span class="c17-chip"><i></i>Centre dentaire Blanchette &amp; Associés</span>
      <h1 id="h1">Vos dentistes à Beauport, <em>ville de Québec</em></h1>
      <p>Derrière chaque sourire, il y a une équipe qui prend soin de vous.</p>
      {actions_cine()}
    </div>
    <div class="c17-stage">
      <div class="c17-photo">{SCENE(d, True, '(max-width: 1020px) 100vw, 640px')}</div>
      <div class="c17-w w1"><span class="k">Aujourd’hui</span>{status()}</div>
      <div class="c17-w w2"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/><circle class="arc" cx="22" cy="22" r="18" pathLength="100"/></svg><div><b>99&nbsp;%</b><span>et plus des traitements Solea, sans anesthésie</span></div></div>
      <div class="c17-w w3"><b>1</b><span>seul rendez-vous pour une restauration CEREC</span></div>
      <div class="c17-w w4"><b>2008</b><span>Fondé à Beauport</span></div>
    </div>
  </div>
</section>

<section class="c17-sec" aria-label="Le centre en chiffres">
  <div class="wrap"><ul class="c17-nums">{nums}</ul></div>
</section>

<section class="c17-sec" aria-labelledby="soins-t">
  <div class="wrap">
    <span class="c17-chip"><i></i>Nos soins dentaires</span>
    <h2 class="c17-h rv" id="soins-t">Dentisterie générale, esthétique et implantologie</h2>
    <div class="c17-svcs">{''.join(tiles)}</div>
  </div>
</section>

<section class="c17-sec" aria-labelledby="eq-t">
  <div class="wrap">
    <span class="c17-chip"><i></i>Notre équipe</span>
    <h2 class="c17-h rv" id="eq-t">{PHRASE}</h2>
    <div class="c17-team">{team}</div>
    <p><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></p>
  </div>
</section>

<section class="c17-sec" aria-labelledby="cons-t">
  <div class="wrap">
    <span class="c17-chip"><i></i>Nos conseils d’expert</span>
    <h2 class="c17-h rv" id="cons-t">Avant et après votre visite</h2>
    <div class="c17-arts">{arts3('c17-art', d)}</div>
  </div>
</section>
{cta_band(d)}'''

# ================================================================== V18 — GALERIE
def home_v18(d):
    row1 = [('equipe-scene-2000.webp', 2000, 1333, 'L’équipe du Centre dentaire Blanchette', 'L’équipe', 'equipe/'),
            ('soin-cerec-1600.webp', 1600, 1068, 'Prise d’empreinte 3D à la caméra intra-orale', 'CEREC 3D', 'soins-dentaires/restauration-ceramique-cerec/'),
            ('salle-soins-800.webp', 800, 534, 'Salle de soins de la clinique', 'Nettoyage', 'soins-dentaires/nettoyage-dentaire/'),
            ('soin-radiographie-1600.webp', 1600, 1068, 'Une radiographie expliquée sur grand écran', 'Radiographie 3D', 'soins-dentaires/radiographie-numerique-3d/'),
            ('soin-implant-800.webp', 800, 561, 'Implant dentaire et son pilier', 'Implants', 'soins-dentaires/implants-dentaires/')]
    row2 = [('soin-endodontie-1600.webp', 1600, 1068, 'Traitement réalisé avec des loupes de grossissement', 'Traitement de canal', 'soins-dentaires/traitement-de-canal/'),
            ('equipe-groupe-formel-1024.webp', 1024, 683, 'L’équipe du Centre dentaire Blanchette réunie', 'À propos', 'a-propos/'),
            ('soin-chirurgie-1600.webp', 1600, 1068, 'Chirurgie buccale à la clinique', 'Chirurgie buccale', 'soins-dentaires/chirurgie-buccale/'),
            ('salle-poste-800.webp', 800, 534, 'Poste de soins de la clinique', 'Nettoyage EMS GBT', 'soins-dentaires/nettoyage-ems-gbt/'),
            ('soin-plaque-occlusale-1024.webp', 1024, 654, 'Plaque occlusale transparente', 'Plaque occlusale', 'soins-dentaires/plaque-occlusale/')]
    def track(row, first=False):
        cards = ''.join(f'<a class="c18-card" href="{href}">{img(fn, alt, d, w, h, "(max-width: 720px) 70vw, 380px", first and i < 2)}<span>{cap}</span></a>' for i, (fn, w, h, alt, cap, href) in enumerate(row))
        dup = cards.replace('<a class="c18-card"', '<a class="c18-card" aria-hidden="true" tabindex="-1"').replace('fetchpriority="high"', 'loading="lazy"')
        return f'<div class="c18-track">{cards}{dup}</div>'
    nums = ''.join(f'<li class="rv d{i + 1}"><b>{n}</b><span>{e(t)}</span></li>' for i, (n, t) in enumerate(facts_trio()))
    soins = ''.join(f'<li><a href="soins-dentaires/{s["slug"]}/"><em>{i + 1:02d}</em>{e(s["name"])}<i aria-hidden="true">+</i></a></li>' for i, s in enumerate(SERVICES))
    faq = [('Le laser Solea demande-t-il une anesthésie?', q_solea()),
           ('Combien de rendez-vous pour une restauration en céramique?', q_cerec()),
           ('Le nettoyage EMS GBT, c’est quoi?', verbatim('Cette approche permet d’effectuer un nettoyage dentaire plus ciblé, plus doux et plus confortable, tout en aidant à prévenir l’accumulation de bactéries responsables des caries, de la gingivite et des maladies des gencives.', 'services/nettoyage-ems-gbt.md') + ' ' + verbatim('Grâce à une combinaison d’air, d’eau tiède et d’une poudre fine, le nettoyage permet de retirer efficacement le biofilm dentaire et certaines taches superficielles, tout en réduisant le recours aux instruments traditionnels dans plusieurs situations.', 'services/nettoyage-ems-gbt.md')),
           ('Offrez-vous du financement?', q_fin() + '.'),
           ('Comment se rendre à la clinique?', q_car() + ' ' + q_bus())]
    faq_html = ''.join(f'<details class="c18-q"><summary>{e(q)}<i aria-hidden="true">+</i></summary><p>{a}</p></details>' for q, a in faq)
    return f'''
<section class="c18-hero" aria-labelledby="h1">
  <i class="c18-glow" aria-hidden="true"></i>
  <div class="wrap c18-center">
    <span class="c18-eyebrow"><i></i>Centre dentaire Blanchette &amp; Associés · Beauport</span>
    <h1 id="h1">Vos dentistes à Beauport, ville de Québec<b class="dot">.</b></h1>
    <p class="c18-lead"><strong>Des soins attentionnés.</strong> Une expérience humaine. Derrière chaque sourire, il y a une équipe qui prend soin de vous.</p>
    {actions_cine()}
    {status()}
  </div>
  <div class="c18-rows">
    <div class="c18-row">{track(row1, True)}</div>
    <div class="c18-row rev">{track(row2)}</div>
  </div>
</section>

<section class="c18-sec dark" aria-label="Le centre en chiffres">
  <div class="wrap c18-two">
    <div><span class="c18-eyebrow"><i></i>En bref</span><h2 class="c18-h rv">{PHRASE}<b class="dot">.</b></h2><p class="c18-p rv d1">{q_equipe()}</p></div>
    <ul class="c18-nums">{nums}</ul>
  </div>
</section>

<section class="c18-sec" aria-labelledby="soins-t">
  <div class="wrap">
    <span class="c18-eyebrow"><i></i>Nos soins</span>
    <h2 class="c18-h rv" id="soins-t">{len(SERVICES)} soins, un seul endroit<b class="dot">.</b></h2>
    <ol class="c18-list rv">{soins}</ol>
  </div>
</section>

<section class="c18-sec" aria-labelledby="rdv-t">
  <div class="wrap">
    <span class="c18-eyebrow"><i></i>Prendre rendez-vous</span>
    <h2 class="c18-h rv" id="rdv-t">Trois façons de nous joindre<b class="dot">.</b></h2>
    <ol class="c18-steps">
      <li class="rv"><em>1</em><b>Messenger</b><span>Écrivez-nous directement sur Messenger.</span>{btn_rdv('btn sm', 'Écrire sur Messenger')}</li>
      <li class="rv d1"><em>2</em><b>Téléphone</b><span>Lun. au jeu. 8 h à 17 h · Ven. 8 h à 14 h</span>{btn_tel('btn sm outline')}</li>
      <li class="rv d2"><em>3</em><b>Formulaire</b><span>Remplissez la demande de rendez-vous en ligne.</span><a class="btn sm outline" href="contact/">Demander un rendez-vous</a></li>
    </ol>
  </div>
</section>

<section class="c18-sec" aria-labelledby="eq-t">
  <div class="wrap">
    <span class="c18-eyebrow"><i></i>Notre équipe</span>
    <h2 class="c18-h rv" id="eq-t">Faites la connaissance de nos professionnelles<b class="dot">.</b></h2>
    <div class="team-row">{team_cards(d)}</div>
  </div>
</section>

<section class="c18-sec" aria-labelledby="faq-t">
  <div class="wrap c18-faq">
    <div><span class="c18-eyebrow"><i></i>Questions</span><h2 class="c18-h rv" id="faq-t">Questions fréquentes<b class="dot">.</b></h2><p class="c18-p">Les réponses viennent des pages du site de la clinique.</p></div>
    <div>{faq_html}</div>
  </div>
</section>
{cta_band(d)}'''

# ================================================================== V19 — DIAGONALE
def home_v19(d):
    idx = ''.join(f'<li><a href="soins-dentaires/{s["slug"]}/"><span>{i + 1:02d}</span><b>{e(s["name"])}</b><em>{e(s["excerpt"])}…</em></a></li>' for i, s in enumerate(SERVICES))
    team = ''.join(f'''<a class="c19-tm rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 45vw, 220px')}<b>{e(p['name'])}</b><span>{e(p['role'])}</span></a>''' for i, p in enumerate(TEAM))
    stripes = [(CEREC, 'CEREC 3D', 'Une restauration complète en un seul rendez-vous', q_cerec(), 'soins-dentaires/restauration-ceramique-cerec/'),
               (RADIO, 'Radiographie numérique 3D', 'Un diagnostic plus précis', q_radio(), 'soins-dentaires/radiographie-numerique-3d/'),
               (ENDO, 'Laser Solea', 'Dentisterie sans anesthésie', q_solea(), 'soins-dentaires/laser-solea/')]
    st = ''.join(f'''<article class="c19-stripe{' r' if i % 2 else ''}"><div class="ph">{f(d).replace('sizes="100vw"', 'sizes="(max-width: 860px) 100vw, 60vw"')}</div><div class="tx rv"><span class="c19-k">{k}</span><h3>{t}</h3><p>{p}</p><a class="link-arrow" href="{href}">En savoir plus {ICON['arrow']}</a></div></article>''' for i, (f, k, t, p, href) in enumerate(stripes))
    return f'''
<section class="c19-hero" aria-labelledby="h1">
  <div class="c19-photo">{SCENE(d, True, '(max-width: 860px) 100vw, 70vw')}</div>
  <div class="c19-panel">
    <span class="c19-k">Beauport · ville de Québec</span>
    <h1 id="h1">Vos dentistes à <span>Beauport</span></h1>
    <p>{PHRASE}.</p>
    {actions_cine('btn light', 'btn ghost-light')}
    {status()}
  </div>
  <span class="c19-year" aria-hidden="true">2008</span>
</section>

<section class="c19-sec" aria-labelledby="soins-t">
  <div class="wrap">
    <span class="c19-k dark">Index</span>
    <h2 class="c19-h rv" id="soins-t">Nos {len(SERVICES)} soins</h2>
    <ol class="c19-idx">{idx}</ol>
  </div>
</section>

<section class="c19-tech" aria-label="Technologies">{st}</section>

<section class="c19-sec" aria-labelledby="eq-t">
  <div class="wrap">
    <span class="c19-k dark">L’équipe</span>
    <h2 class="c19-h rv" id="eq-t">Faites la connaissance de nos professionnelles</h2>
    <div class="c19-team">{team}</div>
    <p><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></p>
  </div>
</section>

<section class="c19-sec alt" aria-labelledby="cons-t">
  <div class="wrap">
    <span class="c19-k dark">Conseils</span>
    <h2 class="c19-h rv" id="cons-t">Nos conseils d’expert</h2>
    <div class="c19-arts">{arts3('c19-art', d)}</div>
  </div>
</section>
{cta_band(d)}'''

# ================================================================== V20 — MONOCHROME
def home_v20(d):
    team = ''.join(f'''<a class="c20-tm rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 45vw, 220px')}<b>{e(p['name'])}</b><span>{e(p['role'])}</span></a>''' for i, p in enumerate(TEAM))
    soins = ''.join(f'<a class="c20-svc rv d{i % 3 + 1}" href="soins-dentaires/{s["slug"]}/"><b>{e(s["name"])}</b><span>{e(s["excerpt"])}…</span></a>' for i, s in enumerate(SERVICES[:9]))
    return f'''
<section class="c20-hero" aria-labelledby="h1">
  <div class="c20-main">{SCENE(d, True, '(max-width: 860px) 100vw, 75vw')}</div>
  <figure class="c20-inset" aria-hidden="true">{CEREC(d).replace('sizes="100vw"', 'sizes="280px"')}</figure>
  <div class="c20-text">
    <span class="c20-k">Centre dentaire Blanchette &amp; Associés</span>
    <h1 id="h1">Vos dentistes à Beauport, ville de Québec</h1>
    <p>Des soins attentionnés. Une expérience humaine.</p>
    {actions_cine('btn light', 'btn ghost-light')}
    {status()}
  </div>
</section>

<section class="c20-sec" aria-labelledby="ab-t">
  <div class="wrap c20-two">
    <div class="c20-frames rv" aria-hidden="true">
      <div class="f1">{FORMEL(d, '(max-width: 860px) 80vw, 420px')}</div>
      <div class="f2">{RADIO(d).replace('sizes="100vw"', 'sizes="(max-width: 860px) 50vw, 260px"')}</div>
    </div>
    <div class="rv d1"><span class="c20-k dark">Depuis 2008</span><h2 class="c20-h" id="ab-t">{PHRASE}</h2><p>{q_fond()}</p><a class="link-arrow" href="a-propos/">Notre centre {ICON['arrow']}</a></div>
  </div>
</section>

<section class="c20-sec band" aria-labelledby="soins-t">
  <div class="wrap">
    <span class="c20-k">Nos soins dentaires</span>
    <h2 class="c20-h" id="soins-t">Dentisterie générale, esthétique et implantologie</h2>
    <div class="c20-svcs">{soins}</div>
    <p><a class="link-arrow" href="soins-dentaires/">Voir les {len(SERVICES)} soins {ICON['arrow']}</a></p>
  </div>
</section>

<section class="c20-sec" aria-labelledby="eq-t">
  <div class="wrap">
    <span class="c20-k dark">Notre équipe</span>
    <h2 class="c20-h" id="eq-t">Faites la connaissance de nos professionnelles</h2>
    <div class="c20-team">{team}</div>
    <p><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></p>
  </div>
</section>

<section class="c20-sec" aria-labelledby="cons-t">
  <div class="wrap">
    <span class="c20-k dark">Nos conseils d’expert</span>
    <h2 class="c20-h" id="cons-t">Avant et après votre visite</h2>
    <div class="c20-arts">{arts3('c20-art', d)}</div>
  </div>
</section>
{cta_band(d)}'''

HOMES.update({'v16': home_v16, 'v17': home_v17, 'v18': home_v18, 'v19': home_v19, 'v20': home_v20})
