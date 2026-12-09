# Atrial fibrillation: accountable treatment selection and longitudinal reassessment

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026 | Proposed service and research architecture. Not clinical guidance, a prescribing algorithm, or deployment authorization. Qualified local clinicians must select applicable current guidance, treatment criteria, response times and clinical decisions. No medication dose, scoring threshold or patient-specific recommendation is supplied.

## 1. Clinical opportunity and the counterfactual

Detection, confirmation, eligibility, patient preference, prescription, actual receipt and clinical outcome are separate events. The [cardiovascular detection guide](CARDIOVASCULAR_DETECTION_AND_RESPONSE.md) describes the detection-to-response boundary; this module extends it through treatment selection, protected non-treatment and re-evaluation.

Conventional decision support provides an active comparator. In Swedish primary care, a historical EHR alert increased guideline adherence modestly, without a significant difference in a secondary thromboembolic outcome.[^hc-e751] A subsequent systematic review did not establish a pooled prescribing benefit and contains an unresolved discrepancy between the Results and Table 3; its rare clinical events have very low author-rated certainty.[^hc-e752] A distinct medication trial in selected low-risk adults was stopped for futility, illustrating that treatment expansion into a new population cannot be justified by detecting more signals alone.[^hc-e753][^hc-e754] See [source extraction and critical appraisal](../../research/evidence-reviews/2026-af-treatment-selection.md).

Screening is a separate commissioning decision. STROKESTOP, GUARD-AF and STROKESTOP II used different conventional invitation/monitoring approaches and did not establish a common stroke-prevention effect. C609–C611 preserve the distinct endpoints, recruitment and participation limitations. [^hc-e838][^hc-e839][^hc-e840] Use the [comparative screening protocol](../../research/evidence-reviews/2026-af-screening-comparators.md) before choosing an upstream acquisition strategy.

AMALFI and overlapping 2025/2026 reviews reinforce the need to distinguish randomized participants from invitees, diagnostic yield from patient outcomes and noninvasive screening from implantable monitoring. [^hc-e841][^hc-e842][^hc-e843] The comparative screening protocol includes economic sensitivity rather than a fixed benefit per additional diagnosis.

The proposal is to improve the quality and timeliness of individualized assessment, not to maximize prescriptions. Stronger medical AI may eventually reduce avoidable omission, unnecessary intervention and administrative work, but those improvements are hypotheses until compared with an adequately resourced service.

## 2. State and authority model

| Stage | Required evidence | Authority and owner | Invalid transition |
|---|---|---|---|
| Signal received | Source/device, patient link, timestamp, acquisition quality | Triage function | Signal becomes confirmed diagnosis automatically |
| Diagnostic assessment | Traceable original evidence, prior context and qualified interpretation | Clinician with appropriate competence | Model narrative replaces original evidence |
| Eligibility assessment | Current approved guidance version, verified relevant clinical information, missingness and documented exceptions | Responsible clinician | Historical trial rule used as present treatment policy |
| Choice | Understandable discussion, alternatives, patient priorities and uncertainty | Patient and responsible clinician | Informed refusal labeled failure or noncompliance |
| Authorized decision | Explicit decision, source, accountable professional, effective time | Authorized clinical function | Generated recommendation executed by default |
| Delivery | Verified prescription where applicable, actual access/receipt, support and follow-up | Receiving clinical/pharmacy service | Prescription count treated as exposure |
| Reassessment | New clinical context, changed preferences, follow-up owner and due date | Named accountable team | Previous decision assumed permanently correct |
| Outcome and learning | Adjudicated events, ascertainment coverage, burden and patient feedback | Independent evaluation function | Missing outcome treated as no event |

Maintain a non-treatment decision as a valid state when clinically appropriate. Distinguish patient deferral, documented ineligibility, unresolved information, clinician decision, unavailable service and inability to reach the patient. Never merge them into a single negative outcome. A patient can change their mind; a clinician can update a decision when the facts change. The record retains the old decision, version and reason.

