# Delirium prevention: outcome ascertainment and the last mile of clinical decision support

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

10 December 2026 | Targeted evidence extraction and original methodological synthesis. Not a systematic review, independently appraised recommendation or authorization for clinical use.

## Decision question

Can a clinical intelligence system add value to adequately resourced delirium prevention, rather than merely recognizing risk? Distinguish prevention of new delirium from detection and management of an existing episode, and distinguish postoperative, general-ward, critical-care and residential-care populations. The clinical service must remain available when the technology is unavailable.

Searches on 10 December 2026: "non pharmacological interventions preventing delirium hospitalised non ICU patients 2021"; "UNDERPIN ICU randomized trial multicomponent nursing intervention delirium"; "Artificial Intelligence-Driven Clinical Decision Support for Postoperative Delirium Prevention"; "NICE delirium prevention diagnosis management". Selected a directly relevant synthesis, conventional contrasting trial, recent AI randomized trial and national guideline; no exhaustive database search, duplicate screening, individual data or pooled original estimate. Indexed metadata/abstracts and the Cochrane public summary were checked; Scharp PubMed article abstract directly retrieved. Publisher full texts, supplements and dated trial protocols have not been independently reviewed. A failed direct open is not recorded as full-text access.

## What was measured

| Evidence | Intervention, population and endpoint | Interpretation |
|---|---|---|
| Burton et al., updated November 2021 Cochrane review [^hc-e847] | 14 randomized studies, 3,693 participants in the multicomponent non-drug versus usual-care analysis outside ICU; incident delirium RR 0.57 (95% CI 0.46–0.71); authors rated moderate certainty. | Supports a serious conventional comparator. Inpatient mortality remains uncertain (RR 1.17, 0.79–1.74; low certainty). Not an AI effect or guaranteed local effect. |
| Rood et al., UNDERPIN-ICU [^hc-e848] | Multicenter cluster-randomized nursing intervention; 28-day days alive without delirium or coma: reported mean difference −1.21 days (95% CI −2.84 to 0.42). | No demonstrated improvement on this outcome; intervention delivery increased only modestly. Not an equivalence test or contradiction of the non-ICU synthesis. |
| Scharp et al., October 2026 [^hc-e849] | Single-center pragmatic randomized trial of noninterruptive perioperative CDS in 7,294 people identified as cognitively impaired. Only 1,255 had documented postoperative assessments. Among those, 225/641 vs 201/614 had delirium; P=.37. | Neither efficacy nor ineffectiveness established for the randomized population. No statistically significant improvement in the reported 12 adherence outcomes. Outcome availability is a central implementation problem. |
| NICE CG103 [^hc-e850] | National guideline, updated 18 January 2023; risk assessment, tailored prevention and assessment of changes; setting-specific tools. | Normative source, not AI validation or universally binding regulation. Local guidance governs actual care. |

Cochrane July 2021 version (DOI ending pub2, PMID 34280303) and November version (pub3, PMID 34826144) are successive versions of the same review, not independent evidence. The latter is the cited version. Do not rank the ICU trial against the ward synthesis by their point estimates: the interventions, outcomes, populations and designs differ. Do not imply that a noninterruptive CDS trial tests an AI system acting autonomously or all possible AI-supported prevention.

## A missing-outcome stress test, not a reanalysis of patient data

The Scharp abstract reports 3,624 intervention and 3,670 control allocations; 641 and 614 assessed; 225 and 201 observed events. Assessment coverage is 17.69% and 16.73% respectively. Among assessed people, the unadjusted observed difference is approximately +2.37 percentage points. Neither assessed-population comparison nor a nonsignificant P value proves absence of a randomized-population effect. Missing assessment can depend on clinical severity, early discharge, death, service capacity or documentation; the abstract does not identify their joint distribution. [^hc-e849]

For illustration only, suppose a binary event by the horizon were meaningfully defined for every allocated patient, with no competing outcome requiring a different estimand. If qI and qC are the event proportions among unassessed people in each arm, the full-population risk difference is:

    RD(qI,qC) = (225 + 2983*qI)/3624 - (201 + 3056*qC)/3670

