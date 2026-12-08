# Epilepsy detection, response and treatment continuity

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

Proposed implementation design, 8 December 2026. Not individual medical advice or a clinical protocol. [Evidence review](../../research/evidence-reviews/2026-epilepsy-detection-and-response.md).

## 1. Service objective and explicit exclusions

Enable timely, appropriate specialist assessment, reliable treatment follow-up and optional, clinically bounded seizure monitoring. The detector is an adjunct for a defined event type and configuration. It does not diagnose a new episode, predict every seizure, independently change medication, guarantee safety at night, or determine eligibility for surgery. The guideline and validation studies address distinct parts of this pathway. [^hc-e787][^hc-e788][^hc-e789]

## 2. Compare the actual service alternatives

| Arm | Service | What is tested |
|---|---|---|
| A | Existing care, including available non-digital access | Current outcomes and missing obligations |
| B | Strengthened conventional coordination, accessible planned follow-up and specialist referral | Benefit of redesign without AI |
| C | B plus validated conventional seizure alerting for eligible consenting people | Added value of monitoring |
| D | B plus validated learned detector or AI-assisted coordination within separately authorized scope | Incremental value versus C or B, matched to actual function |

Do not label all wearable signal processing as AI. Use factorial or sequential comparisons if detector and coordination are introduced separately. Do not withhold established referral or treatment to create a comparator. Selected stable patients may have telephone follow-up as a conventional option, but the available randomized evidence does not establish equivalence across all patient groups. [^hc-e792]

## 3. Workflow and ownership

| Stage | Owner | Required state and exception |
|---|---|---|
| Intake | Epilepsy team | Verified diagnosis and target event type, goals, existing treatment, patient communication needs |
| Selection | Clinician and patient | Documented voluntary choice, suitability, alternatives, role and availability of responder; no compulsory family monitoring |
| Setup | Device support and clinician | Configuration/version, signal checks, power and connectivity, tested alert acknowledgement, accessible training |
| Detection | Validated device | Timestamp, signal provenance, uncertainty, technical availability; unknown periods not counted as negative events |
| Alert | Named response service or willing trained caregiver | Explicit acknowledgement; local fallback if no response; no assumed round-the-clock clinical monitoring |
| Event review | Qualified clinician | Adjudication where appropriate; distinguish self-report, detector and clinical findings; no automatic medication changes |
| Reassessment | Epilepsy team | Recurring events, side effects, medicine availability, patient goals and referral eligibility reviewed |
| Referral | Named specialist service | Receipt, appointment, completed assessment or reason and follow-up; treatment remains a shared clinical decision |
| Exit | Clinical owner | Supported discontinuation, alternative care, data access/retention and reconciliation of unresolved obligations |

The surgical evidence and referral consensus justify preserving an evaluation pathway for eligible patients, not automatic treatment selection. [^hc-e790][^hc-e791]

## 4. Technical contract

Use event identifiers, patient/device association, event type, timestamps and clock uncertainty, source, confidence or unavailability, device/model/configuration version, intended and observed wear windows, acknowledgement identity, response status, and correction history. Keep patient-reported events visible even when the algorithm disagrees. Restrict permission to the agreed function. Separate event classification from clinical escalation rules; a language model may not weaken clinical safety policy or execute medication orders. Document alert latency distribution including network and receiving delays, not only inference time.

At enrollment test loss of connectivity, device removal, inability to charge, wrong recipient, duplicate alert, inaccessible interface, clock drift and responder unavailable. At release, preserve original events and unresolved care obligations; test a manual pathway, change notification, rollback and device replacement. Local qualified owners must determine classification, privacy, consent/proxy authority, clinical accountability, incident reporting and applicable law before commissioning.

## 5. Evaluation, equity and safety gates

Prespecify eligibility, reference event definition, adjudication sample, intended monitoring exposure, false-alarm burden, subgroup precision, endpoint horizon and stopping rules. Measure conditional accuracy and intention-to-offer service outcomes separately. Include nonuse and missing observations; quantify possible unobserved events under explicit sensitivity analyses. Distinguish event-level clustering within people from participant-level outcomes.

Track response acknowledgement, actual response where observable, referral receipt and completion, time to assessment, seizure-related injury and acute care, patient function, caregiver workload, sleep, privacy and voluntary withdrawal. Do not infer death prevention from detection performance; mortality claims require suitable outcome evidence. The pediatric home study recorded caregiver strain improvement but not significant sleep or quality-of-life improvement, so measure these independently. [^hc-e789]

Gate progression: technical validation in intended configuration → supervised local usability and response testing → prospective comparative service evaluation → monitored scale only if separately approved. Define severity-specific thresholds with local clinical and patient representatives; no universal numeric threshold is proposed. A serious preventable missed escalation, unresolved identity error or absent receiving coverage triggers local incident review and suspension as required by the approved plan. Evaluate differential availability for rural patients, people living alone and families without spare caregiving capacity. Fund alternatives; a caregiver declining unpaid work must not lose access to ordinary care.

## 6. Illustrative capacity and cost worksheet

