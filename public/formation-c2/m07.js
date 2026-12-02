FC2.mod({
id:'m07',
titre:'Les outils de simulation : MAK, MASA et leur écosystème',
requis:'Exigé — utilisation d’outils de simulation « tels que MAK et MASA »',
duree:'environ 90 min',
objectifs:[
 'décrire la gamme MAK et le rôle de chaque produit dans une fédération;',
 'expliquer ce qui distingue MASA SWORD : unités agrégées, autonomes, à comportement doctrinal;',
 'choisir entre une simulation de niveau entité et une simulation agrégée pour un besoin donné;',
 'situer les autres simulations constructives qu’un spécialiste croise (JTLS-GO, JCATS, VBS, OneSAF);',
 'dérouler la préparation d’un scénario de simulation, de l’ordre de bataille à l’exécution.'
],
sections:[
{t:'Ce que l’offre dit, et ce qu’on en déduit', h:`
<p>L’offre de Thales demande de l’expérience avec « des systèmes tels que <strong>MAK</strong> et <strong>MASA</strong> ». Ce sont deux <em>éditeurs</em>, pas deux produits. La déduction raisonnable est que l’équipe emploie leurs simulations constructives phares — <strong>VR-Forces</strong> pour MAK et <strong>SWORD</strong> pour MASA — mais l’offre ne le dit pas.</p>
<div class="note warn"><strong>En entrevue, reste exact.</strong> Dis « je comprends que vous travaillez avec des outils de MAK et de MASA; je présume VR-Forces et SWORD » plutôt que d’affirmer. Et pose la question : quels produits, quelles versions, quelle architecture (HLA ou DIS), reliés à quel système de C2?</div>
<p>Les deux éditeurs sont complémentaires, et c’est probablement pourquoi ils sont cités ensemble :</p>
<div class="tw"><table><thead><tr><th></th><th>MAK (VR-Forces)</th><th>MASA (SWORD)</th></tr></thead><tbody>
<tr><td>Éditeur</td><td>MAK Technologies, Cambridge (Massachusetts), société de ST Engineering</td><td>MASA Group, Paris</td></tr>
<tr><td>Résolution principale</td><td>niveau entité (plateformes, individus); sait aussi agréger</td><td>niveau agrégé (unités), du peloton à la division</td></tr>
<tr><td>Force</td><td>boîte à outils ouverte, interopérabilité, visualisation 3D</td><td>autonomie des unités selon la doctrine; peu d’opérateurs</td></tr>
<tr><td>Usage typique</td><td>entraînement tactique, expérimentation, stimulation de simulateurs et de systèmes</td><td>entraînement d’états-majors de brigade et de division, analyse</td></tr>
</tbody></table></div>
<p class="small muted">Les descriptions de produits de ce module proviennent de la documentation publique des éditeurs; vérifie les versions courantes avant de les citer.</p>`},
{t:'La gamme MAK', h:`
<p>MAK se présente comme une plateforme de simulation ouverte (la gamme est commercialisée sous le nom MAK ONE). Chaque produit correspond à un rôle dans une fédération :</p>
<div class="tw"><table><thead><tr><th>Produit</th><th>Rôle</th></tr></thead><tbody>
<tr><td><strong>VR-Forces</strong></td><td>forces générées par ordinateur : création de scénarios, entités terrestres, aériennes, navales, comportements, tâches et plans; interface 2D et 3D; mode entité et mode agrégé</td></tr>
<tr><td><strong>VR-Link</strong></td><td>bibliothèque de développement pour rendre une application compatible HLA et DIS sans écrire le protocole soi-même</td></tr>
<tr><td><strong>MAK RTI</strong></td><td>infrastructure d’exécution HLA</td></tr>
<tr><td><strong>VR-Vantage</strong></td><td>visualisation 3D et génération d’images</td></tr>
<tr><td><strong>VR-Engage</strong></td><td>poste de joueur à la première personne (conducteur, tireur, pilote, fantassin)</td></tr>
<tr><td><strong>MAK Data Logger</strong></td><td>enregistrement et relecture du trafic de simulation — essentiel pour la revue après action et l’analyse</td></tr>
<tr><td><strong>VR-Exchange</strong></td><td>passerelle entre protocoles et entre fédérations (DIS, HLA et autres)</td></tr>
<tr><td><strong>WebLVC Server</strong></td><td>pont vers les applications Web</td></tr>
</tbody></table></div>
<h4>Ce qu’il faut retenir de VR-Forces</h4>
<ul>
<li><strong>Architecture en deux parties</strong> : un moteur de simulation (le « back-end ») et une interface graphique (le « front-end »), qui communiquent par le réseau. On peut répartir plusieurs moteurs pour monter en charge.</li>
<li><strong>Tâches et plans</strong> : l’opérateur affecte à une entité des tâches (se déplacer le long d’un itinéraire, patrouiller, suivre) et les enchaîne en plans conditionnels (« quand tel événement survient, faire telle tâche »).</li>
<li><strong>Extensibilité</strong> : comportements scriptables en Lua, modèles paramétrables, et interfaces de programmation en C++ pour ajouter ses propres modèles. C’est là que « notions de programmation » prend son sens.</li>
<li><strong>Interopérabilité native</strong> : DIS et HLA (RPR FOM), ce qui en fait un bon « stimulateur » pour alimenter un système de C2 ou un simulateur en pistes crédibles.</li>
</ul>`},
{t:'MASA SWORD', h:`
<p>SWORD est une simulation constructive <strong>agrégée</strong> dont l’argument central est l’<strong>autonomie doctrinale</strong> : les unités simulées reçoivent des ordres de niveau opérationnel — ceux qu’un vrai subordonné recevrait — et les exécutent seules, en appliquant des modèles de comportement tirés de la doctrine.</p>
<p>Conséquences pratiques :</p>
<ul>
<li><strong>Peu d’opérateurs.</strong> Un petit groupe anime une division, là où une simulation de niveau entité exigerait une salle pleine.</li>
<li><strong>Des comptes rendus réalistes.</strong> Les unités rendent compte comme le feraient des subordonnés, ce qui alimente le poste de commandement entraîné.</li>
<li><strong>Un bon couplage au C2.</strong> Parce que les unités comprennent des ordres de haut niveau, la traduction d’un ordre opérationnel en tâches simulées est courte — exactement ce que vise C2SIM (module 6).</li>
<li><strong>Adaptation doctrinale.</strong> Les comportements sont décrits dans des modèles modifiables; adapter la simulation à la doctrine d’une armée est un travail de paramétrage et de modélisation, pas une réécriture.</li>
</ul>
<p>SWORD couvre aussi des scénarios non conventionnels : stabilisation, aide en cas de catastrophe, populations, organisations civiles. L’éditeur en propose une déclinaison pour l’analyse, capable de rejouer un scénario un grand nombre de fois.</p>
<h4>Référence à connaître</h4>
<p>SWORD est le cœur de <strong>SOULT</strong>, le système de simulation de l’armée de terre française pour l’entraînement des postes de commandement. SOULT a remplacé <strong>SCIPIO</strong>, que Thales avait réalisé avec MASA : le lien entre Thales et MASA est donc ancien. D’autres armées emploient SWORD; vérifie la liste à jour auprès de l’éditeur avant de la citer.</p>`},
{t:'Choisir le bon niveau, et connaître les voisins', h:`
<h4>Entité ou agrégé : la question à poser</h4>
<p>La bonne question n’est pas « quel outil est le meilleur? » mais <strong>« qui est l’audience, et quelles décisions doit-elle prendre? »</strong></p>
<div class="tw"><table><thead><tr><th>Besoin</th><th>Niveau adapté</th><th>Pourquoi</th></tr></thead><tbody>
<tr><td>Entraîner un état-major de brigade à planifier et à conduire</td><td>agrégé</td><td>l’audience décide au niveau des bataillons; le détail des véhicules est du bruit et coûte des opérateurs</td></tr>
<tr><td>Évaluer un nouveau capteur sur un véhicule</td><td>entité</td><td>le phénomène étudié se joue à l’échelle de la plateforme</td></tr>
<tr><td>Stimuler un système de C2 avec des pistes pour le tester</td><td>entité, ou agrégé avec désagrégation</td><td>le système attend des positions de plateformes ou d’unités selon son échelon</td></tr>
<tr><td>Comparer deux structures de force sur une campagne</td><td>agrégé, exécutions multiples</td><td>il faut des centaines de répétitions rapides</td></tr>
</tbody></table></div>
<p>Dans une architecture mixte, une simulation agrégée fournit le contexte large pendant qu’une simulation de niveau entité détaille une zone d’intérêt : les deux se parlent en HLA, typiquement avec la NETN FOM pour le transfert de responsabilité.</p>
<h4>Les autres noms que tu croiseras</h4>
<div class="tw"><table><thead><tr><th>Simulation</th><th>À savoir</th></tr></thead><tbody>
<tr><td><strong>JTLS-GO</strong></td><td>simulation interarmées de théâtre, agrégée; simulation principale des grands exercices du Centre de guerre interarmées de l’OTAN</td></tr>
<tr><td><strong>JCATS</strong></td><td>simulation interarmées de niveau entité du laboratoire Lawrence Livermore, très répandue dans les centres de simulation alliés</td></tr>
<tr><td><strong>OneSAF</strong></td><td>forces semi-automatisées de l’armée américaine, de niveau entité</td></tr>
<tr><td><strong>VBS</strong> (Bohemia Interactive Simulations)</td><td>simulation virtuelle tactique en 3D, de type « jeu sérieux »</td></tr>
</tbody></table></div>
<p>Au Canada, le Centre de simulation de l’Armée canadienne (Kingston) soutient les exercices de postes de commandement; des sources secondaires y mentionnent JCATS. Du côté canadien, note aussi que Presagis (Montréal), éditeur de l’outil STAGE, a cessé ses activités : STAGE n’est plus offert comme produit autonome.</p>`},
{t:'Préparer et conduire un scénario de simulation', h:`
<p>Quel que soit l’outil, le travail suit les mêmes étapes. Les connaître te permet de parler à la fois aux opérationnels et aux intégrateurs.</p>
<ol>
<li><strong>Partir de l’objectif.</strong> Quelles décisions l’audience doit-elle prendre? Quelles données l’analyse exige-t-elle? (Étapes 1 et 2 du DSEEP.)</li>
<li><strong>Terrain.</strong> Choisir ou produire la base de données; vérifier la <em>corrélation</em> entre tous les systèmes (simulation, visualisation, système de C2) : même géoréférencement, mêmes routes, mêmes ponts.</li>
<li><strong>Ordre de bataille.</strong> Créer les forces de chaque camp : organisation, équipement, dotations, liens de commandement. C’est l’étape la plus longue; on l’importe quand c’est possible (C2SIM).</li>
<li><strong>Comportements et règles.</strong> Régler la doctrine de chaque camp, les règles d’engagement, les postures; préparer les plans de l’adversaire.</li>
<li><strong>Situation initiale.</strong> Positions, états, mesures de contrôle, météo, heure de départ.</li>
<li><strong>Essais.</strong> Faire tourner le scénario seul, puis en fédération; vérifier que les événements prévus se produisent bien et que les données arrivent dans le système de C2.</li>
<li><strong>Exécution.</strong> Animer : les opérateurs traduisent les ordres de l’audience, jouent les subordonnés et les voisins, et rendent compte. La cellule de contrôle ajuste le rythme, peut sauvegarder, revenir en arrière ou rejouer.</li>
<li><strong>Exploitation.</strong> Extraire les journaux, calculer les mesures prévues, préparer la revue après action.</li>
</ol>
<div class="note"><strong>La compétence rare.</strong> Savoir cliquer dans l’outil s’apprend en quelques semaines. Ce que l’offre cherche — et paie — c’est de savoir traduire un besoin opérationnel en scénario, en comportements et en mesures. C’est pourquoi elle demande cinq ans d’expérience militaire ou équivalente plutôt qu’une certification d’outil.</div>`}
],
retenir:[
 'MAK et MASA sont des éditeurs; VR-Forces et SWORD sont une déduction — le dire ainsi en entrevue.',
 'MAK : VR-Forces (forces générées), VR-Link (bibliothèque HLA/DIS), MAK RTI, VR-Vantage (3D), VR-Engage (joueur), Data Logger (enregistrement), VR-Exchange (passerelle).',
 'SWORD : simulation agrégée à unités autonomes selon la doctrine; peu d’opérateurs; bon couplage au C2; cœur de SOULT, qui a remplacé SCIPIO (Thales et MASA).',
 'Le niveau de simulation se choisit d’après l’audience et les décisions à entraîner.',
 'JTLS-GO (théâtre, OTAN), JCATS (entité, interarmées), OneSAF (entité, armée américaine), VBS (virtuel 3D).',
 'Préparation : objectif, terrain corrélé, ordre de bataille, comportements, situation initiale, essais, exécution, exploitation.'
],
sources:[
 'MAK Technologies (ST Engineering), documentation publique de MAK ONE : VR-Forces, VR-Link, MAK RTI, VR-Vantage, VR-Engage, Data Logger, VR-Exchange, WebLVC Server.',
 'MASA Group, documentation publique de SWORD.',
 'Ministère des Armées (France), programme SOULT; historique du programme SCIPIO.',
 'OTAN, Joint Warfare Centre, présentations publiques sur l’emploi de JTLS-GO.',
 'Lawrence Livermore National Laboratory, fiche publique de JCATS.',
 'Offre Thales R0342412 (texte récupéré le 2 décembre 2026).'
],
gloss:{
 'VR-Forces':'Simulation de forces générées par ordinateur de MAK (niveau entité et agrégé).',
 'VR-Link':'Bibliothèque de MAK pour connecter une application à HLA et DIS.',
 'SWORD':'Simulation constructive agrégée de MASA, à unités autonomes selon la doctrine.',
 'SOULT':'Système de simulation de l’armée de terre française pour l’entraînement des postes de commandement, fondé sur SWORD.',
 'SCIPIO':'Système antérieur à SOULT, réalisé par Thales avec MASA.',
 'JTLS-GO':'Joint Theater Level Simulation — Global Operations; simulation de théâtre agrégée.',
 'JCATS':'Joint Conflict and Tactical Simulation; simulation interarmées de niveau entité.',
 'OneSAF':'One Semi-Automated Forces; simulation de niveau entité de l’armée américaine.',
 'VBS':'Virtual Battlespace; simulation virtuelle tactique de Bohemia Interactive Simulations.',
 'Ordre de bataille':'Organisation, équipement et liens de commandement des forces d’un camp.',
 'Corrélation de terrain':'Cohérence de la représentation du terrain entre tous les systèmes d’une fédération.'
},
q:[
{t:'u', q:'Que dit exactement l’offre de Thales à propos des outils de simulation?', ok:'Elle mentionne des systèmes « tels que MAK et MASA », sans nommer de produits', ko:['Elle exige une certification VR-Forces','Elle nomme SWORD et JTLS-GO','Elle exige la maîtrise de la programmation de la MAK RTI'], e:'MAK et MASA sont des éditeurs. VR-Forces et SWORD sont une déduction raisonnable à présenter comme telle.'},
{t:'u', q:'Quel produit de MAK sert de bibliothèque pour rendre une application compatible HLA et DIS?', ok:'VR-Link', ko:['VR-Vantage','VR-Engage','MAK Data Logger'], e:'VR-Link est la bibliothèque de développement. VR-Vantage visualise, VR-Engage est le poste de joueur, le Data Logger enregistre.'},
{t:'u', q:'Après un exercice, tu dois rejouer la séquence exacte des événements échangés sur le réseau de simulation pour la revue après action. Quel produit de la gamme MAK remplit ce rôle?', ok:'MAK Data Logger', ko:['VR-Exchange','MAK RTI','VR-Forces'], e:'Le Data Logger enregistre et relit le trafic de simulation. VR-Exchange est une passerelle; la RTI achemine en direct.'},
{t:'u', q:'Quel est l’argument central de MASA SWORD?', ok:'Des unités agrégées qui exécutent seules des ordres de niveau opérationnel selon des modèles de comportement doctrinaux', ko:['Un rendu 3D photoréaliste à la première personne','Une bibliothèque de protocoles réseau pour développeurs','Une modélisation physique détaillée de chaque véhicule'], e:'L’autonomie doctrinale des unités est ce qui réduit le nombre d’opérateurs et facilite le couplage au C2.'},
{t:'m', q:'Quelles conséquences pratiques découlent de l’autonomie des unités dans une simulation comme SWORD?', ok:['Moins d’opérateurs pour animer une grande formation','Des comptes rendus proches de ceux de vrais subordonnés','Une traduction plus courte entre un ordre opérationnel et son exécution simulée'], ko:['Une représentation de chaque soldat et de chaque véhicule','L’impossibilité d’adapter les comportements à une autre doctrine','L’absence de besoin de préparer un ordre de bataille'], e:'L’autonomie ne supprime pas la préparation du scénario, et les comportements sont précisément paramétrables.'},
{t:'u', q:'Quel lien historique unit Thales, MASA et l’armée de terre française?', ok:'SOULT, fondé sur SWORD, a remplacé SCIPIO, que Thales avait réalisé avec MASA', ko:['Thales a racheté MASA en 2020','SWORD est un produit de Thales distribué par MASA','SCIPIO a remplacé SOULT en 2023'], e:'SCIPIO (Thales avec MASA) a précédé SOULT (fondé sur SWORD) pour l’entraînement des postes de commandement.'},
{t:'u', q:'Tu dois entraîner un état-major de division pendant cinq jours avec six opérateurs. Quelle approche recommandes-tu?', ok:'Une simulation agrégée à unités autonomes, de type SWORD', ko:['Une simulation de niveau entité où chaque véhicule reçoit ses tâches d’un opérateur','Un réseau de postes à la première personne','Aucune simulation : seul un exercice réel convient à ce niveau'], e:'L’audience décide au niveau des brigades et des bataillons; avec six opérateurs, seule une simulation agrégée et autonome tient la charge.'},
{t:'u', q:'Tu dois évaluer l’apport d’un nouveau capteur monté sur un véhicule de reconnaissance. Quel niveau de simulation convient?', ok:'Le niveau entité, où la plateforme et son capteur sont modélisés individuellement', ko:['Le niveau agrégé de théâtre','Un jeu de guerre de type séminaire uniquement','Le niveau agrégé, car il est plus rapide'], e:'Le phénomène étudié se joue à l’échelle de la plateforme : il faut la représenter explicitement.'},
{t:'u', q:'Quelle simulation est la simulation principale des grands exercices du Centre de guerre interarmées de l’OTAN?', ok:'JTLS-GO', ko:['VBS','OneSAF','VR-Engage'], e:'JTLS-GO est une simulation interarmées de théâtre, agrégée, employée à Stavanger pour les exercices de postes de commandement de haut niveau.'},
{t:'m', q:'Lesquelles sont des simulations de niveau entité?', ok:['JCATS','OneSAF','VR-Forces'], ko:['JTLS-GO','SWORD'], e:'JTLS-GO et SWORD sont agrégées. VR-Forces est principalement de niveau entité, même si elle sait agréger.'},
{t:'u', q:'Dans VR-Forces, comment décrit-on ce qu’une entité doit faire au fil du scénario?', ok:'Par des tâches (se déplacer, patrouiller, suivre) enchaînées dans des plans conditionnels', ko:['Par une FOM propre à chaque entité','Par un fichier d’énumérations SISO','Uniquement en pilotant l’entité à la main, en temps réel'], e:'Tâches et plans sont le mécanisme de base; on peut les enrichir par des scripts et des modèles ajoutés.'},
{t:'u', q:'Pendant les essais, une colonne simulée traverse une rivière là où le système de C2 de l’état-major n’affiche aucun pont. Quelle est la cause la plus probable?', ok:'Un défaut de corrélation de terrain entre la simulation et le système de C2', ko:['Un mauvais réglage du seuil de l’estime','Une erreur dans l’ordre de bataille','Une FOM incompatible'], e:'Les deux systèmes n’ont pas la même représentation du terrain. La corrélation se vérifie avant l’exercice.'},
{t:'o', q:'Remets dans l’ordre ces étapes de préparation d’un scénario de simulation.', o:['Préciser les décisions que l’audience doit prendre','Préparer et corréler le terrain','Bâtir l’ordre de bataille','Régler les comportements et la situation initiale','Tester seul, puis en fédération','Exécuter et animer'], e:'On part toujours de l’objectif. Le terrain précède l’ordre de bataille, puisqu’on y place les forces; les essais précèdent l’exécution.'},
{t:'u', q:'Quelle question est la plus déterminante pour choisir entre une simulation agrégée et une simulation de niveau entité?', ok:'Qui est l’audience, et quelles décisions doit-elle prendre?', ko:['Quel outil a la meilleure visualisation 3D?','Quel éditeur est le plus proche géographiquement?','Quelle simulation a le plus grand nombre d’entités au catalogue?'], e:'Le niveau de simulation découle de l’objectif, jamais des caractéristiques de l’outil.'},
{t:'u', q:'Que peut-on dire de l’outil STAGE et de son éditeur montréalais Presagis?', ok:'Presagis a cessé ses activités et STAGE n’est plus offert comme produit autonome', ko:['STAGE est l’outil exigé par l’offre de Thales','Presagis a racheté MAK en 2025','STAGE est devenu la simulation officielle de l’OTAN'], e:'C’est un fait utile pour montrer que tu connais l’écosystème canadien et son actualité.'},
{t:'u', q:'Dans une architecture mixte, une simulation agrégée couvre tout le théâtre et une simulation de niveau entité détaille une zone d’intérêt. Quel mécanisme HLA et quelle FOM soutiennent le passage d’une unité de l’une à l’autre?', ok:'La gestion de la propriété, avec le module de transfert de responsabilité de modélisation de la NETN FOM', ko:['L’estime de DIS, avec la RPR FOM seule','La gestion de la distribution des données, avec CIGI','Le protocole WebLVC, avec CDB'], e:'NETN fournit le module de transfert de responsabilité de modélisation, qui s’appuie sur la gestion de la propriété de HLA.'}
]
});
