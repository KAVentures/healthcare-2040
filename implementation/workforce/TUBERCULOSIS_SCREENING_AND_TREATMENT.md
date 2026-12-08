# Tuberculosis screening and treatment continuity in resource-constrained systems

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Proposed service design, not clinical advice or an authorized diagnostic algorithm. [Evidence review](../../research/evidence-reviews/2026-tuberculosis-screening-and-treatment.md).

## 1. Commission the complete pathway

The objective is timely appropriate diagnosis and treatment, not images scored. WHO surveillance estimates show a persistent notification gap that is not identical to missed diagnosis. [^hc-e793] Its 2025 CAD policy and the evaluation underlying it address selected products and ages, not every configuration or population. [^hc-e794][^hc-e795]

| Comparator | Service | Purpose |
|---|---|---|
| A | Existing local standard with protected necessary care | Baseline access and capacity |
| B | Strengthened conventional outreach, specimen transport, rapid tests and result navigation | Service redesign without AI |
| C | B plus locally validated radiograph interpretation with matched human review where feasible | Value of imaging pathway |
| D | B plus eligible CAD configuration with governed confirmatory route | Incremental value versus C or B |

Do not withhold necessary diagnostic assessment to create a comparator. Preserve conventional escalation in symptomatic and high-risk people even after a low screening score. Local clinical leaders must define pathways for children, HIV, pregnancy, extrapulmonary suspicion and suspected resistance; no extrapolation of adult pulmonary screening performance.

## 2. Accountable work

| Stage | Owner | Required completion and exception |
|---|---|---|
| Invitation | Community team | Accessible confidential assessment offered; refusal respected |
| Intake | Clinical team | Verified identity, context and eligibility; urgent care bypasses CAD |
| Imaging | Radiography service | Usable image, acquisition provenance, equipment QA; unusable remains incomplete |
| Screening | Approved configuration and clinical owner | Score, threshold, version and disposition; out-of-scope uses authorized alternative |
| Diagnostic testing | Laboratory and referring team | Specimen received, valid result and resistance information as indicated; failures remain open |
| Interpretation | Qualified clinician | Clinical assessment, diagnostic conclusion and reason; discordance escalated |
| Linkage | Treatment programme | Actual treatment initiation, plan and follow-up owner |
| Follow-up | TB programme and community support | Appropriate clinical outcome; unresolved concerns and missing contact remain visible |

PROSPECT and CASTLE demonstrate why testing, treatment and outcomes are distinct and why bundled benefits cannot be attributed automatically to CAD. [^hc-e796][^hc-e797]

## 3. Offline architecture and governance

Use locally unique episode and patient identifiers reconciled with national records under approved policy. Store images in authorized systems with acquisition and quality metadata; retain version, threshold, timestamp, score and clinical interpretation separately. Require a signed configuration record and controlled change process.

During connectivity loss, queue encrypted records with access controls and durable acknowledgements. Reconcile episode, order, specimen and result identity on reconnect; preserve corrections and conflicting records. A sent message does not establish specimen receipt or treatment. Missing results trigger named team review. No autonomous prescription, discharge or exclusion based on a score.

Require equipment service, spare parts and backup power where relevant, local-language interface, exception review, cybersecurity response, data export and vendor-exit testing. Protect HIV information and lawful minimum-necessary reporting; avoid compulsory digital identification and discriminatory enforcement. Local regulatory and clinical owners must approve actual deployment.

## 4. Threshold and downstream capacity

Illustrative assumptions only: 10,000 completed screens, 2% target disease prevalence, 90% sensitivity, 50% specificity. Expected 180 true positives, 20 false negatives, 4,900 false positives and 4,900 true negatives. Positive predictive value is 180/5,080 = 3.54%. A 40% specificity scenario at unchanged sensitivity produces 6,060 positive screens; a 60% specificity scenario produces 4,100. These are not paired operating points of a real product.

A laboratory with 4,500 available tests per month could not process 5,080 requests if each positive screen needed one test. Do not solve this by silently raising the threshold: assess capacity, alternatives, symptomatic bypass and missed disease. Add repeat tests, specimen failures, invalid images, transport, clinical assessment and competing workload. Evaluate pressure by site and day. E795's specificity ranges motivate this analysis, not a local capacity estimate. [^hc-e795]

## 5. Economics and equity

Account for equipment depreciation, license fees, training, quality assurance, connectivity, power, transport, laboratory consumables, medicines, clinical staff and household time and travel. Estimate incremental cost per additional appropriately treated person and meaningful health outcomes; distinguish budget impact, patient financial burden and longer-term modeled value. Retain the PROSPECT short-horizon economic counterevidence; do not treat historical prices or thresholds as current or universal. [^hc-e796]

