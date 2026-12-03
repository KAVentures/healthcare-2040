# Prospective de-implementation evaluation protocol

**Proposal only.** Local clinical leadership, patient partners and independent methodologists approve definitions, safety margins, consent and study conduct. No individual recommendation to withhold tests or medication.

## Study question

Does context-aware AI-supported review add value over simpler clinician-led review while preserving access to indicated care? Compare A: existing care; B: education, audit and feedback and ordinary order review; C: B plus AI-assisted context retrieval and prioritization. B is an active comparator motivated by non-AI studies, not an assumed transferable effect.[^hc-e537][^hc-e542] Prefer cluster randomization with concurrent controls; if phased introduction is necessary, prespecify calendar and exposure time and analyze assignment rather than uptake. See [phased rollout](../phased-rollout/PROTOCOL.md).

## Population

Freeze eligibility, exclusions, indication rules, data sources and observation windows before allocation. Include every eligible opportunity, not only flags. Define clustering by clinic and repeated person. Record contraindications, missing context, referral origin, urgency, access barriers, preferences and changing indications. Do not label an unrecorded indication as absent.

| Domain | Numerator | Denominator |
|---|---|---|
| Appropriate removal | Independently adjudicated unnecessary service not performed | All adjudicated unnecessary opportunities |
| Necessary care retained | Indicated services completed in approved window | All indicated opportunities |
| Delay/omission | Indicated services late or not completed | All indicated opportunities including unreachable people |
| Patient experience | Informed choice and access to reconsideration reported | All invited, with response and missingness bounds |
| Workload | Review, escalation, rework and restoration minutes | All assigned opportunities, separately by role |
| Capacity | Released slots actually used for other indicated care | Available slots by constrained resource |
| Harm | Prespecified clinically material adverse events | All assigned episodes and fixed follow-up |
| Equity | Each endpoint stratified by access groups | Each group denominator and missingness |

Prespecify safety noninferiority margin and effect scale with patients and clinicians; use independently measured primary safety endpoint rather than absence of incident reports. Account for clustering, minimum event counts, multiplicity, monitoring, uncertainty and missingness. Independently sample flagged and unflagged opportunities with design weights as required. Report adjudicator disagreement. Never interpret small samples as safety.

## Staging and restoration

1. Shadow: no orders changed; assess context availability, false positives and false negatives.
2. Assistive: suggestions only; easy override and patient reconsideration. Avoid additional documentation burden.
3. Limited action only after approved gates; never reject indicated care because of cost, age or predicted utilization alone.
4. Any possible severe missed-care signal triggers immediate clinical triage; pause if context, outcome ascertainment or rescue capacity fails.
5. Keep a staffed restoration pathway and independently audited affected-patient register. Recontact and restore within locally approved windows. Administrative closure does not establish clinical resolution.
6. At withdrawal preserve rescue and measurement. Assess rebound, harm and substitution; persistence is not assumed.[^hc-e538]

## Analysis

Intention-to-treat C versus B isolates incremental package effect, not model-only mechanism. B versus A estimates reform. Use cluster-aware uncertainty, baseline-adjusted models and missing-outcome sensitivity; do not condition on engagement. Count substitutions, changed labels, revisits and additional tasks. Report subgroup estimates with denominators and uncertainty, not equality inferred from nonsignificance. Publish null findings and harms; the provisional glycemic signal illustrates the importance of balancing measures.[^hc-e539][^hc-e540]

## Field worksheet

| Field | Requirement |
|---|---|
| study_episode_id / cluster / person key | local pseudonyms, unique episode, repeated persons |
| assignment / eligibility | all assigned opportunities including unknown |
| independent indication / rubric version | indicated, unnecessary, discretionary, uncertain |
| context missing / tool version | never infer absence; exact package version |
| suggestion / clinician action | retain, review, remove, abstain; retain, defer, cancel, escalate |
| override reason / patient preference | distinguish missing and disagreement |
| completion / restoration | timely, late, incomplete, unknown; not needed, pending, restored |
| harm / follow-up | observed, possible, confirmed, unknown; not missing equals no harm |
| review and restoration minutes | distinct work, by role |
| released and redeployed resource | actual use, no double count |
| approved access category | subgroup monitoring and small-cell protection |

No patient-identifiable data in public repository.

## Sign-off and stop rules

Clinical owner verifies indication rubric and exception route; statistician verifies comparator and estimands; patient representative verifies choice and reconsideration; service manager verifies restoration staffing; independent safety reviewer verifies adverse-event ascertainment; privacy lead verifies approved data flow. Record objections and review expiry. Failed safety gates cannot be offset by savings. If ground truth cannot be estimated credibly, remain research-only.

## References

[^hc-e537]: Meeker D, Linder JA, Fox CR et al. Effect of Behavioral Interventions on Inappropriate Antibiotic Prescribing Among Primary Care Practices: A Randomized Clinical Trial. JAMA. 2016;315:562–570. https://doi.org/10.1001/jama.2016.0275 [Source record E537](../../../evidence/SOURCES.md#e537).

[^hc-e538]: Linder JA, Meeker D, Fox CR et al. Effects of Behavioral Interventions on Inappropriate Antibiotic Prescribing in Primary Care 12 Months After Stopping Interventions. JAMA. 2017;318:1391–1392. https://doi.org/10.1001/jama.2017.11152 [Source record E538](../../../evidence/SOURCES.md#e538).

[^hc-e539]: Persell SD, Petito LC, Lee JY et al. Reducing Care Overuse in Older Patients Using Professional Norms and Accountability: A Cluster Randomized Controlled Trial. Ann Intern Med. 2024;177:324–334. https://doi.org/10.7326/M23-2183 [Source record E539](../../../evidence/SOURCES.md#e539).

[^hc-e540]: Correction: Reducing Care Overuse in Older Patients Using Professional Norms and Accountability. Ann Intern Med. 2024;177:692. https://doi.org/10.7326/L24-0117 [Source record E540](../../../evidence/SOURCES.md#e540).

[^hc-e542]: Effectiveness of different de-implementation strategies in primary care: systematic review and meta-analysis. BMJ Med. 2025;4:e001343. https://doi.org/10.1136/bmjmed-2025-001343 [Source record E542](../../../evidence/SOURCES.md#e542).