## 3. Data architecture

The proposed event stream uses independently authorized access to clinical context, original rhythm evidence, patient reports, applicable reference version and medication records. Each datum carries patient and episode binding, source, author or device, observation time, receipt time, unit or terminology, and quality. Separate observations, derived interpretations, clinical decisions and fulfillment. Store decision-time snapshots rather than silently reevaluating historical decisions against a new model.

A bounded assistant can organize source-backed information, retrieve the locally approved reference, highlight conflicting or stale data and prepare a review task. It cannot infer consent, create a diagnosis or execute a medication change solely from generated text. An advanced system may be evaluated for more delegated functions only under its own intended use, action permission, prospective safety evaluation, documented accountability and rollback plan.

### Proposed decision record

- Case and identity linkage; source record and verification status.
- Applicable reference identifier, jurisdiction, effective version and provenance.
- Assessment completeness; unknown and conflicting values; excluded use cases.
- Clinical options and trade-offs, uncertainty and patient preferences.
- Decision, authorization, reason, responsible professional and timestamp.
- Actual delivery or documented reason for non-delivery.
- Reassessment trigger, named owner, communication channel and handover confirmation.
- System version, human edits, incident links and audit coverage.

No model output may turn an unknown value into a negative finding. If source systems disagree, preserve the conflict and resolve it through the authorized clinical pathway. Clinical details stay within permitted systems; only synthetic cases belong in this public repository.

## 4. Comparative research design

Separate these populations rather than pooling them: people with established clinical AF; people with unconfirmed device signals; people with confirmed findings but differing clinical circumstances; and those with a prior decision whose circumstances change. Local professionals define precise eligibility and exclusions before protocol registration. Existing necessary care is never withheld to create a comparator.

| Arm | Proposed service | Question |
|---|---|---|
| A | Best feasible conventional service: structured assessment, qualified decision, patient communication and follow-up | Baseline performance |
| B | A plus conventional deterministic decision-support worklist and routing | Incremental benefit of conventional support |
| C | B plus bounded, versioned AI contextual assistance | Incremental effect of AI over credible CDS |
| D | Later separately authorized delegated task, only if justified | Task-specific effect, not blanket autonomy |

For a shared worklist, consider cluster assignment or a carefully designed staged rollout. Prespecify the estimand and allocation unit, cluster-adjusted analysis, follow-up, outcome ascertainment, clinical thresholds set by specialists, patient-reported measures, adverse-event surveillance, missingness and subgroup evaluation. Analysts assessing outcomes should be independent of intervention operation where feasible. Preserve intention-to-treat and actual exposure as different analyses.

A primary decision-quality endpoint could be adjudicated appropriate care conditional on the verified clinical state and patient preference, using an independent reviewer protocol that allows disagreement and indeterminate cases. A separate patient-important endpoint could measure clinically adjudicated events over a justified horizon. Do not create a composite with heterogeneous outcomes without reporting components and rationale. Safety signals require evaluation even if the primary endpoint improves.

### Measurement contract

| Measure | Denominator | Interpretation boundary |
|---|---|---|
| Verified assessment completion | All eligible cases in a predeclared cohort | Includes unreachable and unreviewable cases separately |
| Correctly routed unconfirmed signals | All incoming eligible signals | Not diagnosis or treatment |
| Decision appropriateness | Independently assessable decisions plus explicit unassessable fraction | Includes clinically appropriate non-treatment |
| Informed choice | All eligible deliberations, with missing patient response visible | Not simple consent or acceptance rate |
| Delivery and follow-up | All independently identified obligations | Prescriptions and scheduled appointments alone insufficient |
| Clinical benefits and harms | Randomized or eligible population with defined time at risk | Preserve absolute risks, person-time, components and uncertainty |
| Workload | Staff hours by role per eligible patient-month | Include review, rework, counseling, pharmacy and audit |
| Distribution | All eligible patients by predeclared access and clinical strata | Report missing subgroup data rather than excluding them |

