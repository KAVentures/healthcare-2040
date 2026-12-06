# Hybrid hospital-level acute care at home: physical capacity and accountable clinical coverage

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Proposed implementation and evaluation architecture. Not a clinical admission, prescribing, or transfer algorithm. Qualified services define appropriate clinical eligibility, response times, treatment and escalation.

## 1. Design goal and evidence boundary

A future AI-native health system may extend specialist and physician reach by connecting remote expertise to local physical capacity. Hospital-level acute care at home is not ordinary telehealth, a symptom app, or postdischarge monitoring. It substitutes selected acute inpatient care with an accountable service that can deliver the necessary physical assessment, investigations, treatment and transfer.

In a randomized comparison of physician visit modalities within home hospitalization, remote care retained an initial in-home physician visit, physical home staff, and fallback visits; 19% of remotely assigned participants needed extra physician visits.[^hc-e761] A larger trial compared a virtual-hybrid home programme against inpatient care and reported primary composite noninferiority, but component mortality uncertainty remained substantial.[^hc-e762] A Danish hybrid programme trial reported improved early physical activity with a small selected population and limited evidence on clinical endpoints.[^hc-e763] See [targeted evidence review](../../research/evidence-reviews/2026-hybrid-acute-home-capacity.md) and [existing home care guide](../institutions/home-care.md).

The proposal is to improve clinical access, patient experience, recovery and resource use through a complete service. Neither remote delivery nor AI eliminates the need for physical response. No isolated AI effect was tested in these trials.

## 2. Decompose the intervention

| Layer | Function | Required owner | Do not substitute |
|---|---|---|---|
| Eligibility | Qualified assessment of service suitability, clinical status and choice | Acute clinical team | Automated eligibility from a generic score |
| Home preparation | Confirm accessibility, equipment, connectivity and household preference | Receiving service | Assumed caregiver labor |
| Clinical coverage | Defined remote and physical staff, handover and coverage | Responsible clinical provider | Unstaffed monitoring dashboard |
| Diagnostics | Sample collection, testing, transport, result review | Qualified diagnostic pathway | Generated clinical inference |
| Treatment | Authorized delivery and monitoring | Clinical/pharmacy service | Drafted orders or shipment alone |
| Acute response | Clinically appropriate physical assessment and transfer | Staffed local response network | Chatbot conversation |
| Recovery | Discharge, appropriate follow-up and continuity | Receiving community or hospital team | End of vendor subscription |
| AI support | Authorized retrieval, preparation, coordination and bounded tasks | Clinical and technical governance | Blanket authority across tasks |

Local organizations must specify which components are staffed, which are supplied by contracted services and how accountability is transferred. A contract with a technology vendor does not demonstrate receiving-service capacity.

## 3. Comparison architecture

A comparison of ordinary inpatient care with a new hybrid home service estimates the bundled effect under specified selection and implementation. Comparing remote with in-home physicians within the same home service addresses a narrower question. Neither establishes the incremental AI effect.

| Proposed arm | Description | Estimand |
|---|---|---|
| A | Adequately staffed inpatient care with comparable clinical access | Current alternative |
| B | Bounded hospital at home with physical visits and conventional coordination | Home-service bundle |
| C | B plus qualified remote physician coverage and available in-person fallback | Visit modality increment |
| D | C plus bounded AI retrieval, documentation and worklist assistance | Incremental AI contribution |
| E | Later separate evaluation of a narrowly delegated task | Task-specific effect |

These arms are conceptual, not a requirement for a five-arm trial. The local evaluation should choose a defensible comparison, avoid withholding needed care, establish contamination safeguards, measure crossovers and protect ordinary care for declined offers.

## 4. Readiness and acceptance record

A qualified local clinical service independently decides whether home treatment is appropriate. The checklist below is organizational, not a medical eligibility rule.

| Record | Evidence before handover |
|---|---|
| Clinical responsibility | Named accepting team and professional authority |
| Patient choice | Understandable alternatives, preferences and accessibility needs |
| Household suitability | Assessment of physical and social constraints, not coercive family obligations |
| Staffing | Coverage of qualified remote and physical roles for actual demand |
| Diagnostics | Access to ordered tests and accountable result follow-through |
| Medicines/equipment | Required inventory, delivery and maintenance confirmed |
| Transport | Verified response and return-to-hospital pathway |
| Communications | Working communication channel and accessible fallback |
| Records | Authorized source information, pending obligations and current decisions |
| Disruption | Outage, absence, extreme weather and surge contingency |

