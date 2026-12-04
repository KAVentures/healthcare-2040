# Prospective medication continuity protocol

**Draft for independent clinical, statistical, privacy and patient review.** No medicine, dose, indication, discontinuation, taper, monitoring interval or prescribing decision is authorized by this document.

## Question and comparators

Does a source-linked, clinician-supervised medication workflow improve clinically appropriate treatment and independently verified patient outcomes compared with current care? Does adding AI-assisted extraction and review prioritization improve that workflow beyond a competent deterministic comparator? Selected trials demonstrate why changes to medication processes are not sufficient endpoints.[^hc-e580][^hc-e581][^hc-e583][^hc-e584][^hc-e585][^hc-e586]

A: current approved medication review, reconciliation and follow-up, including all mandated protections.
B: A plus structured source reconciliation, explicit indications and uncertainty, pharmacist/clinician review as appropriate, patient choice, named receiving responsibility and independent closure.
C: B plus versioned AI suggestions for evidence retrieval, contradictory-list detection, candidate review prioritization and plain-language draft communication. Human clinical authority is unchanged; C cannot autonomously initiate, stop, renew or alter treatment.

Compare B−A for basic reform and C−B for the incremental AI package. Equalize access, review resources, follow-up, clinical rubric and safety routes where feasible; measure differences otherwise. Do not withhold necessary care to preserve study assignment. Where independent approval precludes randomized clinical exposure, use shadow evaluation and state the causal limits.

## Eligibility and design

Choose one bounded pathway (e.g. inpatient to primary care) and define eligible episodes at entry, before medication changes or successful follow-up. Include patients with missing sources, no medication change, unaccepted transfer, non-digital access, language needs and declined optional research participation where appropriate to the authorized evaluation design. Record exclusions and reasons. Avoid conditioning on successful deprescribing or contact.

Randomize operationally separable services when appropriate. Map shared prescribing staff, pharmacy access, cross-service follow-up and common data sources. Prespecify clustering, repeated people, calendar and exposure time, crossovers, and model/version changes. Preserve assigned-arm analysis and separately report actual use and fidelity.

## Independent clinical reference

Create an approved indication and appropriateness rubric that recognizes justified initiation, continuation, review, change, cessation, temporary hold, and no action. Independently sample all eligible episodes including no suggestion and no change. Record source completeness, conflicting records, actual patient use, relevant clinical context, patient goals and uncertainty; do not define truth as agreement with an EHR list. Use qualified independent reviewers, masking where possible, a disagreement mechanism and separate clinical response to potential ongoing harm. A reviewer disagreement does not automatically label the clinician wrong. Do not infer patient harm from a potential discrepancy.

## Endpoints

| Domain | Proposed outcome | Denominator |
|---|---|---|
| primary safety | clinically material independently adjudicated adverse drug events, including withdrawal-related harm | all eligible patients within approved follow-up |
| treatment integrity | independently justified required treatment decisions and actions completed in time | all eligible independently adjudicated treatment opportunities |
| omission | necessary medication omitted or delayed | all independently identified indicated opportunities |
| overuse | unnecessary treatment continued or started | all independently identified inappropriate-treatment opportunities |
| incorrect change | inappropriate start/stop/change | all adjudicated opportunities, changes separately |
| follow-up | accepted responsibility and verified clinically appropriate completion | all changes requiring monitoring/follow-up |
| patient understanding | accessible communication and verified understanding where appropriate | all invited eligible patients |
| clinical outcomes | prespecified harm, symptoms, function, admissions and mortality separately | all eligible patients, fixed window |
| workload | clinician, pharmacy, patient, receiving and rework time | all assigned episodes and roles |
| equity | outcomes and missingness by approved subgroup | group denominators |
| unrelated care | independently sampled timely necessary work | all sampled unrelated tasks |

Medication counts, discrepancy counts, accepted suggestions and process completion are descriptive or secondary endpoints. They do not prove net clinical benefit. Predefine primary patient endpoint, clinically justified margins, adjudication, competing events, minimum information, multiplicity, sequential monitoring and rescue. A possible severe event triggers clinical escalation regardless of statistical significance.

