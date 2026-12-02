FC2.mod({
id:'m02',
titre:'Planification, conduite et synchronisation des opérations',
requis:'Exigé — planification, conduite et synchronisation des opérations',
duree:'environ 110 min',
objectifs:[
 'nommer et ordonner les étapes des principaux processus de planification (OTAN, Canada, États-Unis);',
 'manier les concepts de la conception opérationnelle : état final, centre de gravité, conditions décisives, lignes d’opération, point culminant;',
 'évaluer un plan d’action avec les critères reconnus et expliquer le rôle du jeu de guerre dans la planification;',
 'lire un ordre d’opération en cinq paragraphes et une matrice de synchronisation;',
 'expliquer ce que la transition canadienne vers la doctrine de l’OTAN change concrètement.'
],
sections:[
{t:'Pourquoi un processus, et lequel', h:`
<p>Planifier, c’est transformer une intention en actions coordonnées dans le temps et l’espace. Un processus formel sert à trois choses : ne rien oublier sous pression, permettre à un état-major de plusieurs dizaines de personnes de travailler en parallèle, et produire des documents que les subordonnés et les alliés savent lire.</p>
<div class="tw"><table><thead><tr><th>Processus</th><th>Niveau</th><th>Étapes</th></tr></thead><tbody>
<tr><td><strong>COPD de l’OTAN</strong> (directive de planification globale des opérations), niveau opératif</td><td>stratégique et opératif</td><td>1. Connaissance initiale de la situation · 2. Appréciation opérative de l’environnement stratégique · 3. Estimation opérative (3a analyse de la mission, 3b élaboration des plans d’action) · 4. Élaboration du plan (4a CONOPS, 4b OPLAN) · 5. Exécution · 6. Transition</td></tr>
<tr><td><strong>PPO des Forces canadiennes</strong> (CFJP 5.0, modificatif 2, 2008)</td><td>opératif et tactique</td><td>1. Initiation · 2. Orientation · 3. Élaboration des plans d’action · 4. Élaboration du plan · 5. Révision du plan</td></tr>
<tr><td><strong>JPP américain</strong> (JP 5-0)</td><td>interarmées</td><td>1. Initiation · 2. Analyse de la mission · 3. Élaboration des plans d’action · 4. Analyse des plans d’action et jeu de guerre · 5. Comparaison · 6. Approbation · 7. Élaboration du plan ou de l’ordre</td></tr>
<tr><td><strong>MDMP américain</strong> (FM 5-0)</td><td>tactique terrestre</td><td>1. Réception de la mission · 2. Analyse de la mission · 3. Élaboration des plans d’action · 4. Analyse (jeu de guerre) · 5. Comparaison · 6. Approbation · 7. Production des ordres, diffusion et transition</td></tr>
</tbody></table></div>
<p>Tous suivent la même logique : <strong>comprendre le problème → imaginer des solutions → les éprouver → choisir → ordonner → réviser</strong>.</p>
<div class="note warn"><strong>Au Canada, aujourd’hui.</strong> Le PPO (PIFC 5.0, 2008) est toujours le processus qu’applique le programme de commandement et d’état-major interarmées du Collège des Forces canadiennes. La doctrine de l’OTAN (AJP-5 au niveau opératif, APP-28 pour la planification tactique terrestre) sert de référence à côté de lui, et la tendance est à l’alignement sur l’OTAN. Aucune source officielle trouvée n’annonce toutefois le remplacement du PPO : ne l’affirme pas en entrevue.</div>`},
{t:'Comprendre le problème : analyse de la mission', h:`
<p>L’analyse de la mission répond à une question : <em>qu’est-ce qu’on me demande vraiment, et pourquoi?</em> Ses produits typiques :</p>
<ul>
<li><strong>Tâches</strong> : <em>assignées</em> (écrites dans l’ordre reçu), <em>implicites</em> (nécessaires mais non écrites), <em>essentielles</em> (celles qui définissent le succès et entrent dans l’énoncé de mission).</li>
<li><strong>Contraintes</strong> (ce qu’on doit faire) et <strong>restrictions</strong> (ce qu’on ne peut pas faire).</li>
<li><strong>Hypothèses</strong> : suppositions nécessaires pour continuer à planifier, à valider ou à remplacer par des faits.</li>
<li><strong>Énoncé de mission</strong> : qui, quoi, quand, où, pourquoi — jamais le comment.</li>
<li><strong>Besoins essentiels du commandant en information (CCIR)</strong> : les besoins prioritaires en renseignement (PIR, sur l’adversaire et l’environnement) et les besoins en information sur les forces amies (FFIR). Un CCIR est lié à une décision : si la réponse ne change aucune décision, ce n’est pas un CCIR.</li>
</ul>
<p>L’analyse de l’environnement utilise souvent la grille <strong>PMESII</strong> (politique, militaire, économique, social, information, infrastructure), parfois étendue en PMESII-PT (environnement physique, temps).</p>`},
{t:'La conception opérationnelle', h:`
<p>La conception opérationnelle est le vocabulaire qui structure une campagne.</p>
<div class="tw"><table><thead><tr><th>Concept</th><th>Définition de travail</th></tr></thead><tbody>
<tr><td><strong>État final</strong></td><td>situation qui doit exister à la fin de l’opération pour que l’objectif soit atteint</td></tr>
<tr><td><strong>Centre de gravité</strong></td><td>source principale de puissance qui donne à un acteur sa force, sa liberté d’action ou sa volonté de combattre</td></tr>
<tr><td><strong>Conditions décisives</strong> (ou points décisifs)</td><td>combinaison de circonstances et d’effets dont la réalisation donne un avantage marqué; on les place sur les lignes d’opération</td></tr>
<tr><td><strong>Lignes d’opération</strong></td><td>enchaînement logique de conditions décisives menant à l’état final</td></tr>
<tr><td><strong>Point culminant</strong></td><td>moment où une force ne peut plus poursuivre son action avec succès</td></tr>
<tr><td><strong>Phases, branches et suites</strong></td><td>phase : étape distincte; branche : option « et si? » à l’intérieur d’une phase; suite : opération qui découle du résultat de la précédente</td></tr>
</tbody></table></div>
<h4>Analyser un centre de gravité</h4>
<p>La méthode de Joe Strange décompose un centre de gravité en <strong>capacités critiques</strong> (ce qu’il permet de faire), <strong>besoins critiques</strong> (ce dont ces capacités dépendent) et <strong>vulnérabilités critiques</strong> (les besoins qui sont déficients ou exposés). On n’attaque presque jamais un centre de gravité de front : on vise ses vulnérabilités critiques.</p>`},
{t:'Élaborer, éprouver et comparer les plans d’action', h:`
<p>Un <strong>plan d’action</strong> (COA) est une solution possible. Il doit satisfaire cinq critères :</p>
<ul>
<li><strong>Adéquat</strong> : il accomplit la mission dans l’intention du commandant.</li>
<li><strong>Faisable</strong> : il est réalisable avec le temps, l’espace et les ressources disponibles.</li>
<li><strong>Acceptable</strong> : le gain justifie les coûts et les risques.</li>
<li><strong>Distinct</strong> (exclusif) : il diffère réellement des autres.</li>
<li><strong>Complet</strong> : il répond à qui, quoi, quand, où, pourquoi et comment.</li>
</ul>
<h4>Le jeu de guerre des plans d’action</h4>
<p>C’est l’étape où la simulation et le wargaming entrent directement dans la planification. On confronte chaque plan ami aux plans adverses les plus probable et les plus dangereux, selon le cycle <strong>action → réaction → contre-réaction</strong>. Trois méthodes classiques : par <em>bandes</em> (découpage du terrain en tranches), par <em>axe d’approche</em> (un axe à la fois, en profondeur), par <em>boîte</em> (une zone critique). Un jeu de guerre de planification ne dit pas qui gagne : il révèle les points de décision, les besoins de synchronisation, les risques et les branches à prévoir.</p>
<p>La <strong>comparaison</strong> se fait ensuite sur des critères choisis <em>avant</em> le jeu de guerre et pondérés par le commandant, souvent dans une matrice de décision. Attention au piège : une matrice chiffrée donne une illusion de précision; elle éclaire la décision, elle ne la prend pas.</p>`},
{t:'Ordonner, synchroniser, conduire, évaluer', h:`
<h4>Les ordres</h4>
<p>L’ordre d’opération suit cinq paragraphes normalisés au sein de l’OTAN : <strong>1. Situation · 2. Mission · 3. Exécution · 4. Soutien · 5. Commandement et transmissions</strong>. L’<em>ordre d’avertissement</em> lance la préparation avant que le plan soit fini; l’<em>ordre fragmentaire</em> modifie un ordre en vigueur sans le réécrire.</p>
<h4>Synchroniser</h4>
<p>La <strong>matrice de synchronisation</strong> croise le temps (ou les phases) en colonnes et les fonctions ou unités en lignes. Elle montre qui fait quoi, quand, et où se trouvent les <strong>points de décision</strong> du commandant. Chaque point de décision est relié à un CCIR et à une zone d’intérêt nommée où l’on attend de l’observer.</p>
<h4>Conduire et évaluer</h4>
<p>Pendant l’exécution, l’état-major compare en continu la situation au plan. L’<strong>évaluation</strong> répond à deux questions distinctes : <em>faisons-nous les choses correctement?</em> (mesures de performance, MOP) et <em>faisons-nous les bonnes choses?</em> (mesures d’efficacité, MOE). Le module 9 y revient en détail.</p>
<div class="note"><strong>Lien avec le poste.</strong> « Planification, conduite et synchronisation » : trois moments où un outil peut aider. Planification — produire et éprouver des plans d’action. Conduite — suivre l’écart entre plan et situation. Synchronisation — détecter les conflits entre fonctions dans le temps et l’espace.</div>`}
],
retenir:[
 'Tous les processus suivent la même logique : comprendre, imaginer, éprouver, choisir, ordonner, réviser.',
 'COPD : six phases; PPO canadien : cinq étapes; JPP et MDMP : sept étapes. Le PPO reste le processus enseigné au Canada; la doctrine de l’OTAN (AJP-5, APP-28) sert de référence.',
 'Un CCIR est toujours lié à une décision du commandant.',
 'Centre de gravité → capacités critiques → besoins critiques → vulnérabilités critiques.',
 'Critères d’un plan d’action : adéquat, faisable, acceptable, distinct, complet. Le jeu de guerre révèle les points de décision; il ne prédit pas le vainqueur.',
 'Ordre en cinq paragraphes : situation, mission, exécution, soutien, commandement et transmissions.'
],
sources:[
 'OTAN, AJP-5 Allied Joint Doctrine for the Planning of Operations, édition B (juin 2026); Comprehensive Operations Planning Directive (COPD) v3.',
 'MDN, PIFC 5.0 (CFJP 5.0), Le processus de planification opérationnelle des Forces canadiennes, modificatif 2 (2008).',
 'US Joint Chiefs of Staff, JP 5-0 Joint Planning; US Army, FM 5-0 Planning and Orders Production (2022).',
 'OTAN, APP-28 Tactical Planning for Land Forces.',
 'Strange, J., Centers of Gravity and Critical Vulnerabilities, Marine Corps University (1996).'
],
gloss:{
 'COPD':'Comprehensive Operations Planning Directive — directive de planification des opérations de l’OTAN.',
 'PPO':'Processus de planification opérationnelle des Forces canadiennes (cinq étapes).',
 'MDMP':'Military Decision-Making Process — processus tactique de l’armée américaine (sept étapes).',
 'JPP':'Joint Planning Process — processus interarmées américain (sept étapes).',
 'COA':'Course of action — plan d’action.',
 'CCIR':'Besoins essentiels du commandant en information; comprennent les PIR et les FFIR.',
 'PIR':'Besoins prioritaires en renseignement (adversaire, environnement).',
 'FFIR':'Besoins en information sur les forces amies.',
 'Centre de gravité':'Source principale de puissance d’un acteur.',
 'CONOPS':'Concept de l’opération.',
 'OPLAN':'Plan d’opération.',
 'PMESII':'Politique, militaire, économique, social, information, infrastructure.',
 'Ordre fragmentaire':'Ordre abrégé qui modifie un ordre d’opération en vigueur.'
},
q:[
{t:'o', q:'Remets dans l’ordre les cinq étapes du processus de planification opérationnelle des Forces canadiennes (CFJP 5.0).', o:['Initiation','Orientation','Élaboration des plans d’action','Élaboration du plan','Révision du plan'], e:'Initiation (recevoir la tâche), orientation (analyse de la mission), plans d’action, plan, puis révision.'},
{t:'o', q:'Remets dans l’ordre ces étapes du MDMP américain.', o:['Réception de la mission','Analyse de la mission','Élaboration des plans d’action','Analyse des plans d’action (jeu de guerre)','Comparaison des plans d’action','Approbation du plan d’action','Production des ordres'], e:'Les sept étapes du MDMP. Le jeu de guerre (étape 4) précède toujours la comparaison (étape 5).'},
{t:'u', q:'Dans la COPD de l’OTAN au niveau opératif, à quelle phase élabore-t-on le CONOPS puis l’OPLAN?', ok:'Phase 4 — élaboration du plan (4a CONOPS, 4b OPLAN)', ko:['Phase 2 — appréciation opérative de l’environnement stratégique','Phase 3 — estimation opérative','Phase 5 — exécution'], e:'La phase 3 est l’estimation (analyse de la mission, puis plans d’action). La phase 4 produit le concept de l’opération (4a), puis le plan complet (4b).'},
{t:'u', q:'L’ordre reçu demande de « sécuriser le pont ». L’état-major conclut qu’il faudra aussi contrôler la circulation civile sur la route d’accès, même si personne ne l’a écrit. De quel type de tâche s’agit-il?', ok:'Une tâche implicite', ko:['Une tâche assignée','Une restriction','Une hypothèse de planification'], e:'Une tâche implicite n’est pas écrite dans l’ordre mais est nécessaire pour accomplir une tâche assignée.'},
{t:'u', q:'Lequel de ces énoncés est un CCIR bien formé?', ok:'« L’adversaire a-t-il engagé sa réserve à l’ouest de la rivière? » — relié à la décision d’engager notre propre réserve', ko:['« Tout renseignement utile sur l’adversaire »','« Quel est l’effectif exact de chacune de nos sections? »','« Le commandant veut un point de situation toutes les heures »'], e:'Un CCIR est précis et lié à une décision du commandant. Les formulations vagues ou sans décision associée n’en sont pas.'},
{t:'m', q:'Selon la méthode de Strange, lesquels de ces éléments servent à analyser un centre de gravité?', ok:['Capacités critiques','Besoins critiques','Vulnérabilités critiques'], ko:['Points culminants critiques','Lignes d’opération critiques','Tâches essentielles'], e:'Capacités critiques (ce que le centre de gravité permet), besoins critiques (ce dont il dépend), vulnérabilités critiques (les besoins exposés).'},
{t:'u', q:'Un plan d’action accomplit la mission et est réalisable avec les moyens disponibles, mais il entraînerait des pertes que le commandant juge disproportionnées par rapport au gain. Quel critère n’est pas respecté?', ok:'Acceptable', ko:['Adéquat','Faisable','Complet'], e:'Acceptable : le gain justifie les coûts et les risques. Adéquat concerne l’accomplissement de la mission; faisable, les ressources.'},
{t:'u', q:'L’état-major présente trois plans d’action; deux ne diffèrent que par l’heure H, décalée de 30 minutes. Quel critère est violé?', ok:'Distinct', ko:['Complet','Adéquat','Acceptable'], e:'Chaque plan d’action doit différer significativement des autres (effort principal, schéma de manœuvre, articulation), sinon le commandant n’a pas de vrai choix.'},
{t:'u', q:'Quel est le résultat le plus utile d’un jeu de guerre de plans d’action?', ok:'L’identification des points de décision, des besoins de synchronisation, des risques et des branches à prévoir', ko:['La preuve statistique que le plan réussira','La désignation du plan vainqueur par l’arbitre','Le calcul exact des pertes de chaque camp'], e:'Le jeu de guerre de planification est un outil de découverte. Il ne prédit pas l’issue et ne remplace pas la comparaison ni la décision du commandant.'},
{t:'u', q:'Quel cycle structure le déroulement d’un jeu de guerre de plans d’action?', ok:'Action — réaction — contre-réaction', ko:['Observer — orienter — décider — agir','Planifier — exécuter — évaluer','Détecter — décider — frapper — évaluer'], e:'Le camp ami agit, l’adversaire réagit, le camp ami contre-réagit; on note à chaque tour les décisions, moyens et délais nécessaires.'},
{t:'u', q:'Pendant une opération, la situation évolue et le commandant veut modifier la tâche d’une seule unité sans réécrire tout l’ordre. Quel document émet-il?', ok:'Un ordre fragmentaire', ko:['Un ordre d’avertissement','Un nouvel ordre d’opération complet','Un concept de l’opération'], e:'L’ordre fragmentaire ne contient que ce qui change. L’ordre d’avertissement, lui, annonce une opération à venir.'},
{t:'o', q:'Remets dans l’ordre les cinq paragraphes d’un ordre d’opération.', o:['Situation','Mission','Exécution','Soutien','Commandement et transmissions'], e:'Format normalisé au sein de l’OTAN; il permet à des alliés de lire un ordre sans connaître la langue de travail de l’état-major.'},
{t:'u', q:'Quelle est la différence entre une branche et une suite?', ok:'Une branche est une option à l’intérieur de l’opération en cours (« et si? »); une suite est une opération ultérieure qui dépend du résultat de l’opération en cours', ko:['Une branche est décidée par le subordonné, une suite par le supérieur','Une branche concerne la logistique, une suite la manœuvre','Ce sont deux synonymes'], e:'Branche : contingence prévue dans le plan en cours. Suite : ce qu’on fait après, selon le succès, l’échec ou l’impasse.'},
{t:'u', q:'Que représente le point culminant?', ok:'Le moment où une force ne peut plus poursuivre son action avec succès', ko:['Le moment où l’effort principal est déclenché','L’instant où le commandant prend sa décision la plus importante','Le sommet du rythme de bataille quotidien'], e:'Pour l’attaquant, c’est le moment où il ne peut plus continuer à attaquer et doit passer à la défensive; le planificateur cherche à atteindre ses objectifs avant.'},
{t:'m', q:'Quels énoncés décrivent correctement la planification au Canada aujourd’hui?', ok:['Le PPO (PIFC 5.0, modificatif 2, 2008) est le processus canadien de référence','La doctrine de l’OTAN (AJP-5, APP-28) sert de référence à côté du processus canadien'], ko:['Le Canada a adopté le MDMP américain comme processus officiel','Le PPO a été réécrit en 2025 dans une nouvelle édition du CFJP 5.0','Le Canada s’est retiré de la normalisation de l’OTAN en matière de planification'], e:'Le PPO de 2008 n’a pas été refondu et reste enseigné; le Canada s’aligne sur l’OTAN sans avoir officiellement remplacé son processus.'},
{t:'u', q:'Dans une matrice de synchronisation, que trouve-t-on généralement sur les deux axes?', ok:'Le temps ou les phases sur un axe; les fonctions ou les unités sur l’autre', ko:['Les plans d’action sur un axe; les critères de comparaison sur l’autre','Les objectifs sur un axe; les mesures d’efficacité sur l’autre','Les tâches sur un axe; les risques sur l’autre'], e:'La matrice de synchronisation montre qui fait quoi et quand. Plans d’action contre critères, c’est la matrice de décision.'},
{t:'u', q:'Un énoncé de mission bien rédigé ne contient <em>pas</em> :', ok:'le comment', ko:['le qui','le pourquoi','le quand'], e:'L’énoncé de mission dit qui, quoi, quand, où et pourquoi. Le comment relève du concept de l’opération (paragraphe 3, exécution).'}
]
});
