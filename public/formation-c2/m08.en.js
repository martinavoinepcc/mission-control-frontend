FC2.mod({
id:'m08',
titre:'Professional Wargaming',
requis:'Asset — wargaming and operational experimentation',
duree:'about 100 min',
objectifs:[
 'define a wargame and distinguish it from a simulation, an exercise and an analysis;',
 'choose a game type (seminar, matrix, rigid/rules-based, computer-assisted) according to the objective;',
 'explain the role of the cells (Blue, Red, White, Green) and the methods of adjudication;',
 'walk through the wargame life cycle: design, develop, execute, analyze;',
 'state what a wargame can and cannot conclude.'
],
sections:[
{t:'What a wargame is — and is not', h:`
<p>The NATO Wargaming Handbook (2023) defines wargames as <em>representations of conflict or competition in a safe-to-fail environment, in which people make decisions and respond to the consequences of those decisions</em>.</p>
<p>Peter Perla’s classic definition points the same way: a warfare model or simulation that does not involve the operations of actual forces, and whose sequence of events <em>affects and is affected by</em> the decisions of players representing opposing sides.</p>
<p>Three ingredients are therefore essential:</p>
<ul>
<li><strong>human players</strong> who decide;</li>
<li><strong>a thinking adversary</strong> who reacts;</li>
<li><strong>consequences</strong>: decisions change what follows.</li>
</ul>
<div class="tw"><table><thead><tr><th></th><th>Human decisions central?</th><th>Active adversary?</th><th>What you get</th></tr></thead><tbody>
<tr><td><strong>Wargame</strong></td><td>yes</td><td>yes</td><td>insights into decisions, risks, options</td></tr>
<tr><td><strong>Simulation (repeated runs)</strong></td><td>no</td><td>scripted or modelled</td><td>distributions of outcomes</td></tr>
<tr><td><strong>Exercise</strong></td><td>yes</td><td>often scripted</td><td>a training audience trained on procedures</td></tr>
<tr><td><strong>Analysis</strong></td><td>no</td><td>no</td><td>quantified answers to a bounded question</td></tr>
</tbody></table></div>
<p>A simulation can <em>support</em> a wargame (as an adjudication engine), but running software without players making decisions is not wargaming.</p>`},
{t:'Why play, and which type of game', h:`
<h4>Two broad purposes</h4>
<ul>
<li><strong>Educational or training</strong> — the product is more capable players.</li>
<li><strong>Analytical</strong> — the product is knowledge: exploring a problem, testing a plan or concept, comparing options.</li>
</ul>
<p>Purpose drives the whole design. An educational game seeks engagement and variety; an analytical game seeks traceability: who decided what, why, with which information.</p>
<h4>Formats</h4>
<div class="tw"><table><thead><tr><th>Format</th><th>Principle</th><th>Best for</th><th>Limit</th></tr></thead><tbody>
<tr><td><strong>Seminar</strong></td><td>structured discussion around a scenario; adjudicated by experts</td><td>new problems, strategic level, little time</td><td>low rigour; strong voices dominate</td></tr>
<tr><td><strong>Matrix</strong></td><td>each player proposes an action and arguments for its success; others add counter-arguments; the umpire decides, often with a weighted dice roll</td><td>many actors, non-military factors, grey zone</td><td>depends on facilitation quality</td></tr>
<tr><td><strong>Rigid / rules-based (Kriegsspiel)</strong></td><td>map, counters, results tables</td><td>tactical and operational levels, rigorous comparison</td><td>long to design; rules shape outcomes</td></tr>
<tr><td><strong>Computer-assisted</strong></td><td>a simulation computes movement and outcomes</td><td>large scale, detail, repeatability</td><td>opacity: over-trust in the “black box”</td></tr>
</tbody></table></div>
<p>Another useful distinction: an <strong>open</strong> game shows all information to everyone; a <strong>closed</strong> (or double-blind) game gives each side only what it would really have known — essential when the fog of war is central to the question.</p>
<p>Historical marker: the Prussian <em>Kriegsspiel</em> of Lieutenant von Reisswitz (1824) is the ancestor of professional wargaming. It already featured both schools of adjudication: “rigid” play with rules and tables, and “free” play where an experienced umpire decides.</p>`},
{t:'Cells and adjudication', h:`
<h4>Cells</h4>
<div class="tw"><table><thead><tr><th>Cell</th><th>Role</th></tr></thead><tbody>
<tr><td><strong>Blue</strong></td><td>own forces and their command</td></tr>
<tr><td><strong>Red</strong></td><td>the adversary — played by people trying to win according to its logic, not to fit the Blue plan</td></tr>
<tr><td><strong>White</strong></td><td>control: game direction, adjudication, time management, injects</td></tr>
<tr><td><strong>Green</strong></td><td>allies, partners, neutral actors, population, civilian organizations</td></tr>
</tbody></table></div>
<p>Depending on the game, other colours appear for particular actors. Outside the game itself are the <strong>sponsor</strong> (who poses the question), the <strong>game director</strong>, <strong>analysts</strong> and <strong>note-takers</strong>.</p>
<p>A compliant Red cell is the most common flaw. Red must have its own objectives, its own doctrine and the freedom to surprise. Do not confuse it with <strong>red teaming</strong>, which is the independent critical review of a plan or organization, not necessarily through a game.</p>
<h4>Adjudication</h4>
<p>Adjudication determines the outcome of players’ actions. Four methods, from most flexible to most formal:</p>
<ul>
<li><strong>Free</strong> — expert judgement.</li>
<li><strong>Semi-rigid</strong> — rules or tables as a guide, which the umpire can adjust.</li>
<li><strong>Rigid</strong> — rules and tables applied strictly.</li>
<li><strong>Consensual</strong> — players agree on the plausible outcome; common in seminars.</li>
</ul>
<p>Two principles apply to all: adjudication must be <strong>transparent</strong> (players can understand why) and <strong>recorded</strong> (the analyst can separate what came from decisions and what came from the dice).</p>
<h4>Matrix adjudication in practice</h4>
<p>The player states: <em>action — intended effect — reasons it will succeed</em>. Others give counter-arguments. The umpire sets a probability of success based on the weight of the arguments, then rolls. What matters for analysis is not the dice but the <strong>list of arguments</strong>: it reveals the players’ assumptions.</p>`},
{t:'The life cycle: design, develop, execute, analyze', h:`
<p>The NATO handbook describes four phases: <strong>design → develop → execute → analyze</strong>.</p>
<h4>1. Design</h4>
<ul>
<li>Clarify the <strong>problem</strong> and the <strong>objectives</strong> with the sponsor. A vague objective (“explore Arctic defence”) cannot be played; a bounded question can.</li>
<li>Check that a wargame is the right tool: if no human decision is at stake, an analysis or a simulation is enough.</li>
<li>Choose the format, the cells, the level, the time structure (turns, time steps), open or closed.</li>
<li>Write the <strong>data collection and analysis plan</strong> <em>now</em>, not after the game: which observations will answer which questions.</li>
</ul>
<h4>2. Develop</h4>
<p>Scenario, order of battle, maps, rules, player aids, adjudication tools. Then <strong>playtesting</strong>: play the game with test players to find what breaks. An untested game fails in front of the sponsor.</p>
<h4>3. Execute</h4>
<p>Opening brief, game turns (cell planning → submission of actions → adjudication → situation update), and at the end of each day a <strong>hot wash</strong> to capture impressions while they are fresh.</p>
<h4>4. Analyze</h4>
<p>Exploit decisions, arguments and observations; look for <em>patterns</em> across cells and turns; write the report distinguishing <strong>observations</strong> (what happened), <strong>findings</strong> (what it means) and <strong>recommendations</strong>.</p>
<div class="note"><strong>Tooling.</strong> The Mission Control “Wargame” workshop follows this cycle: objectives, cells, turns with recorded arguments and adjudication, evaluator observations, report.</div>`},
{t:'What a wargame can say, and its pitfalls', h:`
<h4>Validity</h4>
<p>A wargame is <strong>not predictive</strong> and <strong>not reproducible</strong>: other players, on another day, would play differently. It does not produce statistical proof. What it validly produces:</p>
<ul>
<li><strong>decisions</strong> and their rationale — what professionals would do and why;</li>
<li><strong>unanticipated problems</strong> — friction, dependencies, gaps in a plan;</li>
<li><strong>hypotheses</strong> to test afterwards by other methods.</li>
</ul>
<p>Hence Perla’s <strong>cycle of research</strong>: wargames, exercises and analyses feed one another. The wargame surfaces questions and hypotheses; analysis and simulation quantify them; exercises confront them with reality; and the results feed the next game.</p>
<h4>Classic pitfalls</h4>
<ul>
<li><strong>The demonstration game.</strong> Designed to confirm a conclusion already chosen. Signs: a constrained Red, unfavourable outcomes “replayed,” objectives framed as assertions.</li>
<li><strong>The misleading number.</strong> Reporting “Blue wins 70% of the time” from three plays.</li>
<li><strong>The black box.</strong> Accepting the output of a model no one in the room can explain.</li>
<li><strong>Fighting the scenario.</strong> Players challenge assumptions instead of playing; prevented by a good brief and sponsor buy-in.</li>
<li><strong>End-of-game effect.</strong> Players take reckless risks in the last turn because there is no tomorrow; hence the number of turns is concealed.</li>
</ul>
<p>The profession’s ethical rule: <strong>the designer must be able to say no</strong> to a sponsor who wants a result rather than an answer.</p>`}
],
retenir:[
 'Wargame = human players who decide + a thinking adversary + consequences. Without human decisions, it is not a wargame.',
 'Educational or analytical purpose; formats: seminar, matrix, rigid, computer-assisted; open or closed.',
 'Cells: Blue, Red, White (control and adjudication), Green. A Red free to surprise is essential.',
 'Adjudication: free, semi-rigid, rigid or consensual — always transparent and recorded.',
 'NATO cycle: design, develop, execute, analyze. The data collection plan is written at design; the game is playtested.',
 'A wargame is neither predictive nor reproducible: it produces insights and hypotheses that analysis and exercises then test.'
],
sources:[
 'NATO, Allied Command Transformation, NATO Wargaming Handbook (2023).',
 'UK Ministry of Defence, Wargaming Handbook, Development, Concepts and Doctrine Centre (2017).',
 'Perla, P., The Art of Wargaming, Naval Institute Press (1990).',
 'Perla, P. et al., “Wargaming and the Cycle of Research and Learning” (2019).',
 'Longley-Brown, G., Successful Professional Wargames: A Practitioner’s Handbook (2019).',
 'Curry, J. and Price, T., Matrix Games for Modern Wargaming (2014).'
],
gloss:{
 'Wargame':'A representation of conflict in which people make decisions and face their consequences, without real forces.',
 'White cell':'Game control: direction, adjudication, time, injects.',
 'Red cell':'Players representing the adversary.',
 'Green cell':'Allies, partners, neutral and civilian actors.',
 'Adjudication':'Determining the outcome of players’ actions.',
 'Matrix game':'A game in which actions are adjudicated from arguments for and against.',
 'Kriegsspiel':'Prussian rules-based wargame (von Reisswitz, 1824).',
 'Closed game':'A game in which each side receives only the information it would actually have.',
 'Red teaming':'Independent critical review of a plan or organization.',
 'Hot wash':'Immediate capture of impressions after a period of play.',
 'Playtest':'A trial play to test the game before execution.'
},
q:[
{t:'m', q:'Which elements are essential for an activity to be a wargame?', ok:['Human players who make decisions','An adversary who reacts','Consequences that change the rest of the game'], ko:['Simulation software','3D terrain','A reproducible numerical result'], e:'A wargame can be played on a paper map. Without human decisions against an active adversary, it is not one.'},
{t:'u', q:'A team runs a campaign simulation 500 times without human input and presents the distribution of outcomes. What is this?', ok:'A simulation-based analysis, not a wargame', ko:['A computer-assisted wargame','A matrix game','A command post exercise'], e:'No players making decisions: not a wargame. It is a complementary method, useful for quantifying.'},
{t:'u', q:'A sponsor wants to explore a crisis mixing economic pressure, disinformation, militias and diplomacy, with eight actors with diverging interests. Which format do you recommend first?', ok:'A matrix game', ko:['A rigid Kriegsspiel','An aggregate constructive simulation','A live exercise'], e:'Matrix games handle many actors and non-military factors that are hard to put into tables.'},
{t:'u', q:'The question studied is: “Does our plan hold if we do not know where the enemy reserve is?” What feature must the game have?', ok:'It must be closed: each side receives only the information it would actually have', ko:['It must be open, so everyone sees the whole map','It must be consensual, to avoid disagreement','It must be played in a single turn'], e:'If uncertainty is central to the question, it must be reproduced. An open game would remove it.'},
{t:'u', q:'What is the role of the White cell?', ok:'Directing the game, adjudicating, managing time and introducing injects', ko:['Playing allied and neutral forces','Representing the political sponsor','Playing the adversary neutrally'], e:'The White cell is control. Allies and neutrals belong to the Green cell.'},
{t:'u', q:'During an analytical wargame, Red exploits a weakness in the Blue plan and defeats it in turn two. The sponsor’s representative asks to “replay the turn with a more realistic Red.” What is the game director’s right answer?', ok:'Record the outcome as a major observation, then decide transparently whether to continue from a different situation — without erasing what happened', ko:['Replay the turn until the Blue plan succeeds','Replace the Red players','Stop the game and conclude the plan is invalid in all cases'], e:'Constraining Red or erasing an unfavourable outcome turns the game into a demonstration. You may restart from another point, but the observation stands — and one play does not prove systematic failure either.'},
{t:'o', q:'Put the phases of the wargame life cycle in the NATO handbook in order.', o:['Design','Develop','Execute','Analyze'], e:'Design, Develop, Execute, Analyze. Analysis is prepared from the design phase.'},
{t:'u', q:'When should the data collection and analysis plan be written?', ok:'During design, before developing the game', ko:['During execution, depending on what happens','After the game, from the notes','Only if the sponsor asks for it'], e:'If you do not know in advance which observations will answer the questions, you will not collect them.'},
{t:'u', q:'In a matrix game, what is most valuable to the analyst?', ok:'The list of arguments put forward for and against each action', ko:['The dice results','The number of turns played','The final ranking of players'], e:'Arguments reveal the players’ assumptions and reasoning; dice are only a resolution mechanism.'},
{t:'m', q:'Which statements about wargame validity are right?', ok:['It is not predictive','It is not exactly reproducible','It surfaces hypotheses to test by other methods','It reveals unanticipated problems in a plan'], ko:['Three plays are enough to establish a probability of victory','Its outcome constitutes statistical proof'], e:'A wargame produces qualitative insights; quantification belongs to analysis and simulation.'},
{t:'u', q:'What is Perla’s “cycle of research”?', ok:'The idea that wargames, exercises and analyses complement and feed one another', ko:['The succession of turns in a game','The rotation of players between cells','The rule revision cycle of a commercial game'], e:'The wargame poses questions, analysis quantifies, exercises confront reality, and the whole feeds the next game.'},
{t:'u', q:'Why is the planned number of turns often hidden from players?', ok:'To prevent players from taking unrealistic risks in the last turn, knowing there is nothing after it', ko:['To shorten the game if time runs out','To stop players counting points','Because NATO rules require it'], e:'This is the end-of-game effect: with no tomorrow, players sacrifice everything.'},
{t:'u', q:'What is the difference between free and rigid adjudication?', ok:'Free: expert judgement decides; rigid: rules and tables are applied strictly', ko:['Free: players decide the outcome alone; rigid: the sponsor decides','Free: no dice; rigid: dice','Free: open game; rigid: closed game'], e:'These two schools go back to the Prussian Kriegsspiel. Semi-rigid combines tables and judgement.'},
{t:'u', q:'Which two principles apply to every adjudication method?', ok:'It must be transparent to players and recorded for analysis', ko:['It must be random and secret','It must be automated and fast','It must be consensual and anonymous'], e:'Players must understand why; the analyst must be able to separate the effect of decisions from that of chance.'},
{t:'u', q:'A wargame report says: “Blue prevails in 67% of cases” after three plays. Which pitfall does this illustrate?', ok:'The misleading number: three plays support no probability', ko:['The end-of-game effect','Fighting the scenario','The black box'], e:'Two out of three is not a statistic. A wargame is reported in observations and findings.'},
{t:'u', q:'Before executing for the sponsor, which step finds what does not work in the game?', ok:'Playtesting', ko:['The hot wash','Consensual adjudication','The opening brief'], e:'The game is played with test players during development. The hot wash follows an actual period of play.'},
{t:'u', q:'What is the difference between a Red cell and red teaming?', ok:'The Red cell plays the adversary in a game; red teaming is the independent critical review of a plan or organization, with or without a game', ko:['They are two names for the same thing','The Red cell is civilian, red teaming is military','Red teaming adjudicates the Red cell’s decisions'], e:'Both bring a contrarian view, but red teaming does not require a game.'}
]
});
