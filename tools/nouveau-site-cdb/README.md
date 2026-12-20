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


## Versions à comparer (2026-12-17)

- V3 Équilibrée : `/nouveau-site-cdb/` — ne pas toucher (Martin : « elle est excellente »).
- V4 Sobre et professionnelle : `/nouveau-site-cdb/v4/` (thème `versions/theme-v4.css`).
- V5 Prestige : `/nouveau-site-cdb/v5/` (thème `versions/theme-v5.css`).
- V6 Grand spectacle : `/nouveau-site-cdb/v6/` (thème `versions/theme-v6.css` + `versions/fx-v6.js`).
- V7 Guidée : `/nouveau-site-cdb/v7/` (thème `versions/theme-v7.css` + `versions/fx-v7.js`). Accueil = panneau « Comment peut-on vous aider? » : on choisit un besoin (« J’ai mal, c’est urgent », « Je grince des dents »…) et le panneau montre les soins et conseils qui y répondent; soins présentés en lignes de métro (Prévenir, Réparer, Remplacer et opérer, Embellir).
- V8 En douceur : `/nouveau-site-cdb/v8/` (thème `versions/theme-v8.css` + `versions/fx-v8.js`). Pour les patients nerveux : dégradé d’aube, photo d’équipe qui « respire » (4 s / 6 s), ligne agitée qui s’apaise (laser Solea), portraits ronds.
- V9 Techno 3D : `/nouveau-site-cdb/v9/` (thème `versions/theme-v9.css` + `versions/dent-v9.js` + `versions/three.min.js` r160). Une molaire 3D (même générateur `crownGeo`/`MOLAR` que les capsules de salle d’attente) reste à l’écran et montre, au défilement : CEREC (couronne en fil de fer puis céramique), Solea (faisceau qui efface une carie), EMS (révélateur mauve effacé par le jet), radiographie (rayons X, pulpe et canaux). Sans WebGL : photo de repli.
- V10 Zéro garde-fou : `/nouveau-site-cdb/v10/` (thème `versions/theme-v10.css` + `versions/fx-v10.js`). La « stagiaire sans garde-fou » : on brosse le site sale pour découvrir l’équipe de feu, zoom à travers BLANCHETTE, cartes holographiques à collectionner, laser qui brûle les mots, soins en vrac avec gravité, roue des conseils, bouton « Ne pas appuyer », générique. Son coupé au départ; tout s’arrête si l’appareil demande moins d’animations.
- Textes d’accueil V7 à V10 : `accueils_v7_v10.py`. Toute phrase présentée comme celle de la clinique passe par `verbatim()`, qui bloque la génération si elle n’est pas mot pour mot dans `contenu/`. Les nouveaux textes (titres de section, papillons de la stagiaire, « pouvoirs » des cartes) sont à faire valider par la clinique.
- Photos ajoutées pour V7 à V10 : `photos_v7_v10.py` (images de l’ancien site, en WebP dans `img/`).
- Base commune V4 à V10 : `versions/versions.css`, `versions/versions.js` (bandeau adresse + courriel collant et transparent sur ordi; défile sur cellulaire, où la barre du bas les donne déjà).
- Comparateur : `/nouveau-site-cdb/comparer/?v=4` (V3 à V20) (source `comparer.html`). Bouton Retour vers Mission Control seulement avec `?mc=1` (lien des tuiles). Sans `?mc=1` : lien public à envoyer, sans connexion, noindex.
- Tests : `CDB_VERSION=v4 node tests.mjs` (37 tests par variante, 34 pour V3; variantes v4 à v10).

## Série « cinéma » V11 à V15 (2026-12-20)

Demande de Martin : 5 versions « cinematic AI website design ». C'est un style, pas un outil : grandes images plein écran qui bougent comme une caméra au défilement, histoire en temps forts. Ces sites font souvent générer leurs vidéos par une IA; ici on garde les vraies photos de la clinique, et la caméra (déplacement, zoom, fondus, projecteur) est faite par le navigateur.

- Moteur commun : `versions/cine.js` + `versions/cine.css` (scènes `.cine` collées à l'écran, `data-k`, `data-show`, `data-var`, `data-tc`). Sans animation demandée par l'appareil (ou sans script) : tout s'affiche à plat.
- Accueils : `accueils_v11_v15.py` (phrases de la clinique via `verbatim()`; les petits textes de mise en scène sont à valider).
- V11 Bande-annonce (`theme-v11.css`) : noir, bandes de cinéma, grain, cartons de titre, l'équipe en « distribution ».
- V12 Plan-séquence (`theme-v12.css`) : jour, une seule prise qui traverse la clinique, barre de lecture à chapitres.
- V13 Documentaire (`theme-v13.css`) : entrevue de Dre Blanchette (portrait professionnel), bandeaux de nom, sous-titres, chapitres.
- V14 Clair-obscur (`theme-v14.css`) : noir et blanc, projecteur qui s'ouvre, les mots du site actuel, la couleur revient à la fin.
- V15 Pellicule (`theme-v15.css`) : film argentique qui défile de côté, planche contact des soins, tirages de l'équipe.
- La photo de Dre Blanchette en tenue blanche n'ouvre aucune page (commentaire de Martin du 2026-12-17).
- Tests : `CDB_VERSION=v11 node tests.mjs` (37 tests par variante).

## Série « inspirée des gabarits » V16 à V20 et rangement en dossiers (2026-12-20)

Martin a montré une page qui vend un paquet de gabarits animés (grigoletto-templates-pack.vercel.app). Idées reprises, sans copier code, images ni textes : grand mot fin sur la photo, cartes de verre givré, petites cartes d'info flottantes, rangées de photos qui glissent, chiffres empilés, FAQ, coupes en diagonale, photos teintées avec cadre incrusté.

- Accueils : `accueils_v16_v20.py`; effets communs : `versions/fx-insp.js` (chiffres, anneau). V16 utilise aussi `cine.js`.
- V16 Grand titre, V17 Vitrine, V18 Galerie, V19 Diagonale, V20 Monochrome (`theme-v16.css` à `theme-v20.css`).
- Mission Control : une seule tuile-dossier dans Travail (`?realm=work&dossier=site-cdb`), la V3 en vedette, puis 4 sous-dossiers (`&groupe=sobres|spectacle|cinema|gabarits`). Définis dans `app/dashboard/page.tsx` (`CDB_GROUPS`).
- Bouton Retour du comparateur : revient au sous-dossier de la version affichée dans Travail (plus dans Famille).
