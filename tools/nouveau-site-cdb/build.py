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
ALT = {'marie-josee-blanchette', 'marie-eve-hygieniste', 'rosie', 'sandra'}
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

# ---- Versions : V3 = version de base (inchangée, à la racine). V4 à V20 = variantes dans /v4/ … /v20/.
# V11 à V15 = la série « cinéma » (scènes collées au défilement, versions/cine.css + cine.js).
VAR = None
VARIANTS = {
    'v4': ('Sobre et professionnelle', 'family=Sora:wght@400;500;600;700&family=Source+Sans+3:wght@400;500;600;700', '#0b3b3a'),
    'v5': ('Prestige', 'family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Manrope:wght@400;500;600;700', '#0c2524'),
    'v6': ('Grand spectacle', 'family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Onest:wght@400;500;600;700', '#071c1c'),
    'v7': ('Guidée', 'family=Overpass:ital,wght@0,400;0,600;0,700;0,800;0,900;1,400', '#0d4947'),
    'v8': ('En douceur', 'family=Nunito:wght@300;400;600;700', '#dfeeeb'),
    'v9': ('Techno 3D', 'family=Archivo:wdth,wght@62..125,400..700', '#0b7573'),
    'v10': ('Zéro garde-fou', 'family=Bagel+Fat+One&family=Figtree:wght@400;500;600;700;800&family=Gochi+Hand', '#0b2e2d'),
    'v11': ('Bande-annonce', 'family=Anton&family=Inter+Tight:wght@400;500;600;700', '#000000'),
    'v12': ('Plan-séquence', 'family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700', '#f4efe6'),
    'v13': ('Documentaire', 'family=Fraunces:opsz,wght@9..144,400;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600', '#1b1d1e'),
    'v14': ('Clair-obscur', 'family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;1,6..96,400&family=Jost:wght@400;500;600', '#0a0a0a'),
    'v15': ('Pellicule', 'family=DM+Serif+Display:ital@0;1&family=Space+Mono:wght@400;700&family=Work+Sans:wght@400;500;600', '#efe4d2'),
    'v16': ('Grand titre', 'family=Italiana&family=Outfit:wght@300;400;500;600', '#eef3f1'),
    'v17': ('Vitrine', 'family=Space+Grotesk:wght@400;500;600;700&family=Geist:wght@400;500;600', '#0a1413'),
    'v18': ('Galerie', 'family=Lexend+Exa:wght@200;300;400&family=Lexend:wght@300;400;500;600', '#fdfaf5'),
    'v19': ('Diagonale', 'family=Barlow+Condensed:wght@500;600;700;800&family=Barlow:wght@400;500;600', '#0e4544'),
    'v20': ('Monochrome', 'family=Marcellus&family=Mulish:wght@400;500;600;700', '#0f3e3c'),
}
CINE = ('v11', 'v12', 'v13', 'v14', 'v15', 'v16')
INSP = ('v16', 'v17', 'v18', 'v19', 'v20')  # série inspirée des gabarits (2026-12-20)
PHRASE = 'Une équipe professionnelle, passionnée et attentionnée'

ICON = {
    'phone': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    'msg': '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.4 2 2 6.1 2 11.5c0 2.9 1.3 5.4 3.4 7.1V22l3.1-1.7c1.1.3 2.3.5 3.5.5 5.6 0 10-4.1 10-9.5S17.6 2 12 2zm1 12.8-2.6-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.4 5.8z"/></svg>',
    'mail': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/></svg>',
    'pin': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    'clock': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    'arrow': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    'copy': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
}

NAV = [('equipe/', 'Équipe'), ('soins-dentaires/', 'Soins'), ('a-propos/', 'À propos'), ('conseils/', 'Conseils'), ('contact/', 'Contact')]
OG = 'img/accueil-equipe-1600.webp'

def jsonld(obj): return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>'

