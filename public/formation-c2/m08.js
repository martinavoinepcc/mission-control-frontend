FC2.mod({
id:'m08',
titre:'Le wargaming professionnel',
requis:'Atout — wargaming et expérimentation opérationnelle',
duree:'environ 100 min',
objectifs:[
 'définir un wargame et le distinguer d’une simulation, d’un exercice et d’une analyse;',
 'choisir un type de jeu (séminaire, matriciel, à règles, assisté par ordinateur) selon l’objectif;',
 'expliquer le rôle des cellules (bleue, rouge, blanche, verte) et les méthodes d’arbitrage;',
 'dérouler le cycle de vie d’un wargame : concevoir, développer, exécuter, analyser;',
 'dire ce qu’un wargame peut conclure et ce qu’il ne peut pas.'
],
sections:[
{t:'Ce qu’est un wargame — et ce qu’il n’est pas', h:`
<p>Le Manuel de wargaming de l’OTAN (2023) définit les wargames comme <em>des représentations d’un conflit ou d’une compétition dans un environnement où l’on peut échouer sans danger, dans lesquelles des personnes prennent des décisions et font face aux conséquences de ces décisions</em>.</p>
<p>La définition classique de Peter Perla va dans le même sens : un modèle ou une simulation de guerre qui n’emploie pas de forces réelles, et dont le déroulement <em>affecte et est affecté par</em> les décisions de joueurs représentant les camps opposés.</p>
<p>Trois ingrédients sont donc indispensables :</p>
<ul>
<li><strong>des joueurs humains</strong> qui décident;</li>
<li><strong>un adversaire qui pense</strong> et réagit;</li>
<li><strong>des conséquences</strong> : les décisions changent la suite.</li>
</ul>
<div class="tw"><table><thead><tr><th></th><th>Décisions humaines au centre?</th><th>Adversaire actif?</th><th>Ce qu’on obtient</th></tr></thead><tbody>
<tr><td><strong>Wargame</strong></td><td>oui</td><td>oui</td><td>des intuitions sur les décisions, les risques, les options</td></tr>
<tr><td><strong>Simulation (exécutions répétées)</strong></td><td>non</td><td>scénarisé ou modélisé</td><td>des distributions de résultats</td></tr>
<tr><td><strong>Exercice</strong></td><td>oui</td><td>souvent scénarisé</td><td>l’entraînement d’une audience à des procédures</td></tr>
<tr><td><strong>Analyse</strong></td><td>non</td><td>non</td><td>des réponses quantifiées à une question bornée</td></tr>
</tbody></table></div>
<p>Une simulation peut <em>soutenir</em> un wargame (comme moteur d’arbitrage), mais faire tourner un logiciel sans joueurs qui décident n’est pas du wargaming.</p>`},
{t:'Pourquoi jouer, et quel type de jeu', h:`
<h4>Deux grandes finalités</h4>
<ul>
<li><strong>Éducative ou d’entraînement</strong> — le produit, ce sont des joueurs plus compétents.</li>
<li><strong>Analytique</strong> — le produit, ce sont des connaissances : explorer un problème, éprouver un plan ou un concept, comparer des options.</li>
</ul>
<p>La finalité commande toute la conception. Un jeu éducatif cherche l’engagement et la variété; un jeu analytique cherche la traçabilité : qui a décidé quoi, pourquoi, avec quelle information.</p>
<h4>Les formats</h4>
<div class="tw"><table><thead><tr><th>Format</th><th>Principe</th><th>Idéal pour</th><th>Limite</th></tr></thead><tbody>
<tr><td><strong>Séminaire</strong></td><td>discussion structurée autour d’un scénario; arbitrage par des experts</td><td>problèmes nouveaux, niveau stratégique, peu de temps</td><td>peu de rigueur; les voix fortes dominent</td></tr>
<tr><td><strong>Matriciel</strong></td><td>chaque joueur propose une action et des arguments pour qu’elle réussisse; les autres ajoutent des arguments contre; l’arbitre tranche, souvent avec un jet de dés pondéré</td><td>situations à nombreux acteurs, facteurs non militaires, zone grise</td><td>dépend de la qualité de l’animation</td></tr>
<tr><td><strong>À règles (Kriegsspiel)</strong></td><td>carte, pions, tables de résultats</td><td>niveau tactique et opératif, comparaison rigoureuse</td><td>long à concevoir; les règles orientent les résultats</td></tr>
<tr><td><strong>Assisté par ordinateur</strong></td><td>une simulation calcule mouvements et résultats</td><td>grande échelle, détail, répétabilité</td><td>opacité : on fait trop confiance à la « boîte noire »</td></tr>
</tbody></table></div>
<p>Autre distinction utile : un jeu <strong>ouvert</strong> montre toute l’information à tous; un jeu <strong>fermé</strong> (ou à double insu) ne donne à chaque camp que ce qu’il aurait réellement su — indispensable si le brouillard de la guerre est au cœur de la question.</p>
<p>Repère historique : le <em>Kriegsspiel</em> prussien du lieutenant von Reisswitz (1824) est l’ancêtre du wargame professionnel. On y trouvait déjà les deux écoles d’arbitrage : le jeu « rigide », à règles et à tables, et le jeu « libre », où un arbitre expérimenté tranche.</p>`},
{t:'Les cellules et l’arbitrage', h:`
<h4>Les cellules</h4>
<div class="tw"><table><thead><tr><th>Cellule</th><th>Rôle</th></tr></thead><tbody>
<tr><td><strong>Bleue</strong></td><td>nos forces et leur commandement</td></tr>
<tr><td><strong>Rouge</strong></td><td>l’adversaire — joué par des gens qui cherchent à gagner selon sa logique, pas à se conformer au plan bleu</td></tr>
<tr><td><strong>Blanche</strong></td><td>contrôle : direction du jeu, arbitrage, gestion du temps, injection d’événements</td></tr>
<tr><td><strong>Verte</strong></td><td>alliés, partenaires, acteurs neutres, population, organisations civiles</td></tr>
</tbody></table></div>
<p>Selon le jeu, d’autres couleurs apparaissent pour des acteurs particuliers. S’y ajoutent, hors jeu : le <strong>commanditaire</strong> (qui pose la question), le <strong>directeur du jeu</strong>, les <strong>analystes</strong> et les <strong>preneurs de notes</strong>.</p>
<p>Une cellule rouge complaisante est le défaut le plus répandu. Le rouge doit avoir ses propres objectifs, sa propre doctrine, et la liberté de surprendre. Ne pas confondre avec le <strong>red teaming</strong>, qui est l’examen critique indépendant d’un plan ou d’une organisation, sans nécessairement de jeu.</p>
<h4>L’arbitrage</h4>
<p>L’arbitrage détermine le résultat des actions des joueurs. Quatre méthodes, du plus souple au plus formel :</p>
<ul>
<li><strong>Libre</strong> — le jugement d’experts.</li>
<li><strong>Semi-rigide</strong> — des règles ou des tables comme guide, que l’arbitre peut ajuster.</li>
<li><strong>Rigide</strong> — règles et tables appliquées strictement.</li>
<li><strong>Consensuel</strong> — les joueurs s’entendent sur l’issue plausible; fréquent en séminaire.</li>
</ul>
<p>Deux principes s’appliquent à toutes : l’arbitrage doit être <strong>transparent</strong> (les joueurs doivent pouvoir comprendre pourquoi) et <strong>enregistré</strong> (l’analyste doit pouvoir distinguer ce qui vient des décisions de ce qui vient du dé).</p>
<h4>L’arbitrage matriciel en pratique</h4>
<p>Le joueur énonce : <em>action — effet attendu — raisons pour lesquelles elle réussira</em>. Les autres donnent des raisons contraires. L’arbitre fixe une probabilité de réussite selon le poids des arguments, puis lance les dés. Ce qui compte pour l’analyse, ce ne sont pas les dés mais la <strong>liste des arguments</strong> : elle révèle les hypothèses des joueurs.</p>`},
{t:'Le cycle de vie : concevoir, développer, exécuter, analyser', h:`
<p>Le manuel de l’OTAN décrit quatre phases : <strong>concevoir → développer → exécuter → analyser</strong>.</p>
<h4>1. Concevoir</h4>
<ul>
<li>Préciser avec le commanditaire le <strong>problème</strong> et les <strong>objectifs</strong>. Un objectif vague (« explorer la défense de l’Arctique ») ne se joue pas; une question bornée, si.</li>
<li>Vérifier que le wargame est le bon outil : s’il n’y a pas de décision humaine en jeu, une analyse ou une simulation suffit.</li>
<li>Choisir le format, les cellules, le niveau, le découpage du temps (tours, pas de temps), ouvert ou fermé.</li>
<li>Écrire le <strong>plan de collecte et d’analyse des données</strong> <em>maintenant</em>, pas après le jeu : quelles observations répondront à quelles questions.</li>
</ul>
<h4>2. Développer</h4>
<p>Scénario, ordre de bataille, cartes, règles, aides de jeu, outils d’arbitrage. Puis <strong>essai à blanc</strong> (<em>playtest</em>) : on joue le jeu avec des cobayes pour trouver ce qui casse. Un jeu jamais testé échoue devant le commanditaire.</p>
<h4>3. Exécuter</h4>
<p>Briefing d’entrée, tours de jeu (planification des cellules → soumission des actions → arbitrage → retour de situation), et à la fin de chaque journée une <strong>séance à chaud</strong> pour recueillir les impressions tant qu’elles sont fraîches.</p>
<h4>4. Analyser</h4>
<p>Exploiter les décisions, les arguments, les observations; chercher les <em>constantes</em> entre cellules et entre tours; rédiger le rapport en distinguant <strong>observations</strong> (ce qui s’est passé), <strong>constats</strong> (ce que cela signifie) et <strong>recommandations</strong>.</p>
<div class="note"><strong>Outils.</strong> L’atelier « Wargame » de Mission Control suit ce cycle : objectifs, cellules, tours avec arguments et arbitrage enregistrés, observations d’évaluateurs, rapport.</div>`},
{t:'Ce qu’un wargame peut dire, et ses pièges', h:`
<h4>La validité</h4>
<p>Un wargame <strong>n’est pas prédictif</strong> et n’est <strong>pas reproductible</strong> : d’autres joueurs, un autre jour, joueraient autrement. Il ne produit pas de preuve statistique. Ce qu’il produit de valable :</p>
<ul>
<li>des <strong>décisions</strong> et leurs justifications — ce que des professionnels feraient et pourquoi;</li>
<li>des <strong>problèmes non anticipés</strong> — frictions, dépendances, lacunes d’un plan;</li>
<li>des <strong>hypothèses</strong> à tester ensuite par d’autres méthodes.</li>
</ul>
<p>D’où le <strong>cycle de recherche</strong> décrit par Perla : wargames, exercices et analyses se nourrissent mutuellement. Le wargame fait émerger les questions et les hypothèses; l’analyse et la simulation les quantifient; l’exercice les confronte au réel; et les résultats alimentent le jeu suivant.</p>
<h4>Les pièges classiques</h4>
<ul>
<li><strong>Le jeu de démonstration.</strong> Conçu pour confirmer une conclusion déjà choisie. Signes : rouge bridé, résultats défavorables « rejoués », objectifs formulés comme des affirmations.</li>
<li><strong>Le chiffre trompeur.</strong> Rapporter « Bleu gagne dans 70 % des cas » à partir de trois parties.</li>
<li><strong>La boîte noire.</strong> Accepter le résultat d’un modèle que personne dans la salle ne peut expliquer.</li>
<li><strong>Le combat contre le scénario.</strong> Des joueurs qui contestent les hypothèses au lieu de jouer; se prévient par un bon briefing et l’adhésion du commanditaire.</li>
<li><strong>L’effet de fin de partie.</strong> Les joueurs prennent des risques insensés au dernier tour parce qu’il n’y a pas de lendemain; on masque donc le nombre de tours.</li>
</ul>
<p>La règle déontologique de la profession : <strong>le concepteur doit pouvoir dire non</strong> à un commanditaire qui veut un résultat plutôt qu’une réponse.</p>`}
],
retenir:[
 'Wargame = joueurs humains qui décident + adversaire qui pense + conséquences. Sans décisions humaines, ce n’est pas un wargame.',
 'Finalité éducative ou analytique; formats : séminaire, matriciel, à règles, assisté par ordinateur; ouvert ou fermé.',
 'Cellules : bleue, rouge, blanche (contrôle et arbitrage), verte. Un rouge libre de surprendre est indispensable.',
 'Arbitrage libre, semi-rigide, rigide ou consensuel — toujours transparent et enregistré.',
 'Cycle de l’OTAN : concevoir, développer, exécuter, analyser. Le plan de collecte s’écrit à la conception; le jeu se teste avant.',
 'Un wargame n’est ni prédictif ni reproductible : il produit des intuitions et des hypothèses, que l’analyse et l’exercice éprouvent ensuite.'
],
sources:[
 'OTAN, Commandement allié Transformation, NATO Wargaming Handbook (2023).',
 'UK Ministry of Defence, Wargaming Handbook, Development, Concepts and Doctrine Centre (2017).',
 'Perla, P., The Art of Wargaming, Naval Institute Press (1990).',
 'Perla, P. et al., « Wargaming and the Cycle of Research and Learning » (2019).',
 'Longley-Brown, G., Successful Professional Wargames: A Practitioner’s Handbook (2019).',
 'Curry, J. et Price, T., Matrix Games for Modern Wargaming (2014).'
],
gloss:{
 'Wargame':'Représentation d’un conflit où des personnes décident et font face aux conséquences, sans forces réelles.',
 'Cellule blanche':'Contrôle du jeu : direction, arbitrage, temps, événements.',
 'Cellule rouge':'Joueurs représentant l’adversaire.',
 'Cellule verte':'Alliés, partenaires, acteurs neutres et civils.',
 'Arbitrage':'Détermination du résultat des actions des joueurs.',
 'Jeu matriciel':'Jeu où les actions sont arbitrées à partir d’arguments pour et contre.',
 'Kriegsspiel':'Wargame prussien à règles (von Reisswitz, 1824).',
 'Jeu fermé':'Jeu où chaque camp ne reçoit que l’information qu’il aurait réellement.',
 'Red teaming':'Examen critique indépendant d’un plan ou d’une organisation.',
 'Séance à chaud':'Hot wash — recueil immédiat des impressions après une période de jeu.',
 'Essai à blanc':'Playtest — partie d’essai pour éprouver le jeu avant l’exécution.'
},
q:[
{t:'m', q:'Quels éléments sont indispensables pour qu’une activité soit un wargame?', ok:['Des joueurs humains qui prennent des décisions','Un adversaire qui réagit','Des conséquences qui modifient la suite du jeu'], ko:['Un logiciel de simulation','Un terrain en 3D','Un résultat chiffré reproductible'], e:'Un wargame peut se jouer sur une carte en papier. Sans décisions humaines face à un adversaire actif, ce n’en est pas un.'},
{t:'u', q:'Une équipe fait tourner 500 fois une simulation de campagne sans intervention humaine et présente la distribution des résultats. De quoi s’agit-il?', ok:'D’une analyse par simulation, pas d’un wargame', ko:['D’un wargame assisté par ordinateur','D’un jeu matriciel','D’un exercice de poste de commandement'], e:'Pas de joueurs qui décident : ce n’est pas un wargame. C’est une méthode complémentaire, utile pour quantifier.'},
{t:'u', q:'Un commanditaire veut explorer une crise mêlant pressions économiques, désinformation, milices et diplomatie, avec huit acteurs aux intérêts divergents. Quel format recommandes-tu en premier?', ok:'Un jeu matriciel', ko:['Un Kriegsspiel à règles rigides','Une simulation constructive agrégée','Un exercice réel'], e:'Le jeu matriciel traite bien les acteurs nombreux et les facteurs non militaires, difficiles à mettre en tables.'},
{t:'u', q:'La question étudiée est : « Notre plan résiste-t-il si nous ignorons où se trouve la réserve adverse? » Quelle caractéristique le jeu doit-il avoir?', ok:'Être fermé : chaque camp ne reçoit que l’information qu’il aurait réellement', ko:['Être ouvert, pour que tous voient la carte complète','Être consensuel, pour éviter les désaccords','Se jouer en un seul tour'], e:'Si l’incertitude est au cœur de la question, il faut la reproduire. Un jeu ouvert la supprimerait.'},
{t:'u', q:'Quel est le rôle de la cellule blanche?', ok:'Diriger le jeu, arbitrer, gérer le temps et injecter des événements', ko:['Jouer les forces alliées et neutres','Représenter le commanditaire politique','Jouer l’adversaire de façon neutre'], e:'La cellule blanche est le contrôle. Les alliés et neutres relèvent de la cellule verte.'},
{t:'u', q:'Pendant un wargame analytique, la cellule rouge exploite une faiblesse du plan bleu et le met en échec dès le deuxième tour. Le représentant du commanditaire demande de « rejouer le tour avec un rouge plus réaliste ». Quelle est la bonne réponse du directeur du jeu?', ok:'Enregistrer le résultat comme une observation majeure, puis décider en toute transparence s’il faut poursuivre à partir d’une autre situation — sans effacer ce qui s’est produit', ko:['Rejouer le tour jusqu’à ce que le plan bleu réussisse','Remplacer les joueurs rouges','Arrêter le jeu et conclure que le plan est invalide dans tous les cas'], e:'Brider le rouge ou effacer un résultat défavorable transforme le jeu en démonstration. On peut repartir d’un autre point, mais l’observation reste — et une partie ne prouve pas non plus l’échec systématique.'},
{t:'o', q:'Remets dans l’ordre les phases du cycle de vie d’un wargame selon le manuel de l’OTAN.', o:['Concevoir','Développer','Exécuter','Analyser'], e:'Design, Develop, Execute, Analyze. L’analyse se prépare dès la conception.'},
{t:'u', q:'À quel moment faut-il rédiger le plan de collecte et d’analyse des données?', ok:'Pendant la conception, avant de développer le jeu', ko:['Pendant l’exécution, selon ce qui se passe','Après le jeu, à la lecture des notes','Uniquement si le commanditaire le demande'], e:'Si on ne sait pas d’avance quelles observations répondront aux questions, on ne les recueillera pas.'},
{t:'u', q:'Dans un jeu matriciel, qu’est-ce qui a le plus de valeur pour l’analyste?', ok:'La liste des arguments avancés pour et contre chaque action', ko:['Le résultat des jets de dés','Le nombre de tours joués','Le classement final des joueurs'], e:'Les arguments révèlent les hypothèses et le raisonnement des joueurs; les dés ne sont qu’un mécanisme de résolution.'},
{t:'m', q:'Quelles affirmations sur la validité d’un wargame sont justes?', ok:['Il n’est pas prédictif','Il n’est pas reproductible à l’identique','Il fait émerger des hypothèses à tester par d’autres méthodes','Il révèle des problèmes non anticipés d’un plan'], ko:['Trois parties suffisent à établir une probabilité de victoire','Son résultat constitue une preuve statistique'], e:'Le wargame produit des intuitions qualitatives; la quantification relève de l’analyse et de la simulation.'},
{t:'u', q:'Qu’est-ce que le « cycle de recherche » de Perla?', ok:'L’idée que wargames, exercices et analyses se complètent et s’alimentent mutuellement', ko:['La succession des tours dans un jeu','La rotation des joueurs entre les cellules','Le cycle de révision des règles d’un jeu commercial'], e:'Le wargame pose les questions, l’analyse quantifie, l’exercice confronte au réel, et le tout nourrit le jeu suivant.'},
{t:'u', q:'Pourquoi cache-t-on souvent aux joueurs le nombre de tours prévus?', ok:'Pour éviter que les joueurs prennent des risques irréalistes au dernier tour, sachant qu’il n’y a pas de suite', ko:['Pour raccourcir le jeu si le temps manque','Pour empêcher les joueurs de compter les points','Parce que les règles de l’OTAN l’imposent'], e:'C’est l’effet de fin de partie : sans lendemain, les joueurs sacrifient tout.'},
{t:'u', q:'Quelle est la différence entre un arbitrage libre et un arbitrage rigide?', ok:'Libre : le jugement d’experts tranche; rigide : des règles et des tables sont appliquées strictement', ko:['Libre : les joueurs décident seuls du résultat; rigide : le commanditaire décide','Libre : sans dés; rigide : avec dés','Libre : jeu ouvert; rigide : jeu fermé'], e:'Ces deux écoles remontent au Kriegsspiel prussien. Le semi-rigide combine tables et jugement.'},
{t:'u', q:'Quels deux principes s’appliquent à toute méthode d’arbitrage?', ok:'Elle doit être transparente pour les joueurs et enregistrée pour l’analyse', ko:['Elle doit être aléatoire et secrète','Elle doit être automatisée et rapide','Elle doit être consensuelle et anonyme'], e:'Les joueurs doivent comprendre pourquoi; l’analyste doit pouvoir séparer l’effet des décisions de celui du hasard.'},
{t:'u', q:'Un rapport de wargame écrit : « Bleu l’emporte dans 67 % des cas » après trois parties. Quel piège illustre-t-il?', ok:'Le chiffre trompeur : trois parties ne fondent aucune probabilité', ko:['L’effet de fin de partie','Le combat contre le scénario','La boîte noire'], e:'Deux parties sur trois ne sont pas une statistique. Un wargame se rapporte en observations et en constats.'},
{t:'u', q:'Avant l’exécution devant le commanditaire, quelle étape permet de trouver ce qui ne fonctionne pas dans le jeu?', ok:'L’essai à blanc (playtest)', ko:['La séance à chaud','L’arbitrage consensuel','Le briefing d’entrée'], e:'On joue le jeu avec des cobayes pendant le développement. La séance à chaud a lieu après une période de jeu réelle.'},
{t:'u', q:'Quelle est la différence entre une cellule rouge et le red teaming?', ok:'La cellule rouge joue l’adversaire dans un jeu; le red teaming est l’examen critique indépendant d’un plan ou d’une organisation, avec ou sans jeu', ko:['Ce sont deux noms de la même chose','La cellule rouge est civile, le red teaming est militaire','Le red teaming arbitre les décisions de la cellule rouge'], e:'Les deux apportent un regard contradictoire, mais le red teaming n’exige pas de jeu.'}
]
});
