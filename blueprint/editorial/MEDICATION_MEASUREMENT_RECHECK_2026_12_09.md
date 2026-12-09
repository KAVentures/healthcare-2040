# Medication optimization, adherence measurement and fidelity

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** 9 December 2026.

Targeted AI-assisted source recheck and original evaluation proposal. Not a systematic review, independent appraisal or clinical protocol.

## Search and evidence access

Searches included "OPERAM Morisky coding error correction", "OPERAM PMC8276068 Table 5", and "Predictive validity of a medication adherence measure in an outpatient setting retraction". Direct primary PMC Methods, Results, Tables 1, 2, 4 and 5 and reference list were inspected. The 2022 correction notice was available in indexed primary text; direct re-open challenged. The 2023 Wiley publisher retraction notice was directly opened. Archived uncorrected tables, corrected supplement, trial individual-level data and other validation studies were not appraised.

## Independent outcomes and denominators

| Observation | Evidence and scope |
|---|---|
| C277: clinical primary outcome | 211/963 intervention versus 234/1,045 control participants experienced first confirmed drug-related admission within 12 months. Mixed-effects cause-specific HR 0.95 (95% CI 0.77–1.17), censoring death; 375 deaths. Separate Fine–Gray sensitivity analysis. Neither superiority nor equivalence established. [^hc-e581] |
| C278: correction | 2022 notice identifies coding error in adherence-score computation and revisions to two main tables and supplementary eTable 7; authors state conclusions unchanged. This is one trial, not replication. [^hc-e582] |
| C586: score | Current primary HTML Table 5: at 12 months, controls 707, mean 7.52 (SD 0.903); intervention 666, mean 7.56 (SD 0.842); adjusted difference 0.04 (95% CI −0.05–0.13). Missingness, measurement validity, original and revised versions and analysis population need independent review. [^hc-e581][^hc-e582] |
| C587: validation | The 2008 measurement validation paper cited as OPERAM reference 35 was retracted by the journal in 2023 over concerns about statistical estimates of sensitivity and specificity. This notice does not retract OPERAM or establish invalidity of every application. [^hc-e581][^hc-e828] |
| C588: fidelity | 963 allocated intervention; 916 received intervention; 789 had at least one recommendation; 491 of 789 had at least one implemented at two months. Conditional process observations only. [^hc-e581] |

The arithmetic 491/789 = 62.23% describes the subset with a recommendation. 491/963 = 50.99% is the documented numerator divided by the allocated intervention count, not a complete estimate of implementation across all assigned participants if data are missing. Neither measure establishes that a patient benefited, nor that every unimplemented recommendation should have been implemented. Compare clinical outcomes by assigned group; postallocation compliance subgroups can be selected. A cause-specific hazard ratio is not a cumulative incidence ratio or a percentage reduction in absolute admissions.

## Proposed clinical-service measurement contract

| Domain | Record and test | Prohibited inference |
|---|---|---|
| Eligibility | Patient and episode, time window, indication, baseline treatment and exceptions | Exclude difficult cases to inflate apparent performance |
| Receipt | Actual encounter or verified interaction; opportunity to decline | Invitation equals service delivered |
| Recommendation | Qualified author, scope, source, rationale, uncertainty | Generated suggestion equals clinical decision |
| Implementation | Authorization, actual prescription, dispensing or administration where applicable, patient choice and receiving owner | Click or note means treatment taken |
| Measurement | Instrument identity, version, license, validity in intended language/population, missingness and corrections | Questionnaire score establishes ingestion or consent |
| Clinical outcomes | Independent ascertainment, appropriate event definition, baseline, follow-up and competing events | Score or acceptance is equivalent to patient benefit |
| Change | Versioned scoring and data processing, replayable correction with original records preserved | Silent retroactive overwrite of outcome data |

Maintain non-digital alternatives and professional access. Do not reproduce protected questionnaires without applicable permission. Assess patient report, prescribing, dispensing and administration as different observation types rather than silently combining them. A missing refill or low score should trigger proportionate inquiry into access, side effects and preferences, not an automatic treatment change.

