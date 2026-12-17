# Nouveau site — Centre dentaire Blanchette (maquette)

Maquette statique servie par Mission Control à `/nouveau-site-cdb/` (tuile « Nouveau site Centre dentaire Blanchette », section Travail).

- `contenu/` : texte repris tel quel du site actuel (centredentaireblanchette.ca), lu le 2026-12-17.
- `build.py` : génère les 28 pages dans `public/nouveau-site-cdb/` → `python3 -I tools/nouveau-site-cdb/build.py`
- `photos.py` : convertit les photos du dossier Drive « photo web » en WebP.
- `site.css`, `site.js` : style et effets (copiés dans `public/nouveau-site-cdb/assets/`).
- `tests.mjs` : 29 tests Playwright (liens, images, téléphone, courriel, Messenger, équipe, clavardage, formulaire, cellulaire). Servir `public/` sur le port 8765 avant de lancer.

Toutes les pages portent `noindex` (maquette). À la mise en ligne : retirer `noindex`, remplacer `robots.txt`, appliquer `redirections-301.txt`.
