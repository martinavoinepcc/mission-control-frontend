FC2.mod({
id:'m11',
titre:'Du besoin opérationnel aux exigences et aux cas d’utilisation',
requis:'Exigé — traduire les besoins opérationnels en exigences fonctionnelles; rédiger des cas d’utilisation',
duree:'environ 100 min',
objectifs:[
 'distinguer besoin, exigence opérationnelle, exigence fonctionnelle et exigence non fonctionnelle;',
 'rédiger une exigence vérifiable avec les gabarits EARS;',
 'écrire un cas d’utilisation complet : acteur, préconditions, scénario nominal, variantes, postconditions;',
 'bâtir une matrice de traçabilité et choisir une méthode de vérification (inspection, analyse, démonstration, essai);',
 'situer ce travail dans le cycle en V et dans l’approvisionnement de défense canadien.'
],
sections:[
{t:'La chaîne : du besoin à l’exigence', h:`
<p>Le cœur du poste est un travail de <strong>traduction</strong>. L’opérationnel parle en effets et en frustrations (« je perds vingt minutes à ressaisir les positions »); l’ingénieur a besoin d’énoncés précis, vérifiables, sans ambiguïté. Entre les deux, quelqu’un doit comprendre les deux langues.</p>
<div class="tw"><table><thead><tr><th>Niveau</th><th>Question</th><th>Exemple</th></tr></thead><tbody>
<tr><td><strong>Besoin</strong> (des parties prenantes)</td><td>Quel problème faut-il résoudre?</td><td>« L’état-major de brigade met trop de temps à diffuser un ordre fragmentaire. »</td></tr>
<tr><td><strong>Exigence opérationnelle</strong></td><td>Que doit pouvoir faire l’utilisateur?</td><td>« La brigade doit pouvoir diffuser un ordre fragmentaire à tous ses bataillons en moins de 30 minutes après la décision. »</td></tr>
<tr><td><strong>Exigence fonctionnelle</strong> (du système)</td><td>Que doit faire le système?</td><td>« Le système doit préremplir l’ordre fragmentaire à partir de l’ordre en vigueur et des changements saisis. »</td></tr>
<tr><td><strong>Exigence non fonctionnelle</strong></td><td>Avec quelles qualités?</td><td>« Le système doit générer le brouillon en moins de 10 secondes. »</td></tr>
<tr><td><strong>Contrainte</strong></td><td>Dans quelles limites imposées?</td><td>« Le système doit fonctionner sur le réseau classifié existant, sans accès à Internet. »</td></tr>
</tbody></table></div>
<p>Règle clé : une exigence dit <strong>quoi</strong>, jamais <strong>comment</strong>. « Le système doit utiliser un grand modèle de langage » est une solution déguisée en exigence; elle ferme des options sans que personne l’ait décidé.</p>
<p>Le document qui raconte le besoin en langage d’utilisateur est le <strong>concept d’opération</strong> (CONOPS) : qui utilise le système, dans quelles situations, pour quoi faire. Il précède les exigences et sert à les valider.</p>
<p>Normes de référence : <strong>ISO/IEC/IEEE 15288</strong> (processus du cycle de vie des systèmes) et <strong>ISO/IEC/IEEE 29148</strong> (ingénierie des exigences).</p>`},
{t:'Écrire une bonne exigence', h:`
<h4>Les qualités d’une exigence (ISO 29148)</h4>
<p><strong>Nécessaire</strong>, <strong>non ambiguë</strong>, <strong>complète</strong>, <strong>singulière</strong> (une seule chose), <strong>réalisable</strong>, <strong>vérifiable</strong>, <strong>correcte</strong>, <strong>conforme</strong> au gabarit convenu. Un ensemble d’exigences doit en plus être <strong>cohérent</strong> (pas de contradiction) et <strong>complet</strong>.</p>
<h4>Les mots interdits</h4>
<p>« convivial », « rapide », « robuste », « flexible », « si possible », « etc. », « et/ou », « selon le cas », « au minimum… idéalement ». Chacun rend l’exigence invérifiable. Remplace par un chiffre, une condition, un critère.</p>
<h4>Les gabarits EARS</h4>
<p>EARS (<em>Easy Approach to Requirements Syntax</em>) propose cinq patrons qui couvrent presque tous les cas :</p>
<div class="tw"><table><thead><tr><th>Patron</th><th>Forme</th><th>Exemple</th></tr></thead><tbody>
<tr><td><strong>Ubiquitaire</strong></td><td>Le système doit…</td><td>Le système doit horodater chaque piste en temps universel.</td></tr>
<tr><td><strong>Événement</strong></td><td><em>Quand</em> [déclencheur], le système doit…</td><td>Quand une piste n’a pas été mise à jour depuis 5 minutes, le système doit la marquer comme périmée.</td></tr>
<tr><td><strong>État</strong></td><td><em>Tant que</em> [état], le système doit…</td><td>Tant que la liaison avec l’échelon supérieur est coupée, le système doit conserver les ordres sortants en file d’attente.</td></tr>
<tr><td><strong>Comportement indésirable</strong></td><td><em>Si</em> [condition anormale], <em>alors</em> le système doit…</td><td>Si un message reçu est mal formé, alors le système doit le rejeter et journaliser le rejet.</td></tr>
<tr><td><strong>Optionnel</strong></td><td><em>Là où</em> [option présente], le système doit…</td><td>Là où un module de traduction est installé, le système doit offrir l’ordre en français et en anglais.</td></tr>
</tbody></table></div>
<p>En français, le verbe d’obligation est <strong>doit</strong> (équivalent du <em>shall</em>); « devrait » signale un souhait, « peut » une permission. On s’y tient dans tout le document.</p>
<h4>Seuil et objectif</h4>
<p>Une exigence chiffrée porte souvent deux valeurs : le <strong>seuil</strong> (minimum acceptable) et l’<strong>objectif</strong> (valeur visée). Cela rejoint directement les mesures du module 9 : une bonne exigence de performance <em>est</em> une MOP avec son seuil.</p>`},
{t:'Les cas d’utilisation', h:`
<p>Un <strong>cas d’utilisation</strong> décrit comment un acteur atteint un but en interagissant avec le système. C’est le pont entre le CONOPS et les exigences fonctionnelles : on y découvre ce que le système doit faire en racontant ce que l’utilisateur veut accomplir.</p>
<h4>Gabarit (d’après Alistair Cockburn)</h4>
<div class="tw"><table><thead><tr><th>Champ</th><th>Exemple</th></tr></thead><tbody>
<tr><td><strong>Titre</strong> (verbe + objet, du point de vue de l’acteur)</td><td>Diffuser un ordre fragmentaire</td></tr>
<tr><td><strong>Acteur principal</strong></td><td>Officier des opérations (G3) de la brigade</td></tr>
<tr><td><strong>Parties prenantes et intérêts</strong></td><td>commandant (son intention est respectée); bataillons (ordre clair et à temps)</td></tr>
<tr><td><strong>Préconditions</strong></td><td>un ordre d’opération est en vigueur; l’utilisateur est authentifié avec le rôle G3</td></tr>
<tr><td><strong>Déclencheur</strong></td><td>le commandant décide de modifier la tâche d’un bataillon</td></tr>
<tr><td><strong>Scénario nominal</strong></td><td>1. L’officier sélectionne l’ordre en vigueur. 2. Le système affiche les tâches par unité. 3. L’officier modifie la tâche du bataillon. 4. Le système produit le brouillon de l’ordre fragmentaire et signale les conflits de synchronisation. 5. L’officier soumet au commandant. 6. Le commandant approuve. 7. Le système diffuse et suit les accusés de réception.</td></tr>
<tr><td><strong>Variantes et exceptions</strong></td><td>4a. Conflit détecté avec une mesure de coordination : le système propose de l’ajuster. 7a. Liaison coupée avec un bataillon : le système met l’ordre en file d’attente et alerte l’officier.</td></tr>
<tr><td><strong>Postconditions</strong> (garanties de succès)</td><td>l’ordre est diffusé, journalisé, et l’état des accusés de réception est visible</td></tr>
</tbody></table></div>
<h4>Bonnes pratiques</h4>
<ul>
<li>Le titre exprime le <strong>but de l’acteur</strong>, pas une fonction du logiciel (« Diffuser un ordre », pas « Écran de saisie »).</li>
<li>Chaque étape : <em>qui</em> fait <em>quoi</em>. Pas de détail d’interface (« clique sur le bouton vert »).</li>
<li>Les <strong>variantes</strong> sont l’endroit le plus riche : c’est là que surgissent le mode dégradé, les erreurs, les cas limites — et la moitié des exigences.</li>
<li>Un acteur peut être un <strong>autre système</strong> (une simulation, un capteur).</li>
</ul>
<h4>Récits utilisateur</h4>
<p>En développement agile, on écrit plus court : « <strong>En tant que</strong> [rôle], <strong>je veux</strong> [capacité] <strong>afin de</strong> [bénéfice] », avec des <strong>critères d’acceptation</strong> : « <em>Étant donné</em> [contexte], <em>quand</em> [action], <em>alors</em> [résultat] ». Les critères INVEST : indépendant, négociable, de valeur, estimable, suffisamment petit, testable. Un cas d’utilisation se découpe naturellement en plusieurs récits.</p>`},
{t:'Traçabilité, vérification et validation', h:`
<h4>La matrice de traçabilité</h4>
<p>Chaque exigence doit pouvoir répondre à deux questions : <em>d’où viens-tu?</em> (quel besoin, quel cas d’utilisation) et <em>comment sait-on que tu es satisfaite?</em> (quel essai). La <strong>matrice de traçabilité des exigences</strong> relie : besoin → exigence opérationnelle → exigence système → élément de conception → cas d’essai.</p>
<ul>
<li>Une exigence sans parent est suspecte : personne ne l’a demandée (surspécification).</li>
<li>Un besoin sans exigence fille est un trou.</li>
<li>Une exigence sans essai ne sera pas vérifiée.</li>
</ul>
<p>La traçabilité sert aussi à l’<strong>analyse d’impact</strong> : quand un besoin change, on voit immédiatement quelles exigences, quels composants et quels essais sont touchés.</p>
<h4>Quatre méthodes de vérification</h4>
<div class="tw"><table><thead><tr><th>Méthode</th><th>Principe</th><th>Exemple</th></tr></thead><tbody>
<tr><td><strong>Inspection</strong></td><td>examen visuel, lecture</td><td>le document d’interface existe et contient les champs prescrits</td></tr>
<tr><td><strong>Analyse</strong></td><td>calcul, modélisation, simulation</td><td>calcul de la charge du réseau pour 500 unités</td></tr>
<tr><td><strong>Démonstration</strong></td><td>on fait fonctionner et on observe, sans instrumentation</td><td>un opérateur diffuse un ordre de bout en bout</td></tr>
<tr><td><strong>Essai</strong></td><td>on mesure dans des conditions contrôlées</td><td>mesure du délai de génération sur 100 essais</td></tr>
</tbody></table></div>
<p>La méthode se choisit <strong>au moment d’écrire l’exigence</strong>. Si aucune ne s’applique, l’exigence n’est pas vérifiable et doit être réécrite.</p>
<h4>Vérifier n’est pas valider</h4>
<p><strong>Vérification</strong> : le système satisfait-il ses exigences? <strong>Validation</strong> : le système répond-il au besoin réel de l’utilisateur? On peut passer tous les essais et livrer un système inutile si les exigences étaient mauvaises. C’est exactement ici que la simulation, l’expérimentation et le wargaming servent : ils permettent de <strong>valider tôt</strong>, avec de vrais opérationnels, avant d’avoir tout construit.</p>
<h4>Prioriser</h4>
<p>La méthode <strong>MoSCoW</strong> classe : indispensable (<em>Must</em>), important (<em>Should</em>), souhaitable (<em>Could</em>), exclu pour cette version (<em>Won’t</em>). Si tout est indispensable, rien n’est priorisé.</p>`},
{t:'Le cadre : cycle en V, architecture et contexte canadien', h:`
<h4>Le cycle en V</h4>
<p>La branche descendante décompose : besoins → exigences système → architecture → conception détaillée. La branche montante intègre et vérifie : essais unitaires → intégration → vérification du système → validation opérationnelle. Chaque niveau de gauche a son vis-à-vis à droite : les exigences opérationnelles sont validées par les essais opérationnels.</p>
<p>Le V ne s’oppose pas à l’agilité : on peut parcourir de petits V à chaque incrément. Dans la défense, l’approche courante est hybride — un cadre d’exigences et de jalons de sécurité, avec un développement itératif à l’intérieur et des démonstrations fréquentes aux utilisateurs.</p>
<h4>Décrire une architecture</h4>
<ul>
<li><strong>NAF</strong> (cadre d’architecture de l’OTAN, version 4) et <strong>DoDAF</strong> (américain) : des « vues » normalisées — opérationnelle, capacitaire, système, etc.</li>
<li><strong>SysML</strong> : langage graphique de modélisation des systèmes (diagrammes d’exigences, de cas d’utilisation, de blocs, d’activités, de séquence, d’états…).</li>
<li><strong>Ingénierie des systèmes fondée sur les modèles</strong> (MBSE) : le modèle, et non le document, devient la référence.</li>
</ul>
<h4>L’approvisionnement de défense au Canada</h4>
<p>Un projet d’équipement majeur du MDN traverse cinq phases : <strong>identification → analyse des options → définition → mise en œuvre → clôture</strong>. Deux documents d’exigences y sont centraux :</p>
<ul>
<li>les <strong>exigences obligatoires de haut niveau</strong> : la poignée d’énoncés qui définissent la capacité recherchée;</li>
<li>l’<strong>énoncé des besoins opérationnels</strong> : le document détaillé qui traduit la lacune de capacité en exigences opérationnelles.</li>
</ul>
<p>Du côté de la recherche et du développement — le terrain de l’équipe visée —, on travaille plus en amont : preuves de concept, démonstrateurs, expérimentations qui servent à <em>découvrir</em> et à <em>préciser</em> les exigences avant qu’un projet les fige. Le spécialiste y joue le rôle d’interprète entre les militaires, les scientifiques de la défense et les développeurs.</p>
<div class="note"><strong>Phrase à garder pour l’entrevue.</strong> « Mon rôle est de partir d’un problème opérationnel, de le raconter en cas d’utilisation avec les utilisateurs, d’en tirer des exigences vérifiables, et de définir dès le départ les mesures et le scénario de simulation qui montreront si la solution aide réellement. »</div>`}
],
retenir:[
 'Besoin → exigence opérationnelle → exigence fonctionnelle et non fonctionnelle → contrainte. Une exigence dit quoi, jamais comment.',
 'Qualités : nécessaire, non ambiguë, singulière, réalisable, vérifiable. Verbe : « doit ».',
 'EARS : ubiquitaire; quand (événement); tant que (état); si… alors (indésirable); là où (optionnel).',
 'Cas d’utilisation : acteur, préconditions, déclencheur, scénario nominal, variantes, postconditions. Les variantes sont la mine d’exigences.',
 'Traçabilité : chaque exigence a un parent et un essai. Vérification : inspection, analyse, démonstration, essai.',
 'Vérifier (conforme aux exigences) ≠ valider (répond au besoin). La simulation et l’expérimentation valident tôt.'
],
sources:[
 'ISO/IEC/IEEE 29148:2018, Systems and software engineering — Requirements engineering.',
 'ISO/IEC/IEEE 15288:2023, System life cycle processes; INCOSE, Systems Engineering Handbook, 5ᵉ édition (2023).',
 'Mavin, A. et al., « Easy Approach to Requirements Syntax (EARS) », IEEE RE (2009).',
 'Cockburn, A., Writing Effective Use Cases, Addison-Wesley (2000).',
 'OTAN, NATO Architecture Framework version 4 (2018).',
 'MDN, Directive d’approbation de projet; pages publiques sur le processus d’approvisionnement de la défense.'
],
gloss:{
 'CONOPS':'Concept d’opération — description du besoin et de l’emploi en langage d’utilisateur.',
 'Exigence fonctionnelle':'Ce que le système doit faire.',
 'Exigence non fonctionnelle':'Qualité attendue : performance, sécurité, disponibilité, utilisabilité.',
 'EARS':'Easy Approach to Requirements Syntax — cinq gabarits de rédaction d’exigences.',
 'Cas d’utilisation':'Description de la façon dont un acteur atteint un but avec le système.',
 'Récit utilisateur':'« En tant que…, je veux…, afin de… ».',
 'INVEST':'Indépendant, négociable, de valeur, estimable, petit, testable.',
 'Matrice de traçabilité':'Tableau reliant besoins, exigences, conception et essais.',
 'IADT':'Inspection, analyse, démonstration, essai (test).',
 'MoSCoW':'Must, Should, Could, Won’t — méthode de priorisation.',
 'NAF':'NATO Architecture Framework.',
 'SysML':'Systems Modeling Language.',
 'MBSE':'Model-Based Systems Engineering.',
 'Énoncé des besoins opérationnels':'Document du MDN qui traduit une lacune de capacité en exigences opérationnelles.'
},
q:[
{t:'u', q:'Laquelle de ces formulations est une exigence correctement rédigée?', ok:'Quand une piste n’a pas été mise à jour depuis 5 minutes, le système doit la marquer comme périmée.', ko:['Le système doit être convivial et rapide.','Le système devrait, si possible, gérer les pistes périmées de façon robuste.','Le système doit utiliser une base de données PostgreSQL pour marquer les pistes périmées et/ou les supprimer.'], e:'Elle est singulière, chiffrée et vérifiable. Les autres sont vagues (« convivial », « si possible »), ou imposent une solution et combinent deux choses par « et/ou ».'},
{t:'u', q:'« Le système doit utiliser un grand modèle de langage pour résumer les comptes rendus. » Quel est le défaut principal?', ok:'Elle impose une solution (le comment) au lieu d’énoncer ce que le système doit accomplir', ko:['Elle n’emploie pas le bon verbe','Elle est trop courte','Elle devrait être une contrainte de sécurité'], e:'L’exigence serait : « Le système doit produire un résumé de N comptes rendus en moins de X secondes, contenant… ». Le choix de la technique appartient à la conception.'},
{t:'u', q:'À quel patron EARS correspond : « Tant que la liaison avec l’échelon supérieur est coupée, le système doit conserver les ordres sortants en file d’attente »?', ok:'État', ko:['Événement','Comportement indésirable','Optionnel'], e:'« Tant que » introduit un état qui dure. « Quand » introduit un événement; « si… alors », un comportement indésirable; « là où », une option.'},
{t:'u', q:'À quel patron EARS correspond : « Si un message reçu est mal formé, alors le système doit le rejeter et journaliser le rejet »?', ok:'Comportement indésirable', ko:['Ubiquitaire','État','Événement'], e:'Le patron « si… alors » traite les conditions anormales et les erreurs.'},
{t:'m', q:'Quels mots rendent une exigence invérifiable et sont à proscrire?', ok:['« convivial »','« rapide »','« etc. »','« si possible »'], ko:['« doit »','« en moins de 10 secondes »','« quand »'], e:'Un mot vague ne se teste pas. Un chiffre, un déclencheur et le verbe « doit » sont au contraire ce qu’on recherche.'},
{t:'u', q:'Un énoncé dit : « La brigade doit pouvoir diffuser un ordre fragmentaire à tous ses bataillons en moins de 30 minutes après la décision. » De quel niveau s’agit-il?', ok:'Une exigence opérationnelle', ko:['Une exigence fonctionnelle du système','Une contrainte','Un besoin brut'], e:'Elle dit ce que l’utilisateur doit pouvoir accomplir, sans dire ce que le système fait. Les exigences fonctionnelles en découlent.'},
{t:'o', q:'Remets dans l’ordre les champs d’un cas d’utilisation tels qu’on les déroule.', o:['Acteur principal','Préconditions','Déclencheur','Scénario nominal','Variantes et exceptions','Postconditions'], e:'Qui, dans quel état de départ, à la suite de quoi, comment ça se passe quand tout va bien, ce qui peut dévier, et l’état garanti à la fin.'},
{t:'u', q:'Quel titre de cas d’utilisation est le mieux formulé?', ok:'Diffuser un ordre fragmentaire', ko:['Écran de saisie des ordres','Module de messagerie','Base de données des ordres'], e:'Verbe et objet, du point de vue du but de l’acteur. Les autres décrivent des morceaux de logiciel.'},
{t:'u', q:'Dans un cas d’utilisation, où découvre-t-on le plus souvent le mode dégradé et la gestion des erreurs?', ok:'Dans les variantes et exceptions', ko:['Dans le titre','Dans les préconditions','Dans la liste des parties prenantes'], e:'Le scénario nominal décrit le cas où tout va bien; les variantes révèlent les pannes, les coupures et les cas limites.'},
{t:'u', q:'Dans la matrice de traçabilité, une exigence système n’a aucun parent. Que faut-il en conclure?', ok:'Elle est suspecte : personne ne l’a demandée; il faut trouver le besoin qu’elle sert ou la retirer', ko:['Elle est prioritaire','Elle est déjà vérifiée','Elle est une contrainte et n’a pas besoin de justification'], e:'Une exigence orpheline est souvent de la surspécification. Même une contrainte a une origine (une politique, une norme).'},
{t:'u', q:'Quelle méthode de vérification convient à : « Le système doit générer le brouillon en moins de 10 secondes dans 95 % des cas »?', ok:'L’essai, avec mesure sur un nombre suffisant de générations', ko:['L’inspection','La démonstration unique','Aucune : ce n’est pas vérifiable'], e:'Un pourcentage sur une durée exige des mesures répétées en conditions contrôlées : c’est un essai. Une seule démonstration ne dit rien du 95 %.'},
{t:'o', q:'Classe les méthodes de vérification de la moins à la plus instrumentée.', o:['Inspection','Démonstration','Essai'], e:'L’inspection examine; la démonstration fait fonctionner et observe; l’essai mesure. L’analyse, à part, procède par calcul ou modèle.'},
{t:'u', q:'Un système passe tous ses essais de vérification, mais les opérationnels refusent de l’utiliser parce qu’il ne correspond pas à leur façon de travailler. Qu’est-ce qui a manqué?', ok:'La validation : s’assurer tôt, avec les utilisateurs, que les exigences répondaient au besoin réel', ko:['La vérification','La traçabilité descendante vers les essais','Une méthode d’essai plus stricte'], e:'Vérifié mais pas valide : construit conformément à de mauvaises exigences. La simulation et l’expérimentation servent à valider tôt.'},
{t:'u', q:'Quelle forme a un récit utilisateur?', ok:'« En tant que [rôle], je veux [capacité] afin de [bénéfice] »', ko:['« Le système doit [fonction] »','« Si [condition], alors [réaction] »','« Étant donné [contexte], quand [action], alors [résultat] »'], e:'La dernière forme est celle des critères d’acceptation; « le système doit » est celle d’une exigence.'},
{t:'u', q:'Un commanditaire classe ses 40 exigences comme « indispensables ». Quel est le problème?', ok:'Rien n’est priorisé : il faut distinguer l’indispensable, l’important, le souhaitable et ce qui est exclu de la version', ko:['Aucun : c’est le signe d’un besoin bien compris','Il faut en ajouter d’autres pour équilibrer','Il faut les convertir en contraintes'], e:'La méthode MoSCoW n’a de sens que si les catégories sont réellement utilisées. Sinon, c’est le calendrier qui priorisera à ta place.'},
{t:'o', q:'Remets dans l’ordre les phases d’un projet d’équipement majeur du MDN.', o:['Identification','Analyse des options','Définition','Mise en œuvre','Clôture'], e:'Les cinq phases du processus d’approbation de projet de la Défense nationale.'},
{t:'u', q:'Dans le cycle en V, qu’est-ce qui fait face aux exigences opérationnelles sur la branche montante?', ok:'La validation opérationnelle (essais opérationnels)', ko:['Les essais unitaires','L’intégration des composants','La revue de code'], e:'Chaque niveau de décomposition a son vis-à-vis : exigences opérationnelles ↔ validation opérationnelle; conception détaillée ↔ essais unitaires.'},
{t:'m', q:'Qu’apporte la traçabilité lorsqu’un besoin change en cours de projet?', ok:['Voir quelles exigences sont touchées','Voir quels composants sont touchés','Voir quels essais doivent être refaits'], ko:['Supprimer automatiquement les exigences périmées','Éviter d’avoir à informer le client'], e:'C’est l’analyse d’impact. La traçabilité montre les dépendances; elle ne décide de rien à ta place.'}
]
});
