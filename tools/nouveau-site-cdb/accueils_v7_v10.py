"""Accueils des versions 7 à 10 (2026-12-17). Chargé par build.py, qui fournit toutes les aides (img, portrait, e, SVC…).

V7 Guidée          : la clinique comme un bâtiment bien signalé. On choisit son besoin, le panneau montre le chemin.
V8 En douceur      : pour les gens nerveux. Respiration lente, lumière d'aube, peu de mots.
V9 Techno 3D       : la molaire 3D des capsules de salle d'attente; on défile, quatre technologies s'exécutent dessus.
V10 Zéro garde-fou : la stagiaire méga motivée a eu les clés du site (demande de Martin, comme la vidéo de salle d'attente).

Les textes viennent de contenu/ (site actuel). Les phrases passées à verbatim() sont vérifiées à la génération.
Les petits textes de mise en scène (titres de section, consignes, notes de la stagiaire) sont nouveaux : à valider par la clinique.
"""

# ------------------------------------------------------------------ Photos des soins (ancien site, recadrage seulement)
SVC_PHOTO = {
    'restauration-ceramique-cerec': ('soin-cerec-1600.webp', 1600, 1068, 'Prise d’empreinte 3D à la caméra intra-orale, avec l’image de la dent à l’écran'),
    'radiographie-numerique-3d': ('soin-radiographie-1600.webp', 1600, 1068, 'Une radiographie est expliquée sur grand écran dans une salle de la clinique'),
    'traitement-de-canal': ('soin-endodontie-1600.webp', 1600, 1068, 'Traitement réalisé avec des loupes de grossissement'),
    'chirurgie-buccale': ('soin-chirurgie-1600.webp', 1600, 1068, 'Chirurgie buccale à la clinique'),
    'greffe-de-gencives': ('soin-instruments-1600.webp', 1600, 1068, 'Instruments de chirurgie préparés sur leur plateau'),
    'plaque-occlusale': ('soin-plaque-occlusale-1024.webp', 1024, 654, 'Plaque occlusale transparente'),
    'implants-dentaires': ('soin-implant-800.webp', 800, 561, 'Implant dentaire et son pilier'),
    'nettoyage-dentaire': ('salle-soins-800.webp', 800, 534, 'Salle de soins de la clinique'),
    'nettoyage-ems-gbt': ('salle-poste-800.webp', 800, 534, 'Poste de soins de la clinique'),
}
def svc_photo(slug, depth, sizes, cls='', eager=False):
    fn, w, h, alt = SVC_PHOTO[slug]
    return img(fn, alt, depth, w, h, sizes, eager, cls)

def plain(p): return re.sub(r'\s+', ' ', strip_md(read(p)).replace('> ', ' '))
def verbatim(txt, *files):
    """Refuse de générer si la phrase n'existe pas telle quelle dans le contenu du site actuel."""
    if not any(txt in plain(f) for f in files): sys.exit(f'Texte introuvable dans {files} : {txt}')
    return e(txt)

PICTO = {
    'up': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 41V9M10 22 24 8l14 14"/></svg>',
    'ur': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 37 36 12M16 11h21v21"/></svg>',
    'right': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 24h32M26 10l14 14-14 14"/></svg>',
    'dr': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 11l25 25M16 37h21V16"/></svg>',
    'clock': '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17"/><path d="M24 13v11l8 5"/></svg>',
    'bus': '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="9" y="7" width="30" height="31" rx="5"/><path d="M9 25h30M16 38v4M32 38v4M16 32h.1M32 32h.1M18 13h12"/></svg>',
    'car': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 35V25l5-12h24l5 12v10zM7 25h34M12 35v5M36 35v5M14 30h.1M34 30h.1"/></svg>',
    'card': '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="11" width="36" height="26" rx="4"/><path d="M6 19h36M13 30h9"/></svg>',
}

def home_bits():
    acc = read('contenu-accueil.md')
    t = read('contenu-contact.md')
    about = [l for l in read('contenu-apropos.md').splitlines() if l and not l.startswith(('#', 'H1', '('))]
    return dict(
        P=dict(re.findall(r'^(P\d): (.+)$', acc, re.M)),
        eng=re.search(r'## NOTRE ENGAGEMENT ENVERS VOUS\n(.+?)\n(.+?)\n', acc).groups(),
        app=re.search(r'## UNE APPROCHE DÉLICATE ET PROFESSIONNELLE\n(.+?)\n(.+?)\n', acc).groups(),
        bus=re.search(r'Vous prenez l’autobus\?\n(.+)', t).group(1),
        car=re.search(r'En voiture\?\n(.+)', t).group(1),
        fin=next(p for p in about if 'DentoPlan' in p).replace('dans la section Financement ou auprès', 'auprès'),
        parti=next(p for p in about if p.startswith('Partis un peu vite')),
    )

def btn_rdv(cls='btn', label='Prendre rendez-vous'): return f'<a class="{cls}" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON["msg"]}{label}</a>'
def btn_tel(cls='btn outline', label=TEL_L): return f'<a class="{cls}" href="tel:{TEL}" data-cta="tel">{ICON["phone"]}{label}</a>'
def short(s):
    return {'nettoyage-ems-gbt': 'Nettoyage EMS GBT', 'restauration-ceramique-cerec': 'Céramique CEREC', 'radiographie-numerique-3d': 'Radio 3D', 'greffe-de-gencives': 'Greffe', 'implants-dentaires': 'Implants'}.get(s['slug'], s['name'])