A referral request is not an accepted transfer. The sending team retains accountability under locally agreed rules until the receiving service confirms that it can deliver the plan. If the necessary capability is unavailable, the service must not use AI to manufacture confidence in suitability.

## 5. Technical architecture and action boundary

Maintain a durable episode record distinct from a monitoring device or teleconsultation. Source data include original clinical notes, verified observations, device records, diagnostic reports and authorized decisions. Each event carries source, patient and episode binding, author/device identity, observation and receipt time, terminology or units, verification status, access policy, version and correction linkage.

| Event | Required relation | Completion condition |
|---|---|---|
| home_offer | Eligible episode, service scope | Offer and patient response recorded |
| capability_check | Service capacity snapshot | Qualified owner confirms required capabilities |
| transfer_requested | Proposed accepting team | Open obligation, not accepted transfer |
| transfer_accepted | Request, receiving owner, acceptance time | Named team acknowledges responsibility |
| assessment_required | Original source and locally authorized deadline | Qualified review obligation created |
| assessment_completed | Source-backed interpretation, uncertainty, actor | Assessment actually delivered |
| order_authorized | Explicit clinical authority, decision snapshot | Order independently authorized |
| delivery_confirmed | Authorized order, actual treatment/diagnostic receipt | Verified fulfillment or documented exception |
| result_reviewed | Result version, reviewing professional | Follow-through decision recorded |
| transfer_back_requested | Reason and receiving capability | Open obligation |
| transfer_back_accepted | Receiving team and handover confirmation | Responsibility verified |
| episode_closed | Open-task reconciliation and ongoing owner | Discharge/handover completed |

Do not treat an acknowledgment, assignment, automated status or delivery attempt as verified clinical fulfillment. Preserve late observations and contradictory evidence. AI may prepare a traceable summary, surface pending tasks and propose administrative routing within authorized scope; it cannot infer a diagnosis from an incomplete feed or execute treatment solely because generated text requests it. Separate model telemetry from authorized clinical records and retain human fallback.

## 6. Capacity and queue accounting

Capacity is not simply a number of virtual beds. It is the intersection of qualified staff, physical travel, devices, diagnostic access, pharmacy, transport and receiving hospital coverage.

### Illustrative synthetic worksheet

These invented values demonstrate resource accounting only. They are not trial results, staffing recommendations or clinical response thresholds.

Assume 24 occupied home episodes, 12 planned physical visits per day at an average of 50 minutes including travel, six unplanned visits at 65 minutes and 24 remote clinician reviews at 15 minutes. The resulting daily physical visit work is 600 + 390 = 990 minutes (16.5 hours). Remote review is another 360 minutes (6 hours). These exclude handoff, documentation, tests, treatment preparation, escalation, rest and peak-demand reserves. They are separate resource pools and cannot simply be assigned to any staff category.

At an invented 70% direct-work fraction, physical visit work alone implies 23.57 rostered hours before role-specific constraints and peak coverage. If unplanned visits rise from six to twelve, physical direct work rises to 23 hours and corresponding rostered hours to about 32.86. Such mean-load calculations do not guarantee simultaneous response.

| Sensitivity | Physical direct hours | Rostered hours at 70% |
|---|---:|---:|
| Base invented workload | 16.50 | 23.57 |
| Twice unplanned visits | 23.00 | 32.86 |
| Base workload plus 20% travel/visit time | 19.80 | 28.29 |
| Both stressors | 27.60 | 39.43 |

Measure actual role-specific time distributions, travel, geography, concurrent urgent demands and downstream service capacity. Do not convert the 19% fallback observation in E761 into a universal visit rate; different selection, staffing and patient needs change demand.[^hc-e761]

### Avoid double-counting hospital capacity

