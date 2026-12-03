# Prospective comparative surveillance and prevention protocol

**Research proposal, not clinical guidance.** Local approvals, independent safety assessment, consent or other appropriate authorization, and clinically approved response pathways are prerequisites. Do not withhold required reporting or emergency care from any study arm.

## 1. Research questions

Does a multi-source surveillance system improve ascertainment of clinically material safety events versus existing practice? Does AI-assisted extraction and prioritization add incremental value beyond a well-designed deterministic system at comparable verification capacity? Do verified findings result in restored care or reduced future harm without unacceptable additional workload, stigma, false accusations, or inequity? These are distinct hypotheses.

The comparator must include independent reference sampling because voluntary reports are incomplete and complementary to other methods.[^hc-e562][^hc-e563][^hc-e564] The prevention hypothesis requires separate testing because participation in a patient feedback programme did not establish improved safety outcomes in a randomized trial.[^hc-e565] Specialized automated/LLM studies motivate local testing rather than assumed accuracy or outcome improvement.[^hc-e566][^hc-e568]

## 2. Interventions

A: existing approved safety reporting, review, escalation and patient feedback channels.
B: A plus standardized event identity, patient/staff reporting options, conventional trigger rules, independent stratified reference review and documented response ownership.
C: B plus versioned AI-assisted candidate extraction, source-linked evidence organization and prioritization suggestions; no autonomous determination of blame, denial, reporting suppression or clinical action.

Keep mandatory incident-reporting and escalation pathways intact in all arms. Match adjudication access, staff, capacity, incident definitions and reference sampling where feasible. Record changes in capacity rather than attributing them silently to AI. Consider factorial assignment if testing capacity separately. Compare B versus A for basic surveillance reform and C versus B for incremental AI package value.

## 3. Setting and assignment

Start with one bounded clinical pathway, e.g. a hospital service, transition or medication workflow, chosen with patient and staff partners. Establish baseline patient and event denominators and pre-existing safety channels. Include all eligible episodes regardless of whether an incident was recorded, a trigger fired, a patient responded or a reviewer found documentation. Determine eligibility at entry. Identify service boundaries, repeated patients, shared reviewing staff and overlapping safety processes. Prefer concurrent cluster randomization for the intervention evaluation, with a preplanned assignment unit and analysis. If staged implementation is necessary, document calendar time, exposure time and policy/model versions. Preserve assignment despite nonadherence. Avoid conditioning on reported incidents or adjudicated positives alone.

## 4. Reference assessment

A separate reference-review sample covers all mutually exclusive signal-pattern strata, including no-signal episodes and inaccessible or missing records. The sampling frame is established before reviewer selection. Sampling probabilities and frame sizes are retained. Oversample flagged, severe-risk or underrepresented strata, but maintain a nonzero selection probability in all strata needed for population inference. Reviewers apply a prespecified clinical rubric with separate fields for event, possible harm, actual harm, preventability, uncertainty, temporal relation and evidence sufficiency. Use two qualified reviewers for a preplanned subset or all critical cases; record disagreement, blinded assessment where feasible, and resolution. A source may be unavailable because of access, linkage, documentation or patient nonresponse; this is unknown, not no event. Reference review itself can miss events.

Where possible, use contemporaneous authorized records and independent patient or staff follow-up. Record source limitations and avoid defining truth as presence of a trigger or agreement with AI. Preserve a blinded outcome-review sample independent from the response queue. Urgent possible patient harm identified in research review is escalated via the local clinical pathway irrespective of study assignment.

## 5. Endpoints

| Domain | Numerator | Denominator / unit |
|---|---|---|
| Detection | Independently verified event-positive episodes with a candidate signal | All independently estimated event-positive eligible episodes |
| False positives | Independently verified non-event episodes flagged | All independently estimated non-event eligible episodes |
| Verification burden | Review and adjudication time | All eligible episodes and reviewer roles |
| Timely restoration | Affected patient receives appropriate verified response by approved window | All adjudicated actionable events |
| Harm | Independently assessed clinically material outcomes, severity-specific | All eligible patients/episodes with fixed windows |
| Recurrence | Prespecified preventable event type after corrective action | All relevant opportunities/time at risk |
| Reporting access | Patients/staff able to use approved reporting channels | All invited or eligible; document nonresponse |
| Equity | Endpoint and missingness by prespecified group | Group-specific denominator |
| Unrelated work | Necessary work completed on time | Independently sampled unrelated opportunities |
| Learning | Corrective action implemented and evaluated | All approved actions, not all generated suggestions |

Report signal counts separately from episode counts, event counts, verified harm and patient-level outcome. For rare severe outcomes, define severity-specific stop rules, minimum information, observation period and independently justified margins; absence of significance does not establish noninferiority. Use an independently sampled primary clinical safety endpoint, not the number of reports. Do not use detection yield as sole deployment criterion.

## 6. Analysis

