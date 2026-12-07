# Dementia care and caregiver continuity: support without substitution

Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.

7 December 2026 | Proposed implementation framework; local clinical and legal review required. [Evidence review](../../research/evidence-reviews/2026-dementia-caregiver-continuity.md).

## Purpose

Design longitudinal care that protects the person's agency, supports voluntary caregivers and delivers actual clinical and social care. Digital reminders and AI-assisted psychoeducation are candidate adjuncts, not universal substitutes. D-CARE had null primary outcomes, while Care Ecosystem reported selected benefits. PDC30's early effects were against a waitlist and SMART4MD had analytic and missingness limitations. [^hc-e776][^hc-e777][^hc-e778][^hc-e779][^hc-e780]

## Distinct pathways

- Cognitive assessment: support accessible referral, history and follow-up; no automated diagnosis, capacity determination, medication change or ruling out reversible causes.
- Longitudinal support: jointly chosen goals, named coordinator, clinical assessment as indicated, practical help and receiving-service accountability.
- Caregiver support: confidential optional education, respite access, wellbeing assessment and an independent route to assistance; never presume unlimited family capacity.
- Transition and crisis response: route new or rapidly changing concerns to appropriately qualified local services. Do not equate a message acknowledgement with actual clinical assessment.

## Service configurations to evaluate

| Configuration | Design | Boundary |
|---|---|---|
| A | Improved conventional coordinator and social-care navigation | Human comparator, same access and follow-up |
| B | A plus conventional accessible reminders and optional education | Verify device capability, support and chosen involvement |
| C | B plus bounded AI-generated explanations or request routing | Match staff and pathway; test incremental effect; no diagnosis or treatment authority |
| D | Caregiver programme plus or minus a chatbot | Same content, contact route and eligibility; measure incremental component, not overall bundle as AI benefit |
| E | Alternative home, day-service or institutional support | Patient preference, professional assessment, affordability and local capacity |

Keep B/C and D separate because they target different outcomes. All configurations retain necessary human care.

## Workflow, consent and provenance

1. Establish the person's preferred communication, goals and current needs. Invite participation using accessible language. Identify the legally relevant decision-making process locally; a diagnosis is not a blanket grant of authority to a relative or tool.
2. Record patient and caregiver separately, including independent consent, contact permissions, voluntary role, limitations on disclosure and who supplied each observation. If a supporter changes, recheck permissions and continuity rather than discarding the patient episode.
3. Build the clinical/social-care plan with named accountable services, deadlines, resources and actual receiving acknowledgement. Include a human alternative and an accessible path when devices fail.
4. Offer optional assistive features only within a documented scope. Reminders must link to the current verified plan; AI explanations must identify uncertainty and distinguish information from advice.
5. Collect support requests with a severity/urgency pathway approved locally; unresolved, conflicting or concerning information routes to qualified human review. Keep confidential caregiver-support requests separate from the shared patient record unless disclosure is authorized or required.
6. Confirm delivery, not merely referral, and review whether the support is burdensome, beneficial or unwanted. Maintain a route to revise or withdraw participation without loss of routine care.
7. For transitions, confirm which team is taking responsibility, required medication or equipment reconciliation and the next contact. Do not infer completion from an automatically generated summary.
8. For research, maintain separate patient and caregiver outcome streams, including participant-specific withdrawal, death, missingness, institutional care and change of supporter.

## Technical reference design

Use versioned records for patient episode, authorized representative role, consent scope, goal, care-plan item, referral obligation, receiving acknowledgement, escalation, outcome observation and source provenance. Suggested state machine: created → authorized → accepted by receiver → delivered or unresolved → independently reconciled; canceled and declined are distinct from fulfilled. Preserve audit history and correction reason. Access rules apply to the individual record and recipient; do not expose private caregiver conversations simply because both people belong to a dyad.

