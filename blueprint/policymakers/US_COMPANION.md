# Healthcare 2040 — United States policy and executive companion

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** 12 December 2026, figures updated 20 December. For health-system executives, payer leaders, federal and state policymakers, and clinical governance leaders. This is a policy proposal, not legal advice or a billing instruction, and it has not been independently appraised. US rules change fast: confirm current text, court orders and enforcement with counsel before acting.

This companion applies the [global policy blueprint](CORE.md), [six policy decisions](POLICY_AGENDA.md), [expected-effects synthesis](CORE.md#4a-expected-effects-what-health-systems-should-plan-for) and [shared evidence ledger](../../evidence/claims.json). Clinical effect estimates remain in the global synthesis, with source records linked here where relevant. It does not duplicate the professional or public manuscripts. The [US implementation files](../../systems/united-states/IMPLEMENTATION_2040.md) and [England–US pilot protocol](../../systems/england-us-pilots/PROTOCOL.md) contain additional operational detail. No US partner has adopted or reviewed this companion.

[Extended US companion](US_COMPANION_EXTENDED.md) — additional operational explanations and source detail.

## 1. Why the United States is different

The biggest near-term US opportunity is reducing friction between clinical care and fragmented financing: network checks, referrals, authorization, scheduling, payment and claims. A technically excellent medical answer does not complete these transactions.

Scale makes this a consequential market. CMS reports that 2025 national health expenditures were $5.7 trillion, $16,667 per resident and 18.5% of GDP; private insurance accounted for approximately 31%, Medicare 21%, Medicaid 18% and out-of-pocket spending 10%. These expenditure categories describe sources of payment, not mutually exclusive patient populations. [CMS national health expenditure data](https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet). A small improvement in a major service is worth a great deal in aggregate, though spending volume is not a measure of the AI market.

The US tests whether the global framework works without a unified purchaser. The same clinical improvement can increase an integrated risk-bearing network's margin while reducing revenue for a hospital paid per admission. Payment incentives determine who funds receiving capacity and captures value.

By 2040, reliable inexpensive reasoning could support multilingual intake, appropriate navigation, consent-based information transfer and tracked orders, authorizations and referrals. Delegation requires validated scope. Clinicians could concentrate on complex decisions, examination and continuity, but a referral patients cannot afford remains incomplete.

## 2. Who acts

Assign responsibility to the organization controlling the relevant decision and budget. A single system may operate under several payment arrangements.

| Actor | Practical leverage | Duty for completed care |
|---|---|---|
| CMS and Original Medicare | Coverage, payment, demonstrations, quality and interoperability policy | Evaluate access, inappropriate denials, outcomes and program spending; distinguish demonstration from nationwide benefit rules |
| Medicare Advantage organizations | Benefit administration, contracted networks, utilization management, quality and capitation | Individualized coverage decisions, adequate receiving network, transparent appeals and timely appropriate care |
| State Medicaid/CHIP agencies and managed-care plans | Eligibility, reimbursement, managed-care contracts and network standards | Continuity across renewal and plan changes; sufficient primary, specialty and pharmacy access |
| Commercial insurers and employers | Contract terms, benefit design, reimbursement, utilization management and purchasing | Test burden across payer and provider; avoid transferring costs or delaying necessary care |
| Health-system executives, independent practices and ACOs | Workflow, staffing, clinical governance, capital, contracting and quality improvement | Own clinical endpoints, execution, patient safety, workforce effects and handoffs |
| VA and other public delivery systems | Integrated delivery, appropriations, national and local governance | Apply accountable service design and applicable federal acquisition/privacy rules; evaluate care for their own populations |
| Federally qualified health centers, rural health clinics and safety-net providers | Local care, referral links, outreach, grants and prospective or other applicable payment arrangements | Protect access for uninsured, underserved and digitally excluded patients |
| States and licensing/insurance authorities | Professional scope, insurance regulation, consumer protection, public health and applicable state law | Enforcement and safety oversight within jurisdiction and federal constraints |
| Patients and consumer AI platforms | Choice of service, product design and consent | Platform owns product claims and safety; providers own accepted clinical responsibility; patients must not become the sole coordinators of failed systems |

For VA, the [department's generative AI guidance](https://department.va.gov/ai/guidance-for-generative-ai-use-at-va/) explicitly identifies high-impact decision uses as subject to risk management. VA's delivery and procurement arrangements make it a distinct implementation setting rather than a proxy for private insurance. Patient representation should include disability, language access, rural and low-income populations, not just technologically confident members of an academic medical center.

Translate the six global decisions into shared evaluation, complete pathways, interoperable procurement, validated delegation, funded workforce capacity and transparent accountability. Name clinical, financial, technical, operational and compliance owners, with patient participation and board oversight.

## 3. Payment mechanics and who captures value

### Fee-for-service and billable work

A code describes a service; it does not guarantee coverage or payment. Confirm indication, practitioner, supervision, site, documentation, claim edits and payer contract using the [CMS Physician Fee Schedule](https://www.cms.gov/medicare/physician-fee-schedule/search/overview) and applicable coverage policies. CPT/HCPCS identify services; ICD describes diagnoses. The [CY 2027 final rule](https://www.cms.gov/medicare/payment/fee-schedules/physician/federal-regulation-notices/cms-1848-f), published November 2026, generally applies from 2027.

Qualifying [remote monitoring](https://www.cms.gov/medicare/coverage/telehealth/remote-patient-monitoring) may be billable; an AI note, order draft or conversation does not automatically qualify. Do not bill time a qualified professional did not spend when required by the code. Independently validate vendor reimbursement claims.

Under fee-for-service, scribes may enable additional appropriate visits or reduce overtime; avoided visits can reduce revenue. Use actual collections and marginal costs, not charges. Under prospective facility payment, lower per-case resource use can improve margin even when avoiding admissions reduces volume.

**Payment example:** CPT 92229 describes point-of-care autonomous retinal imaging analysis and reporting. It appears in [2026 Medicare coding](https://www.cms.gov/medicare-coverage-database/view/article.aspx?articleid=58559&ver=33) and [quality materials](https://www.cms.gov/files/document/2026qrsmeasuretechspecs508.pdf). A [New York Medicaid evidence review](https://healthweb-back.health.ny.gov/health_care/medicaid/ebbrac/2026/docs/2023-07-23_diabetic_retinopathy.pdf) cites a $46.76 national 2026 Medicare fee-schedule figure, not a guaranteed allowed amount. Verify setting, payer, indication, year and whether payment is bundled.

### Value-based payment and risk contracts

The [Medicare Shared Savings Program](https://www.cms.gov/medicare/payment/shared-savings-program) reconciles qualifying ACO savings against benchmarks and quality requirements; many providers still receive fee-for-service. Attribution, risk adjustment and contract distribution determine actual payments. Use [CMS performance results](https://data.cms.gov/medicare-shared-savings-program/performance-year-financial-and-quality-results) and the specific agreement.

MA and some Medicaid/commercial contracts pay prospective risk-adjusted amounts. Preventing avoidable utilization may benefit the plan rather than the provider unless savings are shared; a quality bonus is not full risk transfer.

Keep separate patient, provider and payer ledgers. Identify who funds implementation and response, who bears additional testing, and who captures verified savings. Negotiate receiving-capacity funding and quality safeguards rather than rewarding withheld care.

### What changes in a high-capability 2040 scenario

If validated AI substitutes for routine cognitive work, test payment for appropriate completed episodes, continuity and availability alongside conventional arrangements. Protect high-cost patients from undertreatment or selection; measure outcomes and household and system costs.

## 4. Administrative AI: make appropriate care easier, not denials faster

Start with measurable administrative transactions: eligibility, benefit discovery, authorization evidence, coding, claims, appeals and follow-up. Prefer deterministic rules and standard interfaces where adequate; use AI for bounded unstructured interpretation and exceptions.

[HealthAdminBench](https://arxiv.org/abs/2604.09937) (C095/E260) reports 36.3% best end-to-end success across 135 simulated tasks; another configuration reached 82.8% subtask success. This is not live savings evidence. PhysicianBench (C096/E258) also demonstrates execution failures despite correct documentation. Verify authoritative receipts and completed care separately.

### Prior authorization: a practical sequence

1. Verify patient, plan, service, date, urgency and current authorization requirements.
2. Assemble traceable evidence; clinician approves material statements. Never fabricate diagnoses, medical necessity, signatures or treatment history.
3. Submit through authorized interfaces, confirm receipt and status, and prevent duplicate submissions.
4. Resolve requests, denials, appeals and urgent exceptions; reconcile authorization with actual care.
5. Audit the eligible cohort including abandoned and incorrectly denied requests.

[CMS-0057-F](https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f), the 2024 final rule, applies to specified impacted payers including MA organizations, state Medicaid/CHIP fee-for-service and managed-care entities and qualified health plans on federally facilitated exchanges. Requirements include denial reasons beginning in 2026 and, for impacted payers excluding those exchange QHPs, decisions within 72 hours for expedited requests and seven calendar days for standard requests. API implementation generally begins in 2027, with dates depending on payer type ([CMS timeline](https://www.cms.gov/priorities/key-initiatives/burden-reduction/interoperability/federal-interoperability)). The rule's prior authorization provisions address non-drug items and services. The April 2026 [CMS-0062-P proposed rule](https://www.cms.gov/initiatives/burden-reduction/overview/interoperability/policies-regulations/cms-interoperability-standards-prior-authorization-drugs-proposed-rule-cms-0062-p) proposes extensions for drugs; the official page still describes it as proposed at the source check. Do not represent its proposed October 2027 requirements as final. Use applicable FHIR-based transactions and coverage discovery/documentation/authorization guides where supported, not portal automation as a permanent substitute for integration.

### Denials, appeals and the arms race

[HHS OIG](https://oig.hhs.gov/reports/all/2022/some-medicare-advantage-organization-denials-of-prior-authorization-requests-raise-concerns-about-beneficiary-access-to-medically-necessary-care/) estimated 13% of sampled MA prior authorization denials from June 2019 met Medicare coverage rules (250 denials, 15 organizations). Not 13% of all requests or evidence AI caused the denials.

CMS's February 2024 [coverage and utilization management FAQ](https://www.cms.gov/files/document/hpms-memo-faq-coverage-criteria-and-utilization-management-cms-4201-f-02-6-2024-pdf.pdf) explains that algorithms may assist MA coverage decisions, but determinations must meet applicable criteria and the individual's circumstances. A predicted length of post-acute stay alone cannot justify termination. Contemporary disputes and litigation warrant attention; allegations are not adjudicated facts, and the companion does not assign legal liability to particular companies.

A distinct current test is CMS's [WISeR model](https://www.cms.gov/priorities/innovation/innovation-models/wiser), active 2026–2031 in six states for selected Original Medicare services, not Medicare Advantage. CMS describes technology-supported review and appropriately licensed clinician determination of nonpayment recommendations; its [FAQ](https://www.cms.gov/priorities/innovation/files/document/wiser-model-frequently-asked-questions) requires human clinical review of non-affirmations. This is a model to evaluate for appropriate access, not evidence that AI review saves money or improves care.

**Policy position:** no fabricated rationale or unreviewable algorithmic denial of medically necessary care. Require individualized criteria, accountable qualified review where required, clear reasons, timely appeals and correction. Preserve urgent routes and audit harmful denials.

Avoid a payer–provider automation arms race: compare shared rules, structured exchange and elimination of unnecessary authorization. Measure total touches, hours on both sides, inappropriate approvals/denials, resubmissions, treatment delay and household cost.

### Coding, revenue cycle and fraud controls

Use AI to reconcile real services and documentation, identify duplicates and correct legitimate underpayment. Validate codes against actual records; no inferred diagnoses or unsupported upcoding. Report net collections after denials, write-offs and rework, error rates, refunds and patient bills.

### Medicare Advantage risk adjustment and payment integrity

Risk-adjusted payments compensate plans for expected enrollee morbidity, but coding incentives can reward additional diagnoses without additional care. HHS OIG estimated $7.5 billion in 2023 MA payments attributable to diagnoses recorded only on 2022 health risk assessments and linked chart reviews, with no other service records for those diagnoses. [OIG report](https://oig.hhs.gov/reports/all/2024/medicare-advantage-questionable-use-of-health-risk-assessments-continues-to-drive-up-payments-to-plans-by-billions/). This is not a finding that the entire amount was fraudulent or AI-generated. The report identifies potential unsupported diagnoses or unmet follow-up.

Require diagnoses satisfying applicable CMS documentation, encounter and coding rules; unverified model suggestions do not qualify. As a clinical governance standard, link significant new findings to evaluation or management. Audit representative suggested/submitted codes, deletions and negatives; track coding intensity, errors, repayment and actual follow-up. Prohibit incentives based solely on risk-score lift. [CMS risk adjustment resources](https://www.cms.gov/medicare/payment/medicare-advantage-rates-statistics/risk-adjustment).

Legitimate payer uses include care-management outreach, benefit navigation, continuity across plans, scheduling and payment-integrity review. Compare against conventional methods; track appropriate completion, false flags, appeals, member burden, clinical outcomes and total cost. Apply the same review and correction safeguards to both sides.

## 5. The US regulatory and liability stack

This December 2026 checklist is not legal advice. Verify product, entity, intended use, insurance type, state, current rules, court orders and counsel before deployment.

| Layer | Current reference and practical action |
|---|---|
| FDA device/CDS scope | FDA's [Clinical Decision Support Software final guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software) was issued January 6 and reissued January 29, 2026 ([FDA town hall](https://www.fda.gov/medical-devices/medical-devices-news-and-events/town-hall-clinical-decision-support-software-final-guidance-03112026)). Assess intended use and whether all statutory non-device CDS criteria apply; a clinician-in-the-loop label alone does not settle device status. Patient-facing diagnostic functions and high-consequence recommendations require separate scope assessment. |
| FDA lifecycle | [Predetermined change control plan guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence) first finalized December 2024 and updated August 2025 describes a mechanism for specified device software modifications in marketing submissions. Do not assume blanket upgrade authorization. Maintain configuration and validation records. |
| ASTP/ONC certified health IT | HTI-1's decision support intervention certification criterion at 45 CFR 170.315(b)(11) includes source attributes and risk-management requirements for covered developer-supplied predictive DSIs. [Official certification test method](https://healthit.gov/test-method/decision-support-interventions/). Requirements differ by module and intervention; not a universal obligation for every standalone app. Require appropriate provenance, intended use, validation and monitoring in contracts even outside certification scope. |
| Interoperability | [TEFCA](https://healthit.gov/policy/tefca/) provides a national exchange framework across participating networks; check exchange purposes, identity, authorization, consent and technical scope. CMS APIs and TEFCA are not interchangeable. Preserve patient access and applicable information-blocking obligations; interoperability is not authorization for unrestricted secondary data use. |
| Civil rights | [45 CFR 92.210](https://www.law.cornell.edu/cfr/text/45/92.210) addresses discrimination in covered entities' use of patient care decision support tools, including reasonable efforts to identify and mitigate specified discrimination risks. HHS's [June 1, 2026 notice](https://www.hhs.gov/press-room/informs-covered-entities-partial-vacatur-2024-aca-nondiscrimination-final-rule-tennessee-v-kennedy.html) describes partial vacatur concerning gender-identity provisions and continuing core protections. Do not assume the entire rule is void or every original provision unchanged. Check applicable orders and counsel; evaluate subgroup performance, accessibility and complaint routes regardless. |
| HIPAA and consumer privacy | HHS [HIPAA/FTC guidance](https://www.hhs.gov/hipaa/for-professionals/special-topics/hipaa-ftc-act/index.html) distinguishes regulated entities and business associates from other health-app companies. Establish permissible purpose, business associate agreement when required, minimum necessary access, encryption, retention, access logs, incident response and data-use limitations. A patient-directed app outside HIPAA may still be subject to the FTC Act, [Health Breach Notification Rule](https://www.ftc.gov/legal-library/browse/rules/health-breach-notification-rule) and state law. Do not market HIPAA coverage where it does not apply. |
| State law | California AB 3030 effective January 1, 2025 requires specified providers to disclose GenAI-generated patient clinical communications, with an exception for human licensed/certified review ([medical board](https://www.mbc.ca.gov/Resources/Medical-Resources/GenAI-Notification.aspx)). SB 1120 establishes utilization management safeguards, individual circumstances and preservation of qualified decision-making ([state announcement](https://www.gov.ca.gov/2024/09/29/governor-newsom-announces-new-initiatives-to-advance-safe-and-responsible-ai-protect-californians/)). These examples are not national requirements. Confirm precise statutory provisions, product coverage, relevant regulator, exemptions, insurance/ERISA scope and effective dates. |
| Federal–state interaction | [Executive Order 14365, December 11, 2025](https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/) directs creation of a federal litigation task force to challenge certain state AI laws and conditions on remaining non-deployment BEAD broadband funds, to the extent federal law permits. It also directs a legislative recommendation. It does not itself invalidate all state healthcare AI rules. Check actual litigation, agency action, funding conditions, legislation and preemption before deployment. |
| Emergency care | [EMTALA, CMS](https://www.cms.gov/medicare/regulations-guidance/legislation/emergency-medical-treatment-labor-act) requires covered hospitals to provide appropriate medical screening when applicable, stabilizing treatment within capability or appropriate transfer. AI intake may support staff but cannot replace the required examination by qualified medical personnel, delay it for coverage/payment, or improperly discourage presentation. Review the statutory trigger and hospital-property/ED context with counsel. |
| Licensure and professional practice | [HHS interstate licensure guidance](https://telehealth.hhs.gov/licensure/licensing-across-state-lines) requires attention to the patient's location and lawful authority to practice there, including applicable compacts, registration and exceptions. Determine whether an AI product's activity constitutes regulated practice under state law; disclaimers do not settle the question. |
| State consumer health data | Washington's [My Health My Data Act](https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy) protects certain health data outside HIPAA; assess its collection, sharing, authorization and deletion rules and scope/exemptions, alongside FTC and other applicable state laws. |

**ERISA and plan scope.** Distinguish fully insured employer plans from self-funded employer plans and their third-party administrators. ERISA §514 generally preserves state insurance regulation but limits treating a self-funded ERISA plan as an insurer; it does not preempt every state law affecting a plan or exempt providers and vendors from otherwise applicable duties. [Department of Labor advisory opinion](https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/advisory-opinions/1996-06a). Determine whether a state utilization-review or AI law reaches the entity and activity, and apply relevant federal plan claims/appeals requirements. Do not treat California insurance safeguards as automatically applicable to all employer plans. Contractual safeguards should apply even when a particular state insurance provision does not.

**Language access.** Covered entities should assess Section 1557 meaningful-access obligations and current court orders. Under the machine-translation requirements, critical, technical or accuracy-essential documents must receive qualified human translator review when the rule applies ([HHS OCR language-access guidance](https://www.hhs.gov/sites/default/files/ocr-dcl-section-1557-language-access.pdf)). Require such review for clinical instructions, consent, eligibility/denial notices, medication changes and other high-consequence translations as a program standard. Provide qualified interpreters and accessible human alternatives; evaluate translation across local languages. The 2026 partial vacatur concerning gender identity does not by itself remove language-access duties.

Document intended use, legal scope, effective dates, software function and accountable compliance approval. Contract for change notification, data-use boundaries, audit access, incidents, portability and recovery. Revalidate material changes.

Malpractice and product liability depend on circumstances, including professional judgment, institutional procurement and monitoring, and manufacturer design. FDA authorization, a human approval click or indemnity does not establish a safe harbor. Document material clinical reasoning, actual actions and relevant configuration; preserve evidence lawfully. Obtain risk-management, coverage and legal review.

## 6. Expected effects for American services

Use the global chapter's estimates and uncertainty, not a new American copy of every trial. The local portfolio should identify its evidence-to-setting match and its financial mechanism.

| Application | US evidence and planning implication | Payment/capacity implication |
|---|---|---|
| Ambient scribes | US multisite cohort E003: modest documentation relief and small observed visit increase; global year-one range is a sensitivity, not causal US staffing estimate. | Additional visits require demand, schedule, staffing and collectible payment. In risk contracts, prioritize continuity and clinician burden rather than unnecessary volume. |
| Prior authorization and appeals | HealthAdminBench preprint (C095/E260): best end-to-end success 36.3% in simulation. OIG historical denial sample shows real risk of inappropriate delays. | Begin with deterministic/API simplification and human-supervised preparation; plan no autonomous processing savings until verified. Measure appropriate treatment and appeals across payer/provider. |
| Coding and revenue cycle | No pooled causal estimate of savings adopted in this companion; assess accuracy against expert adjudication and actual claims outcomes. | Report legitimate net collections and errors, not billed charges or fabricated clinical detail. Provider receipts and payer spending are different ledgers. |
| EHR action execution | PhysicianBench (C096/E258) shows documentation can diverge from execution. | Confirm authoritative order/receipt/appointment; avoid duplicated orders or care delays. Budget integration and exception handling. |
| Community eye screening | ACCESS (E107) illustrates a large US access gain from point-of-care screening and incomplete follow-up; no proven long-term vision effect. | Check covered service, device scope and local contracts. FQHCs and rural practices may need funding for imaging, specialist follow-up and transport. |
| Mammography | MASAI provides evidence for a Swedish double-reading workflow, not an automatic US single-reader workload reduction. | Evaluate US reader pathway and comparator, recall, biopsy and diagnostic capacity; no assumed 44% US staffing reduction. |
| Hospital alerts | Taiwanese AI-ECG trial demonstrates a specific mortality benefit; US Epic sepsis external validation documents failures and alert burden. | Require real response capacity, local calibration and outcome evaluation. Avoid paying for more alerts as an endpoint. |
| Consumer AI and digital intake | US KFF poll indicates substantial use; a UK actual-user scenario study did not demonstrate improved decision-making with tested LLMs. | Optional intake with human access, real network and benefit information, emergency escalation and affordable referral; no assumption of lower ED utilization. |

For bounded administration, stress-test 0%, 10% and 25% net minutes saved against optimized conventional workflows, allowing negative effects. Include reviewer, appeal and patient work. For first contact use the global scarce-qualified-worker model, local uptake and safely completed outcomes.

Select two to four workflows with reliable data, measurable outcomes, owners and comparators. Administrative preparation may be deployable before clinical decisions, but risk depends on consequences.

## 7. A worked first-year budget

Hypothetical 1,000-physician system, 300,000 covered or served residents, 600 ambulatory scribe seats. USD assumptions are not quotes or a market forecast. Incremental budget includes implementation and response, not existing salaries/infrastructure; no savings assumed.

| Cost item | Central arithmetic | Low / central / high |
|---|---|---:|
| Ambient scribe licenses, 600 seats | 600 × $150 × 12 | $0.72m / $1.08m / $1.44m |
| Scribe implementation and quality review | Training, integration, audit | $0.30m / $0.45m / $0.60m |
| Administrative AI/API integration | Licensing, structured workflows, validation, supervised exception routing | $0.50m / $0.80m / $1.20m |
| Optional consumer front door | 100,000 contacts × $4 plus $0.30m fixed integration | $0.40m / $0.70m / $1.00m |
| Clinical evaluation, security and governance | Incremental shared evaluation and lifecycle work not counted above | $0.40m / $0.60m / $0.90m |
| Receiving capacity | Incremental scheduling, clinical response and navigation | $0.50m / $0.75m / $1.20m |
| **Total incremental first-year envelope** | No cash offsets assumed | **$2.82m / $4.38m / $6.34m** |

Seat assumptions are $100–200/month; other ranges are cost sensitivities. Central cost is $14.60/resident ($9.40–21.13), approximately 0.094% of historical 2024 national spending per resident (0.061–0.137% range). Substitute local budgets and attributed lives; not a matched-population or price-year estimate.

### Measure the resource dividend before assigning revenue

At 600 seats × four eight-scheduled-patient-hour equivalents/week × 46 weeks × 7.5 minutes saved, potential annual EHR time released is 13,800 hours ($1.38m at assumed $100/hour), not cash. Do not count visits produced during those hours as an additional independent time benefit.

120,000 transactions × ten net minutes saved = 20,000 hours ($700k at assumed $35/hour). Include payer and patient rework and maintain transaction correctness and appropriate care.

### Compare two financial arrangements

Hold the $4.38m program cost constant and assume $0.50m disjoint verified non-volume expense offsets. Unproven savings are zero in the base case; released time is not cash.

| Annual cash flow assumption | FFS-heavy provider | Risk-sharing provider/ACO |
|---|---:|---:|
| Incremental program cash cost | −$4.38m | −$4.38m |
| Actual disjoint expense reduction | +$0.50m | +$0.50m |
| Additional appropriate visits | 600 × 0.25/week × 46 = 6,900 | 0 incremental FFS margin assumed here |
| Contribution margin | $80 per additional visit × 6,900 = +$0.552m | $0 |
| Contractually verified share of lower external claims | $0 assumed | $8m eligible disjoint savings × illustrative 50% = +$4.00m |
| **Net annual cash effect** | **−$3.328m** | **+$0.12m** |

No evidence row establishes lower total claims spending. The positive Taiwanese AI-ECG trial's economic analysis found higher mean 90-day costs ($6,204 vs $5,803; E718). The $8m eligible claims reduction is an upside stress test; zero is the claims-savings base case. The $80 margin and 50% share are also hypothetical, not CMS rates. Count realized savings after additional care, without overlapping expense offsets, and subject to contract and quality thresholds. Net lost billable revenue and account for reconciliation timing. With zero claims savings the risk case loses $3.88m; a further $0.40m lost visit margin makes the FFS loss $3.728m.

Break-even requires another $3.328m of FFS cash benefits or explicit funding, or $7.76m eligible claims savings at 50% sharing. Patient benefit can justify net spending; do not claim self-financing.

Separate cash, cadre capacity, patient outcomes, equity and uncertainty. Compare ordinary EHR optimization, staffing, authorization simplification and referral coordination; stage investments.

### Small community health-center example

Medicare FQHCs generally receive [prospective payment](https://www.cms.gov/medicare/payment/prospective-payment-systems/fqhc_pps) for eligible encounters; Medicaid arrangements vary. AI conversations do not automatically qualify. Safely avoided visits can reduce revenue.

Hypothetical health center: 10 clinicians, 15,000 annual encounters and 5,000 optional assisted navigation contacts. Illustrative incremental first-year USD assumptions, not actual market prices or reimbursement rates:

| Resource | Arithmetic | Annual cost |
|---|---:|---:|
| Limited scribe licenses | 5 × $100 × 12 | $6,000 |
| Shared navigation software | 5,000 contacts × $0.50 | $2,500 |
| Integration, language access, validation and training | fixed | $12,000 |
| Human eligibility and referral navigation | 500 hours × $30 | $15,000 |
| Receiving appointment and transport reserve | fixed | $10,000 |
| **Total** | no cash offsets assumed | **$45,500** |

The $0.50/contact assumption is a constrained sensitivity, not a quote or demonstrated safe price. At $4/contact the budget is $63,000. Avoiding 300 otherwise billable visits at an assumed $80 contribution loses $24,000, making net cash −$69,500 (−$87,000 at $4/contact). Filling freed slots with appropriate care offsets lost volume but not program cost. No new funding is assumed.

Compare with a $45,500 conventional navigator/eligibility and appointment-improvement package. Measure retained eligible coverage, appropriate completed care, clinician and navigator minutes, missed urgent cases, household costs and the effect on clinic liquidity. No approval or partner is implied.

## 8. Receiving capacity, consumer protection and the safety net

The US is not uniformly high-resource. HRSA reports 152 rural hospital closures between 2010 and 2025 ([rural hospital programs](https://www.hrsa.gov/rural-health/grants/rural-hospitals)), and more than 32.7 million people receiving care in HRSA-funded health centers in 2025 ([health center program impact](https://bphc.hrsa.gov/about-health-centers/health-center-program-impact-growth)). Use local [health professional shortage-area data](https://data.hrsa.gov/topics/health-workforce/shortage-areas/dashboard) and service-level staffed capacity, not national average physician supply. A rural referral with a three-hour round trip, no network specialist or unaffordable copayment remains incomplete. Closures and shortage designations do not themselves establish an AI benefit.

Compare nurse advice, community navigation, teleconsultation, transport and staff. Measure affordable, appropriate completed appointments and coverage continuity. Preserve walk-in, phone and interpreter access; connect uninsured patients to available assistance. [CMS unwinding guidance](https://www.cms.gov/aian-unwinding) illustrates continuity problems, not current churn rates.

### Medicaid community engagement and coverage continuity: immediate 2027 priority

Under the June 1, 2026 [CMS interim final rule](https://www.cms.gov/newsroom/fact-sheets/medicaid-community-engagement-requirement-certain-individuals-interim-final-rule-comment-period-cms), applicable states generally must implement the new requirement by January 1, 2027 or earlier. Certain nonpregnant adults aged 19–64 in the expansion group or specified demonstrations, not entitled to or enrolled in Medicare, must demonstrate qualifying activity (generally 80 hours/month), qualifying income or at least half-time education; exclusions include specified caregivers, medically frail people and other groups. Verification occurs at application and renewal, with state options for frequency and qualifying months. If compliance cannot be verified, the state must provide notice and 30 calendar days to show compliance or exclusion. Check state-specific implementation and exemptions rather than applying a blanket rule to all Medicaid members.

CMS's [November 13, 2026 transition announcement](https://www.cms.gov/newsroom/press-releases/cms-announces-hold-harmless-period-strengthen-medicaid-work-requirement-systems-improve-beneficiary) allows states to suspend adverse coverage actions solely for noncompliance through June 30, 2027, while continuing eligibility assessment. The [state director letter SMD 26-006](https://www.medicaid.gov/Federal-Policy-Guidance/Downloads/smd26006.pdf) requested notice by December 11. As of the deadline, [Stateline reported at least 30 of 44 affected states and jurisdictions had opted in](https://stateline.org/2026/12/11/majority-of-states-need-to-delay-enforcing-work-requirements-on-medicaid-populations/). Kentucky's [official guidance](https://khbe.ky.gov/enrollment/pages/medicaidworkce.aspx) confirms the transition; [December 12 AP reporting](https://apnews.com/article/9353a33320952fce5d8ed03ed9c6deb2) records Ohio's decision to opt in and Indiana's decision to decline. These supersede earlier reports that Kentucky and Ohio would forgo it. Reported state elections are not necessarily final CMS approvals; verify the current state mitigation plan, renewal timing, exemptions and any applicable court orders. The transition is not a nationwide postponement or permanent exemption.

Offer human-supported help gathering evidence, identifying exclusions and responding to notices. Use reliable state data lawfully; minimize collection and distinguish verified records from AI suggestions. As a program standard prohibit autonomous coverage termination, medical-frailty determination, fabricated documentation or treating missing data as noncompliance. Preserve official eligibility authority, human escalation and appeal. Track erroneous decisions, procedural disenrollment, coverage gaps, disrupted treatment, disparities and navigator workload.

Disclose operator affiliation and incentives; offer medically appropriate options, not financially preferred or sponsored routes. Distinguish estimated price, allowed amount, charge and patient liability. [CMS hospital price transparency](https://www.cms.gov/priorities/key-initiatives/hospital-price-transparency) does not guarantee the final bill. Never prioritize cost over urgency. For covered hospital presentations, preserve EMTALA screening by qualified personnel, stabilization and transfer; do not replace or delay the examination or improperly discourage presentation. Remote pre-arrival advice has different legal triggers. Verify patient location and clinician practice authority, assess state practice acts, and ensure interpretation and critical translation review. These are deployment gates.

Invite patient-selected AI histories with consent, separating hypotheses from observations. Correct errors without blaming patients; test actual user decisions, privacy, emergency escalation, consumer claims and complaints. Provide human alternatives regardless of ability to buy AI access.

## 9. A first-year roadmap for a US health system

The implementation plan is a decision sequence rather than a purchase schedule. Every stage has a named decision owner, a comparison and a stop condition.

| Stage | Deliverable and owner | Gate |
|---|---|---|
| Days 1–30 | CEO/board designate accountable clinical, financial, operational, patient and compliance leads; CFO maps payer mix, contracts and actual cash flows; quality lead defines priority pathway and eligible denominator | No selection based only on vendor benchmark or revenue projection |
| Days 31–60 | CMIO/CIO inventory authorized data and interfaces, payer API readiness, authoritative action receipts and fallback; compliance reviews intended-use scope, state and federal applicability; patient representatives test accessibility | No deployment with unresolved high-consequence regulatory or data-use issues, including EMTALA, interstate licensure, language access and applicable consumer-data duties |
| Days 61–100 | Operations and clinical leads run representative shadow evaluations and a conventional redesign comparator; CFO measures baseline minutes, claims, denials, patient cost and receiving capacity | Predefined correctness, workflow, equity and safety criteria; no unsupervised high-risk execution |
| Months 4–6 | Launch one or two bounded workflows with actual monitoring and funded response; retain urgent and manual routes; reconcile authorizations and orders with actual care | Independent review of material errors, escalation, adverse events and unresolved cases |
| Months 7–9 | Compare actual incremental cost, net capacity, eligible-cohort completion, safety and patient cost; test contract funding and reimbursement only within confirmed rules | Expand only if gains survive rework and workload transfers |
| Months 10–12 | Publish internal or appropriately aggregated outcomes and payer/provider joint metrics; revalidate version changes; board decides expand, revise, stop or switch | Report adverse/null results, cash versus capacity and accountable owners |

Before autonomous actions, verify permissions, identity, source evidence, authoritative receipts, bounded retries and recovery. Test wrong patient/payer, changed interfaces, inappropriate denials and missing receiving services. Contract for audit, portability, rollback and replacement.

Score appropriate completion, treatment time, missed urgency, denials/appeals, household burden, work by role, spending by payer/provider/patient and response capacity. Stratify access and outcomes with privacy safeguards; compare affordable conventional improvements.

By 2030, aim for repeatable evaluation, replaceable tools and interoperable administration. By 2040, validated routine information and transaction work could be widely available while scarce clinical resources serve complex and physical needs. Judge success by appropriate care for all patients, including rural, uninsured and high-cost groups.

## Sources and review requirements

Clinical claims use the global ledger; US institutional statements cite official sources and dated reporting. Budgets are illustrations. US clinicians, payer/provider operators, economists, legal experts and safety-net representatives should independently review scope, costs, evidence and local applicability. No endorsement or clearance is claimed.