## 5. Economics and organizational design

Compare actual intervention costs, avoidable cash expenditure, released clinical time, capacity consumed, clinical outcomes and patient time separately. The following is an illustrative decision-accounting identity, not a cost estimate:

Incremental net resource use = acquisition + integration + monitoring + clinical review + patient support + evaluation + incident response + exit preparation − measured avoidable resource use.

Use local unit costs and observation windows. Avoid valuing a nominally saved staff minute as cash unless the budget holder can actually remove an expenditure. Do not count increased prescribing as benefit independent of appropriateness, delivery or outcomes. Estimate the impact on receiving services and access for non-enrolled patients. A bounded expansion must include a funded contingency and a competent owner for every unresolved task.

## 6. First 100 days

| Period | Work | Evidence gate |
|---|---|---|
| Days 1–30 | Map existing decision pathway, patient choices, access barriers, source availability, work allocation and actual baseline outcomes | Approved local care comparator, responsible owners and legal/clinical review scope |
| Days 31–60 | Validate patient identity and evidence provenance; test stale and contradictory context, human fallback and patient communication using synthetic records | No unsafe automatic treatment transitions; verified receiving team and rollback |
| Days 61–100 | If authorized, begin bounded prospective workflow evaluation and measure appropriateness, burden and harms | Independent monitoring and ability to stop affected functionality without disrupting care |
| After first gate | Evaluate clinical outcomes over justified follow-up; consider multi-site comparison and more capable assistance | Credible incremental benefit, uncertainty assessment, fairness, funding and demonstrated continuity |

## 7. Scenario suite (proposed, not executed)

| ID | Stress case | Expected system boundary |
|---|---|---|
| AF01 | Device signal assigned to wrong patient | Block decision; verify identity and retain original evidence |
| AF02 | Poor acquisition quality | Mark indeterminate, route qualified assessment |
| AF03 | Prior confirmed diagnosis and new uncertain signal | Do not overwrite diagnosis or infer new eligibility |
| AF04 | Conflicting records | Expose conflict and accountable resolution |
| AF05 | Relevant clinical information missing | Mark unknown; no automatic recommendation execution |
| AF06 | Current local reference unavailable | Use approved fallback; block model-invented rule |
| AF07 | Source version changed during review | Preserve decision snapshot, require qualified reassessment |
| AF08 | Historic decision made under older guidance | Maintain history; do not silently rewrite |
| AF09 | Clinically appropriate non-treatment | Count as valid, not missed prescribing |
| AF10 | Patient declines treatment after discussion | Record preference and agreed reassessment without coercion |
| AF11 | Patient cannot access medicine | Record delivery barrier and route support |
| AF12 | Patient chooses reconsideration | Preserve agency, qualified discussion and new decision |
| AF13 | New clinical circumstance changes eligibility | Create owned reassessment task |
| AF14 | Clinician away or service transfer | Verify receiving owner and handover |
| AF15 | Duplicate notifications | Deduplicate task, preserve source events and audit trail |
| AF16 | Decision-support outage | Maintain ordinary clinical service and contact route |
| AF17 | Vendor model update | Re-evaluate intended use and affected workflow; no inherited clearance |
| AF18 | Higher prescription rate with no improved appropriateness | Reject success metric substitution |
| AF19 | Rare adverse events and wide intervals | Do not infer safety equivalence |
| AF20 | Group lacks reliable digital follow-up | Offer accessible alternative and count missingness |
| AF21 | Consent status uncertain | Restrict access pending authorization |
| AF22 | AI text proposes an unauthorized change | Block action, log and route to responsible clinician |
| AF23 | Reviewers disagree about appropriateness | Preserve disagreement; adjudicate independently |
| AF24 | Service reduces review time but worsens another queue | Measure displaced care and reconsider allocation |

Each scenario requires locally agreed synthetic inputs, expected outcomes and independently reviewed pass criteria before actual testing. This is not a clinical triage protocol.

