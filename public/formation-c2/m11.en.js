FC2.mod({
id:'m11',
titre:'From Operational Need to Requirements and Use Cases',
requis:'Required — translating operational needs into functional requirements; writing use cases',
duree:'about 100 min',
objectifs:[
 'distinguish need, operational requirement, functional requirement and non-functional requirement;',
 'write a verifiable requirement using the EARS templates;',
 'write a complete use case: actor, preconditions, main success scenario, extensions, postconditions;',
 'build a traceability matrix and choose a verification method (inspection, analysis, demonstration, test);',
 'place this work in the V-model and in Canadian defence procurement.'
],
sections:[
{t:'The chain: from need to requirement', h:`
<p>The heart of the position is <strong>translation</strong>. Operators speak in effects and frustrations (“I lose twenty minutes re-keying positions”); engineers need precise, verifiable, unambiguous statements. Between the two, someone must speak both languages.</p>
<div class="tw"><table><thead><tr><th>Level</th><th>Question</th><th>Example</th></tr></thead><tbody>
<tr><td><strong>Stakeholder need</strong></td><td>What problem must be solved?</td><td>“The brigade staff takes too long to issue a FRAGO.”</td></tr>
<tr><td><strong>Operational requirement</strong></td><td>What must the user be able to do?</td><td>“The brigade shall be able to issue a FRAGO to all battalions within 30 minutes of the decision.”</td></tr>
<tr><td><strong>Functional (system) requirement</strong></td><td>What must the system do?</td><td>“The system shall pre-populate the FRAGO from the order in force and the changes entered.”</td></tr>
<tr><td><strong>Non-functional requirement</strong></td><td>With what qualities?</td><td>“The system shall generate the draft in less than 10 seconds.”</td></tr>
<tr><td><strong>Constraint</strong></td><td>Within which imposed limits?</td><td>“The system shall operate on the existing classified network, without Internet access.”</td></tr>
</tbody></table></div>
<p>Key rule: a requirement states <strong>what</strong>, never <strong>how</strong>. “The system shall use a large language model” is a solution disguised as a requirement; it closes options without anyone having decided to.</p>
<p>The document that tells the need in the user’s language is the <strong>concept of operations</strong> (CONOPS): who uses the system, in which situations, to do what. It precedes the requirements and is used to validate them.</p>
<p>Reference standards: <strong>ISO/IEC/IEEE 15288</strong> (system life cycle processes) and <strong>ISO/IEC/IEEE 29148</strong> (requirements engineering).</p>`},
{t:'Writing a good requirement', h:`
<h4>Characteristics of a requirement (ISO 29148)</h4>
<p><strong>Necessary</strong>, <strong>unambiguous</strong>, <strong>complete</strong>, <strong>singular</strong> (one thing only), <strong>feasible</strong>, <strong>verifiable</strong>, <strong>correct</strong>, <strong>conforming</strong> to the agreed template. A set of requirements must also be <strong>consistent</strong> (no contradiction) and <strong>complete</strong>.</p>
<h4>Banned words</h4>
<p>“user-friendly,” “fast,” “robust,” “flexible,” “if possible,” “etc.,” “and/or,” “as appropriate,” “at a minimum… ideally.” Each one makes the requirement unverifiable. Replace it with a number, a condition, a criterion.</p>
<h4>EARS templates</h4>
<p>EARS (Easy Approach to Requirements Syntax) offers five patterns that cover almost every case:</p>
<div class="tw"><table><thead><tr><th>Pattern</th><th>Form</th><th>Example</th></tr></thead><tbody>
<tr><td><strong>Ubiquitous</strong></td><td>The system shall…</td><td>The system shall time-stamp every track in UTC.</td></tr>
<tr><td><strong>Event-driven</strong></td><td><em>When</em> [trigger], the system shall…</td><td>When a track has not been updated for 5 minutes, the system shall mark it as stale.</td></tr>
<tr><td><strong>State-driven</strong></td><td><em>While</em> [state], the system shall…</td><td>While the link with higher headquarters is down, the system shall queue outgoing orders.</td></tr>
<tr><td><strong>Unwanted behaviour</strong></td><td><em>If</em> [abnormal condition], <em>then</em> the system shall…</td><td>If a received message is malformed, then the system shall reject it and log the rejection.</td></tr>
<tr><td><strong>Optional feature</strong></td><td><em>Where</em> [feature is included], the system shall…</td><td>Where a translation module is installed, the system shall offer the order in French and English.</td></tr>
</tbody></table></div>
<p>The obligation verb is <strong>shall</strong>; “should” signals a goal, “may” a permission. Hold to this throughout the document.</p>
<h4>Threshold and objective</h4>
<p>A quantified requirement often carries two values: the <strong>threshold</strong> (minimum acceptable) and the <strong>objective</strong> (target value). This links directly to the measures in module 9: a good performance requirement <em>is</em> a MOP with its threshold.</p>`},
{t:'Use cases', h:`
<p>A <strong>use case</strong> describes how an actor achieves a goal by interacting with the system. It bridges the CONOPS and the functional requirements: you discover what the system must do by telling what the user wants to accomplish.</p>
<h4>Template (after Alistair Cockburn)</h4>
<div class="tw"><table><thead><tr><th>Field</th><th>Example</th></tr></thead><tbody>
<tr><td><strong>Title</strong> (verb + object, from the actor’s viewpoint)</td><td>Issue a fragmentary order</td></tr>
<tr><td><strong>Primary actor</strong></td><td>Brigade operations officer (G3)</td></tr>
<tr><td><strong>Stakeholders and interests</strong></td><td>commander (intent respected); battalions (clear and timely order)</td></tr>
<tr><td><strong>Preconditions</strong></td><td>an operation order is in force; the user is authenticated with the G3 role</td></tr>
<tr><td><strong>Trigger</strong></td><td>the commander decides to change a battalion’s task</td></tr>
<tr><td><strong>Main success scenario</strong></td><td>1. The officer selects the order in force. 2. The system displays tasks by unit. 3. The officer changes the battalion’s task. 4. The system produces the FRAGO draft and flags synchronization conflicts. 5. The officer submits it to the commander. 6. The commander approves. 7. The system issues it and tracks acknowledgements.</td></tr>
<tr><td><strong>Extensions</strong></td><td>4a. Conflict detected with a coordination measure: the system proposes an adjustment. 7a. Link to a battalion down: the system queues the order and alerts the officer.</td></tr>
<tr><td><strong>Postconditions</strong> (success guarantees)</td><td>the order is issued, logged, and acknowledgement status is visible</td></tr>
</tbody></table></div>
<h4>Good practice</h4>
<ul>
<li>The title expresses the <strong>actor’s goal</strong>, not a software function (“Issue an order,” not “Order entry screen”).</li>
<li>Each step: <em>who</em> does <em>what</em>. No user-interface detail (“clicks the green button”).</li>
<li><strong>Extensions</strong> are the richest part: degraded mode, errors and edge cases emerge there — and half the requirements.</li>
<li>An actor can be <strong>another system</strong> (a simulation, a sensor).</li>
</ul>
<h4>User stories</h4>
<p>In agile development, things are written shorter: “<strong>As a</strong> [role], <strong>I want</strong> [capability] <strong>so that</strong> [benefit],” with <strong>acceptance criteria</strong>: “<em>Given</em> [context], <em>when</em> [action], <em>then</em> [result].” INVEST criteria: independent, negotiable, valuable, estimable, small, testable. A use case naturally splits into several stories.</p>`},
{t:'Traceability, verification and validation', h:`
<h4>The traceability matrix</h4>
<p>Every requirement must answer two questions: <em>where do you come from?</em> (which need, which use case) and <em>how do we know you are met?</em> (which test). The <strong>requirements traceability matrix</strong> (RTM) links: need → operational requirement → system requirement → design element → test case.</p>
<ul>
<li>A requirement with no parent is suspect: nobody asked for it (gold-plating).</li>
<li>A need with no child requirement is a gap.</li>
<li>A requirement with no test will not be verified.</li>
</ul>
<p>Traceability also supports <strong>impact analysis</strong>: when a need changes, you immediately see which requirements, components and tests are affected.</p>
<h4>Four verification methods</h4>
<div class="tw"><table><thead><tr><th>Method</th><th>Principle</th><th>Example</th></tr></thead><tbody>
<tr><td><strong>Inspection</strong></td><td>visual examination, document review</td><td>the interface control document exists and contains the required fields</td></tr>
<tr><td><strong>Analysis</strong></td><td>calculation, modelling, simulation</td><td>network load calculation for 500 units</td></tr>
<tr><td><strong>Demonstration</strong></td><td>operate and observe, without instrumentation</td><td>an operator issues an order end to end</td></tr>
<tr><td><strong>Test</strong></td><td>measure under controlled conditions</td><td>measure draft generation time over 100 trials</td></tr>
</tbody></table></div>
<p>The method is chosen <strong>when the requirement is written</strong>. If none applies, the requirement is not verifiable and must be rewritten.</p>
<h4>Verification is not validation</h4>
<p><strong>Verification</strong>: does the system meet its requirements? <strong>Validation</strong>: does the system meet the user’s real need? You can pass every test and deliver a useless system if the requirements were wrong. This is exactly where simulation, experimentation and wargaming help: they let you <strong>validate early</strong>, with real operators, before everything is built.</p>
<h4>Prioritizing</h4>
<p><strong>MoSCoW</strong> ranks requirements as Must, Should, Could, Won’t (this release). If everything is a Must, nothing is prioritized.</p>`},
{t:'The framework: V-model, architecture and Canadian context', h:`
<h4>The V-model</h4>
<p>The left arm decomposes: needs → system requirements → architecture → detailed design. The right arm integrates and verifies: unit testing → integration → system verification → operational validation. Each level on the left has its counterpart on the right: operational requirements are validated by operational testing.</p>
<p>The V is not opposed to agility: small Vs can be run at each increment. In defence the common approach is hybrid — a framework of requirements and safety milestones, with iterative development inside it and frequent demonstrations to users.</p>
<h4>Describing an architecture</h4>
<ul>
<li><strong>NAF</strong> (NATO Architecture Framework, version 4) and <strong>DoDAF</strong> (US): standardized “viewpoints” — operational, capability, system, etc.</li>
<li><strong>SysML</strong>: graphical systems modelling language (requirement, use case, block, activity, sequence, state diagrams…).</li>
<li><strong>Model-based systems engineering</strong> (MBSE): the model, not the document, becomes the authoritative source.</li>
</ul>
<h4>Defence procurement in Canada</h4>
<p>A major DND capital project goes through five phases: <strong>identification → options analysis → definition → implementation → close-out</strong>. Two requirements documents are central:</p>
<ul>
<li>the <strong>high-level mandatory requirements</strong>: the handful of statements that define the capability sought;</li>
<li>the <strong>statement of operational requirement</strong> (SOR): the detailed document translating the capability gap into operational requirements.</li>
</ul>
<p>Research and development — the target team’s ground — works further upstream: proofs of concept, demonstrators and experiments that serve to <em>discover</em> and <em>refine</em> requirements before a project freezes them. The specialist acts as the interpreter between military users, defence scientists and developers.</p>
<div class="note"><strong>A line to keep for the interview.</strong> “My role is to start from an operational problem, tell it as use cases with the users, derive verifiable requirements from it, and define from the outset the measures and the simulation scenario that will show whether the solution actually helps.”</div>`}
],
retenir:[
 'Need → operational requirement → functional and non-functional requirements → constraint. A requirement states what, never how.',
 'Characteristics: necessary, unambiguous, singular, feasible, verifiable. Verb: “shall.”',
 'EARS: ubiquitous; when (event); while (state); if… then (unwanted behaviour); where (optional feature).',
 'Use case: actor, preconditions, trigger, main success scenario, extensions, postconditions. Extensions are the requirements mine.',
 'Traceability: every requirement has a parent and a test. Verification: inspection, analysis, demonstration, test.',
 'Verify (meets the requirements) ≠ validate (meets the need). Simulation and experimentation validate early.'
],
sources:[
 'ISO/IEC/IEEE 29148:2018, Systems and software engineering — Requirements engineering.',
 'ISO/IEC/IEEE 15288:2023, System life cycle processes; INCOSE, Systems Engineering Handbook, 5th edition (2023).',
 'Mavin, A. et al., “Easy Approach to Requirements Syntax (EARS),” IEEE RE (2009).',
 'Cockburn, A., Writing Effective Use Cases, Addison-Wesley (2000).',
 'NATO, NATO Architecture Framework version 4 (2018).',
 'DND, Project Approval Directive; public pages on the defence procurement process.'
],
gloss:{
 'CONOPS':'Concept of operations — description of the need and employment in the user’s language.',
 'Functional requirement':'What the system shall do.',
 'Non-functional requirement':'Expected quality: performance, security, availability, usability.',
 'EARS':'Easy Approach to Requirements Syntax — five requirement templates.',
 'Use case':'Description of how an actor achieves a goal with the system.',
 'User story':'“As a…, I want…, so that…”.',
 'INVEST':'Independent, negotiable, valuable, estimable, small, testable.',
 'RTM':'Requirements traceability matrix — links needs, requirements, design and tests.',
 'IADT':'Inspection, analysis, demonstration, test.',
 'MoSCoW':'Must, Should, Could, Won’t — prioritization method.',
 'NAF':'NATO Architecture Framework.',
 'SysML':'Systems Modeling Language.',
 'MBSE':'Model-Based Systems Engineering.',
 'SOR':'Statement of operational requirement — DND document translating a capability gap into operational requirements.'
},
q:[
{t:'u', q:'Which of these is a correctly written requirement?', ok:'When a track has not been updated for 5 minutes, the system shall mark it as stale.', ko:['The system shall be user-friendly and fast.','The system should, if possible, handle stale tracks robustly.','The system shall use a PostgreSQL database to mark stale tracks and/or delete them.'], e:'It is singular, quantified and verifiable. The others are vague (“user-friendly,” “if possible”), or impose a solution and combine two things with “and/or.”'},
{t:'u', q:'“The system shall use a large language model to summarize reports.” What is the main flaw?', ok:'It imposes a solution (the how) instead of stating what the system must achieve', ko:['It does not use the right verb','It is too short','It should be a security constraint'], e:'The requirement would be: “The system shall produce a summary of N reports in less than X seconds, containing…”. The choice of technique belongs to design.'},
{t:'u', q:'Which EARS pattern is “While the link with higher headquarters is down, the system shall queue outgoing orders”?', ok:'State-driven', ko:['Event-driven','Unwanted behaviour','Optional feature'], e:'“While” introduces a lasting state. “When” introduces an event; “if… then,” unwanted behaviour; “where,” an optional feature.'},
{t:'u', q:'Which EARS pattern is “If a received message is malformed, then the system shall reject it and log the rejection”?', ok:'Unwanted behaviour', ko:['Ubiquitous','State-driven','Event-driven'], e:'The “if… then” pattern handles abnormal conditions and errors.'},
{t:'m', q:'Which words make a requirement unverifiable and must be banned?', ok:['“user-friendly”','“fast”','“etc.”','“if possible”'], ko:['“shall”','“in less than 10 seconds”','“when”'], e:'A vague word cannot be tested. A number, a trigger and the verb “shall” are, on the contrary, what we want.'},
{t:'u', q:'A statement reads: “The brigade shall be able to issue a FRAGO to all battalions within 30 minutes of the decision.” What level is it?', ok:'An operational requirement', ko:['A functional system requirement','A constraint','A raw stakeholder need'], e:'It states what the user must be able to accomplish, not what the system does. Functional requirements derive from it.'},
{t:'o', q:'Put the fields of a use case in the order they unfold.', o:['Primary actor','Preconditions','Trigger','Main success scenario','Extensions','Postconditions'], e:'Who, in which start state, following what, how it goes when all is well, what can deviate, and the guaranteed end state.'},
{t:'u', q:'Which use case title is best formulated?', ok:'Issue a fragmentary order', ko:['Order entry screen','Messaging module','Orders database'], e:'Verb and object, from the actor’s goal. The others describe pieces of software.'},
{t:'u', q:'In a use case, where are degraded mode and error handling most often discovered?', ok:'In the extensions', ko:['In the title','In the preconditions','In the stakeholder list'], e:'The main success scenario describes the case where everything goes well; extensions reveal failures, outages and edge cases.'},
{t:'u', q:'In the traceability matrix, a system requirement has no parent. What should you conclude?', ok:'It is suspect: nobody asked for it; find the need it serves or remove it', ko:['It is a priority','It is already verified','It is a constraint and needs no justification'], e:'An orphan requirement is often gold-plating. Even a constraint has an origin (a policy, a standard).'},
{t:'u', q:'Which verification method fits “The system shall generate the draft in less than 10 seconds in 95% of cases”?', ok:'Test, measuring a sufficient number of generations', ko:['Inspection','A single demonstration','None: it is not verifiable'], e:'A percentage over a duration requires repeated measurements under controlled conditions: a test. One demonstration says nothing about the 95%.'},
{t:'o', q:'Rank the verification methods from least to most instrumented.', o:['Inspection','Demonstration','Test'], e:'Inspection examines; demonstration operates and observes; test measures. Analysis, separately, works by calculation or model.'},
{t:'u', q:'A system passes all its verification tests, but operators refuse to use it because it does not fit how they work. What was missing?', ok:'Validation: checking early, with users, that the requirements met the real need', ko:['Verification','Downward traceability to tests','A stricter test method'], e:'Verified but not valid: built to wrong requirements. Simulation and experimentation exist to validate early.'},
{t:'u', q:'What is the form of a user story?', ok:'“As a [role], I want [capability] so that [benefit]”', ko:['“The system shall [function]”','“If [condition], then [reaction]”','“Given [context], when [action], then [result]”'], e:'The last form is that of acceptance criteria; “the system shall” is that of a requirement.'},
{t:'u', q:'A sponsor classifies all 40 requirements as “Must.” What is the problem?', ok:'Nothing is prioritized: Must, Should, Could and Won’t must be distinguished', ko:['None: it shows the need is well understood','More requirements should be added for balance','They should be converted into constraints'], e:'MoSCoW only makes sense if the categories are actually used. Otherwise the schedule will prioritize for you.'},
{t:'o', q:'Put the phases of a major DND capital project in order.', o:['Identification','Options analysis','Definition','Implementation','Close-out'], e:'The five phases of the National Defence project approval process.'},
{t:'u', q:'In the V-model, what faces the operational requirements on the right arm?', ok:'Operational validation (operational testing)', ko:['Unit testing','Component integration','Code review'], e:'Each decomposition level has its counterpart: operational requirements ↔ operational validation; detailed design ↔ unit testing.'},
{t:'m', q:'What does traceability provide when a need changes mid-project?', ok:['Seeing which requirements are affected','Seeing which components are affected','Seeing which tests must be rerun'], ko:['Automatically deleting obsolete requirements','Avoiding having to inform the client'], e:'This is impact analysis. Traceability shows dependencies; it decides nothing for you.'}
]
});
