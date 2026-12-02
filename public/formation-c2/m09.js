FC2.mod({
id:'m09',
titre:'Expérimentation, analyse opérationnelle et mesures (MOE / MOP)',
requis:'Exigé — expérimentation; définition de mesures d’efficacité et de performance',
duree:'environ 120 min',
objectifs:[
 'distinguer les trois types d’expériences et formuler une hypothèse testable;',
 'appliquer les quatre conditions d’une bonne expérience selon le guide GUIDEx;',
 'différencier MOE, MOP et indicateurs, et situer une mesure dans la hiérarchie de l’OTAN;',
 'rédiger une mesure utilisable : définition, unité, source, seuil;',
 'interpréter un résultat : intervalle de confiance, erreurs de type I et II, facteurs de confusion.'
],
sections:[
{t:'L’expérimentation de défense', h:`
<p>Une <strong>expérience</strong> change délibérément quelque chose pour observer ce que ce changement produit. C’est ce qui la distingue d’une démonstration (on montre que ça marche) et d’un exercice (on entraîne).</p>
<h4>Trois types</h4>
<div class="tw"><table><thead><tr><th>Type</th><th>But</th><th>Exemple</th></tr></thead><tbody>
<tr><td><strong>Découverte</strong></td><td>explorer un concept ou une technologie nouvelle; faire émerger des hypothèses</td><td>mettre un assistant de planification entre les mains d’un état-major et observer</td></tr>
<tr><td><strong>Test d’hypothèse</strong></td><td>établir une relation de cause à effet</td><td>« avec l’assistant, le temps de production d’un ordre diminue »</td></tr>
<tr><td><strong>Démonstration</strong></td><td>montrer une conclusion déjà établie à ceux qui doivent décider</td><td>présenter la capacité aux décideurs dans un scénario réaliste</td></tr>
</tbody></table></div>
<p>Une idée mûrit par une <strong>campagne</strong> d’expériences : découverte d’abord, tests d’hypothèses ensuite, démonstration à la fin. À l’OTAN et au Canada, cette démarche s’appelle <strong>développement de concepts et expérimentation</strong> (CD&amp;E).</p>
<h4>L’hypothèse</h4>
<p>Forme canonique : <strong>« Si</strong> [capacité ou changement], <strong>alors</strong> [effet mesurable], <strong>dans</strong> [conditions]. » Les variables :</p>
<ul>
<li><strong>indépendante</strong> — ce qu’on fait varier (avec ou sans l’outil);</li>
<li><strong>dépendante</strong> — ce qu’on mesure (temps, qualité, charge de travail);</li>
<li><strong>de contrôle</strong> — ce qu’on maintient constant (scénario, effectif);</li>
<li><strong>parasites</strong> (ou de confusion) — ce qui varie malgré nous et peut expliquer le résultat (expérience des participants, fatigue, apprentissage).</li>
</ul>`},
{t:'Ce qui fait une bonne expérience', h:`
<p>Le guide de référence est le <strong>GUIDEx</strong> (<em>Guide for Understanding and Implementing Defense Experimentation</em>), produit par le programme de coopération technique TTCP auquel le Canada participe. Il énonce quatorze principes et, surtout, <strong>quatre conditions</strong> :</p>
<ol>
<li><strong>Pouvoir employer la nouvelle capacité.</strong> Elle fonctionne, et les participants savent s’en servir. Sinon on mesure une panne ou un manque de formation.</li>
<li><strong>Pouvoir détecter un changement.</strong> Les mesures sont assez sensibles et le bruit assez faible.</li>
<li><strong>Pouvoir isoler la cause du changement.</strong> Le changement vient de la capacité, pas d’autre chose : c’est la <em>validité interne</em>.</li>
<li><strong>Pouvoir relier les résultats aux opérations réelles.</strong> Ce qu’on a vu se généralise : c’est la <em>validité externe</em>.</li>
</ol>
<p>Les conditions 3 et 4 tirent en sens opposés : un laboratoire très contrôlé isole bien la cause mais ressemble peu au réel; un grand exercice ressemble au réel mais on n’y contrôle presque rien. Aucune expérience ne maximise les quatre — d’où la campagne, qui combine des événements de natures différentes.</p>
<h4>Menaces classiques à la validité interne</h4>
<ul>
<li><strong>Apprentissage</strong> — les participants s’améliorent d’un essai à l’autre. Parade : alterner l’ordre des conditions entre les groupes (<em>contrebalancement</em>).</li>
<li><strong>Différences entre groupes</strong> — l’équipe qui a l’outil est aussi la plus expérimentée. Parade : affectation aléatoire, ou chaque équipe passe dans les deux conditions.</li>
<li><strong>Scénario</strong> — le second scénario est plus facile. Parade : scénarios équivalents, croisés avec les conditions.</li>
<li><strong>Effet de nouveauté</strong> et volonté de plaire à l’expérimentateur.</li>
</ul>`},
{t:'MOE, MOP et la hiérarchie des mesures', h:`
<p>C’est une exigence explicite de l’offre. La distinction tient en deux questions :</p>
<div class="tw"><table><thead><tr><th></th><th>MOP — mesure de performance</th><th>MOE — mesure d’efficacité</th></tr></thead><tbody>
<tr><td>Question</td><td><strong>Faisons-nous les choses correctement?</strong></td><td><strong>Faisons-nous les bonnes choses?</strong></td></tr>
<tr><td>Porte sur</td><td>l’accomplissement d’une tâche, le fonctionnement d’un système</td><td>le changement obtenu dans la situation, le résultat pour la mission</td></tr>
<tr><td>Exemple (système)</td><td>délai de mise à jour d’une piste : 4 s</td><td>proportion de décisions prises avant l’échéance opérationnelle</td></tr>
<tr><td>Exemple (opération)</td><td>nombre de patrouilles effectuées</td><td>baisse des incidents dans le secteur</td></tr>
</tbody></table></div>
<p>Un <strong>indicateur</strong> est une donnée observable qui renseigne une mesure, surtout quand celle-ci n’est pas directement mesurable.</p>
<p>Le piège permanent : <strong>confondre activité et effet</strong>. On peut exécuter toutes ses tâches à la perfection (MOP excellentes) sans que la situation change (MOE nulle). L’inverse existe aussi : la situation s’améliore pour des raisons étrangères à notre action.</p>
<h4>La hiérarchie de l’OTAN pour l’évaluation du C2</h4>
<p>Le Code des meilleures pratiques de l’OTAN pour l’évaluation du C2 étage les mesures :</p>
<div class="tw"><table><thead><tr><th>Niveau</th><th>Mesure</th><th>Exemple pour un outil d’aide à la planification</th></tr></thead><tbody>
<tr><td>1</td><td><strong>Paramètres dimensionnels</strong> — propriétés physiques du système</td><td>débit, capacité de stockage</td></tr>
<tr><td>2</td><td><strong>MOP</strong> — performance du système</td><td>temps de génération d’une option : 40 s</td></tr>
<tr><td>3</td><td><strong>Mesures d’efficacité du C2</strong> — effet sur le processus de C2</td><td>durée du cycle de planification; qualité du plan jugée par des experts</td></tr>
<tr><td>4</td><td><strong>Mesures d’efficacité de la force</strong> — effet sur la mission</td><td>objectifs atteints dans les délais</td></tr>
<tr><td>5</td><td><strong>Mesures d’efficacité politique</strong> — effet sur les buts politiques</td><td>stabilité de la région</td></tr>
</tbody></table></div>
<p>Plus on monte, plus la mesure compte et plus elle est difficile à attribuer au système. Un bon plan d’évaluation relie les niveaux : il explique <em>comment</em> une meilleure performance (niveau 2) devrait produire un meilleur C2 (niveau 3), puis une meilleure mission (niveau 4).</p>`},
{t:'Rédiger une mesure utilisable', h:`
<p>Une mesure n’est utilisable que si deux personnes différentes, avec les mêmes données, obtiennent le même chiffre. Fiche minimale :</p>
<div class="tw"><table><thead><tr><th>Champ</th><th>Exemple</th></tr></thead><tbody>
<tr><td>Nom</td><td>Délai de diffusion de l’ordre fragmentaire</td></tr>
<tr><td>Type et niveau</td><td>mesure d’efficacité du C2 (niveau 3)</td></tr>
<tr><td>Objectif relié</td><td>« Réduire le cycle de décision de la brigade »</td></tr>
<tr><td>Définition opérationnelle</td><td>temps écoulé entre l’heure d’enregistrement de la décision du commandant et l’accusé de réception du dernier bataillon</td></tr>
<tr><td>Unité</td><td>minutes</td></tr>
<tr><td>Source des données</td><td>journal du système de C2; fiche de l’observateur</td></tr>
<tr><td>Seuil et objectif</td><td>seuil : 45 min; objectif : 30 min</td></tr>
<tr><td>Limites</td><td>ne dit rien de la qualité de l’ordre</td></tr>
</tbody></table></div>
<p>Critères de qualité d’une mesure : <strong>pertinente</strong> (reliée à un objectif), <strong>mesurable</strong>, <strong>sensible</strong> (elle bouge quand la chose change), <strong>fiable</strong> (même résultat d’un observateur à l’autre), <strong>abordable</strong> (le coût de collecte est raisonnable).</p>
<p><strong>Seuil</strong> : le minimum acceptable. <strong>Objectif</strong> : la valeur visée. Entre les deux se trouve l’espace de compromis.</p>
<h4>Mesurer le facteur humain</h4>
<ul>
<li><strong>Charge de travail</strong> — questionnaire NASA-TLX (six dimensions).</li>
<li><strong>Conscience de la situation</strong> — méthode SAGAT : on gèle la simulation et on interroge les participants sur la situation.</li>
<li><strong>Utilisabilité</strong> — échelle SUS (dix questions, score sur 100).</li>
<li><strong>Confiance</strong> dans l’outil, et qualité de la décision jugée à l’aveugle par des experts.</li>
</ul>
<h4>Le plan de collecte et d’analyse</h4>
<p>Il relie chaque <strong>question</strong> à des <strong>mesures</strong>, chaque mesure à des <strong>données</strong>, chaque donnée à une <strong>source</strong> et à un <strong>responsable</strong>. Une donnée qui ne sert aucune mesure ne se collecte pas; une question sans mesure est un trou dans l’étude.</p>`},
{t:'Interpréter les résultats', h:`
<h4>L’intervalle de confiance</h4>
<p>Une moyenne seule ne veut rien dire. Avec n observations d’écart type s, l’intervalle à 95 % est environ <strong>moyenne ± 1,96 × s / √n</strong> (pour les petits échantillons, on remplace 1,96 par la valeur de la loi de Student, plus grande).</p>
<h4>Deux façons de se tromper</h4>
<div class="tw"><table><thead><tr><th></th><th>En réalité, pas d’effet</th><th>En réalité, un effet</th></tr></thead><tbody>
<tr><td>On conclut à un effet</td><td><strong>Erreur de type I</strong> (fausse alarme), de probabilité α</td><td>bonne conclusion</td></tr>
<tr><td>On conclut à l’absence d’effet</td><td>bonne conclusion</td><td><strong>Erreur de type II</strong> (effet manqué), de probabilité β</td></tr>
</tbody></table></div>
<p>La <strong>puissance</strong> d’une expérience vaut 1 − β : la probabilité de détecter un effet qui existe. Les expériences de défense ont peu de participants, donc peu de puissance : <strong>« nous n’avons rien détecté » ne veut pas dire « il n’y a rien »</strong>.</p>
<p>La <strong>valeur p</strong> est la probabilité d’observer un écart au moins aussi grand <em>si</em> l’effet réel était nul. Ce n’est pas la probabilité que l’hypothèse soit vraie.</p>
<h4>Significatif ne veut pas dire important</h4>
<p>Avec assez de données, une différence minuscule devient statistiquement significative. Il faut toujours rapporter la <strong>taille de l’effet</strong> et la confronter au seuil opérationnel : gagner 20 secondes sur un cycle de six heures est réel et inutile.</p>
<h4>Plans d’expériences</h4>
<p>Pour étudier plusieurs facteurs, on ne les fait pas varier un à la fois : un <strong>plan factoriel</strong> croise les niveaux des facteurs et révèle les <strong>interactions</strong>. Trois facteurs à deux niveaux donnent 2³ = 8 combinaisons; le nombre total d’exécutions est le nombre de combinaisons multiplié par le nombre de répétitions.</p>
<div class="note"><strong>Niveaux de maturité technologique (TRL).</strong> Échelle de 1 (principes de base observés) à 9 (système éprouvé en opération). L’expérimentation sert surtout à faire passer une idée des niveaux 3–4 (preuve de concept, validation en laboratoire) aux niveaux 6–7 (démonstration en environnement représentatif, puis opérationnel).</div>`}
],
retenir:[
 'Trois types d’expériences : découverte, test d’hypothèse, démonstration; une idée mûrit par une campagne.',
 'GUIDEx : employer la capacité, détecter le changement, isoler la cause (validité interne), relier au réel (validité externe).',
 'MOP : faisons-nous les choses correctement? MOE : faisons-nous les bonnes choses? Ne jamais confondre activité et effet.',
 'Hiérarchie de l’OTAN : paramètres dimensionnels → MOP → efficacité du C2 → efficacité de la force → efficacité politique.',
 'Une mesure a une définition opérationnelle, une unité, une source, un seuil et un objectif.',
 'Erreur de type I : fausse alarme; type II : effet manqué. Peu de participants = peu de puissance. Significatif ≠ important.'
],
sources:[
 'TTCP, Guide for Understanding and Implementing Defense Experimentation (GUIDEx), 2006.',
 'OTAN RTO, SAS-026, NATO Code of Best Practice for C2 Assessment (2002).',
 'Alberts, D. S. et Hayes, R. E., Code of Best Practice for Experimentation, CCRP (2002).',
 'US Joint Chiefs of Staff, JP 5-0 Joint Planning (évaluation des opérations); OTAN, NATO Operations Assessment Handbook.',
 'Hart, S. G. et Staveland, L. E., « Development of NASA-TLX » (1988); Endsley, M. R., travaux sur SAGAT (1988, 1995).',
 'Montgomery, D. C., Design and Analysis of Experiments, Wiley.'
],
gloss:{
 'MOE':'Measure of effectiveness — mesure d’efficacité : faisons-nous les bonnes choses?',
 'MOP':'Measure of performance — mesure de performance : faisons-nous les choses correctement?',
 'Indicateur':'Donnée observable qui renseigne une mesure.',
 'GUIDEx':'Guide du TTCP pour l’expérimentation de défense.',
 'TTCP':'The Technical Cooperation Program (Australie, Canada, Nouvelle-Zélande, Royaume-Uni, États-Unis).',
 'CD&E':'Concept development and experimentation — développement de concepts et expérimentation.',
 'Validité interne':'Capacité d’attribuer le changement observé à la cause étudiée.',
 'Validité externe':'Capacité de généraliser les résultats aux opérations réelles.',
 'Erreur de type I':'Conclure à un effet qui n’existe pas (fausse alarme).',
 'Erreur de type II':'Ne pas détecter un effet qui existe.',
 'Puissance':'Probabilité de détecter un effet réel (1 − β).',
 'NASA-TLX':'Questionnaire de charge de travail en six dimensions.',
 'SAGAT':'Situation Awareness Global Assessment Technique — mesure de la conscience de la situation par gel de la simulation.',
 'SUS':'System Usability Scale — échelle d’utilisabilité.',
 'TRL':'Technology Readiness Level — niveau de maturité technologique (1 à 9).',
 'Plan factoriel':'Plan d’expériences qui croise tous les niveaux des facteurs.'
},
q:[
{t:'u', q:'« Nombre de rapports de renseignement produits par jour par la cellule. » De quel type de mesure s’agit-il?', ok:'Une mesure de performance (MOP)', ko:['Une mesure d’efficacité (MOE)','Une mesure d’efficacité de la force','Un paramètre dimensionnel'], e:'Elle mesure une activité : la tâche est-elle exécutée? Elle ne dit pas si ces rapports ont amélioré les décisions.'},
{t:'u', q:'Laquelle de ces mesures est une MOE pour un outil d’aide à la décision destiné à un état-major?', ok:'La proportion de décisions prises avant l’échéance opérationnelle', ko:['Le temps de réponse de l’interface en millisecondes','Le nombre de requêtes traitées par heure','La disponibilité du serveur en pourcentage'], e:'Les trois autres mesurent le fonctionnement du système (MOP). La MOE mesure le résultat pour la mission ou le processus de C2.'},
{t:'u', q:'Une unité exécute 100 % de ses patrouilles planifiées, mais les incidents dans son secteur ne diminuent pas. Que peut-on dire?', ok:'Les MOP sont bonnes et la MOE ne s’améliore pas : l’activité est conforme, mais elle ne produit pas l’effet recherché', ko:['Les MOE sont bonnes et les MOP sont mauvaises','Les mesures sont mal collectées : c’est contradictoire','L’opération est un succès, puisque le plan est exécuté'], e:'C’est l’illustration classique de la confusion entre activité et effet. Il faut revoir si l’on fait les bonnes choses.'},
{t:'o', q:'Classe les niveaux de mesure du Code des meilleures pratiques de l’OTAN pour l’évaluation du C2, du plus bas au plus haut.', o:['Paramètres dimensionnels','Mesures de performance','Mesures d’efficacité du C2','Mesures d’efficacité de la force','Mesures d’efficacité politique'], e:'Plus on monte, plus la mesure compte pour la mission et plus il est difficile de l’attribuer au système étudié.'},
{t:'u', q:'Un essai montre que l’équipe dotée du nouvel outil planifie plus vite. On découvre ensuite que cette équipe comptait aussi les officiers les plus expérimentés. Quelle condition du GUIDEx est compromise?', ok:'La capacité d’isoler la cause du changement (validité interne)', ko:['La capacité d’employer la nouvelle capacité','La capacité de détecter un changement','La capacité de relier les résultats aux opérations réelles'], e:'L’expérience des officiers est un facteur de confusion : on ne peut plus attribuer le gain à l’outil.'},
{t:'u', q:'Chaque équipe réalise deux essais : d’abord sans l’outil, puis avec. Toutes s’améliorent au second essai. Quelle menace n’a pas été maîtrisée, et quelle est la parade?', ok:'L’effet d’apprentissage; il faut contrebalancer l’ordre des conditions entre les équipes', ko:['L’erreur de type II; il faut augmenter le seuil de signification','L’effet de nouveauté; il faut cacher l’outil aux participants','La validité externe; il faut un scénario plus long'], e:'Si tout le monde commence sans l’outil, le gain du second essai peut venir de l’entraînement. La moitié des équipes doit commencer avec l’outil.'},
{t:'u', q:'Pendant une expérience, le nouvel outil tombe en panne à répétition et les participants n’ont reçu que vingt minutes de formation. Quelle condition du GUIDEx n’est pas remplie?', ok:'Pouvoir employer la nouvelle capacité', ko:['Pouvoir détecter un changement','Pouvoir isoler la cause du changement','Pouvoir relier les résultats aux opérations réelles'], e:'On mesurerait une panne et un manque de formation, pas la valeur de la capacité.'},
{t:'m', q:'Quels éléments doit contenir la fiche d’une mesure pour qu’elle soit utilisable?', ok:['Une définition opérationnelle précise','Une unité','La source des données','Un seuil ou un objectif','L’objectif auquel elle se rattache'], ko:['Le nom du fournisseur du système','Le grade de l’évaluateur'], e:'Sans définition opérationnelle, unité et source, deux observateurs n’obtiendront pas le même chiffre. Sans seuil, le chiffre ne dit pas si c’est bon.'},
{t:'n', q:'Une expérience étudie 3 facteurs à 2 niveaux chacun dans un plan factoriel complet, avec 5 répétitions par combinaison. Combien d’exécutions faut-il au total?', r:40, tol:0, u:'exécutions', e:'2³ = 8 combinaisons, multipliées par 5 répétitions = 40 exécutions.'},
{t:'n', q:'Sur 25 essais, le délai moyen de diffusion d’un ordre est de 38 minutes, avec un écart type de 10 minutes. Quelle est la demi-largeur approximative de l’intervalle de confiance à 95 %? (Utilise 1,96; réponds à deux décimales.)', r:3.92, tol:0.01, u:'minutes', e:'1,96 × 10 / √25 = 1,96 × 2 = 3,92 minutes. Le délai moyen est donc de 38 ± 3,92 minutes.'},
{t:'u', q:'Une expérience avec six équipes ne détecte aucune différence entre les deux conditions. Quelle conclusion est correcte?', ok:'L’expérience n’a pas détecté d’effet; avec si peu d’équipes, sa puissance est faible et un effet réel a pu passer inaperçu', ko:['Il est démontré que l’outil n’a aucun effet','L’hypothèse nulle est prouvée','L’expérience a commis une erreur de type I'], e:'Absence de preuve n’est pas preuve d’absence. Le risque ici est l’erreur de type II.'},
{t:'u', q:'Qu’est-ce qu’une erreur de type I?', ok:'Conclure à un effet alors qu’il n’y en a pas', ko:['Ne pas détecter un effet qui existe','Mesurer la mauvaise variable','Employer un échantillon trop petit'], e:'Type I : fausse alarme (probabilité α). Type II : effet manqué (probabilité β).'},
{t:'u', q:'Un nouvel outil réduit de 25 secondes un cycle de planification de six heures; la différence est statistiquement significative. Que faut-il en conclure?', ok:'L’effet est réel mais sans importance opérationnelle : il faut comparer la taille de l’effet au seuil opérationnel', ko:['L’outil doit être adopté, puisque le résultat est significatif','Le résultat est faux, car l’effet est trop petit','Il faut refaire l’expérience avec moins de participants'], e:'Significatif ne veut pas dire important. Avec assez de données, tout écart devient significatif.'},
{t:'u', q:'Que mesure la méthode SAGAT?', ok:'La conscience de la situation, en gelant la simulation pour interroger les participants', ko:['La charge de travail, en six dimensions','L’utilisabilité, en dix questions','La maturité technologique, sur neuf niveaux'], e:'NASA-TLX mesure la charge de travail; SUS, l’utilisabilité; TRL, la maturité technologique.'},
{t:'o', q:'Dans une campagne d’expérimentation, dans quel ordre les types d’expériences se succèdent-ils normalement?', o:['Découverte','Test d’hypothèse','Démonstration'], e:'On explore, on établit les relations de cause à effet, puis on montre aux décideurs ce qui a été établi.'},
{t:'u', q:'Quelle hypothèse est correctement formulée pour un test?', ok:'« Si l’état-major dispose de l’assistant de planification, alors le temps de production de l’ordre d’opération diminue d’au moins 20 %, pour une opération de brigade planifiée en moins de 12 heures. »', ko:['« L’assistant de planification est utile à l’état-major. »','« Nous allons explorer l’apport de l’IA à la planification. »','« L’assistant de planification devrait être acquis. »'], e:'Forme « si… alors… dans telles conditions », avec un effet mesurable. Les autres sont une opinion, un thème de découverte et une recommandation.'},
{t:'u', q:'Pourquoi aucune expérience ne peut-elle maximiser à la fois la validité interne et la validité externe?', ok:'Parce que le contrôle nécessaire pour isoler la cause éloigne des conditions réelles, et inversement', ko:['Parce que les deux se mesurent avec des unités différentes','Parce que la validité externe n’existe que pour les exercices réels','Parce que le GUIDEx l’interdit'], e:'C’est pourquoi on mène des campagnes combinant laboratoire, simulation, wargame et exercice.'},
{t:'u', q:'Dans un plan de collecte et d’analyse, que faire d’une donnée qui ne se rattache à aucune mesure?', ok:'Ne pas la collecter, ou trouver la question qu’elle sert', ko:['La collecter quand même, au cas où','La confier à l’évaluateur le plus expérimenté','L’ajouter au rapport en annexe'], e:'Chaque donnée doit servir une mesure, chaque mesure une question. La collecte « au cas où » consomme des observateurs sans rien produire.'}
]
});
