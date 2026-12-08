# HIV treatment continuity and confidential digital assistance

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Proposed implementation framework; not clinical treatment instructions. [Evidence review](../../research/evidence-reviews/2026-hiv-treatment-continuity.md).

## 1. Design objective

Support reliable access to ART, longitudinal laboratory monitoring, qualified review and confidential return to care. WHO's reported treatment gap motivates access improvements, not a prediction of AI effect. [^hc-e798] Treat differentiated service delivery as a care configuration, not a synonym for automation.

| Comparator | Configuration | Question |
|---|---|---|
| A | Existing care with protected necessary services | Baseline access and outcomes |
| B | Strengthened conventional medicine supply, laboratory logistics, patient navigation and differentiated care | Value of non-AI improvements |
| C | B plus consented rule-based reminders and clinical decision support | Incremental digital benefit |
| D | C plus bounded AI assistance in information reconciliation or drafting | Incremental AI benefit with equal resources |

VITAL supports a particular bundled digital service's noninferiority, not the superiority of D. [^hc-e350] WelTel Kenya1 provides evidence for human-linked communication; WelTel Retain and the South African trial demonstrate that additional messaging need not improve retention or return. [^hc-e799][^hc-e800][^hc-e801]

## 2. Workflow and accountability

| Stage | Owner | Required evidence and exception |
|---|---|---|
| Enrollment and preferences | Clinical team | Verified identity, voluntary contact consent, acceptable channel, language, safe contact times; non-digital alternative |
| Medicine continuity | Pharmacy and programme | Actual dispensing or confirmed alternative supply, quantity and availability; shortage escalated |
| Monitoring | Clinic and lab | Ordered test, specimen identity, receipt, valid result and qualified review; missing remains open |
| Review | Qualified clinical team | Clinical interpretation and documented plan; no autonomous regimen changes |
| Outreach | Named navigator | Contact according to preference, delivery distinct from receipt, response and actual support |
| Transfers | Sending and receiving teams | Confirmed receiving service and care continuity; pending transfer not automatic loss |
| Exit | Clinical owner | Documented outcome, relevant follow-up and reconciled outstanding work |

Maintain a time-bounded queue of unresolved obligations by severity. Do not infer nonadherence from a missed visit alone or successful treatment from a message. Do not disclose diagnosis in a notification unless the person explicitly chooses an appropriate channel and content. Respect opt-out and refusal; retain care access. Use approved local protocols for urgent escalation, pregnancy, children, suspected treatment failure and other complex situations.

## 3. Technical and operational contract

Record source and time of medicine dispensing, laboratory result, patient preference and clinical decision separately. Use a minimum-necessary access model, versioned clinical rules, encrypted communications where suitable and role-based audit. For shared or recycled numbers, confirm channel suitability before any sensitive communication. Avoid embedding diagnosis in ordinary notifications or unverified contact details. Maintain a revocable preference record and ensure every automated action checks its current state. Do not send free-form generated patient messages without configuration-specific clinical and privacy approval.

Use deterministic identity reconciliation; no merge solely on similar names or contact numbers. Preserve correction history and conflicting results. Offline sites maintain a durable queue and reconciliation process. Acknowledgement from a technical gateway is not clinical review. Separate clinical escalation policy from generative components. A model may not alter treatment orders, approve eligibility or silently close unresolved tasks. Require outage drills, vendor exit, local security review and named response coverage.

## 4. Illustrative capacity scenario

Synthetic programme assumptions: 5,000 active patients, 800 follow-up contacts due monthly, 70% eligible and consenting to digital contact. Of 560 digital contacts, suppose 15% have failed delivery (84); 20% of the other 476 require qualified follow-up (95.2 expected), and 240 contacts need the ordinary non-digital route. At 8 minutes per failed-delivery reconciliation, 15 minutes per qualified digital follow-up and 12 minutes per ordinary contact, expected work is 11.2, 23.8 and 48 hours respectively: 83 hours in total before clinical visits, failed laboratory results, urgent events or repeat attempts. These are assumptions, not study estimates. At 30% failed delivery, 168 require reconciliation and 78.4 expected delivered contacts need qualified follow-up; the same calculation gives 22.4 + 19.6 + 48 = 90 hours. These are expected workload totals, not guaranteed capacity. Failed delivery may create additional ordinary contact work, not included here; if each of the 168 failures additionally needs a 12-minute ordinary contact, add 33.6 hours, for 123.6 hours. Do not equate reconciliation with completed clinical contact. Staff capacity, shift coverage and privacy safeguards must be tested before expanding outreach.

Cost separately by payer, provider and household: medicine procurement and logistics, laboratory turnaround, staff roles, telecommunications, infrastructure, patient travel and lost work. Compare additional cost per appropriately treated and retained person, and documented clinical outcomes, with uncertainty. Avoid treating lower marginal message cost as lower system cost. VITAL found no significant reduction in clinic visit rates; do not assume replacement of visits or staff. [^hc-e350]

