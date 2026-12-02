FC2.mod({
id:'m06',
titre:'Interopérabilité des simulations : DIS, HLA, C2SIM',
requis:'Exigé — simulation et intégration; atout — notions de programmation',
duree:'environ 120 min',
objectifs:[
 'expliquer comment DIS fait dialoguer des simulateurs et ce qu’est l’estime (dead reckoning);',
 'décrire l’architecture HLA : fédération, fédéré, RTI, FOM, SOM, et les familles de services;',
 'situer les modèles de référence RPR FOM et NETN, et les éditions en vigueur;',
 'expliquer comment C2SIM relie un système de C2 à une simulation;',
 'dérouler les sept étapes du processus DSEEP pour bâtir un environnement de simulation.'
],
sections:[
{t:'Le problème : faire jouer ensemble des simulations différentes', h:`
<p>Aucune simulation ne fait tout. Un exercice sérieux relie une simulation terrestre, une aérienne, des simulateurs d’équipage, des systèmes de C2 réels et des outils d’enregistrement. Pour que cela fonctionne, il faut s’entendre sur quatre choses :</p>
<ul>
<li><strong>quoi échanger</strong> — quelles entités, quels attributs, quels événements;</li>
<li><strong>comment l’encoder</strong> — formats, unités, repères (la Terre entière en coordonnées géocentriques, par exemple);</li>
<li><strong>comment gérer le temps</strong> — tout le monde en temps réel, ou une horloge coordonnée;</li>
<li><strong>à quoi ressemble le monde</strong> — terrain, météo, énumérations (quel code désigne tel type de véhicule).</li>
</ul>
<p>Trois générations de réponses : <strong>DIS</strong> (un protocole), <strong>HLA</strong> (une architecture), et des normes complémentaires autour (C2SIM pour le C2, CIGI pour les générateurs d’images, WebLVC pour le Web, CDB pour le terrain).</p>`},
{t:'DIS : le protocole', h:`
<p><strong>DIS</strong> (<em>Distributed Interactive Simulation</em>) est la norme <strong>IEEE 1278.1</strong>. La version en vigueur est <strong>DIS 7</strong> (IEEE 1278.1-2012); aucune version 8 n’est publiée à ce jour.</p>
<p>Le principe est simple : chaque simulateur diffuse sur le réseau, généralement en UDP, des messages binaires au format fixe appelés <strong>PDU</strong> (<em>Protocol Data Units</em>). DIS 7 définit <strong>72 types de PDU regroupés en 13 familles</strong>. Les plus courants :</p>
<div class="tw"><table><thead><tr><th>PDU</th><th>Contenu</th></tr></thead><tbody>
<tr><td><strong>Entity State</strong></td><td>identité, type, position, orientation, vitesse, apparence d’une entité</td></tr>
<tr><td>Fire, Detonation</td><td>événements de tir et d’impact</td></tr>
<tr><td>Transmitter, Signal, Receiver</td><td>communications radio simulées</td></tr>
<tr><td>Electromagnetic Emission</td><td>émissions radar</td></tr>
<tr><td>Start/Resume, Stop/Freeze</td><td>gestion de l’exercice</td></tr>
</tbody></table></div>
<h4>Principes de conception</h4>
<ul>
<li><strong>Pas de serveur central.</strong> Chaque simulateur est autonome et responsable de ses propres entités.</li>
<li><strong>Vérité terrain diffusée.</strong> Chacun annonce l’état réel de ses entités; c’est le receveur qui décide ce qu’il peut percevoir.</li>
<li><strong>Identifiant d’entité</strong> en trois parties : site, application, entité.</li>
<li><strong>Énumérations</strong> communes publiées par la SISO (document SISO-REF-010) : un même code désigne le même type de matériel chez tous.</li>
</ul>
<h4>L’estime (<em>dead reckoning</em>)</h4>
<p>Diffuser la position de chaque entité à chaque image saturerait le réseau. Chaque PDU contient donc la vitesse et l’accélération, et un algorithme d’extrapolation convenu. Le receveur extrapole la position entre deux messages. L’émetteur fait tourner le même calcul et n’émet une mise à jour que si l’écart entre la position vraie et la position extrapolée dépasse un <strong>seuil</strong>, ou si un délai maximal (le « battement de cœur », classiquement cinq secondes) est écoulé.</p>
<p><strong>Limites de DIS</strong> : diffusion générale (tout le monde reçoit tout), temps réel seulement, modèle de données figé par la norme.</p>`},
{t:'HLA : l’architecture', h:`
<p><strong>HLA</strong> (<em>High Level Architecture</em>) est la norme <strong>IEEE 1516</strong>. Éditions : 1516-2000; <strong>1516-2010</strong>, dite <em>HLA Evolved</em>, la plus répandue; et <strong>1516-2025, dite HLA 4</strong>, publiée en août 2025. À l’OTAN, HLA est couverte par le STANAG 4603.</p>
<h4>Vocabulaire</h4>
<div class="tw"><table><thead><tr><th>Terme</th><th>Sens</th></tr></thead><tbody>
<tr><td><strong>Fédéré</strong></td><td>une application participante (simulation, enregistreur, passerelle, système réel)</td></tr>
<tr><td><strong>Fédération</strong></td><td>l’ensemble des fédérés qui partagent un même modèle de données</td></tr>
<tr><td><strong>RTI</strong></td><td>l’infrastructure d’exécution : le logiciel intermédiaire par lequel passent tous les échanges</td></tr>
<tr><td><strong>FOM</strong></td><td>modèle objet de la fédération : le contrat de données commun (classes d’objets, attributs, interactions, paramètres)</td></tr>
<tr><td><strong>SOM</strong></td><td>modèle objet de simulation : ce qu’un fédéré donné sait publier et recevoir</td></tr>
<tr><td><strong>OMT</strong></td><td>le gabarit normalisé pour écrire les FOM et les SOM</td></tr>
</tbody></table></div>
<p>La norme comprend trois parties : les <strong>règles</strong> (dix : cinq pour la fédération, cinq pour les fédérés), la <strong>spécification d’interface</strong> (les services de la RTI) et l’<strong>OMT</strong>.</p>
<h4>Différence de fond avec DIS</h4>
<p>HLA ne fixe pas les données : elle fixe <em>la manière de les déclarer et de les échanger</em>. Chaque fédération choisit sa FOM. Les échanges suivent le modèle <strong>publication-abonnement</strong> : un fédéré déclare ce qu’il publie et ce à quoi il s’abonne, et la RTI n’achemine que le nécessaire.</p>
<h4>Les familles de services</h4>
<ol>
<li><strong>Gestion de la fédération</strong> — créer, rejoindre, quitter, synchroniser, sauvegarder.</li>
<li><strong>Gestion des déclarations</strong> — publier, s’abonner.</li>
<li><strong>Gestion des objets</strong> — enregistrer des instances, mettre à jour des attributs, envoyer des interactions.</li>
<li><strong>Gestion de la propriété</strong> — transférer la responsabilité d’un attribut d’un fédéré à un autre.</li>
<li><strong>Gestion du temps</strong> — faire avancer des horloges logiques de façon coordonnée.</li>
<li><strong>Gestion de la distribution des données</strong> — filtrer plus finement, par régions d’intérêt.</li>
</ol>
<p>Deux règles à connaître par cœur : pendant l’exécution, <strong>tous les échanges de données de la FOM passent par la RTI</strong>; et <strong>un attribut d’instance n’a qu’un seul propriétaire à la fois</strong>.</p>
<p><strong>Gestion du temps.</strong> Un fédéré peut être <em>régulateur</em> (il contraint l’avance des autres) et/ou <em>contraint</em>. Le <em>lookahead</em> est la promesse d’un fédéré de ne pas émettre d’événement daté avant son temps courant plus ce délai; c’est ce qui permet aux autres d’avancer sans risquer de recevoir un message « dans le passé ». Une fédération peut ainsi tourner plus vite ou plus lentement que le temps réel tout en restant causale — ce que DIS ne sait pas faire.</p>
<div class="note warn"><strong>Piège classique.</strong> L’interface de la RTI est normalisée, mais deux RTI de fournisseurs différents ne communiquent pas entre elles : tous les fédérés d’une fédération utilisent la même RTI. Et deux fédérés conformes à HLA n’interopèrent que s’ils partagent une FOM.</div>`},
{t:'Les modèles de référence : RPR FOM et NETN', h:`
<p>Puisque chaque fédération choisit sa FOM, la communauté a normalisé des FOM de référence pour éviter de repartir de zéro.</p>
<ul>
<li><strong>RPR FOM</strong> (<em>Real-time Platform Reference FOM</em>, prononcé « reaper ») — norme de la SISO. Elle transpose en HLA le contenu de DIS : mêmes entités, mêmes événements, même estime. C’est la FOM par défaut de la simulation de plateformes en temps réel. La version 2.0 est la plus déployée; la <strong>version 3.0 a été approuvée en novembre 2025</strong>.</li>
<li><strong>NETN FOM</strong> (<em>NATO Education and Training Network</em>) — publiée par l’OTAN dans l’<strong>AMSP-04</strong>; version 4.0 (édition C, mars 2025). Elle étend la RPR FOM par modules : unités agrégées et organisation des forces, logistique, transfert de responsabilité de modélisation entre fédérés, et tâches données aux entités simulées.</li>
</ul>
<p>Depuis HLA Evolved, une FOM peut être <strong>modulaire</strong> : on assemble des modules plutôt que d’éditer un fichier monolithique.</p>
<h4>Passerelles et ponts</h4>
<p>Une <strong>passerelle</strong> traduit entre deux architectures (DIS ↔ HLA). Un <strong>pont</strong> relie deux fédérations HLA. Chaque traduction ajoute de la latence et perd de l’information : on les limite au nécessaire.</p>
<h4>Autres normes à situer</h4>
<div class="tw"><table><thead><tr><th>Norme</th><th>Rôle</th></tr></thead><tbody>
<tr><td><strong>CIGI</strong> 4.0 (SISO-STD-013-2014)</td><td>interface entre un simulateur hôte et son générateur d’images</td></tr>
<tr><td><strong>WebLVC</strong> (SISO-STD-017-2022)</td><td>échanger des données de simulation avec des applications Web (JSON sur WebSocket)</td></tr>
<tr><td><strong>CDB</strong> (norme de l’OGC)</td><td>base de données d’environnement synthétique : un même terrain pour tous</td></tr>
<tr><td><strong>TENA</strong></td><td>architecture américaine des champs d’essais et d’entraînement instrumentés</td></tr>
</tbody></table></div>`},
{t:'C2SIM : relier le C2 à la simulation', h:`
<p>Dans un exercice de poste de commandement, l’état-major travaille sur son <strong>vrai système de C2</strong>. Sans interopérabilité, des opérateurs recopient à la main les ordres dans la simulation et ressaisissent les comptes rendus dans l’autre sens : c’est lent, coûteux et source d’erreurs.</p>
<p><strong>C2SIM</strong> est la norme qui automatise cet échange : <strong>SISO-STD-019-2020</strong>, adoptée par l’OTAN en 2023 comme <strong>STANAG 4856</strong>. Elle remplace deux normes antérieures : <strong>MSDL</strong> (description du scénario militaire) et <strong>C-BML</strong> (langage de gestion de la bataille pour les coalitions).</p>
<p>C2SIM échange trois types de contenus, exprimés selon une <strong>ontologie</strong> commune :</p>
<ul>
<li><strong>l’initialisation</strong> — ordre de bataille, positions de départ, mesures de contrôle;</li>
<li><strong>les ordres</strong> — du système de C2 vers la simulation, sous une forme que la simulation peut exécuter;</li>
<li><strong>les comptes rendus</strong> — de la simulation vers le système de C2 : positions, observations, état des unités.</li>
</ul>
<p>L’extension <strong>LOX</strong> (<em>Land Operations Extension</em>, SISO-STD-020-2020) ajoute le vocabulaire propre aux opérations terrestres.</p>
<div class="note"><strong>Pourquoi c’est central pour le poste.</strong> L’offre cherche quelqu’un qui comprend à la fois les opérations, le C2 et la simulation. C2SIM est l’endroit exact où les trois se rencontrent : un ordre opérationnel doit devenir une tâche qu’une unité simulée sait exécuter, et l’IA d’aide à la décision se branche naturellement sur cette boucle ordre → simulation → compte rendu.</div>
<p>Un point subtil : un ordre humain est riche en implicite (« sécuriser le carrefour »); une simulation a besoin de paramètres explicites. La qualité du couplage dépend donc de l’autonomie des unités simulées — c’est l’argument principal des simulations agrégées à comportement doctrinal (module 7).</p>`},
{t:'DSEEP : la méthode pour bâtir un environnement', h:`
<p>Relier des simulations est un projet d’ingénierie. Le processus de référence est le <strong>DSEEP</strong> (<em>Distributed Simulation Engineering and Execution Process</em>), norme <strong>IEEE 1730-2022</strong>. Il remplace le FEDEP (IEEE 1516.3-2003), qui était propre à HLA. Le complément <strong>DMAO</strong> (IEEE 1730.1) traite des environnements qui mélangent plusieurs architectures.</p>
<ol>
<li><strong>Définir les objectifs</strong> de l’environnement de simulation.</li>
<li><strong>Effectuer l’analyse conceptuelle</strong> — scénario, modèle conceptuel, exigences.</li>
<li><strong>Concevoir</strong> l’environnement — choisir les applications membres, répartir les responsabilités.</li>
<li><strong>Développer</strong> — modèle d’échange de données (la FOM), accords de fédération, adaptations.</li>
<li><strong>Intégrer et tester.</strong></li>
<li><strong>Exécuter</strong> la simulation.</li>
<li><strong>Analyser les données et évaluer les résultats.</strong></li>
</ol>
<p>Les <strong>accords de fédération</strong> (étape 4) consignent tout ce que la FOM ne dit pas : qui modélise quoi, quelles énumérations, quel terrain, quelle gestion du temps, quelles conventions de nommage. La majorité des problèmes d’intégration viennent d’accords incomplets, pas de la norme.</p>
<p>Les deux premières étapes sont celles où un spécialiste des opérations pèse le plus : traduire un besoin d’entraînement ou d’expérimentation en objectifs, en scénario et en exigences. Sauter directement à l’étape 4 est l’erreur la plus coûteuse.</p>`}
],
retenir:[
 'DIS (IEEE 1278.1-2012, DIS 7) : protocole à PDU, sans serveur, temps réel; 72 types de PDU en 13 familles; estime avec seuil et battement de cœur.',
 'HLA (IEEE 1516; Evolved 2010; HLA 4 en 2025) : architecture à RTI et publication-abonnement; la FOM est le contrat de données.',
 'Deux fédérés n’interopèrent que s’ils partagent une FOM et une même RTI.',
 'RPR FOM = le contenu de DIS en HLA (v3.0 approuvée en novembre 2025); NETN (AMSP-04) l’étend pour l’OTAN.',
 'C2SIM (SISO-STD-019-2020, STANAG 4856) : initialisation, ordres, comptes rendus; remplace MSDL et C-BML.',
 'DSEEP (IEEE 1730-2022) : objectifs, analyse conceptuelle, conception, développement, intégration et tests, exécution, analyse.'
],
sources:[
 'IEEE 1278.1-2012, Standard for Distributed Interactive Simulation — Application Protocols.',
 'IEEE 1516-2010 (HLA Evolved) et IEEE 1516-2025 (HLA 4); OTAN, STANAG 4603.',
 'SISO-STD-001, RPR FOM (v2.0; v3.0 approuvée en novembre 2025); SISO-REF-010, énumérations.',
 'OTAN, AMSP-04 NETN FOM, édition C (mars 2025).',
 'SISO-STD-019-2020 (C2SIM) et SISO-STD-020-2020 (LOX); OTAN, STANAG 4856 (2023).',
 'IEEE 1730-2022 (DSEEP) et IEEE 1730.1 (DMAO).',
 'SISO-STD-013-2014 (CIGI 4.0); SISO-STD-017-2022 (WebLVC); OGC CDB.'
],
gloss:{
 'DIS':'Distributed Interactive Simulation — IEEE 1278.1.',
 'PDU':'Protocol Data Unit — message de DIS.',
 'Estime':'Dead reckoning — extrapolation de la position entre deux mises à jour.',
 'HLA':'High Level Architecture — IEEE 1516.',
 'RTI':'Run-Time Infrastructure — infrastructure d’exécution de HLA.',
 'FOM':'Federation Object Model — contrat de données d’une fédération.',
 'SOM':'Simulation Object Model — capacités d’échange d’un fédéré.',
 'OMT':'Object Model Template — gabarit des FOM et SOM.',
 'Lookahead':'Délai en deçà duquel un fédéré promet de ne pas émettre d’événement daté.',
 'RPR FOM':'Real-time Platform Reference FOM (SISO).',
 'NETN':'NATO Education and Training Network — FOM de l’OTAN (AMSP-04).',
 'C2SIM':'Norme d’interopérabilité entre systèmes de C2 et simulations (SISO-STD-019, STANAG 4856).',
 'MSDL / C-BML':'Normes antérieures remplacées par C2SIM.',
 'DSEEP':'Distributed Simulation Engineering and Execution Process — IEEE 1730.',
 'CIGI':'Common Image Generator Interface.',
 'CDB':'Norme de l’OGC pour les bases de données d’environnement synthétique.',
 'SISO':'Simulation Interoperability Standards Organization.'
},
q:[
{t:'u', q:'Quelle est la version en vigueur de DIS?', ok:'DIS 7, soit IEEE 1278.1-2012', ko:['DIS 8, soit IEEE 1278.1-2023','DIS 6, soit IEEE 1516-2010','DIS 4, soit SISO-STD-019-2020'], e:'DIS 7 est la norme IEEE 1278.1-2012. Aucune version 8 n’est publiée. IEEE 1516 désigne HLA et SISO-STD-019, C2SIM.'},
{t:'u', q:'En DIS, un simulateur n’a pas émis de PDU d’état pour un véhicule depuis trois secondes alors que celui-ci roule en ligne droite à vitesse constante. Pourquoi?', ok:'La position extrapolée par l’estime reste sous le seuil d’écart : aucune mise à jour n’est nécessaire avant le battement de cœur', ko:['Le simulateur est en panne','DIS n’émet un PDU qu’à l’arrêt du véhicule','La RTI a filtré le message faute d’abonné'], e:'L’émetteur n’envoie une mise à jour que si l’écart dépasse le seuil ou si le délai maximal est atteint. Il n’y a pas de RTI en DIS.'},
{t:'m', q:'Quels énoncés décrivent correctement DIS?', ok:['Pas de serveur central','Chaque simulateur diffuse la vérité terrain de ses propres entités','Fonctionne en temps réel uniquement','Messages binaires à format fixe appelés PDU'], ko:['Chaque exercice définit son propre modèle de données','Les échanges passent par une infrastructure d’exécution','Permet nativement de tourner plus vite que le temps réel avec causalité garantie'], e:'Le modèle de données propre à chaque fédération, l’infrastructure d’exécution et la gestion du temps logique caractérisent HLA.'},
{t:'u', q:'Deux simulations sont « conformes HLA Evolved ». L’une utilise la RPR FOM, l’autre une FOM propre à son éditeur. Peuvent-elles interopérer telles quelles?', ok:'Non : la conformité à HLA ne garantit pas l’interopérabilité; il faut une FOM commune ou une traduction', ko:['Oui : la conformité à HLA suffit','Oui, pourvu qu’elles utilisent des RTI de fournisseurs différents','Non : HLA Evolved interdit les FOM propriétaires'], e:'HLA normalise la façon d’échanger, pas le contenu. Sans FOM commune, les fédérés ne se comprennent pas.'},
{t:'u', q:'Dans HLA, quel document décrit ce qu’un fédéré donné est capable de publier et de recevoir?', ok:'Le SOM', ko:['La FOM','L’OMT','La RTI'], e:'Le SOM décrit les capacités d’un fédéré; la FOM, le contrat de la fédération; l’OMT est le gabarit dans lequel on écrit les deux.'},
{t:'u', q:'Un véhicule simulé par un fédéré A entre dans la zone couverte par un simulateur de plus haute fidélité B, qui doit prendre en charge la mise à jour de sa position. Quelle famille de services HLA le permet?', ok:'La gestion de la propriété', ko:['La gestion des déclarations','La gestion de la distribution des données','La gestion de la fédération'], e:'La gestion de la propriété transfère la responsabilité d’un attribut d’un fédéré à un autre; un attribut n’a qu’un propriétaire à la fois.'},
{t:'u', q:'À quoi sert le <em>lookahead</em> en gestion du temps HLA?', ok:'Un fédéré promet de ne pas émettre d’événement daté avant son temps courant plus ce délai, ce qui permet aux autres d’avancer sans violer la causalité', ko:['Il fixe la portée de détection des capteurs','Il indique à la RTI combien d’images afficher à l’avance','Il règle le seuil de l’estime'], e:'Sans lookahead, les fédérés contraints ne pourraient jamais avancer en toute sécurité. C’est le fondement de l’avance coordonnée du temps.'},
{t:'m', q:'Lesquels de ces énoncés sont des règles HLA?', ok:['Pendant l’exécution, tous les échanges de données de la FOM entre fédérés passent par la RTI','Un attribut d’instance n’a qu’un seul fédéré propriétaire à un instant donné','La fédération dispose d’une FOM documentée selon l’OMT'], ko:['Tous les fédérés doivent tourner en temps réel','Les fédérés doivent utiliser la RPR FOM','Chaque fédéré doit embarquer sa propre RTI, d’un fournisseur de son choix'], e:'HLA n’impose ni le temps réel ni une FOM particulière. Et tous les fédérés d’une fédération partagent la même RTI.'},
{t:'u', q:'Qu’est-ce que la RPR FOM?', ok:'Une FOM de référence de la SISO qui transpose en HLA le contenu de DIS pour la simulation de plateformes en temps réel', ko:['La FOM de l’OTAN pour la logistique','Une RTI libre de droits','Le successeur de C2SIM'], e:'La RPR FOM reprend les entités, événements et l’estime de DIS. Sa version 3.0 a été approuvée en novembre 2025.'},
{t:'u', q:'Quel énoncé sur la NETN FOM est exact?', ok:'Elle est publiée par l’OTAN dans l’AMSP-04 et étend la RPR FOM par modules (unités agrégées, logistique, transfert de modélisation, tâches)', ko:['Elle remplace HLA à l’OTAN','C’est une norme IEEE publiée en 2012','Elle n’est utilisable qu’avec DIS'], e:'NETN est modulaire et bâtie au-dessus de la RPR FOM; version 4.0, AMSP-04 édition C, mars 2025.'},
{t:'m', q:'Quels sont les trois types de contenus échangés par C2SIM?', ok:['L’initialisation (ordre de bataille, positions de départ)','Les ordres, du système de C2 vers la simulation','Les comptes rendus, de la simulation vers le système de C2'], ko:['Les flux vidéo des générateurs d’images','Les mises à jour de terrain','Les clés de chiffrement des liaisons'], e:'Initialisation, ordres et comptes rendus : C2SIM ferme la boucle entre l’état-major et les unités simulées.'},
{t:'u', q:'Quelles normes C2SIM remplace-t-elle?', ok:'MSDL et C-BML', ko:['DIS et HLA','CIGI et CDB','FEDEP et DSEEP'], e:'MSDL décrivait le scénario; C-BML, les ordres et comptes rendus. C2SIM (SISO-STD-019-2020, STANAG 4856) les unifie.'},
{t:'o', q:'Remets dans l’ordre les sept étapes du DSEEP.', o:['Définir les objectifs','Effectuer l’analyse conceptuelle','Concevoir l’environnement','Développer l’environnement','Intégrer et tester','Exécuter','Analyser les données et évaluer les résultats'], e:'IEEE 1730-2022. Les deux premières étapes fixent le besoin; sauter directement au développement est l’erreur la plus coûteuse.'},
{t:'u', q:'Pendant l’intégration, deux fédérés désignent le même char par deux codes de type différents. Où cette question aurait-elle dû être réglée?', ok:'Dans les accords de fédération, à l’étape de développement du DSEEP', ko:['Dans le code de la RTI','Dans la norme IEEE 1516 elle-même','À l’étape d’analyse des données'], e:'Les accords de fédération consignent ce que la FOM ne dit pas : énumérations, terrain, répartition de la modélisation, conventions.'},
{t:'u', q:'Quelle édition de HLA a été publiée en août 2025?', ok:'IEEE 1516-2025, dite HLA 4', ko:['IEEE 1516-2010, dite HLA Evolved','IEEE 1278.1-2025, dite HLA 3','IEEE 1730-2025, dite HLA 5'], e:'HLA 4 est la norme IEEE 1516-2025. HLA Evolved (2010) reste la plus déployée.'},
{t:'u', q:'Tu dois relier un simulateur DIS existant à une fédération HLA. Quel composant ajoutes-tu, et quel est son coût?', ok:'Une passerelle DIS–HLA; elle ajoute de la latence et peut perdre de l’information à la traduction', ko:['Un pont HLA; il est sans coût','Une seconde RTI; elle double le débit','Un générateur d’images CIGI; il convertit les PDU'], e:'Une passerelle traduit entre architectures; un pont relie deux fédérations HLA. Chaque traduction a un coût.'},
{t:'u', q:'Quelle norme régit l’interface entre un simulateur hôte et son générateur d’images?', ok:'CIGI', ko:['WebLVC','CDB','C2SIM'], e:'CIGI (SISO-STD-013-2014 pour la version 4.0). WebLVC sert les applications Web; CDB, les bases de terrain.'},
{t:'u', q:'Un état-major donne l’ordre « sécuriser le carrefour » par C2SIM. Qu’est-ce qui détermine surtout si la simulation l’exécutera correctement sans opérateur?', ok:'L’autonomie des unités simulées : leur capacité à transformer une tâche de haut niveau en actions détaillées conformes à la doctrine', ko:['La fréquence d’émission des PDU','La résolution du terrain','La version de la RTI'], e:'Un ordre humain est riche en implicite. Plus les unités simulées sont autonomes, moins il faut d’opérateurs pour combler l’écart.'}
]
});