## Analysis

Report absolute risks/counts and effect intervals; account for allocation unit, repeated patients, shared services and design weights. Analyze independently sampled flagged and unflagged cases. Report missing follow-up, refusal and legitimately changed indications separately. Use logical missing-outcome bounds plus appropriate sampling uncertainty, not missing-as-negative. Evaluate patient preferences and symptom/function outcomes separately from counts. Analyze intervention fidelity as descriptive unless causal methods and assumptions are prespecified. Do not infer noninferiority from nonsignificance. Report each component of clinical composites and adverse withdrawal events explicitly. Independent adjudication should distinguish actual harm from potential risk and treatment-mediated outcomes.

## Progression and recovery

Shadow output has no clinical influence. Assistive use requires approved clinical review, accessible patient communication, receiving capacity and compatible fallback. Any concern about necessary treatment omission, wrong identity, inaccessible source, unauthorized change, missing monitoring ownership or possible serious injury triggers approved clinical escalation and investigation. Pause affected scope when safety-critical dependencies are unreliable. Restore actual care and reconcile affected patients; never blindly replay old prescriptions or reverse changes without clinical review.

## Governance

Clinical owners approve intended use, pharmacist and receiving-service roles; patient partners approve communication and choice; independent clinicians adjudicate benefit and harm; statistician approves analysis; operational lead verifies capacity and recovery; privacy/security lead authorizes data. Document disagreements, rejected candidates, negative outcomes and review expiry. Publish aggregate approved results only. If C fails to add meaningful value over B, retain the simpler pathway.

## References

[^hc-e580]: McDonald EG et al. The MedSafer Study—Electronic Decision Support for Deprescribing in Hospitalized Older Adults: A Cluster Randomized Clinical Trial. JAMA Intern Med. 2022;182:265–273. https://doi.org/10.1001/jamainternmed.2021.7429 ; https://pubmed.ncbi.nlm.nih.gov/35040926/ [Source record E580](../../../evidence/SOURCES.md#e580).

[^hc-e581]: Blum MR et al. Optimizing Therapy to Prevent Avoidable Hospital Admissions in Multimorbid Older Adults (OPERAM): cluster randomised controlled trial. BMJ. 2021;374:n1585. https://doi.org/10.1136/bmj.n1585 ; https://pubmed.ncbi.nlm.nih.gov/34257088/ [Source record E581](../../../evidence/SOURCES.md#e581).

[^hc-e583]: O'Mahony D et al. Prevention of adverse drug reactions in hospitalized older patients with multi-morbidity and polypharmacy: the SENATOR randomized controlled clinical trial. Age Ageing. 2020;49:605–614. https://doi.org/10.1093/ageing/afaa072 ; https://pubmed.ncbi.nlm.nih.gov/32484850/ [Source record E583](../../../evidence/SOURCES.md#e583).

[^hc-e584]: Tamblyn R et al. Effect of an Electronic Medication Reconciliation Intervention on Adverse Drug Events: A Cluster Randomized Trial. JAMA Netw Open. 2019;2:e1910756. https://doi.org/10.1001/jamanetworkopen.2019.10756 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6755531/ [Source record E584](../../../evidence/SOURCES.md#e584).

[^hc-e585]: Effectiveness of a multicomponent pharmacist intervention at hospital discharge for drug-related problems: A cluster randomised cross-over trial. Br J Clin Pharmacol. 2020;86:2441–2454. https://doi.org/10.1111/bcp.14349 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC7688527/ [Source record E585](../../../evidence/SOURCES.md#e585).

[^hc-e586]: Kripalani S et al. Effect of a pharmacist intervention on clinically important medication errors after hospital discharge: a randomized trial. Ann Intern Med. 2012;157:1–10. https://doi.org/10.7326/0003-4819-157-1-201207030-00003 ; https://pubmed.ncbi.nlm.nih.gov/22751755/ [Source record E586](../../../evidence/SOURCES.md#e586).