Synthetic assumptions, not study estimates: 200 consenting participants, 25 monitored nights per month per participant, 0.20 false alerts per monitored night, five minutes of responder work per false alert. This gives 5,000 nights, 1,000 false alerts and about 83.3 responder hours/month. At 0.50 false alerts/night the same calculation gives 2,500 alerts and 208.3 hours/month. If 10% of the 200 participants additionally need a 30-minute clinician review monthly, add 10 qualified clinical hours, not interchangeable with responder time. Actual events, overnight coverage, repeat alerts, urgent escalation, training and equipment support add demand; averages do not establish safe staffing.

Track cost by provider, payer, household and patient. Measure incremental device/support cost, response labor by role and shift, specialist access, downstream treatment, avoided or added acute visits, and household disruption. Estimate actual capacity for specialist assessment before expanding a referral-identification feature. Do not count alerts or theoretical saved visits as realized financial savings.

## 7. Proposed implementation sequence

| Period | Deliverable | Decision |
|---|---|---|
| First 30 days | Patient and caregiver co-design; baseline access and event burden; named clinical owner; existing referral bottlenecks | Select a bounded use case or improve non-AI care first |
| Days 31–60 | Data-flow and device review; accessible alternatives; simulated exception drills; matched comparator definition | No live alerts without tested receiving coverage |
| Days 61–100 | Limited voluntary supervised pilot if locally approved; daily reconciliation of unresolved failures; independently specified outcome plan | Continue, revise or stop according to gates |
| Next 6–12 months | Comparative evaluation, workload and equity report, adverse-event review and independent appraisal | Expand only the configuration and population supported |
| 2040 scenario | Reliable interoperability, accessible specialist networks, evidence-updated decision assistance and opt-in monitoring | Conditional future goal, not a forecast |

## References

[^hc-e787]: Beniczky S, Wiebe S, Jeppesen J, et al. Automated seizure detection using wearable devices: A clinical practice guideline of the International League Against Epilepsy and the International Federation of Clinical Neurophysiology. Epilepsia. 2021;62:632–646. https://doi.org/10.1111/epi.16818 [Canonical E787](../../evidence/SOURCES.md#e787). Publisher HTML abstract, bibliographic metadata and conflicts checked 2026-12-08. Conditional recommendations for validated devices in selected convulsive-seizure contexts; uncertainty about clinical outcomes. Simultaneous Clinical Neurophysiology publication is not independent evidence.

[^hc-e788]: Spahr A, Bernini A, Ducouret P, et al. Deep learning–based detection of generalized convulsive seizures using a wrist-worn accelerometer. Epilepsia. 2025;66(Suppl 3):53–63. https://doi.org/10.1111/epi.18406 [Canonical E788](../../evidence/SOURCES.md#e788). Primary publisher HTML abstract, methods and disclosures checked 2026-12-08. Multicenter EMU validation of locked accelerometer model; test set separate from training, not a home intervention or outcome trial. Authors declared no conflicts.

[^hc-e789]: van Westrhenen A, Lazeron RHC, van Dijk JP, Leijten FSS, Thijs RD, the Dutch TeleEpilepsy Consortium. Multimodal nocturnal seizure detection in children with epilepsy: A prospective, multicenter, long-term, in-home trial. Epilepsia. 2023;64:2137–2152. https://doi.org/10.1111/epi.17654 ; https://pubmed.ncbi.nlm.nih.gov/37195144/ [Canonical E789](../../evidence/SOURCES.md#e789). Primary publisher HTML abstract, methods and disclosures checked 2026-12-08. PROMISE, NCT03909984; sequential baseline/intervention, selected children with frequent nocturnal seizures. Device and population specific; caregiver endpoints nonrandomized; not a mortality trial.

[^hc-e790]: Engel J Jr, McDermott MP, Wiebe S, et al. Early surgical therapy for drug-resistant temporal lobe epilepsy: a randomized trial. JAMA. 2012;307(9):922–930. https://doi.org/10.1001/jama.2012.220 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC4821633/ [Canonical E790](../../evidence/SOURCES.md#e790). Primary PMC author manuscript and indexed PubMed abstract checked 2026-12-08. ERSET: small selected randomized trial, crossovers, cognitive trade-offs; no AI intervention or universal surgical indication.

[^hc-e791]: Jehi L, Jette N, Kwon CS, et al. Timing of referral to evaluate for epilepsy surgery: Expert Consensus Recommendations from the Surgical Therapies Commission of the International League Against Epilepsy. Epilepsia. 2022. https://doi.org/10.1111/epi.17350 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9562030/ [Canonical E791](../../evidence/SOURCES.md#e791). Primary PMC HTML abstract, discussion and Table 3 checked 2026-12-08. Delphi expert consensus on evaluation referral, not an outcome trial or decision to perform surgery. Preserve age, management and contextual qualifications.

[^hc-e792]: Bahrani K, Singh MB, Bhatia R, et al. Telephonic review for outpatients with epilepsy-A prospective randomized, parallel group study. Seizure. 2017;53:55–61. https://doi.org/10.1016/j.seizure.2017.11.003 ; https://pubmed.ncbi.nlm.nih.gov/29127858/ [Canonical E792](../../evidence/SOURCES.md#e792). Primary PubMed abstract and bibliographic metadata checked 2026-12-08. Selected stable patients, 465 randomized and 429 analyzed. No significant difference is not equivalence; full text, missingness and endpoint precision pending. Linked published comment PMID 29880192 not appraised.