def team_cards(d, sizes='(max-width: 720px) 45vw, (max-width: 1020px) 30vw, 230px'):
    return ''.join(f'''<a class="tm rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, sizes)}<h3>{e(p['name'])}</h3><span class="role">{e(p['role'])}</span></a>''' for i, p in enumerate(TEAM))

# ================================================================== V7 — GUIDÉE
LINES = [  # les soins regroupés par besoin, dessinés comme les lignes d'un plan de transport
    ('prevenir', 'Prévenir', ['nettoyage-ems-gbt', 'nettoyage-dentaire', 'parodontie', 'radiographie-numerique-3d', 'plaque-occlusale']),
    ('reparer', 'Réparer', ['obturation', 'restauration-ceramique-cerec', 'couronnes', 'traitement-de-canal', 'laser-solea']),
    ('remplacer', 'Remplacer et opérer', ['implants-dentaires', 'chirurgie-buccale', 'greffe-de-gencives']),
    ('embellir', 'Embellir', ['blanchiment', 'facettes']),
]
def svc_lines(prefix, level='h3'):
    out = ''
    for key, label, slugs in LINES:
        stops = ''.join(f'<li><a href="{prefix}{s}/"><b>{e(SVC[s]["name"])}</b><span>{e(SVC[s]["excerpt"])}…</span></a></li>' for s in slugs)
        out += f'<div class="ln ln-{key} rv"><{level} class="ln-h">{label}</{level}><ol>{stops}</ol></div>'
    return f'<div class="lines">{out}</div>'

