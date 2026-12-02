FC2.mod({
id:'m06',
titre:'Simulation Interoperability: DIS, HLA, C2SIM',
requis:'Required — simulation and integration; asset — programming knowledge',
duree:'about 120 min',
objectifs:[
 'explain how DIS lets simulators interoperate and what dead reckoning is;',
 'describe the HLA architecture: federation, federate, RTI, FOM, SOM, and the service groups;',
 'place the RPR FOM and NETN reference models and their current versions;',
 'explain how C2SIM links a C2 system to a simulation;',
 'walk through the seven steps of DSEEP to build a simulation environment.'
],
sections:[
{t:'The problem: making different simulations play together', h:`
<p>No simulation does everything. A serious exercise links a land simulation, an air simulation, crew simulators, real C2 systems and recording tools. For that to work, everyone must agree on four things:</p>
<ul>
<li><strong>what to exchange</strong> — which entities, attributes, events;</li>
<li><strong>how to encode it</strong> — formats, units, reference frames (the whole Earth in geocentric coordinates, for instance);</li>
<li><strong>how to manage time</strong> — everyone in real time, or a coordinated logical clock;</li>
<li><strong>what the world looks like</strong> — terrain, weather, enumerations (which code designates which vehicle type).</li>
</ul>
<p>Three generations of answers: <strong>DIS</strong> (a protocol), <strong>HLA</strong> (an architecture), and complementary standards around them (C2SIM for C2, CIGI for image generators, WebLVC for the web, CDB for terrain).</p>`},
{t:'DIS: the protocol', h:`
<p><strong>DIS</strong> (Distributed Interactive Simulation) is <strong>IEEE 1278.1</strong>. The current version is <strong>DIS 7</strong> (IEEE 1278.1-2012); no version 8 has been published.</p>
<p>The principle is simple: each simulator broadcasts on the network, usually over UDP, fixed-format binary messages called <strong>PDUs</strong> (Protocol Data Units). DIS 7 defines <strong>72 PDU types in 13 families</strong>. The most common:</p>
<div class="tw"><table><thead><tr><th>PDU</th><th>Content</th></tr></thead><tbody>
<tr><td><strong>Entity State</strong></td><td>identity, type, location, orientation, velocity, appearance of an entity</td></tr>
<tr><td>Fire, Detonation</td><td>weapon fire and impact events</td></tr>
<tr><td>Transmitter, Signal, Receiver</td><td>simulated radio communications</td></tr>
<tr><td>Electromagnetic Emission</td><td>radar emissions</td></tr>
<tr><td>Start/Resume, Stop/Freeze</td><td>simulation management</td></tr>
</tbody></table></div>
<h4>Design principles</h4>
<ul>
<li><strong>No central server.</strong> Each simulator is autonomous and responsible for its own entities.</li>
<li><strong>Ground truth is broadcast.</strong> Each simulator announces the true state of its entities; the receiver decides what it can perceive.</li>
<li><strong>Entity identifier</strong> in three parts: site, application, entity.</li>
<li>Common <strong>enumerations</strong> published by SISO (SISO-REF-010): the same code designates the same equipment type for everyone.</li>
</ul>
<h4>Dead reckoning</h4>
<p>Broadcasting every entity’s position every frame would saturate the network. Each PDU therefore carries velocity, acceleration and an agreed extrapolation algorithm. The receiver extrapolates the position between messages. The sender runs the same calculation and issues an update only when the error between true and extrapolated position exceeds a <strong>threshold</strong>, or when a maximum interval (the “heartbeat,” classically five seconds) has elapsed.</p>
<p><strong>DIS limitations</strong>: broadcast (everyone receives everything), real time only, data model fixed by the standard.</p>`},
{t:'HLA: the architecture', h:`
<p><strong>HLA</strong> (High Level Architecture) is <strong>IEEE 1516</strong>. Editions: 1516-2000; <strong>1516-2010</strong>, known as <em>HLA Evolved</em>, the most widely deployed; and <strong>1516-2025, known as HLA 4</strong>, published in August 2025. In NATO, HLA is covered by STANAG 4603.</p>
<h4>Vocabulary</h4>
<div class="tw"><table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody>
<tr><td><strong>Federate</strong></td><td>a participating application (simulation, logger, gateway, live system)</td></tr>
<tr><td><strong>Federation</strong></td><td>the set of federates sharing a common data model</td></tr>
<tr><td><strong>RTI</strong></td><td>the Run-Time Infrastructure: the middleware through which all exchanges pass</td></tr>
<tr><td><strong>FOM</strong></td><td>Federation Object Model: the common data contract (object classes, attributes, interactions, parameters)</td></tr>
<tr><td><strong>SOM</strong></td><td>Simulation Object Model: what a given federate can publish and subscribe to</td></tr>
<tr><td><strong>OMT</strong></td><td>Object Model Template: the standard format for writing FOMs and SOMs</td></tr>
</tbody></table></div>
<p>The standard has three parts: the <strong>rules</strong> (ten: five for federations, five for federates), the <strong>interface specification</strong> (RTI services) and the <strong>OMT</strong>.</p>
<h4>The fundamental difference from DIS</h4>
<p>HLA does not fix the data: it fixes <em>how data is declared and exchanged</em>. Each federation chooses its FOM. Exchanges follow a <strong>publish–subscribe</strong> model: a federate declares what it publishes and what it subscribes to, and the RTI delivers only what is needed.</p>
<h4>Service groups</h4>
<ol>
<li><strong>Federation management</strong> — create, join, resign, synchronize, save/restore.</li>
<li><strong>Declaration management</strong> — publish, subscribe.</li>
<li><strong>Object management</strong> — register instances, update attributes, send interactions.</li>
<li><strong>Ownership management</strong> — transfer responsibility for an attribute from one federate to another.</li>
<li><strong>Time management</strong> — advance logical clocks in a coordinated way.</li>
<li><strong>Data distribution management</strong> — finer filtering by regions of interest.</li>
</ol>
<p>Two rules to know by heart: during execution, <strong>all exchange of FOM data among federates occurs via the RTI</strong>; and <strong>at any given time, an instance attribute is owned by at most one federate</strong>.</p>
<p><strong>Time management.</strong> A federate can be <em>time-regulating</em> (it constrains others’ advance) and/or <em>time-constrained</em>. <em>Lookahead</em> is a federate’s promise not to send a time-stamped event earlier than its current time plus that interval; it lets others advance without risking a message “from the past.” A federation can thus run faster or slower than real time while remaining causally correct — something DIS cannot do.</p>
<div class="note warn"><strong>Classic trap.</strong> The RTI API is standardized, but RTIs from different vendors do not interoperate on the wire: all federates of a federation use the same RTI. And two HLA-compliant federates interoperate only if they share a FOM.</div>`},
{t:'Reference models: RPR FOM and NETN', h:`
<p>Since every federation chooses its FOM, the community standardized reference FOMs to avoid starting from scratch.</p>
<ul>
<li><strong>RPR FOM</strong> (Real-time Platform Reference FOM, pronounced “reaper”) — a SISO standard. It maps the DIS content into HLA: same entities, same events, same dead reckoning. It is the default FOM for real-time platform simulation. Version 2.0 is the most widely deployed; <strong>version 3.0 was approved in November 2025</strong>.</li>
<li><strong>NETN FOM</strong> (NATO Education and Training Network) — published by NATO in <strong>AMSP-04</strong>; version 4.0 (Edition C, March 2025). It extends the RPR FOM with modules: aggregate units and organizations, logistics, transfer of modelling responsibility between federates, and tasking of simulated entities.</li>
</ul>
<p>Since HLA Evolved, a FOM can be <strong>modular</strong>: modules are combined rather than editing a monolithic file.</p>
<h4>Gateways and bridges</h4>
<p>A <strong>gateway</strong> translates between architectures (DIS ↔ HLA). A <strong>bridge</strong> links two HLA federations. Each translation adds latency and loses information: keep them to the minimum necessary.</p>
<h4>Other standards to place</h4>
<div class="tw"><table><thead><tr><th>Standard</th><th>Role</th></tr></thead><tbody>
<tr><td><strong>CIGI</strong> 4.0 (SISO-STD-013-2014)</td><td>interface between a simulation host and its image generator</td></tr>
<tr><td><strong>WebLVC</strong> (SISO-STD-017-2022)</td><td>exchanging simulation data with web applications (JSON over WebSocket)</td></tr>
<tr><td><strong>CDB</strong> (OGC standard)</td><td>synthetic environment database: one terrain for everyone</td></tr>
<tr><td><strong>TENA</strong></td><td>US architecture for instrumented test and training ranges</td></tr>
</tbody></table></div>`},
{t:'C2SIM: linking C2 to simulation', h:`
<p>In a command post exercise, the staff works on its <strong>real C2 system</strong>. Without interoperability, operators manually re-key orders into the simulation and re-enter reports in the other direction: slow, costly and error-prone.</p>
<p><strong>C2SIM</strong> is the standard that automates this exchange: <strong>SISO-STD-019-2020</strong>, adopted by NATO in 2023 as <strong>STANAG 4856</strong>. It replaces two earlier standards: <strong>MSDL</strong> (Military Scenario Definition Language) and <strong>C-BML</strong> (Coalition Battle Management Language).</p>
<p>C2SIM exchanges three types of content, expressed against a common <strong>ontology</strong>:</p>
<ul>
<li><strong>initialization</strong> — order of battle, starting positions, control measures;</li>
<li><strong>orders</strong> — from the C2 system to the simulation, in a form the simulation can execute;</li>
<li><strong>reports</strong> — from the simulation to the C2 system: positions, observations, unit status.</li>
</ul>
<p>The <strong>LOX</strong> extension (Land Operations Extension, SISO-STD-020-2020) adds land-specific vocabulary.</p>
<div class="note"><strong>Why it is central to the position.</strong> The posting seeks someone who understands operations, C2 and simulation together. C2SIM is exactly where the three meet: an operational order must become a task a simulated unit can execute, and AI decision support plugs naturally into this order → simulation → report loop.</div>
<p>A subtle point: a human order is rich in implicit content (“secure the crossroads”); a simulation needs explicit parameters. The quality of the coupling therefore depends on the autonomy of simulated units — the main argument for aggregate simulations with doctrinal behaviour (module 7).</p>`},
{t:'DSEEP: the method for building an environment', h:`
<p>Linking simulations is an engineering project. The reference process is <strong>DSEEP</strong> (Distributed Simulation Engineering and Execution Process), <strong>IEEE 1730-2022</strong>. It replaces FEDEP (IEEE 1516.3-2003), which was HLA-specific. The <strong>DMAO</strong> overlay (IEEE 1730.1) addresses environments mixing several architectures.</p>
<ol>
<li><strong>Define simulation environment objectives.</strong></li>
<li><strong>Perform conceptual analysis</strong> — scenario, conceptual model, requirements.</li>
<li><strong>Design the simulation environment</strong> — select member applications, allocate responsibilities.</li>
<li><strong>Develop the simulation environment</strong> — data exchange model (the FOM), agreements, modifications.</li>
<li><strong>Integrate and test the simulation environment.</strong></li>
<li><strong>Execute the simulation.</strong></li>
<li><strong>Analyze data and evaluate results.</strong></li>
</ol>
<p><strong>Federation agreements</strong> (step 4) record everything the FOM does not say: who models what, which enumerations, which terrain, which time management, which naming conventions. Most integration problems come from incomplete agreements, not from the standard.</p>
<p>The first two steps are where an operations specialist carries the most weight: translating a training or experimentation need into objectives, a scenario and requirements. Jumping straight to step 4 is the most expensive mistake.</p>`}
],
retenir:[
 'DIS (IEEE 1278.1-2012, DIS 7): PDU-based protocol, serverless, real time; 72 PDU types in 13 families; dead reckoning with threshold and heartbeat.',
 'HLA (IEEE 1516; Evolved 2010; HLA 4 in 2025): RTI-based publish–subscribe architecture; the FOM is the data contract.',
 'Two federates interoperate only if they share a FOM and the same RTI.',
 'RPR FOM = DIS content in HLA (v3.0 approved November 2025); NETN (AMSP-04) extends it for NATO.',
 'C2SIM (SISO-STD-019-2020, STANAG 4856): initialization, orders, reports; replaces MSDL and C-BML.',
 'DSEEP (IEEE 1730-2022): objectives, conceptual analysis, design, development, integration and test, execution, analysis.'
],
sources:[
 'IEEE 1278.1-2012, Standard for Distributed Interactive Simulation — Application Protocols.',
 'IEEE 1516-2010 (HLA Evolved) and IEEE 1516-2025 (HLA 4); NATO, STANAG 4603.',
 'SISO-STD-001, RPR FOM (v2.0; v3.0 approved November 2025); SISO-REF-010, enumerations.',
 'NATO, AMSP-04 NETN FOM, Edition C (March 2025).',
 'SISO-STD-019-2020 (C2SIM) and SISO-STD-020-2020 (LOX); NATO, STANAG 4856 (2023).',
 'IEEE 1730-2022 (DSEEP) and IEEE 1730.1 (DMAO).',
 'SISO-STD-013-2014 (CIGI 4.0); SISO-STD-017-2022 (WebLVC); OGC CDB.'
],
gloss:{
 'DIS':'Distributed Interactive Simulation — IEEE 1278.1.',
 'PDU':'Protocol Data Unit — a DIS message.',
 'Dead reckoning':'Extrapolation of position between updates.',
 'HLA':'High Level Architecture — IEEE 1516.',
 'RTI':'Run-Time Infrastructure.',
 'FOM':'Federation Object Model — a federation’s data contract.',
 'SOM':'Simulation Object Model — a federate’s exchange capabilities.',
 'OMT':'Object Model Template.',
 'Lookahead':'Interval within which a federate promises not to send a time-stamped event.',
 'RPR FOM':'Real-time Platform Reference FOM (SISO).',
 'NETN':'NATO Education and Training Network FOM (AMSP-04).',
 'C2SIM':'Command and Control Systems – Simulation Systems Interoperation (SISO-STD-019, STANAG 4856).',
 'MSDL / C-BML':'Earlier standards replaced by C2SIM.',
 'DSEEP':'Distributed Simulation Engineering and Execution Process — IEEE 1730.',
 'CIGI':'Common Image Generator Interface.',
 'CDB':'OGC standard for synthetic environment databases.',
 'SISO':'Simulation Interoperability Standards Organization.'
},
q:[
{t:'u', q:'What is the current version of DIS?', ok:'DIS 7, i.e. IEEE 1278.1-2012', ko:['DIS 8, i.e. IEEE 1278.1-2023','DIS 6, i.e. IEEE 1516-2010','DIS 4, i.e. SISO-STD-019-2020'], e:'DIS 7 is IEEE 1278.1-2012. No version 8 has been published. IEEE 1516 is HLA and SISO-STD-019 is C2SIM.'},
{t:'u', q:'In DIS, a simulator has not issued an Entity State PDU for a vehicle for three seconds, although the vehicle is driving straight at constant speed. Why?', ok:'The dead-reckoned position stays within the threshold: no update is needed before the heartbeat', ko:['The simulator has failed','DIS only issues a PDU when the vehicle stops','The RTI filtered the message for lack of subscribers'], e:'The sender issues an update only when the error exceeds the threshold or the maximum interval is reached. There is no RTI in DIS.'},
{t:'m', q:'Which statements correctly describe DIS?', ok:['No central server','Each simulator broadcasts the ground truth of its own entities','Real time only','Fixed-format binary messages called PDUs'], ko:['Each exercise defines its own data model','Exchanges go through a run-time infrastructure','Natively allows running faster than real time with guaranteed causality'], e:'A federation-specific data model, a run-time infrastructure and logical time management characterize HLA.'},
{t:'u', q:'Two simulations are “HLA Evolved compliant.” One uses the RPR FOM, the other a vendor-specific FOM. Can they interoperate as is?', ok:'No: HLA compliance does not guarantee interoperability; a common FOM or a translation is required', ko:['Yes: HLA compliance is sufficient','Yes, provided they use RTIs from different vendors','No: HLA Evolved forbids proprietary FOMs'], e:'HLA standardizes how to exchange, not the content. Without a common FOM, federates do not understand each other.'},
{t:'u', q:'In HLA, which document describes what a given federate can publish and subscribe to?', ok:'The SOM', ko:['The FOM','The OMT','The RTI'], e:'The SOM describes a federate’s capabilities; the FOM, the federation’s contract; the OMT is the template in which both are written.'},
{t:'u', q:'A vehicle simulated by federate A enters the area covered by a higher-fidelity simulator B, which must take over updating its position. Which HLA service group enables this?', ok:'Ownership management', ko:['Declaration management','Data distribution management','Federation management'], e:'Ownership management transfers responsibility for an attribute from one federate to another; an attribute has at most one owner at a time.'},
{t:'u', q:'What is lookahead for in HLA time management?', ok:'A federate promises not to send a time-stamped event earlier than its current time plus that interval, which lets others advance without violating causality', ko:['It sets sensor detection range','It tells the RTI how many frames to render ahead','It sets the dead reckoning threshold'], e:'Without lookahead, time-constrained federates could never advance safely. It is the basis of coordinated time advance.'},
{t:'m', q:'Which of these are HLA rules?', ok:['During execution, all exchange of FOM data among federates occurs via the RTI','At any given time, an instance attribute is owned by at most one federate','The federation has a FOM documented according to the OMT'], ko:['All federates must run in real time','Federates must use the RPR FOM','Each federate must embed its own RTI from the vendor of its choice'], e:'HLA imposes neither real time nor a particular FOM. And all federates of a federation share the same RTI.'},
{t:'u', q:'What is the RPR FOM?', ok:'A SISO reference FOM that maps DIS content into HLA for real-time platform simulation', ko:['NATO’s logistics FOM','A royalty-free RTI','The successor to C2SIM'], e:'The RPR FOM carries over DIS entities, events and dead reckoning. Version 3.0 was approved in November 2025.'},
{t:'u', q:'Which statement about the NETN FOM is correct?', ok:'It is published by NATO in AMSP-04 and extends the RPR FOM with modules (aggregate units, logistics, transfer of modelling responsibility, tasking)', ko:['It replaces HLA within NATO','It is an IEEE standard published in 2012','It can only be used with DIS'], e:'NETN is modular and built on the RPR FOM; version 4.0, AMSP-04 Edition C, March 2025.'},
{t:'m', q:'What are the three types of content exchanged by C2SIM?', ok:['Initialization (order of battle, starting positions)','Orders, from the C2 system to the simulation','Reports, from the simulation to the C2 system'], ko:['Image generator video streams','Terrain updates','Data link encryption keys'], e:'Initialization, orders and reports: C2SIM closes the loop between the staff and the simulated units.'},
{t:'u', q:'Which standards does C2SIM replace?', ok:'MSDL and C-BML', ko:['DIS and HLA','CIGI and CDB','FEDEP and DSEEP'], e:'MSDL described the scenario; C-BML, orders and reports. C2SIM (SISO-STD-019-2020, STANAG 4856) unifies them.'},
{t:'o', q:'Put the seven DSEEP steps in order.', o:['Define objectives','Perform conceptual analysis','Design the environment','Develop the environment','Integrate and test','Execute','Analyze data and evaluate results'], e:'IEEE 1730-2022. The first two steps fix the need; jumping straight to development is the most expensive mistake.'},
{t:'u', q:'During integration, two federates designate the same tank with two different type codes. Where should this have been settled?', ok:'In the federation agreements, during the DSEEP development step', ko:['In the RTI code','In the IEEE 1516 standard itself','During the analysis step'], e:'Federation agreements record what the FOM does not say: enumerations, terrain, allocation of modelling, conventions.'},
{t:'u', q:'Which edition of HLA was published in August 2025?', ok:'IEEE 1516-2025, known as HLA 4', ko:['IEEE 1516-2010, known as HLA Evolved','IEEE 1278.1-2025, known as HLA 3','IEEE 1730-2025, known as HLA 5'], e:'HLA 4 is IEEE 1516-2025. HLA Evolved (2010) remains the most widely deployed.'},
{t:'u', q:'You must connect an existing DIS simulator to an HLA federation. What component do you add, and what does it cost?', ok:'A DIS–HLA gateway; it adds latency and can lose information in translation', ko:['An HLA bridge; it is cost-free','A second RTI; it doubles throughput','A CIGI image generator; it converts PDUs'], e:'A gateway translates between architectures; a bridge links two HLA federations. Every translation has a cost.'},
{t:'u', q:'Which standard governs the interface between a simulation host and its image generator?', ok:'CIGI', ko:['WebLVC','CDB','C2SIM'], e:'CIGI (SISO-STD-013-2014 for version 4.0). WebLVC serves web applications; CDB, terrain databases.'},
{t:'u', q:'A staff issues the order “secure the crossroads” through C2SIM. What mainly determines whether the simulation will execute it correctly without an operator?', ok:'The autonomy of the simulated units: their ability to turn a high-level task into detailed, doctrinally sound actions', ko:['The PDU transmission rate','The terrain resolution','The RTI version'], e:'A human order is rich in implicit content. The more autonomous the simulated units, the fewer operators are needed to bridge the gap.'}
]
});
