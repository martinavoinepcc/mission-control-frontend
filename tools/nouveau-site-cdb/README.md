# Nouveau site — Centre dentaire Blanchette (maquette)

Maquette statique servie par Mission Control à `/nouveau-site-cdb/` (tuile « Nouveau site Centre dentaire Blanchette », section Travail).

- `contenu/` : texte repris tel quel du site actuel (centredentaireblanchette.ca), lu le 2026-12-17.
- `build.py` : génère les 28 pages dans `public/nouveau-site-cdb/` → `python3 -I tools/nouveau-site-cdb/build.py`
- `photos.py` : convertit les photos du dossier Drive « photo web » en WebP.
- `site.css`, `site.js` : style et effets (copiés dans `public/nouveau-site-cdb/assets/`).
- `tests.mjs` : 34 tests Playwright (liens, images, téléphone, courriel, Messenger, équipe, clavardage, formulaire, cellulaire : barre d’actions, cibles tactiles, portraits alignés). Servir `public/` sur le port 8765 avant de lancer.

Toutes les pages portent `noindex` (maquette). À la mise en ligne : retirer `noindex`, remplacer `robots.txt`, appliquer `redirections-301.txt`.

## Direction visuelle (version 2, après les commentaires de Martin)

- Logo officiel de la clinique, inchangé (aucune recréation).
- Accueil : la photo d'équipe professionnelle de la clinique, pas de portrait en tenue de soirée.
- Couleurs sarcelle tirées du logo; polices Libre Caslon Display (titres) et Albert Sans (texte), inspirées des sites dentaires les mieux notés (Tend, Dentologie).
- Effets sobres : apparition douce au défilement seulement (pas de curseur, pas de boutons magnétiques), et `prefers-reduced-motion` respecté.
- Équipe : portraits recadrés au même format (4:5), têtes alignées, une section par rôle; photos de groupe toujours avec une légende.
- Nancy et Jonathan ne font plus partie de l'équipe : retirés des portraits, gardés dans les photos de groupe.
- Cellulaire (v3) : barre fixe en bas avec Appeler, Rendez-vous (Messenger) et Courriel; boutons d'au moins 44 px; pastille « maquette » et bulle de clavardage allégées pour ne pas cacher le contenu. Plan et critères : `/mnt/project-files/nouveau-site-cdb/plan.md`.
