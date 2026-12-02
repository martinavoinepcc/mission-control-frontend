FC2.mod({
id:'m07',
titre:'Simulation Tools: MAK, MASA and Their Ecosystem',
requis:'Required — use of simulation tools “such as MAK and MASA”',
duree:'about 90 min',
objectifs:[
 'describe the MAK product line and the role of each product in a federation;',
 'explain what sets MASA SWORD apart: aggregate, autonomous units with doctrinal behaviour;',
 'choose between an entity-level and an aggregate simulation for a given need;',
 'place the other constructive simulations a specialist will encounter (JTLS-GO, JCATS, VBS, OneSAF);',
 'walk through scenario preparation, from order of battle to execution.'
],
sections:[
{t:'What the posting says, and what we infer', h:`
<p>The Thales posting asks for experience with “systems such as <strong>MAK</strong> and <strong>MASA</strong>.” These are two <em>vendors</em>, not two products. The reasonable inference is that the team uses their flagship constructive simulations — <strong>VR-Forces</strong> for MAK and <strong>SWORD</strong> for MASA — but the posting does not say so.</p>
<div class="note warn"><strong>In the interview, stay precise.</strong> Say “I understand you work with MAK and MASA tools; I assume VR-Forces and SWORD” rather than asserting it. And ask: which products, which versions, which architecture (HLA or DIS), connected to which C2 system?</div>
<p>The two vendors are complementary, which is probably why they are named together:</p>
<div class="tw"><table><thead><tr><th></th><th>MAK (VR-Forces)</th><th>MASA (SWORD)</th></tr></thead><tbody>
<tr><td>Vendor</td><td>MAK Technologies, Cambridge (Massachusetts), an ST Engineering company</td><td>MASA Group, Paris</td></tr>
<tr><td>Main resolution</td><td>entity level (platforms, individuals); can also aggregate</td><td>aggregate (units), platoon to division</td></tr>
<tr><td>Strength</td><td>open toolkit, interoperability, 3D visualization</td><td>doctrine-driven unit autonomy; few operators</td></tr>
<tr><td>Typical use</td><td>tactical training, experimentation, stimulating simulators and systems</td><td>brigade and division staff training, analysis</td></tr>
</tbody></table></div>
<p class="small muted">Product descriptions in this module come from the vendors’ public documentation; check current versions before citing them.</p>`},
{t:'The MAK product line', h:`
<p>MAK presents itself as an open simulation platform (marketed as MAK ONE). Each product maps to a role in a federation:</p>
<div class="tw"><table><thead><tr><th>Product</th><th>Role</th></tr></thead><tbody>
<tr><td><strong>VR-Forces</strong></td><td>computer-generated forces: scenario creation, land, air and naval entities, behaviours, tasks and plans; 2D and 3D interface; entity and aggregate modes</td></tr>
<tr><td><strong>VR-Link</strong></td><td>developer toolkit to make an application HLA- and DIS-compliant without writing the protocol yourself</td></tr>
<tr><td><strong>MAK RTI</strong></td><td>HLA run-time infrastructure</td></tr>
<tr><td><strong>VR-Vantage</strong></td><td>3D visualization and image generation</td></tr>
<tr><td><strong>VR-Engage</strong></td><td>first-person role-player station (driver, gunner, pilot, dismounted soldier)</td></tr>
<tr><td><strong>MAK Data Logger</strong></td><td>recording and playback of simulation traffic — essential for after-action review and analysis</td></tr>
<tr><td><strong>VR-Exchange</strong></td><td>gateway between protocols and federations (DIS, HLA and others)</td></tr>
<tr><td><strong>WebLVC Server</strong></td><td>bridge to web applications</td></tr>
</tbody></table></div>
<h4>What to remember about VR-Forces</h4>
<ul>
<li><strong>Two-part architecture</strong>: a simulation engine (back-end) and a graphical interface (front-end) communicating over the network. Several back-ends can be distributed to scale.</li>
<li><strong>Tasks and plans</strong>: the operator assigns entities tasks (move along a route, patrol, follow) and chains them into conditional plans (“when this event occurs, do this task”).</li>
<li><strong>Extensibility</strong>: behaviours scriptable in Lua, configurable models, and C++ APIs to add your own models. This is where “programming knowledge” comes in.</li>
<li><strong>Native interoperability</strong>: DIS and HLA (RPR FOM), which makes it a good “stimulator” to feed a C2 system or a simulator with credible tracks.</li>
</ul>`},
{t:'MASA SWORD', h:`
<p>SWORD is an <strong>aggregate</strong> constructive simulation whose central argument is <strong>doctrinal autonomy</strong>: simulated units receive operational-level orders — the kind a real subordinate would receive — and execute them on their own, applying behaviour models derived from doctrine.</p>
<p>Practical consequences:</p>
<ul>
<li><strong>Few operators.</strong> A small team can animate a division, where an entity-level simulation would need a full room.</li>
<li><strong>Realistic reports.</strong> Units report as real subordinates would, feeding the training audience’s command post.</li>
<li><strong>Good coupling to C2.</strong> Because units understand high-level orders, translating an operational order into simulated tasks is short — exactly what C2SIM aims at (module 6).</li>
<li><strong>Doctrinal adaptation.</strong> Behaviours are described in modifiable models; adapting the simulation to another army’s doctrine is a matter of configuration and modelling, not a rewrite.</li>
</ul>
<p>SWORD also covers non-conventional scenarios: stabilization, disaster relief, populations, civilian organizations. The vendor offers an analysis variant able to replay a scenario many times.</p>
<h4>A reference to know</h4>
<p>SWORD is at the core of <strong>SOULT</strong>, the French Army’s simulation system for command post training. SOULT replaced <strong>SCIPIO</strong>, which Thales built with MASA: the link between Thales and MASA is long-standing. Other armies use SWORD; check the current list with the vendor before citing it.</p>`},
{t:'Choosing the right level, and knowing the neighbours', h:`
<h4>Entity or aggregate: the question to ask</h4>
<p>The right question is not “which tool is best?” but <strong>“who is the training audience, and which decisions must it make?”</strong></p>
<div class="tw"><table><thead><tr><th>Need</th><th>Suitable level</th><th>Why</th></tr></thead><tbody>
<tr><td>Train a brigade staff to plan and conduct</td><td>aggregate</td><td>the audience decides at battalion level; vehicle detail is noise and costs operators</td></tr>
<tr><td>Evaluate a new sensor on a vehicle</td><td>entity</td><td>the phenomenon studied plays out at platform scale</td></tr>
<tr><td>Stimulate a C2 system with tracks to test it</td><td>entity, or aggregate with disaggregation</td><td>the system expects platform or unit positions depending on its echelon</td></tr>
<tr><td>Compare two force structures over a campaign</td><td>aggregate, multiple runs</td><td>hundreds of fast replications are needed</td></tr>
</tbody></table></div>
<p>In a mixed architecture, an aggregate simulation provides the broad context while an entity-level simulation details an area of interest: the two talk over HLA, typically with the NETN FOM for transfer of responsibility.</p>
<h4>Other names you will encounter</h4>
<div class="tw"><table><thead><tr><th>Simulation</th><th>Key points</th></tr></thead><tbody>
<tr><td><strong>JTLS-GO</strong></td><td>aggregate joint theatre-level simulation; the main simulation for the NATO Joint Warfare Centre’s major exercises</td></tr>
<tr><td><strong>JCATS</strong></td><td>entity-level joint simulation from Lawrence Livermore National Laboratory, widely used in allied simulation centres</td></tr>
<tr><td><strong>OneSAF</strong></td><td>US Army entity-level semi-automated forces</td></tr>
<tr><td><strong>VBS</strong> (Bohemia Interactive Simulations)</td><td>3D tactical virtual simulation, “serious game” type</td></tr>
</tbody></table></div>
<p>In Canada, the Canadian Army Simulation Centre (Kingston) supports command post exercises; secondary sources mention JCATS there. On the Canadian side, note also that Presagis (Montréal), publisher of STAGE, has wound down: STAGE is no longer offered as a standalone product.</p>`},
{t:'Preparing and running a simulation scenario', h:`
<p>Whatever the tool, the work follows the same steps. Knowing them lets you talk to both operators and integrators.</p>
<ol>
<li><strong>Start from the objective.</strong> Which decisions must the audience make? What data does the analysis need? (DSEEP steps 1 and 2.)</li>
<li><strong>Terrain.</strong> Choose or build the database; check <em>correlation</em> across all systems (simulation, visualization, C2 system): same georeferencing, same roads, same bridges.</li>
<li><strong>Order of battle.</strong> Build each side’s forces: organization, equipment, holdings, command relationships. This is the longest step; import it where possible (C2SIM).</li>
<li><strong>Behaviours and rules.</strong> Set each side’s doctrine, rules of engagement and postures; prepare the opposing force’s plans.</li>
<li><strong>Initial situation.</strong> Positions, states, control measures, weather, start time.</li>
<li><strong>Testing.</strong> Run the scenario standalone, then federated; check that planned events occur and that data reaches the C2 system.</li>
<li><strong>Execution.</strong> Animate: operators translate the audience’s orders, play subordinates and flanking units, and report. Exercise control adjusts the tempo and can save, roll back or replay.</li>
<li><strong>Exploitation.</strong> Extract logs, compute the planned measures, prepare the after-action review.</li>
</ol>
<div class="note"><strong>The rare skill.</strong> Learning to drive the tool takes a few weeks. What the posting seeks — and pays for — is the ability to translate an operational need into a scenario, behaviours and measures. That is why it asks for five years of military or equivalent experience rather than a tool certification.</div>`}
],
retenir:[
 'MAK and MASA are vendors; VR-Forces and SWORD are an inference — say so in the interview.',
 'MAK: VR-Forces (CGF), VR-Link (HLA/DIS toolkit), MAK RTI, VR-Vantage (3D), VR-Engage (role-player), Data Logger (recording), VR-Exchange (gateway).',
 'SWORD: aggregate simulation with doctrine-driven autonomous units; few operators; good coupling to C2; core of SOULT, which replaced SCIPIO (Thales with MASA).',
 'The simulation level is chosen according to the training audience and the decisions to be trained.',
 'JTLS-GO (theatre, NATO), JCATS (entity, joint), OneSAF (entity, US Army), VBS (virtual 3D).',
 'Preparation: objective, correlated terrain, order of battle, behaviours, initial situation, testing, execution, exploitation.'
],
sources:[
 'MAK Technologies (ST Engineering), public MAK ONE documentation: VR-Forces, VR-Link, MAK RTI, VR-Vantage, VR-Engage, Data Logger, VR-Exchange, WebLVC Server.',
 'MASA Group, public SWORD documentation.',
 'French Ministry of the Armed Forces, SOULT programme; history of the SCIPIO programme.',
 'NATO Joint Warfare Centre, public presentations on the use of JTLS-GO.',
 'Lawrence Livermore National Laboratory, public JCATS fact sheet.',
 'Thales posting R0342412 (text recovered 2 December 2026).'
],
gloss:{
 'VR-Forces':'MAK’s computer-generated forces simulation (entity and aggregate).',
 'VR-Link':'MAK toolkit for connecting an application to HLA and DIS.',
 'SWORD':'MASA’s aggregate constructive simulation with doctrine-driven autonomous units.',
 'SOULT':'French Army simulation system for command post training, built on SWORD.',
 'SCIPIO':'SOULT’s predecessor, built by Thales with MASA.',
 'JTLS-GO':'Joint Theater Level Simulation – Global Operations; aggregate theatre simulation.',
 'JCATS':'Joint Conflict and Tactical Simulation; entity-level joint simulation.',
 'OneSAF':'One Semi-Automated Forces; US Army entity-level simulation.',
 'VBS':'Virtual Battlespace; tactical virtual simulation from Bohemia Interactive Simulations.',
 'Order of battle':'A side’s organization, equipment and command relationships.',
 'Terrain correlation':'Consistency of terrain representation across all systems in a federation.'
},
q:[
{t:'u', q:'What exactly does the Thales posting say about simulation tools?', ok:'It mentions systems “such as MAK and MASA,” without naming products', ko:['It requires VR-Forces certification','It names SWORD and JTLS-GO','It requires mastery of MAK RTI programming'], e:'MAK and MASA are vendors. VR-Forces and SWORD are a reasonable inference to be presented as such.'},
{t:'u', q:'Which MAK product is the toolkit for making an application HLA- and DIS-compliant?', ok:'VR-Link', ko:['VR-Vantage','VR-Engage','MAK Data Logger'], e:'VR-Link is the developer toolkit. VR-Vantage visualizes, VR-Engage is the role-player station, the Data Logger records.'},
{t:'u', q:'After an exercise, you must replay the exact sequence of events exchanged on the simulation network for the after-action review. Which MAK product fills this role?', ok:'MAK Data Logger', ko:['VR-Exchange','MAK RTI','VR-Forces'], e:'The Data Logger records and plays back simulation traffic. VR-Exchange is a gateway; the RTI routes in real time.'},
{t:'u', q:'What is MASA SWORD’s central argument?', ok:'Aggregate units that execute operational-level orders on their own according to doctrine-derived behaviour models', ko:['Photorealistic first-person 3D rendering','A network protocol toolkit for developers','Detailed physical modelling of each vehicle'], e:'The doctrinal autonomy of units is what reduces the number of operators and eases coupling to C2.'},
{t:'m', q:'What practical consequences follow from unit autonomy in a simulation like SWORD?', ok:['Fewer operators to animate a large formation','Reports close to those of real subordinates','A shorter translation between an operational order and its simulated execution'], ko:['Representation of every soldier and vehicle','Inability to adapt behaviours to another doctrine','No need to prepare an order of battle'], e:'Autonomy does not remove scenario preparation, and behaviours are precisely configurable.'},
{t:'u', q:'What historical link unites Thales, MASA and the French Army?', ok:'SOULT, built on SWORD, replaced SCIPIO, which Thales built with MASA', ko:['Thales acquired MASA in 2020','SWORD is a Thales product distributed by MASA','SCIPIO replaced SOULT in 2023'], e:'SCIPIO (Thales with MASA) preceded SOULT (built on SWORD) for command post training.'},
{t:'u', q:'You must train a division staff for five days with six operators. What do you recommend?', ok:'An aggregate simulation with autonomous units, SWORD-type', ko:['An entity-level simulation where each vehicle is tasked by an operator','A network of first-person stations','No simulation: only a live exercise fits this level'], e:'The audience decides at brigade and battalion level; with six operators, only an aggregate and autonomous simulation can carry the load.'},
{t:'u', q:'You must evaluate the contribution of a new sensor fitted to a reconnaissance vehicle. Which simulation level fits?', ok:'Entity level, where the platform and its sensor are modelled individually', ko:['Aggregate theatre level','A seminar wargame only','Aggregate level, because it is faster'], e:'The phenomenon studied plays out at platform scale: it must be represented explicitly.'},
{t:'u', q:'Which simulation is the main simulation for the NATO Joint Warfare Centre’s major exercises?', ok:'JTLS-GO', ko:['VBS','OneSAF','VR-Engage'], e:'JTLS-GO is an aggregate joint theatre-level simulation used in Stavanger for high-level command post exercises.'},
{t:'m', q:'Which are entity-level simulations?', ok:['JCATS','OneSAF','VR-Forces'], ko:['JTLS-GO','SWORD'], e:'JTLS-GO and SWORD are aggregate. VR-Forces is mainly entity level, though it can aggregate.'},
{t:'u', q:'In VR-Forces, how do you describe what an entity must do over the scenario?', ok:'With tasks (move, patrol, follow) chained into conditional plans', ko:['With a FOM specific to each entity','With a SISO enumeration file','Only by driving the entity manually in real time'], e:'Tasks and plans are the basic mechanism; they can be enriched with scripts and added models.'},
{t:'u', q:'During testing, a simulated column crosses a river where the staff’s C2 system shows no bridge. What is the most likely cause?', ok:'A terrain correlation fault between the simulation and the C2 system', ko:['A poorly set dead reckoning threshold','An order of battle error','An incompatible FOM'], e:'The two systems do not share the same terrain representation. Correlation is checked before the exercise.'},
{t:'o', q:'Put these scenario preparation steps in order.', o:['Specify the decisions the audience must make','Prepare and correlate the terrain','Build the order of battle','Set behaviours and the initial situation','Test standalone, then federated','Execute and animate'], e:'Always start from the objective. Terrain comes before the order of battle, since forces are placed on it; testing comes before execution.'},
{t:'u', q:'Which question matters most when choosing between an aggregate and an entity-level simulation?', ok:'Who is the training audience, and which decisions must it make?', ko:['Which tool has the best 3D visualization?','Which vendor is geographically closest?','Which simulation has the largest entity catalogue?'], e:'The simulation level follows from the objective, never from the tool’s features.'},
{t:'u', q:'What can be said about the STAGE tool and its Montréal publisher Presagis?', ok:'Presagis has wound down and STAGE is no longer offered as a standalone product', ko:['STAGE is the tool required by the Thales posting','Presagis acquired MAK in 2025','STAGE became NATO’s official simulation'], e:'A useful fact to show you know the Canadian ecosystem and its current state.'},
{t:'u', q:'In a mixed architecture, an aggregate simulation covers the whole theatre and an entity-level simulation details an area of interest. Which HLA mechanism and which FOM support moving a unit from one to the other?', ok:'Ownership management, with the NETN FOM’s transfer of modelling responsibility module', ko:['DIS dead reckoning, with the RPR FOM alone','Data distribution management, with CIGI','The WebLVC protocol, with CDB'], e:'NETN provides the transfer of modelling responsibility module, which relies on HLA ownership management.'}
]
});
