"""Photos ajoutées pour les versions 7 à 10 (2026-12-17).

Usage : python -I photos_v7_v10.py <dossier des photos de l'ancien site> <sortie img/>
Source : centredentaireblanchette.ca (téléchargées avec l'accord de Martin, seulement celles qui servent).
Aucune retouche : recadrage et conversion en WebP seulement.
"""
import os, sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]

def save(fn, name, widths, box=None, q=80):
    im = Image.open(os.path.join(src, fn)).convert('RGB')
    if box: W, H = im.size; im = im.crop((round(box[0] * W), round(box[1] * H), round(box[2] * W), round(box[3] * H)))
    for wd in widths:
        r = im if im.width == wd else im.resize((wd, round(im.height * wd / im.width)), Image.LANCZOS)
        p = os.path.join(out, f'{name}-{wd}.webp'); r.save(p, 'WEBP', quality=q, method=6); print(os.path.basename(p), r.size, os.path.getsize(p) // 1024, 'Ko')

save('39-CEREC-dentiste-quebec-blanchette.jpg', 'soin-cerec', [1600, 960])
save('radiographie-en-3d-dentiste-quebec-1.jpg', 'soin-radiographie', [1600, 960])
save('41-endodontie2-dentiste-quebec-blanchette.jpg', 'soin-endodontie', [1600, 960])
save('26-chirurgie3-dentiste-quebec-blanchette.jpg', 'soin-chirurgie', [1600, 960])
save('23-Greffe-gencive-dentiste-quebec-blanchette.jpg', 'soin-instruments', [1600, 960])
save('plaque-occlusale-dentiste-quebec.jpg', 'soin-plaque-occlusale', [1024, 640], (0, .2, .94, 1))
save('p1668035496-o81679168-4.jpg', 'salle-soins', [800, 480])
save('p1716327588-o81679168-4.jpg', 'salle-poste', [800, 480])
save('p1809173312-o81679168-4.jpg', 'dent', [800, 480])
# implant.jpg n'a que 785 px de large : posé sur un fond blanc de 800 px, sans agrandissement
im = Image.open(os.path.join(src, 'implant.jpg')).convert('RGB'); c = Image.new('RGB', (800, 561), (255, 255, 255)); c.paste(im, (7, 0))
for wd in (800, 480): (c if wd == 800 else c.resize((480, 337), Image.LANCZOS)).save(os.path.join(out, f'soin-implant-{wd}.webp'), 'WEBP', quality=82, method=6)
# Photos d'équipe récentes, par rôle (mêmes personnes et mêmes vêtements que les portraits)
