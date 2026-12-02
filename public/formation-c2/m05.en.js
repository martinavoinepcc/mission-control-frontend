FC2.mod({
id:'m05',
titre:'Foundations of Modelling and Simulation',
requis:'Required — modelling, simulation and experimentation',
duree:'about 100 min',
objectifs:[
 'distinguish model, simulation and game, and classify a simulation in the live, virtual, constructive (LVC) triad;',
 'choose a level of aggregation, resolution and fidelity suited to a need;',
 'explain time management (time-stepped, discrete-event) and the difference between deterministic and stochastic;',
 'define verification, validation and accreditation, and say who does what;',
 'calculate the number of replications needed for a given precision.'
],
sections:[
{t:'Model, simulation, and what they are for', h:`
<p>A <strong>model</strong> is a simplified representation of a system, entity or process. A <strong>simulation</strong> is the execution of a model over time. The model is the recipe; the simulation, the cooking.</p>
<p>Every model is wrong by construction — it simplifies. The only useful question is: <em>is it adequate for the intended use?</em> Hence the golden rule: <strong>a model is never judged in the abstract, always against a purpose</strong>.</p>
<h4>Main uses in defence</h4>
<ul>
<li><strong>Training</strong> — individual, collective, staff.</li>
<li><strong>Analysis</strong> — comparing force structure, plan or equipment options.</li>
<li><strong>Experimentation</strong> — testing a concept or technology before investing.</li>
<li><strong>Acquisition</strong> — refining requirements, reducing risk, supporting test and evaluation.</li>
<li><strong>Mission rehearsal and decision support</strong> — testing a real plan before executing it.</li>
</ul>
<p>The purpose drives everything else. A training simulation must be credible to the trainee and run in real time; an analytic simulation must be reproducible, traceable and able to run hundreds of times faster than real time.</p>`},
{t:'Live, virtual, constructive', h:`
<div class="tw"><table><thead><tr><th>Category</th><th>People</th><th>Systems</th><th>Example</th></tr></thead><tbody>
<tr><td><strong>Live</strong></td><td>real</td><td>real</td><td>instrumented field exercise</td></tr>
<tr><td><strong>Virtual</strong></td><td>real</td><td>simulated</td><td>flight, driving or gunnery simulator</td></tr>
<tr><td><strong>Constructive</strong></td><td>simulated</td><td>simulated</td><td>unit-level simulation for a command post exercise</td></tr>
</tbody></table></div>
<p>In constructive simulation, real people provide inputs (operators, often called “pucksters” or response cells), but models determine execution and outcomes. The tools named in the posting — “systems such as MAK and MASA” — belong to this family.</p>
<p><strong>LVC</strong> is the combination of the three in a single environment: a pilot in a simulator (virtual) flies with a real aircraft (live) against computer-generated adversaries (constructive). The difficulty is not connecting the systems but achieving a <strong>fair fight</strong>: differences between simulators — terrain, sensors, latency — must not determine the outcome in place of the decisions.</p>
<h4>Computer-generated forces</h4>
<p><strong>Computer-generated forces</strong> (CGF), or semi-automated forces (SAF), are entities whose behaviour is produced by software. “Semi”: an operator gives them high-level tasks; the software handles the detail (route, formation, reaction).</p>`},
{t:'Aggregation, resolution, fidelity', h:`
<p>Three words often confused:</p>
<ul>
<li><strong>Resolution</strong> — the level of detail at which the model represents the world. <em>Entity level</em>: every vehicle, every person. <em>Aggregate level</em>: the unit (company, battalion) is the basic object, described by aggregate attributes.</li>
<li><strong>Fidelity</strong> — how closely what is represented resembles reality.</li>
<li><strong>Accuracy</strong> — how correct the results are compared with reality.</li>
</ul>
<p>High resolution does not mean high fidelity: a very detailed model fed with dubious data is precise and wrong. And more detail costs data, computation and scenario preparation time.</p>
<div class="tw"><table><thead><tr><th></th><th>Entity level</th><th>Aggregate level</th></tr></thead><tbody>
<tr><td>Basic object</td><td>platform, individual</td><td>unit</td></tr>
<tr><td>Typical echelon</td><td>section to battalion</td><td>brigade to corps, theatre</td></tr>
<tr><td>Operators needed</td><td>many</td><td>few, especially if units are autonomous</td></tr>
<tr><td>Typical use</td><td>tactical, networked simulators</td><td>command post exercise, campaign analysis</td></tr>
</tbody></table></div>
<p><strong>Multi-resolution modelling</strong> lets both coexist: an aggregate unit is “disaggregated” into entities when it enters an area of interest, then re-aggregated. It is technically delicate: state must remain consistent in both directions.</p>`},
{t:'Time, randomness and replications', h:`
<h4>Advancing time</h4>
<ul>
<li><strong>Time-stepped</strong> — the clock advances by a fixed increment; everything is recomputed at each step. Simple, natural for real time.</li>
<li><strong>Discrete-event</strong> — the clock jumps from one event to the next. Efficient when nothing happens for long periods; natural for logistics or queues.</li>
</ul>
<p>A simulation runs in <strong>real time</strong> (one simulated second per second), <strong>faster than real time</strong>, or <strong>as fast as possible</strong>. As soon as a human is in the loop, real time almost always applies.</p>
<h4>Deterministic or stochastic</h4>
<p>A <strong>deterministic</strong> model always gives the same result for the same inputs. A <strong>stochastic</strong> model draws pseudo-random numbers: two runs differ unless the generator’s <strong>seed</strong> is fixed — which makes a run reproducible, essential for debugging and replay.</p>
<p>With a stochastic model, <strong>one run proves nothing</strong>. The <strong>Monte Carlo</strong> method repeats the run with different seeds and studies the distribution of outcomes.</p>
<h4>How many replications?</h4>
<p>The standard error of the mean is <strong>s / √n</strong> (s: standard deviation; n: number of replications). The 95% confidence interval is approximately <strong>mean ± 1.96 × s / √n</strong>. For a desired half-width E:</p>
<div class="note"><strong>n = (1.96 × s / E)²</strong>, rounded up.</div>
<p>Example: s = 20, desired precision ± 5 → n = (1.96 × 20 / 5)² = 7.84² = 61.5, hence 62 replications. Key consequence: halving the uncertainty takes <strong>four times</strong> as many replications.</p>`},
{t:'Verification, validation, accreditation', h:`
<div class="tw"><table><thead><tr><th>Step</th><th>Question</th><th>By whom</th></tr></thead><tbody>
<tr><td><strong>Verification</strong></td><td>Was the model built right, according to its specification?</td><td>developer, test team</td></tr>
<tr><td><strong>Validation</strong></td><td>Is it the right model — does it represent reality well enough <em>for the intended use</em>?</td><td>subject matter experts, analysts</td></tr>
<tr><td><strong>Accreditation</strong></td><td>Does the authority officially accept this model for this specific use?</td><td>the user authority (not the developer)</td></tr>
</tbody></table></div>
<p>Accreditation applies <strong>to a use</strong>. A model accredited to train a brigade staff is not accredited to decide on an equipment purchase.</p>
<h4>Validation techniques</h4>
<ul>
<li><strong>Face validation</strong>: experts judge whether behaviour is plausible.</li>
<li><strong>Comparison</strong> with real data, trials, historical cases or another validated model.</li>
<li><strong>Sensitivity analysis</strong>: vary the inputs and check that outputs respond credibly; identify the parameters that dominate the result.</li>
</ul>
<h4>Related notions</h4>
<p><strong>Digital twin</strong>: a model of a specific system, kept up to date with that system’s data. <strong>M&S as a Service</strong> (MSaaS): NATO’s approach to delivering simulation as composable cloud services rather than monolithic installations.</p>`}
],
retenir:[
 'A model is judged against a use, never in the abstract.',
 'Live: real people, real systems. Virtual: real people, simulated systems. Constructive: both simulated.',
 'Resolution (detail) ≠ fidelity (resemblance) ≠ accuracy (correctness).',
 'Stochastic: one run proves nothing; n = (1.96 × s / E)²; four times the replications for twice the precision.',
 'Verification: built right. Validation: the right model for the use. Accreditation: official acceptance by the user authority, for that use.'
],
sources:[
 'US DoD, Modeling and Simulation Glossary; DoD Instruction 5000.61 (VV&A).',
 'NATO, AMSP-01 NATO Modelling and Simulation Standards Profile; MSG-136 and MSG-164 work on MSaaS.',
 'Law, A. M., Simulation Modeling and Analysis, McGraw-Hill.',
 'Tolk, A. (ed.), Engineering Principles of Combat Modeling and Distributed Simulation, Wiley (2012).',
 'Davis, P. K. and Bigelow, J. H., Experiments in Multiresolution Modeling, RAND (1998).'
],
gloss:{
 'M&S':'Modelling and simulation.',
 'LVC':'Live, virtual, constructive.',
 'CGF / SAF':'Computer-generated forces; semi-automated forces.',
 'Entity level':'Simulation whose basic object is the platform or individual.',
 'Aggregate level':'Simulation whose basic object is the unit.',
 'Fidelity':'How closely a model resembles reality.',
 'Monte Carlo':'Method that repeats a stochastic simulation to study the distribution of outcomes.',
 'Seed':'Initial value of a pseudo-random generator; fixing it makes a run reproducible.',
 'VV&A':'Verification, validation and accreditation.',
 'MSaaS':'Modelling and Simulation as a Service.',
 'Fair fight':'Condition in which differences between simulators do not determine the outcome.'
},
q:[
{t:'u', q:'A real crew trains in a networked tank simulator. Which category of simulation is this?', ok:'Virtual', ko:['Live','Constructive','Aggregate'], e:'Real people, simulated system: virtual. It would be constructive if the crew itself were simulated.'},
{t:'u', q:'In a command post exercise, operators enter the staff’s orders into a simulation that computes unit movements and outcomes. The simulation is:', ok:'constructive, even though people provide the inputs', ko:['virtual, since people take part','live, since the staff is real','neither: it is a manual wargame'], e:'In constructive simulation, people can stimulate the simulation, but models determine execution and outcomes.'},
{t:'u', q:'A team proposes to use, for analysis of an equipment purchase, a simulation accredited for training staffs. What is the right reaction?', ok:'Accreditation applies to a specific use: the model’s validity must be reassessed for this new use', ko:['It is acceptable: accreditation applies to every use','It is forbidden: a simulation may only serve one use in its lifetime','It is acceptable if the developer certifies it in writing'], e:'Validation and accreditation are always relative to the intended use. And accreditation belongs to the user authority, not the developer.'},
{t:'u', q:'“Does the code compute what the specification requires?” This question belongs to:', ok:'verification', ko:['validation','accreditation','sensitivity analysis'], e:'Verification: built right. Validation: the right model for the use. Accreditation: the official decision to accept.'},
{t:'n', q:'A stochastic simulation gives a standard deviation of 30 for the measure studied. How many replications are needed at minimum to estimate the mean to ± 6 with 95% confidence? (Use 1.96.)', r:97, tol:0, u:'replications', e:'n = (1.96 × 30 / 6)² = 9.8² = 96.04; always round up: 97.'},
{t:'n', q:'After 100 replications, the confidence interval half-width is ± 8. How many replications in total would be needed to bring it to ± 2, with the same standard deviation?', r:1600, tol:0, u:'replications', e:'The half-width varies as 1/√n. Dividing it by 4 requires multiplying n by 16: 100 × 16 = 1,600.'},
{t:'n', q:'Over 64 replications, the mean is 120 and the standard deviation 16. What is the half-width of the 95% confidence interval? (Use 1.96; answer to two decimals.)', r:3.92, tol:0.01, u:'', e:'1.96 × 16 / √64 = 1.96 × 2 = 3.92. The interval is therefore 120 ± 3.92.'},
{t:'u', q:'Why fix the seed of the pseudo-random generator?', ok:'To make a run reproducible, which allows debugging and replay', ko:['To make the model deterministic and avoid replications','To speed up execution','To increase the model’s fidelity'], e:'Fixing the seed reproduces a given run. The model remains stochastic: several seeds are still needed to draw conclusions.'},
{t:'u', q:'A logistics model in which nothing happens for long periods between convoy departures and arrivals is most naturally simulated:', ok:'as discrete-event', ko:['time-stepped at 0.1 s','in real time','by Monte Carlo without a clock'], e:'The clock jumps from one event to the next, avoiding thousands of steps in which nothing changes.'},
{t:'u', q:'Which statement is correct?', ok:'A high-resolution model can have low fidelity if its input data is poor', ko:['High resolution and high fidelity are synonyms','The more detailed a model is, the more accurate it is','Fidelity depends only on visual rendering quality'], e:'Resolution is the level of detail; fidelity, the resemblance to reality. Great detail built on bad data is precise and wrong.'},
{t:'u', q:'You must simulate an army corps for ten days to train a staff, with only four operators. Which type of simulation fits best?', ok:'An aggregate constructive simulation with autonomous unit behaviour', ko:['An entity-level simulation where each vehicle is driven by an operator','A network of virtual crew simulators','A live instrumented simulation'], e:'At corps level, with few operators, only an aggregate and largely autonomous simulation is realistic.'},
{t:'u', q:'What is a “fair fight” in an LVC environment?', ok:'Differences between simulators (terrain, sensors, latency) do not determine the outcome in place of the participants’ decisions', ko:['Both sides have equal strength','An adjudication rule that prohibits ambushes','A requirement to use the same software on every station'], e:'Two linked simulators can see each other differently (a tree present in one, absent in the other). A fair fight is the absence of such bias.'},
{t:'m', q:'Which are recognized validation techniques?', ok:['Expert judgement of plausibility (face validation)','Comparison with trial data or historical cases','Sensitivity analysis'], ko:['Source code syntax review','Frame rate measurement','Software licence check'], e:'Code review belongs to verification. Validation confronts the model’s behaviour with reality or expert judgement.'},
{t:'u', q:'Who grants accreditation of a model?', ok:'The authority that will use the model for a given purpose', ko:['The model developer','The software vendor','A standards body such as SISO'], e:'Accreditation is the user’s official decision to accept the model for a specific use, based on V&V evidence.'},
{t:'u', q:'What does multi-resolution modelling mean?', ok:'Aggregate and entity-level representations coexist, with transitions from one to the other as needed', ko:['Displaying the same scene on screens of different resolutions','Using several random seeds','Merging maps of different scales'], e:'An aggregate unit is disaggregated into entities in an area of interest, then re-aggregated; the challenge is state consistency.'},
{t:'u', q:'A study concludes: “Plan A is better, the simulation showed it,” based on a single run of a stochastic model. What is the main flaw?', ok:'A single run is only one draw: replications and a confidence interval are needed to separate an effect from chance', ko:['The simulation should have been deterministic','An entity-level simulation was needed','Plan B should have been played by a different operator'], e:'This is the most common error in simulation-based analysis. The Monte Carlo method exists precisely to avoid it.'},
{t:'m', q:'Which statements correctly describe semi-automated forces?', ok:['An operator gives them high-level tasks','The software handles behaviour detail (route, formation, reaction)'], ko:['They can only exist in an aggregate simulation','Each entity must be driven continuously by a human','They are remotely controlled real vehicles'], e:'“Semi”: the human provides intent, the software executes. They are mostly entity level.'}
]
});
