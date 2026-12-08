# Epilepsy: detection, response and access to effective treatment

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Targeted evidence extraction and design synthesis, not a systematic review, independent appraisal or clinical guideline. Companion: [implementation guide](../../implementation/workforce/EPILEPSY_DETECTION_AND_RESPONSE.md). Claims C512–C518; sources E787–E792.

## Question and method

Can AI-supported seizure detection, communication and coordination improve a complete epilepsy care pathway beyond effective conventional alternatives? Targeted web searches covered wearable detection, home validation, clinical guidance, specialist surgery referral and randomized telephone follow-up. Primary publisher HTML, PMC author manuscripts and PubMed abstracts were inspected as accessible. This selection is purposive and not exhaustive; no database deduplication, registered review protocol, independent screening, formal risk-of-bias assessment or meta-analysis was performed. Access is recorded in each source note.

## Evidence map

| Question | Evidence | Transfer limit |
|---|---|---|
| Which detection task? | A 2021 international guideline supports carefully selected use for convulsive events with a response pathway, conditionally; clinical utility remained uncertain. C512. [^hc-e787] | Not authority for all seizure types, devices or settings. |
| Can a learned detector recognize events? | Locked accelerometer model tested in eight epilepsy monitoring units: 347 held-out patients, 49 target events, 96% sensitivity (95% CI 90–100%), fewer than one false alarm per eight days and median delay 26 seconds. C513. [^hc-e788] | Event-level detection under observed monitoring; no home or patient outcome trial. |
| What changes at home? | PROMISE enrolled 53 children; 19 had no target episode during observation. Among event-bearing participants, median individual sensitivity was 100%, spanning 46–100%; median false alarm rate 0.04/hour. C514. [^hc-e789] | Frequent nocturnal events, limited ages and specific device; median individual result cannot be pooled or generalized. |
| Does the family benefit? | PROMISE reported a lower strain score but no significant change in sleep or quality of life. C515. [^hc-e789] | Before/after comparison, not randomized; same trial as previous row. |
| What treatment matters? | ERSET: 11/15 assigned early surgery versus 0/23 continued medication were free of disabling seizures during year two. C516. [^hc-e790] | Selected mesial temporal lobe epilepsy surgical candidates, small trial and cognitive trade-offs. |
| Who should be evaluated? | International expert consensus supports timely consideration of surgical evaluation once drug resistance is established, with explicit qualifications. C517. [^hc-e791] | Consensus, not effectiveness trial; referral is not surgery. |
| What is the active comparator? | Stable outpatient telephone review: 465 randomized, 429 analyzed, no significant difference in breakthrough seizure measures. C518. [^hc-e792] | Abstract only; no noninferiority established. |

## Separate measurement units

An event detection sensitivity denominator is adjudicated target seizures during observable exposure, not all patients, all seizures or all days. Person-level medians describe distribution across participants with events; people with no event still contribute exposure and burden measures. False alarms should be reported per usable and intended monitoring time, together with nonwear, device loss, communications failure, latency and clustering. Do not rank devices from the hospital model and pediatric home trial: different event taxonomy, reference, populations, hardware and time denominators. [^hc-e788][^hc-e789]

A device that identifies movement compatible with a convulsion has not diagnosed epilepsy. Detection following onset differs from forecasting before onset. Neither study establishes a reduction in sudden unexpected death in epilepsy (SUDEP), injury or emergency attendance. A response-capable person, timely access, agreed rescue plan and treatment review are separate intervention components to evaluate.

## Evidence on care rather than the sensor

The surgical trial demonstrates why the comparison cannot be a new detector versus an unchanged underperforming pathway. A service that accelerates access to appropriate assessment and effective treatment may matter more than a small improvement in detector performance. ERSET also recorded treatment crossover and concerns about cognitive effects; no software should select surgery from medication counts alone. [^hc-e790] The consensus statement supports referral for assessment, with qualifications, rather than a blanket mandate for surgery; a person can decline evaluation or treatment. [^hc-e791]

Telephone follow-up is a credible conventional comparison in selected stable patients, not proof that remote care is universally equivalent. Full trial tables and handling of losses to follow-up must be recovered before numerical equivalence claims; the PubMed entry links a subsequent comment whose arguments were not retrieved. [^hc-e792]

## Proposed causal chain and estimands

1. **Detection**: eligible event recognition, time from onset, false alerts and exposure completeness.
2. **Response**: acknowledgement and appropriate response under an existing individualized plan; failed alerts and lack of an available responder are explicit outcomes.
3. **Treatment continuity**: completed review of recurring events, adverse effects and medication access; completed referral evaluation and informed choice where indicated.
4. **Patient benefit**: injuries, seizure-related acute care, function, patient-defined goals, caregiver strain and sleep, and serious harms, with prespecified follow-up and uncertainty.
5. **Distribution**: access by geography, age, disability, language, device eligibility and ability to obtain help; respect consent and refusal.