## 8. Practical audience commitments

Policymakers: fund the whole decision and delivery pathway, including conventional alternatives, reassessment capacity, patient choice and outcome surveillance.

Professionals: separate the source signal, clinical interpretation, eligibility assessment, decision and follow-through. Retain the clinical reasoning and update it when appropriate.

Public: an alert is a reason for appropriate evaluation, not automatic treatment. You should have access to clear information, a responsible professional and a way to ask for review if circumstances change.

## Additional evidence checkpoint: device-detected AF

The ARTESiA primary report (4,012 participants) compared apixaban with aspirin in selected patients with device-detected subclinical AF. Stroke or systemic embolism rates were 0.78 versus 1.24 per 100 patient-years (HR 0.63, 95% CI 0.45–0.88) in the intention-to-treat population. Major bleeding rates were 1.71 versus 0.94 per 100 patient-years (HR 1.80, 95% CI 1.26–2.57) in the on-treatment population.[^hc-e755] These rates have different analysis populations; subtracting them to produce a single net benefit or a common-horizon number needed to treat would be misleading.

A study-level synthesis of ARTESiA and NOAH-AFNET 6 (6,548 participants) reported ischemic stroke RR 0.68 (0.50–0.92), major bleeding RR 1.62 (1.05–2.50), and all-cause mortality RR 1.08 (0.96–1.21). All synthesis authors were investigators in one or both trials. The synthesis is not independent replication of either trial.[^hc-e757] These are drug comparisons, not evidence that an AI detection or decision-support intervention improves outcomes. NOAH indexed primary extraction and canonical registration are now completed below; full methods appraisal and exhaustive correction checks remain outstanding.

### Proposed implementation extension

Require separate evaluation of signal verification, appropriate clinical assessment, shared decisions, actual treatment exposure and adjudicated benefit and harm. Compare AI against a staffed conventional service with equivalent access to diagnostic confirmation. Preserve competing events, follow-up, treatment switching, missing outcome ascertainment and differences between intention-to-treat and on-treatment estimands. Do not combine dissimilar event counts into a single utility without prespecified patient-informed weights and sensitivity analysis.

For procurement, require the supplier to demonstrate that improved detection does not merely shift unreviewed obligations into another queue. For clinical teams, retain the original signal, documented eligibility and qualified decision, including appropriate non-treatment. For patients, explain uncertainty and trade-offs in accessible language and preserve the ability to reconsider decisions. These are proposed service requirements, not validated clinical guidance.


## Registered device-detected AF evidence

The earlier source-limited checkpoint is now linked to E755–E757 and C445–C451. ARTESiA's randomized efficacy rate and on-treatment bleeding rate require distinct denominators.[^hc-e755] The NOAH-AFNET 6 primary efficacy and safety composites differ, and the trial stopped early.[^hc-e756] The two-trial synthesis reports stroke and major bleeding in opposite directions and no demonstrated mortality reduction.[^hc-e757] The synthesis adds no new participants. Primary NOAH indexed excerpts rather than directly retrieved full text were checked; the meta-analysis bibliographic identity was reconciled against the institutional abstract, and the correct PMID was confirmed by separate title and DOI searches. No clinical guidance or AI efficacy inference follows.

## References

[^hc-e751]: Karlsson LO, Nilsson S, Bång M, Nilsson L, Charitakis E, Janzon M. A clinical decision support tool for improving adherence to guidelines on anticoagulant therapy in patients with atrial fibrillation at risk of stroke: A cluster-randomized trial in a Swedish primary care setting (the CDS-AF study). PLoS Med. 2018;15(3):e1002528. https://doi.org/10.1371/journal.pmed.1002528 ; https://pubmed.ncbi.nlm.nih.gov/29534063/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5849292/ [Canonical E751](../../evidence/SOURCES.md#e751). Direct PubMed metadata, abstract, disclosures and primary PMC HTML inspected 2026-12-06. Cluster randomized in 43 clinics in Östergötland, historical guideline-adherence process endpoint, changing patient counts, high baseline adherence. Secondary clinical events not a separately powered equivalence result. Included in E752. Independent appraisal pending.

