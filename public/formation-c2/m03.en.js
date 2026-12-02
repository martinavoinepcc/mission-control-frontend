FC2.mod({
id:'m03',
titre:'C2 Systems, C4ISR and Data Exchange',
requis:'Required — C2 systems; asset — C4ISR',
duree:'about 110 min',
objectifs:[
 'decode the C2, C4ISR and C5ISRT family of acronyms and say what each letter adds;',
 'explain what a common operational picture is and why it is never “the truth”;',
 'describe the intelligence cycle, the JISR process and the levels of data fusion;',
 'recognize the main tactical data links and the standards for exchanging data between C2 systems;',
 'read the basics of joint military symbology (APP-6, MIL-STD-2525).'
],
sections:[
{t:'From C2 to C5ISRT: what each letter adds', h:`
<div class="tw"><table><thead><tr><th>Acronym</th><th>Expansion</th><th>What it adds</th></tr></thead><tbody>
<tr><td>C2</td><td>command and control</td><td>the function</td></tr>
<tr><td>C3</td><td>… + communications</td><td>moving information</td></tr>
<tr><td>C4</td><td>… + computers</td><td>processing</td></tr>
<tr><td>C4ISR</td><td>… + intelligence, surveillance, reconnaissance</td><td>feeding information on the adversary and the environment</td></tr>
<tr><td>C5ISRT</td><td>… + cyber, and targeting</td><td>network defence and the direct sensor-to-effect link</td></tr>
</tbody></table></div>
<p>These acronyms describe a <em>system of systems</em>: no single product is “the C4ISR.” The posting uses C4ISR; the Canadian Army’s programme was renamed <strong>“Land C5ISRT”</strong> in March 2026 (formerly “Land C4ISR”). It groups six projects, including Tactical Command and Control Information System Modernization, Tactical Communications Modernization and Land ISR Modernization.</p>
<div class="note"><strong>Thales and Canadian land C2.</strong> Thales Canada has supported the Land Command Support System (LCSS) since about 2008. In June 2023 a Thales-led joint venture won the land C2 software engineering contract (Defence Software Engineering Facility), worth up to C$136 million. The position sits in that context.</div>`},
{t:'The common operational picture', h:`
<p>The <strong>common operational picture</strong> (COP) is a single, shared display of the relevant information within a commander’s area of interest: friendly positions, adversary tracks, control measures, events, logistics. It serves <em>shared understanding</em>, the first ingredient of mission command.</p>
<p>Three limits to keep in mind:</p>
<ul>
<li><strong>It is always late.</strong> Every symbol has an age. A twenty-minute-old position for a moving vehicle is wrong by several kilometres.</li>
<li><strong>It is a perception.</strong> In simulation, <em>ground truth</em> (what exists in the simulated world) is distinguished from <em>perceived truth</em> (what sensors and reports have revealed). A C2 system shows only the latter.</li>
<li><strong>Common does not mean identical.</strong> Each echelon filters according to its needs; what must be common is the reference data.</li>
</ul>
<p><strong>Friendly Force Tracking</strong> (NATO STANAG 5527) feeds the blue part automatically. The red part comes from intelligence and depends on human correlation work.</p>
<h4>Data fusion: the JDL model</h4>
<div class="tw"><table><thead><tr><th>Level</th><th>Name</th><th>Question</th></tr></thead><tbody>
<tr><td>0</td><td>Signal / sub-object assessment</td><td>Is there anything in the raw data?</td></tr>
<tr><td>1</td><td>Object assessment</td><td>What is it, where is it?</td></tr>
<tr><td>2</td><td>Situation assessment</td><td>What relationships between objects? What is happening?</td></tr>
<tr><td>3</td><td>Impact (threat) assessment</td><td>What does it imply? What threat?</td></tr>
<tr><td>4</td><td>Process refinement</td><td>How to employ sensors better?</td></tr>
</tbody></table></div>`},
{t:'Intelligence, surveillance and reconnaissance', h:`
<h4>The intelligence cycle</h4>
<p>NATO doctrine describes four stages: <strong>direction → collection → processing → dissemination</strong>. Direction turns the commander’s requirements (PIRs) into a collection plan; collection employs sensors and sources; processing turns information into intelligence (collation, evaluation, analysis, integration, interpretation); dissemination delivers it in time to those who need it.</p>
<h4>The JISR process</h4>
<p>Joint intelligence, surveillance and reconnaissance follows <strong>TCPED</strong>: task, collect, process, exploit, disseminate.</p>
<h4>Disciplines</h4>
<div class="tw"><table><thead><tr><th>Acronym</th><th>Source</th></tr></thead><tbody>
<tr><td>HUMINT</td><td>human sources</td></tr>
<tr><td>SIGINT</td><td>electromagnetic signals (communications, radars)</td></tr>
<tr><td>IMINT / GEOINT</td><td>imagery; geospatial intelligence</td></tr>
<tr><td>MASINT</td><td>measurement and signature (acoustic, seismic, etc.)</td></tr>
<tr><td>OSINT</td><td>open sources</td></tr>
</tbody></table></div>
<p><strong>Surveillance</strong>: systematic, continuous observation of an area. <strong>Reconnaissance</strong>: a discrete mission to answer a specific question. Both are collection; <em>intelligence</em> is the analysed product.</p>
<div class="note"><strong>In exercises.</strong> An exercise design tool such as EASE (H2 Analytics) produces exactly these products: synthetic intelligence reports and sensor data sets, injected at the right moment to train analysts. The Mission Control “Wargame” workshop follows the same principle.</div>`},
{t:'Tactical data links', h:`
<p>A tactical data link exchanges formatted messages between platforms in near real time to build a shared picture and coordinate action.</p>
<div class="tw"><table><thead><tr><th>Link</th><th>NATO standard</th><th>Messages</th><th>Key points</th></tr></thead><tbody>
<tr><td><strong>Link 11</strong></td><td>STANAG 5511</td><td>M-series</td><td>legacy, HF/UHF, polled by a net control station; being phased out</td></tr>
<tr><td><strong>Link 16</strong></td><td>STANAG 5516</td><td>J-series</td><td>time division multiple access (TDMA), frequency hopping, jam-resistant, line of sight; JTIDS then MIDS terminals</td></tr>
<tr><td><strong>Link 22</strong></td><td>STANAG 5522</td><td>F and F/J series</td><td>successor to Link 11; beyond line of sight (HF), complements Link 16</td></tr>
<tr><td><strong>VMF</strong> (Variable Message Format)</td><td>US MIL-STD-6017</td><td>K-series</td><td>land forces, digital fire support, low bandwidth</td></tr>
<tr><td><strong>JREAP</strong></td><td>STANAG 5518</td><td>carries J-series</td><td>extends Link 16 beyond line of sight: A over satellite, B over point-to-point serial links, C over IP networks</td></tr>
</tbody></table></div>
<p>In Link 16, time is divided into very short time slots assigned to participants; each participant transmits in its slots and listens the rest of the time. There is no central station whose loss would bring the network down.</p>
<p class="small muted">The revision letters in force for these standards could not be confirmed and are not given here.</p>
<h4>Other common formats</h4>
<p><strong>Cursor on Target</strong> (CoT): a simple “what, where, when” XML schema, the basis of the <strong>TAK</strong> (Team Awareness Kit) ecosystem. <strong>NVG</strong> (NATO Vector Graphics): exchange of overlays between C2 systems. <strong>ADatP-3</strong>: NATO formatted text messages.</p>`},
{t:'C2 system interoperability and symbology', h:`
<h4>Three levels of interoperability</h4>
<p><strong>Technical</strong> (systems connect), <strong>syntactic and semantic</strong> (they understand data the same way), <strong>procedural and human</strong> (staffs work the same way). Most failures occur at the last two.</p>
<h4>Multilateral Interoperability Programme (MIP)</h4>
<p>The MIP, in which Canada participates, defines how national C2 systems exchange data. Its historical model is the <strong>JC3IEDM</strong> (Joint Consultation, Command and Control Information Exchange Data Model); the current generation is the <strong>MIP4 Information Exchange Specification (MIP4-IES)</strong>, based on web services.</p>
<h4>Federated Mission Networking (FMN)</h4>
<p><strong>FMN</strong> is NATO’s framework for each nation to arrive on operations with a network that is “ready to federate.” It progresses through <em>spirals</em>, each fixing a set of standards and services; Spiral 6 was approved in November 2025.</p>
<h4>Symbology</h4>
<p>The NATO standard is <strong>APP-6</strong> (Edition E, 2023); its US counterpart is <strong>MIL-STD-2525</strong> (version E, 2022). The two are very close. The frame shape and colour give the <strong>standard identity</strong> (affiliation):</p>
<div class="tw"><table><thead><tr><th>Identity</th><th>Colour</th><th>Shape (land unit)</th></tr></thead><tbody>
<tr><td>Friend</td><td>blue</td><td>rectangle</td></tr>
<tr><td>Hostile</td><td>red</td><td>diamond</td></tr>
<tr><td>Neutral</td><td>green</td><td>square</td></tr>
<tr><td>Unknown</td><td>yellow</td><td>quatrefoil</td></tr>
</tbody></table></div>
<p>Shape duplicates colour so the symbol stays readable in black and white. Inside the frame, an icon gives the function (infantry: crossed diagonals; armour: elongated oval; artillery: solid dot). Above it, the echelon amplifier gives the size (one dot: squad or section; I: company; II: battalion; X: brigade; XX: division).</p>`}
],
retenir:[
 'C4ISR is a system of systems; in Canada, the land programme has been called “Land C5ISRT” since March 2026.',
 'The common operational picture is a time-stamped perception, never ground truth.',
 'Intelligence cycle: direction, collection, processing, dissemination. JISR: TCPED.',
 'Link 16: J-series, TDMA, line of sight; JREAP extends it; Link 22 replaces Link 11; VMF serves land forces.',
 'MIP (JC3IEDM, MIP4-IES) links C2 systems; FMN federates networks by spirals.',
 'APP-6 and MIL-STD-2525: friend blue rectangle, hostile red diamond, neutral green square, unknown yellow quatrefoil.'
],
sources:[
 'NATO, AJP-2 Allied Joint Doctrine for Intelligence, Counter-Intelligence and Security; AJP-2.7 Joint ISR.',
 'NATO, APP-6 NATO Joint Military Symbology, Edition E (2023); US DoD, MIL-STD-2525E (2022).',
 'NATO, STANAG 5511, 5516, 5518, 5522, 5527; US DoD, MIL-STD-6017 (VMF).',
 'Multilateral Interoperability Programme, MIP4 Information Exchange Specification; JC3IEDM 3.1.4.',
 'NATO, Federated Mission Networking — Spiral 6 specifications (2025).',
 'Government of Canada, defence capability projects — Land C5ISRT (2026); 2023 contract announcements on land C2 software engineering.',
 'Steinberg, Bowman and White, “Revisions to the JDL Data Fusion Model” (1999).'
],
gloss:{
 'C4ISR':'Command, control, communications, computers, intelligence, surveillance and reconnaissance.',
 'C5ISRT':'C4ISR + cyber + targeting; name of the Canadian land programme since March 2026.',
 'COP':'Common operational picture.',
 'FFT':'Friendly Force Tracking (STANAG 5527).',
 'JISR':'Joint intelligence, surveillance and reconnaissance.',
 'TCPED':'Task, collect, process, exploit, disseminate.',
 'JDL':'Joint Directors of Laboratories — data fusion model, levels 0 to 4.',
 'TDMA':'Time division multiple access.',
 'Link 16':'Tactical data link using J-series messages (STANAG 5516).',
 'JREAP':'Joint Range Extension Applications Protocol — extends Link 16 (A satellite, B serial, C IP).',
 'VMF':'Variable Message Format — K-series messages for land forces.',
 'MIP':'Multilateral Interoperability Programme.',
 'JC3IEDM':'The MIP’s exchange data model.',
 'FMN':'Federated Mission Networking.',
 'APP-6':'NATO Joint Military Symbology.',
 'TAK':'Team Awareness Kit; built on Cursor on Target.',
 'LCSS':'Land Command Support System (Canadian Army).'
},
q:[
{t:'u', q:'Compared with C4ISR, what does the C5ISRT acronym adopted for the Canadian land programme add?', ok:'Cyber and targeting', ko:['Coalition and transport','Combat and remote sensing','Air control and real time'], e:'The fifth C is cyber; the final T is targeting. “Land C4ISR” was renamed “Land C5ISRT” in March 2026.'},
{t:'u', q:'In a simulation federation linked to a C2 system, an enemy company exists in the simulation but does not appear on the staff’s screen. What is the most likely, and healthiest, explanation?', ok:'No sensor has detected or reported it: the display shows perceived truth, not ground truth', ko:['It is a fault: a C2 system must display every simulated entity','The C2 system only displays friendly forces','The simulation deleted the unit'], e:'A C2 system should show only what has been perceived and reported. Feeding it ground truth would invalidate the training.'},
{t:'o', q:'Put the stages of the NATO intelligence cycle in order.', o:['Direction','Collection','Processing','Dissemination'], e:'Direction turns the commander’s requirements into a collection plan; then collection, processing and dissemination.'},
{t:'o', q:'Put the JISR process in order.', o:['Task','Collect','Process','Exploit','Disseminate'], e:'TCPED: Task, Collect, Process, Exploit, Disseminate.'},
{t:'u', q:'An algorithm groups vehicle tracks and concludes: “these twelve vehicles form a column heading for the bridge.” At which JDL level is this result?', ok:'Level 2 — situation assessment', ko:['Level 0 — signal assessment','Level 1 — object assessment','Level 4 — process refinement'], e:'Level 1 identifies and locates each object. Level 2 establishes relationships between objects. Saying what threat this represents would be level 3.'},
{t:'u', q:'Which feature correctly describes Link 16?', ok:'Time division multiple access, J-series messages, line-of-sight range', ko:['Polling by a net control station, M-series messages, HF range','K-series messages, designed for low-bandwidth land combat radios','IP over satellite, XML messages'], e:'M-series and net control station describe Link 11; K-series, VMF. Link 16 uses TDMA and frequency hopping, line of sight.'},
{t:'u', q:'Two operations centres 2,000 km apart must exchange J-series messages over an IP network. Which standard solution applies?', ok:'JREAP C', ko:['JREAP A','Link 11','VMF'], e:'JREAP extends Link 16 beyond line of sight: A over satellite, B over point-to-point serial links, C over IP networks.'},
{t:'u', q:'Which data link succeeds Link 11 and operates beyond line of sight?', ok:'Link 22', ko:['Link 16','VMF','Cursor on Target'], e:'Link 22 (STANAG 5522) replaces Link 11 and complements Link 16.'},
{t:'m', q:'Which statements about the common operational picture are true?', ok:['Each displayed item has an age, and an old position can be misleading','It represents what has been perceived and reported','Echelons can filter the same reference data differently'], ko:['It guarantees that all users see exactly the same screen','By definition it displays ground truth','Its adversary part is fed automatically by Friendly Force Tracking'], e:'The COP is a time-stamped, filtered perception. Friendly Force Tracking feeds only the friendly part.'},
{t:'u', q:'On a map printed in black and white, a land unit symbol has a diamond frame. What is its standard identity?', ok:'Hostile', ko:['Friend','Neutral','Unknown'], e:'Diamond: hostile. Rectangle: friend. Square: neutral. Quatrefoil: unknown. Shape duplicates colour precisely for this case.'},
{t:'u', q:'A unit symbol carries the echelon amplifier “II” above its frame. Which echelon is it?', ok:'Battalion', ko:['Company','Brigade','Section'], e:'I: company; II: battalion; III: regiment; X: brigade; XX: division.'},
{t:'u', q:'What is the role of the Multilateral Interoperability Programme (MIP)?', ok:'To define how national C2 systems exchange data, through a common model and exchange specification', ko:['To provide a single C2 system to every NATO country','To standardize tactical radio waveforms','To certify military flight simulators'], e:'The MIP does not provide a system: it specifies the exchange (JC3IEDM, then MIP4-IES) so that different national systems understand each other.'},
{t:'u', q:'How does NATO’s Federated Mission Networking (FMN) evolve?', ok:'Through successive spirals, each fixing a set of standards and services', ko:['Through annual releases of a single software product','Through separate bilateral agreements between each pair of nations','Through classification levels'], e:'FMN progresses by spirals; Spiral 6 was approved in November 2025.'},
{t:'u', q:'Two C2 systems exchange files without error, but one interprets the “time” field as local time and the other as UTC. Which level of interoperability is lacking?', ok:'Semantic', ko:['Technical','Physical','Procedural'], e:'The connection (technical) and the format (syntax) work, but the meaning of a field differs: that is a semantic failure.'},
{t:'m', q:'Which link–message series pairings are correct?', ok:['Link 16 — J-series','Link 11 — M-series','VMF — K-series'], ko:['Link 16 — K-series','Link 22 — M-series','VMF — J-series'], e:'Link 11: M. Link 16: J. VMF: K. Link 22 uses F and F/J series.'},
{t:'u', q:'Which distinction is correct?', ok:'Surveillance is systematic, continuous observation; reconnaissance is a discrete mission to answer a specific question', ko:['Surveillance is done by people, reconnaissance by sensors','Reconnaissance is continuous, surveillance discrete','Both are words for analysed intelligence'], e:'Both are collection. Intelligence is the product obtained after processing and analysis.'},
{t:'u', q:'Which fact directly links Thales to Canadian land C2?', ok:'A Thales-led joint venture won the land C2 software engineering contract in 2023, and Thales has supported LCSS since about 2008', ko:['Thales won the Canadian Army LVC training capability contract in 2025','Thales manufactures the Link 16 terminals of every Canadian aircraft','Thales operates the Canadian Joint Warfare Centre'], e:'The 2023 contract (up to C$136 million) and long-standing LCSS support are publicly documented. The other claims are not established.'}
]
});