Prespecify patient/episode estimand, event-level analyses, repeated person and cluster dependence, baseline adjustments, time windows, multiplicity, sampling weights and cluster-aware variance. Analyze assigned arm as primary. Estimate detection characteristics using reference samples and appropriate design-based weighting; report uncertain classification and missing outcomes as bounds and sensitivity analyses. If verification differs by signal channel, use all sampled strata and do not compare unweighted adjudicated proportions. Report false positives and severity-stratified false negatives separately. Account for case-mix changes and common source dependencies. Do not infer independence from different interfaces. Use the same frozen reference measurement across arms where feasible, and assess masking limitations. Any change in ascertainment requires an explicit analysis of whether measured harm changed because detection changed.

## 7. Prevention study

Investigate selected verified patterns; distinguish individual mitigation from system-level corrective action. For each intervention record mechanism, owner, implementation date, target population, baseline measurement, implementation fidelity, balancing outcomes, and independent follow-up. Use concurrent control or appropriately justified interrupted-series design where randomization is impractical. Evaluate recurrence under a stable measurement process and report adverse unintended consequences. Avoid regression-to-the-mean attribution. Corrective action completion is not causal evidence of prevention.

## 8. Stages and safeguards

Shadow mode: outputs not used for care decisions; measure source access, candidate accuracy, potential severity, duplicate linkage and reviewer burden. Assistive mode: source-linked suggestions reviewed by qualified staff; human escalation remains accessible. Bounded operational changes require independent evidence gates, verified urgent response capacity, privacy controls, accessibility and recovery exercises. Any possible severe missed-care signal triggers immediate clinical triage; suspend affected scope if source identity, protected reporting, reviewer capacity, confidentiality or response is unreliable. Do not require a patient or staff member to accept a model classification as a condition of reporting. Never automatically close reports or infer culpability.

## 9. Review and publication

Obtain clinical, safety, operational, patient, privacy and statistical sign-off. Preserve conflicting judgments, negative findings, unobserved episodes and version changes. Publish aggregate approved results with exact denominators, uncertainty and independent review status; no patient-identifiable data in the repository. If C fails to add meaningful value compared with B, retain the simpler comparator pending new evidence. No synthetic result authorizes deployment.

## References

[^hc-e562]: Weissman JS, Schneider EC, Weingart SN et al. Comparing patient-reported hospital adverse events with medical record review: do patients know something that hospitals do not? Ann Intern Med. 2008;149:100–108. https://doi.org/10.7326/0003-4819-149-2-200807150-00006 ; https://pubmed.ncbi.nlm.nih.gov/18626049/ [Source record E562](../../../evidence/SOURCES.md#e562).

[^hc-e563]: Rutberg H, Borgstedt Risberg M, Sjödahl R, Nordqvist P, Valter L, Nilsson L. Characterisations of adverse events detected in a university hospital: a 4-year study using the Global Trigger Tool method. BMJ Open. 2014;4:e004879. https://doi.org/10.1136/bmjopen-2014-004879 ; https://pubmed.ncbi.nlm.nih.gov/24871538/ [Source record E563](../../../evidence/SOURCES.md#e563).

[^hc-e564]: Hibbert PD, Molloy CJ, Schultz TJ, Carson-Stevens A, Braithwaite J. Comparing rates of adverse events detected in incident reporting and the Global Trigger Tool: a systematic review. Int J Qual Health Care. 2023;35:mzad056. https://doi.org/10.1093/intqhc/mzad056 ; https://pubmed.ncbi.nlm.nih.gov/37440353/ [Source record E564](../../../evidence/SOURCES.md#e564).

[^hc-e565]: Lawton R, O'Hara JK, Sheard L et al. Can patient involvement improve patient safety? A cluster randomised control trial of the Patient Reporting and Action for a Safe Environment (PRASE) intervention. BMJ Qual Saf. 2017;26:622–631. https://doi.org/10.1136/bmjqs-2016-005570 ; https://pubmed.ncbi.nlm.nih.gov/28159854/ [Source record E565](../../../evidence/SOURCES.md#e565).

[^hc-e566]: Musy SN, Ausserhofer D, Schwendimann R, Rothen HU, Jeitziner MM, Rutjes AWS, Simon M. Trigger Tool–Based Automated Adverse Event Detection in Electronic Health Records: Systematic Review. J Med Internet Res. 2018;20:e198. https://doi.org/10.2196/jmir.9901 ; https://pubmed.ncbi.nlm.nih.gov/29848467/ [Source record E566](../../../evidence/SOURCES.md#e566).

[^hc-e568]: Trujillo D, Wang D, Bahr N, Yi-Jin Hsieh T, Cho B, Meckler G et al. A medically grounded LLM agent–based tool to detect patient safety events in medical records. PLOS Digit Health. 2026;5:e0001174. https://doi.org/10.1371/journal.pdig.0001174 ; https://pubmed.ncbi.nlm.nih.gov/42752617/ [Source record E568](../../../evidence/SOURCES.md#e568).