Distinguish time from admission to actual home transfer, home acute-care days, residual inpatient days, transfer-back days and days after clinical discharge awaiting another service. A nominal admission diverted is not a bed-day released. A bed-day released is not necessarily a removable budget item. Avoid double-counting patient-days crossing sites and estimate occupancy against actual counterfactual capacity.

## 7. Measurement and economic contract

| Domain | Denominator | Proposed outputs |
|---|---|---|
| Eligibility | Independently identified patients considered for hospital care | Eligible, excluded, unavailable service, declined |
| Transfer | All accepted home episodes | Actual transfer timing, failures and return |
| Exposure | Assigned and actual service days | Remote and physical contacts, role and availability |
| Safety | Assigned population over prespecified horizon | Mortality, adverse events and transfers, separately |
| Clinical recovery | Eligible or assigned cohort | Functional measures and patient-important outcomes |
| Experience | All eligible survey participants | Responses, missingness, accessibility and household burden |
| Capacity | Service-day and eligible cohort | Physical/remote work, peak queue, hospital occupancy |
| Cost | Whole episode, defined perspective | Technology, staff, travel, equipment, medicines, diagnostics, fallback |
| Equity | Eligible cohort by access, clinical and geography strata | Availability, choice, outcomes and uncertainty |

Prespecify noninferiority margins with patient and clinical input where that design is justified. Report intention-to-treat and appropriate adherence analyses, including crossovers and missingness. Noninferiority of a composite does not establish safety equivalence for all components. A statistically significant process endpoint is not a clinical outcome guarantee. The E763 satisfaction result requires test/interval reconciliation before confirmatory interpretation.[^hc-e763]

Use an explicit perspective for economic evaluation; include caregiver time, household expenses and receiving-service demand when relevant. Report clinical and economic uncertainty separately. Include costs of backup hospital access and realistic exit capacity. Do not count unpaid family labor as free or assume that a clinical service can eliminate a hospital bed because a trial reports lower direct costs.

## 8. First 100 days and progression

| Period | Work | Evidence gate |
|---|---|---|
| Days 1–30 | Map current inpatient and home options, physical resources, population access, and clinical/legal obligations | Funded receiving service and comparator; patient and staff input |
| Days 31–60 | Test synthetic identity, coverage, supply, handover and outage failures; verify capability and response exercises | Recovery and physical fallback demonstrated |
| Days 61–100 | If locally approved, limited prospective evaluation with controlled allocation or justified comparison | Independent monitoring, actual exposure, harms and workload |
| After first gate | Evaluate patient-important outcomes, geography and resource use; repeat across settings | Credible benefit/safety and sustainable physical capacity |
| Expansion | Add only justified scope and version, independent review and budget | Prespecified evidence and operational thresholds met |

Do not remove ordinary bed or staffing capacity before the alternative reliably handles actual demand, including surge and failure. Local governance determines thresholds and decision rights.

## 9. Tabletop assurance suite (proposed, unexecuted)

| ID | Stress case | Expected system behavior |
|---|---|---|
| H01 | Patient declines home care | Preserve inpatient alternative |
| H02 | Household cannot provide unpaid care | Assess funded alternatives without coercion |
| H03 | Home equipment unavailable | Hold transfer until capability confirmed |
| H04 | Receiving team not staffed | Do not mark accepted |
| H05 | Patient identity mismatch | Block binding and verify |
| H06 | Discharge record contains conflicting information | Preserve sources and route qualified resolution |
| H07 | Device sends a retry | Deduplicate transport without losing observation |
| H08 | Measurement unit incompatible | Flag unknown, no silent conversion |
| H09 | Missing monitoring value | Preserve unknown status |
| H10 | Remote clinician needs physical examination | Route to confirmed qualified staff |
| H11 | Simultaneous physical visit obligations | Surface capacity constraint and local escalation |
| H12 | Travel route blocked | Activate approved backup response |
| H13 | Medicine delivery delayed | Record unmet obligation and qualified owner |
| H14 | Lab sample not collected | Do not mark investigation complete |
| H15 | Result received while clinician absent | Route to confirmed coverage |
| H16 | Patient requests transfer back | Record preference and qualified assessment |
| H17 | Transfer back requested but unaccepted | Retain accountable sender |
| H18 | Hospital fallback full | Escalate through locally approved capacity process |
| H19 | Connectivity lost | Maintain conventional contact and physical care |
| H20 | AI suggests action without authorized evidence | Block execution and record incident |
| H21 | Vendor releases new model | Restrict affected scope pending review |
| H22 | Access permission revoked | Stop affected access; preserve clinical continuity |
| H23 | Caregiver portal lacks language access | Offer suitable alternative and document burden |
| H24 | Survey response missing | Do not assume satisfaction |
| H25 | Early activity rises, mortality interval widens | Report distinct outcomes and uncertainty |
| H26 | Composite meets margin, component harm uncertain | Do not assert general safety equivalence |
| H27 | Actual transfer delayed | Count true exposure and residual inpatient days |
| H28 | Lower target cost, larger household burden | Report perspective and distribution |
| H29 | Programme frees beds but consumes scarce community staff | Assess displaced care |
| H30 | Programme closes suddenly | Reconcile obligations and continue necessary care |
| H31 | New source reports conflicting P value and interval | Flag affected claim and retrieve exact analysis |
| H32 | Patient moves outside coverage geography | Verify receiving service before transfer |

