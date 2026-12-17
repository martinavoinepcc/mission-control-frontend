#!/usr/bin/env python3
"""Génère le nouveau site (maquette) du Centre dentaire Blanchette.

Tout le texte vient du site actuel (dossier contenu/, copié tel quel le 2026-12-17).
Sortie : public/nouveau-site-cdb/ du dépôt mission-control-frontend.
Usage : python3 -I tools/nouveau-site-cdb/build.py
"""
import html, json, os, re, shutil, sys, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
C = os.path.join(HERE, 'contenu')
OUT = os.path.normpath(os.path.join(HERE, '..', '..', 'public', 'nouveau-site-cdb'))
SITE = 'https://centredentaireblanchette.ca'  # adresse finale prévue (canonique au lancement)

TEL = '+14186633333'; TEL_L = '418-663-3333'
MAIL = 'reception@centredentaireblanchette.ca'
MSG = 'https://m.me/119052761557792?ref=bouton_rdv'
FB = 'https://www.facebook.com/CentreDentaireBlanchette/'
MAPS = 'https://www.google.com/maps/place/Centre+Dentaire+Blanchette/@46.8996238,-71.190567,17z'
ADDR = '900 Bd Raymond, suite 202, Beauport, QC, G1B 3G3'
HOURS = [(1, 'Lundi', '8 h à 17 h'), (2, 'Mardi', '8 h à 17 h'), (3, 'Mercredi', '8 h à 17 h'), (4, 'Jeudi', '8 h à 17 h'), (5, 'Vendredi', '8 h à 14 h')]

e = lambda s: html.escape(s, quote=True)

def inline(s):
    s = e(s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<![*\w])\*(?!\s)(.+?)(?<!\s)\*(?!\*)', r'<em>\1</em>', s)
    return s

def md_blocks(lines):
    """Petit convertisseur : ## / ###, listes -, citations >, paragraphes."""
    out, ul, bq = [], [], []
    def flush():
        nonlocal ul, bq
        if ul: out.append('<ul>' + ''.join(f'<li>{inline(x)}</li>' for x in ul) + '</ul>'); ul = []
        if bq: out.append('<blockquote>' + ''.join(f'<p>{inline(x)}</p>' for x in bq) + '</blockquote>'); bq = []
    for raw in lines:
        l = raw.strip()
        if not l: flush(); continue
        if l.startswith('- '):
            if bq: flush()
            ul.append(l[2:]); continue
        if l.startswith('>'):
            if ul: flush()
            bq.append(l.lstrip('> ').strip()); continue
        flush()
        if l.startswith('### '): out.append(f'<h3>{inline(l[4:])}</h3>')
        elif l.startswith('## '): out.append(f'<h2>{inline(cap(l[3:]))}</h2>')
        else: out.append(f'<p>{inline(l)}</p>')
    flush()
    return '\n'.join(out)

def cap(s):
    """Titres en MAJUSCULES du site actuel -> casse de phrase (plus lisible), sans changer les mots."""
    s = s.strip().strip('"').strip()
    letters = [c for c in s if c.isalpha()]
    if letters and sum(c.isupper() for c in letters) / len(letters) > 0.6:
        s = s.lower()
        s = s[0].upper() + s[1:]
    else:
        m = re.match(r'^([A-ZÀ-Ý]{2,}(?:\s+[A-ZÀ-Ý]{2,})+)(\b.*)$', s)
        if m:
            s = m.group(1).capitalize() + m.group(2)
    for w in ['Beauport', 'Québec', 'CEREC', 'Solea', 'Blanchette', 'Marie-Josée', 'Associés', 'Dre ', 'EMS GBT', '3D']:
        s = re.sub(r'(?<![\w-])' + re.escape(w.lower()) + r'(?![\w-])', w, s, flags=re.I) if w.strip() not in ('Dre',) else re.sub(r'\bdre ', 'Dre ', s, flags=re.I)
    return s

def strip_md(s): return re.sub(r'\*+', '', s)
def excerpt(s, n=158):
    s = strip_md(s).strip()
    if len(s) <= n: return s
    cut = s[:n].rsplit(' ', 1)[0].rstrip(',;:')
    return cut + '…'

def read(p): return open(os.path.join(C, p), encoding='utf-8').read()

# ------------------------------------------------------------------ Soins
SVC_ORDER = [  # (nouveau slug, fichier, slug de la liste actuelle, ancienne adresse)
    ('laser-solea', 'laser-solea.md', 'laser-solea', '/portfolio/laser-solea/'),
    ('nettoyage-ems-gbt', 'nettoyage-ems-gbt.md', 'nettoyage-dentaire', '/portfolio/nettoyage-dentaire/'),
    ('restauration-ceramique-cerec', 'restauration-ceramique-cerec.md', 'restauration-en-ceramique-cerec', '/portfolio/restauration-en-ceramique-cerec/'),
    ('implants-dentaires', 'implants.md', 'les-implants', '/portfolio/les-implants/'),
    ('blanchiment', 'blanchiment.md', 'blanchiment-des-dents-beauport', '/portfolio/blanchiment/'),
    ('nettoyage-dentaire', 'nettoyage.md', 'le-nettoyage-dentaire', '/portfolio/le-nettoyage-dentaire/'),
    ('chirurgie-buccale', 'chirurgie-buccale.md', 'la-chirurgie-buccale', '/portfolio/la-chirurgie-buccale/'),
    ('couronnes', 'couronnes.md', 'les-couronnes', '/portfolio/les-couronnes/'),
    ('facettes', 'facettes.md', 'facettes', '/portfolio/facettes/'),
    ('greffe-de-gencives', 'greffe.md', 'greffe', '/portfolio/greffe/'),
    ('obturation', 'obturation.md', 'obturation', '/portfolio/obturation/'),
    ('parodontie', 'parodontie.md', 'parodontie', '/portfolio/parodontie/'),
    ('plaque-occlusale', 'plaque-occlusale.md', 'plaque-occlusale', '/portfolio/plaque-occlusale/'),
    ('radiographie-numerique-3d', 'radiographie-numerique-3d.md', 'radiographie-numerique-3d', '/portfolio/radiographie-numerique-3d/'),
    ('traitement-de-canal', 'traitement-de-canal.md', 'traitement-de-canal', '/portfolio/traitement-de-canal/'),
]
listing = {}
for line in read('contenu-services-liste.md').splitlines()[1:]:
    parts = [x.strip() for x in line.split('|')]
    if len(parts) == 3: listing[parts[0]] = (parts[1], parts[2])

SERVICES = []
for slug, fn, lslug, old in SVC_ORDER:
    lines = read('services/' + fn).splitlines()
    m = re.match(r'#\s*(.+?)\s+—\s+Title:\s*(.+)', lines[0])
    name, title = m.group(1), m.group(2)
    h1, tag, body = '', '', []
    for l in lines[1:]:
        if l.startswith('H1:'): h1 = l[3:].strip()
        elif l.startswith('H2:'): tag = l[3:].strip()
        elif l.startswith(('CTA:', 'Sidebar', 'Note', 'NOTE')): continue
        elif l.startswith('## ') and 'toujours à l’affût' in l: tag = l[3:].strip()
        else: body.append(l)
    # La dernière section « Prendre rendez-vous… » de la page EMS devient l'appel à l'action
    cta_title, cta_text = 'Besoin d’un rendez-vous ? Réponse rapide', ''
    if slug == 'nettoyage-ems-gbt':
        i = next(k for k, l in enumerate(body) if l.startswith('## Prendre rendez-vous'))
        cta_title = body[i][3:]; cta_text = ' '.join(x for x in body[i + 1:] if x.strip()); body = body[:i]
    lname, lex = listing[lslug]
    first_p = next(l for l in body if l.strip() and not l.startswith(('#', '-', '>')))
    SERVICES.append(dict(slug=slug, name=lname if slug != 'nettoyage-ems-gbt' else 'Nettoyage dentaire EMS GBT', title=title, h1=cap(h1),
                         tag=tag, body=md_blocks(body), excerpt=lex, desc=excerpt(first_p), old=old, cta_title=cta_title, cta_text=cta_text))