DENTIST = {
    '@context': 'https://schema.org', '@type': 'Dentist', '@id': SITE + '/#clinique',
    'name': 'Centre dentaire Blanchette', 'alternateName': 'Centre dentaire Blanchette & Associés',
    'url': SITE + '/', 'telephone': '+1-418-663-3333', 'email': MAIL,
    'image': SITE + '/' + OG, 'logo': SITE + '/img/logo-blanchette-128.png',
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

def head(title, desc, path, depth, og_img=OG, extra_ld=()):
    r = rel(depth)
    lds = [jsonld(DENTIST)] + [jsonld(x) for x in extra_ld]
    s = f'''<!doctype html>
<html lang="fr-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<!-- MAQUETTE : retirer « noindex » au lancement sur centredentaireblanchette.ca -->
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="{SITE}/{path}">
<meta name="theme-color" content="#0e4544">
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
<link rel="icon" href="{r}img/symbole-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="{r}img/symbole-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&family=Libre+Caslon+Display&display=swap">
<link rel="stylesheet" href="{r}assets/site.css?v=3">
<link rel="alternate" type="text/plain" href="{r}llms.txt" title="Résumé pour les assistants IA">
{chr(10).join(lds)}
</head>'''
    if VAR:
        name, fonts, color = VARIANTS[VAR]
        s = s.replace('<html lang="fr-CA">', f'<html lang="fr-CA" data-version="{VAR}">')
        s = s.replace('family=Albert+Sans:wght@400;500;600;700&family=Libre+Caslon+Display', fonts)
        s = s.replace('content="#0e4544"', f'content="{color}"')
        s = s.replace(f'<link rel="stylesheet" href="{r}assets/site.css?v=3">',
                      f'<link rel="stylesheet" href="{r}assets/site.css?v=3">\n<link rel="stylesheet" href="{r}assets/versions.css?v=1">\n<link rel="stylesheet" href="{r}assets/theme-{VAR}.css?v=1">')
        if VAR in CINE:  # la scène se met en place avant le premier affichage (sinon la page saute)
            s = s.replace(f'<link rel="stylesheet" href="{r}assets/theme-{VAR}.css?v=1">',
                          f'<link rel="stylesheet" href="{r}assets/cine.css?v=1">\n<link rel="stylesheet" href="{r}assets/theme-{VAR}.css?v=1">\n<script>if(!matchMedia(\'(prefers-reduced-motion: reduce)\').matches)document.documentElement.classList.add(\'cine-on\')</script>')
    return s

def logo(r, h=128):
    return f'<img src="{r}img/logo-blanchette-128.png" srcset="{r}img/logo-blanchette-64.png 265w, {r}img/logo-blanchette-128.png 530w" sizes="200px" width="530" height="128" alt="Centre dentaire Blanchette">'

def header(depth, current):
    r = rel(depth)
    links = ''.join(f'<a class="nl" href="{r}{p}"{" aria-current=\"page\"" if current == p else ""}>{n}</a>' for p, n in NAV)
    mlinks = f'<a href="{r}">Accueil</a>' + ''.join(f'<a href="{r}{p}">{n}</a>' for p, n in NAV)
    s = f'''<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<div class="topbar"><div class="wrap">
  <div class="tb"><span>{ICON['pin']}900 Bd Raymond, suite 202, Beauport</span><span class="hrs">{ICON['clock']}Lun. au jeu. 8 h à 17 h · Ven. 8 h à 14 h</span></div>
  <div class="tb hrs"><a href="mailto:{MAIL}" data-cta="mail">{ICON['mail']}{MAIL}</a></div>
</div></div>
<header class="header" id="haut">
  <div class="wrap">
    <a class="brand" href="{r}" aria-label="Centre dentaire Blanchette, accueil">{logo(r)}</a>
    <nav class="nav" aria-label="Navigation principale">
      {links}
      <a class="tel" href="tel:{TEL}" data-cta="tel">{ICON['phone']}<span>{TEL_L}</span></a>
      <a class="btn sm" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">Prendre rendez-vous</a>
      <button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mmenu"><span></span><span></span></button>
    </nav>
  </div>
</header>
<div class="mmenu" id="mmenu" aria-hidden="true">
  <nav aria-label="Menu mobile">{mlinks}</nav>
  <div class="mfoot"><a class="btn" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Prendre rendez-vous</a><a class="btn outline" href="tel:{TEL}" data-cta="tel">{ICON['phone']}{TEL_L}</a></div>
</div>
<main id="contenu">'''
    if VAR:
        old_top = s[s.index('<div class="topbar">'):s.index('<header class="header"')]
        new_top = f'''<div class="topbar"><div class="wrap">
  <div class="tb"><a href="{MAPS}" target="_blank" rel="noopener" data-cta="maps">{ICON['pin']}<span>900 Bd Raymond, suite 202, Beauport</span></a><span class="hrs">{ICON['clock']}Lun. au jeu. 8 h à 17 h · Ven. 8 h à 14 h</span></div>
  <div class="tb"><a class="tb-mail" href="mailto:{MAIL}" data-cta="mail">{ICON['mail']}<span>{MAIL}</span></a></div>
</div></div>
'''
        s = s.replace(old_top, new_top).replace('<body>', f'<body class="vx {VAR}">', 1)
        s = s.replace('<div class="mfoot">', f'<div class="mfoot"><p class="mcoord"><a href="{MAPS}" target="_blank" rel="noopener" data-cta="maps">{ICON["pin"]}900 Bd Raymond, suite 202, Beauport</a><a href="mailto:{MAIL}" data-cta="mail">{ICON["mail"]}{MAIL}</a></p>', 1)
    return s

def hours_list():
    return ''.join(f'<li data-day="{d}"><span>{j}</span><span>{h}</span></li>' for d, j, h in HOURS) + '<li data-day="6"><span>Samedi</span><span>Fermé</span></li><li data-day="0"><span>Dimanche</span><span>Fermé</span></li>'

def cta_band(depth, title='Besoin d’un rendez-vous à Beauport ? Réponse rapide', text=''):
    text = text or 'Contactez-nous dès maintenant pour prendre un rendez-vous. Il nous fera un plaisir de vous accueillir dans notre clinique dentaire à Beauport.'
    return f'''<section class="cta-band" aria-labelledby="cta-t">
  <div class="wrap">
    <div class="rv">
      <span class="eyebrow">Prendre rendez-vous</span>
      <h2 class="h-2" id="cta-t">{e(title)}</h2>
      <p>{e(text)}</p>
      <div class="actions">
        <a class="btn light" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Écrire sur Messenger</a>
        <a class="btn ghost-light" href="tel:{TEL}" data-cta="tel">{ICON['phone']}{TEL_L}</a>
        <a class="btn ghost-light" href="{rel(depth)}contact/">Demander un rendez-vous</a>
      </div>
    </div>
    <div class="hours-card rv d1"><h3>Heures d’ouverture</h3><ul class="hours">{hours_list()}</ul></div>
  </div>
</section>'''

def footer(depth):
    r = rel(depth)
    year = datetime.date.today().year
    s = f'''</main>
<footer class="footer">
  <div class="wrap">
    <div class="fgrid">
      <div>
        <a class="brand" href="{r}" aria-label="Centre dentaire Blanchette, accueil">{logo(r)}</a>
        <p>Vos dentistes à Beauport, ville de Québec. Une équipe professionnelle, passionnée et attentionnée depuis 2008.</p>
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
        <ul class="hours">{hours_list()}</ul>
      </div>
      <div>
        <h4>Le centre</h4>
        <ul>{''.join(f'<li><a href="{r}{p}">{n}</a></li>' for p, n in NAV)}<li><a href="{r}soins-dentaires/laser-solea/">Laser Solea</a></li><li><a href="{r}soins-dentaires/nettoyage-ems-gbt/">Nettoyage EMS GBT</a></li></ul>
      </div>
    </div>
    <div class="fbottom"><span>© {year} Centre dentaire Blanchette. Tous droits réservés.</span><span>Maquette du nouveau site, aperçu non publié</span></div>
  </div>
</footer>
<nav class="mbar" aria-label="Joindre la clinique"><a href="tel:{TEL}" data-cta="tel">{ICON['phone']}<span>Appeler</span></a><a class="pri" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}<span>Rendez-vous</span></a><a href="mailto:{MAIL}" data-cta="mail">{ICON['mail']}<span>Courriel</span></a></nav>
<div class="preview-pill" role="note"><i></i>Maquette · aperçu du nouveau site<button type="button" aria-label="Masquer">×</button></div>
<button class="chat-fab" type="button" aria-label="Ouvrir le clavardage avec Brigitte" aria-expanded="false" aria-controls="chat"><span class="bub">Une question? Brigitte vous répond.</span><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.4-5.4A8.5 8.5 0 1 1 21 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg></button>
<section class="chat" id="chat" aria-hidden="true" aria-label="Clavardage avec Brigitte (maquette)">
  <div class="ch"><span class="av">B</span><div><b>Brigitte, assistante dentaire</b><small>Nous sommes là pour vous aider</small></div><button type="button" aria-label="Fermer le clavardage">✕</button></div>
  <div class="demo">Maquette : la discussion en direct sera branchée sur Messenger.</div>
  <div class="cb" aria-live="polite"></div>
  <div class="cf"><form style="display:flex;gap:8px;width:100%"><label class="sr" for="chat-in">Votre message</label><input id="chat-in" autocomplete="off" placeholder="Écrivez votre message…"><button type="submit" aria-label="Envoyer">{ICON['arrow']}</button></form></div>
</section>
<script src="{r}assets/site.js?v=3" defer></script>
</body>
</html>'''
    if VAR:
        s = re.sub(r'<div class="preview-pill".*?</div>\n', '', s, count=1)
        extra = f'<script src="{r}assets/versions.js?v=1" defer></script>'
        if VAR == 'v6': extra += f'\n<script src="{r}assets/fx-v6.js?v=1" defer></script>'
        if VAR in CINE: extra += f'\n<script src="{r}assets/cine.js?v=1" defer></script>'
        if VAR in INSP: extra += f'\n<script src="{r}assets/fx-insp.js?v=1" defer></script>'
        s = s.replace('</body>', extra + '\n</body>', 1)
    return s

def page(path, depth, title, desc, body, current='', og=OG, ld=()):
    return head(title, desc, path, depth, og, ld) + '\n' + header(depth, current) + '\n' + body + '\n' + footer(depth)

SIZES = {'-2000': ('-1000', 2000, 1000), '-1600': ('-960', 1600, 960), '-1024': ('-640', 1024, 640), '-640': ('-400', 640, 400), '-800': ('-480', 800, 480)}
def img(src, alt, depth, w, h, sizes='100vw', eager=False, cls='', extra=''):
    r = rel(depth)
    key = next(k for k in SIZES if k + '.' in src)
    small_key, bw, sw = SIZES[key]
    small = src.replace(key + '.', small_key + '.')
    load = 'fetchpriority="high"' if eager else 'loading="lazy"'
    c = f' class="{cls}"' if cls else ''
    return f'<img src="{r}img/{src}" srcset="{r}img/{small} {sw}w, {r}img/{src} {bw}w" sizes="{sizes}" width="{w}" height="{h}" alt="{e(alt)}" decoding="async" {load}{c} {extra}>'.replace(' >', '>')

def portrait(p, depth, sizes):
    main = img(f"equipe/{p['slug']}-640.webp", f"Portrait de {p['name']}, {p['role'].lower()}", depth, 640, 800, sizes)
    alt = img(f"equipe/{p['slug']}-alt-640.webp", '', depth, 640, 800, sizes, cls='alt', extra='aria-hidden="true"') if p['alt'] else ''
    return f'<div class="ph">{main}{alt}</div>'

REF = re.compile(r"""(?<=[\s"'(,=])((?:\.\./)*)(img/|assets/|llms\.txt)""")
def write(rel_path, content):
    if VAR:
        rel_path = f'{VAR}/{rel_path}'
        content = REF.sub(lambda m: m.group(1) + '../' + m.group(2), content)
    p = os.path.join(OUT, rel_path)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8', newline='\n') as f: f.write(content)

def svc_card(s, i, prefix):
    return f'''<a class="card rv d{i % 3 + 1}" href="{prefix}{s['slug']}/"><span class="no">{i+1:02d}</span><h3>{e(s['name'])}</h3><p>{e(s['excerpt'])}…</p><span class="go">En savoir plus {ICON['arrow']}</span></a>'''

def art_card(a, i, prefix, minutes=False):
    t = f"{fdate(a['date'])} · {a['minutes']} min de lecture" if minutes else fdate(a['date'])
    return f'''<a class="acard rv d{i % 3 + 1}" href="{prefix}{a['slug']}/"><time datetime="{a['date']}">{t}</time><h3>{e(a['title'])}</h3><span class="more">Lire le conseil {ICON['arrow']}</span></a>'''

# ================================================================== ACCUEIL
# Les versions 7 à 10 ont chacune leur propre accueil (fichier voisin : « python -I » n'importe pas les voisins, d'où exec).
exec(compile(open(os.path.join(HERE, 'accueils_v7_v10.py'), encoding='utf-8').read(), 'accueils_v7_v10.py', 'exec'))
exec(compile(open(os.path.join(HERE, 'accueils_v11_v15.py'), encoding='utf-8').read(), 'accueils_v11_v15.py', 'exec'))
exec(compile(open(os.path.join(HERE, 'accueils_v16_v20.py'), encoding='utf-8').read(), 'accueils_v16_v20.py', 'exec'))

def build_home():
    d = 0
    if VAR in HOMES:
        return write('index.html', page('', d, 'Dentiste à Beauport (ville de Québec) | Centre dentaire Blanchette',
                     'Vos dentistes à Beauport, ville de Québec : implants, CEREC en un rendez-vous, laser Solea sans anesthésie, nettoyage EMS GBT. 418-663-3333.', HOMES[VAR](d)))
    acc = read('contenu-accueil.md')
    P = dict(re.findall(r'^(P\d): (.+)$', acc, re.M))
    eng = re.search(r'## NOTRE ENGAGEMENT ENVERS VOUS\n(.+?)\n(.+?)\n', acc).groups()
    app = re.search(r'## UNE APPROCHE DÉLICATE ET PROFESSIONNELLE\n(.+?)\n(.+?)\n', acc).groups()
    tech = [('restauration-ceramique-cerec', 'Une restauration complète en un seul rendez-vous', 'La technologie Cerec 3D, à l’aide de notre unité d’usinage dernier cri, permet une restauration complète en un seul rendez-vous.', 'CEREC 3D'),
            ('laser-solea', 'Dentisterie sans anesthésie au Québec', 'Plus de 99% des traitements Solea sont réalisables sans anesthésie, ce qui diminue considérablement votre temps de procédure chez le dentiste.', '99 %'),
            ('nettoyage-ems-gbt', 'Nettoyage dentaire nouvelle génération', 'Une combinaison d’air, d’eau tiède et d’une poudre fine retire efficacement le biofilm dentaire et certaines taches superficielles.', 'EMS GBT'),
            ('radiographie-numerique-3d', 'Radiographie numérique 3D', 'La radiographie permet un diagnostic beaucoup plus précis et permet de mieux planifier les traitements à effectuer.', '3D')]
    tcards = ''.join(f'''<article class="tech rv d{i % 3 + 1}"><span class="kpi">{e(k)}</span><h3>{e(t)}</h3><p>{e(txt)}</p><a class="link-arrow" href="soins-dentaires/{s}/">En savoir plus {ICON['arrow']}</a></article>''' for i, (s, t, txt, k) in enumerate(tech))
    team = ''.join(f'''<a class="tm rv d{i % 3 + 1}" href="equipe/#{p['slug']}">{portrait(p, d, '(max-width: 720px) 45vw, (max-width: 1020px) 30vw, 230px')}<h3>{e(p['name'])}</h3><span class="role">{e(p['role'])}</span></a>''' for i, p in enumerate(TEAM))
    arts = ''.join(art_card(a, i, 'conseils/') for i, a in enumerate(ARTICLES[:3]))
    svcs = ''.join(svc_card(s, i, 'soins-dentaires/') for i, s in enumerate(SERVICES[:6]))
    body = f'''
<section class="hero" aria-labelledby="h1">
  <div class="wrap">
    <span class="eyebrow rv">Centre dentaire Blanchette &amp; Associés</span>
    <h1 id="h1" class="rv d1">Vos dentistes à Beauport, <em>ville de Québec</em></h1>
    <p class="tagline rv d2">Derrière chaque sourire, il y a une équipe qui prend soin de vous.</p>
    <p class="lead rv d2">Des soins attentionnés. Une expérience humaine.</p>
    <div class="actions rv d3">
      <a class="btn" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Prendre rendez-vous</a>
      <a class="btn outline" href="tel:{TEL}" data-cta="tel">{ICON['phone']}{TEL_L}</a>
    </div>
    <div class="status rv d3" data-open-status aria-live="polite"></div>
  </div>
  <div class="hero-photo rv d2">{img('accueil-equipe-1600.webp', 'L’équipe du Centre dentaire Blanchette', d, 1600, 1012, '(max-width: 1280px) 100vw, 1200px', True)}</div>
</section>
<section class="trust" aria-label="Le centre en bref">
  <div class="wrap"><ul>
    <li><b>Depuis 2008</b><span>Centre dentaire fondé à Beauport par Dre Marie-Josée Blanchette</span></li>
    <li><b>CEREC 3D</b><span>Une restauration complète en un seul rendez-vous</span></li>
    <li><b>Laser Solea</b><span>Plus de 99&nbsp;% des traitements sans anesthésie</span></li>
    <li><b>Financement</b><span>Plans DentoPlan et ACCORD D offerts</span></li>
  </ul></div>
</section>

<section class="section" aria-labelledby="bienvenue">
  <div class="wrap split">
    <div class="photo p45 rv">{img('duo-dentistes-1024.webp', 'Dre Ariane Doré et Dre Marie-Josée Blanchette, dentistes', d, 1024, 683, '(max-width: 1020px) 100vw, 560px', extra='style="object-position:62% 30%"')}</div>
    <div class="rv d1">
      <span class="eyebrow">Bienvenue</span>
      <h2 class="h-2" id="bienvenue" style="margin-top:16px">Bienvenue au Centre dentaire Blanchette &amp; Associés</h2>
      <p class="lead" style="margin-top:20px">Nous demeurons à l’avant-garde des plus récentes technologies afin de vous offrir la gamme de soins dentaires la plus complète sur le marché.</p>
      <p class="muted">{e(P['P1'])}</p>
      <p class="muted">{e(P['P3'])}</p>
      <div class="actions" style="margin-top:26px"><a class="btn" href="a-propos/">Notre centre {ICON['arrow']}</a><a class="btn outline" href="equipe/">Rencontrer l’équipe</a></div>
    </div>
  </div>
</section>

<section class="section mist" aria-labelledby="soins-t">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Nos soins dentaires</span><h2 class="h-2" id="soins-t">Dentisterie générale, esthétique et implantologie</h2></div><a class="link-arrow" href="soins-dentaires/">Voir les {len(SERVICES)} soins {ICON['arrow']}</a></div>
    <div class="grid-3">{svcs}</div>
  </div>
</section>

<section class="section" aria-labelledby="tech-t">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Technologies</span><h2 class="h-2" id="tech-t">Toujours à l’affût des plus récentes technologies</h2><p class="lead">{e(P['P2'])}</p></div></div>
    <div class="grid-4">{tcards}</div>
  </div>
</section>

<section class="section sand" aria-labelledby="eng-t">
  <div class="wrap split">
    <div class="rv">
      <span class="eyebrow">Notre engagement envers vous</span>
      <h2 class="h-2" id="eng-t" style="margin-top:16px">Le plus beau des sourires, dans un environnement familier et professionnel</h2>
      <ul class="points">
        <li><span class="n">01</span><div><h3>Notre engagement</h3><p>{e(eng[1])}</p></div></li>
        <li><span class="n">02</span><div><h3>Une approche délicate et professionnelle</h3><p>{e(app[0])}</p></div></li>
        <li><span class="n">03</span><div><h3>Un contact direct</h3><p>Avoir un contact direct avec votre spécialiste en hygiène buccale n’est-il pas la façon la plus rassurante d’avoir rapidement une réponse à vos questions?</p></div></li>
      </ul>
    </div>
    <figure class="rv d1"><div class="photo p32">{img('equipe-groupe-formel-1024.webp', 'L’équipe du Centre dentaire Blanchette réunie', d, 1024, 683, '(max-width: 1020px) 100vw, 560px')}</div><figcaption>L’équipe du Centre dentaire Blanchette &amp; Associés, à Beauport.</figcaption></figure>
  </div>
</section>

<section class="section" aria-labelledby="eq-t">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Notre équipe</span><h2 class="h-2" id="eq-t">Faites la connaissance de nos professionnelles</h2></div><a class="link-arrow" href="equipe/">Toute l’équipe {ICON['arrow']}</a></div>
    <div class="team-row">{team}</div>
  </div>
</section>

<section class="section mist" aria-labelledby="cons-t">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Nos conseils d’expert</span><h2 class="h-2" id="cons-t">Des réponses pratiques, avant et après votre visite</h2></div><a class="link-arrow" href="conseils/">Tous les conseils {ICON['arrow']}</a></div>
    <div class="grid-3">{arts}</div>
  </div>
</section>
{cta_band(d)}'''
    if VAR:
        body = re.sub(r'<section class="hero".*?</section>', lambda m: hero_variant(d), body, count=1, flags=re.S)
        if VAR == 'v6':
            body = body.replace('<section class="section" aria-labelledby="tech-t">', '<section class="section dark" aria-labelledby="tech-t">', 1)
            words = ''.join(f'<span>{e(s["name"])}</span><i aria-hidden="true">✦</i>' for s in SERVICES)
            body = body.replace('<section class="trust"', f'<div class="marquee" aria-hidden="true"><div class="mq">{words}{words}</div></div>\n<section class="trust"', 1)
    write('index.html', page('', d, 'Dentiste à Beauport (ville de Québec) | Centre dentaire Blanchette',
                              'Vos dentistes à Beauport, ville de Québec : implants, CEREC en un rendez-vous, laser Solea sans anesthésie, nettoyage EMS GBT. 418-663-3333.', body))

def hero_variant(d):
    actions = f'''<div class="actions">
      <a class="btn" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Prendre rendez-vous</a>
      <a class="btn outline" href="tel:{TEL}" data-cta="tel">{ICON['phone']}{TEL_L}</a>
    </div>'''
    photo = img('equipe-scene-2000.webp', 'L’équipe du Centre dentaire Blanchette', d, 2000, 1333, '100vw', True)
    if VAR == 'v4':  # Sobre : panneau de texte + photo, la phrase posée en ruban sur l'image
        return f'''<section class="hero hx" aria-labelledby="h1">
  <div class="hx-grid">
    <div class="hx-text">
      <span class="eyebrow rv">Centre dentaire Blanchette &amp; Associés</span>
      <h1 id="h1" class="rv d1">Vos dentistes à Beauport, ville de Québec</h1>
      <p class="tagline rv d2">Derrière chaque sourire, il y a une équipe qui prend soin de vous.</p>
      <div class="rv d3">{actions}</div>
      <div class="status rv d3" data-open-status aria-live="polite"></div>
    </div>
    <figure class="hx-photo">{photo}<figcaption class="ribbon"><span>{PHRASE}</span></figcaption></figure>
  </div>
</section>'''
    if VAR == 'v5':  # Prestige : photo pleine page, phrase en grand sur l'image
        return f'''<section class="hero hx" aria-labelledby="h1">
  <div class="hx-bg" data-parallax>{photo}</div>
  <div class="hx-shade"></div>
  <div class="wrap hx-in">
    <span class="eyebrow rv">Centre dentaire Blanchette &amp; Associés · Beauport</span>
    <p class="hx-phrase rv d1">{PHRASE.replace(', passionnée', ',<br>passionnée')}</p>
    <h1 id="h1" class="rv d2">Vos dentistes à Beauport, ville de Québec</h1>
    <p class="lead rv d2">Des soins attentionnés. Une expérience humaine.</p>
    <div class="rv d3">{actions}</div>
    <div class="status rv d3" data-open-status aria-live="polite"></div>
  </div>
  <a class="hx-down" href="#bienvenue" aria-label="Défiler vers le contenu"><span></span></a>
</section>'''
    # v6 — Grand spectacle : photo animée, phrase en texte cinétique
    words = PHRASE.split(' ')
    kin = ' '.join(f'<span class="w" style="--i:{i}"><span>{e(w)}</span></span>' for i, w in enumerate(words))
    return f'''<section class="hero hx" aria-labelledby="h1">
  <div class="hx-bg">{photo}</div>
  <div class="hx-shade"></div>
  <div class="hx-glow" aria-hidden="true"></div>
  <div class="wrap hx-in">
    <span class="eyebrow">Centre dentaire Blanchette &amp; Associés · Beauport</span>
    <p class="hx-kin"><span class="sr">{PHRASE}</span><span aria-hidden="true">{kin}</span></p>
    <h1 id="h1">Vos dentistes à Beauport, <em>ville de Québec</em></h1>
    {actions.replace('class="btn"', 'class="btn mag"', 1)}
    <div class="status" data-open-status aria-live="polite"></div>
  </div>
  <div class="hx-scroll" aria-hidden="true">Défiler</div>
</section>'''

# ================================================================== ÉQUIPE
def build_team():
    d = 1
    cards = []
    for g, label in GROUPS:
        members = [p for p in TEAM if p['group'] == g]
        cards.append(f'<h2 class="group-label" data-group="{g}">{label} <sup>{len(members)}</sup></h2>')
        for p in members:
            ph = portrait(p, d, '(max-width: 720px) 45vw, (max-width: 1020px) 30vw, 290px')
            if p['bio']:
                cards.append(f'''<button class="member" type="button" data-group="{g}" data-slug="{p['slug']}" aria-haspopup="dialog">{ph}<h3>{e(p['name'])}</h3><span class="role">{e(p['role'])}</span><span class="open">Lire la biographie {ICON['arrow']}</span></button>''')
            else:
                cards.append(f'''<div class="member no-bio" data-group="{g}">{ph}<h3>{e(p['name'])}</h3><span class="role">{e(p['role'])}</span></div>''')
    chips = f'<button class="chip" type="button" data-filter="all" aria-pressed="true">Toute l’équipe<sup>{len(TEAM)}</sup></button>' + ''.join(
        f'<button class="chip" type="button" data-filter="{g}" aria-pressed="false">{label.split()[0]}<sup>{sum(p["group"] == g for p in TEAM)}</sup></button>' for g, label in GROUPS)
    data = [dict(slug=p['slug'], name=p['name'], role=p['full_role'], creds=p['creds'], paras=p['paras'], quote=p['quote'], bio=p['bio'],
                 img=f"../img/equipe/{p['slug']}-640.webp") for p in TEAM]
    persons = [{'@context': 'https://schema.org', '@type': 'Person', 'name': p['name'], 'jobTitle': p['full_role'],
                'worksFor': {'@id': SITE + '/#clinique'}, 'image': f"{SITE}/img/equipe/{p['slug']}-640.webp",
                'alumniOf': {'@type': 'CollegeOrUniversity', 'name': 'Université Laval'}}
               for p in TEAM if p['group'] == 'dentistes']
    items = [('Accueil', ''), ('Équipe', 'equipe/')]
    body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow">Notre équipe dentaire</span>
    <h1 id="h1">Une équipe <em>professionnelle, passionnée</em> et attentionnée</h1>
    <p class="lead">Ce qui rend notre centre dentaire différent des autres est sans contredit la qualité et le dévouement de notre équipe passionnée et dynamique. Vous y trouverez quelques renseignements ainsi qu’une brève description qui vous permettront sans doute d’en apprendre davantage sur votre hygiéniste.</p>
    <figure class="wide-photo"><div class="photo">{img('equipe-groupe-formel-1024.webp', 'L’équipe du Centre dentaire Blanchette réunie', d, 1024, 683, '(max-width: 1280px) 100vw, 1200px', True)}</div><figcaption>L’équipe du Centre dentaire Blanchette &amp; Associés, à Beauport.</figcaption></figure>
  </div>
</section>
<section class="section flush" aria-label="Membres de l’équipe">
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
{cta_band(d)}'''
    write('equipe/index.html', page('equipe/', d, 'Notre équipe dentaire à Beauport | Centre dentaire Blanchette',
        'Rencontrez l’équipe du Centre dentaire Blanchette à Beauport : Dre Marie-Josée Blanchette, Dre Ariane Doré, hygiénistes, assistantes et secrétaires dentaires.',
        body, 'equipe/', og='img/equipe-groupe-formel-1024.webp', ld=[crumbs_ld(items)] + persons))

# ================================================================== SOINS
def build_services():
    d = 1
    cards = ''.join(svc_card(s, i, '') for i, s in enumerate(SERVICES))
    items = [('Accueil', ''), ('Soins dentaires', 'soins-dentaires/')]
    itemlist = {'@context': 'https://schema.org', '@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': s['name'], 'url': f"{SITE}/soins-dentaires/{s['slug']}/"} for i, s in enumerate(SERVICES)]}
    body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow">Soins dentaires à Beauport</span>
    <h1 id="h1">La gamme de soins dentaires la plus <em>complète</em></h1>
    <p class="lead">Que vous recherchiez des soins de dentisterie générale, esthétique ou que vous souhaitiez obtenir un traitement pour un problème bucco-dentaire, nos dentistes à Beauport seront répondre à vos besoins.</p>
  </div>
</section>
<section class="section flush" aria-label="Liste des soins"><div class="wrap"><div class="grid-3">{cards}</div></div></section>
<div style="height:clamp(64px,8vw,104px)"></div>
{cta_band(d)}'''
    if VAR == 'v7': body = body.replace(f'<div class="grid-3">{cards}</div>', svc_lines('', 'h2'))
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
    <span class="eyebrow">Soin dentaire · {i+1:02d} / {len(SERVICES)}</span>
    <h1 id="h1">{e(s['h1'])}</h1>
  </div>
</section>
<section class="section flush">
  <div class="wrap svc-layout">
    <div class="prose">{s['body']}{f'<p class="tagline">{e(s["tag"])}</p>' if s['tag'] else ''}
      <div class="pn"><a href="../{prv['slug']}/"><small>← Soin précédent</small><b>{e(prv['name'])}</b></a><a class="nx" href="../{nxt['slug']}/"><small>Soin suivant →</small><b>{e(nxt['name'])}</b></a></div>
    </div>
    <aside class="aside-card" aria-label="Prendre rendez-vous">
      <h2>{e(s['cta_title'])}</h2>
      <p>{e(s['cta_text']) if s['cta_text'] else 'Lundi au jeudi de 8 h à 17 h, vendredi de 8 h à 14 h.'}</p>
      <a class="btn" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Prendre rendez-vous</a>
      <a class="btn outline" href="tel:{TEL}" data-cta="tel">{ICON['phone']}{TEL_L}</a>
      <div class="aside-other"><h3>Autres soins</h3>{others}</div>
    </aside>
  </div>
</section>
<div style="height:clamp(64px,8vw,104px)"></div>
{cta_band(d)}'''
        if VAR in HOMES and s['slug'] in SVC_PHOTO:  # versions 7 à 10 : photo de la clinique en tête de page
            fig = f'<figure class="svc-fig">{svc_photo(s["slug"], d, "(max-width: 1280px) 100vw, 1200px", eager=True)}</figure>'
            body = body.replace('</h1>\n  </div>\n</section>', f'</h1>\n    {fig}\n  </div>\n</section>', 1).replace('<section class="phero"', '<section class="phero has-fig"', 1)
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
    <span class="eyebrow">À propos de notre centre dentaire</span>
    <h1 id="h1">{e(cap(h1))}</h1>
  </div>
</section>
<section class="section flush">
  <div class="wrap split top">
    <figure class="rv"><div class="photo p45">{img('blanchette-portrait-1024.webp', 'Dre Marie-Josée Blanchette, fondatrice du Centre dentaire Blanchette', d, 1024, 1280, '(max-width: 1020px) 100vw, 560px', True)}</div><figcaption>Dre Marie-Josée Blanchette, dentiste propriétaire.</figcaption></figure>
    <div class="prose rv d1">
      <p class="lead" style="font-family:var(--serif);font-size:clamp(24px,2.4vw,30px);line-height:1.35;color:var(--ink)">Une équipe professionnelle, passionnée et attentionnée.</p>
      {''.join(f'<p>{inline(p)}</p>' for p in paras)}
    </div>
  </div>
</section>
<section class="section tight"><div class="wrap">
  <div class="fin-card rv"><div class="seal">DentoPlan<br>&amp;<br>ACCORD D</div><div><span class="eyebrow">Financement</span><h2 class="h-2">Votre budget est limité?</h2><p class="lead">{e(fin.replace('Votre budget est limité? ', ''))}</p></div></div>
</div></section>
<section class="section flush"><div class="wrap">
  <figure class="rv"><div class="photo p32">{img('equipe-groupe-1024.webp', 'L’équipe du Centre dentaire Blanchette', d, 1024, 683, '(max-width: 1280px) 100vw, 1200px')}</div><figcaption>L’équipe du Centre dentaire Blanchette &amp; Associés. Vos dentistes de Beauport sont toujours à l’affût des plus récentes technologies.</figcaption></figure>
</div></section>
<div style="height:clamp(64px,8vw,104px)"></div>
{cta_band(d)}'''
    write('a-propos/index.html', page('a-propos/', d, 'Dentiste à Beauport | À propos du Centre dentaire Blanchette',
        'Fondé en 2008 par Dre Marie-Josée Blanchette, le Centre dentaire Blanchette & Associés à Beauport : une équipe professionnelle, passionnée et attentionnée. Financement DentoPlan et ACCORD D.',
        body, 'a-propos/', og='img/blanchette-portrait-1024.webp', ld=[crumbs_ld(items)]))

# ================================================================== CONSEILS
def build_articles():
    d = 1
    items = [('Accueil', ''), ('Conseils dentaires', 'conseils/')]
    cards = ''.join(art_card(a, i, '', True) for i, a in enumerate(ARTICLES))
    body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow">Conseils dentaires</span>
    <h1 id="h1">Nos conseils <em>d’experts</em></h1>
    <p class="lead">Partis un peu vite? N’ayez crainte : vous trouverez ici plusieurs réponses pratiques qui sauront certainement vous aider après une intervention, telles une extraction ou toute autre chirurgie nécessitant des conseils postopératoires.</p>
  </div>
</section>
<section class="section flush"><div class="wrap"><div class="alist">{cards}</div></div></section>
<div style="height:clamp(64px,8vw,104px)"></div>
{cta_band(d)}'''
    write('conseils/index.html', page('conseils/', d, 'Conseils dentaires | Centre dentaire Blanchette à Beauport',
        'Conseils d’experts du Centre dentaire Blanchette : brossage, bruxisme, aliments pour des dents en santé, dents sensibles, directives après une greffe ou une extraction.',
        body, 'conseils/', ld=[crumbs_ld(items)]))
    d = 2
    for i, a in enumerate(ARTICLES):
        nxt = ARTICLES[(i + 1) % len(ARTICLES)]
        items = [('Accueil', ''), ('Conseils dentaires', 'conseils/'), (a['title'], f"conseils/{a['slug']}/")]
        art = {'@context': 'https://schema.org', '@type': 'Article', 'headline': a['title'][:110], 'datePublished': a['date'], 'inLanguage': 'fr-CA',
               'author': {'@id': SITE + '/#clinique'}, 'publisher': {'@id': SITE + '/#clinique'}, 'mainEntityOfPage': f"{SITE}/conseils/{a['slug']}/",
               'image': SITE + '/' + OG, 'description': a['desc']}
        body = f'''<div class="readbar" aria-hidden="true"></div>
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow">Conseil dentaire</span>
    <h1 id="h1">{e(a['h1'])}</h1>
    <div class="meta-row"><span><time datetime="{a['date']}">{fdate(a['date'])}</time></span><span>{a['minutes']} min de lecture</span><span>Centre dentaire Blanchette</span></div>
  </div>
</section>
<section class="section flush">
  <div class="wrap svc-layout">
    <article class="prose">{a['body']}
      <div class="pn one"><a class="nx" href="../{nxt['slug']}/"><small>Conseil suivant →</small><b>{e(nxt['title'])}</b></a></div>
    </article>
    <aside class="aside-card" aria-label="Prendre rendez-vous">
      <h2>Une question sur ce conseil?</h2>
      <p>Si vous ne trouvez pas réponse à vos questions, n’hésitez pas à nous contacter. Votre bien-être est notre priorité.</p>
      <a class="btn" href="{MSG}" target="_blank" rel="noopener" data-cta="messenger">{ICON['msg']}Écrire sur Messenger</a>
      <a class="btn outline" href="tel:{TEL}" data-cta="tel">{ICON['phone']}{TEL_L}</a>
      <div class="aside-other"><h3>Autres conseils</h3>{''.join(f'<a href="../{o["slug"]}/">{e(o["title"])}</a>' for o in ARTICLES if o is not a)}</div>
    </aside>
  </div>
</section>
<div style="height:clamp(64px,8vw,104px)"></div>
{cta_band(d)}'''
        write(f"conseils/{a['slug']}/index.html", page(f"conseils/{a['slug']}/", d, a['title'] + ' | Centre dentaire Blanchette', a['desc'], body, 'conseils/', ld=[crumbs_ld(items), art]))

# ================================================================== CONTACT
def build_contact():
    d = 1
    t = read('contenu-contact.md')
    bus = re.search(r'Vous prenez l’autobus\?\n(.+)', t).group(1)
    car = re.search(r'En voiture\?\n(.+)', t).group(1)
    items = [('Accueil', ''), ('Contact', 'contact/')]
    body = f'''
<section class="phero" aria-labelledby="h1">
  <div class="wrap">
    {crumbs_html(items, d)}
    <span class="eyebrow">Contact</span>
    <h1 id="h1">Pour joindre le Centre dentaire Blanchette à <em>Beauport</em></h1>
    <div class="status left" data-open-status aria-live="polite"></div>
  </div>
</section>
<section class="section flush" aria-label="Coordonnées">
  <div class="wrap">
    <div class="ccards">
      <div class="ccard"><h2>Par téléphone</h2><a class="big" href="tel:{TEL}" data-cta="tel">{TEL_L}</a><div class="row"><a class="mini" href="tel:{TEL}" data-cta="tel">{ICON['phone']}Appeler</a><button class="mini" type="button" data-copy="{TEL_L}">{ICON['copy']}Copier</button></div></div>
      <div class="ccard"><h2>Par courriel</h2><a class="big mail" href="mailto:{MAIL}" data-cta="mail">{MAIL}</a><div class="row"><a class="mini" href="mailto:{MAIL}" data-cta="mail">{ICON['mail']}Écrire</a><button class="mini" type="button" data-copy="{MAIL}">{ICON['copy']}Copier</button></div></div>
      <div class="ccard"><h2>Pour nous visiter</h2><a class="big" href="{MAPS}" target="_blank" rel="noopener" data-cta="maps">900 Bd Raymond, suite 202, Beauport, QC, G1B 3G3</a><div class="row"><a class="mini" href="{MAPS}" target="_blank" rel="noopener" data-cta="maps">{ICON['pin']}Itinéraire</a><button class="mini" type="button" data-copy="{ADDR}">{ICON['copy']}Copier</button></div></div>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="form-t">
  <div class="wrap split top">
    <div>
      <span class="eyebrow">Formulaire de contact</span>
      <h2 class="h-2" id="form-t" style="margin:16px 0 28px">Demander un rendez-vous</h2>
      <form class="form" id="contact-form" novalidate>
        <div class="field"><label for="f-nom">Nom</label><input id="f-nom" name="nom" autocomplete="name" required><span class="err" aria-live="polite"></span></div>
        <div class="field"><label for="f-tel">Téléphone</label><input id="f-tel" name="telephone" type="tel" autocomplete="tel" inputmode="tel"><span class="err" aria-live="polite"></span></div>
        <div class="field full"><label for="f-mail">Courriel</label><input id="f-mail" name="courriel" type="email" autocomplete="email" required><span class="err" aria-live="polite"></span></div>
        <div class="field full"><label for="f-svc">Service</label><select id="f-svc" name="service"><option value="">Choisir le service utile à votre besoin</option><option>Dentaire</option><option>Traitement</option><option>Enfant</option></select><span class="err"></span></div>
        <div class="field full"><label for="f-msg">Message ou question</label><textarea id="f-msg" name="message" required></textarea><span class="err" aria-live="polite"></span></div>
        <p class="note">Maquette : le bouton ouvre votre application de courriel avec le message prêt à envoyer à {MAIL}.</p>
        <div><button class="btn" type="submit">Envoyer {ICON['arrow']}</button></div>
      </form>
    </div>
    <div>
      <div class="hours-box"><h2>Heures d’ouverture</h2><ul class="hours">{hours_list()}</ul></div>
      <div class="map"><iframe title="Carte : Centre dentaire Blanchette, 900 Bd Raymond, Beauport" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Centre%20Dentaire%20Blanchette%2C%20900%20Boulevard%20Raymond%2C%20Qu%C3%A9bec&amp;z=15&amp;output=embed"></iframe></div>
    </div>
  </div>
  <div class="wrap"><div class="howto">
    <div><span class="eyebrow">Transport en commun</span><h3>Vous prenez l’autobus?</h3><p>{e(bus)}</p></div>
    <div><span class="eyebrow">En voiture</span><h3>En voiture?</h3><p>{e(car)}</p></div>
  </div></div>
</section>
{cta_band(d)}'''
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
    for f in os.listdir(os.path.join(HERE, 'versions')):
        shutil.copy(os.path.join(HERE, 'versions', f), os.path.join(OUT, 'assets', f))
    # Favicon : le vrai symbole du logo (PNG intégré dans un SVG)
    import base64
    b64 = base64.b64encode(open(os.path.join(OUT, 'img', 'symbole-180.png'), 'rb').read()).decode()
    write('assets/favicon.svg', f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 180 180"><image width="180" height="180" href="data:image/png;base64,{b64}"/></svg>')

def build_compare():
    # Page « Comparer les versions » : barre du haut (retour à Mission Control + V3 à V20) et le site dessous
    write('comparer/index.html', open(os.path.join(HERE, 'comparer.html'), encoding='utf-8').read())

if __name__ == '__main__':
    build_assets()
    for VAR in (None, *VARIANTS):
        build_home(); build_team(); build_services(); build_about(); build_articles(); build_contact()
    VAR = None
    build_seo(); build_compare()
    n = sum(len([f for f in fs if f.endswith('.html')]) for _, _, fs in os.walk(OUT))
    print(f'OK : {n} pages HTML dans {OUT}')