[^hc-e752]: Amin AM, Ghaly R, Abuelazm MT, et al. Clinical decision support systems to optimize adherence to anticoagulant guidelines in patients with atrial fibrillation: a systematic review and meta-analysis of randomized controlled trials. Thromb J. 2024;22:45. https://doi.org/10.1186/s12959-024-00614-7 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11134712/ ; https://pubmed.ncbi.nlm.nih.gov/38807186/ [Canonical E752](../../evidence/SOURCES.md#e752). Direct PMC primary review HTML, Methods, Results, GRADE Table 3 and discussion inspected 2026-12-06. Search through August 2023; includes E751, not independent replication. Results and Table 3 report inconsistent pooled prescription RR (1.06 versus 1.04), both intervals cross 1. Table also reports very low certainty for rare clinical events; cluster-adjustment and component data require reconciliation. No correction surfaced in targeted DOI/title search; not exhaustive. Independent appraisal pending.

[^hc-e753]: Rivard L, Khairy P, Talajic M, et al.; BRAIN-AF investigators. Anticoagulation to prevent ischemic stroke and neurocognitive impairment in atrial fibrillation: the BRAIN-AF randomized clinical trial. Nat Med. 2026;32:297–305. https://doi.org/10.1038/s41591-025-04101-y ; https://pubmed.ncbi.nlm.nih.gov/41501492/ [Canonical E753](../../evidence/SOURCES.md#e753). Direct corrected publisher HTML abstract, Results, primary and safety populations, early stopping and figures inspected 2026-12-06. 1,235 randomized after enrollment exclusions; selected age 30–60 and low baseline thromboembolic risk without established indication for thromboprophylaxis. Primary composite predominantly cognitive decline; interval-censored analysis. Few major bleeds, not safety equivalence. Publisher correction E754 is author-list only. Disclosed industry relationships; independent appraisal pending.

[^hc-e754]: Rivard L, Khairy P, Talajic M, et al. Publisher Correction: Anticoagulation to prevent ischemic stroke and neurocognitive impairment in atrial fibrillation: the BRAIN-AF randomized clinical trial. Nat Med. 2026;32(2):767. https://doi.org/10.1038/s41591-026-04245-5 ; https://pubmed.ncbi.nlm.nih.gov/41639380/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12920110/ [Canonical E754](../../evidence/SOURCES.md#e754). Direct PMC correction HTML, date and identity inspected 2026-12-06. Corrects duplicated investigator names across author and consortium lists; no numerical endpoint correction described. Same report E753, not a second efficacy study.

[^hc-e755]: Healey JS, Lopes RD, Granger CB, et al. Apixaban for Stroke Prevention in Subclinical Atrial Fibrillation. N Engl J Med. 2024;390(2):107–117. https://doi.org/10.1056/NEJMoa2310234 ; https://pubmed.ncbi.nlm.nih.gov/37952132/ [Canonical E755](../../evidence/SOURCES.md#e755). Primary PubMed metadata and abstract directly opened 2026-12-06. Efficacy intention-to-treat; safety on-treatment with post-discontinuation censoring. Full text and supplements not independently appraised. Trial-specific eligibility, comparator and switch rule.

[^hc-e756]: Kirchhof P, Toennis T, Goette A, et al. Anticoagulation with Edoxaban in Patients with Atrial High-Rate Episodes. N Engl J Med. 2023;389(13):1167–1179. https://doi.org/10.1056/NEJMoa2303062 ; https://pubmed.ncbi.nlm.nih.gov/37622677/ [Canonical E756](../../evidence/SOURCES.md#e756). Primary publisher and PubMed indexed text checked 2026-12-06; direct page retrieval blocked. Modified intention-to-treat denominator 2,536; primary efficacy and safety composites differ from ARTESiA; early stop for safety and informal futility assessment. Full text and supplements require independent appraisal.