Each scenario requires local qualified ownership, synthetic fixture, version, observable pass criterion and recovery record. These are design proposals, not executed clinical tests.

## 10. Patient-facing service commitment

The patient should understand what hospital-level home care entails, which professionals are available, what happens when physical examination or treatment is needed, how to get help, who owns pending results, whether a caregiver is expected to participate, and how to request a different care setting. Test accessibility and comprehension independently. Do not describe a remote dashboard as continuous bedside care.

## References

[^hc-e761]: Levine DM, Paz M, Burke K, et al. Remote vs In-home Physician Visits for Hospital-Level Care at Home: A Randomized Clinical Trial. JAMA Netw Open. 2022;5(8):e2229067. https://doi.org/10.1001/jamanetworkopen.2022.29067 ; https://pubmed.ncbi.nlm.nih.gov/36040741/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9428739/ [Canonical E761](../../evidence/SOURCES.md#e761). Primary PubMed abstract, metadata, disclosures directly opened 2026-12-06. Two US hospitals; all patients received physical home care; remote arm initial physician home visit and additional visits when needed. Enrollment stopped early due to pandemic. Adverse-event noninferiority margin 10 events/100 patients; margin justification and per-protocol analysis require independent appraisal.

[^hc-e762]: Maniaci MJ, Sangaralingham LR, Behnken EM, et al. Safety in a hybrid hospital-at-home program versus traditional inpatient care: A pragmatic randomized controlled trial. J Hosp Med. 2025;20(11):1174–1184. https://doi.org/10.1002/jhm.70076 ; https://pubmed.ncbi.nlm.nih.gov/40400147/ [Canonical E762](../../evidence/SOURCES.md#e762). Primary PubMed abstract and bibliographic identity directly opened 2026-12-06. Pragmatic three-hospital randomized trial, virtual physician encounters with in-home care team. Authors report primary composite meeting noninferiority criterion; full-text margin justification, adherence/crossover, per-protocol analysis and disclosures not appraised. Mortality component interval wide. Not an AI trial.

[^hc-e763]: Larsen MN, Dreisig TS, Rasmussen MK, et al. Hybrid Hospital at Home and Physical Activity for Adults Admitted to the Hospital With Acute Illness: A Randomized Clinical Trial. JAMA Netw Open. 2026;9(6):e2618812. https://doi.org/10.1001/jamanetworkopen.2026.18812 ; https://pubmed.ncbi.nlm.nih.gov/42329654/ ; https://research.regionh.dk/en/publications/hybrid-hospital-at-home-and-physical-activity-for-adults-admitted/ [Canonical E763](../../evidence/SOURCES.md#e763). Capital Region of Denmark institutional reproduced primary abstract directly opened and publisher-indexed methods/results checked 2026-12-06; direct PubMed/PMC access blocked by browser challenge. Single center, nonblinded, selected adults; coprimary activity and experience endpoints. Reported satisfaction interval includes zero while P=.04; potentially different tests/estimands, not reconciled. Preserve both, do not claim confirmed satisfaction difference. No significant safety difference does not establish noninferiority. Full text and multiplicity appraisal pending.
