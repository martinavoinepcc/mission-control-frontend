FC2.mod({
id:'m03',
titre:'Systèmes de C2, C4ISR et échange de données',
requis:'Exigé — systèmes de C2; atout — C4ISR',
duree:'environ 110 min',
objectifs:[
 'décoder la famille de sigles C2, C4ISR, C5ISRT et dire ce que chaque lettre ajoute;',
 'expliquer ce qu’est une image opérationnelle commune et pourquoi elle n’est jamais « la vérité »;',
 'décrire le cycle du renseignement, le processus JISR et les niveaux de fusion de données;',
 'reconnaître les grandes liaisons de données tactiques et les normes d’échange entre systèmes de C2;',
 'lire les bases de la symbologie militaire interarmées (APP-6, MIL-STD-2525).'
],
sections:[
{t:'De C2 à C5ISRT : ce que chaque lettre ajoute', h:`
<div class="tw"><table><thead><tr><th>Sigle</th><th>Développé</th><th>Ce qui s’ajoute</th></tr></thead><tbody>
<tr><td>C2</td><td>commandement et contrôle</td><td>la fonction</td></tr>
<tr><td>C3</td><td>… + communications</td><td>le transport de l’information</td></tr>
<tr><td>C4</td><td>… + informatique (<em>computers</em>)</td><td>le traitement</td></tr>
<tr><td>C4ISR</td><td>… + renseignement, surveillance, reconnaissance</td><td>l’alimentation en information sur l’adversaire et l’environnement</td></tr>
<tr><td>C5ISRT</td><td>… + cyber, et ciblage (<em>targeting</em>)</td><td>la défense des réseaux et le lien direct entre capteur et effet</td></tr>
</tbody></table></div>
<p>Ces sigles désignent un <em>système de systèmes</em> : aucun produit unique n’est « le C4ISR ». Le terme de l’offre est C4ISR; le programme de l’Armée canadienne, lui, a été renommé <strong>« C5ISRT terrestre »</strong> en mars 2026 (auparavant « C4ISR terrestre »). Il regroupe six projets, dont la modernisation du système d’information de C2 tactique, la modernisation des communications tactiques et la modernisation du renseignement, de la surveillance et de la reconnaissance terrestres.</p>
<div class="note"><strong>Thales et le C2 terrestre canadien.</strong> Thales Canada soutient le Système de soutien du commandement de la Force terrestre (SSCFT, en anglais LCSS) depuis environ 2008. En juin 2023, une coentreprise dirigée par Thales a obtenu le contrat de génie logiciel du C2 terrestre (installation de génie logiciel de la Défense), d’une valeur pouvant atteindre 136 M$ CA. Le poste visé s’inscrit dans ce contexte.</div>`},
{t:'L’image opérationnelle commune', h:`
<p>L’<strong>image opérationnelle commune</strong> (COP) est une représentation unique et partagée de l’information pertinente dans la zone d’intérêt d’un commandant : positions amies, pistes adverses, mesures de contrôle, événements, logistique. Elle sert la <em>compréhension partagée</em>, premier ingrédient du commandement de mission.</p>
<p>Trois limites à garder en tête :</p>
<ul>
<li><strong>Elle est toujours en retard.</strong> Chaque symbole a un âge. Une position vieille de vingt minutes sur un véhicule en mouvement est fausse de plusieurs kilomètres.</li>
<li><strong>Elle est une perception.</strong> En simulation, on distingue la <em>vérité terrain</em> (ce qui existe dans le monde simulé) de la <em>vérité perçue</em> (ce que les capteurs et les comptes rendus ont permis de savoir). Un système de C2 ne montre que la seconde.</li>
<li><strong>Commune ne veut pas dire identique.</strong> Chaque échelon filtre selon ses besoins; ce qui doit être commun, ce sont les données de référence.</li>
</ul>
<p>Le <strong>suivi des forces amies</strong> (<em>Friendly Force Tracking</em>, norme OTAN STANAG 5527) alimente la partie « bleue » automatiquement. La partie « rouge » vient du renseignement et dépend d’un travail humain de corrélation.</p>
<h4>Fusion de données : le modèle JDL</h4>
<div class="tw"><table><thead><tr><th>Niveau</th><th>Nom</th><th>Question</th></tr></thead><tbody>
<tr><td>0</td><td>Évaluation des signaux</td><td>Y a-t-il quelque chose dans les données brutes?</td></tr>
<tr><td>1</td><td>Évaluation des objets</td><td>Qu’est-ce que c’est, où est-ce?</td></tr>
<tr><td>2</td><td>Évaluation de la situation</td><td>Quelles relations entre les objets? Que se passe-t-il?</td></tr>
<tr><td>3</td><td>Évaluation de l’impact</td><td>Qu’est-ce que cela implique? Quelle menace?</td></tr>
<tr><td>4</td><td>Affinement du processus</td><td>Comment mieux employer les capteurs?</td></tr>
</tbody></table></div>`},
{t:'Renseignement, surveillance et reconnaissance', h:`
<h4>Le cycle du renseignement</h4>
<p>La doctrine de l’OTAN décrit quatre étapes : <strong>orientation → recherche → traitement → diffusion</strong>. L’orientation traduit les besoins du commandant (ses PIR) en plan de recherche; la recherche emploie les capteurs et les sources; le traitement transforme l’information en renseignement (regroupement, évaluation, analyse, intégration, interprétation); la diffusion le remet à temps à qui en a besoin.</p>
<h4>Le processus JISR</h4>
<p>Le renseignement, la surveillance et la reconnaissance interarmées suivent le processus <strong>TCPED</strong> : attribuer les tâches (<em>task</em>), collecter, traiter, exploiter, diffuser.</p>
<h4>Les disciplines</h4>
<div class="tw"><table><thead><tr><th>Sigle</th><th>Source</th></tr></thead><tbody>
<tr><td>HUMINT</td><td>sources humaines</td></tr>
<tr><td>SIGINT</td><td>signaux électromagnétiques (communications, radars)</td></tr>
<tr><td>IMINT / GEOINT</td><td>imagerie; renseignement géospatial</td></tr>
<tr><td>MASINT</td><td>mesures et signatures (acoustique, sismique, etc.)</td></tr>
<tr><td>OSINT</td><td>sources ouvertes</td></tr>
</tbody></table></div>
<p><strong>Surveillance</strong> : observation systématique et continue d’une zone. <strong>Reconnaissance</strong> : mission ponctuelle pour répondre à une question précise. Les deux sont de la recherche; le <em>renseignement</em> est le produit analysé.</p>
<div class="note"><strong>En exercice.</strong> Un outil de conception d’exercices comme EASE (H2 Analytics) fabrique précisément ces produits : des rapports de renseignement synthétiques et des jeux de données de capteurs, injectés au bon moment pour entraîner les analystes. L’atelier « Wargame » de Mission Control en reprend le principe.</div>`},
{t:'Liaisons de données tactiques', h:`
<p>Une liaison de données tactique échange des messages formatés entre plateformes, en temps quasi réel, pour bâtir une image partagée et coordonner l’action.</p>
<div class="tw"><table><thead><tr><th>Liaison</th><th>Norme OTAN</th><th>Messages</th><th>À savoir</th></tr></thead><tbody>
<tr><td><strong>Liaison 11</strong></td><td>STANAG 5511</td><td>série M</td><td>ancienne, HF/UHF, appel par une station de contrôle du réseau; en cours de remplacement</td></tr>
<tr><td><strong>Liaison 16</strong></td><td>STANAG 5516</td><td>série J</td><td>accès multiple par répartition dans le temps (TDMA), saut de fréquence, résistante au brouillage, portée limitée à la ligne de visée; terminaux JTIDS puis MIDS</td></tr>
<tr><td><strong>Liaison 22</strong></td><td>STANAG 5522</td><td>séries F et F/J</td><td>succède à la Liaison 11; au-delà de la ligne de visée (HF), complémentaire de la Liaison 16</td></tr>
<tr><td><strong>VMF</strong> (format de message variable)</td><td>norme américaine MIL-STD-6017</td><td>série K</td><td>forces terrestres, appui-feu numérique, faible débit</td></tr>
<tr><td><strong>JREAP</strong></td><td>STANAG 5518</td><td>transporte la série J</td><td>prolonge la Liaison 16 au-delà de la ligne de visée : A par satellite, B par liaison série point à point, C par réseau IP</td></tr>
</tbody></table></div>
<p>Dans la Liaison 16, le temps est découpé en créneaux très courts attribués aux participants; chaque participant émet dans ses créneaux et écoute le reste du temps. Il n’y a pas de station centrale dont la perte ferait tomber le réseau.</p>
<p class="small muted">Les lettres de révision en vigueur de ces normes n’ont pas pu être confirmées et ne sont pas indiquées ici.</p>
<h4>Autres formats courants</h4>
<p><strong>Cursor on Target</strong> (CoT) : schéma XML simple « quoi, où, quand », base de l’écosystème <strong>TAK</strong> (Team Awareness Kit). <strong>NVG</strong> (<em>NATO Vector Graphics</em>) : échange de calques graphiques entre systèmes de C2. <strong>ADatP-3</strong> : messages textuels formatés de l’OTAN.</p>`},
{t:'Interopérabilité des systèmes de C2 et symbologie', h:`
<h4>Trois niveaux d’interopérabilité</h4>
<p><strong>Technique</strong> (les systèmes se connectent), <strong>syntaxique et sémantique</strong> (ils comprennent les données de la même façon), <strong>procédurale et humaine</strong> (les états-majors travaillent de la même façon). La plupart des échecs surviennent aux deux derniers.</p>
<h4>Le Programme multilatéral d’interopérabilité (MIP)</h4>
<p>Le MIP, auquel le Canada participe, définit comment des systèmes de C2 nationaux échangent leurs données. Son modèle historique est le <strong>JC3IEDM</strong> (modèle de données d’échange d’information interarmées); la génération actuelle est la spécification <strong>MIP4-IES</strong>, fondée sur des services Web.</p>
<h4>Le réseau de mission fédéré (FMN)</h4>
<p>Le <strong>FMN</strong> est le cadre de l’OTAN pour que chaque nation arrive en opération avec un réseau « prêt à fédérer ». Il progresse par <em>spirales</em>, chacune fixant un jeu de normes et de services; la spirale 6 a été approuvée en novembre 2025.</p>
<h4>Symbologie</h4>
<p>La norme de l’OTAN est l’<strong>APP-6</strong> (édition E, 2023); son pendant américain est la <strong>MIL-STD-2525</strong> (version E, 2022). Les deux sont très proches. La forme et la couleur du cadre donnent l’<strong>affiliation</strong> :</p>
<div class="tw"><table><thead><tr><th>Affiliation</th><th>Couleur</th><th>Forme (unité terrestre)</th></tr></thead><tbody>
<tr><td>Ami</td><td>bleu</td><td>rectangle</td></tr>
<tr><td>Hostile</td><td>rouge</td><td>losange</td></tr>
<tr><td>Neutre</td><td>vert</td><td>carré</td></tr>
<tr><td>Inconnu</td><td>jaune</td><td>trèfle à quatre lobes</td></tr>
</tbody></table></div>
<p>La forme double la couleur : le symbole reste lisible sur une impression en noir et blanc. À l’intérieur du cadre, une icône indique la fonction (infanterie : deux diagonales croisées; blindé : ovale allongé; artillerie : point plein). Au-dessus, un indicateur donne l’échelon (un point : section ou escouade; I : compagnie; II : bataillon; X : brigade; XX : division).</p>`}
],
retenir:[
 'C4ISR est un système de systèmes; au Canada, le programme terrestre s’appelle « C5ISRT terrestre » depuis mars 2026.',
 'L’image opérationnelle commune est une perception datée, jamais la vérité terrain.',
 'Cycle du renseignement : orientation, recherche, traitement, diffusion. JISR : TCPED.',
 'Liaison 16 : série J, TDMA, ligne de visée; JREAP la prolonge; Liaison 22 remplace la Liaison 11; VMF sert les forces terrestres.',
 'MIP (JC3IEDM, MIP4-IES) relie les systèmes de C2; le FMN fédère les réseaux par spirales.',
 'APP-6 et MIL-STD-2525 : bleu rectangle ami, rouge losange hostile, vert carré neutre, jaune trèfle inconnu.'
],
sources:[
 'OTAN, AJP-2 Allied Joint Doctrine for Intelligence, Counter-Intelligence and Security; AJP-2.7 Joint ISR.',
 'OTAN, APP-6 NATO Joint Military Symbology, édition E (2023); US DoD, MIL-STD-2525E (2022).',
 'OTAN, STANAG 5511, 5516, 5518, 5522, 5527; US DoD, MIL-STD-6017 (VMF).',
 'Multilateral Interoperability Programme, MIP4 Information Exchange Specification; JC3IEDM 3.1.4.',
 'OTAN, Federated Mission Networking — spécifications de la spirale 6 (2025).',
 'Gouvernement du Canada, projets de capacités de défense — C5ISRT terrestre (2026); annonces contractuelles de 2023 sur le génie logiciel du C2 terrestre.',
 'Steinberg, Bowman et White, « Revisions to the JDL Data Fusion Model » (1999).'
],
gloss:{
 'C4ISR':'Commandement, contrôle, communications, informatique, renseignement, surveillance et reconnaissance.',
 'C5ISRT':'C4ISR + cyber + ciblage; nom du programme terrestre canadien depuis mars 2026.',
 'COP':'Common Operational Picture — image opérationnelle commune.',
 'FFT':'Friendly Force Tracking — suivi des forces amies (STANAG 5527).',
 'JISR':'Renseignement, surveillance et reconnaissance interarmées.',
 'TCPED':'Task, Collect, Process, Exploit, Disseminate.',
 'JDL':'Joint Directors of Laboratories — modèle de fusion de données en niveaux 0 à 4.',
 'TDMA':'Accès multiple par répartition dans le temps.',
 'Liaison 16':'Liaison de données tactique à messages de série J (STANAG 5516).',
 'JREAP':'Joint Range Extension Applications Protocol — prolonge la Liaison 16 (A satellite, B série, C IP).',
 'VMF':'Variable Message Format — messages de série K des forces terrestres.',
 'MIP':'Multilateral Interoperability Programme.',
 'JC3IEDM':'Modèle de données d’échange du MIP.',
 'FMN':'Federated Mission Networking — réseau de mission fédéré de l’OTAN.',
 'APP-6':'Symbologie militaire interarmées de l’OTAN.',
 'TAK':'Team Awareness Kit; s’appuie sur Cursor on Target.',
 'SSCFT / LCSS':'Système de soutien du commandement de la Force terrestre (Land Command Support System).'
},
q:[
{t:'u', q:'Par rapport à C4ISR, qu’ajoute le sigle C5ISRT retenu pour le programme terrestre canadien?', ok:'Le cyber et le ciblage', ko:['La coalition et le transport','Le combat et la télédétection','Le contrôle aérien et le temps réel'], e:'Le cinquième C est le cyber; le T final est le ciblage (targeting). Le programme « C4ISR terrestre » a été renommé « C5ISRT terrestre » en mars 2026.'},
{t:'u', q:'Dans une fédération de simulation reliée à un système de C2, une compagnie adverse existe dans la simulation mais n’apparaît pas à l’écran de l’état-major. Quelle est l’explication la plus probable et la plus saine?', ok:'Elle n’a été détectée par aucun capteur ni signalée : l’image montre la vérité perçue, pas la vérité terrain', ko:['C’est une panne : un système de C2 doit afficher toutes les entités simulées','Le système de C2 n’affiche que les forces amies','La simulation a supprimé l’unité'], e:'Un système de C2 ne doit montrer que ce qui a été perçu et rapporté. Lui injecter la vérité terrain fausserait l’entraînement.'},
{t:'o', q:'Remets dans l’ordre les étapes du cycle du renseignement de l’OTAN.', o:['Orientation','Recherche','Traitement','Diffusion'], e:'L’orientation traduit les besoins du commandant en plan de recherche; viennent ensuite la recherche, le traitement et la diffusion.'},
{t:'o', q:'Remets dans l’ordre le processus JISR.', o:['Attribuer les tâches (task)','Collecter','Traiter','Exploiter','Diffuser'], e:'TCPED : Task, Collect, Process, Exploit, Disseminate.'},
{t:'u', q:'Un algorithme regroupe des pistes de véhicules et conclut : « ces douze véhicules forment une colonne qui se dirige vers le pont ». À quel niveau du modèle JDL se situe ce résultat?', ok:'Niveau 2 — évaluation de la situation', ko:['Niveau 0 — évaluation des signaux','Niveau 1 — évaluation des objets','Niveau 4 — affinement du processus'], e:'Le niveau 1 identifie et localise chaque objet. Le niveau 2 établit les relations entre objets. Dire quelle menace cela représente serait le niveau 3.'},
{t:'u', q:'Quelle caractéristique décrit correctement la Liaison 16?', ok:'Accès multiple par répartition dans le temps, messages de série J, portée limitée à la ligne de visée', ko:['Appel séquentiel par une station de contrôle, messages de série M, portée HF','Messages de série K, conçue pour les radios de combat terrestres à faible débit','Protocole IP sur satellite, messages XML'], e:'La série M et la station de contrôle décrivent la Liaison 11; la série K, le VMF. La Liaison 16 utilise le TDMA et le saut de fréquence, en ligne de visée.'},
{t:'u', q:'Deux centres d’opérations distants de 2 000 km doivent échanger des messages de série J par un réseau IP. Quelle solution normalisée s’applique?', ok:'JREAP C', ko:['JREAP A','Liaison 11','VMF'], e:'JREAP prolonge la Liaison 16 au-delà de la ligne de visée : A par satellite, B par liaison série point à point, C par réseau IP.'},
{t:'u', q:'Quelle liaison de données succède à la Liaison 11 et fonctionne au-delà de la ligne de visée?', ok:'La Liaison 22', ko:['La Liaison 16','Le VMF','Cursor on Target'], e:'La Liaison 22 (STANAG 5522) remplace la Liaison 11 et complète la Liaison 16.'},
{t:'m', q:'Quels énoncés sont vrais à propos de l’image opérationnelle commune?', ok:['Chaque élément affiché a un âge, et une position ancienne peut être trompeuse','Elle représente ce qui a été perçu et rapporté','Les échelons peuvent filtrer différemment une même base de données de référence'], ko:['Elle garantit que tous les utilisateurs voient exactement le même écran','Elle affiche par définition la vérité terrain','Sa partie adverse est alimentée automatiquement par le suivi des forces amies'], e:'La COP est une perception datée et filtrée. Le suivi des forces amies n’alimente que la partie amie.'},
{t:'u', q:'Sur une carte imprimée en noir et blanc, un symbole d’unité terrestre a un cadre en losange. Quelle est son affiliation?', ok:'Hostile', ko:['Ami','Neutre','Inconnu'], e:'Losange : hostile. Rectangle : ami. Carré : neutre. Trèfle : inconnu. La forme double la couleur précisément pour ce cas.'},
{t:'u', q:'Un symbole d’unité porte l’indicateur d’échelon « II » au-dessus de son cadre. De quel échelon s’agit-il?', ok:'Bataillon', ko:['Compagnie','Brigade','Section'], e:'I : compagnie; II : bataillon; III : régiment; X : brigade; XX : division.'},
{t:'u', q:'Quel est le rôle du Programme multilatéral d’interopérabilité (MIP)?', ok:'Définir comment des systèmes de C2 nationaux échangent leurs données, au moyen d’un modèle et d’une spécification d’échange communs', ko:['Fournir un système de C2 unique à tous les pays de l’OTAN','Normaliser les formes d’onde des radios tactiques','Certifier les simulateurs de vol militaires'], e:'Le MIP ne fournit pas de système : il spécifie l’échange (JC3IEDM, puis MIP4-IES) pour que des systèmes nationaux différents se comprennent.'},
{t:'u', q:'Comment le réseau de mission fédéré (FMN) de l’OTAN évolue-t-il?', ok:'Par spirales successives, chacune fixant un ensemble de normes et de services', ko:['Par éditions annuelles d’un logiciel unique','Par accords bilatéraux distincts entre chaque paire de nations','Par niveaux de classification'], e:'Le FMN progresse par spirales; la spirale 6 a été approuvée en novembre 2025.'},
{t:'u', q:'Deux systèmes de C2 échangent sans erreur des fichiers, mais l’un interprète le champ « heure » en heure locale et l’autre en temps universel. Quel niveau d’interopérabilité fait défaut?', ok:'Sémantique', ko:['Technique','Physique','Procédural'], e:'La connexion (technique) et le format (syntaxe) fonctionnent, mais le sens d’un champ diffère : c’est un défaut sémantique.'},
{t:'m', q:'Quelles associations entre liaison et série de messages sont exactes?', ok:['Liaison 16 — série J','Liaison 11 — série M','VMF — série K'], ko:['Liaison 16 — série K','Liaison 22 — série M','VMF — série J'], e:'Liaison 11 : M. Liaison 16 : J. VMF : K. La Liaison 22 utilise les séries F et F/J.'},
{t:'u', q:'Quelle distinction est exacte?', ok:'La surveillance est une observation systématique et continue; la reconnaissance est une mission ponctuelle pour répondre à une question précise', ko:['La surveillance est faite par des humains, la reconnaissance par des capteurs','La reconnaissance est continue, la surveillance ponctuelle','Ce sont deux mots pour le renseignement analysé'], e:'Les deux relèvent de la recherche. Le renseignement est le produit obtenu après traitement et analyse.'},
{t:'u', q:'Quel fait relie directement Thales au C2 terrestre canadien?', ok:'Une coentreprise dirigée par Thales a obtenu en 2023 le contrat de génie logiciel du C2 terrestre, et Thales soutient le SSCFT (LCSS) depuis environ 2008', ko:['Thales a remporté en 2025 le contrat de la capacité canadienne d’entraînement LVC','Thales est le fabricant des terminaux de Liaison 16 de tous les avions canadiens','Thales exploite le Centre de guerre interarmées du Canada'], e:'Le contrat de 2023 (jusqu’à 136 M$ CA) et le soutien de longue date au SSCFT sont documentés publiquement. Les autres affirmations ne sont pas établies.'}
]
});