def home_v7(d):
    B = home_bits()
    art = {a['slug']: a for a in ARTICLES}
    S = lambda slug: (f'soins-dentaires/{slug}/', SVC[slug]['name'])
    A = lambda slug: (f'conseils/{slug}/', art[slug]['title'])
    half = '(max-width: 1020px) 100vw, 560px'
    tel_big = f'<a class="g7-tel" href="tel:{TEL}" data-cta="tel">{TEL_L}</a>'
    needs = [
        ('up', 'J’ai mal, c’est urgent', 'Douleur, dent cassée, enflure', 'Appelez-nous directement',
         'Pour une urgence, appelez-nous directement. Nous sommes ouverts du lundi au jeudi de 8 h à 17 h et le vendredi de 8 h à 14 h.', tel_big,
         [S('traitement-de-canal'), A('dents-sensibles-prevenir'), A('conseils-post-operatoires-suite-a-une-chirurgie-extraction')], 'urgent'),
        ('right', 'Un nettoyage, un examen', 'Visite régulière, gencives', 'Un nettoyage plus doux',
         verbatim('Grâce à une combinaison d’air, d’eau tiède et d’une poudre fine, le nettoyage permet de retirer efficacement le biofilm dentaire et certaines taches superficielles', 'services/nettoyage-ems-gbt.md') + '.',
         svc_photo('nettoyage-ems-gbt', d, half), [S('nettoyage-ems-gbt'), S('nettoyage-dentaire'), S('parodontie')], ''),
        ('dr', 'Une carie, une dent brisée', 'Plombage, couronne, céramique', 'Une restauration complète, en un seul rendez-vous',
         verbatim('la technologie Cerec 3D qui, à l’aide de notre unité d’usinage dernier cri, permet une restauration complète en un seul rendez-vous.', 'contenu-accueil.md').replace('la technologie Cerec 3D qui,', 'La technologie CEREC 3D,', 1),
         svc_photo('restauration-ceramique-cerec', d, half), [S('restauration-ceramique-cerec'), S('obturation'), S('couronnes')], ''),
        ('ur', 'Il me manque une dent', 'Implant, pont', 'Remplacer une dent absente',
         verbatim('On peut maintenant remplacer une dent absente avec une dent similaire à la dent d’origine.', 'services/implants.md'),
         svc_photo('implants-dentaires', d, half), [S('implants-dentaires'), S('couronnes'), S('radiographie-numerique-3d')], 'blanc'),
        ('ur', 'Un plus beau sourire', 'Blanchiment, facettes', 'Embellir votre sourire',
         verbatim('Souvent utilisées afin de restaurer un sourire éclatant, les facettes dentaires sont de fines coquilles recouvrant la surface de la dent.', 'services/facettes.md'),
         img('dent-800.webp', 'Dent blanche sur fond clair', d, 800, 534, half), [S('blanchiment'), S('facettes'), S('restauration-ceramique-cerec')], 'blanc'),
        ('dr', 'Je grince des dents', 'Mâchoire, maux de tête', 'Protéger vos dents la nuit',
         verbatim('Elle est portée la nuit afin d’empêcher que les dents du haut n’entrent en contact avec celles du bas.', 'services/plaque-occlusale.md').replace('Elle est', 'La plaque occlusale est', 1),
         svc_photo('plaque-occlusale', d, half), [S('plaque-occlusale'), A('le-bruxisme-comment-le-stress-affecte-vos-dents')], ''),
        ('right', 'J’ai peur du dentiste', 'Craintes, aiguilles, bruit', 'Vous avez certaines craintes?',
         verbatim('Sachez que notre équipe fera preuve d’empathie afin de vous accompagner et que votre dentiste est très expérimentée.', 'services/chirurgie-buccale.md'),
         img('duo-dentistes-1024.webp', 'Dre Ariane Doré et Dre Marie-Josée Blanchette, dentistes', d, 1024, 683, half), [S('laser-solea'), S('nettoyage-ems-gbt'), ('equipe/', 'Rencontrer l’équipe')], ''),
        ('right', 'C’est pour mon enfant', 'Première visite, prévention', 'Adultes et enfants bienvenus',
         verbatim('Adultes et enfants seront charmés par son sourire, son énergie, son empathie ainsi que sa façon attentionnée et amicale de les recevoir lors de leur rendez-vous.', 'contenu-equipe.md').replace('par son sourire', 'par le sourire de Dre Blanchette', 1),
         img('blanchette-portrait-1024.webp', 'Dre Marie-Josée Blanchette', d, 1024, 1280, half), [('equipe/#marie-josee-blanchette', 'Dre Marie-Josée Blanchette'), A('bien-se-brosser-dents'), A('prevention-en-hygiene-dentaire')], 'portrait'),
    ]
    rows = ''
    for i, (dir_, lab, sub, title, txt, media, links, cls) in enumerate(needs):
        cta = btn_tel('btn', 'Appeler maintenant') if cls == 'urgent' else btn_rdv('btn') + btn_tel('btn outline')
        li = ''.join(f'<li><a href="{u}">{e(n)}{ICON["arrow"]}</a></li>' for u, n in links)
        rows += f'''<li class="nd {cls}"><button type="button" aria-expanded="false" aria-controls="nd{i}"><span class="ar">{PICTO[dir_]}</span><span class="lb"><b>{lab}</b><small>{sub}</small></span></button>
        <div class="np" id="nd{i}"><div class="np-media">{media}</div><div class="np-txt"><h2>{title}</h2><p>{txt}</p><ul>{li}</ul><div class="actions">{cta}</div></div></div></li>'''
    bus_nums = ''.join(f'<i>{n}</i>' for n in (55, 57, 59))
    qs = ''.join(f'''<li><a href="conseils/{a['slug']}/"><span>{e(a['title'])}</span>{PICTO['right']}</a></li>''' for a in ARTICLES)
    return f'''
<section class="g7" aria-labelledby="h1">
  <div class="wrap">
    <div class="g7-top"><h1 id="h1">Vos dentistes à Beauport, ville de Québec</h1><div class="status left" data-open-status aria-live="polite"></div></div>
    <div class="board" data-board>
      <div class="bd-head"><p class="bd-q">Comment <span class="nb">peut-on</span> vous aider?</p><p>Choisissez, on vous montre le chemin.</p></div>
      <figure class="bd-base">{img('equipe-scene-2000.webp', 'L’équipe du Centre dentaire Blanchette', d, 2000, 1333, '(max-width: 1020px) 100vw, 760px', True)}<figcaption>{PHRASE}</figcaption></figure>
      <ul class="bd-list">{rows}</ul>
    </div>
  </div>
</section>

<section class="signs" aria-labelledby="sg-t">
  <div class="wrap">
    <h2 class="h-2" id="sg-t">Se rendre à la clinique, sans chercher</h2>
    <div class="sg-grid">
      <div class="sg sg-hours rv"><span class="pic">{PICTO['clock']}</span><h3>Heures d’ouverture</h3><ul class="hours">{hours_list()}</ul><a class="sg-tel" href="tel:{TEL}" data-cta="tel">{TEL_L}</a></div>
      <div class="sg sg-car rv d1"><span class="pic">{PICTO['car']}</span><h3>En voiture</h3><p>{e(B['car'])}</p><a class="link-arrow" href="{MAPS}" target="_blank" rel="noopener" data-cta="maps">Ouvrir l’itinéraire {ICON['arrow']}</a></div>
      <div class="sg sg-bus rv d2"><span class="pic">{PICTO['bus']}</span><h3>En autobus</h3><p class="rt">{bus_nums}</p><p>{e(B['bus'])}</p></div>
      <div class="sg sg-fin rv d3"><span class="pic">{PICTO['card']}</span><h3>Votre budget est limité?</h3><p>{e(B['fin'].replace('Votre budget est limité? ', ''))}</p></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="soins-t">
  <div class="wrap">
    <div class="sec-head"><div><h2 class="h-2" id="soins-t">Le plan des soins</h2><p class="lead">{e(B['eng'][0].replace('seront répondre', 'sauront répondre'))}</p></div><a class="link-arrow" href="soins-dentaires/">Voir les {len(SERVICES)} soins {ICON['arrow']}</a></div>
    {svc_lines('soins-dentaires/')}
  </div>
</section>

<section class="section mist" aria-labelledby="eq-t">
  <div class="wrap">
    <div class="sec-head"><div><h2 class="h-2" id="eq-t">Les visages qui vous accueillent</h2><p class="lead">{e(B['app'][0])}</p></div><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></div>
    <div class="team-row">{team_cards(d)}</div>
  </div>
</section>

<section class="section" aria-labelledby="cons-t">
  <div class="wrap split top">
    <div class="rv"><h2 class="h-2" id="cons-t">Partis un peu vite?</h2><p class="lead" style="margin-top:20px">{e(B['parti'].replace('Partis un peu vite? ', '').replace('visitez notre section conseils', 'visitez nos conseils'))}</p></div>
    <ul class="qlist rv d1">{qs}</ul>
  </div>
</section>
{cta_band(d)}
<script src="assets/fx-v7.js?v=1" defer></script>'''

