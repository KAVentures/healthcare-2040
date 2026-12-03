# Targeted primary-source recheck: information transfer, responsibility and patient outcomes

Date: 4 December 2026. Searches: I-PASS medical-error multicentre implementation; randomized structured ward handoff and clinical endpoints; randomized anesthesia handover; OR-to-ICU checklist; LLM-generated emergency handoff note clinical assessment; randomized patient-oriented LLM discharge summaries. Search via web-indexed primary records, direct publisher and PubMed pages where accessible. Included selected directly relevant comparative empirical reports spanning conventional and AI-supported pathways; excluded purely promotional claims, simulations as empirical evidence, and sources whose identity or denominator could not be established. This is a targeted evidence increment, not a systematic review. No database-complete search, exhaustive screening, independent appraisal or pooled analysis.

| Claim | Design | Finding | Limitation |
|---|---|---|---|
| C250 | prospective before-after intervention | Across 10,740 pediatric inpatient admissions in nine hospitals, medical-error rates were 24.5 before and 18.8 after the handoff bundle per 100 admissions; preventable adverse-event rates were 4.7 and 3.3 per 100 admissions, respectively (both P<0.001).[^hc-e554] | Nonrandomized, bundled intervention; secular change and multiple events per admission; no causal model-specific effect. |
| C251 | prospective before-after intervention | The same study reported no significant difference in oral handoff duration (2.4 vs 2.5 minutes per patient, P=0.55), and significant medical-error reductions at six of nine sites.[^hc-e554] | Same study family as C250, no independent replication; nonsignificance is not equivalence. |
| C252 | cluster randomized trial | In an 18-team cluster randomized trial, handoffs increased from 46.86 to 62.90 per 1,000 person-nights (P=0.002), and resource utilization increased from 17.57 to 26.35 per 1,000 person-days (P=0.01).[^hc-e555] | Primary outcome powered for handoff frequency, not rare clinical outcomes; resource utilization does not distinguish necessary and unnecessary. |
| C253 | cluster randomized trial | Medical-error proportions were 4.8% and 4.1%, without a significant difference; charts were available for 446 of 473 handed-off patients. No significant differences were detected in escalation or in-hospital mortality.[^hc-e555] | Medical-error review conditioned on being handed off, a postallocation event; low event count, incomplete chart availability, possible contamination and late registration. |
| C254 | parallel randomized trial | The 30-day composite of death, readmission or serious postoperative complication occurred in 268/891 handover patients and 284/881 no-handover patients, with reported absolute risk difference −2.5 percentage points (95% CI −6.8 to 1.9).[^hc-e556] | 1,772 completed; most ASA 3; no structured protocol at sites; trial tests presence of handover, not AI or handoff quality. No equivalence conclusion. |
| C255 | retrospective record cohort | A 1,600-record ED-to-inpatient note study reported higher automated ROUGE-2 (0.322 vs 0.088), BERT precision (0.859 vs 0.796), and SCALE (0.691 vs 0.456) for generated versus physician-written notes.[^hc-e557] | Metrics are not clinical safety, receiver comprehension or patient outcome; source data may omit clinician knowledge. |
| C256 | retrospective clinical annotation | For 50 matched note pairs scored by three physicians, mean usefulness was 4.04 versus 4.36 and mean potential safety was 4.06 versus 4.50 on five-point scales for generated versus clinician notes. The study reported no identified critical risk among generated summaries.[^hc-e557] | Three ratings per note, not 150 independent patients; potential rather than realized harm; industry equity/patent disclosure; no equivalence or prospective benefit. |
| C257 | single-centre single-blind randomized trial | In a 128-person randomized study, physician-reviewed GPT-4o discharge summaries improved discharge-time PAM-13 score versus standard summaries: Hodges–Lehmann median difference 9.6 points (95% CI 4.3–15.1; P=0.0009).[^hc-e558] | Indexed primary abstracts only; activation not comprehension, adherence, readmission or health outcome; no isolated unreviewed AI effect. |
| C258 | randomized trial | In 121 randomized OR-to-ICU handovers, median proportion of required information items transmitted was 87.1% with checklist and 75.0% with nonstandardized handover (P<0.01).[^hc-e559] | Information transmission, not receiver understanding, action or patient outcome; interval label in indexed abstract unclear. |

## Distinct interventions and counterevidence

The I-PASS before-after comparison measured actively surveilled medical errors and preventable adverse events, not just documentation. It cannot isolate the effect of a mnemonic, education, a digital tool or AI, and the site-level findings varied.[^hc-e554] The ward randomized trial improved handoff frequency but did not show a significant improvement in patient safety; its medical-error assessment was based on the subset actually handed off, whose membership could be affected by assignment.[^hc-e555] This makes an all-opportunity denominator central to the proposed study. The anesthesia trial compared handover with continuity during extended surgery, not structured versus unstructured handover; its interval does not establish equivalence or justify avoiding relief for fatigued clinicians.[^hc-e556]

