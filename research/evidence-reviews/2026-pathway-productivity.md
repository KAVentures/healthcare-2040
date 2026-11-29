# Pathway productivity and implementation sequencing — review 02

29 November 2026 | Targeted evidence synthesis for #5, #6, #8 and #12 | AI-assisted, unreviewed | Not a systematic review

## Decision question

Given limited investment, integration staff, clinician attention and clinical capacity, which combination of AI and conventional redesign should a provider introduce first? The relevant counterfactual is the best feasible alternative, not a fictional frictionless system.

## Findings from the literature

Samadbeik et al. (E016, https://doi.org/10.1186/s12913-024-10725-6) included 39 research syntheses in their 2024 umbrella review. They identified heterogeneous interventions across the care journey, with research concentrated within EDs and relatively less work before and after the ED episode. Effectiveness varied and efficiency outcomes predominated. This is a reason to compare whole-pathway investments, not evidence that every downstream intervention beats every upstream one.

A more recent ED crowding systematic review (E017, https://pubmed.ncbi.nlm.nih.gov/41554283/) identifies input, throughput and output factors, including primary-care access, staffing, testing and boarding. Its publication should be critically appraised before quantitative pooling. An umbrella review published in December 2025 (E033, https://pubmed.ncbi.nlm.nih.gov/41351990/) included 20 systematic reviews and catalogued changes to triage, patient streaming, primary-care access and hospital capacity. Review overlap is likely; do not treat these reviews as independent trials or double count studies.

A US-focused systematic review (E034, https://pubmed.ncbi.nlm.nih.gov/42130677/) included 21 studies of boarding and patient or staff outcomes. It reported associations between prolonged boarding and poorer outcomes, including delays, safety problems and burden on staff. Confounding, population differences, variable boarding definitions and nonrandom exposure limit causal conclusions. Distinguish boarding after a decision to admit from total ED length of stay.

NHS England publishes practical demand/capacity models for simple pathways, outpatient services and emergency departments (E035). They provide a useful existing approach to service planning. Its model discharge pathway (E036) emphasizes coordination and measurement across wards and receiving services. Healthcare 2040 should reuse and extend existing tools rather than relabel capacity planning as an AI discovery.

### Documentation trials and observational studies

The multicenter JAMA cohort study E003 (https://doi.org/10.1001/jama.2026.2253) reported lower documentation and EHR time after scribe adoption, with a much more modest association with weekly visit quantity. Time and visit estimates have different denominators. They cannot establish the fraction of time converted into throughput without aligned exposure and schedule data.

The three-arm pragmatic randomized trial E007 (https://doi.org/10.1056/AIoa2501000) compared two scribe products against usual care at one academic center, with 238 outpatient physicians. Documentation-time effects differed by product. The JAMA cohort discussion reports a 9.5% time-in-note reduction for one product but no corresponding significant effect for the other. The full trial should be extracted separately, including confidence intervals, uptake, missingness and safety, rather than assuming a class effect.

Afshar et al. (E037, https://doi.org/10.1056/aioa2500945) randomized 66 outpatient practitioners in a stepped-wedge pragmatic study. Ambient AI was associated with lower work exhaustion/interpersonal disengagement (difference -0.44 points, 95% CI -0.62 to -0.25) and 0.36 fewer hours of note time per day (95% CI 0.17–0.55 fewer hours). Professional fulfillment did not significantly improve under the study's interpretation. Work-outside-work results were sensitive to exclusion of extreme observations. These outcomes support burden relief as a legitimate benefit independent of throughput. The trial is not sufficient to establish downstream patient outcomes, all-documentation safety or capacity gains in other services.

### Evidence conclusion

There is sufficient basis for testing AI documentation and selected process improvements, but not for universal claims of capacity or cost savings. A hospital should neither reject an intervention solely because visits do not rise, nor count liberated minutes automatically as cash savings. Quantify how time is used and evaluate the patient and staff effects.

## Mechanisms and competing hypotheses

H1 (bottleneck targeting) predicts that investment in a binding resource may increase maximum feasible throughput more than a larger percentage gain at an unconstrained stage. This is established operations reasoning, not a claimed mathematical discovery. The empirical contribution is identifying when the assumptions hold in real healthcare and when AI-enabled joint improvements change the binding constraints.

H2 (conversion of time) predicts heterogeneous realization of nominal savings by demand, scheduling, physical capacity, supervision, staffing, skill mix, labor contracts, payment and patient preference. Compare gains as clinician wellbeing, patient-contact time, appropriate additional episodes, training, lower overtime or budget effects.

H4 (boarding) predicts that improving a local bottleneck upstream of a congested downstream service can increase the downstream queue without improving discharge or admission throughput. It may still improve pain treatment, diagnosis latency or patient experience; a single throughput metric is insufficient.

Counterexamples: excess unused downstream capacity; an upstream stage currently blocks access; variation at a nonbinding stage causes long delay tails; improvements increase quality rather than volume; demand is below capacity; a nonbinding stage serves a critical subgroup; one innovation simultaneously changes routing and several capacities. All should appear in simulations and prospective studies.

## Study design for a health system

1. Define an episode boundary including external care where feasible. Collect preimplementation demand, case mix, resource hours, routing, service-time and waiting-time distributions, rework, quality, and outcomes.
2. Select a bottleneck hypothesis and at least one alternative. Include conventional redesign, AI-only, combined intervention and current care.
3. Use a matched comparison or cluster randomized rollout where practicable. If stepped wedge, pre-specify time trends, secular changes and cluster effects. If interrupted time series, document preperiod and coincident changes. Avoid extrapolating simple before/after differences.
4. Prespecify primary and balancing metrics: appropriate completed episodes, tail waiting time, severe incidents, reattendance, staff experience, cost and patient-reported experience.
5. Collect adoption, actual exposure, exception rates, reviewer time and fallback use. Separate assignment-to-intervention from exposure effects; nonadopters are not silently excluded.
6. Assess spillovers, demand response, downstream queues, workforce changes and subgroup outcomes.
7. Report confidence intervals, model assumptions, implementation costs, incidents and missing records. Validate the decision to scale at the pathway level.

## Research and access record

Targeted searches performed 29 November 2026: ED crowding/boarding reviews, AI scribe randomized trials and productivity, NHS demand-capacity models, and AI implementation frameworks. Primary abstracts and selected publisher pages were available; this is a purposive synthesis, not a complete literature search, and formal risk-of-bias assessment has not been performed. Candidate future searches: OR journals and health economics on opportunity costs, staffing and queueing; systematic reviews of hospital-wide capacity initiatives; causal evidence of time-to-throughput conversion; trials of AI workflow orchestration. Sources E016–E017, E003, E007, E033–E037 are indexed in the shared register.