# ================================================================== V8 — EN DOUCEUR
def home_v8(d):
    B = home_bits()
    quote = verbatim('mes patients méritent ce qu’il y a de mieux et c’est pour eux que je l’ai fait.', 'services/laser-solea.md')
    team = ''.join(f'''<a class="pb rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 40vw, 210px')}<b>{e(p['name'])}</b><span>{e(p['role'])}</span></a>''' for i, p in enumerate(TEAM))
    soins = ''.join(f'''<li><a href="soins-dentaires/{s['slug']}/"><b>{e(s['name'])}</b><span>{e(s['excerpt'])}…</span></a></li>''' for s in SERVICES)
    calm = ('dents-sensibles-prevenir', 'le-bruxisme-comment-le-stress-affecte-vos-dents', 'conseils-post-operatoires-suite-a-une-chirurgie-extraction')
    arts = ''.join(f'''<a class="zart rv d{i % 3 + 1}" href="conseils/{a['slug']}/"><h3>{e(a['title'])}</h3><span>{a['minutes']} min de lecture</span></a>''' for i, a in enumerate([a for a in ARTICLES if a['slug'] in calm]))
    return f'''
<section class="z8" aria-labelledby="h1">
  <div class="wrap">
    <h1 id="h1" class="rv">Vos dentistes à Beauport, ville de Québec</h1>
    <p class="z8-big rv d1">Des soins attentionnés.<br>Une expérience humaine.</p>
  </div>
  <div class="z8-breath rv d2">
    <i class="halo" aria-hidden="true"></i><i class="halo b" aria-hidden="true"></i><i class="halo c" aria-hidden="true"></i>
    <div class="z8-pill">{img('equipe-scene-2000.webp', 'L’équipe du Centre dentaire Blanchette', d, 2000, 1333, '(max-width: 720px) 100vw, 1100px', True)}</div>
    <p class="z8-guide" aria-hidden="true"><span>Inspirez</span><span>Expirez</span></p>
  </div>
  <div class="wrap z8-foot">
    <p class="lead">Derrière chaque sourire, il y a une équipe qui prend soin de vous.</p>
    <div class="actions">{btn_rdv()}{btn_tel()}</div>
    <div class="status" data-open-status aria-live="polite"></div>
  </div>
</section>

<section class="z8-sec" aria-labelledby="cr-t">
  <div class="wrap z8-narrow rv">
    <h2 class="z8-h" id="cr-t">Vous avez certaines craintes?</h2>
    <p class="z8-p">{verbatim('Sachez que notre équipe fera preuve d’empathie afin de vous accompagner et que votre dentiste est très expérimentée.', 'services/chirurgie-buccale.md')}</p>
  </div>
</section>

<section class="z8-sec" aria-labelledby="sol-t">
  <div class="wrap">
    <figure class="z8-wave rv"><svg viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true"><path data-wave d="M0 110 L1200 110"/></svg><figcaption><span>le bruit strident de la turbine</span><span>sans la turbine</span></figcaption></figure>
    <div class="z8-two top">
      <h2 class="z8-h rv" id="sol-t">Moins de bruit.<br>Moins de vibration.</h2>
      <div class="rv d1"><p class="z8-p">{verbatim('l’élimination de la turbine sur la dent réduit le stress causé par la vibration diminuant ainsi les risques de sensibilité suivant une procédure.', 'services/laser-solea.md').replace('l’élimination', 'Avec le laser Solea, l’élimination', 1)}</p>
      <p class="z8-p">{verbatim('Plus de 99% des traitements Solea sont réalisables sans anesthésie, ce qui diminue considérablement votre temps de procédure chez le dentiste et permet souvent de tout régler en un seul rendez-vous.', 'services/laser-solea.md')}</p>
      <a class="link-arrow" href="soins-dentaires/laser-solea/">Le laser Solea {ICON['arrow']}</a></div>
    </div>
  </div>
</section>

<section class="z8-sec" aria-labelledby="ems-t">
  <div class="wrap z8-two">
    <div class="z8-drops rv" aria-hidden="true"><span>air</span><span>eau tiède</span><span>poudre fine</span></div>
    <div class="rv d1"><h2 class="z8-h" id="ems-t">Un nettoyage plus doux</h2>
      <p class="z8-p">{verbatim('Pour plusieurs patients, le nettoyage dentaire peut être associé à de l’inconfort, à une sensation de grattage ou à une sensibilité au niveau des gencives. La technologie EMS GBT a été conçue pour améliorer cette expérience.', 'services/nettoyage-ems-gbt.md')}</p>
      <a class="link-arrow" href="soins-dentaires/nettoyage-ems-gbt/">Le nettoyage EMS GBT {ICON['arrow']}</a></div>
  </div>
</section>

<section class="z8-sec" aria-label="Dre Marie-Josée Blanchette">
  <div class="wrap z8-two">
    <div class="z8-arch rv">{img('blanchette-portrait-1024.webp', 'Dre Marie-Josée Blanchette', d, 1024, 1280, '(max-width: 1020px) 90vw, 440px')}</div>
    <blockquote class="z8-quote rv d1"><p>« …{quote} »</p><cite>Dre Marie-Josée Blanchette, à propos du laser Solea</cite></blockquote>
  </div>
</section>

<section class="z8-sec" aria-labelledby="eq-t">
  <div class="wrap">
    <div class="z8-narrow rv"><h2 class="z8-h" id="eq-t">Des visages avant des instruments</h2><p class="z8-p">{e(B['app'][0])}</p></div>
    <div class="pebbles">{team}</div>
    <p class="z8-center"><a class="link-arrow" href="equipe/">Faire connaissance avec l’équipe {ICON['arrow']}</a></p>
  </div>
</section>

<section class="z8-sec" aria-labelledby="soins-t">
  <div class="wrap">
    <div class="z8-narrow rv"><h2 class="z8-h" id="soins-t">Tous les soins, au même endroit</h2><p class="z8-p">{e(B['eng'][0].replace('seront répondre', 'sauront répondre'))}</p></div>
    <ul class="z8-list rv">{soins}</ul>
  </div>
</section>

<section class="z8-sec" aria-labelledby="cons-t">
  <div class="wrap">
    <div class="z8-narrow rv"><h2 class="z8-h" id="cons-t">De retour à la maison</h2><p class="z8-p">Si vous ne trouvez pas réponse à vos questions, n’hésitez pas à nous contacter. Votre bien-être est notre priorité.</p></div>
    <div class="zarts">{arts}</div>
    <p class="z8-center"><a class="link-arrow" href="conseils/">Tous les conseils {ICON['arrow']}</a></p>
  </div>
</section>
{cta_band(d, 'Quand vous voudrez, nous serons là')}
<script src="assets/fx-v8.js?v=1" defer></script>'''