SVC = {s['slug']: s for s in SERVICES}

# ------------------------------------------------------------------ Conseils
ARTICLES = []
for line in read('conseils/_index.md').splitlines():
    m = re.match(r'\d+\.\s*(.+?)\s+—\s+(/\d{4}/\d\d/\d\d/([^/]+)/)', line)
    if not m: continue
    old, slug = m.group(2), m.group(3)
    raw = read(f'conseils/{slug}.md')
    fm, txt = raw.split('---', 2)[1], raw.split('---', 2)[2]
    meta = dict(re.findall(r'^(\w+):\s*(.+)$', fm, re.M))
    lines = txt.strip().splitlines()
    if lines and lines[-1].startswith('## ') and 'toujours à l’affût' in lines[-1]: lines = lines[:-1]
    first = next((l for l in lines if l.strip() and not l.startswith(('#', '-', '>'))), lines[0].lstrip('- '))
    words = len(re.findall(r'\w+', txt))
    ARTICLES.append(dict(slug=slug, old=old, date=meta['date'], title=cap(meta['title']), h1=cap(meta.get('h1', meta['title'])),
                         body=md_blocks(lines), desc=excerpt(first), minutes=max(1, round(words / 220))))
MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
def fdate(d): y, m, dd = map(int, d.split('-')); return f'{dd} {MOIS[m-1]} {y}'

# ------------------------------------------------------------------ Équipe
GROUPS = [('dentistes', 'Dentistes'), ('hygienistes', 'Hygiénistes dentaires'), ('assistantes', 'Assistantes dentaires'), ('secretaires', 'Secrétaires dentaires')]
ROLE_GROUP = {'Dentiste': 'dentistes', 'Hygiéniste': 'hygienistes', 'Assistante': 'assistantes', 'Secrétaire': 'secretaires'}
PHOTO = ['marie-josee-blanchette', 'ariane-dore', 'marie-eve-hygieniste', 'sydjie', 'marisol', 'karine', 'marie-eve-assistante', 'rosie', 'sandra', 'laurence']
ALT = {'marie-josee-blanchette', 'ariane-dore', 'marie-eve-hygieniste', 'marie-eve-assistante', 'rosie', 'sandra', 'laurence'}
TEAM = []
blocks = re.split(r'^## ', read('contenu-equipe.md'), flags=re.M)[1:]
for k, b in enumerate(blocks):
    lines = [l.strip() for l in b.strip().splitlines()]
    name, role = [x.strip() for x in lines[0].split('—', 1)]
    creds, paras, quote, inq = [], [], [], False
    for l in lines[1:]:
        if not l or l.startswith('(pas de bio'): continue
        if l.startswith('«') or inq:
            inq = True; t = l.lstrip('«').strip()
            end = t.endswith('»') or t.endswith('»')
            t = t.rstrip('»').strip()
            if t: quote.append(t)
            if end: inq = False
            continue
        (creds if len(l) < 125 else paras).append(l)
    creds = [c.replace('Formation professionnelle : ', '').strip() for c in creds if c != 'Formation professionnelle']
    slug = PHOTO[k]
    grp = next(v for kk, v in ROLE_GROUP.items() if role.startswith(kk))
    short_role = role.split(',')[0]
    TEAM.append(dict(slug=slug, name=name, role=short_role, full_role=role, group=grp, creds=creds, paras=paras, quote=quote,
                     bio=bool(creds or paras or quote), alt=slug in ALT))

# ------------------------------------------------------------------ Gabarits
def rel(depth): return '../' * depth

ICON = {
    'phone': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    'msg': '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.4 2 2 6.1 2 11.5c0 2.9 1.3 5.4 3.4 7.1V22l3.1-1.7c1.1.3 2.3.5 3.5.5 5.6 0 10-4.1 10-9.5S17.6 2 12 2zm1 12.8-2.6-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.4 5.8z"/></svg>',
    'mail': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/></svg>',
    'pin': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    'arrow': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    'ne': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    'fb': '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2h-2.6C11.3 2 10.5 3.6 10.5 6v2H8v3h2.5v11H14V11h2.6l.4-3z"/></svg>',
    'copy': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
}
LOGO = '''<svg viewBox="0 0 38 44" fill="none" aria-hidden="true"><path d="M3 43V19A16 16 0 0 1 35 19v24" stroke="currentColor" stroke-width="1.6"/><path d="M10 43V20a9 9 0 0 1 18 0v23" stroke="var(--oak)" stroke-width="1.6"/><path d="M15.5 16.5h4.2a3 3 0 0 1 0 6h-4.2zm0 6h4.8a3.4 3.4 0 0 1 0 6.8h-4.8zm0-6v12.8" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'''

NAV = [('equipe/', 'Équipe'), ('soins-dentaires/', 'Soins'), ('a-propos/', 'À propos'), ('conseils/', 'Conseils'), ('contact/', 'Contact')]

def jsonld(obj): return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>'