Co-design confidential outreach and contact preferences with patients and community representatives. Provide non-digital access, language and transport support and alternatives when a person cannot provide a specimen or has no reliable phone. Measure completion by relevant subgroups with privacy protections.

## 6. Evaluation and gates

Prespecify eligible invitations, uptake, usable image rate, valid confirmatory testing, clinical review, appropriate treatment, treatment completion, recurrence, patient-reported burden, serious harms and mortality. Record denominators at each stage. Assess technical sensitivity and specificity separately from intention-to-offer service outcomes. Sample negative and incomplete screens where ethically feasible; account for ascertainment differences and missingness. Investigate excess empiric treatment and delayed alternative diagnoses.

Advance only after configuration-specific local validation, approved routing, laboratory and treatment capacity tests, prospective comparative evaluation and independent review. Suspend or narrow affected scope when safety-critical routing or specimen/result linkage fails. CASTLE illustrates why more treatment initiation does not establish survival benefit. [^hc-e797]

## 7. Implementation roadmap

| Period | Deliverable |
|---|---|
| Days 1–30 | Map bottlenecks and denominators; identify patient partners and clinical owners; assess conventional improvements and applicable policy |
| Days 31–60 | Verify configuration, equipment, laboratory throughput, consent, receiving teams and downtime recovery; design comparator |
| Days 61–100 | Limited supervised pilot if approved; reconcile every failed handoff; track workload, safety and equity |
| Months 4–12 | Comparative outcomes, longitudinal treatment completion and cost assessment, independent review and aggregate reporting |
| Toward 2040 | Affordable interoperable diagnostic and treatment networks; scale proven combinations, not a promised global AI effect |

## References

[^hc-e793]: World Health Organization. Global tuberculosis report 2026. Geneva: WHO; 12 November 2026. ISBN 978-92-4-012648-0. https://www.who.int/publications/i/item/9789240126480 ; chapter 2.3: https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/tb-reports/global-tuberculosis-report-2026/tb-diagnosis-and-treatment/2-3-tb-treatment-coverage-outcomes [Canonical E793](../../evidence/SOURCES.md#e793). Official report HTML and chapter 2.3 checked 2026-12-08. Model estimates, reporting gaps, no cross-vintage comparisons.

[^hc-e794]: World Health Organization. Use of computer-aided detection software for tuberculosis screening: WHO policy statement. Geneva: WHO; 10 June 2025. ISBN 978-92-4-011037-3. https://www.who.int/publications/i/item/9789240110373 [Canonical E794](../../evidence/SOURCES.md#e794). Official HTML summary inspected 2026-12-08; PDF not inspected. Dated product-specific policy; E795 reports underlying evaluation.

[^hc-e795]: Kohli M, Mace A, Miller C, et al.; Technical Advisory Group. Evaluation of computer-aided detection products in community and facility tuberculosis screening: 2025 policy update. ERJ Open Res. 2026;12(6):00215-2026. https://doi.org/10.1183/23120541.00215-2026 ; https://pubmed.ncbi.nlm.nih.gov/43081024/ [Canonical E795](../../evidence/SOURCES.md#e795). Primary PubMed abstract, metadata, figure captions and disclosures checked 2026-12-08. Published 23 November 2026. Two image libraries and eight products; informs E794, not independent replication. One author currently employed by Delft Imaging Systems; independent full methods appraisal pending.

[^hc-e796]: MacPherson P, Webb EL, Kamchedzera W, et al. Computer-aided X-ray screening for tuberculosis and HIV testing among adults with cough in Malawi (the PROSPECT study): A randomised trial and cost-effectiveness analysis. PLoS Med. 2021;18(9):e1003752. https://doi.org/10.1371/journal.pmed.1003752 ; https://pubmed.ncbi.nlm.nih.gov/34499665/ [Canonical E796](../../evidence/SOURCES.md#e796). Publisher HTML Methods, Results, Discussion and disclosures inspected 2026-12-08. NCT03519425; single clinic, three arms, 56-day horizon, sparse TB events and bundled intervention. Abstract and body differ on recruitment end date; date range not promoted.

[^hc-e797]: Burke RM, et al. Enhanced Tuberculosis Diagnosis With Computer-aided Chest X-ray and Urine Lipoarabinomannan in Adults With HIV Admitted to Hospital (CASTLE Study): A Cluster Randomized Trial. Clin Infect Dis. 2025;80(5):1143–1151. https://doi.org/10.1093/cid/ciae273 ; https://pubmed.ncbi.nlm.nih.gov/38748183/ [Canonical E797](../../evidence/SOURCES.md#e797). Primary PubMed abstract, metadata, figure captions and disclosures checked 2026-12-08; PMC full text blocked. NCT04545164; modified intention-to-treat, randomization by admission day, bundled intervention. No reported conflicts. Protocol and full analysis pending.