# ================================================================== V9 — TECHNO 3D
def home_v9(d):
    B = home_bits()
    ch = [  # (mode, nom, titre, page, étapes, phrase, « Tout sur … »)
        ('cerec', 'CEREC 3D', 'Votre dent, refaite en un seul rendez-vous', 'restauration-ceramique-cerec',
         ['Empreinte 3D de la dent, à l’aide d’une caméra intra-orale', 'La dent idéale est dessinée par ordinateur', 'Elle est confectionnée dans notre chambre d’usinage', 'Elle est posée pendant le même rendez-vous'],
         verbatim('Sans solution pâteuse dans la bouche et en un seul rendez-vous, nombreux sont les avantages de la technologie CEREC 3D.', 'services/restauration-ceramique-cerec.md'), 'le CEREC 3D'),
        ('solea', 'Laser Solea', 'La lumière remplace la turbine', 'laser-solea',
         ['Plus de 99 % des traitements Solea réalisables sans anesthésie', 'Sans le bruit strident de la turbine', 'Aucuns frais supplémentaires'],
         verbatim('Le laser Solea est un outil hautement ajustable pour le dentiste qui permet d’atteindre des degrés de précision autrement inatteignable.', 'services/laser-solea.md').replace('inatteignable.', 'inatteignables.'), 'le laser Solea'),
        ('ems', 'EMS GBT', 'On voit le biofilm, puis on l’efface', 'nettoyage-ems-gbt',
         ['Repérer les zones à nettoyer', 'Air, eau tiède et poudre fine', 'Ne pas travailler inutilement sur les zones déjà propres'],
         verbatim('La Guided Biofilm Therapy permet de mieux repérer les zones à nettoyer et d’intervenir de manière plus précise.', 'services/nettoyage-ems-gbt.md'), 'le nettoyage EMS GBT'),
        ('radio', 'Radiographie 3D', 'Voir ce que l’œil ne voit pas', 'radiographie-numerique-3d',
         ['La position exacte des racines', 'L’épaisseur de l’os', 'La position du nerf dentaire'],
         verbatim('Mesurer l’épaisseur de l’os ou connaître la position exacte des racines d’une dent ne sont que quelques-unes des informations cruciales que la radiographie numérique 3D nous permet de recueillir.', 'services/radiographie-numerique-3d.md'), 'la radiographie 3D'),
    ]
    chs = ''
    for k, n, t, slug, st, p, about in ch:
        steps = ''.join(f'<li>{e(x)}</li>' for x in st)
        chs += f'''<article class="nch" data-mode="{k}" id="{k}"><div class="nch-in"><p class="nch-k">{n}</p><h2>{t}</h2><ol class="nch-steps">{steps}</ol><p class="nch-p">{p}</p><a class="link-arrow" href="soins-dentaires/{slug}/">Tout sur {about} {ICON['arrow']}</a></div></article>'''
    tabs = ''.join(f'<a href="#{c[0]}" data-tab="{c[0]}">{c[1]}</a>' for c in ch)
    spec = [
        ('CEREC 3D', 'Couronnes et restaurations en céramique', 'Un seul rendez-vous, sans solution pâteuse', 'restauration-ceramique-cerec'),
        ('Laser Solea', 'Tissus durs et mous', 'Plus de 99 % des traitements réalisables sans anesthésie', 'laser-solea'),
        ('EMS GBT', 'Nettoyage, entretien des implants et des appareils orthodontiques', 'Un nettoyage plus ciblé, plus doux et plus confortable', 'nettoyage-ems-gbt'),
        ('Radiographie numérique', 'Diagnostic, implantologie, endodontie', 'Une image plus claire, 60 fois moins d’exposition', 'radiographie-numerique-3d'),
    ]
    verbatim('diminué de 60 fois l’exposition', 'services/radiographie-numerique-3d.md')
    rows = ''.join(f'<tr><th scope="row"><a href="soins-dentaires/{s}/">{n}</a></th><td>{u}</td><td>{g}</td></tr>' for n, u, g, s in spec)
    others = ''.join(f'<a href="soins-dentaires/{s["slug"]}/">{e(s["name"])}</a>' for s in SERVICES if s['slug'] not in {x[3] for x in spec})
    arts3 = ''.join(art_card(a, i, 'conseils/') for i, a in enumerate(ARTICLES[:3]))
    return f'''
<section class="n9" data-stage aria-labelledby="h1">
  <div class="n9-view" aria-hidden="true"><div class="n9-fallback">{svc_photo('restauration-ceramique-cerec', d, '100vw', eager=True)}</div></div>
  <div class="n9-hero"><div class="wrap">
    <h1 id="h1">Vos dentistes à Beauport, ville de Québec</h1>
    <p class="n9-big">Une dent. Quatre technologies.</p>
    <p class="lead">{verbatim('Nous demeurons à l’avant-garde des plus récentes technologies', 'contenu-accueil.md')} afin de vous offrir la gamme de soins dentaires la plus complète sur le marché.</p>
    <div class="actions">{btn_rdv()}{btn_tel()}</div>
    <div class="status left" data-open-status aria-live="polite"></div>
    <p class="n9-hint">Faites tourner la dent, puis défilez.</p>
  </div></div>
  {chs}
  <nav class="n9-tabs" aria-label="Technologies">{tabs}</nav>
</section>

<section class="section" aria-labelledby="cl-t">
  <div class="wrap">
    <div class="sec-head"><div><h2 class="h-2" id="cl-t">Dans nos salles, pour vrai</h2><p class="lead">{e(B['P']['P2'])}</p></div></div>
    <div class="n9-reel">
      <figure class="rv">{svc_photo('radiographie-numerique-3d', d, '(max-width: 720px) 100vw, 760px')}<figcaption>La radiographie est projetée à l’écran pour vous expliquer ce qui se passe dans votre bouche.</figcaption></figure>
      <figure class="rv d1">{svc_photo('restauration-ceramique-cerec', d, '(max-width: 720px) 100vw, 440px')}<figcaption>Empreinte 3D à la caméra intra-orale.</figcaption></figure>
      <figure class="rv d2">{svc_photo('traitement-de-canal', d, '(max-width: 720px) 100vw, 440px')}<figcaption>Un travail minutieux, avec loupes de grossissement.</figcaption></figure>
    </div>
  </div>
</section>

<section class="section n9-spec" aria-labelledby="sp-t">
  <div class="wrap">
    <h2 class="h-2" id="sp-t">La fiche technique</h2>
    <div class="n9-table"><table><thead><tr><th scope="col">Technologie</th><th scope="col">Sert à</th><th scope="col">Ce que ça change pour vous</th></tr></thead><tbody>{rows}</tbody></table></div>
    <div class="n9-others"><h3>Et tous les autres soins</h3><div>{others}</div></div>
  </div>
</section>

<section class="section" aria-labelledby="eq-t">
  <div class="wrap">
    <div class="sec-head"><div><h2 class="h-2" id="eq-t">La technologie ne sourit pas. Elles, oui.</h2><p class="lead">{e(B['app'][0])}</p></div><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></div>
    <div class="team-row">{team_cards(d)}</div>
  </div>
</section>

<section class="section mist" aria-labelledby="cons-t">
  <div class="wrap">
    <div class="sec-head"><div><h2 class="h-2" id="cons-t">Nos conseils d’expert</h2></div><a class="link-arrow" href="conseils/">Tous les conseils {ICON['arrow']}</a></div>
    <div class="grid-3">{arts3}</div>
  </div>
</section>
{cta_band(d)}
<script src="assets/three.min.js" defer></script>
<script src="assets/dent-v9.js?v=1" defer></script>'''