Separate the effect of improved conventional care from any incremental AI. Use a prospective comparator with equivalent staffing, device support and referral capacity. A stepped introduction is an option if randomized comparison is impractical, but time trends, selection and changing treatment availability need analysis. Do not compare only device wearers or only successfully transmitted alarms. Outcomes of patients who decline monitoring remain relevant to service access.

## Outstanding appraisal

Recover full trial report and subsequent comment for E792; appraise randomization, attrition and precision. Assess E787's evidence tables and later guideline updates, conflicts and publication overlap; avoid counting its simultaneous publication twice. For E788, verify threshold selection, event classification, confidence interval method and external home validation. For E789, verify event and participant-level tables, missing footage, caregiver questionnaire completeness and exclusion changes (including the initial skin pigmentation exclusion), and assess regression to the mean and multiple endpoints. For E790, examine early stopping, crossover, treatment assignment, cognitive outcomes and eligibility. E791 is expert consensus, not direct comparative clinical outcome evidence. None is independently appraised here.

## References

[^hc-e787]: Beniczky S, Wiebe S, Jeppesen J, et al. Automated seizure detection using wearable devices: A clinical practice guideline of the International League Against Epilepsy and the International Federation of Clinical Neurophysiology. Epilepsia. 2021;62:632–646. https://doi.org/10.1111/epi.16818 [Canonical E787](../../evidence/SOURCES.md#e787). Publisher HTML abstract, bibliographic metadata and conflicts checked 2026-12-08. Conditional recommendations for validated devices in selected convulsive-seizure contexts; uncertainty about clinical outcomes. Simultaneous Clinical Neurophysiology publication is not independent evidence.

[^hc-e788]: Spahr A, Bernini A, Ducouret P, et al. Deep learning–based detection of generalized convulsive seizures using a wrist-worn accelerometer. Epilepsia. 2025;66(Suppl 3):53–63. https://doi.org/10.1111/epi.18406 [Canonical E788](../../evidence/SOURCES.md#e788). Primary publisher HTML abstract, methods and disclosures checked 2026-12-08. Multicenter EMU validation of locked accelerometer model; test set separate from training, not a home intervention or outcome trial. Authors declared no conflicts.

[^hc-e789]: van Westrhenen A, Lazeron RHC, van Dijk JP, Leijten FSS, Thijs RD, the Dutch TeleEpilepsy Consortium. Multimodal nocturnal seizure detection in children with epilepsy: A prospective, multicenter, long-term, in-home trial. Epilepsia. 2023;64:2137–2152. https://doi.org/10.1111/epi.17654 ; https://pubmed.ncbi.nlm.nih.gov/37195144/ [Canonical E789](../../evidence/SOURCES.md#e789). Primary publisher HTML abstract, methods and disclosures checked 2026-12-08. PROMISE, NCT03909984; sequential baseline/intervention, selected children with frequent nocturnal seizures. Device and population specific; caregiver endpoints nonrandomized; not a mortality trial.

[^hc-e790]: Engel J Jr, McDermott MP, Wiebe S, et al. Early surgical therapy for drug-resistant temporal lobe epilepsy: a randomized trial. JAMA. 2012;307(9):922–930. https://doi.org/10.1001/jama.2012.220 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC4821633/ [Canonical E790](../../evidence/SOURCES.md#e790). Primary PMC author manuscript and indexed PubMed abstract checked 2026-12-08. ERSET: small selected randomized trial, crossovers, cognitive trade-offs; no AI intervention or universal surgical indication.

[^hc-e791]: Jehi L, Jette N, Kwon CS, et al. Timing of referral to evaluate for epilepsy surgery: Expert Consensus Recommendations from the Surgical Therapies Commission of the International League Against Epilepsy. Epilepsia. 2022. https://doi.org/10.1111/epi.17350 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9562030/ [Canonical E791](../../evidence/SOURCES.md#e791). Primary PMC HTML abstract, discussion and Table 3 checked 2026-12-08. Delphi expert consensus on evaluation referral, not an outcome trial or decision to perform surgery. Preserve age, management and contextual qualifications.

[^hc-e792]: Bahrani K, Singh MB, Bhatia R, et al. Telephonic review for outpatients with epilepsy-A prospective randomized, parallel group study. Seizure. 2017;53:55–61. https://doi.org/10.1016/j.seizure.2017.11.003 ; https://pubmed.ncbi.nlm.nih.gov/29127858/ [Canonical E792](../../evidence/SOURCES.md#e792). Primary PubMed abstract and bibliographic metadata checked 2026-12-08. Selected stable patients, 465 randomized and 429 analyzed. No significant difference is not equivalence; full text, missingness and endpoint precision pending. Linked published comment PMID 29880192 not appraised.