The note-generation study's automated results and clinician judgments diverged. The manual sample consists of 50 matched note pairs, each assessed by three clinicians, not 150 independent patient encounters. Its identified risks were assessed by reviewers rather than measured as injuries. Abstract and main text give slightly different rounding for LLM usefulness SD (0.86 versus 0.85); Table 3 gives 0.86, and the ledger preserves means only. A disclosed equity interest and patent require independent replication.[^hc-e557]

The discharge-summary trial used clinician review; the measured difference in patient activation at discharge cannot establish independent comprehension, behavior, clinical benefit, or safety of unsupervised generation. Full-text access was unavailable.[^hc-e558] The checklist study measured transmission of required items; the indexed abstract's inconsistent percentile label is not silently repaired. The medians are retained without a guessed interval.[^hc-e559]

## Outcome hierarchy

| Source | Primary or reported observation | What it cannot establish alone |
|---|---|---|
| E554 | Error and preventable-event rates, before/after | Causal effect of one component |
| E555 | Handoff frequency; resource use and clinical secondary endpoints | Benefit for all eligible patients from selected handed-off error assessment |
| E556 | 30-day composite, handover vs no handover | Equivalence, standardized tool performance |
| E557 | Automated scores and clinician ratings | Actual care outcomes, independent receiver understanding |
| E558 | Patient activation score | Adherence, readmission or unsupervised AI safety |
| E559 | Required items communicated | Correct interpretation and completed actions |

## Review queue

1. Retrieve full articles, protocols and supplements for E554, E558 and E559; confirm author metadata for E559 and exact interval notation.
2. Independently appraise risk of bias, outcome definitions, comparator fidelity, missingness and outcome-specific certainty. For E555, analyze implications of postallocation selection, delayed registration, shared staff and low event count.
3. For E556, reconcile randomized and analyzed denominators and deviations, inspect prespecified analysis and subgroup uncertainty; do not infer equivalence.
4. For E557, inspect sample selection, rater blinding, interrater agreement, automated reference construction, clinical risk grading and disclosed commercial interests.
5. For E558, verify analysis population, missing scores, masking, summary review, trial registration and harms. Distinguish activation from comprehension and follow-up.
6. Seek prospective comparisons of AI-assisted handoff against optimized structured non-AI processes with independent outcome ascertainment. Map trial families and related reports before synthesis. Record unfavorable and null findings.

No statement here authorizes clinical deployment.

## References

[^hc-e554]: Starmer AJ et al. Changes in Medical Errors after Implementation of a Handoff Program. N Engl J Med. 2014;371:1803–1812. https://doi.org/10.1056/NEJMsa1405556 ; https://pubmed.ncbi.nlm.nih.gov/25372088/ [Source record E554](../../../evidence/SOURCES.md#e554).

[^hc-e555]: Tam P, Nijjar AP, Fok M et al. Structured patient handoff on an internal medicine ward: A cluster randomized control trial. PLoS One. 2018;13:e0195216. https://doi.org/10.1371/journal.pone.0195216 [Source record E555](../../../evidence/SOURCES.md#e555).

[^hc-e556]: Meersch M, Weiss R, Küllmar M et al. Effect of Intraoperative Handovers of Anesthesia Care on Mortality, Readmission, or Postoperative Complications Among Adults: The HandiCAP Randomized Clinical Trial. JAMA. 2022;327:2403–2412. https://doi.org/10.1001/jama.2022.9451 ; https://pubmed.ncbi.nlm.nih.gov/35665794/ [Source record E556](../../../evidence/SOURCES.md#e556).

[^hc-e557]: Hartman V, Zhang X, Poddar R et al. Developing and Evaluating Large Language Model–Generated Emergency Medicine Handoff Notes. JAMA Netw Open. 2024;7:e2448723. https://doi.org/10.1001/jamanetworkopen.2024.48723 ; https://pubmed.ncbi.nlm.nih.gov/39625719/ [Source record E557](../../../evidence/SOURCES.md#e557).

[^hc-e558]: Rust P, Frings J, Meister S, Schulte FC, Prinz C, Fehring L. Effects of large language model-generated, patient-oriented discharge summaries on patient activation: a single-centre, single-blind, randomised controlled trial in Germany. Lancet Digit Health. 2026;8:100991. https://doi.org/10.1016/j.landig.2026.100991 ; https://pubmed.ncbi.nlm.nih.gov/42150962/ [Source record E558](../../../evidence/SOURCES.md#e558).

[^hc-e559]: The effect of a checklist on the quality of patient handover from the operating room to the intensive care unit: A randomized controlled trial. J Crit Care. 2016;32:170–174. https://doi.org/10.1016/j.jcrc.2015.12.016 ; https://pubmed.ncbi.nlm.nih.gov/26818630/ [Source record E559](../../../evidence/SOURCES.md#e559).