# ================================================================== V10 — ZÉRO GARDE-FOU
CARDS = {  # année (bio), pouvoir (clin d'œil tiré de la bio), phrase VERBATIM de la bio
    'marie-josee-blanchette': ('2005', 'Travaux minutieux et délicats', 'elle a tout de suite su que, pour elle, la dentisterie était le plus beau métier du monde.'),
    'ariane-dore': ('2024', 'Expliquer clairement', 'bâtir une relation de confiance durable avec chacun de ses patients.'),
    'marie-eve-hygieniste': ('2008', 'La douceur', 'J’ai le souci du travail bien fait, en douceur, et bien sûr toujours avec le sourire.'),
    'sydjie': ('2008', 'Se donner à 100 %', 'Une équipe souriante, douée et soucieuse de votre bien-être, c’est ce que vous rencontrerez en entrant chez nous!'),
    'marisol': ('2001', 'La délicatesse', 'j’ai toujours misé sur la communication et ma délicatesse afin d’entretenir un climat agréable et de confiance'),
    'karine': ('2005', 'L’art et la vie de famille', 'Une belle gang motivé et passionné qui arrive au travail avec le sourire. Le rêve bref!'),
    'marie-eve-assistante': ('2007', 'Rassurer tout le monde', 'Mon but est de vous voir partir avec le sourire!'),
    'rosie': ('', 'Top secret', ''),
    'sandra': ('', 'Être à l’écoute', 'Je vous le dis, avec l’équipe du Centre Dentaire Blanchette, vous ne pouvez qu’en sortir heureux!'),
    'laurence': ('', 'Avoir réponse à tout', 'J’adore également le contact privilégié que j’ai avec les patients.'),
}
WHEEL = [  # un conseil VERBATIM par article
    ('bien-se-brosser-dents', 'Brossage', 'Il est important de faire un mouvement de rotation sur les dents durant le brossage, et non un mouvement de va-et-vient.'),
    ('le-bruxisme-comment-le-stress-affecte-vos-dents', 'Bruxisme', 'Il est primordial de contacter votre dentiste si vous pensez grincer des dents pendant la nuit.'),
    ('meilleurs-aliments-dents-sante', 'Fromage', 'manger du fromage après un repas provoque la sécrétion de salive, ce qui nettoie la bouche et enlève les bactéries qui sont logées entre les dents.'),
    ('dents-sensibles-prevenir', 'Sensible', 'En simple, crachez sans rincer.'),
    ('directives-a-suivre-pour-les-greffes', 'Greffe', 'Ne pas toucher ni regarder la greffe de gencive en tirant la lèvre.'),
    ('prevention-en-hygiene-dentaire', 'Prévention', 'Nous vous recommandons de venir nous voir 2 fois par année afin de détecter à temps un éventuel problème dans votre bouche.'),
    ('conseils-post-operatoires-suite-a-une-chirurgie-extraction', 'Extraction', 'Garder une bonne hygiène buccale pour aider à mieux guérir.'),
]
def note(txt, cls=''):
    txt = txt.replace('« ', '«\u00a0').replace(' »', '\u00a0»')
    return f'<p class="sticky {cls}"><span>{txt}</span><small>la stagiaire</small></p>'

