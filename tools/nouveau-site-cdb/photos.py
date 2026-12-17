"""Prépare les images du nouveau site (refonte 2026-12-17).

Usage : python3 -I photos.py <dossier photos brutes p1..p46.jpg> <dossier logo> <sortie img/>
- Portraits d'équipe recadrés pareil pour tout le monde (4:5) : visage détecté, yeux à la même hauteur, même taille de tête.
- Logo : le vrai logo de la clinique (dossier Drive « photo web » : JUSTE LOGO.png et la bannière 4K), jamais redessiné.
"""
import os, sys, json
from PIL import Image
import cv2

src, logo_dir, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(os.path.join(out, 'equipe'), exist_ok=True)
casc = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')

def face(i):
    g = cv2.cvtColor(cv2.imread(os.path.join(src, f'p{i}.jpg')), cv2.COLOR_BGR2GRAY)
    f = sorted(casc.detectMultiScale(g, 1.08, 6, minSize=(60, 60)), key=lambda r: -r[2])
    return [int(v) for v in f[0]]

FRAC, EYE, OW, OH = 0.34, 0.38, 640, 800
def portrait(i):
    im = Image.open(os.path.join(src, f'p{i}.jpg')).convert('RGB'); W, H = im.size
    x, y, w, h = face(i); cx, cy = x + w / 2, y + h / 2
    cw = min(w / FRAC, W); ch = cw * OH / OW
    if ch > H: ch = H; cw = ch * OW / OH
    l = min(max(cx - cw / 2, 0), W - cw); t = min(max(cy - EYE * ch, 0), H - ch)
    return im.crop((round(l), round(t), round(l + cw), round(t + ch))).resize((OW, OH), Image.LANCZOS)

def save(im, name, widths, q=80):
    for wd in widths:
        r = im if im.width <= wd else im.resize((wd, round(im.height * wd / im.width)), Image.LANCZOS)
        r.save(os.path.join(out, f'{name}-{wd}.webp'), 'WEBP', quality=q, method=6)

# Portraits : photo principale + 2e photo (au survol) seulement quand elle s'aligne bien
TEAM = {'marie-josee-blanchette': (4, 3), 'ariane-dore': (13, None), 'marie-eve-hygieniste': (11, 12), 'sydjie': (10, None),
        'marisol': (9, None), 'karine': (17, None), 'marie-eve-assistante': (5, None), 'rosie': (1, 2), 'sandra': (8, 7), 'laurence': (16, None)}
for slug, (a, b) in TEAM.items():
    save(portrait(a), f'equipe/{slug}', [640, 400])
    if b: save(portrait(b), f'equipe/{slug}-alt', [640, 400])

def open_(i): return Image.open(os.path.join(src, f'p{i}.jpg')).convert('RGB')
# Photo d'accueil : l'équipe, tirée de la bannière 4K de la clinique
banner = Image.open(os.path.join(logo_dir, 'banner4k.jpg')).convert('RGB')
save(banner.crop((1500, 0, 3840, 1480)), 'accueil-equipe', [1600, 960])
save(banner.crop((1560, 0, 3840, 1520)), 'equipe-scene', [2000, 1000])  # versions 4 à 6 : grande photo pleine largeur
save(open_(46), 'equipe-groupe-formel', [1024, 640])     # toute l'équipe, assise
save(open_(33), 'equipe-groupe', [1024, 640])            # toute l'équipe, détendue
save(open_(38), 'duo-dentistes', [1024, 640])            # Dre Ariane Doré et Dre Marie-Josée Blanchette
p26 = open_(26); save(p26.crop((0, 230, 1024, 1510)), 'blanchette-portrait', [1024, 640])  # Dre Blanchette (4:5)

# Logo officiel (couleur) + favicon : le symbole B à la fleur
logo = Image.open(os.path.join(logo_dir, 'logo-couleur.png')).convert('RGBA')
bbox = logo.getbbox(); logo = logo.crop(bbox)
for hgt in (64, 128):
    r = logo.resize((round(logo.width * hgt / logo.height), hgt), Image.LANCZOS); r.save(os.path.join(out, f'logo-blanchette-{hgt}.png'), optimize=True)
noir = Image.open(os.path.join(logo_dir, 'logo-noir.png')).convert('RGBA'); noir = noir.crop(noir.getbbox())
noir.resize((round(noir.width * 128 / noir.height), 128), Image.LANCZOS).save(os.path.join(out, 'logo-blanchette-noir-128.png'), optimize=True)
mark = Image.open(os.path.join(logo_dir, 'juste-logo.png')).convert('RGBA'); mark = mark.crop(mark.getbbox())
s = max(mark.size); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(mark, ((s - mark.width) // 2, (s - mark.height) // 2))
for n in (32, 180, 512): sq.resize((n, n), Image.LANCZOS).save(os.path.join(out, f'symbole-{n}.png'), optimize=True)
print('ok', logo.size)