A generated explanation cannot itself establish consent, legal status, medical decision, or completed work. Store model/version and approved task boundaries, not continuous household audio/video by default. Local legal, safeguarding, privacy and security reviewers must establish the actual permitted data uses and emergency procedures.

## Economics and workload: synthetic illustration

A programme receives 500 eligible dyads, 60% choose assisted support, initial coordinator time is 30 minutes per participating dyad, and 40% request an additional 60 minutes. Required coordinator time is 300×(30+0.40×60)=16,200 minutes (270 hours), excluding routine care, urgent response, training and reserve.

If 450 dyads participate and 55% request an additional hour, the equivalent requirement is 28,350 minutes (472.5 hours). A 400-hour allocation leaves 72.5 hours unfunded before other duties. Demand expansion is not net capacity gain. These stipulated values are not patient forecasts or staffing guidance.

Use a perspective-specific ledger: payer expenditure, provider cash, qualified work, municipal/social-care capacity, voluntary caregiver time, travel and patient cost. Do not monetize involuntary caregiver work as a system saving. Report net improvement in chosen goals and separately measured caregiver burden, rather than a weighted dyad total that hides trade-offs.

## Evaluation and rollout contract

- Register active alternatives and exact service configuration, source version, role permissions, intended population and minimum meaningful effects.
- Define patient-specific outcomes (chosen goal attainment, quality of life, function, safety, time to appropriate support) and caregiver-specific outcomes (strain, wellbeing, hours, choice, unmet need) separately.
- Document days-at-home alongside care preference, death, hospital and institutional use; a larger value is not automatically preferred by every individual.
- Prespecify handling of death, proxy reports, changes of caregiver, missing data and crossover. Report denominator at each follow-up and use sensitivity analyses appropriate to the estimand.
- Include people without available family caregivers in a separate service design and evaluate access, rather than assuming evidence from dyads transfers automatically.
- Monitor request response, completed referrals, false reassurance, confidentiality, accessibility, workload and unintended coercion. Assess patient- and caregiver-reported harms independently.
- Test incremental AI against the same support programme. Any significant model, content or scope change requires new review.
- Use locally chosen clinical, equity, budget and workload gates. Begin with controlled implementation, expand only when actual receiving capacity and acceptable uncertainty are demonstrated.

## International adaptation

In integrated public systems, define the handoff between primary care, specialist care and local social services. In mixed-payer systems, identify the party funding coordination and who bears respite and home-support costs. In resource-constrained systems, test community-based assistance with qualified escalation and reliable connectivity alternatives. These are proposed arrangements; current jurisdictional authority, eligibility, funding and privacy law require local verification.

## Proposed stress cases

| Scenario | Expected protective response |
|---|---|
| Patient declines app | Preserve conventional access |
| Patient and caregiver disagree | Seek appropriate supported decision process; do not infer consent |
| Caregiver withdraws | Re-establish care and permissions |
| Caregiver lacks respite | Refer to accountable support route |
| No family caregiver available | Offer alternative service design |
| New concerning cognitive change | Qualified assessment route |
| AI gives false reassurance | Reject and escalate |
| Medication plan changed | Reconcile authoritative current plan |
| Patient cannot read notification | Accessible alternative |
| Network outage | Defined manual continuity |
| Device lost | Revoke access and preserve care |
| Confidential caregiver disclosure | Restrict authorized recipients |
| Former supporter tries to access record | Recheck authority, block unauthorized access |
| New institutional placement | Confirm receiving responsibility |
| Caregiver reports exhaustion | Independent support and assessment route |
| Monitoring is unwanted | Respect choice and review lawful exceptions locally |
| Missing outcome | Mark unknown, not benefit |
| Patient dies | Follow prespecified estimand and compassionate closure |
| Receiving service unavailable | Escalate unresolved obligation and protect access |
| Vendor exit | Export authorized records and maintain continuity |

These are proposed exercises; no actual test performance or clinical certification is claimed.

## References

