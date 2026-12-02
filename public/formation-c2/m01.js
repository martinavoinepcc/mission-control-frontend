FC2.mod({
id:'m01',
titre:'Fondements du commandement et contrôle',
requis:'Exigé — connaissance des systèmes de C2 et de la conduite des opérations',
duree:'environ 90 min',
objectifs:[
 'distinguer le commandement du contrôle, et expliquer pourquoi la distinction compte quand on conçoit un système;',
 'appliquer le modèle canadien de Pigeau et McCann (compétence, autorité, responsabilité);',
 'situer une décision dans la boucle OODA et dans les trois niveaux de la guerre;',
 'reconnaître les relations de commandement de l’OTAN (OPCOM, OPCON, TACOM, TACON) dans un cas concret;',
 'expliquer le commandement de mission et ce qu’il exige d’un outil d’aide à la décision.'
],
sections:[
{t:'Commandement et contrôle : deux choses différentes', h:`
<p>On dit « C2 » d’un seul souffle, mais les deux mots ne désignent pas la même chose. Dans la terminologie de l’OTAN, le <strong>commandement</strong> est l’autorité conférée à une personne des forces armées pour diriger, coordonner et contrôler des forces militaires. Le <strong>contrôle</strong> est l’autorité exercée par un commandant sur une partie des activités d’organisations subordonnées ou d’autres organisations, ce qui comprend la responsabilité de mettre en œuvre des ordres ou des directives.</p>
<p>En pratique : le commandement est <em>humain</em> — il porte l’intention, la décision, la responsabilité légale et morale. Le contrôle est l’ensemble des <em>structures et des processus</em> (états-majors, procédures, réseaux, logiciels, rythme de bataille) qui permettent de mettre cette intention en œuvre et de vérifier que l’action reste alignée sur elle.</p>
<div class="note"><strong>Pourquoi c’est important pour le poste.</strong> Un « système de C2 » n’exerce pas le commandement : il soutient le contrôle et informe le commandant. Un spécialiste qui confond les deux écrit des exigences qui cherchent à automatiser la décision au lieu de la soutenir.</div>
<h4>Le système de C2</h4>
<p>Un système de C2 comprend toujours quatre familles d’éléments : des <strong>personnes</strong> (commandant, état-major), des <strong>processus</strong> (planification, ciblage, évaluation), des <strong>structures</strong> (chaîne de commandement, postes de commandement) et des <strong>technologies</strong> (communications, systèmes d’information). La technologie est la partie la plus visible, pas la plus déterminante.</p>`},
{t:'Le modèle canadien : Pigeau et McCann', h:`
<p>Ross Pigeau et Carol McCann, chercheurs de Recherche et développement pour la défense Canada à Toronto, ont proposé au début des années 2000 une re-conceptualisation qui fait encore référence dans les Forces armées canadiennes (article principal : <em>Revue militaire canadienne</em>, printemps 2002).</p>
<ul>
<li><strong>Commandement</strong> : « l’expression créative de la volonté humaine nécessaire à l’accomplissement de la mission ».</li>
<li><strong>Contrôle</strong> : « les structures et les processus conçus par le commandement pour lui permettre de s’exercer et pour gérer le risque ».</li>
<li><strong>C2</strong> : « l’établissement d’une intention commune en vue de réaliser une action coordonnée ».</li>
</ul>
<h4>Le modèle CAR</h4>
<p>La capacité de commander se décrit par trois dimensions :</p>
<div class="tw"><table><thead><tr><th>Dimension</th><th>Contenu</th></tr></thead><tbody>
<tr><td><strong>C</strong>ompétence</td><td>physique, intellectuelle, émotionnelle, interpersonnelle</td></tr>
<tr><td><strong>A</strong>utorité</td><td>légale (conférée par l’organisation) et personnelle (gagnée auprès des pairs et des subordonnés)</td></tr>
<tr><td><strong>R</strong>esponsabilité</td><td>extrinsèque (obligation de rendre compte) et intrinsèque (engagement moral envers la mission)</td></tr>
</tbody></table></div>
<p>Le commandement est <strong>équilibré</strong> quand les trois dimensions sont proportionnées. Les déséquilibres sont instructifs : beaucoup d’autorité avec peu de responsabilité intrinsèque donne un commandement <em>dangereux</em>; beaucoup de responsabilité avec peu d’autorité donne un commandement <em>inefficace</em>.</p>
<p><strong>L’intention commune</strong> a deux parties : l’intention <em>explicite</em> (ordres, briefings, ce qui est dit et écrit) et l’intention <em>implicite</em> (doctrine partagée, formation, culture, attentes non dites). Plus l’intention implicite est riche, plus les ordres peuvent être courts.</p>`},
{t:'La boucle de décision : OODA', h:`
<p>John Boyd, colonel de l’aviation américaine, a décrit la décision au combat comme un cycle : <strong>Observer → Orienter → Décider → Agir</strong>. L’avantage ne vient pas d’aller vite à chaque étape, mais de parcourir le cycle de façon plus pertinente que l’adversaire, jusqu’à ce que ses décisions portent sur une situation qui n’existe déjà plus.</p>
<p>L’étape critique est <strong>l’orientation</strong> : c’est là que l’information observée est interprétée à travers l’expérience, la culture, la doctrine et l’analyse. Deux états-majors qui reçoivent la même image opérationnelle peuvent s’orienter différemment.</p>
<div class="tw"><table><thead><tr><th>Étape</th><th>Ce que fait un système de C2</th><th>Exemple d’aide par l’IA</th></tr></thead><tbody>
<tr><td>Observer</td><td>collecte, capteurs, comptes rendus</td><td>tri et corrélation de pistes</td></tr>
<tr><td>Orienter</td><td>image opérationnelle commune, fusion, analyse</td><td>résumé de comptes rendus, détection d’anomalies</td></tr>
<tr><td>Décider</td><td>planification, comparaison de plans d’action</td><td>génération et comparaison d’options</td></tr>
<tr><td>Agir</td><td>ordres, synchronisation, suivi</td><td>rédaction d’ordres, suivi d’exécution</td></tr>
</tbody></table></div>
<p>L’offre de Thales parle d’IA « en soutien à la prise de décision » : en entrevue, situe toujours une fonction proposée dans cette boucle et précise que la décision reste au commandant.</p>`},
{t:'Niveaux de la guerre et relations de commandement', h:`
<h4>Trois niveaux</h4>
<ul>
<li><strong>Stratégique</strong> : objectifs nationaux ou de l’Alliance, emploi de tous les instruments de puissance.</li>
<li><strong>Opératif</strong> : campagnes et opérations majeures; c’est le niveau qui relie les objectifs stratégiques aux actions tactiques.</li>
<li><strong>Tactique</strong> : batailles et engagements; emploi des unités.</li>
</ul>
<p>Les niveaux se définissent par l’<em>effet recherché</em>, pas par la taille de l’unité : une petite équipe peut produire un effet stratégique.</p>
<h4>Relations de commandement de l’OTAN</h4>
<div class="tw"><table><thead><tr><th>Sigle</th><th>Ce que l’autorité permet</th><th>Ce qu’elle ne permet pas</th></tr></thead><tbody>
<tr><td><strong>FULLCOM</strong> — commandement intégral</td><td>tout : opérations, administration, logistique</td><td>n’existe qu’au sein d’une nation; l’OTAN ne l’a jamais</td></tr>
<tr><td><strong>OPCOM</strong> — commandement opérationnel</td><td>assigner des missions ou des tâches, déployer des unités, réaffecter des forces, conserver ou déléguer l’OPCON et le TACON</td><td>pas de responsabilité administrative ni logistique</td></tr>
<tr><td><strong>OPCON</strong> — contrôle opérationnel</td><td>diriger les forces pour des missions ou tâches précises, généralement limitées par la fonction, le temps ou le lieu; déployer les unités; conserver ou déléguer le TACON</td><td>pas d’emploi séparé des éléments d’une unité; pas d’administration ni de logistique</td></tr>
<tr><td><strong>TACOM</strong> — commandement tactique</td><td>assigner des tâches aux forces sous son commandement pour accomplir la mission fixée par l’autorité supérieure</td><td>ne change pas la mission</td></tr>
<tr><td><strong>TACON</strong> — contrôle tactique</td><td>direction et contrôle détaillés, généralement locaux, des mouvements ou manœuvres nécessaires à l’exécution</td><td>ni mission ni tâche nouvelle</td></tr>
</tbody></table></div>
<p>Moyen mnémotechnique : <strong>COM</strong> = on peut assigner (missions pour OPCOM, tâches pour TACOM); <strong>CON</strong> = on dirige ce qui a déjà été assigné. Les nations qui contribuent à une opération de l’OTAN transfèrent normalement l’OPCOM ou l’OPCON, jamais le commandement intégral.</p>`},
{t:'Le commandement de mission', h:`
<p>Le <strong>commandement de mission</strong> (<em>mission command</em>, héritier de l’<em>Auftragstaktik</em> prussienne) est la philosophie de commandement des armées occidentales : le supérieur dit <em>quoi</em> accomplir et <em>pourquoi</em>, et laisse au subordonné le <em>comment</em>. Il repose sur l’<strong>intention du commandant</strong> : un énoncé clair et concis du but de l’opération et de l’état final recherché.</p>
<p>La publication américaine ADP 6-0 énumère sept principes : <strong>compétence, confiance mutuelle, compréhension partagée, intention du commandant, ordres de mission, initiative disciplinée, acceptation du risque</strong>.</p>
<h4>Contrôle centralisé ou décentralisé?</h4>
<p>Le contraire du commandement de mission est le <em>contrôle détaillé</em>. Aucun n’est toujours bon : la défense aérienne ou l’emploi d’armes à effets stratégiques demandent un contrôle serré; une opération terrestre dispersée avec des communications contestées demande de la décentralisation. Les travaux de l’OTAN sur l’agilité du C2 (groupe SAS-065) décrivent cinq approches, de la moins à la plus mature en réseau : <strong>conflictuelle, déconflictée, coordonnée, collaborative, périphérique (<em>edge</em>)</strong>. Elles se distinguent par trois variables : la répartition des droits de décision, les schémas d’interaction entre entités, et la diffusion de l’information.</p>
<div class="note"><strong>Conséquence pour un outil.</strong> Un système de C2 qui exige une liaison permanente avec l’échelon supérieur contredit le commandement de mission. Une bonne exigence prévoit le mode dégradé : que peut faire le subordonné, avec quelles données, quand le réseau est coupé?</div>
<h4>Étendue du contrôle et rythme de bataille</h4>
<p>L’<em>étendue du contrôle</em> est le nombre de subordonnés directs qu’un commandant peut diriger efficacement (classiquement de trois à cinq). Le <em>rythme de bataille</em> est le cycle quotidien des réunions, comptes rendus et décisions d’un quartier général; il synchronise les fonctions de l’état-major et rythme ce qu’un système doit produire, et quand.</p>`}
],
retenir:[
 'Le commandement est humain (volonté, intention, responsabilité); le contrôle est fait de structures et de processus qui gèrent le risque.',
 'Pigeau et McCann : C2 = établissement d’une intention commune pour une action coordonnée; capacité de commandement = compétence, autorité, responsabilité.',
 'Dans OODA, l’orientation est l’étape décisive; c’est aussi là que l’aide à la décision apporte le plus et risque le plus.',
 'OPCOM assigne des missions, OPCON dirige des forces pour des tâches limitées, TACOM assigne des tâches, TACON dirige les mouvements locaux; le commandement intégral reste national.',
 'Le commandement de mission exige une intention claire et des outils qui fonctionnent en mode dégradé.'
],
sources:[
 'Pigeau, R. et McCann, C., « Une nouvelle conceptualisation du commandement et du contrôle », Revue militaire canadienne, vol. 3, nᵒ 1, printemps 2002.',
 'OTAN, AJP-01 Allied Joint Doctrine, édition F (décembre 2022); AAP-06, glossaire OTAN de termes et définitions.',
 'US Army, ADP 6-0 Mission Command: Command and Control of Army Forces (2019).',
 'OTAN STO, SAS-065, NATO NEC C2 Maturity Model (2010).',
 'Boyd, J., « The Essence of Winning and Losing » (1996).'
],
gloss:{
 'C2':'Commandement et contrôle.',
 'CAR':'Compétence, autorité, responsabilité — modèle de Pigeau et McCann.',
 'OODA':'Observer, orienter, décider, agir — boucle de décision de John Boyd.',
 'FULLCOM':'Commandement intégral; reste toujours national.',
 'OPCOM':'Commandement opérationnel : assigner des missions, déployer et réaffecter des forces.',
 'OPCON':'Contrôle opérationnel : diriger des forces pour des missions ou tâches limitées par la fonction, le temps ou le lieu.',
 'TACOM':'Commandement tactique : assigner des tâches pour accomplir la mission fixée par l’échelon supérieur.',
 'TACON':'Contrôle tactique : direction détaillée et locale des mouvements et manœuvres.',
 'Intention du commandant':'Énoncé concis du but de l’opération et de l’état final recherché.',
 'Rythme de bataille':'Cycle quotidien des réunions, comptes rendus et décisions d’un quartier général.'
},
q:[
{t:'u', q:'Selon Pigeau et McCann, quelle est la définition du commandement?', ok:'L’expression créative de la volonté humaine nécessaire à l’accomplissement de la mission', ko:['L’autorité légale d’un officier sur ses subordonnés','Les structures et processus qui permettent de gérer le risque','L’établissement d’une intention commune en vue d’une action coordonnée'], e:'La définition insiste sur la volonté humaine et la créativité. Les structures et processus définissent le contrôle; l’intention commune définit le C2 dans son ensemble.'},
{t:'u', q:'Un officier reçoit une grande autorité légale, est très compétent, mais ne se sent aucunement engagé envers la mission ni tenu de rendre des comptes. Dans le modèle CAR, ce commandement est :', ok:'dangereux', ko:['inefficace','équilibré','décentralisé'], e:'Autorité élevée et responsabilité faible : risque d’abus d’autorité, donc commandement dangereux. Le cas inverse (responsabilité sans autorité) est inefficace.'},
{t:'m', q:'Lesquels de ces éléments relèvent de l’intention <em>implicite</em> au sens de Pigeau et McCann?', ok:['La doctrine partagée par les membres de l’unité','Les attentes culturelles propres à l’organisation','L’expérience acquise à l’entraînement collectif'], ko:['L’ordre d’opération écrit','Le briefing oral du commandant avant l’opération'], e:'L’intention explicite est ce qui est dit ou écrit (ordres, briefings). L’intention implicite est tout ce qui n’a pas besoin d’être dit : doctrine, culture, expérience commune.'},
{t:'u', q:'Dans la boucle OODA, pourquoi l’orientation est-elle considérée comme l’étape décisive?', ok:'Parce que c’est là que l’information est interprétée à travers l’expérience, la culture et la doctrine, ce qui conditionne toutes les autres étapes', ko:['Parce que c’est l’étape la plus longue et qu’il faut donc l’automatiser entièrement','Parce que c’est la seule étape où le commandant intervient','Parce qu’elle remplace la décision quand le temps manque'], e:'Boyd place l’orientation au centre : elle façonne ce qu’on observe, ce qu’on décide et la manière d’agir. Ce n’est pas une question de durée.'},
{t:'o', q:'Classe ces relations de commandement de la plus étendue à la plus restreinte.', o:['FULLCOM','OPCOM','OPCON','TACON'], e:'Le commandement intégral couvre tout, y compris l’administration. L’OPCOM permet d’assigner des missions et de réaffecter des forces; l’OPCON dirige des forces pour des tâches limitées; le TACON se limite à la direction locale des mouvements.'},
{t:'u', q:'Un bataillon canadien est placé sous OPCON d’une brigade multinationale. Le commandant de brigade veut détacher une compagnie de ce bataillon pour l’employer séparément dans un autre secteur, sous une autre unité. Que dit la doctrine?', ok:'L’OPCON ne donne pas, en soi, l’autorité d’employer séparément les éléments de l’unité : il faut l’accord de l’autorité qui détient l’OPCOM ou le commandement national', ko:['C’est permis : l’OPCON donne tous les pouvoirs sauf la logistique','C’est permis seulement si la compagnie reste sous TACON canadien','C’est interdit dans tous les cas, même avec l’accord du Canada'], e:'La définition de l’OPCON exclut expressément l’emploi séparé des éléments constitutifs des unités. Ce n’est pas impossible, mais cela exige une autorité plus étendue.'},
{t:'u', q:'Quelle relation de commandement une nation ne transfère-t-elle jamais à un commandant de l’OTAN?', ok:'Le commandement intégral (FULLCOM)', ko:['Le commandement opérationnel (OPCOM)','Le contrôle opérationnel (OPCON)','Le contrôle tactique (TACON)'], e:'Le commandement intégral couvre tous les aspects, dont l’administration et la discipline; il reste national. Les nations transfèrent normalement l’OPCOM ou l’OPCON.'},
{t:'m', q:'Lesquels font partie des sept principes du commandement de mission selon ADP 6-0?', ok:['Confiance mutuelle','Compréhension partagée','Initiative disciplinée','Acceptation du risque'], ko:['Contrôle détaillé','Unité de doctrine','Centralisation de l’exécution'], e:'Les sept principes : compétence, confiance mutuelle, compréhension partagée, intention du commandant, ordres de mission, initiative disciplinée, acceptation du risque.'},
{t:'u', q:'Tu rédiges les exigences d’un outil de C2 tactique. Laquelle est la plus cohérente avec le commandement de mission?', ok:'Quand la liaison avec l’échelon supérieur est perdue, le système doit permettre au subordonné de continuer à planifier et à suivre son opération avec les dernières données reçues', ko:['Le système doit bloquer toute action d’un subordonné qui n’a pas été approuvée en temps réel par l’échelon supérieur','Le système doit transmettre au commandant supérieur la position de chaque soldat chaque seconde','Le système doit générer et diffuser automatiquement l’ordre sans intervention du commandant'], e:'Le commandement de mission suppose que le subordonné agit dans l’intention du supérieur même sans liaison. Un outil qui exige une approbation permanente impose un contrôle détaillé.'},
{t:'u', q:'Qu’est-ce qui définit le niveau (stratégique, opératif, tactique) auquel se situe une action?', ok:'L’effet recherché et l’objectif auquel elle contribue', ko:['La taille de l’unité qui l’exécute','Le grade du commandant','Le type de système d’arme employé'], e:'Les niveaux se distinguent par la nature des objectifs. Une petite unité peut produire un effet stratégique.'},
{t:'u', q:'Quel niveau relie les objectifs stratégiques aux actions tactiques par la conception de campagnes et d’opérations majeures?', ok:'Le niveau opératif', ko:['Le niveau tactique','Le niveau stratégique militaire','Le niveau politique'], e:'C’est le rôle propre du niveau opératif : ordonner les actions tactiques dans le temps et l’espace pour atteindre les objectifs stratégiques.'},
{t:'m', q:'Selon les travaux de l’OTAN sur l’agilité du C2 (SAS-065), quelles variables distinguent les approches de C2 entre elles?', ok:['La répartition des droits de décision','Les schémas d’interaction entre les entités','La diffusion de l’information'], ko:['Le budget consacré aux systèmes d’information','Le nombre de niveaux hiérarchiques','Le type de réseau radio utilisé'], e:'Ces trois dimensions forment « l’espace des approches de C2 ». Une approche périphérique répartit largement les droits de décision, ne contraint pas les interactions et diffuse largement l’information.'},
{t:'o', q:'Classe les approches de C2 du modèle de maturité de l’OTAN, de la moins à la plus intégrée.', o:['Conflictuelle','Déconflictée','Coordonnée','Collaborative','Périphérique (edge)'], e:'Conflictuelle : aucune interaction. Déconflictée : on évite de se nuire. Coordonnée : on relie certains plans. Collaborative : plan commun. Périphérique : auto-synchronisation.'},
{t:'u', q:'Un fournisseur affirme : « Notre système de C2 commande la brigade. » Quelle est la meilleure critique?', ok:'Un système soutient le contrôle et informe le commandant; le commandement reste une fonction humaine qui porte l’intention et la responsabilité', ko:['C’est exact pourvu que le système soit certifié par l’OTAN','C’est faux, parce que seuls les systèmes de niveau stratégique commandent','C’est exact si le système intègre de l’intelligence artificielle'], e:'La distinction commandement (humain) et contrôle (structures et processus) est le cœur du module. Aucune certification ne transfère la responsabilité du commandement à un logiciel.'},
{t:'u', q:'Qu’est-ce que le « rythme de bataille » d’un quartier général?', ok:'Le cycle récurrent des réunions, comptes rendus et décisions qui synchronise le travail de l’état-major', ko:['La vitesse de progression des unités de manœuvre','La cadence de tir autorisée par les règles d’engagement','Le délai entre deux relèves de personnel'], e:'Le rythme de bataille organise le temps de l’état-major et détermine quand un système doit livrer ses produits (points de situation, synchronisation, décisions).'},
{t:'u', q:'Un commandant de force opérationnelle détient le TACOM sur une unité. Que peut-il faire?', ok:'Lui assigner des tâches pour accomplir la mission fixée par l’autorité supérieure', ko:['Lui donner une nouvelle mission différente de celle fixée par l’autorité supérieure','Réaffecter ses éléments à un autre commandement','Diriger son administration et sa discipline'], e:'Le TACOM permet d’assigner des tâches dans le cadre de la mission déjà fixée. Changer la mission ou réaffecter des forces relève de l’OPCOM.'},
{t:'u', q:'Selon Pigeau et McCann, à quoi sert fondamentalement le contrôle?', ok:'À permettre au commandement de s’exercer et à gérer le risque', ko:['À remplacer le commandement lorsque le commandant est absent','À surveiller les subordonnés pour sanctionner les écarts','À transmettre les ordres le plus rapidement possible'], e:'Le contrôle est subordonné au commandement : ce sont des structures et processus conçus par lui, pour lui, et pour gérer le risque.'}
]
});
