FC2.mod({
id:'m05',
titre:'Fondements de la modélisation et de la simulation',
requis:'Exigé — simulation, modélisation et expérimentation',
duree:'environ 100 min',
objectifs:[
 'distinguer modèle, simulation et jeu, et classer une simulation dans le triptyque réel, virtuel, constructif (LVC);',
 'choisir un niveau d’agrégation, de résolution et de fidélité adapté à un besoin;',
 'expliquer la gestion du temps (pas de temps, événements discrets) et la différence entre déterministe et stochastique;',
 'définir vérification, validation et accréditation, et dire qui fait quoi;',
 'calculer le nombre de répétitions nécessaire pour une précision donnée.'
],
sections:[
{t:'Modèle, simulation, et à quoi ça sert', h:`
<p>Un <strong>modèle</strong> est une représentation simplifiée d’un système, d’une entité ou d’un processus. Une <strong>simulation</strong> est l’exécution d’un modèle dans le temps. Le modèle est la recette; la simulation, la cuisson.</p>
<p>Tout modèle est faux par construction — il simplifie. La seule question utile est : <em>est-il adéquat pour l’usage prévu?</em> D’où la règle d’or : <strong>on ne juge jamais un modèle dans l’absolu, toujours par rapport à un objectif</strong>.</p>
<h4>Les grands usages en défense</h4>
<ul>
<li><strong>Entraînement</strong> — individuel, collectif, d’état-major.</li>
<li><strong>Analyse</strong> — comparer des options de structure de force, de plans, d’équipement.</li>
<li><strong>Expérimentation</strong> — éprouver un concept ou une technologie avant d’investir.</li>
<li><strong>Acquisition</strong> — préciser des exigences, réduire les risques, soutenir les essais.</li>
<li><strong>Répétition de mission et aide à la décision</strong> — tester un plan réel avant de l’exécuter.</li>
</ul>
<p>L’usage dicte tout le reste. Une simulation d’entraînement doit être crédible pour l’apprenant et tourner en temps réel; une simulation d’analyse doit être reproductible, traçable et capable de tourner des centaines de fois plus vite que le temps réel.</p>`},
{t:'Réel, virtuel, constructif', h:`
<div class="tw"><table><thead><tr><th>Catégorie</th><th>Personnes</th><th>Systèmes</th><th>Exemple</th></tr></thead><tbody>
<tr><td><strong>Réelle</strong> (<em>live</em>)</td><td>réelles</td><td>réels</td><td>manœuvre instrumentée sur le terrain</td></tr>
<tr><td><strong>Virtuelle</strong></td><td>réelles</td><td>simulés</td><td>simulateur de vol, de conduite ou de tir</td></tr>
<tr><td><strong>Constructive</strong></td><td>simulées</td><td>simulés</td><td>simulation d’unités pour un exercice de poste de commandement</td></tr>
</tbody></table></div>
<p>En simulation constructive, des humains fournissent les ordres (opérateurs, parfois appelés « pions »), mais ce sont des modèles qui en déterminent l’exécution et le résultat. Les outils cités dans l’offre — « des systèmes tels que MAK et MASA » — appartiennent à cette famille.</p>
<p><strong>LVC</strong> désigne la combinaison des trois dans un même environnement : un pilote dans un simulateur (virtuel) vole avec un avion réel (réel) contre des adversaires générés par ordinateur (constructif). La difficulté n’est pas de relier les systèmes mais d’obtenir un <strong>combat équitable</strong> (<em>fair fight</em>) : que les différences entre simulateurs — terrain, capteurs, latence — ne déterminent pas le résultat à la place des décisions.</p>
<h4>Forces générées par ordinateur</h4>
<p>Les <strong>forces générées par ordinateur</strong> (CGF), ou forces semi-automatisées (SAF), sont des entités dont le comportement est produit par le logiciel. « Semi » : un opérateur leur donne des tâches de haut niveau; le logiciel gère le détail (itinéraire, formation, réaction).</p>`},
{t:'Agrégation, résolution, fidélité', h:`
<p>Trois mots souvent confondus :</p>
<ul>
<li><strong>Résolution</strong> — le niveau de détail auquel le modèle représente le monde. <em>Niveau entité</em> : chaque véhicule, chaque personne. <em>Niveau agrégé</em> : l’unité (compagnie, bataillon) est l’objet de base, décrite par des attributs globaux.</li>
<li><strong>Fidélité</strong> — le degré de ressemblance avec le réel de ce qui est représenté.</li>
<li><strong>Exactitude</strong> — la justesse des résultats par rapport au réel.</li>
</ul>
<p>Haute résolution ne veut pas dire haute fidélité : un modèle très détaillé alimenté par des données douteuses est précis et faux. Et plus de détail coûte en données, en calcul et en temps de préparation de scénario.</p>
<div class="tw"><table><thead><tr><th></th><th>Niveau entité</th><th>Niveau agrégé</th></tr></thead><tbody>
<tr><td>Objet de base</td><td>plateforme, individu</td><td>unité</td></tr>
<tr><td>Échelon d’emploi typique</td><td>section à bataillon</td><td>brigade à corps, théâtre</td></tr>
<tr><td>Opérateurs nécessaires</td><td>nombreux</td><td>peu, surtout si les unités sont autonomes</td></tr>
<tr><td>Usage typique</td><td>tactique, simulateurs reliés</td><td>exercice de poste de commandement, analyse de campagne</td></tr>
</tbody></table></div>
<p>La <strong>modélisation multirésolution</strong> fait cohabiter les deux : une unité agrégée est « désagrégée » en entités quand elle entre dans une zone d’intérêt, puis réagrégée. C’est techniquement délicat : il faut que l’état reste cohérent dans les deux sens.</p>`},
{t:'Temps, hasard et répétitions', h:`
<h4>Faire avancer le temps</h4>
<ul>
<li><strong>Par pas de temps</strong> — l’horloge avance d’un incrément fixe; tout est recalculé à chaque pas. Simple, naturel pour le temps réel.</li>
<li><strong>Par événements discrets</strong> — l’horloge saute d’un événement au suivant. Efficace quand il ne se passe rien pendant de longues périodes; naturel pour la logistique ou les files d’attente.</li>
</ul>
<p>Une simulation tourne en <strong>temps réel</strong> (une seconde simulée par seconde), <strong>accéléré</strong> ou <strong>aussi vite que possible</strong>. Dès qu’un humain est dans la boucle, le temps réel s’impose presque toujours.</p>
<h4>Déterministe ou stochastique</h4>
<p>Un modèle <strong>déterministe</strong> donne toujours le même résultat pour les mêmes entrées. Un modèle <strong>stochastique</strong> tire des nombres pseudo-aléatoires : deux exécutions diffèrent, sauf si l’on fixe la <strong>graine</strong> du générateur — ce qui rend l’exécution reproductible, indispensable pour déboguer et pour rejouer.</p>
<p>Avec un modèle stochastique, <strong>une exécution ne prouve rien</strong>. La méthode de <strong>Monte-Carlo</strong> consiste à répéter l’exécution avec des graines différentes et à étudier la distribution des résultats.</p>
<h4>Combien de répétitions?</h4>
<p>L’erreur type de la moyenne est <strong>s / √n</strong> (s : écart type; n : nombre de répétitions). L’intervalle de confiance à 95 % est approximativement <strong>moyenne ± 1,96 × s / √n</strong>. Pour une demi-largeur voulue E :</p>
<div class="note"><strong>n = (1,96 × s / E)²</strong>, arrondi vers le haut.</div>
<p>Exemple : s = 20, précision voulue ± 5 → n = (1,96 × 20 / 5)² = 7,84² = 61,5, donc 62 répétitions. Conséquence à retenir : pour diviser l’incertitude par deux, il faut <strong>quatre fois</strong> plus de répétitions.</p>`},
{t:'Vérification, validation, accréditation', h:`
<div class="tw"><table><thead><tr><th>Étape</th><th>Question</th><th>Par qui</th></tr></thead><tbody>
<tr><td><strong>Vérification</strong></td><td>Le modèle est-il construit correctement, conformément à sa spécification?</td><td>développeur, équipe d’essais</td></tr>
<tr><td><strong>Validation</strong></td><td>Est-ce le bon modèle — représente-t-il le réel assez bien <em>pour l’usage prévu</em>?</td><td>experts du domaine, analystes</td></tr>
<tr><td><strong>Accréditation</strong></td><td>L’autorité accepte-t-elle officiellement ce modèle pour cet usage précis?</td><td>l’autorité utilisatrice (pas le développeur)</td></tr>
</tbody></table></div>
<p>L’accréditation vaut <strong>pour un usage</strong>. Un modèle accrédité pour entraîner un état-major de brigade ne l’est pas pour décider d’un achat d’équipement.</p>
<h4>Techniques de validation</h4>
<ul>
<li><strong>Validation apparente</strong> (<em>face validation</em>) : des experts jugent si le comportement est plausible.</li>
<li><strong>Comparaison</strong> à des données réelles, à des essais, à des cas historiques ou à un autre modèle déjà validé.</li>
<li><strong>Analyse de sensibilité</strong> : faire varier les entrées et vérifier que les sorties réagissent de façon crédible; repérer les paramètres qui dominent le résultat.</li>
</ul>
<h4>Notions voisines</h4>
<p><strong>Jumeau numérique</strong> : modèle d’un système précis, tenu à jour par les données de ce système. <strong>M&S en tant que service</strong> (MSaaS) : démarche de l’OTAN pour offrir la simulation comme des services composables dans le nuage plutôt que comme des installations monolithiques.</p>`}
],
retenir:[
 'Un modèle se juge par rapport à un usage, jamais dans l’absolu.',
 'Réel : personnes et systèmes réels. Virtuel : personnes réelles, systèmes simulés. Constructif : les deux simulés.',
 'Résolution (détail) ≠ fidélité (ressemblance) ≠ exactitude (justesse).',
 'Stochastique : une exécution ne prouve rien; n = (1,96 × s / E)²; quatre fois plus de répétitions pour deux fois plus de précision.',
 'Vérification : bien construit. Validation : le bon modèle pour l’usage. Accréditation : acceptation officielle par l’autorité utilisatrice, pour cet usage.'
],
sources:[
 'US DoD, Modeling and Simulation Glossary; DoD Instruction 5000.61 (VV&A).',
 'OTAN, AMSP-01 NATO Modelling and Simulation Standards Profile; travaux MSG-136 et MSG-164 sur le MSaaS.',
 'Law, A. M., Simulation Modeling and Analysis, McGraw-Hill.',
 'Tolk, A. (dir.), Engineering Principles of Combat Modeling and Distributed Simulation, Wiley (2012).',
 'Davis, P. K. et Bigelow, J. H., Experiments in Multiresolution Modeling, RAND (1998).'
],
gloss:{
 'M&S':'Modélisation et simulation.',
 'LVC':'Live, Virtual, Constructive — réel, virtuel, constructif.',
 'CGF / SAF':'Forces générées par ordinateur; forces semi-automatisées.',
 'Niveau entité':'Simulation dont l’objet de base est la plateforme ou l’individu.',
 'Niveau agrégé':'Simulation dont l’objet de base est l’unité.',
 'Fidélité':'Degré de ressemblance entre le modèle et le réel.',
 'Monte-Carlo':'Méthode qui répète une simulation stochastique pour étudier la distribution des résultats.',
 'Graine':'Valeur initiale d’un générateur pseudo-aléatoire; la fixer rend l’exécution reproductible.',
 'VV&A':'Vérification, validation et accréditation.',
 'MSaaS':'Modelling and Simulation as a Service.',
 'Combat équitable':'Fair fight — situation où les écarts entre simulateurs ne déterminent pas le résultat.'
},
q:[
{t:'u', q:'Un équipage réel s’entraîne dans un simulateur de char relié à un réseau. De quelle catégorie de simulation s’agit-il?', ok:'Virtuelle', ko:['Réelle','Constructive','Agrégée'], e:'Personnes réelles, système simulé : virtuelle. Constructive si l’équipage lui-même était simulé.'},
{t:'u', q:'Dans un exercice de poste de commandement, des opérateurs saisissent les ordres de l’état-major dans une simulation qui calcule les mouvements et les résultats des unités. La simulation est :', ok:'constructive, même si des humains fournissent les ordres', ko:['virtuelle, puisque des humains y participent','réelle, puisque l’état-major est réel','ni l’une ni l’autre : c’est un jeu de guerre manuel'], e:'En constructif, des personnes peuvent stimuler la simulation, mais ce sont des modèles qui déterminent l’exécution et les résultats.'},
{t:'u', q:'Une équipe propose d’utiliser pour l’analyse d’un achat d’équipement une simulation accréditée pour l’entraînement d’états-majors. Quelle est la bonne réaction?', ok:'L’accréditation vaut pour un usage précis : il faut réévaluer la validité du modèle pour ce nouvel usage', ko:['C’est acceptable : une accréditation vaut pour tous les usages','C’est interdit : une simulation ne peut servir qu’à un seul usage dans sa vie','C’est acceptable si le développeur le certifie par écrit'], e:'La validation et l’accréditation se font toujours par rapport à l’usage prévu. Et l’accréditation relève de l’autorité utilisatrice, pas du développeur.'},
{t:'u', q:'« Le code calcule-t-il bien ce que la spécification demande? » Cette question relève de :', ok:'la vérification', ko:['la validation','l’accréditation','l’analyse de sensibilité'], e:'Vérification : construit correctement. Validation : le bon modèle pour l’usage. Accréditation : décision officielle d’acceptation.'},
{t:'n', q:'Une simulation stochastique donne un écart type de 30 sur la mesure étudiée. Combien de répétitions faut-il au minimum pour estimer la moyenne à ± 6 avec un niveau de confiance de 95 %? (Utilise 1,96.)', r:97, tol:0, u:'répétitions', e:'n = (1,96 × 30 / 6)² = 9,8² = 96,04; on arrondit toujours vers le haut : 97.'},
{t:'n', q:'Après 100 répétitions, la demi-largeur de l’intervalle de confiance est de ± 8. Combien de répétitions au total faudrait-il pour la ramener à ± 2, l’écart type restant le même?', r:1600, tol:0, u:'répétitions', e:'La demi-largeur varie en 1/√n. La diviser par 4 exige de multiplier n par 16 : 100 × 16 = 1 600.'},
{t:'n', q:'Sur 64 répétitions, la moyenne est de 120 et l’écart type de 16. Quelle est la demi-largeur de l’intervalle de confiance à 95 %? (Utilise 1,96; réponds à deux décimales.)', r:3.92, tol:0.01, u:'', e:'1,96 × 16 / √64 = 1,96 × 2 = 3,92. L’intervalle est donc 120 ± 3,92.'},
{t:'u', q:'Pourquoi fixe-t-on la graine du générateur pseudo-aléatoire?', ok:'Pour rendre une exécution reproductible, ce qui permet de déboguer et de rejouer', ko:['Pour rendre le modèle déterministe et se dispenser de répétitions','Pour accélérer l’exécution','Pour augmenter la fidélité du modèle'], e:'Fixer la graine reproduit une exécution donnée. Le modèle reste stochastique : il faut toujours plusieurs graines pour conclure.'},
{t:'u', q:'Un modèle de logistique où rien ne se passe pendant de longues périodes entre les départs et arrivées de convois est le plus naturellement simulé :', ok:'par événements discrets', ko:['par pas de temps fixe de 0,1 s','en temps réel','par Monte-Carlo sans horloge'], e:'L’horloge saute d’un événement au suivant; on évite de recalculer des milliers de pas où rien ne change.'},
{t:'u', q:'Quelle affirmation est exacte?', ok:'Un modèle à haute résolution peut avoir une faible fidélité si ses données d’entrée sont mauvaises', ko:['Haute résolution et haute fidélité sont synonymes','Plus un modèle est détaillé, plus il est exact','La fidélité ne dépend que de la qualité du rendu visuel'], e:'La résolution est le niveau de détail; la fidélité, la ressemblance au réel. Un grand détail fondé sur de mauvaises données est précis et faux.'},
{t:'u', q:'Tu dois simuler un corps d’armée pendant dix jours pour entraîner un état-major, avec quatre opérateurs seulement. Quel type de simulation est le plus adapté?', ok:'Une simulation constructive agrégée, avec des unités au comportement autonome', ko:['Une simulation de niveau entité où chaque véhicule est piloté par un opérateur','Un réseau de simulateurs virtuels d’équipages','Une simulation réelle instrumentée'], e:'Au niveau du corps, avec peu d’opérateurs, seule une simulation agrégée et largement autonome est réaliste.'},
{t:'u', q:'Qu’est-ce que le « combat équitable » dans un environnement LVC?', ok:'Le fait que les écarts entre simulateurs (terrain, capteurs, latence) ne déterminent pas le résultat à la place des décisions des participants', ko:['Le fait que les deux camps disposent d’effectifs égaux','Une règle d’arbitrage qui interdit les embuscades','L’obligation d’utiliser le même logiciel sur tous les postes'], e:'Deux simulateurs reliés peuvent se voir différemment (un arbre présent chez l’un, absent chez l’autre). Le combat équitable est l’absence de tels biais.'},
{t:'m', q:'Lesquelles sont des techniques reconnues de validation?', ok:['Jugement d’experts sur la plausibilité (validation apparente)','Comparaison à des données d’essais ou à des cas historiques','Analyse de sensibilité'], ko:['Revue de la syntaxe du code source','Mesure de la fréquence d’images','Vérification de la licence du logiciel'], e:'La revue de code relève de la vérification. La validation confronte le comportement du modèle au réel ou au jugement d’experts.'},
{t:'u', q:'Qui prononce l’accréditation d’un modèle?', ok:'L’autorité qui va utiliser le modèle pour un usage donné', ko:['Le développeur du modèle','L’éditeur du logiciel','Un organisme de normalisation comme la SISO'], e:'L’accréditation est la décision officielle de l’utilisateur d’accepter le modèle pour un usage précis, sur la base des preuves de V&V.'},
{t:'u', q:'Que désigne la modélisation multirésolution?', ok:'La cohabitation de représentations agrégées et de niveau entité, avec passage de l’une à l’autre selon le besoin', ko:['L’affichage d’une même scène sur des écrans de résolutions différentes','L’emploi de plusieurs graines aléatoires','La fusion de plusieurs cartes d’échelles différentes'], e:'Une unité agrégée est désagrégée en entités dans une zone d’intérêt, puis réagrégée; l’enjeu est la cohérence de l’état.'},
{t:'u', q:'Une étude conclut : « Le plan A est meilleur, la simulation l’a montré », sur la base d’une seule exécution d’un modèle stochastique. Quel est le défaut principal?', ok:'Une seule exécution n’est qu’un tirage : il faut des répétitions et un intervalle de confiance pour distinguer un effet du hasard', ko:['La simulation aurait dû être déterministe','Il aurait fallu une simulation de niveau entité','Le plan B aurait dû être joué par un opérateur différent'], e:'C’est l’erreur la plus fréquente en analyse par simulation. La méthode de Monte-Carlo existe précisément pour l’éviter.'},
{t:'m', q:'Quels énoncés décrivent correctement les forces semi-automatisées?', ok:['Un opérateur leur donne des tâches de haut niveau','Le logiciel gère le détail du comportement (itinéraire, formation, réaction)'], ko:['Elles ne peuvent exister que dans une simulation agrégée','Chaque entité doit être pilotée en continu par un humain','Ce sont des véhicules réels télécommandés'], e:'« Semi » : l’humain donne l’intention, le logiciel exécute. Elles existent surtout au niveau entité.'}
]
});