## 5. Prospective evaluation

Prespecify a service population including patients without reliable phones, people who decline digital contact, interrupted access and transferred care. Record drug supply, missed or delayed dispensing, timely qualified review of results, engagement, documented viral suppression with the exact laboratory threshold and time window, patient burden, confidentiality incidents, and serious outcomes. Show the missing-result category; do not equate it with known virological failure or remove it from the population. Report intention-to-offer and conditional technical measures separately. An active comparator should retain routine outreach and necessary care. Use a clinically justified noninferiority margin only when the purpose is to preserve outcomes while improving another measured dimension; do not import VITAL's margin uncritically. Analyze clustering, repeated visits, policy changes and competing outcomes.

## 6. Implementation sequence

| Time | Deliverable and gate |
|---|---|
| Days 1–30 | Patient/community co-design, baseline medicine/lab access, contact privacy review and conventional bottleneck analysis |
| Days 31–60 | Identity and contact verification, offline and stockout drills, staffed receiving queues, comparator and evaluation plan |
| Days 61–100 | Limited voluntary pilot only after local approval; reconcile failed contact and laboratory obligations, measure burden |
| Months 4–12 | Comparative service outcomes and economic assessment, independent review, public aggregate accountability with privacy protections |
| Toward 2040 | Scale evidence-supported access and continuity mechanisms, with optional AI where incremental benefit is demonstrated |

## References

[^hc-e350]: Tschumi N, Lerotholi M, Kopo M, et al. Integrating clinical decision support and mobile health for differentiated HIV service delivery in Lesotho (VITAL): a cluster-randomised non-inferiority trial. eClinicalMedicine. 2026;94:103850. https://pubmed.ncbi.nlm.nih.gov/42005925/ ; https://doi.org/10.1016/j.eclinm.2026.103850 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13084333/ [Canonical E350](../../evidence/SOURCES.md#e350). Full primary PMC HTML, Methods, Tables 2–3 and Discussion inspected 2026-12-08; supersedes abstract-only access note, not independent appraisal. NCT04527874; 18 clinics, modified ITT, bundle versus enhanced digital documentation. Missing results, guideline changes, cluster imbalance and secondary multiplicity require appraisal.

[^hc-e798]: World Health Organization. WHO calls for equitable access to HIV services and innovations to end AIDS. 30 November 2026. https://www.who.int/news/item/30-11-2026-who-calls-for-equitable-access-to-hiv-services-and-innovations-to-end-aids [Canonical E798](../../evidence/SOURCES.md#e798). Official dated HTML inspected 2026-12-08. Rounded global 2025 estimates, not measured individual outcomes or forecast of AI benefit.

[^hc-e799]: Lester RT, Ritvo P, Mills EJ, et al. Effects of a mobile phone short message service on antiretroviral treatment adherence in Kenya (WelTel Kenya1): a randomised trial. Lancet. 2010;376(9755):1838–1845. https://doi.org/10.1016/S0140-6736(10)61997-6 ; https://pubmed.ncbi.nlm.nih.gov/21071074/ [Canonical E799](../../evidence/SOURCES.md#e799). Primary PubMed abstract and bibliographic record checked 2026-12-08; NCT00830622. Adults starting ART; human nurse communication, not AI; full-text appraisal pending.

[^hc-e800]: van der Kop ML, Muhula S, Nagide PI, et al. Effect of an interactive text-messaging service on patient retention during the first year of HIV care in Kenya (WelTel Retain): an open-label, randomised parallel-group study. Lancet Public Health. 2018;3(3):e143–e152. https://doi.org/10.1016/S2468-2667(17)30239-6 ; https://pubmed.ncbi.nlm.nih.gov/29361433/ [Canonical E800](../../evidence/SOURCES.md#e800). Primary PubMed abstract, metadata and conflict statement checked 2026-12-08. NCT01630304; separate randomized trial from E799, different endpoint and population; co-investigator financial/professional interests disclosed.

[^hc-e801]: Njuguna C, Mistri P, Long L, et al. Behaviourally-Informed Two-Way Text Messaging to Improve Return to HIV Care in South Africa: Evidence from a Randomised Controlled Trial. AIDS Behav. 2025;29(11):3661–3672. https://doi.org/10.1007/s10461-025-04808-6 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12500771/ ; https://pubmed.ncbi.nlm.nih.gov/40643830/ [Canonical E801](../../evidence/SOURCES.md#e801). Primary PMC HTML abstract, methods and discussion inspected 2026-12-08. PACTR202202748760768; active one-way comparator, routine tracing in both groups, English messages and recorded phone eligibility. Published report, not separate replication of 2024 preprint.
