FC2.mod({
id:'m01',
titre:'Foundations of Command and Control',
requis:'Required — knowledge of C2 systems and the conduct of operations',
duree:'about 90 min',
objectifs:[
 'distinguish command from control, and explain why the distinction matters when designing a system;',
 'apply the Canadian Pigeau–McCann model (Competency, Authority, Responsibility);',
 'place a decision within the OODA loop and the three levels of warfare;',
 'recognize NATO command relationships (OPCOM, OPCON, TACOM, TACON) in a practical case;',
 'explain mission command and what it demands of a decision-support tool.'
],
sections:[
{t:'Command and control: two different things', h:`
<p>We say “C2” in one breath, but the two words do not mean the same thing. In NATO terminology (AAP-06), <strong>command</strong> is the authority vested in an individual of the armed forces for the direction, coordination and control of military forces. <strong>Control</strong> is the authority exercised by a commander over part of the activities of subordinate organizations, or other organizations not normally under command, which encompasses the responsibility for implementing orders or directives.</p>
<p>In practice, command is <em>human</em>: it carries intent, decision, and legal and moral responsibility. Control is the set of <em>structures and processes</em> (staffs, procedures, networks, software, battle rhythm) that let the commander put that intent into effect and check that execution stays aligned with it.</p>
<div class="note"><strong>Why it matters for the position.</strong> A “C2 system” does not exercise command: it supports control and informs the commander. A specialist who confuses the two writes requirements that try to automate the decision instead of supporting it.</div>
<h4>The C2 system</h4>
<p>A C2 system always comprises four families of elements: <strong>people</strong> (commander, staff), <strong>processes</strong> (planning, targeting, assessment), <strong>structures</strong> (chain of command, command posts) and <strong>technology</strong> (communications and information systems). Technology is the most visible part, not the most decisive one.</p>`},
{t:'The Canadian model: Pigeau and McCann', h:`
<p>Ross Pigeau and Carol McCann, scientists at Defence Research and Development Canada (Toronto), proposed in the early 2000s a reconceptualization that remains a reference in the Canadian Armed Forces (main article: <em>Canadian Military Journal</em>, Spring 2002).</p>
<ul>
<li><strong>Command</strong>: “the creative expression of human will necessary to accomplish the mission.”</li>
<li><strong>Control</strong>: “those structures and processes devised by command to enable it and to manage risk.”</li>
<li><strong>C2</strong>: “the establishment of common intent to achieve coordinated action.”</li>
</ul>
<h4>The CAR model</h4>
<p>The capacity to command is described along three dimensions:</p>
<div class="tw"><table><thead><tr><th>Dimension</th><th>Content</th></tr></thead><tbody>
<tr><td><strong>C</strong>ompetency</td><td>physical, intellectual, emotional, interpersonal</td></tr>
<tr><td><strong>A</strong>uthority</td><td>legal (assigned by the organization) and personal (earned from peers and subordinates)</td></tr>
<tr><td><strong>R</strong>esponsibility</td><td>extrinsic (accountability) and intrinsic (moral commitment to the mission)</td></tr>
</tbody></table></div>
<p>Command is <strong>balanced</strong> when the three dimensions are commensurate. Imbalances are instructive: high authority with little intrinsic responsibility produces <em>dangerous</em> command; high responsibility with little authority produces <em>ineffective</em> command.</p>
<p><strong>Common intent</strong> has two parts: <em>explicit</em> intent (orders, briefings, what is said and written) and <em>implicit</em> intent (shared doctrine, training, culture, unstated expectations). The richer the implicit intent, the shorter the orders can be.</p>`},
{t:'The decision cycle: OODA', h:`
<p>John Boyd, a US Air Force colonel, described decision-making in combat as a cycle: <strong>Observe → Orient → Decide → Act</strong>. The advantage does not come from speed at every step, but from cycling more relevantly than the adversary, until the adversary’s decisions address a situation that no longer exists.</p>
<p>The critical step is <strong>Orient</strong>: observed information is interpreted through experience, culture, doctrine and analysis. Two staffs receiving the same operational picture can orient differently.</p>
<div class="tw"><table><thead><tr><th>Step</th><th>What a C2 system does</th><th>Example of AI support</th></tr></thead><tbody>
<tr><td>Observe</td><td>collection, sensors, reports</td><td>track sorting and correlation</td></tr>
<tr><td>Orient</td><td>common operational picture, fusion, analysis</td><td>report summarization, anomaly detection</td></tr>
<tr><td>Decide</td><td>planning, course of action comparison</td><td>generating and comparing options</td></tr>
<tr><td>Act</td><td>orders, synchronization, monitoring</td><td>order drafting, execution monitoring</td></tr>
</tbody></table></div>
<p>The Thales posting speaks of AI “in support of decision-making”: in an interview, always place a proposed function within this loop and state that the decision remains with the commander.</p>`},
{t:'Levels of warfare and command relationships', h:`
<h4>Three levels</h4>
<ul>
<li><strong>Strategic</strong>: national or Alliance objectives, employment of all instruments of power.</li>
<li><strong>Operational</strong>: campaigns and major operations; the level that links strategic objectives to tactical actions.</li>
<li><strong>Tactical</strong>: battles and engagements; the employment of units.</li>
</ul>
<p>Levels are defined by the <em>effect sought</em>, not by the size of the unit: a small team can produce a strategic effect.</p>
<h4>NATO command relationships</h4>
<div class="tw"><table><thead><tr><th>Term</th><th>What the authority allows</th><th>What it does not allow</th></tr></thead><tbody>
<tr><td><strong>FULLCOM</strong> — full command</td><td>everything: operations, administration, logistics</td><td>exists only within a nation; NATO never holds it</td></tr>
<tr><td><strong>OPCOM</strong> — operational command</td><td>assign missions or tasks, deploy units, reassign forces, retain or delegate OPCON and TACON</td><td>no administrative or logistic responsibility</td></tr>
<tr><td><strong>OPCON</strong> — operational control</td><td>direct forces for specific missions or tasks, usually limited by function, time or location; deploy units; retain or delegate TACON</td><td>no separate employment of components of the units; no administration or logistics</td></tr>
<tr><td><strong>TACOM</strong> — tactical command</td><td>assign tasks to forces under command to accomplish the mission assigned by higher authority</td><td>does not change the mission</td></tr>
<tr><td><strong>TACON</strong> — tactical control</td><td>detailed, usually local, direction and control of movements or manoeuvres needed to accomplish missions or tasks</td><td>no new mission or task</td></tr>
</tbody></table></div>
<p>Rule of thumb: <strong>COM</strong> = you can assign (missions for OPCOM, tasks for TACOM); <strong>CON</strong> = you direct what has already been assigned. Nations contributing to a NATO operation normally transfer OPCOM or OPCON through a Transfer of Authority (TOA), never full command.</p>`},
{t:'Mission command', h:`
<p><strong>Mission command</strong> (heir to the Prussian <em>Auftragstaktik</em>) is the command philosophy of Western armed forces: the superior states <em>what</em> to achieve and <em>why</em>, and leaves the <em>how</em> to the subordinate. It rests on the <strong>commander’s intent</strong>: a clear and concise expression of the purpose of the operation and the desired end state.</p>
<p>US Army ADP 6-0 lists seven principles: <strong>competence, mutual trust, shared understanding, commander’s intent, mission orders, disciplined initiative, risk acceptance</strong>.</p>
<h4>Centralized or decentralized control?</h4>
<p>The opposite of mission command is <em>detailed command</em>. Neither is always right: air defence or the employment of weapons with strategic effects call for tight control; a dispersed land operation with contested communications calls for decentralization. NATO research on C2 agility (SAS-065) describes five C2 approaches, from least to most network-enabled: <strong>conflicted, de-conflicted, coordinated, collaborative, edge</strong>. They differ along three variables: allocation of decision rights, patterns of interaction among entities, and distribution of information.</p>
<div class="note"><strong>Implication for a tool.</strong> A C2 system that requires a permanent link with higher headquarters contradicts mission command. A good requirement specifies degraded-mode operation: what can the subordinate do, with which data, when the network is down?</div>
<h4>Span of control and battle rhythm</h4>
<p><em>Span of control</em> is the number of direct subordinates a commander can effectively direct (classically three to five). The <em>battle rhythm</em> is a headquarters’ recurring cycle of meetings, reports and decisions; it synchronizes staff functions and drives what a system must produce, and when.</p>`}
],
retenir:[
 'Command is human (will, intent, responsibility); control is made of structures and processes that manage risk.',
 'Pigeau and McCann: C2 = the establishment of common intent to achieve coordinated action; command capability = Competency, Authority, Responsibility.',
 'In OODA, Orient is the decisive step; it is also where decision support helps most — and risks most.',
 'OPCOM assigns missions, OPCON directs forces for limited tasks, TACOM assigns tasks, TACON directs local movements; full command always remains national.',
 'Mission command requires clear intent and tools that work in degraded mode.'
],
sources:[
 'Pigeau, R. and McCann, C., “Re-conceptualizing Command and Control,” Canadian Military Journal, vol. 3, no. 1, Spring 2002.',
 'NATO, AJP-01 Allied Joint Doctrine, Edition F (December 2022); AAP-06, NATO Glossary of Terms and Definitions.',
 'US Army, ADP 6-0 Mission Command: Command and Control of Army Forces (2019).',
 'NATO STO, SAS-065, NATO NEC C2 Maturity Model (2010).',
 'Boyd, J., “The Essence of Winning and Losing” (1996).'
],
gloss:{
 'C2':'Command and control.',
 'CAR':'Competency, Authority, Responsibility — Pigeau and McCann’s model.',
 'OODA':'Observe, Orient, Decide, Act — John Boyd’s decision loop.',
 'FULLCOM':'Full command; always remains national.',
 'OPCOM':'Operational command: assign missions, deploy and reassign forces.',
 'OPCON':'Operational control: direct forces for missions or tasks limited by function, time or location.',
 'TACOM':'Tactical command: assign tasks to accomplish the mission set by higher authority.',
 'TACON':'Tactical control: detailed, local direction of movements and manoeuvres.',
 'TOA':'Transfer of Authority — formal transfer of a specified command relationship over national forces.',
 'Commander’s intent':'Concise expression of the purpose of the operation and the desired end state.',
 'Battle rhythm':'A headquarters’ recurring cycle of meetings, reports and decisions.'
},
q:[
{t:'u', q:'According to Pigeau and McCann, what is the definition of command?', ok:'The creative expression of human will necessary to accomplish the mission', ko:['An officer’s legal authority over subordinates','The structures and processes that make it possible to manage risk','The establishment of common intent to achieve coordinated action'], e:'The definition stresses human will and creativity. Structures and processes define control; common intent defines C2 as a whole.'},
{t:'u', q:'An officer is given broad legal authority and is highly competent, but feels no commitment to the mission and no sense of accountability. In the CAR model, this command is:', ok:'dangerous', ko:['ineffective','balanced','decentralized'], e:'High authority with low responsibility: risk of abuse of authority, hence dangerous command. The reverse (responsibility without authority) is ineffective.'},
{t:'m', q:'Which of these belong to <em>implicit</em> intent in Pigeau and McCann’s sense?', ok:['Doctrine shared by members of the unit','Cultural expectations specific to the organization','Experience gained through collective training'], ko:['The written operation order','The commander’s oral briefing before the operation'], e:'Explicit intent is what is said or written (orders, briefings). Implicit intent is everything that need not be said: doctrine, culture, shared experience.'},
{t:'u', q:'In the OODA loop, why is Orient considered the decisive step?', ok:'Because information is interpreted there through experience, culture and doctrine, which conditions every other step', ko:['Because it is the longest step and should therefore be fully automated','Because it is the only step where the commander intervenes','Because it replaces the decision when time is short'], e:'Boyd puts orientation at the centre: it shapes what we observe, what we decide and how we act. It is not a matter of duration.'},
{t:'o', q:'Rank these command relationships from broadest to most restricted.', o:['FULLCOM','OPCOM','OPCON','TACON'], e:'Full command covers everything, including administration. OPCOM allows assigning missions and reassigning forces; OPCON directs forces for limited tasks; TACON is limited to local direction of movements.'},
{t:'u', q:'A Canadian battalion is placed under OPCON of a multinational brigade. The brigade commander wants to detach one of its companies and employ it separately in another sector, under another unit. What does doctrine say?', ok:'OPCON does not, in itself, confer the authority to employ the unit’s components separately: the holder of OPCOM or the national authority must agree', ko:['It is allowed: OPCON gives every power except logistics','It is allowed only if the company remains under Canadian TACON','It is forbidden in all cases, even with Canada’s agreement'], e:'The definition of OPCON expressly excludes separate employment of the components of units. It is not impossible, but it requires broader authority.'},
{t:'u', q:'Which command relationship does a nation never transfer to a NATO commander?', ok:'Full command (FULLCOM)', ko:['Operational command (OPCOM)','Operational control (OPCON)','Tactical control (TACON)'], e:'Full command covers every aspect, including administration and discipline; it stays national. Nations normally transfer OPCOM or OPCON.'},
{t:'m', q:'Which are among the seven principles of mission command in ADP 6-0?', ok:['Mutual trust','Shared understanding','Disciplined initiative','Risk acceptance'], ko:['Detailed command','Unity of doctrine','Centralized execution'], e:'The seven principles: competence, mutual trust, shared understanding, commander’s intent, mission orders, disciplined initiative, risk acceptance.'},
{t:'u', q:'You are writing requirements for a tactical C2 tool. Which is most consistent with mission command?', ok:'When the link with higher headquarters is lost, the system shall allow the subordinate to continue planning and monitoring the operation with the last data received', ko:['The system shall block any subordinate action not approved in real time by higher headquarters','The system shall transmit every soldier’s position to the senior commander every second','The system shall automatically generate and issue the order without commander involvement'], e:'Mission command assumes the subordinate acts within the superior’s intent even without a link. A tool requiring constant approval imposes detailed command.'},
{t:'u', q:'What determines the level (strategic, operational, tactical) at which an action sits?', ok:'The effect sought and the objective it contributes to', ko:['The size of the unit executing it','The commander’s rank','The type of weapon system used'], e:'Levels are distinguished by the nature of the objectives. A small unit can produce a strategic effect.'},
{t:'u', q:'Which level links strategic objectives to tactical actions through the design of campaigns and major operations?', ok:'The operational level', ko:['The tactical level','The military strategic level','The political level'], e:'That is the operational level’s proper role: arranging tactical actions in time and space to achieve strategic objectives.'},
{t:'m', q:'According to NATO work on C2 agility (SAS-065), which variables distinguish C2 approaches?', ok:['Allocation of decision rights','Patterns of interaction among entities','Distribution of information'], ko:['Budget spent on information systems','Number of hierarchical levels','Type of radio network used'], e:'These three dimensions form the “C2 approach space.” An edge approach widely distributes decision rights, leaves interactions unconstrained and broadly distributes information.'},
{t:'o', q:'Rank the C2 approaches of the NATO C2 maturity model from least to most integrated.', o:['Conflicted','De-conflicted','Coordinated','Collaborative','Edge'], e:'Conflicted: no interaction. De-conflicted: avoid interfering. Coordinated: link some plans. Collaborative: shared plan. Edge: self-synchronization.'},
{t:'u', q:'A vendor claims: “Our C2 system commands the brigade.” What is the best critique?', ok:'A system supports control and informs the commander; command remains a human function that carries intent and responsibility', ko:['That is accurate provided the system is NATO-certified','That is wrong, because only strategic-level systems command','That is accurate if the system includes artificial intelligence'], e:'The command (human) versus control (structures and processes) distinction is the core of the module. No certification transfers command responsibility to software.'},
{t:'u', q:'What is a headquarters’ “battle rhythm”?', ok:'The recurring cycle of meetings, reports and decisions that synchronizes the staff’s work', ko:['The rate of advance of manoeuvre units','The rate of fire authorized by the rules of engagement','The interval between two personnel rotations'], e:'Battle rhythm organizes the staff’s time and determines when a system must deliver its products (situation reports, synchronization, decisions).'},
{t:'u', q:'A task force commander holds TACOM over a unit. What can that commander do?', ok:'Assign it tasks to accomplish the mission set by higher authority', ko:['Give it a new mission different from the one set by higher authority','Reassign its components to another command','Direct its administration and discipline'], e:'TACOM allows assigning tasks within the mission already set. Changing the mission or reassigning forces falls under OPCOM.'},
{t:'u', q:'According to Pigeau and McCann, what is the fundamental purpose of control?', ok:'To enable command and to manage risk', ko:['To replace command when the commander is absent','To monitor subordinates in order to punish deviations','To transmit orders as fast as possible'], e:'Control is subordinate to command: structures and processes devised by command, for command, and to manage risk.'}
]
});