With each unknown proportion free in [0,1], arithmetic identification bounds are about −82.54 to +83.04 percentage points. These deliberately assumption-free extremes are not confidence intervals, realistic forecasts or estimates of the true clinical effect. They illustrate information loss; actual analysis must specify death, discharge, timing, repeat assessments and outcome definition. Even if coverage were identical, selection among assessed people could differ. Equal unobserved risks are an assumption, not a consequence of randomization. No imputed patient record is created here.

A local prospective study should predefine the population and observation window, secure a feasible common assessment schedule, document reasons for unavailable observations and report allocation-level coverage. A second analysis should examine the consequences of plausible nonrandom missingness with assumptions ratified before examining treatment effects. Distinguish measurement failure from genuine lack of benefit; neither authorizes deployment. Blinded outcome assessment where feasible and protected safety surveillance are preferable to reliance on alert logs.

## Implications for clinical intelligence

A promising architecture could join medication exposure, cognition history, mobility restrictions, clinically authorized observation schedules and nursing task capacity, with provenance and visible missing data. AI may suggest a tailored prevention task or retrieve relevant information; it must not be used to replace validated bedside assessment, automatically cancel observation, infer a diagnosis from a missing screen or authorize sedatives. A rule-based comparator with the same staffing, accessibility, assessment and response capacity is necessary to identify incremental benefit.

The implementation question is whether information changes completed care and clinically meaningful outcomes. A higher risk score, higher documentation rate or greater task completion is insufficient in isolation. Conversely, more measured delirium after improved surveillance does not by itself establish more true disease. Measure care and ascertainment separately.

## Review queue

1. Retrieve the Scharp protocol, registry history and full article; verify randomization unit, denominators, timing, preexisting delirium exclusions, missingness and outcome ascertainment, analysis population, adverse outcomes and disclosures.
2. Recover full Cochrane revision history and study-level risk of bias, overlaps, component definitions and contemporary comparator strength.
3. Review UNDERPIN-ICU recruitment, cluster analysis, intervention fidelity and outcome handling; do not use a ward risk ratio for ICU planning.
4. Appraise NICE recommendations against local guidance, service capacity, patient choice and legal requirements. Ask nursing, geriatric, perioperative, ICU, patient and methods reviewers to separately assess feasibility and harm.

## References

[^hc-e847]: Burton JK, Craig L, Yong SQ, et al. Non-pharmacological interventions for preventing delirium in hospitalised non-ICU patients. Cochrane Database Syst Rev. 2021;11:CD013307. https://doi.org/10.1002/14651858.CD013307.pub3 ; https://pubmed.ncbi.nlm.nih.gov/34826144/ . [Canonical E847](../../evidence/SOURCES.md#e847).

[^hc-e848]: Rood PJT, Zegers M, Ramnarain D, et al. The Impact of Nursing Delirium Preventive Interventions in the ICU: A Multicenter Cluster-randomized Controlled Clinical Trial. Am J Respir Crit Care Med. 2021;204(6):682–691. https://doi.org/10.1164/rccm.202101-0082OC ; https://pubmed.ncbi.nlm.nih.gov/34170798/ . [Canonical E848](../../evidence/SOURCES.md#e848).

[^hc-e849]: Scharp D, Meyers K, Nadkarni G, et al. Artificial Intelligence-Driven Clinical Decision Support for Postoperative Delirium Prevention: A Pragmatic Randomized Controlled Trial. Anesth Analg. Online 9 October 2026. https://doi.org/10.1213/ANE.0000000000008318 ; https://pubmed.ncbi.nlm.nih.gov/42854247/ . [Canonical E849](../../evidence/SOURCES.md#e849).

[^hc-e850]: National Institute for Health and Care Excellence. Delirium: prevention, diagnosis and management in hospital and long-term care. CG103. Published 2010; updated 18 January 2023. https://www.nice.org.uk/guidance/cg103/chapter/Recommendations . [Canonical E850](../../evidence/SOURCES.md#e850).