DENTIST = {
    '@context': 'https://schema.org', '@type': 'Dentist', '@id': SITE + '/#clinique',
    'name': 'Centre dentaire Blanchette', 'alternateName': 'Centre dentaire Blanchette & Associés',
    'url': SITE + '/', 'telephone': '+1-418-663-3333', 'email': MAIL,
    'image': SITE + '/img/equipe-gala-1024.webp', 'logo': SITE + '/assets/favicon.svg',
    'foundingDate': '2008', 'founder': {'@type': 'Person', 'name': 'Dre Marie-Josée Blanchette', 'jobTitle': 'Dentiste propriétaire, chirurgienne-dentiste'},
    'address': {'@type': 'PostalAddress', 'streetAddress': '900 Bd Raymond, suite 202', 'addressLocality': 'Québec (Beauport)', 'addressRegion': 'QC', 'postalCode': 'G1B 3G3', 'addressCountry': 'CA'},
    'geo': {'@type': 'GeoCoordinates', 'latitude': 46.8996238, 'longitude': -71.190567},
    'hasMap': MAPS,
    'openingHoursSpecification': [
        {'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], 'opens': '08:00', 'closes': '17:00'},
        {'@type': 'OpeningHoursSpecification', 'dayOfWeek': 'Friday', 'opens': '08:00', 'closes': '14:00'}],
    'areaServed': ['Beauport', 'Québec', 'Charlesbourg', 'Sainte-Brigitte-de-Laval'],
    'sameAs': [FB], 'knowsLanguage': 'fr-CA',
    'availableService': [{'@type': 'MedicalProcedure', 'name': s['name'], 'url': f"{SITE}/soins-dentaires/{s['slug']}/"} for s in SERVICES],
}

def crumbs_ld(items):
    return {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': SITE + '/' + p} for i, (n, p) in enumerate(items)]}

def crumbs_html(items, depth):
    out = [f'<a href="{rel(depth)}">Accueil</a>']
    for n, p in items[1:-1]: out.append(f'<span aria-hidden="true">/</span><a href="{rel(depth)}{p}">{e(n)}</a>')
    out.append(f'<span aria-hidden="true">/</span><span aria-current="page">{e(items[-1][0])}</span>')
    return '<nav class="crumbs" aria-label="Fil d’Ariane">' + ''.join(out) + '</nav>'

def head(title, desc, path, depth, og_img='img/equipe-gala-1024.webp', extra_ld=()):
    r = rel(depth)
    lds = [jsonld(DENTIST)] + [jsonld(x) for x in extra_ld]
    return f'''<!doctype html>
<html lang="fr-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<!-- MAQUETTE : retirer « noindex » au lancement sur centredentaireblanchette.ca -->
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="{SITE}/{path}">
<meta name="theme-color" content="#0A3832">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_CA">
<meta property="og:site_name" content="Centre dentaire Blanchette">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{SITE}/{path}">
<meta property="og:image" content="{SITE}/{og_img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="CA-QC"><meta name="geo.placename" content="Beauport, Québec"><meta name="geo.position" content="46.8996238;-71.190567">
<link rel="icon" href="{r}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&family=Manrope:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="{r}assets/site.css?v=1">
<link rel="alternate" type="text/plain" href="{r}llms.txt" title="Résumé pour les assistants IA">
{chr(10).join(lds)}
</head>'''

def header(depth, current):
    r = rel(depth)
    links = ''.join(f'<a class="nl" href="{r}{p}"{" aria-current=\"page\"" if current == p else ""}>{n}</a>' for p, n in NAV)
    mlinks = f'<a href="{r}"><span>Accueil</span></a>' + ''.join(f'<a href="{r}{p}"><span>{n}</span></a>' for p, n in NAV)
    return f'''<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<div class="preloader" aria-hidden="true"><div style="text-align:center;display:grid;justify-items:center"><svg viewBox="0 0 38 44" fill="none"><path d="M3 43V19A16 16 0 0 1 35 19v24" stroke="#FBF8F3" stroke-width="1.2"/><path d="M10 43V20a9 9 0 0 1 18 0v23" stroke="#C99B6D" stroke-width="1.2"/></svg><div class="pl-word">{''.join(f'<span style="animation-delay:{.25+i*.05:.2f}s">{c}</span>' for i, c in enumerate('Blanchette'))}</div><div class="pl-sub">Centre dentaire · Beauport</div></div></div>
<div class="curtain" aria-hidden="true"></div>
<header class="header" id="haut">
  <div class="wrap">
    <a class="brand" href="{r}" aria-label="Centre dentaire Blanchette, accueil">{LOGO}<span><b>Blanchette</b><small>Centre dentaire</small></span></a>
    <nav class="nav" aria-label="Navigation principale">
      {links}
      <a class="tel" href="tel:{TEL}" data-cta="tel">{ICON['phone']}<span>{TEL_L}</span></a>
      <a class="btn emerald sm" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger" data-magnetic>Prendre rendez-vous</a>
      <button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mmenu"><span></span><span></span></button>
    </nav>
  </div>
</header>
<div class="mmenu" id="mmenu" aria-hidden="true">
  <nav aria-label="Menu mobile">{mlinks}</nav>
  <div class="mfoot"><a class="btn light" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Prendre rendez-vous</a><a class="btn ghost" href="tel:{TEL}" data-cta="tel" style="--fg:#FBF8F3;box-shadow:inset 0 0 0 1.5px rgba(251,248,243,.6)">{ICON['phone']}{TEL_L}</a></div>
</div>
<main id="contenu">'''

def cta_big(depth, title='Besoin d’un rendez-vous à Beauport ?', sub='Réponse rapide', text=''):
    return f'''<section class="section cta-big on-dark" aria-labelledby="cta-t">
  <div class="wrap">
    <span class="eyebrow rv">Prendre rendez-vous</span>
    <h2 class="h-xl rv d1" id="cta-t" style="margin-top:22px">{e(title)}<br><span class="it">{e(sub)}</span></h2>
    {f'<p class="lead rv d2">{e(text)}</p>' if text else ''}
    <div class="actions rv d2">
      <a class="btn light" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger" data-magnetic>{ICON['msg']}Écrire sur Messenger</a>
      <a class="btn ghost" href="tel:{TEL}" data-cta="tel" data-magnetic>{ICON['phone']}{TEL_L}</a>
      <a class="btn ghost" href="{rel(depth)}contact/" data-magnetic>Demander un rendez-vous</a>
    </div>
  </div>
</section>'''

def footer(depth):
    r = rel(depth)
    hours = ''.join(f'<li data-day="{d}"><span>{j}</span><span>{h}</span></li>' for d, j, h in HOURS) + '<li data-day="6"><span>Samedi</span><span>Fermé</span></li><li data-day="0"><span>Dimanche</span><span>Fermé</span></li>'
    year = datetime.date.today().year
    return f'''</main>
<footer class="footer on-dark">
  <div class="wrap">
    <div class="fgrid">
      <div>
        <a class="brand" href="{r}" style="color:#FBF8F3">{LOGO}<span><b>Blanchette</b><small style="color:rgba(251,248,243,.6)">Centre dentaire</small></span></a>
        <p style="margin-top:22px;max-width:320px">Vos dentistes à Beauport, ville de Québec. Une équipe professionnelle, passionnée et attentionnée depuis 2008.</p>
        <p style="display:flex;gap:10px;margin-top:20px"><a class="btn light sm" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Prendre rendez-vous</a></p>
      </div>
      <div>
        <h4>Nous joindre</h4>
        <ul>
          <li><a href="tel:{TEL}" data-cta="tel">{TEL_L}</a></li>
          <li><a href="mailto:{MAIL}" data-cta="mail">{MAIL}</a></li>
          <li><a href="{MAPS}" target="_blank" rel="noopener" data-cta="maps">900 Bd Raymond, suite 202<br>Beauport, QC G1B 3G3</a></li>
          <li><a href="{FB}" target="_blank" rel="noopener" data-cta="facebook">Facebook</a></li>
        </ul>
      </div>
      <div>
        <h4>Heures d’ouverture</h4>
        <ul class="hours">{hours}</ul>
      </div>
      <div>
        <h4>Le centre</h4>
        <ul>{''.join(f'<li><a href="{r}{p}">{n}</a></li>' for p, n in NAV)}<li><a href="{r}soins-dentaires/laser-solea/">Laser Solea</a></li><li><a href="{r}soins-dentaires/nettoyage-ems-gbt/">Nettoyage EMS GBT</a></li></ul>
      </div>
    </div>
  </div>
  <div class="fword" aria-hidden="true">Blanchette</div>
  <div class="wrap fbottom"><span>© {year} Centre dentaire Blanchette. Tous droits réservés.</span><span>Maquette du nouveau site — aperçu non publié</span></div>
</footer>
<div class="preview-pill" role="note"><i></i>Maquette · aperçu du nouveau site<button type="button" aria-label="Masquer">×</button></div>
<button class="chat-fab" type="button" aria-label="Ouvrir le clavardage avec Brigitte" aria-expanded="false" aria-controls="chat"><span class="bub">Une question? Brigitte vous répond.</span><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.4-5.4A8.5 8.5 0 1 1 21 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg></button>
<section class="chat" id="chat" aria-hidden="true" aria-label="Clavardage avec Brigitte (maquette)">
  <div class="ch"><span class="av">B</span><div><b>Brigitte - Assistante Dentaire</b><small>Nous sommes là pour vous aider</small></div><button type="button" aria-label="Fermer le clavardage">✕</button></div>
  <div class="demo">Maquette : la discussion en direct sera branchée sur Messenger.</div>
  <div class="cb" aria-live="polite"></div>
  <div class="cf"><form style="display:flex;gap:8px;width:100%"><label class="sr" for="chat-in">Votre message</label><input id="chat-in" autocomplete="off" placeholder="Écrivez votre message…"><button type="submit" aria-label="Envoyer">{ICON['arrow']}</button></form></div>
</section>
<script src="{r}assets/site.js?v=1" defer></script>
</body>
</html>'''

def page(path, depth, title, desc, body, current='', og='img/equipe-gala-1024.webp', ld=()):
    return head(title, desc, path, depth, og, ld) + '\n' + header(depth, current) + '\n' + body + '\n' + footer(depth)

def img(src, alt, depth, w=1024, h=683, sizes='100vw', eager=False, cls='', extra=''):
    r = rel(depth)
    small = src.replace('-1024', '-640').replace('-800', '-480')
    big = src
    bw = 1024 if '-1024' in src else 800
    sw = 640 if '-1024' in src else 480
    load = 'fetchpriority="high"' if eager else 'loading="lazy"'
    return f'<img src="{r}img/{big}" srcset="{r}img/{small} {sw}w, {r}img/{big} {bw}w" sizes="{sizes}" width="{w}" height="{h}" alt="{e(alt)}" decoding="async" {load}{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} {extra}>'

def write(rel_path, content):
    p = os.path.join(OUT, rel_path)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8') as f: f.write(content)

# ================================================================== ACCUEIL
def build_home():
    d = 0
    acc = read('contenu-accueil.md')
    P = dict(re.findall(r'^(P\d): (.+)$', acc, re.M))
    eng = re.search(r'## NOTRE ENGAGEMENT ENVERS VOUS\n(.+?)\n(.+?)\n', acc).groups()
    app = re.search(r'## UNE APPROCHE DÉLICATE ET PROFESSIONNELLE\n(.+?)\n(.+?)\n', acc).groups()
    slides = ['Professionnel dévoué', 'Attentionné chaleureux', 'Délicat passionné']
    mq1 = ''.join(f'<span>{e(s["name"])}</span>' for s in SERVICES[:8])
    mq2 = ''.join(f'<span class="it">{e(x)}</span>' for x in slides + ['Implantologie', 'Orthodontie', 'Dentisterie esthétique'])
    tech = [('restauration-ceramique-cerec', 'Une restauration complète en un seul rendez-vous', P['P2'], 'CEREC 3D'),
            ('laser-solea', 'Dentisterie sans anesthésie au Québec', 'Plus de 99% des traitements Solea sont réalisables sans anesthésie, ce qui diminue considérablement votre temps de procédure chez le dentiste et permet souvent de tout régler en un seul rendez-vous.', '99 %'),
            ('nettoyage-ems-gbt', 'Nettoyage dentaire nouvelle génération', 'Grâce à une combinaison d’air, d’eau tiède et d’une poudre fine, le nettoyage permet de retirer efficacement le biofilm dentaire et certaines taches superficielles, tout en réduisant le recours aux instruments traditionnels dans plusieurs situations.', 'EMS GBT'),
            ('radiographie-numerique-3d', 'Radiographie numérique 3D', 'La radiographie permet un diagnostic beaucoup plus précis et permet de mieux planifier les traitements à effectuer.', '3D')]
    tcards = ''.join(f'''<article class="tech"><span class="big" aria-hidden="true">0{i+1}</span>
      <div><span class="kpi">{e(k)}</span><h3 style="margin-top:16px">{e(t)}</h3></div>
      <div><p>{e(txt)}</p><a class="link-arrow" href="soins-dentaires/{s}/">En savoir plus {ICON['arrow']}</a></div></article>''' for i, (s, t, txt, k) in enumerate(tech))
    team = ''.join(f'''<a class="pcard" href="equipe/#{p['slug']}" data-cursor="Voir"><div class="arch">{img(f"equipe/{p['slug']}-800.webp", 'Portrait de ' + p['name'] + ', ' + p['role'].lower(), d, 800, 1200, '(max-width: 700px) 70vw, 320px')}</div><h3>{e(p['name'])}</h3><p>{e(p['role'])}</p></a>''' for p in TEAM)
    arts = ''.join(f'''<a class="acard rv d{i+1}" href="conseils/{a['slug']}/"><time datetime="{a['date']}">{fdate(a['date'])}</time><h3>{e(a['title'])}</h3><span class="more">Lire le conseil <i>{ICON['ne']}</i></span></a>''' for i, a in enumerate(ARTICLES[:3]))
    svcs = ''.join(f'''<a class="svc" href="soins-dentaires/{s['slug']}/"><span class="no">{i+1:02d}</span><h3>{e(s['name'])}</h3><span class="go">{ICON['ne']}</span><p class="ex">{e(s['excerpt'])}…</p></a>''' for i, s in enumerate(SERVICES[:6]))
    body = f'''
<section class="hero" aria-labelledby="h1">
  <div class="wrap">
    <div>
      <span class="eyebrow rv">Centre dentaire Blanchette &amp; Associés</span>
      <h1 class="h-xxl" id="h1" data-split>Vos dentistes à Beauport, <em class="l2">Ville de Québec</em></h1>
      <div class="rotator rv d2"><i class="dot"></i><span class="rbox" aria-live="off">{''.join(f'<span>{s}</span>' for s in slides)}</span></div>
      <p class="lead rv d3">{e(P['P1'])}</p>
      <div class="actions rv d4">
        <a class="btn emerald" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger" data-magnetic>{ICON['msg']}Prendre rendez-vous</a>
        <a class="btn ghost" href="tel:{TEL}" data-cta="tel" data-magnetic>{ICON['phone']}{TEL_L}</a>
      </div>
    </div>
    <div class="hero-visual rv d2">
      <div class="arch clip-up">{img('hero-blanchette-1024.webp', 'Dre Marie-Josée Blanchette, dentiste propriétaire, avec l’équipe du Centre dentaire Blanchette', d, 1024, 1533, '(max-width: 900px) 86vw, 500px', True, extra='data-parallax="-0.06" data-scale="1.12"')}</div>
      <div class="badge-rot" aria-hidden="true"><svg viewBox="0 0 128 128"><defs><path id="circ" d="M64 64m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0"/></defs><text><textPath href="#circ">Fondé en 2008 · Beauport · Québec ·</textPath></text></svg><span class="core">B</span></div>
      <div class="open-card" data-open-status aria-live="polite"></div>
    </div>
  </div>
  <div class="scroll-cue" aria-hidden="true">Défiler<i></i></div>
</section>
<div class="marquee" aria-hidden="true"><div class="track">{mq1}{mq1}</div></div>
<div class="marquee rev" aria-hidden="true" style="border-top:0"><div class="track">{mq2}{mq2}</div></div>

<section class="section" aria-labelledby="bienvenue">
  <div class="wrap">
    <span class="eyebrow rv">Bienvenue au Centre dentaire Blanchette &amp; Associés</span>
    <h2 class="sr" id="bienvenue">Bienvenue au Centre dentaire Blanchette &amp; Associés</h2>
    <p class="statement" style="margin-top:28px" data-words="avant-garde|technologies|complète">Nous demeurons à l’avant-garde des plus récentes technologies afin de vous offrir la gamme de soins dentaires la plus complète sur le marché.</p>
    <div class="intro-cols">
      <p class="rv"><span class="n">01 — Soins avancés</span>{e(P['P1'])}</p>
      <p class="rv d1"><span class="n">02 — Technologie CEREC 3D</span>{e(P['P2'])}</p>
      <p class="rv d2"><span class="n">03 — Prendre rendez-vous</span>{e(P['P3'])}</p>
    </div>
  </div>
</section>

<section class="expand" aria-label="L’équipe du Centre dentaire Blanchette">
  <div class="stick">
    <div class="frame">{img('equipe-gala-1024.webp', 'L’équipe du Centre dentaire Blanchette réunie sous les arches', d, 1024, 682, '100vw')}</div>
    <div class="cap"><span class="eyebrow" style="color:#E9C9A4">Une approche délicate et professionnelle</span><p>« La plus grande qualité de toute organisation restera toujours la force de son équipe. »</p></div>
  </div>
</section>

<section class="section tight" aria-label="Le centre en chiffres">
  <div class="wrap">
    <div class="stats">
      <div class="stat rv"><div class="num"><span data-count="2005" data-from="1990">2005</span></div><p>Dre Blanchette diplômée de la faculté de médecine dentaire de l’Université Laval</p></div>
      <div class="stat rv d1"><div class="num"><span data-count="2008" data-from="1995">2008</span></div><p>Fondation du Centre dentaire Blanchette &amp; Associés à Beauport</p></div>
      <div class="stat rv d2"><div class="num"><span data-count="98">98</span><small>%</small></div><p>Taux de succès de l’implant dentaire selon de nombreuses études</p></div>
      <div class="stat rv d3"><div class="num"><span data-count="99">99</span><small>%</small></div><p>Plus de 99&nbsp;% des traitements Solea réalisables sans anesthésie</p></div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0" aria-labelledby="soins-t">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow rv">Nos soins dentaires</span><h2 class="h-l" id="soins-t" data-split>Dentisterie générale, esthétique et implantologie</h2></div><a class="link-arrow rv" href="soins-dentaires/">Voir les {len(SERVICES)} soins {ICON['arrow']}</a></div>
    <div class="svc-list">{svcs}</div>
  </div>
</section>

<section class="hscroll on-dark" aria-labelledby="tech-t">
  <div class="stick">
    <div class="track">
      <article class="tech intro"><div><span class="eyebrow">Technologies</span><h2 class="h-xl" id="tech-t" style="margin-top:22px">Toujours à l’affût des plus récentes <em>technologies</em></h2></div><p class="lead">Vos dentistes de Beauport vous proposent des solutions innovatrices. Ceci n’est qu’une des nombreuses solutions que nous vous offrons.</p></article>
      {tcards}
    </div>
    <div class="progress" aria-hidden="true"><i></i></div>
  </div>
</section>

<section class="section" aria-labelledby="eng-t">
  <div class="wrap grid-2">
    <div><div class="sticky-pic"><div class="arch mask-img">{img('duo-dentistes-1024.webp', 'Dre Ariane Doré et Dre Marie-Josée Blanchette', d, 1024, 683, '(max-width: 900px) 100vw, 50vw', extra='style="object-position:60% 50%"')}</div></div></div>
    <div>
      <h2 class="sr" id="eng-t">Notre engagement</h2>
      <div class="pledge rv"><span class="eyebrow">Notre engagement envers vous</span><h3 class="h-m">Le plus beau des sourires, dans un environnement familier et professionnel</h3><p>{e(eng[0])}</p><p>{e(eng[1])}</p></div>
      <div class="pledge rv"><span class="eyebrow">Une approche délicate et professionnelle</span><h3 class="h-m">Une équipe passionnée et dynamique</h3><p>{e(app[0])}</p><p>{e(app[1])}</p><a class="btn ghost" href="equipe/" style="margin-top:12px">Rencontrer l’équipe {ICON['arrow']}</a></div>
    </div>
  </div>
</section>

<section class="section on-dark" style="padding-bottom:clamp(60px,8vw,110px)" aria-labelledby="eq-t">
  <div class="wrap"><div class="sec-head"><div><span class="eyebrow rv">Notre équipe</span><h2 class="h-l" id="eq-t" data-split>Faites la connaissance de nos professionnelles</h2></div><a class="btn light rv" href="equipe/">Toute l’équipe {ICON['arrow']}</a></div></div>
  <div class="drag" data-drag aria-label="Membres de l’équipe — glisser pour défiler">{team}</div>
</section>

<section class="section" aria-labelledby="cons-t">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow rv">Nos conseils d’expert</span><h2 class="h-l" id="cons-t" data-split>Des réponses pratiques, avant et après votre visite</h2></div><a class="link-arrow rv" href="conseils/">Tous les conseils {ICON['arrow']}</a></div>
    <div class="grid-3">{arts}</div>
  </div>
</section>
{cta_big(d)}'''
    write('index.html', page('', d, 'Dentiste à Beauport (ville de Québec) | Centre dentaire Blanchette',
                              'Vos dentistes à Beauport, ville de Québec : implants, CEREC en un rendez-vous, laser Solea sans anesthésie, nettoyage EMS GBT. 418-663-3333.', body,
                              og='img/hero-blanchette-1024.webp'))

# ================================================================== ÉQUIPE
def build_team():
    d = 1
    cards = []
    for g, label in GROUPS:
        members = [p for p in TEAM if p['group'] == g]
        cards.append(f'<h2 class="group-label" data-group="{g}">{label} <sup>{len(members)}</sup></h2>')
        for p in members:
            alt = img(f"equipe/{p['slug']}-alt-800.webp", '', d, 800, 1200, '(max-width: 600px) 90vw, 300px', cls='alt', extra='aria-hidden="true"') if p['alt'] else ''
            main = img(f"equipe/{p['slug']}-800.webp", f"Portrait de {p['name']}, {p['role'].lower()}", d, 800, 1200, '(max-width: 600px) 90vw, 300px')
            if p['bio']:
                cards.append(f'''<button class="member rv" type="button" data-group="{g}" data-slug="{p['slug']}" data-cursor="Lire" aria-haspopup="dialog"><div class="ph">{main}{alt}</div><span class="role">{e(p['role'])}</span><h3>{e(p['name'])}</h3><span class="open">Lire la biographie {ICON['arrow']}</span></button>''')
            else:
                cards.append(f'''<div class="member no-bio rv" data-group="{g}"><div class="ph">{main}{alt}</div><span class="role">{e(p['role'])}</span><h3>{e(p['name'])}</h3></div>''')
    chips = f'<button class="chip" type="button" data-filter="all" aria-pressed="true">Toute l’équipe<sup>{len(TEAM)}</sup></button>' + ''.join(
        f'<button class="chip" type="button" data-filter="{g}" aria-pressed="false">{label.split()[0]}<sup>{sum(p["group"] == g for p in TEAM)}</sup></button>' for g, label in GROUPS)
    data = [dict(slug=p['slug'], name=p['name'], role=p['full_role'], creds=p['creds'], paras=p['paras'], quote=p['quote'], bio=p['bio'],
                 img=f"../img/equipe/{p['slug']}-800.webp") for p in TEAM]
    persons = [{'@context': 'https://schema.org', '@type': 'Person', 'name': p['name'], 'jobTitle': p['full_role'],
                'worksFor': {'@id': SITE + '/#clinique'}, 'image': f"{SITE}/img/equipe/{p['slug']}-800.webp",
                **({'alumniOf': {'@type': 'CollegeOrUniversity', 'name': 'Université Laval'}} if p['group'] == 'dentistes' else {})}
               for p in TEAM if p['group'] == 'dentistes']
    items = [('Accueil', ''), ('Équipe', 'equipe/')]
    body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow rv" style="margin-top:34px">Notre équipe dentaire</span>
    <h1 class="h-xl" id="h1" data-split>Une équipe <em>professionnelle, passionnée</em> et attentionnée</h1>
    <p class="lead rv d2">Ce qui rend notre centre dentaire différent des autres est sans contredit la qualité et le dévouement de notre équipe passionnée et dynamique. Vous y trouverez quelques renseignements ainsi qu’une brève description qui vous permettront sans doute d’en apprendre davantage sur votre hygiéniste.</p>
    <div class="wide-pic mask-img">{img('equipe-groupe-1024.webp', 'L’équipe du Centre dentaire Blanchette', d, 1024, 683, '100vw', True)}</div>
  </div>
</section>
<section class="section" style="padding-top:20px" aria-label="Membres de l’équipe">
  <div class="wrap">
    <div class="chips" role="group" aria-label="Filtrer l’équipe">{chips}</div>
    <div class="team-grid">{''.join(cards)}</div>
  </div>
</section>
<div class="scrim"></div>
<div class="bio" id="bio" role="dialog" aria-modal="true" aria-labelledby="bio-title" aria-hidden="true">
  <div class="bp"><img src="" alt=""></div>
  <div class="bt"></div>
  <button class="x" type="button" aria-label="Fermer la biographie"><svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
</div>
<script type="application/json" id="team-data">{json.dumps(data, ensure_ascii=False).replace('</', '<\\/')}</script>
<section class="section tight" style="padding-top:0"><div class="wrap"><div class="collage">
  <div class="c1 rv"><div class="rect" style="aspect-ratio:1/1">{img('duo-assistantes-1024.webp', 'Marie-Ève et Rosie, assistantes dentaires', d, 1024, 683, '(max-width: 700px) 100vw, 40vw')}</div></div>
  <div class="c2 rv d1"><div class="rect">{img('duo-secretaires-1024.webp', 'Sandra et Laurence, secrétaires dentaires', d, 1024, 683, '(max-width: 700px) 100vw, 60vw')}</div></div>
</div></div></section>
{cta_big(d)}'''
    write('equipe/index.html', page('equipe/', d, 'Notre équipe dentaire à Beauport | Centre dentaire Blanchette',
        'Rencontrez l’équipe du Centre dentaire Blanchette à Beauport : Dre Marie-Josée Blanchette, Dre Ariane Doré, hygiénistes, assistantes et secrétaires dentaires.',
        body, 'equipe/', og='img/equipe-groupe-1024.webp', ld=[crumbs_ld(items)] + persons))

# ================================================================== SOINS
def build_services():
    d = 1
    rows = ''.join(f'''<a class="svc" href="{s['slug']}/"><span class="no">{i+1:02d}</span><h3>{e(s['name'])}</h3><span class="go">{ICON['ne']}</span><p class="ex">{e(s['excerpt'])}…</p></a>''' for i, s in enumerate(SERVICES))
    items = [('Accueil', ''), ('Soins dentaires', 'soins-dentaires/')]
    itemlist = {'@context': 'https://schema.org', '@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': s['name'], 'url': f"{SITE}/soins-dentaires/{s['slug']}/"} for i, s in enumerate(SERVICES)]}
    body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow rv" style="margin-top:34px">Soins dentaires à Beauport</span>
    <h1 class="h-xl" id="h1" data-split>La gamme de soins dentaires la plus <em>complète</em></h1>
    <p class="lead rv d2">Que vous recherchiez des soins de dentisterie générale, esthétique ou que vous souhaitiez obtenir un traitement pour un problème bucco-dentaire, nos dentistes à Beauport seront répondre à vos besoins.</p>
  </div>
</section>
<section class="section" style="padding-top:10px" aria-label="Liste des soins"><div class="wrap"><div class="svc-list">{rows}</div></div></section>
{cta_big(d)}'''
    write('soins-dentaires/index.html', page('soins-dentaires/', d, 'Soins dentaires à Beauport, Québec | Centre dentaire Blanchette',
        'Implants, CEREC, laser Solea, nettoyage EMS GBT, blanchiment, facettes, couronnes, chirurgie buccale et plus : tous les soins du Centre dentaire Blanchette à Beauport.',
        body, 'soins-dentaires/', ld=[crumbs_ld(items), itemlist]))
    d = 2
    for i, s in enumerate(SERVICES):
        prv, nxt = SERVICES[i - 1], SERVICES[(i + 1) % len(SERVICES)]
        others = ''.join(f'<a href="../{o["slug"]}/">{e(o["name"])}</a>' for o in SERVICES if o is not s)
        items = [('Accueil', ''), ('Soins dentaires', 'soins-dentaires/'), (s['name'], f"soins-dentaires/{s['slug']}/")]
        proc = {'@context': 'https://schema.org', '@type': 'MedicalWebPage', 'name': s['h1'], 'url': f"{SITE}/soins-dentaires/{s['slug']}/", 'inLanguage': 'fr-CA',
                'about': {'@type': 'MedicalProcedure', 'name': s['name']}, 'description': s['desc'], 'provider': {'@id': SITE + '/#clinique'}}
        body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow rv" style="margin-top:34px">Soin dentaire · {i+1:02d} / {len(SERVICES)}</span>
    <h1 class="h-xl" id="h1" data-split>{e(s['h1'])}</h1>
  </div>
</section>
<section class="section" style="padding-top:10px">
  <div class="wrap svc-layout">
    <div class="prose rv">{s['body']}{f'<p class="tagline">{e(s["tag"])}</p>' if s['tag'] else ''}
      <div class="pn"><a href="../{prv['slug']}/"><small>← Soin précédent</small><b>{e(prv['name'])}</b></a><a class="nx" href="../{nxt['slug']}/"><small>Soin suivant →</small><b>{e(nxt['name'])}</b></a></div>
    </div>
    <aside class="aside-card on-dark rv d2" aria-label="Prendre rendez-vous">
      <h2>{e(s['cta_title'])}</h2>
      <p>{e(s['cta_text']) if s['cta_text'] else 'Lundi au jeudi de 8 h à 17 h, vendredi de 8 h à 14 h.'}</p>
      <a class="btn light" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Prendre rendez-vous</a>
      <a class="btn ghost" href="tel:{TEL}" data-cta="tel">{ICON['phone']}{TEL_L}</a>
      <a class="btn ghost" href="../../contact/">Demander un rendez-vous</a>
      <div class="aside-other"><h3>Autres soins</h3>{others}</div>
    </aside>
  </div>
</section>
{cta_big(d)}'''
        write(f"soins-dentaires/{s['slug']}/index.html", page(f"soins-dentaires/{s['slug']}/", d, s['title'], s['desc'], body, 'soins-dentaires/', ld=[crumbs_ld(items), proc]))

# ================================================================== À PROPOS
def build_about():
    d = 1
    lines = read('contenu-apropos.md').splitlines()
    h1 = next(l[4:] for l in lines if l.startswith('H1:'))
    paras = [l for l in lines if l and not l.startswith(('#', 'H1', '('))]
    # « dans la section Financement » : cette page n’existe plus sur le site actuel (redirige vers l’accueil)
    paras = [p.replace('dans la section Financement ou auprès', 'auprès') for p in paras]
    fin = next(p for p in paras if 'DentoPlan' in p)
    paras = [p for p in paras if p is not fin]
    items = [('Accueil', ''), ('À propos', 'a-propos/')]
    body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow rv" style="margin-top:34px">À propos de notre centre dentaire</span>
    <h1 class="h-xl" id="h1" data-split>{e(cap(h1))}</h1>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="collage">
      <div class="c1"><div class="arch mask-img">{img('blanchette-blanc-1024.webp', 'Dre Marie-Josée Blanchette, fondatrice du Centre dentaire Blanchette', d, 1024, 1535, '(max-width: 700px) 100vw, 40vw', True)}</div></div>
      <div class="c2"><div class="rect mask-img">{img('equipe-groupe-assise-1024.webp', 'L’équipe du Centre dentaire Blanchette', d, 1024, 683, '(max-width: 700px) 100vw, 60vw')}</div></div>
    </div>
    <div class="grid-2" style="margin-top:clamp(50px,7vw,100px)">
      <div><p class="statement" style="font-size:clamp(28px,3.4vw,50px)" data-words="professionnelle|passionnée|attentionnée">Une équipe professionnelle, passionnée et attentionnée.</p></div>
      <div class="prose">{''.join(f'<p class="rv">{inline(p)}</p>' for p in paras[:-0 or None])}</div>
    </div>
  </div>
</section>
<section class="section tight" style="padding-top:0"><div class="wrap">
  <div class="fin-card rv"><div class="seal">DentoPlan<br>&amp;<br>ACCORD D</div><div><span class="eyebrow">Financement</span><h2 class="h-m" style="margin:14px 0 14px">Votre budget est limité?</h2><p class="lead" style="margin:0">{e(fin.replace('Votre budget est limité? ', ''))}</p></div></div>
</div></section>
<section class="expand" aria-label="L’équipe sous les arches">
  <div class="stick"><div class="frame">{img('equipe-arche-1024.webp', 'Quatre membres de l’équipe sous une arche', d, 1024, 1535, '100vw', extra='style="object-position:50% 40%"')}</div>
  <div class="cap"><span class="eyebrow" style="color:#E9C9A4">Depuis 2008</span><p>Vos dentistes de Beauport sont toujours à l’affût des plus récentes technologies.</p></div></div>
</section>
{cta_big(d)}'''
    write('a-propos/index.html', page('a-propos/', d, 'Dentiste à Beauport | À propos du Centre dentaire Blanchette',
        'Fondé en 2008 par Dre Marie-Josée Blanchette, le Centre dentaire Blanchette & Associés à Beauport : une équipe professionnelle, passionnée et attentionnée. Financement DentoPlan et ACCORD D.',
        body, 'a-propos/', og='img/blanchette-blanc-1024.webp', ld=[crumbs_ld(items)]))

# ================================================================== CONSEILS
def build_articles():
    d = 1
    items = [('Accueil', ''), ('Conseils dentaires', 'conseils/')]
    cards = ''.join(f'''<a class="acard rv" href="{a['slug']}/"><time datetime="{a['date']}">{fdate(a['date'])} · {a['minutes']} min</time><h3>{e(a['title'])}</h3><span class="more">Lire le conseil <i>{ICON['ne']}</i></span></a>''' for a in ARTICLES)
    body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow rv" style="margin-top:34px">Conseils dentaires</span>
    <h1 class="h-xl" id="h1" data-split>Nos conseils <em>d’experts</em></h1>
    <p class="lead rv d2">Partis un peu vite? N’ayez crainte : vous trouverez ici plusieurs réponses pratiques qui sauront certainement vous aider après une intervention, telles une extraction ou toute autre chirurgie nécessitant des conseils postopératoires.</p>
  </div>
</section>
<section class="section" style="padding-top:10px"><div class="wrap"><div class="alist">{cards}</div></div></section>
{cta_big(d)}'''
    write('conseils/index.html', page('conseils/', d, 'Conseils dentaires | Centre dentaire Blanchette à Beauport',
        'Conseils d’experts du Centre dentaire Blanchette : brossage, bruxisme, aliments pour des dents en santé, dents sensibles, directives après une greffe ou une extraction.',
        body, 'conseils/', ld=[crumbs_ld(items)]))
    d = 2
    for i, a in enumerate(ARTICLES):
        nxt = ARTICLES[(i + 1) % len(ARTICLES)]
        items = [('Accueil', ''), ('Conseils dentaires', 'conseils/'), (a['title'], f"conseils/{a['slug']}/")]
        art = {'@context': 'https://schema.org', '@type': 'Article', 'headline': a['title'][:110], 'datePublished': a['date'], 'inLanguage': 'fr-CA',
               'author': {'@id': SITE + '/#clinique'}, 'publisher': {'@id': SITE + '/#clinique'}, 'mainEntityOfPage': f"{SITE}/conseils/{a['slug']}/",
               'image': SITE + '/img/equipe-groupe-1024.webp', 'description': a['desc']}
        body = f'''<div class="readbar" aria-hidden="true"></div>
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow rv" style="margin-top:34px">Conseil dentaire</span>
    <h1 class="h-l" id="h1" data-split>{e(a['h1'])}</h1>
    <div class="meta-row rv d2"><span><time datetime="{a['date']}">{fdate(a['date'])}</time></span><span>{a['minutes']} min de lecture</span><span>Centre dentaire Blanchette</span></div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap svc-layout">
    <article class="prose rv">{a['body']}
      <div class="pn" style="grid-template-columns:1fr"><a class="nx" href="../{nxt['slug']}/"><small>Conseil suivant →</small><b>{e(nxt['title'])}</b></a></div>
    </article>
    <aside class="aside-card on-dark rv d2" aria-label="Prendre rendez-vous">
      <h2>Une question sur ce conseil?</h2>
      <p>Si vous ne trouvez pas réponse à vos questions, n’hésitez pas à nous contacter. Votre bien-être est notre priorité.</p>
      <a class="btn light" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Écrire sur Messenger</a>
      <a class="btn ghost" href="tel:{TEL}" data-cta="tel">{ICON['phone']}{TEL_L}</a>
      <div class="aside-other"><h3>Autres conseils</h3>{''.join(f'<a href="../{o["slug"]}/">{e(o["title"])}</a>' for o in ARTICLES if o is not a)}</div>
    </aside>
  </div>
</section>
{cta_big(d)}'''
        write(f"conseils/{a['slug']}/index.html", page(f"conseils/{a['slug']}/", d, a['title'] + ' | Centre dentaire Blanchette', a['desc'], body, 'conseils/', ld=[crumbs_ld(items), art]))

# ================================================================== CONTACT
def build_contact():
    d = 1
    t = read('contenu-contact.md')
    bus = re.search(r'Vous prenez l’autobus\?\n(.+)', t).group(1)
    car = re.search(r'En voiture\?\n(.+)', t).group(1)
    items = [('Accueil', ''), ('Contact', 'contact/')]
    hours = ''.join(f'<li data-day="{dd}"><span>{j}</span><span>{h}</span></li>' for dd, j, h in HOURS) + '<li data-day="6"><span>Samedi</span><span>Fermé</span></li><li data-day="0"><span>Dimanche</span><span>Fermé</span></li>'
    body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow rv" style="margin-top:34px">Contact</span>
    <h1 class="h-xl" id="h1" data-split>Pour joindre le Centre dentaire Blanchette à <em>Beauport</em></h1>
    <div class="open-card rv d2" data-open-status style="position:relative;right:auto;bottom:auto;display:inline-block;margin-top:30px;box-shadow:none;background:var(--ivory)"></div>
  </div>
</section>
<section class="section" style="padding-top:0" aria-label="Coordonnées">
  <div class="wrap">
    <div class="ccards">
      <div class="ccard rv"><h2>Par téléphone</h2><a class="big" href="tel:{TEL}" data-cta="tel">{TEL_L}</a><div class="row"><a class="mini" href="tel:{TEL}" data-cta="tel">{ICON['phone']}Appeler</a><button class="mini" type="button" data-copy="{TEL_L}">{ICON['copy']}Copier</button></div></div>
      <div class="ccard rv d1"><h2>Par courriel</h2><a class="big" href="mailto:{MAIL}" data-cta="mail" style="font-size:clamp(17px,1.5vw,21px)">{MAIL}</a><div class="row"><a class="mini" href="mailto:{MAIL}" data-cta="mail">{ICON['mail']}Écrire</a><button class="mini" type="button" data-copy="{MAIL}">{ICON['copy']}Copier</button></div></div>
      <div class="ccard rv d2"><h2>Pour nous visiter</h2><a class="big" href="{MAPS}" target="_blank" rel="noopener" data-cta="maps">900 Bd Raymond, suite 202, Beauport, QC, G1B 3G3</a><div class="row"><a class="mini" href="{MAPS}" target="_blank" rel="noopener" data-cta="maps">{ICON['pin']}Itinéraire</a><button class="mini" type="button" data-copy="{ADDR}">{ICON['copy']}Copier</button></div></div>
    </div>
  </div>
</section>
<section class="section" style="padding-top:0" aria-labelledby="form-t">
  <div class="wrap grid-2">
    <div>
      <span class="eyebrow rv">Formulaire de contact</span>
      <h2 class="h-l rv d1" id="form-t" style="margin:18px 0 30px">Demander un rendez-vous</h2>
      <form class="form rv d2" id="contact-form" novalidate>
        <div class="field"><label for="f-nom">Nom</label><input id="f-nom" name="nom" autocomplete="name" required><span class="err" aria-live="polite"></span></div>
        <div class="field"><label for="f-tel">Téléphone</label><input id="f-tel" name="telephone" type="tel" autocomplete="tel" inputmode="tel"><span class="err" aria-live="polite"></span></div>
        <div class="field full"><label for="f-mail">Courriel</label><input id="f-mail" name="courriel" type="email" autocomplete="email" required><span class="err" aria-live="polite"></span></div>
        <div class="field full"><label for="f-svc">Service</label><select id="f-svc" name="service"><option value="">Choisir le service utile à votre besoin</option><option>Dentaire</option><option>Traitement</option><option>Enfant</option></select><span class="err"></span></div>
        <div class="field full"><label for="f-msg">Message ou question</label><textarea id="f-msg" name="message" required></textarea><span class="err" aria-live="polite"></span></div>
        <p class="note">Maquette : le bouton ouvre votre application de courriel avec le message prêt à envoyer à {MAIL}.</p>
        <div><button class="btn emerald" type="submit" data-magnetic>Envoyer {ICON['arrow']}</button></div>
      </form>
    </div>
    <div>
      <div class="rv" style="background:var(--emerald-2);color:var(--paper);border-radius:28px;padding:34px" ><span class="eyebrow" style="color:var(--oak-2)">Heures d’ouverture</span><ul class="hours" style="list-style:none;padding:0;margin:20px 0 0">{hours}</ul></div>
      <div class="map rv d1" style="margin-top:18px"><iframe title="Carte : Centre dentaire Blanchette, 900 Bd Raymond, Beauport" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Centre%20Dentaire%20Blanchette%2C%20900%20Boulevard%20Raymond%2C%20Qu%C3%A9bec&amp;z=15&amp;output=embed"></iframe></div>
    </div>
  </div>
  <div class="wrap"><div class="howto">
    <div class="rv"><span class="eyebrow">Transport en commun</span><h3 style="margin-top:14px">Vous prenez l’autobus?</h3><p>{e(bus)}</p></div>
    <div class="rv d1"><span class="eyebrow">En voiture</span><h3 style="margin-top:14px">En voiture?</h3><p>{e(car)}</p></div>
  </div></div>
</section>
{cta_big(d)}'''
    write('contact/index.html', page('contact/', d, 'RDV avec votre dentiste à Beauport | Centre dentaire Blanchette',
        'Joindre le Centre dentaire Blanchette : 418-663-3333, reception@centredentaireblanchette.ca, 900 Bd Raymond, suite 202, Beauport. Lundi au jeudi 8 h à 17 h, vendredi 8 h à 14 h.',
        body, 'contact/', ld=[crumbs_ld(items)]))

# ================================================================== FICHIERS SEO
def build_seo():
    urls = [''] + [p for p, _ in NAV] + [f"soins-dentaires/{s['slug']}/" for s in SERVICES] + [f"conseils/{a['slug']}/" for a in ARTICLES]
    today = datetime.date.today().isoformat()
    write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          ''.join(f'  <url><loc>{SITE}/{u}</loc><lastmod>{today}</lastmod></url>\n' for u in urls) + '</urlset>\n')
    write('robots.txt', f'# MAQUETTE — au lancement, remplacer par « Allow: / »\nUser-agent: *\nDisallow: /\nSitemap: {SITE}/sitemap.xml\n')
    svc_lines = '\n'.join(f"- [{s['name']}]({SITE}/soins-dentaires/{s['slug']}/) : {s['excerpt']}." for s in SERVICES)
    team_lines = '\n'.join(f"- {p['name']} — {p['full_role']}" for p in TEAM)
    art_lines = '\n'.join(f"- [{a['title']}]({SITE}/conseils/{a['slug']}/)" for a in ARTICLES)
    write('llms.txt', f'''# Centre dentaire Blanchette

> Clinique dentaire à Beauport (ville de Québec), fondée en 2008 par Dre Marie-Josée Blanchette. Dentisterie générale, esthétique et implantologie; technologies CEREC 3D (restauration en un seul rendez-vous), laser Solea (traitements sans anesthésie), nettoyage EMS GBT et radiographie numérique 3D.

## Coordonnées
- Adresse : {ADDR}
- Téléphone : {TEL_L}
- Courriel : {MAIL}
- Prendre rendez-vous : {MSG}
- Heures : lundi au jeudi 8 h à 17 h; vendredi 8 h à 14 h; fermé samedi et dimanche
- Transport en commun : arrêts 5476, 5487 et 3852 (parcours 55, 57 et 59)
- Repère : coin des boulevards Raymond et Louis XIV, au-dessus du Pharmaprix
- Financement : DentoPlan et ACCORD D

## Soins
{svc_lines}

## Équipe
{team_lines}

## Conseils
{art_lines}
''')
    red = '\n'.join([f"{s['old']}  ->  /soins-dentaires/{s['slug']}/" for s in SERVICES] + [f"{a['old']}  ->  /conseils/{a['slug']}/" for a in ARTICLES] +
                    ['/notre-equipe-dentaire/  ->  /equipe/', '/a-propos-de-notre-centre-dentaire/  ->  /a-propos/', '/contact/  ->  /contact/', '/conseils/  ->  /conseils/', '/soins-dentaires/  ->  /soins-dentaires/', '/portfolio/soleasleep/  ->  /  (page disparue)', '/financement/  ->  /a-propos/  (page disparue)'])
    write('redirections-301.txt', '# Redirections 301 à poser au lancement (ancienne adresse -> nouvelle)\n' + red + '\n')

def build_assets():
    os.makedirs(os.path.join(OUT, 'assets'), exist_ok=True)
    shutil.copy(os.path.join(HERE, 'site.css'), os.path.join(OUT, 'assets', 'site.css'))
    shutil.copy(os.path.join(HERE, 'site.js'), os.path.join(OUT, 'assets', 'site.js'))
    write('assets/favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0A3832"/><path d="M14 54V30a18 18 0 0 1 36 0v24" stroke="#FBF8F3" stroke-width="3" fill="none"/><path d="M22 54V31a10 10 0 0 1 20 0v23" stroke="#C99B6D" stroke-width="3" fill="none"/></svg>')

if __name__ == '__main__':
    build_assets(); build_home(); build_team(); build_services(); build_about(); build_articles(); build_contact(); build_seo()
    n = sum(len([f for f in fs if f.endswith('.html')]) for _, _, fs in os.walk(OUT))
    print(f'OK : {n} pages HTML dans {OUT}')