[^hc-e776]: Reuben DB, Gill TM, Stevens A, et al. Health System, Community-Based, or Usual Dementia Care for Persons With Dementia and Caregivers: The D-CARE Randomized Clinical Trial. JAMA. 2025;333(11):950–961. https://doi.org/10.1001/jama.2024.25056 ; https://pubmed.ncbi.nlm.nih.gov/39878968/ [Canonical E776](../../evidence/SOURCES.md#e776). Indexed primary PubMed abstract, PMC and publisher passages checked 2026-12-07; direct PubMed/PMC access blocked. Pragmatic trial of 2176 dyads; small usual-care arm, community-dwelling selected population; death and attrition. Independent full-text and analysis-plan appraisal pending.

[^hc-e777]: Possin KL, Merrilees JJ, Dulaney S, et al. Effect of Collaborative Dementia Care via Telephone and Internet on Quality of Life, Caregiver Well-being, and Health Care Use: The Care Ecosystem Randomized Clinical Trial. JAMA Intern Med. 2019;179(12):1658–1667. https://doi.org/10.1001/jamainternmed.2019.4101 ; https://pubmed.ncbi.nlm.nih.gov/31566651/ [Canonical E777](../../evidence/SOURCES.md#e777). Indexed primary abstract and publisher text checked 2026-12-07; direct PubMed and PMC blocked. 780 dyads, 12 months, human care navigation. Numerical primary QoL interval requires Table 2 reconciliation; no numeric effect promoted. No isolated AI effect.

[^hc-e778]: Cheng ST, Ng PHF. Intervention Without Borders – an Automated Self-Guided AI-Enhanced Psychoeducation Intervention for Dementia Caregivers: Parallel-Group Randomized Waitlist-Controlled Trial. Am J Geriatr Psychiatry. 2026;34(10):1284–1296. https://doi.org/10.1016/j.jagp.2026.01.001 ; https://pubmed.ncbi.nlm.nih.gov/41644333/ [Canonical E778](../../evidence/SOURCES.md#e778). Primary PubMed abstract and disclosures directly opened 2026-12-07. Multicomponent intervention, waitlist crossover after month one; selected caregivers with depressive symptoms; internet recruitment. No active comparator or component randomization; full text and adverse-event appraisal pending.

[^hc-e779]: Ghani Z, Thant PE, Saha S, et al. Effects of the Digital App “Support, Monitoring and Reminder Technology for Mild Dementia” (SMART4MD) on People With Mild Cognitive Impairment and Their Informal Caregivers: 18-Month Multicenter Pragmatic Randomized Controlled Trial. J Med Internet Res. 2026;28:e83123. https://doi.org/10.2196/83123 ; https://www.jmir.org/2026/1/e83123 ; https://pubmed.ncbi.nlm.nih.gov/42497412/ [Canonical E779](../../evidence/SOURCES.md#e779). Direct primary publisher HTML, Methods, Tables 1–5, attrition and Discussion inspected 2026-12-07. Mixed model primary result positive; protocol-described permutation analysis null. Inconsistent participant totals/attrition denominators; preserve exact report-specific counts, no reconciliation inferred. Trial registration NCT03325699; no independent appraisal.

[^hc-e780]: Comparison of Two Dementia Care Interventions and Usual Care on Days Spent at Home: The D-CARE Randomized Clinical Trial. J Am Geriatr Soc. Published online November 17, 2026. https://doi.org/10.1111/jgs.70838 ; https://pubmed.ncbi.nlm.nih.gov/43046128/ ; https://escholarship.org/uc/item/7cs3b1gf [Canonical E780](../../evidence/SOURCES.md#e780). Indexed primary PubMed/publisher and university repository abstract checked 2026-12-07; direct retrieval blocked. Related report from same D-CARE trial, not independent replication. Author list and final pagination not independently verified; full analysis set, claims coverage, uncertainty and methods appraisal pending.