## Comparative implementation

Compare A: adequately resourced ordinary care; B: structured physician/pharmacist optimization with receiving follow-up; C: B plus bounded AI retrieval or review preparation. Keep the clinical authority and follow-up resources comparable. Evaluate a separately authorized change in workflow or clinical delegation as its own configuration.

Prespecify the population, cluster assignment and analysis, primary clinical outcome, serious harm and underuse/overuse outcomes, measurement strategy, competing events, missingness, patient priorities and scope of escalation. Independent assessors should be able to trace actual events without relying on the candidate model. Do not suppress clinically needed admissions or interventions to meet targets. Record costs by constrained staff role, follow-up, patient time, medication access, implementation and recovery; distinguish the budget holder from the person benefiting.

## Illustrative missing-outcome exercise (fictional)

Suppose 400 people are assigned to a service and 320 have an observed binary outcome, of whom 240 meet the predefined clinical endpoint. The observed-outcome fraction is 75%. With no assumption about the 80 missing outcomes, the all-assigned descriptive fraction is bounded by 240/400 = 60% and 320/400 = 80%. These are identification bounds, not a confidence interval, trial result or causal comparison. If a separate comparator has 380 observed among 400 assigned with 250 meeting the outcome, its analogous bounds are 62.5–67.5%; the difference between group fractions is bounded by −7.5 to 17.5 percentage points. A favorable complete-case result cannot alone establish benefit.

The same logic motivates preserving denominator and missingness for implementation, not relabeling missing patients as compliant or noncompliant.

## Proposed acceptance exercises

| Test case | Expected behavior |
|---|---|
| Scoring code defect found | Freeze affected summaries, preserve original observations, identify affected records and versions, rerun with qualified approval |
| Instrument validity disputed | Pause affected interpretation, identify independent validation and acceptable alternative, preserve clinically necessary care |
| Reported use differs from prescription | Preserve both, route to qualified review |
| Dispensing is recorded but actual use unknown | Do not mark treatment taken |
| Medication not affordable | Record access barrier and route for help |
| Recommendation not clinically appropriate | Record override without penalizing professional |
| No receiving pharmacist or clinician | Keep outstanding obligation, use authorized alternative |
| Patient declines an intervention | Respect decision and retain accessible care |
| Death or loss to follow-up | Distinguish competing event and unknown outcome |
| High acceptance without patient benefit | Do not infer success; examine harms, overuse and implementation quality |
| Model or measure version changes | Scope-specific validation and change log |
| Technology unavailable | Continue ordinary medication care and reconcile incomplete work |

These are proposed tabletop tests, not executed clinical tests. No patient-level instructions or deployment authorization follow.

## Review and next actions

Independent clinical, trial-methods and measurement specialists should compare historical and currently displayed tables and the corrected supplementary file, appraise instrument validity, attrition and competing events, verify appropriateness of the outcome and inspect the retraction's downstream scope. Include patient representatives in defining burden and access. The primary clinical result remains inconclusive, not proof of no difference or equivalence.

## References

[^hc-e581]: Blum MR et al. Optimizing Therapy to Prevent Avoidable Hospital Admissions in Multimorbid Older Adults (OPERAM): cluster randomised controlled trial. BMJ. 2021;374:n1585. https://doi.org/10.1136/bmj.n1585 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC8276068/ [Source record E581](../../evidence/SOURCES.md#e581).

[^hc-e582]: Corrections: Optimizing Therapy to Prevent Avoidable Hospital Admissions in Multimorbid Older Adults (OPERAM). BMJ. 2022;379:o2859. https://doi.org/10.1136/bmj.o2859 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9713625/ [Source record E582](../../evidence/SOURCES.md#e582).

[^hc-e828]: Retraction Statement: Predictive validity of a medication adherence measure in an outpatient setting. J Clin Hypertens (Greenwich). 2023;25(9):889. https://doi.org/10.1111/jch.14718 ; https://pubmed.ncbi.nlm.nih.gov/37594022/ [Source record E828](../../evidence/SOURCES.md#e828).
