FC2.mod({
id:'m09',
titre:'Experimentation, Operational Analysis and Measures (MOE / MOP)',
requis:'Required — experimentation; defining measures of effectiveness and performance',
duree:'about 120 min',
objectifs:[
 'distinguish the three types of experiments and formulate a testable hypothesis;',
 'apply GUIDEx’s four requirements for a good experiment;',
 'differentiate MOE, MOP and indicators, and place a measure in NATO’s hierarchy;',
 'write a usable measure: definition, unit, data source, threshold;',
 'interpret a result: confidence interval, Type I and Type II errors, confounding factors.'
],
sections:[
{t:'Defence experimentation', h:`
<p>An <strong>experiment</strong> deliberately changes something to observe what that change produces. That is what distinguishes it from a demonstration (showing that something works) and from an exercise (training).</p>
<h4>Three types</h4>
<div class="tw"><table><thead><tr><th>Type</th><th>Purpose</th><th>Example</th></tr></thead><tbody>
<tr><td><strong>Discovery</strong></td><td>explore a new concept or technology; generate hypotheses</td><td>put a planning assistant in a staff’s hands and observe</td></tr>
<tr><td><strong>Hypothesis testing</strong></td><td>establish a cause-and-effect relationship</td><td>“with the assistant, the time to produce an order decreases”</td></tr>
<tr><td><strong>Demonstration</strong></td><td>show an established conclusion to decision-makers</td><td>present the capability to decision-makers in a realistic scenario</td></tr>
</tbody></table></div>
<p>An idea matures through a <strong>campaign</strong> of experiments: discovery first, hypothesis testing next, demonstration last. In NATO and in Canada this is called <strong>concept development and experimentation</strong> (CD&amp;E).</p>
<h4>The hypothesis</h4>
<p>Canonical form: <strong>“If</strong> [capability or change], <strong>then</strong> [measurable effect], <strong>under</strong> [conditions].” The variables:</p>
<ul>
<li><strong>independent</strong> — what is varied (with or without the tool);</li>
<li><strong>dependent</strong> — what is measured (time, quality, workload);</li>
<li><strong>controlled</strong> — what is held constant (scenario, manning);</li>
<li><strong>confounding</strong> — what varies despite us and may explain the result (participants’ experience, fatigue, learning).</li>
</ul>`},
{t:'What makes a good experiment', h:`
<p>The reference guide is <strong>GUIDEx</strong> (Guide for Understanding and Implementing Defense Experimentation), produced by The Technical Cooperation Program (TTCP), in which Canada participates. It sets out fourteen principles and, above all, <strong>four requirements</strong>:</p>
<ol>
<li><strong>Ability to use the new capability.</strong> It works, and participants know how to use it. Otherwise you measure a failure or a training gap.</li>
<li><strong>Ability to detect change.</strong> Measures are sensitive enough and noise low enough.</li>
<li><strong>Ability to isolate the reason for change.</strong> The change comes from the capability, not something else: <em>internal validity</em>.</li>
<li><strong>Ability to relate results to actual operations.</strong> What was seen generalizes: <em>external validity</em>.</li>
</ol>
<p>Requirements 3 and 4 pull in opposite directions: a highly controlled laboratory isolates cause well but resembles reality little; a large exercise resembles reality but controls almost nothing. No single experiment maximizes all four — hence the campaign, combining events of different kinds.</p>
<h4>Classic threats to internal validity</h4>
<ul>
<li><strong>Learning</strong> — participants improve from trial to trial. Countermeasure: alternate the order of conditions across groups (<em>counterbalancing</em>).</li>
<li><strong>Group differences</strong> — the team with the tool is also the most experienced. Countermeasure: random assignment, or every team goes through both conditions.</li>
<li><strong>Scenario</strong> — the second scenario is easier. Countermeasure: equivalent scenarios, crossed with conditions.</li>
<li><strong>Novelty effect</strong> and the desire to please the experimenter.</li>
</ul>`},
{t:'MOE, MOP and the hierarchy of measures', h:`
<p>This is an explicit requirement in the posting. The distinction fits in two questions:</p>
<div class="tw"><table><thead><tr><th></th><th>MOP — measure of performance</th><th>MOE — measure of effectiveness</th></tr></thead><tbody>
<tr><td>Question</td><td><strong>Are we doing things right?</strong></td><td><strong>Are we doing the right things?</strong></td></tr>
<tr><td>Concerns</td><td>accomplishment of a task, functioning of a system</td><td>change produced in the situation, outcome for the mission</td></tr>
<tr><td>Example (system)</td><td>track update latency: 4 s</td><td>proportion of decisions made before the operational deadline</td></tr>
<tr><td>Example (operation)</td><td>number of patrols conducted</td><td>reduction in incidents in the area</td></tr>
</tbody></table></div>
<p>An <strong>indicator</strong> is an observable item of data that informs a measure, especially when the measure cannot be observed directly.</p>
<p>The permanent trap: <strong>confusing activity with effect</strong>. You can execute every task perfectly (excellent MOPs) without the situation changing (zero MOE). The reverse also happens: the situation improves for reasons unrelated to your action.</p>
<h4>NATO’s hierarchy for C2 assessment</h4>
<p>The NATO Code of Best Practice for C2 Assessment layers measures:</p>
<div class="tw"><table><thead><tr><th>Level</th><th>Measure</th><th>Example for a planning aid</th></tr></thead><tbody>
<tr><td>1</td><td><strong>Dimensional parameters</strong> — physical properties of the system</td><td>bandwidth, storage capacity</td></tr>
<tr><td>2</td><td><strong>MOP</strong> — system performance</td><td>time to generate an option: 40 s</td></tr>
<tr><td>3</td><td><strong>Measures of C2 effectiveness</strong> — effect on the C2 process</td><td>planning cycle duration; plan quality judged by experts</td></tr>
<tr><td>4</td><td><strong>Measures of force effectiveness</strong> — effect on the mission</td><td>objectives achieved on time</td></tr>
<tr><td>5</td><td><strong>Measures of policy effectiveness</strong> — effect on policy goals</td><td>regional stability</td></tr>
</tbody></table></div>
<p>The higher you go, the more the measure matters and the harder it is to attribute to the system. A good assessment plan links the levels: it explains <em>how</em> better performance (level 2) should yield better C2 (level 3), then a better mission outcome (level 4).</p>`},
{t:'Writing a usable measure', h:`
<p>A measure is usable only if two different people, with the same data, get the same number. Minimum record:</p>
<div class="tw"><table><thead><tr><th>Field</th><th>Example</th></tr></thead><tbody>
<tr><td>Name</td><td>FRAGO dissemination time</td></tr>
<tr><td>Type and level</td><td>measure of C2 effectiveness (level 3)</td></tr>
<tr><td>Related objective</td><td>“Reduce the brigade’s decision cycle”</td></tr>
<tr><td>Operational definition</td><td>time elapsed between the logged time of the commander’s decision and the acknowledgement from the last battalion</td></tr>
<tr><td>Unit</td><td>minutes</td></tr>
<tr><td>Data source</td><td>C2 system log; observer data sheet</td></tr>
<tr><td>Threshold and objective</td><td>threshold: 45 min; objective: 30 min</td></tr>
<tr><td>Limitations</td><td>says nothing about the quality of the order</td></tr>
</tbody></table></div>
<p>Quality criteria for a measure: <strong>relevant</strong> (tied to an objective), <strong>measurable</strong>, <strong>sensitive</strong> (it moves when the thing changes), <strong>reliable</strong> (same result from one observer to another), <strong>affordable</strong> (reasonable collection cost).</p>
<p><strong>Threshold</strong>: the minimum acceptable value. <strong>Objective</strong>: the target value. Between the two lies the trade space.</p>
<h4>Measuring human factors</h4>
<ul>
<li><strong>Workload</strong> — NASA-TLX questionnaire (six dimensions).</li>
<li><strong>Situation awareness</strong> — SAGAT: freeze the simulation and query participants about the situation.</li>
<li><strong>Usability</strong> — SUS scale (ten items, score out of 100).</li>
<li><strong>Trust</strong> in the tool, and decision quality judged blind by experts.</li>
</ul>
<h4>The data collection and analysis plan</h4>
<p>It links each <strong>question</strong> to <strong>measures</strong>, each measure to <strong>data</strong>, each item of data to a <strong>source</strong> and an <strong>owner</strong>. Data that serves no measure is not collected; a question without a measure is a hole in the study.</p>`},
{t:'Interpreting results', h:`
<h4>The confidence interval</h4>
<p>A mean alone means nothing. With n observations of standard deviation s, the 95% interval is approximately <strong>mean ± 1.96 × s / √n</strong> (for small samples, 1.96 is replaced by the larger Student’s t value).</p>
<h4>Two ways to be wrong</h4>
<div class="tw"><table><thead><tr><th></th><th>In reality, no effect</th><th>In reality, an effect</th></tr></thead><tbody>
<tr><td>We conclude there is an effect</td><td><strong>Type I error</strong> (false alarm), probability α</td><td>correct conclusion</td></tr>
<tr><td>We conclude there is no effect</td><td>correct conclusion</td><td><strong>Type II error</strong> (missed effect), probability β</td></tr>
</tbody></table></div>
<p>The <strong>power</strong> of an experiment is 1 − β: the probability of detecting an effect that exists. Defence experiments have few participants, hence low power: <strong>“we detected nothing” does not mean “there is nothing.”</strong></p>
<p>The <strong>p-value</strong> is the probability of observing a difference at least as large <em>if</em> the true effect were zero. It is not the probability that the hypothesis is true.</p>
<h4>Significant does not mean important</h4>
<p>With enough data, a tiny difference becomes statistically significant. Always report the <strong>effect size</strong> and compare it to the operational threshold: saving 20 seconds on a six-hour cycle is real and useless.</p>
<h4>Design of experiments</h4>
<p>To study several factors, you do not vary them one at a time: a <strong>factorial design</strong> crosses factor levels and reveals <strong>interactions</strong>. Three factors at two levels give 2³ = 8 combinations; the total number of runs is the number of combinations multiplied by the number of replications.</p>
<div class="note"><strong>Technology Readiness Levels (TRL).</strong> A scale from 1 (basic principles observed) to 9 (system proven in operations). Experimentation mainly moves an idea from levels 3–4 (proof of concept, laboratory validation) to levels 6–7 (demonstration in a relevant, then operational, environment).</div>`}
],
retenir:[
 'Three types of experiments: discovery, hypothesis testing, demonstration; an idea matures through a campaign.',
 'GUIDEx: use the capability, detect change, isolate the reason (internal validity), relate to operations (external validity).',
 'MOP: are we doing things right? MOE: are we doing the right things? Never confuse activity with effect.',
 'NATO hierarchy: dimensional parameters → MOP → C2 effectiveness → force effectiveness → policy effectiveness.',
 'A measure has an operational definition, a unit, a source, a threshold and an objective.',
 'Type I error: false alarm; Type II: missed effect. Few participants = low power. Significant ≠ important.'
],
sources:[
 'TTCP, Guide for Understanding and Implementing Defense Experimentation (GUIDEx), 2006.',
 'NATO RTO, SAS-026, NATO Code of Best Practice for C2 Assessment (2002).',
 'Alberts, D. S. and Hayes, R. E., Code of Best Practice for Experimentation, CCRP (2002).',
 'US Joint Chiefs of Staff, JP 5-0 Joint Planning (operation assessment); NATO Operations Assessment Handbook.',
 'Hart, S. G. and Staveland, L. E., “Development of NASA-TLX” (1988); Endsley, M. R., work on SAGAT (1988, 1995).',
 'Montgomery, D. C., Design and Analysis of Experiments, Wiley.'
],
gloss:{
 'MOE':'Measure of effectiveness: are we doing the right things?',
 'MOP':'Measure of performance: are we doing things right?',
 'Indicator':'Observable data that informs a measure.',
 'GUIDEx':'TTCP guide to defence experimentation.',
 'TTCP':'The Technical Cooperation Program (Australia, Canada, New Zealand, United Kingdom, United States).',
 'CD&E':'Concept development and experimentation.',
 'Internal validity':'Ability to attribute the observed change to the cause studied.',
 'External validity':'Ability to generalize results to actual operations.',
 'Type I error':'Concluding an effect exists when it does not (false alarm).',
 'Type II error':'Failing to detect an effect that exists.',
 'Power':'Probability of detecting a real effect (1 − β).',
 'NASA-TLX':'Six-dimension workload questionnaire.',
 'SAGAT':'Situation Awareness Global Assessment Technique — measures situation awareness by freezing the simulation.',
 'SUS':'System Usability Scale.',
 'TRL':'Technology Readiness Level (1 to 9).',
 'Factorial design':'Experimental design that crosses all factor levels.'
},
q:[
{t:'u', q:'“Number of intelligence reports produced per day by the cell.” What type of measure is this?', ok:'A measure of performance (MOP)', ko:['A measure of effectiveness (MOE)','A measure of force effectiveness','A dimensional parameter'], e:'It measures an activity: is the task being performed? It does not say whether those reports improved decisions.'},
{t:'u', q:'Which of these is an MOE for a decision-support tool intended for a staff?', ok:'The proportion of decisions made before the operational deadline', ko:['Interface response time in milliseconds','Number of queries processed per hour','Server availability as a percentage'], e:'The other three measure system functioning (MOP). The MOE measures the outcome for the mission or the C2 process.'},
{t:'u', q:'A unit conducts 100% of its planned patrols, but incidents in its area do not decrease. What can be said?', ok:'MOPs are good and the MOE is not improving: the activity is compliant but does not produce the desired effect', ko:['MOEs are good and MOPs are poor','The measures are badly collected: this is contradictory','The operation is a success, since the plan is executed'], e:'The classic illustration of confusing activity with effect. Whether we are doing the right things must be reviewed.'},
{t:'o', q:'Rank the measurement levels of the NATO Code of Best Practice for C2 Assessment from lowest to highest.', o:['Dimensional parameters','Measures of performance','Measures of C2 effectiveness','Measures of force effectiveness','Measures of policy effectiveness'], e:'The higher you go, the more the measure matters for the mission and the harder it is to attribute to the system studied.'},
{t:'u', q:'A trial shows the team equipped with the new tool plans faster. You then discover that this team also had the most experienced officers. Which GUIDEx requirement is compromised?', ok:'The ability to isolate the reason for change (internal validity)', ko:['The ability to use the new capability','The ability to detect change','The ability to relate results to actual operations'], e:'The officers’ experience is a confounding factor: the gain can no longer be attributed to the tool.'},
{t:'u', q:'Each team runs two trials: first without the tool, then with it. All teams improve on the second trial. Which threat was not controlled, and what is the countermeasure?', ok:'The learning effect; counterbalance the order of conditions across teams', ko:['Type II error; raise the significance threshold','Novelty effect; hide the tool from participants','External validity; use a longer scenario'], e:'If everyone starts without the tool, the second-trial gain may come from practice. Half the teams must start with the tool.'},
{t:'u', q:'During an experiment, the new tool repeatedly crashes and participants received only twenty minutes of training. Which GUIDEx requirement is not met?', ok:'Ability to use the new capability', ko:['Ability to detect change','Ability to isolate the reason for change','Ability to relate results to actual operations'], e:'You would be measuring a failure and a training gap, not the value of the capability.'},
{t:'m', q:'What must a measure’s record contain to be usable?', ok:['A precise operational definition','A unit','The data source','A threshold or objective','The objective it relates to'], ko:['The system vendor’s name','The evaluator’s rank'], e:'Without an operational definition, unit and source, two observers will not get the same number. Without a threshold, the number does not say whether it is good.'},
{t:'n', q:'An experiment studies 3 factors at 2 levels each in a full factorial design, with 5 replications per combination. How many runs are needed in total?', r:40, tol:0, u:'runs', e:'2³ = 8 combinations, multiplied by 5 replications = 40 runs.'},
{t:'n', q:'Over 25 trials, the mean time to disseminate an order is 38 minutes, with a standard deviation of 10 minutes. What is the approximate half-width of the 95% confidence interval? (Use 1.96; answer to two decimals.)', r:3.92, tol:0.01, u:'minutes', e:'1.96 × 10 / √25 = 1.96 × 2 = 3.92 minutes. The mean time is therefore 38 ± 3.92 minutes.'},
{t:'u', q:'An experiment with six teams detects no difference between the two conditions. Which conclusion is correct?', ok:'The experiment did not detect an effect; with so few teams its power is low and a real effect may have gone unnoticed', ko:['It is demonstrated that the tool has no effect','The null hypothesis is proven','The experiment made a Type I error'], e:'Absence of evidence is not evidence of absence. The risk here is a Type II error.'},
{t:'u', q:'What is a Type I error?', ok:'Concluding there is an effect when there is none', ko:['Failing to detect an effect that exists','Measuring the wrong variable','Using too small a sample'], e:'Type I: false alarm (probability α). Type II: missed effect (probability β).'},
{t:'u', q:'A new tool shortens a six-hour planning cycle by 25 seconds; the difference is statistically significant. What should you conclude?', ok:'The effect is real but operationally unimportant: effect size must be compared with the operational threshold', ko:['The tool should be adopted, since the result is significant','The result is wrong, because the effect is too small','The experiment should be rerun with fewer participants'], e:'Significant does not mean important. With enough data, any difference becomes significant.'},
{t:'u', q:'What does SAGAT measure?', ok:'Situation awareness, by freezing the simulation to query participants', ko:['Workload, across six dimensions','Usability, with ten items','Technology maturity, on nine levels'], e:'NASA-TLX measures workload; SUS, usability; TRL, technology maturity.'},
{t:'o', q:'In an experimentation campaign, in what order do the types of experiment normally follow one another?', o:['Discovery','Hypothesis testing','Demonstration'], e:'Explore, establish cause and effect, then show decision-makers what has been established.'},
{t:'u', q:'Which hypothesis is correctly formulated for testing?', ok:'“If the staff has the planning assistant, then the time to produce the operation order decreases by at least 20%, for a brigade operation planned in under 12 hours.”', ko:['“The planning assistant is useful to the staff.”','“We will explore the contribution of AI to planning.”','“The planning assistant should be procured.”'], e:'An “if… then… under these conditions” form with a measurable effect. The others are an opinion, a discovery theme and a recommendation.'},
{t:'u', q:'Why can no single experiment maximize both internal and external validity?', ok:'Because the control needed to isolate the cause moves away from real conditions, and vice versa', ko:['Because the two are measured in different units','Because external validity exists only for live exercises','Because GUIDEx forbids it'], e:'Hence campaigns combining laboratory, simulation, wargame and exercise.'},
{t:'u', q:'In a data collection and analysis plan, what should be done with an item of data tied to no measure?', ok:'Do not collect it, or find the question it serves', ko:['Collect it anyway, just in case','Give it to the most experienced evaluator','Add it to the report as an annex'], e:'Every item of data must serve a measure, every measure a question. Collecting “just in case” consumes observers and produces nothing.'}
]
});
