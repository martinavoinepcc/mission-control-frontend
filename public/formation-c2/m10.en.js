FC2.mod({
id:'m10',
titre:'Exercise and Scenario Design',
requis:'Asset — operational experimentation; support to exercises and demonstrations',
duree:'about 100 min',
objectifs:[
 'distinguish exercise types (tabletop, command post, live, computer-assisted);',
 'name the roles in a NATO exercise and the stages of its life cycle;',
 'build an events list: storyline, event, incident, inject;',
 'write an inject tied to a training objective, with its expected response;',
 'explain what a tool such as EASE provides and reproduce it in the “Wargame” workshop.'
],
sections:[
{t:'Types of exercise', h:`
<div class="tw"><table><thead><tr><th>Acronym</th><th>Type</th><th>What is real</th><th>Use</th></tr></thead><tbody>
<tr><td><strong>TTX</strong></td><td>tabletop exercise</td><td>participants around a table; nothing is deployed</td><td>discuss plans, roles, procedures; minimal cost</td></tr>
<tr><td><strong>CPX</strong></td><td>command post exercise</td><td>the headquarters and its systems; subordinate units are simulated</td><td>train planning, conduct, battle rhythm</td></tr>
<tr><td><strong>CAX</strong></td><td>computer-assisted exercise</td><td>as a CPX, with forces played by a constructive simulation</td><td>large scale, few troops</td></tr>
<tr><td><strong>FTX / LIVEX</strong></td><td>field training exercise; live exercise</td><td>troops and equipment</td><td>train execution; expensive</td></tr>
</tbody></table></div>
<p>In US civil emergency management, the HSEEP programme distinguishes <strong>discussion-based</strong> exercises (seminar, workshop, tabletop, game) from <strong>operations-based</strong> exercises (drill, functional exercise, full-scale exercise). The logic is the same: start by discussing, finish by deploying.</p>
<p>Exercise, wargame and experiment look alike on the surface and differ in purpose: an exercise <strong>trains an audience</strong> against known objectives; a wargame <strong>explores decisions</strong>; an experiment <strong>tests a hypothesis</strong>. Mixing purposes in one event is possible, but one of the three always suffers — usually the experiment, because training takes priority.</p>`},
{t:'Roles and the exercise life cycle', h:`
<h4>Roles (NATO terminology)</h4>
<div class="tw"><table><thead><tr><th>Acronym</th><th>Role</th></tr></thead><tbody>
<tr><td><strong>OSE</strong></td><td>Officer Scheduling the Exercise: sets the aim, objectives and resources</td></tr>
<tr><td><strong>OCE</strong></td><td>Officer Conducting the Exercise: responsible for its planning and execution</td></tr>
<tr><td><strong>ODE</strong></td><td>Officer Directing the Exercise: supports the OCE and directs exercise control</td></tr>
<tr><td><strong>Training audience</strong></td><td>those being trained — everything else exists for them</td></tr>
<tr><td><strong>EXCON</strong></td><td>exercise control: direction, scenario, simulation, response cells</td></tr>
<tr><td><strong>HICON / LOCON</strong></td><td>cells that play the training audience’s higher and lower echelons</td></tr>
<tr><td><strong>Response cells</strong></td><td>play flanking units, subordinates, civilian organizations, media</td></tr>
<tr><td><strong>Observer/trainers, evaluators</strong></td><td>observe the audience, coach it, collect data</td></tr>
</tbody></table></div>
<p>Golden rule: <strong>the training audience must not see EXCON</strong>. It interacts with HICON, LOCON and response cells as if they were real counterparts.</p>
<h4>The life cycle</h4>
<p>The NATO collective training and exercise directive (Bi-SC 075-003, 2023 edition) organizes an exercise in stages: <strong>0 – Initiation</strong>, <strong>1 – Specification</strong> (aim, objectives, framework), <strong>2 – Planning</strong> and product development (scenario, events list, control plan), <strong>3 – Operational conduct</strong>, then <strong>analysis and reporting</strong>, which close the lessons-learned loop.</p>
<p>Planning is punctuated by conferences (initial, main, final planning conferences) and, for the scenario, MEL/MIL development workshops.</p>
<h4>Training objectives</h4>
<p>Everything starts from them. A training objective is written in three parts: the <strong>task</strong> (what the audience must do), the <strong>conditions</strong> (in what situation, with what means) and the <strong>standard</strong> (the expected level of performance). Without a standard, nothing can be evaluated.</p>`},
{t:'The scenario', h:`
<p>The scenario is the fictitious world in which the audience works. It has two layers:</p>
<ul>
<li><strong>The setting</strong> — geography, countries, history, actors, forces. Stable, reusable from one exercise to the next.</li>
<li><strong>The situation and its development</strong> — the crisis, the start state, and what will happen: the events list.</li>
</ul>
<h4>Describing an environment: PMESII-PT and ASCOPE</h4>
<p><strong>PMESII-PT</strong>: political, military, economic, social, information, infrastructure, physical environment, time. <strong>ASCOPE</strong> describes civil considerations: areas, structures, capabilities, organizations, people, events. The two are often crossed in a matrix.</p>
<h4>Entities</h4>
<p>A credible scenario rests on coherent <strong>entities</strong>: people, places, organizations, equipment, with their attributes and <strong>relationships</strong> (who leads what, who funds whom, who frequents which place). Intelligence analysts must reconstruct this network from the injects: it must therefore exist before the first inject is written.</p>
<h4>Ready-made settings</h4>
<p>The <strong>DATE</strong> setting (Decisive Action Training Environment), produced by US Army TRADOC G-2 and published on the ODIN portal, provides fully documented fictitious countries with their forces and actors. It is widely used by allies, which makes scenarios shareable.</p>
<div class="note"><strong>Ground truth and perceived truth, again.</strong> The designer knows the whole story (the scenario’s ground truth). The audience must receive only fragments, through the channels it would really have — and some fragments must be incomplete, late or contradictory, as in reality.</div>`},
{t:'The events list and injects', h:`
<p>The events list is the script EXCON runs to make the audience work on its objectives. NATO calls it the <strong>MEL/MIL</strong> (Main Events List / Main Incidents List); US and civil practice call it the <strong>MSEL</strong> (Master Scenario Events List). NATO manages it with the JEMM tool.</p>
<h4>The hierarchy</h4>
<div class="tw"><table><thead><tr><th>Level</th><th>Definition</th><th>Example</th></tr></thead><tbody>
<tr><td><strong>Storyline</strong></td><td>a narrative thread tied to one or more training objectives</td><td>“Deteriorating security along the northern axis”</td></tr>
<tr><td><strong>Event</strong></td><td>a major situation requiring a response from the audience</td><td>“Main bridge closed”</td></tr>
<tr><td><strong>Incident</strong></td><td>a specific occurrence within the event</td><td>“A logistic convoy is stuck north of the bridge”</td></tr>
<tr><td><strong>Inject</strong></td><td>the actual message delivered to the audience, through a channel, at a time</td><td>radio report from the convoy commander at 1420</td></tr>
</tbody></table></div>
<h4>The inject record</h4>
<ul>
<li><strong>Time</strong> of delivery (or trigger condition);</li>
<li><strong>From</strong> (the simulated source) and <strong>to</strong> (the recipient in the audience);</li>
<li><strong>Method</strong>: formatted message, email, radio, intelligence report, media, phone call;</li>
<li>Exact <strong>content</strong>;</li>
<li><strong>Training objective</strong> served;</li>
<li><strong>Expected response</strong> from the audience — what the evaluator will look for;</li>
<li><strong>Status</strong>: draft, approved, delivered, observed.</li>
</ul>
<p>An inject with no objective and no expected response is noise. Conversely, some deliberate noise is legitimate — provided it serves an objective (“filter information”).</p>
<h4>Scripted or dynamic</h4>
<p><strong>Scripted</strong> injects are written in advance. <strong>Dynamic</strong> injects are written during the exercise in response to the audience’s decisions. <strong>Conditional</strong> injects are written in advance but released only when a condition is met — for example when the simulation reports that a sensor has detected a unit. This coupling between simulation and events list keeps the story consistent with what the audience sees in its C2 system.</p>`},
{t:'Tracking, evaluation, and tools', h:`
<h4>During the exercise</h4>
<p>EXCON must know at every moment which injects have gone out, which were received and understood, and <strong>what the audience knows at this point</strong> and what it does not yet know. That tracking enables adjustment: holding an inject if the audience is overloaded, adding one if it missed an essential clue.</p>
<h4>Evaluation</h4>
<p>Evaluation ties <strong>observations</strong> to training objectives. Several evaluators observe in parallel; each records what was seen, when, and a rating. A common scale, from HSEEP:</p>
<div class="tw"><table><thead><tr><th>Rating</th><th>Meaning</th></tr></thead><tbody>
<tr><td><strong>P</strong></td><td>performed without challenges</td></tr>
<tr><td><strong>S</strong></td><td>performed with some challenges</td></tr>
<tr><td><strong>M</strong></td><td>performed with major challenges</td></tr>
<tr><td><strong>U</strong></td><td>unable to be performed</td></tr>
</tbody></table></div>
<p>The <strong>after-action review</strong> compares what was planned, what happened, why, and what to sustain or improve. A lesson is first only <strong>identified</strong>; it is <strong>learned</strong> only once a corrective action has been implemented and validated.</p>
<h4>EASE, from H2 Analytics</h4>
<p>H2 Analytics, a Canadian company, offers EASE (Exercise Architect Suite), an intelligence-focused exercise design tool. Its five advertised functions:</p>
<ol>
<li><strong>Create</strong> entities (people, places, things) from templates, and link them dynamically to injects;</li>
<li><strong>Generate</strong> intelligence injects: template-based reports and synthetic sensor data sets;</li>
<li><strong>Integrate</strong> with simulations: trigger an inject when a simulated sensor detects something;</li>
<li><strong>Monitor</strong>: collaborative MSEL, what the training audience knows, links between entities and injects;</li>
<li><strong>Evaluate</strong>: observations from multiple evaluators tied to objectives, exportable reports.</li>
</ol>
<div class="note"><strong>Your turn.</strong> The Mission Control “Wargame” workshop reproduces these five functions. After this module, open the demonstration exercise, then build your own: three objectives, about ten linked entities, two storylines, fifteen injects including three conditional ones, and an evaluation.</div>`}
],
retenir:[
 'TTX (tabletop), CPX (command post), CAX (computer-assisted), FTX / LIVEX (field, live).',
 'OSE schedules, OCE conducts, ODE directs; the training audience is the reason for the exercise and does not see EXCON.',
 'Training objective = task, conditions, standard.',
 'Storyline → event → incident → inject. Every inject has a time, a method, an objective and an expected response.',
 'Scripted, dynamic or conditional (simulation-triggered) injects.',
 'A lesson is identified, then learned only once a corrective action is implemented and validated.'
],
sources:[
 'NATO, Bi-SC Collective Training and Exercise Directive 075-003 (2023 edition).',
 'US Department of Homeland Security, Homeland Security Exercise and Evaluation Program (HSEEP) Doctrine (2020).',
 'US Army TRADOC G-2, Decisive Action Training Environment (DATE), ODIN portal.',
 'NATO, Joint Exercise Management Module (JEMM), public documentation.',
 'H2 Analytics, public description of EASE (h2analytics.ca), consulted 2 December 2026.',
 'NATO, Bi-SC Directive 080-006 Lessons Learned.'
],
gloss:{
 'TTX':'Tabletop exercise.',
 'CPX':'Command post exercise.',
 'CAX':'Computer-assisted exercise.',
 'FTX / LIVEX':'Field training exercise; live exercise.',
 'OSE':'Officer Scheduling the Exercise — sets the aim, objectives and resources.',
 'OCE':'Officer Conducting the Exercise — responsible for planning and execution.',
 'ODE':'Officer Directing the Exercise — directs exercise control.',
 'EXCON':'Exercise control.',
 'HICON / LOCON':'Cells playing the audience’s higher and lower echelons.',
 'MEL/MIL':'Main Events List / Main Incidents List (NATO).',
 'MSEL':'Master Scenario Events List — US and civil equivalent.',
 'Inject':'Actual message delivered to the audience through a method at a given time.',
 'JEMM':'Joint Exercise Management Module — NATO tool for managing the events list.',
 'DATE':'Decisive Action Training Environment — TRADOC scenario setting.',
 'ASCOPE':'Areas, Structures, Capabilities, Organizations, People, Events.',
 'HSEEP':'Homeland Security Exercise and Evaluation Program.',
 'EASE':'Exercise Architect Suite — H2 Analytics exercise design tool.',
 'After-action review':'Structured review of what was planned, what happened and what to improve.'
},
q:[
{t:'u', q:'A brigade staff works in its real command post with its real systems; its battalions are played by a constructive simulation. What type of exercise is this?', ok:'A computer-assisted command post exercise (CPX / CAX)', ko:['A tabletop exercise (TTX)','A live exercise (LIVEX)','A field training exercise (FTX)'], e:'The headquarters is real, the forces are simulated: a CPX, and a CAX since a simulation plays the forces.'},
{t:'u', q:'In a NATO exercise, who sets the aim, objectives and resources?', ok:'The OSE, the Officer Scheduling the Exercise', ko:['The OCE, the Officer Conducting the Exercise','The ODE, the Officer Directing the Exercise','The head of EXCON'], e:'The OSE schedules and sets the framework; the OCE plans and executes; the ODE directs exercise control.'},
{t:'m', q:'What are the three parts of a training objective?', ok:['The task','The conditions','The standard'], ko:['The budget','The security classification','The evaluator’s name'], e:'Task, conditions, standard. Without a standard, nothing can be evaluated.'},
{t:'o', q:'Rank these elements of an events list from most general to most specific.', o:['Storyline','Event','Incident','Inject'], e:'The storyline carries an objective; the event requires a response; the incident is a specific occurrence; the inject is the actual message delivered to the audience.'},
{t:'u', q:'An inject on the list is tied to no training objective and has no expected response. What should be done with it?', ok:'Tie it to an objective with an expected response, or remove it', ko:['Deliver it anyway, for realism','Send it to every cell, as a precaution','Keep it in reserve for the after-action review'], e:'An inject without an objective is noise. Deliberate noise is possible, but then it serves a specific objective (filtering information).'},
{t:'u', q:'An inject is written in advance but must be released only when the simulation reports that a simulated UAV has detected the enemy convoy. What type of inject is this?', ok:'Conditional', ko:['Scripted at a fixed time','Dynamic','Manual contingency'], e:'Written in advance, triggered by a condition. A dynamic inject is written during the exercise in response to the audience.'},
{t:'u', q:'Why couple intelligence injects to simulation detections?', ok:'So that the story told by the injects stays consistent with what the audience sees in its C2 system', ko:['To remove the need for evaluators','To speed up the simulation','So that the audience receives the complete ground truth'], e:'If a report announces a convoy that the simulation has not yet launched, the audience loses confidence in the exercise.'},
{t:'u', q:'What does the rule “the training audience must not see EXCON” imply?', ok:'The audience interacts with HICON, LOCON and response cells as with real counterparts, without seeing the exercise mechanics', ko:['EXCON works in another country','The audience may not communicate outside','Evaluators must remain anonymous'], e:'The cells play superiors, subordinates and flanking units; control stays backstage.'},
{t:'u', q:'What does the ASCOPE framework describe?', ok:'Civil considerations of an environment: areas, structures, capabilities, organizations, people, events', ko:['The stages of an exercise','The six functions of a staff','The types of injects'], e:'ASCOPE complements PMESII-PT, with which it is often crossed.'},
{t:'u', q:'What is the DATE setting?', ok:'A documented fictitious scenario environment, produced by TRADOC G-2 and published on the ODIN portal', ko:['A NATO tool for managing the events list','A SISO standard for exchanging injects','The Alliance’s exercise calendar'], e:'DATE provides fictitious countries with forces and actors. NATO’s events list management tool is JEMM.'},
{t:'u', q:'At the after-action review, it is noted that the staff did not issue a fragmentary order in time. The observation is recorded and a root cause is found. Where does this lesson stand?', ok:'It is identified; it will be learned only once a corrective action has been implemented and validated', ko:['It is learned, since it appears in the report','It is closed','It is validated by the OSE'], e:'Identifying is not learning. Many organizations “re-identify” the same lessons exercise after exercise.'},
{t:'u', q:'On the HSEEP-derived rating scale, what does “M” mean?', ok:'Performed with major challenges', ko:['Performed moderately well','Mastered','Missed: not performed'], e:'P: without challenges; S: some challenges; M: major challenges; U: unable to be performed.'},
{t:'m', q:'Which are among EASE’s (H2 Analytics) five advertised functions?', ok:['Create entities from templates','Generate intelligence injects and synthetic sensor data','Integrate simulations to trigger injects','Monitor what the audience knows','Evaluate against objectives'], ko:['Simulate combat between units','Provide an HLA run-time infrastructure'], e:'EASE is an exercise design and conduct tool, not a combat simulation or an RTI.'},
{t:'u', q:'Why must the network of entities and relationships exist before injects are written?', ok:'Because injects are fragments of that network that analysts must reconstruct: without it, injects contradict each other', ko:['Because the tool requires it for purely technical reasons','Because entities are released to the audience before the exercise','Because evaluators need it for scoring'], e:'The scenario’s consistency comes from ground truth designed in advance; each inject reveals part of it.'},
{t:'u', q:'A sponsor wants, in the same event, to train a staff and rigorously test a new tool. What risk should you flag?', ok:'The two purposes interfere: training takes priority, which prevents controlling the conditions an experiment needs', ko:['None: the two purposes are identical','NATO forbids combining training and experimentation','The tool will automatically be accredited'], e:'An exercise pursues training objectives; an experiment requires control. They can be combined, but you must state which takes precedence.'},
{t:'o', q:'Put the stages of an exercise in order according to the 2023 NATO directive.', o:['Initiation','Specification','Planning and product development','Operational conduct','Analysis and reporting'], e:'Stages 0 to 3, followed by analysis and reporting, which close the lessons-learned loop.'},
{t:'u', q:'During an exercise, EXCON sees that the audience’s intelligence cell is overloaded and missed a clue essential to the rest of the scenario. What is the best reaction?', ok:'Hold secondary injects and re-inject the clue through another credible channel', ko:['Continue the list as is: it is approved','Stop the exercise','Give the audience the ground truth'], e:'The events list serves the objectives; tracking what the audience knows exists precisely to adjust it.'}
]
});