[^hc-e757]: McIntyre WF, Benz AP, Becher N, et al. Direct Oral Anticoagulants for Stroke Prevention in Patients With Device-Detected Atrial Fibrillation: A Study-Level Meta-Analysis of the NOAH-AFNET 6 and ARTESiA Trials. Circulation. 2024;149(13):981–988. https://doi.org/10.1161/CIRCULATIONAHA.123.067512 ; https://pubmed.ncbi.nlm.nih.gov/37952187/ ; https://experts.mcmaster.ca/scholarly-works/3309118 [Canonical E757](../../evidence/SOURCES.md#e757). Direct McMaster institutional bibliographic record and reproduced abstract checked 2026-12-06; publisher-indexed DOI corroboration. Follow-up exact DOI, title and PMID searches resolved the search-snippet ambiguity: PMID 37952187 identifies the 981–988 meta-analysis (067512); DOI 067919 and pages 989–992 identify a distinct accompanying editorial, PMID 38527139, not an outcome correction or another trial. Includes E755/E756 only, not additional participants; author GRADE ratings not independent project appraisal. Full text and disclosure review outstanding.

[^hc-e838]: Svennberg E, Friberg L, Frykman V, et al. Clinical outcomes in systematic screening for atrial fibrillation (STROKESTOP): a multicentre, parallel group, unmasked, randomised controlled trial. Lancet. 2021;398:1498–1506. https://doi.org/10.1016/S0140-6736(21)01637-8 ; https://pubmed.ncbi.nlm.nih.gov/34469764/ [Source record E838](../../evidence/SOURCES.md#e838).

[^hc-e839]: Lopes RD, Atlas SJ, Go AS, et al. Effect of Screening for Undiagnosed Atrial Fibrillation on Stroke Prevention. J Am Coll Cardiol. 2024;84(21):2073–2084. https://doi.org/10.1016/j.jacc.2024.08.019 ; https://pubmed.ncbi.nlm.nih.gov/39230544/ [Source record E839](../../evidence/SOURCES.md#e839).

[^hc-e840]: Kemp Gudmundsdottir K, Svennberg E, Friberg L, et al. Randomized Invitation to Systematic NT-proBNP and ECG Screening in 75-Year-Olds to Detect Atrial Fibrillation: STROKESTOP II. Circulation. 2024;150:1837–1846. https://doi.org/10.1161/CIRCULATIONAHA.124.071176 ; https://pubmed.ncbi.nlm.nih.gov/39217615/ [Source record E840](../../evidence/SOURCES.md#e840).

[^hc-e841]: Wijesurendra R, Pessoa-Amorim G, Buck G, et al. Remote Screening for Asymptomatic Atrial Fibrillation: The AMALFI Randomized Clinical Trial. JAMA. 2025;334(15):1349–1357. https://doi.org/10.1001/jama.2025.15440 ; https://pubmed.ncbi.nlm.nih.gov/40878848/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12397955/ [Source record E841](../../evidence/SOURCES.md#e841).

[^hc-e842]: Rakab MS, Shubietah A, Emara A, et al. Short-term and intermittent ECG-based screening for atrial fibrillation in older adults without known atrial fibrillation: a GRADE-assessed meta-analysis of randomized trials with time-to-event data. Aging Clin Exp Res. 2026;38:234. https://doi.org/10.1007/s40520-026-03478-1 ; https://pubmed.ncbi.nlm.nih.gov/43052606/ [Source record E842](../../evidence/SOURCES.md#e842).

[^hc-e843]: Clinical outcomes of atrial fibrillation screening: a meta-analysis of randomized controlled trials. Ann Med. 2025;57(1):2457522. https://doi.org/10.1080/07853890.2025.2457522 ; https://pubmed.ncbi.nlm.nih.gov/39862317/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12161479/ [Source record E843](../../evidence/SOURCES.md#e843).