def home_v10(d):
    cards = ''
    for i, p in enumerate(TEAM):
        an, pw, q = CARDS[p['slug']]
        if q: verbatim(q, 'contenu-equipe.md')
        qt = f'<blockquote>«\u00a0{e(q[0].upper() + q[1:])}\u00a0»</blockquote>' if q else '<blockquote>Sa biographie s’en vient. Le suspense est insoutenable.</blockquote>'
        edition = f'depuis {an}' if an else 'édition limitée'
        cards += f'''<article class="tc tc-{p['group']}" data-card style="--k:{i}"><div class="tc-in">
      <div class="tc-f"><header><b>{e(p['name'])}</b><i>{i + 1}/{len(TEAM)}</i></header>{portrait(p, d, '(max-width: 720px) 44vw, 240px')}<footer><span>{e(p['role'])}</span><em>{edition}</em></footer><span class="holo" aria-hidden="true"></span></div>
      <div class="tc-b"><h3>{e(p['name'])}</h3><p class="pw"><small>Pouvoir spécial</small>{e(pw)}</p>{qt}<a href="equipe/#{p['slug']}">{'Sa bio complète' if p['bio'] else 'Voir l’équipe'} {ICON['arrow']}</a></div>
      <button type="button" class="tc-t" aria-label="Retourner la carte de {e(p['name'])}" aria-pressed="false"></button></div></article>'''
    balls = ''.join(f'<a class="ball b{i % 5}" href="soins-dentaires/{s["slug"]}/" draggable="false"><span>{e(short(s))}</span></a>' for i, s in enumerate(SERVICES))
    tips = []
    for slug, lab, t in WHEEL:
        verbatim(t, f'conseils/{slug}.md')
        tips.append(dict(u=f'conseils/{slug}/', l=lab, t=t[0].upper() + t[1:], a=next(a['title'] for a in ARTICLES if a['slug'] == slug)))
    seg = ''.join(f'<li style="--s:{i}"><span>{e(x["l"])}</span></li>' for i, x in enumerate(tips))
    cred = ''.join(f'<div><dt>{e(p["role"])}</dt><dd>{e(p["name"])}</dd></div>' for p in TEAM)
    solea = verbatim('Plus de 99% des traitements Solea sont réalisables sans anesthésie', 'services/laser-solea.md')
    verbatim('Une visite chez le dentiste sans piqûre, sans engourdissement WOW!', 'services/laser-solea.md')
    fire = lambda s: f'<span class="fire">{s}</span>'
    brush = '<svg viewBox="0 0 300 80"><rect x="96" y="30" width="200" height="20" rx="10" fill="#ff7a45"/><rect x="150" y="35" width="90" height="4" rx="2" fill="#ffd9c2"/><rect x="4" y="28" width="104" height="24" rx="12" fill="#ffc24b"/><g fill="#fff"><rect x="12" y="2" width="13" height="28" rx="4"/><rect x="28" y="0" width="13" height="30" rx="4"/><rect x="44" y="2" width="13" height="28" rx="4"/><rect x="60" y="0" width="13" height="30" rx="4"/><rect x="76" y="2" width="13" height="28" rx="4"/></g><g fill="#4fd1c9"><rect x="12" y="2" width="13" height="9" rx="4"/><rect x="44" y="2" width="13" height="9" rx="4"/><rect x="76" y="2" width="13" height="9" rx="4"/></g></svg>'
    return f'''
<section class="x-hero" data-brush aria-labelledby="h1">
  <div class="x-photo">{img('equipe-scene-2000.webp', 'L’équipe du Centre dentaire Blanchette', d, 2000, 1333, '100vw', True)}</div>
  <div class="x-title"><p class="x-pre">Laissez-nous vous présenter notre</p><p class="x-fire">{fire('Équipe')} {fire('de feu!')}</p></div>
  <canvas class="x-goo" aria-hidden="true"></canvas>
  <div class="x-brosse" aria-hidden="true">{brush}</div>
  <div class="x-hud"><p><b data-pct>0 %</b> <span data-msg>Ce site est sale. Brossez-le!</span></p><button type="button" data-skip>Passer</button></div>
  <div class="x-bottom"><div class="wrap"><h1 id="h1">Vos dentistes à Beauport, ville de Québec</h1><div class="actions">{btn_rdv()}{btn_tel('btn light')}</div><div class="status left" data-open-status aria-live="polite"></div></div></div>
</section>

<section class="x-zoom" data-zoom aria-label="Centre dentaire Blanchette">
  <div class="x-zoom-in">
    {svc_photo('radiographie-numerique-3d', d, '100vw')}
    <svg class="x-mask" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><mask id="xm" maskUnits="userSpaceOnUse" x="-200" y="-400" width="2000" height="1700"><rect x="-200" y="-400" width="2000" height="1700" fill="#fff"/><g data-zoomg><text x="800" y="520" text-anchor="middle" fill="#000">BLANCHETTE</text></g></mask></defs><rect x="-200" y="-400" width="2000" height="1700" fill="#0b2e2d" mask="url(#xm)"/></svg>
    <p class="x-zoom-k">Le Centre dentaire Blanchette présente</p>
    <p class="x-zoom-t"><span>Des soins attentionnés.</span> <span>Une expérience humaine.</span></p>
  </div>
</section>

<section class="x-cards" data-pack aria-labelledby="eq-t">
  <div class="wrap">
    <div class="x-head"><h2 id="eq-t">Collectionnez-les toutes</h2><p>Dix cartes. Touchez une carte pour la retourner.</p><div class="x-tools"><button type="button" class="btn" data-shuffle>Brasser les cartes</button><a class="btn outline" href="equipe/">La version sérieuse</a></div></div>
    <div class="tcs-zone"><button type="button" class="pack" data-open aria-label="Ouvrir le paquet de cartes"><span class="pack-in"><img src="img/symbole-512.png" width="512" height="512" alt="" loading="lazy"><b>Équipe de feu</b><i>10 cartes · série 2026</i></span></button>
    <div class="tcs">{cards}</div></div>
    {note('J’ai fait imprimer des cartes holographiques. Est-ce que j’avais le droit?', 'n1')}
  </div>
</section>

<section class="x-laser" data-laser aria-labelledby="las-t">
  <canvas aria-hidden="true"></canvas>
  <div class="wrap">
    <h2 id="las-t">Une visite chez le dentiste sans…</h2>
    <p class="x-words"><span data-burn>piqûre</span> <span data-burn>engourdissement</span> <span data-burn>turbine</span></p>
    <p class="x-wow" aria-hidden="true">WOW!</p>
    <div class="x-laser-foot"><p>{solea}. Visez les mots avec le laser.</p><div class="x-tools"><a class="btn light" href="soins-dentaires/laser-solea/">Le vrai laser Solea</a><button type="button" class="btn ghost-light" data-reload>Recharger</button></div></div>
  </div>
</section>

<section class="x-pit" data-pit aria-labelledby="soins-t">
  <div class="wrap x-head"><h2 id="soins-t">Nos {len(SERVICES)} soins, en vrac</h2><p>Lancez-les, empilez-les, ou cliquez pour lire la page.</p><div class="x-tools"><button type="button" class="btn" data-shake>Secouer</button><a class="btn outline" href="soins-dentaires/">La liste bien rangée</a></div></div>
  <div class="pit">{balls}</div>
  {note('On m’a dit « mets les soins en liste ». J’ai entendu « mets de la gravité ».', 'n2')}
</section>

<section class="x-wheel" data-wheel aria-labelledby="cons-t">
  <div class="wrap">
    <div class="wh"><ul class="wh-d">{seg}</ul><button type="button" class="wh-b" data-spin>Tournez!</button><i class="wh-p" aria-hidden="true"></i></div>
    <div class="wh-r"><h2 id="cons-t">La roue des conseils</h2><div class="wh-out" aria-live="polite"><p class="wh-t">Tournez la roue : elle tombe toujours sur un vrai conseil de la clinique.</p><a class="link-arrow" href="conseils/">Tous les conseils {ICON['arrow']}</a></div></div>
    <script type="application/json" data-tips>{json.dumps(tips, ensure_ascii=False).replace('</', '<\\/')}</script>
  </div>
</section>

<section class="x-red" data-red aria-labelledby="red-t">
  <div class="wrap"><h2 id="red-t">Ne pas appuyer</h2><button type="button" class="redb"><span class="sr">Le bouton à ne pas toucher</span></button><p data-redmsg aria-live="polite">Sérieusement. Personne ne sait que ce bouton est en ligne.</p></div>
  {note('C’est pas moi.', 'n3')}
</section>

<section class="x-credits" aria-labelledby="gen-t">
  <div class="x-roll"><div class="x-roll-in">
    <h2 id="gen-t">Centre dentaire Blanchette</h2>
    <p>Une équipe professionnelle, passionnée et attentionnée, depuis 2008</p>
    <h3>Par ordre d’apparition</h3><dl>{cred}</dl>
    <h3>Effets spéciaux</h3><dl><div><dt>Céramique en un rendez-vous</dt><dd>CEREC 3D</dd></div><div><dt>Lumière</dt><dd>Laser Solea</dd></div><div><dt>Air, eau tiède et poudre fine</dt><dd>EMS GBT</dd></div><div><dt>Vision à travers</dt><dd>Radiographie 3D</dd></div></dl>
    <h3>Lieu de tournage</h3><p>{e(ADDR)}<br>juste au-dessus du Pharmaprix</p>
    <h3>Transport des vedettes</h3><p>Arrêts 5476, 5487 et 3852<br>Parcours 55, 57 et 59</p>
    <h3>Financement</h3><p>DentoPlan et ACCORD D</p>
    <p class="x-end">{fire('À votre tour!')}</p>
  </div></div>
</section>
{cta_band(d)}
<button class="x-sound" type="button" aria-pressed="false" aria-label="Son"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="off" d="M17 9.5l5 5M22 9.5l-5 5"/></svg></button>
<script src="assets/fx-v10.js?v=1" defer></script>'''

HOMES = {'v7': home_v7, 'v8': home_v8, 'v9': home_v9, 'v10': home_v10}
