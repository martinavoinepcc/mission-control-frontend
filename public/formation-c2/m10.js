FC2.mod({
id:'m10',
titre:'Conception d’exercices et de scénarios',
requis:'Atout — expérimentation opérationnelle; soutien aux exercices et aux démonstrations',
duree:'environ 100 min',
objectifs:[
 'distinguer les types d’exercices (sur table, de poste de commandement, réel, assisté par ordinateur);',
 'nommer les rôles d’un exercice de l’OTAN et les étapes de son cycle;',
 'bâtir une liste d’événements : trame, événement, incident, intrant;',
 'rédiger un intrant relié à un objectif d’entraînement, avec l’action attendue;',
 'expliquer ce qu’apporte un outil comme EASE et le reproduire dans l’atelier « Wargame ».'
],
sections:[
{t:'Les types d’exercices', h:`
<div class="tw"><table><thead><tr><th>Sigle</th><th>Type</th><th>Ce qui est réel</th><th>Usage</th></tr></thead><tbody>
<tr><td><strong>TTX</strong></td><td>exercice sur table</td><td>les participants, autour d’une table; rien n’est déployé</td><td>discuter des plans, des rôles, des procédures; coût minimal</td></tr>
<tr><td><strong>CPX</strong></td><td>exercice de poste de commandement</td><td>l’état-major et ses systèmes; les unités subordonnées sont simulées</td><td>entraîner la planification, la conduite, le rythme de bataille</td></tr>
<tr><td><strong>CAX</strong></td><td>exercice assisté par ordinateur</td><td>comme un CPX, les forces étant jouées par une simulation constructive</td><td>grande échelle, peu de troupes</td></tr>
<tr><td><strong>FTX / LIVEX</strong></td><td>exercice sur le terrain; exercice réel</td><td>les troupes et le matériel</td><td>entraîner l’exécution; coûteux</td></tr>
</tbody></table></div>
<p>Dans le monde civil de la gestion des urgences, le programme américain HSEEP distingue les exercices <strong>fondés sur la discussion</strong> (séminaire, atelier, exercice sur table, jeu) des exercices <strong>fondés sur les opérations</strong> (entraînement ciblé, exercice fonctionnel, exercice à grand déploiement). La logique est la même : on commence par discuter, on finit par déployer.</p>
<p>Exercice, wargame et expérience se ressemblent en surface et diffèrent par le but : l’exercice <strong>entraîne une audience</strong> à des objectifs connus; le wargame <strong>explore des décisions</strong>; l’expérience <strong>teste une hypothèse</strong>. Mélanger les buts dans un même événement est possible, mais l’un des trois en souffre toujours — en général l’expérience, parce que l’entraînement a priorité.</p>`},
{t:'Les rôles et le cycle d’un exercice', h:`
<h4>Les rôles (terminologie de l’OTAN)</h4>
<div class="tw"><table><thead><tr><th>Sigle</th><th>Rôle</th></tr></thead><tbody>
<tr><td><strong>OSE</strong></td><td>l’officier qui programme l’exercice : il en fixe le but, les objectifs et les ressources</td></tr>
<tr><td><strong>OCE</strong></td><td>l’officier qui conduit l’exercice : il est responsable de sa planification et de son exécution</td></tr>
<tr><td><strong>ODE</strong></td><td>l’officier qui dirige l’exercice : il soutient l’OCE et commande le contrôle de l’exercice</td></tr>
<tr><td><strong>Audience d’entraînement</strong></td><td>ceux qui sont entraînés — tout le reste existe pour eux</td></tr>
<tr><td><strong>EXCON</strong></td><td>le contrôle de l’exercice : direction, scénario, simulation, cellules de réponse</td></tr>
<tr><td><strong>HICON / LOCON</strong></td><td>cellules qui jouent l’échelon supérieur et les échelons subordonnés de l’audience</td></tr>
<tr><td><strong>Cellules de réponse</strong></td><td>jouent les voisins, les subordonnés, les organisations civiles, les médias</td></tr>
<tr><td><strong>Observateurs-instructeurs, évaluateurs</strong></td><td>observent l’audience, la conseillent, recueillent les données</td></tr>
</tbody></table></div>
<p>Règle d’or : <strong>l’audience ne doit pas voir l’EXCON</strong>. Elle interagit avec HICON, LOCON et les cellules de réponse comme si c’étaient de vrais interlocuteurs.</p>
<h4>Le cycle</h4>
<p>La directive de l’OTAN sur l’entraînement collectif et les exercices (Bi-SC 075-003, édition de 2023) organise un exercice en étapes : <strong>0 – lancement</strong>, <strong>1 – spécification</strong> (but, objectifs, cadre), <strong>2 – planification</strong> et élaboration des produits (scénario, liste d’événements, plan de contrôle), <strong>3 – conduite opérationnelle</strong>, puis l’<strong>analyse et le compte rendu</strong>, qui ferment la boucle des enseignements.</p>
<p>La planification est jalonnée de conférences (initiale, principale, finale) et, pour le scénario, d’ateliers d’écriture de la liste d’événements.</p>
<h4>Objectifs d’entraînement</h4>
<p>Tout part d’eux. Un objectif d’entraînement s’écrit en trois parties : la <strong>tâche</strong> (ce que l’audience doit faire), les <strong>conditions</strong> (dans quelle situation, avec quels moyens) et la <strong>norme</strong> (le niveau de réussite attendu). Sans norme, on ne peut pas évaluer.</p>`},
{t:'Le scénario', h:`
<p>Le scénario est le monde fictif dans lequel l’audience travaille. Il a deux couches :</p>
<ul>
<li><strong>Le cadre</strong> (<em>setting</em>) — géographie, pays, histoire, acteurs, forces en présence. Stable, réutilisable d’un exercice à l’autre.</li>
<li><strong>La situation et son déroulement</strong> — la crise, l’état initial au début de l’exercice, et ce qui va arriver : c’est la liste d’événements.</li>
</ul>
<h4>Décrire un environnement : PMESII-PT et ASCOPE</h4>
<p><strong>PMESII-PT</strong> : politique, militaire, économique, social, information, infrastructure, environnement physique, temps. <strong>ASCOPE</strong> décrit la dimension civile : zones (<em>areas</em>), structures, capacités, organisations, personnes, événements. On croise souvent les deux dans une matrice.</p>
<h4>Les entités</h4>
<p>Un scénario crédible repose sur des <strong>entités</strong> cohérentes : personnes, lieux, organisations, équipements, avec leurs attributs et leurs <strong>relations</strong> (qui dirige quoi, qui finance qui, qui fréquente quel lieu). C’est ce réseau que les analystes du renseignement doivent reconstituer à partir des intrants : il doit donc exister avant qu’on écrive le premier intrant.</p>
<h4>Cadres prêts à l’emploi</h4>
<p>Le cadre <strong>DATE</strong> (<em>Decisive Action Training Environment</em>), produit par le G-2 du TRADOC américain et publié sur le portail ODIN, fournit des pays fictifs entièrement documentés, avec leurs forces et leurs acteurs. Il est largement repris par les alliés, ce qui permet de partager des scénarios.</p>
<div class="note"><strong>Vérité terrain et vérité perçue, encore.</strong> Le concepteur connaît toute l’histoire (la vérité terrain du scénario). L’audience ne doit en recevoir que des fragments, par les canaux qu’elle aurait réellement — et certains fragments doivent être incomplets, tardifs ou contradictoires, comme dans la réalité.</div>`},
{t:'La liste d’événements et les intrants', h:`
<p>La liste d’événements est le script que l’EXCON déroule pour amener l’audience à travailler ses objectifs. L’OTAN parle de <strong>MEL/MIL</strong> (liste principale des événements et des incidents); les Américains et le monde civil, de <strong>MSEL</strong> (liste principale des événements du scénario). L’OTAN la gère avec l’outil JEMM.</p>
<h4>La hiérarchie</h4>
<div class="tw"><table><thead><tr><th>Niveau</th><th>Définition</th><th>Exemple</th></tr></thead><tbody>
<tr><td><strong>Trame</strong> (<em>storyline</em>)</td><td>un fil narratif relié à un ou plusieurs objectifs d’entraînement</td><td>« Dégradation de la sécurité le long de l’axe nord »</td></tr>
<tr><td><strong>Événement</strong></td><td>une situation majeure qui exige une réponse de l’audience</td><td>« Fermeture du pont principal »</td></tr>
<tr><td><strong>Incident</strong></td><td>un fait précis au sein de l’événement</td><td>« Un convoi logistique est immobilisé au nord du pont »</td></tr>
<tr><td><strong>Intrant</strong> (<em>inject</em>)</td><td>le message concret remis à l’audience, par un canal, à une heure</td><td>compte rendu radio du chef de convoi à 14 h 20</td></tr>
</tbody></table></div>
<h4>La fiche d’un intrant</h4>
<ul>
<li><strong>Heure</strong> de diffusion (ou condition de déclenchement);</li>
<li><strong>De</strong> (la source simulée) et <strong>à</strong> (le destinataire dans l’audience);</li>
<li><strong>Canal</strong> : message formaté, courriel, radio, rapport de renseignement, média, appel;</li>
<li><strong>Contenu</strong> exact;</li>
<li><strong>Objectif d’entraînement</strong> servi;</li>
<li><strong>Action attendue</strong> de l’audience — ce que l’évaluateur va chercher à observer;</li>
<li><strong>État</strong> : brouillon, approuvé, diffusé, observé.</li>
</ul>
<p>Un intrant sans objectif ni action attendue est du bruit. À l’inverse, un peu de bruit délibéré est légitime — à condition qu’il serve un objectif (« trier l’information »).</p>
<h4>Scripté ou dynamique</h4>
<p>Les intrants <strong>scriptés</strong> sont écrits d’avance. Les intrants <strong>dynamiques</strong> sont rédigés pendant l’exercice en réaction aux décisions de l’audience. Les intrants <strong>conditionnels</strong> sont écrits d’avance mais ne partent que si une condition est remplie — par exemple quand la simulation signale qu’un capteur a détecté une unité. C’est ce couplage entre simulation et liste d’événements qui garde l’histoire cohérente avec ce que l’audience voit dans son système de C2.</p>`},
{t:'Suivre, évaluer, et les outils', h:`
<h4>Pendant l’exercice</h4>
<p>L’EXCON doit savoir à chaque instant : quels intrants sont partis, lesquels ont été reçus et compris, <strong>ce que l’audience sait à ce stade</strong> et ce qu’elle ignore encore. C’est ce suivi qui permet d’ajuster : retenir un intrant si l’audience est débordée, en ajouter un si elle a manqué un indice essentiel.</p>
<h4>Évaluer</h4>
<p>L’évaluation rattache des <strong>observations</strong> aux objectifs d’entraînement. Plusieurs évaluateurs observent en parallèle; chacun note ce qu’il a vu, quand, et sa cote. Une échelle courante, issue du programme HSEEP :</p>
<div class="tw"><table><thead><tr><th>Cote</th><th>Signification</th></tr></thead><tbody>
<tr><td><strong>P</strong></td><td>exécuté sans difficulté</td></tr>
<tr><td><strong>S</strong></td><td>exécuté avec quelques difficultés</td></tr>
<tr><td><strong>M</strong></td><td>exécuté avec des difficultés majeures</td></tr>
<tr><td><strong>U</strong></td><td>non exécuté</td></tr>
</tbody></table></div>
<p>La <strong>revue après action</strong> confronte ce qui était prévu, ce qui s’est passé, pourquoi, et ce qu’il faut maintenir ou corriger. Un enseignement n’est d’abord qu’<strong>identifié</strong>; il n’est <strong>retenu</strong> (appris) que lorsqu’une action corrective a été mise en œuvre et vérifiée.</p>
<h4>EASE, de H2 Analytics</h4>
<p>H2 Analytics, entreprise canadienne, offre EASE (<em>Exercise Architect Suite</em>), un outil de conception d’exercices centré sur le renseignement. Ses cinq fonctions annoncées :</p>
<ol>
<li><strong>Créer</strong> des entités (personnes, lieux, objets) à partir de gabarits, et les relier dynamiquement aux intrants;</li>
<li><strong>Générer</strong> des intrants de renseignement : rapports sur gabarits et jeux de données de capteurs synthétiques;</li>
<li><strong>Intégrer</strong> des simulations : déclencher un intrant quand un capteur simulé détecte quelque chose;</li>
<li><strong>Suivre</strong> : liste d’événements collaborative, ce que l’audience sait, liens entre entités et intrants;</li>
<li><strong>Évaluer</strong> : observations de plusieurs évaluateurs rattachées aux objectifs, rapports exportables.</li>
</ol>
<div class="note"><strong>À toi de jouer.</strong> L’atelier « Wargame » de Mission Control reprend ces cinq fonctions. Après ce module, ouvre l’exercice de démonstration, puis construis le tien : trois objectifs, une dizaine d’entités reliées, deux trames, quinze intrants dont trois conditionnels, et une évaluation.</div>`}
],
retenir:[
 'TTX (sur table), CPX (poste de commandement), CAX (assisté par ordinateur), FTX / LIVEX (terrain, réel).',
 'OSE programme, OCE conduit, ODE dirige; l’audience d’entraînement est la raison d’être de l’exercice et ne voit pas l’EXCON.',
 'Objectif d’entraînement = tâche, conditions, norme.',
 'Trame → événement → incident → intrant. Chaque intrant a une heure, un canal, un objectif et une action attendue.',
 'Intrants scriptés, dynamiques ou conditionnels (déclenchés par la simulation).',
 'Un enseignement est identifié, puis retenu seulement après action corrective vérifiée.'
],
sources:[
 'OTAN, Bi-SC Collective Training and Exercise Directive 075-003 (édition de 2023).',
 'US Department of Homeland Security, Homeland Security Exercise and Evaluation Program (HSEEP) Doctrine (2020).',
 'US Army TRADOC G-2, Decisive Action Training Environment (DATE), portail ODIN.',
 'OTAN, Joint Exercise Management Module (JEMM), documentation publique.',
 'H2 Analytics, description publique d’EASE (h2analytics.ca), consultée le 2 décembre 2026.',
 'OTAN, Bi-SC Directive 080-006 Lessons Learned.'
],
gloss:{
 'TTX':'Tabletop exercise — exercice sur table.',
 'CPX':'Command post exercise — exercice de poste de commandement.',
 'CAX':'Computer-assisted exercise — exercice assisté par ordinateur.',
 'FTX / LIVEX':'Exercice sur le terrain; exercice réel.',
 'OSE':'Officer Scheduling the Exercise — fixe le but, les objectifs et les ressources.',
 'OCE':'Officer Conducting the Exercise — responsable de la planification et de l’exécution.',
 'ODE':'Officer Directing the Exercise — commande le contrôle de l’exercice.',
 'EXCON':'Contrôle de l’exercice.',
 'HICON / LOCON':'Cellules jouant l’échelon supérieur et les subordonnés de l’audience.',
 'MEL/MIL':'Main Events List / Main Incidents List — liste d’événements de l’OTAN.',
 'MSEL':'Master Scenario Events List — équivalent américain et civil.',
 'Intrant':'Inject — message concret remis à l’audience par un canal à une heure donnée.',
 'JEMM':'Joint Exercise Management Module — outil de l’OTAN pour gérer la liste d’événements.',
 'DATE':'Decisive Action Training Environment — cadre de scénario du TRADOC.',
 'ASCOPE':'Areas, Structures, Capabilities, Organizations, People, Events.',
 'HSEEP':'Homeland Security Exercise and Evaluation Program.',
 'EASE':'Exercise Architect Suite — outil de conception d’exercices de H2 Analytics.',
 'Revue après action':'Analyse structurée de ce qui était prévu, de ce qui s’est passé et de ce qu’il faut corriger.'
},
q:[
{t:'u', q:'Un état-major de brigade travaille dans son vrai poste de commandement, avec ses vrais systèmes; ses bataillons sont joués par une simulation constructive. De quel type d’exercice s’agit-il?', ok:'Un exercice de poste de commandement assisté par ordinateur (CPX / CAX)', ko:['Un exercice sur table (TTX)','Un exercice réel (LIVEX)','Un exercice sur le terrain (FTX)'], e:'L’état-major est réel, les forces sont simulées : c’est un CPX, et un CAX puisque la simulation joue les forces.'},
{t:'u', q:'Dans un exercice de l’OTAN, qui fixe le but, les objectifs et les ressources?', ok:'L’OSE, l’officier qui programme l’exercice', ko:['L’OCE, l’officier qui conduit l’exercice','L’ODE, l’officier qui dirige l’exercice','Le chef de l’EXCON'], e:'L’OSE programme et fixe le cadre; l’OCE planifie et exécute; l’ODE dirige le contrôle de l’exercice.'},
{t:'m', q:'Quelles sont les trois parties d’un objectif d’entraînement?', ok:['La tâche','Les conditions','La norme'], ko:['Le budget','La cote de sécurité','Le nom de l’évaluateur'], e:'Tâche, conditions, norme. Sans norme, impossible d’évaluer.'},
{t:'o', q:'Classe ces éléments d’une liste d’événements du plus général au plus précis.', o:['Trame','Événement','Incident','Intrant'], e:'La trame porte un objectif; l’événement exige une réponse; l’incident est un fait précis; l’intrant est le message concret remis à l’audience.'},
{t:'u', q:'Un intrant de la liste n’est relié à aucun objectif d’entraînement et n’a pas d’action attendue. Que faut-il en faire?', ok:'Le rattacher à un objectif avec une action attendue, ou le retirer', ko:['Le diffuser quand même, pour le réalisme','L’envoyer à toutes les cellules, par précaution','Le garder en réserve pour la revue après action'], e:'Un intrant sans objectif est du bruit. Le bruit délibéré est possible, mais il sert alors un objectif précis (trier l’information).'},
{t:'u', q:'Un intrant est rédigé d’avance mais ne doit partir que lorsque la simulation signale qu’un drone simulé a détecté le convoi adverse. De quel type d’intrant s’agit-il?', ok:'Conditionnel', ko:['Scripté à heure fixe','Dynamique','De contingence manuelle'], e:'Écrit d’avance, déclenché par une condition. Un intrant dynamique est rédigé pendant l’exercice en réaction à l’audience.'},
{t:'u', q:'Pourquoi coupler les intrants de renseignement aux détections de la simulation?', ok:'Pour que l’histoire racontée par les intrants reste cohérente avec ce que l’audience voit dans son système de C2', ko:['Pour supprimer le besoin d’évaluateurs','Pour accélérer la simulation','Pour que l’audience reçoive la vérité terrain complète'], e:'Si un rapport annonce un convoi que la simulation n’a pas encore fait partir, l’audience perd confiance dans l’exercice.'},
{t:'u', q:'Qu’est-ce que la règle « l’audience ne doit pas voir l’EXCON » implique?', ok:'L’audience interagit avec HICON, LOCON et les cellules de réponse comme avec de vrais interlocuteurs, sans voir la mécanique de l’exercice', ko:['L’EXCON travaille dans un autre pays','L’audience n’a pas le droit de communiquer avec l’extérieur','Les évaluateurs doivent rester anonymes'], e:'Les cellules jouent les supérieurs, subordonnés et voisins; le contrôle reste en coulisse.'},
{t:'u', q:'Que décrit la grille ASCOPE?', ok:'La dimension civile d’un environnement : zones, structures, capacités, organisations, personnes, événements', ko:['Les étapes d’un exercice','Les six fonctions d’un état-major','Les types d’intrants'], e:'ASCOPE complète PMESII-PT, avec laquelle on la croise souvent.'},
{t:'u', q:'Qu’est-ce que le cadre DATE?', ok:'Un environnement de scénario fictif et documenté, produit par le G-2 du TRADOC et publié sur le portail ODIN', ko:['Un outil de l’OTAN pour gérer la liste d’événements','Une norme de la SISO pour l’échange d’intrants','Le calendrier des exercices de l’Alliance'], e:'DATE fournit des pays fictifs avec forces et acteurs. L’outil de gestion de liste d’événements de l’OTAN est JEMM.'},
{t:'u', q:'À la revue après action, on constate que l’état-major n’a pas diffusé un ordre fragmentaire à temps. L’observation est notée et une cause est trouvée. Où en est cet enseignement?', ok:'Il est identifié; il ne sera retenu qu’après une action corrective mise en œuvre et vérifiée', ko:['Il est retenu, puisqu’il figure au rapport','Il est clos','Il est validé par l’OSE'], e:'Identifier n’est pas apprendre. Beaucoup d’organisations « ré-identifient » les mêmes enseignements d’exercice en exercice.'},
{t:'u', q:'Sur l’échelle d’évaluation issue du HSEEP, que signifie la cote « M »?', ok:'Exécuté avec des difficultés majeures', ko:['Exécuté de façon moyenne','Maîtrisé','Manqué : non exécuté'], e:'P : sans difficulté; S : quelques difficultés; M : difficultés majeures; U : non exécuté.'},
{t:'m', q:'Lesquelles font partie des cinq fonctions annoncées d’EASE (H2 Analytics)?', ok:['Créer des entités à partir de gabarits','Générer des intrants de renseignement et des données de capteurs synthétiques','Intégrer des simulations pour déclencher des intrants','Suivre ce que l’audience sait','Évaluer par rapport aux objectifs'], ko:['Simuler le combat entre unités','Fournir une infrastructure d’exécution HLA'], e:'EASE est un outil de conception et de conduite d’exercices, pas une simulation de combat ni une RTI.'},
{t:'u', q:'Pourquoi le réseau d’entités et de relations doit-il exister avant la rédaction des intrants?', ok:'Parce que les intrants sont des fragments de ce réseau que les analystes doivent reconstituer : sans lui, les intrants se contredisent', ko:['Parce que l’outil l’exige pour des raisons techniques seulement','Parce que les entités sont diffusées à l’audience avant l’exercice','Parce que les évaluateurs en ont besoin pour la notation'], e:'La cohérence du scénario vient de la vérité terrain conçue d’avance; chaque intrant en révèle une partie.'},
{t:'u', q:'Un commanditaire veut, dans le même événement, entraîner un état-major et tester rigoureusement un nouvel outil. Quel risque dois-tu signaler?', ok:'Les deux buts se nuisent : l’entraînement a priorité, ce qui empêche de contrôler les conditions nécessaires à l’expérience', ko:['Aucun : les deux buts sont identiques','L’OTAN interdit de combiner entraînement et expérimentation','L’outil deviendra automatiquement accrédité'], e:'Un exercice vise des objectifs d’entraînement; une expérience exige du contrôle. On peut combiner, mais il faut dire lequel prime.'},
{t:'o', q:'Remets dans l’ordre les étapes d’un exercice selon la directive de l’OTAN de 2023.', o:['Lancement','Spécification','Planification et élaboration des produits','Conduite opérationnelle','Analyse et compte rendu'], e:'Étapes 0 à 3, suivies de l’analyse et du compte rendu qui ferment la boucle des enseignements.'},
{t:'u', q:'Pendant un exercice, l’EXCON constate que la cellule de renseignement de l’audience est débordée et a manqué un indice essentiel à la suite du scénario. Quelle est la meilleure réaction?', ok:'Retenir les intrants secondaires et réinjecter l’indice par un autre canal crédible', ko:['Poursuivre la liste telle quelle : elle est approuvée','Arrêter l’exercice','Remettre à l’audience la vérité terrain'], e:'La liste d’événements est un outil au service des objectifs; le suivi de ce que l’audience sait sert précisément à l’ajuster.'}
]
});
