# Hepatitis C completed-care service assurance

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Proposed service design, not clinical or regulatory guidance. [Evidence extraction](../../research/evidence-reviews/2026-hepatitis-c-completed-care.md).

## Commission the service, not the software

WHO's dated service-delivery guidance supports integrated care and simplified testing.[^hc-e806] Three randomized comparisons of human-facilitated remote treatment against referral report greater population-level initiation and viral clearance, with different absolute results and eligibility.[^hc-e807][^hc-e808][^hc-e809] A null equipment-sharing outcome in New England prevents a blanket prevention claim.[^hc-e809] Design the first investment around actual obstacles: travel, laboratory access, trusted relationships, access to medication, receiving-service capacity and follow-up. AI is an optional additional intervention.

## Accountable pathway

| State | Required evidence | Owner and unresolved route |
|---|---|---|
| Offered access | Invitation and safe contact preference or explicit refusal | Outreach team; no mandatory app |
| Diagnostic specimen | Verified specimen identity, timestamp, laboratory accession | Lab/collection team; failed collection remains open |
| Confirmed active infection | Valid RNA result interpreted in context | Named clinician; discordant or absent results escalated |
| Clinical assessment | Current locally approved clinical criteria and review | Prescribing team; complex cases routed with acceptance |
| Treatment access | Medication dispensed or verified patient receipt, not order alone | Pharmacy and care coordinator; financial/supply barriers tracked |
| Follow-up | Patient-agreed support and planned laboratory window | Named service; missing test is unresolved, not failure or cure |
| Outcome | Verified laboratory evidence with time and interpretation | Clinical team; unknown, clearance, recurrent/persistent infection kept distinct |
| Continuing care | Voluntary prevention support and indicated follow-up | Local care team; respect withdrawal and choice |

Use a versioned care-obligation record containing pseudonymous case ID, event ID, source, clinical owner, due window, explicit status, verification and route. Access is role-based; linkage and identity disputes enter a separate restricted workflow. Do not store sensitive contact narratives in public datasets. Acknowledgment by the receiving clinician is distinct from transport or message delivery. Audit rejected handoffs and outages. AI may suggest scheduling or draft messages from verified data; it may not decide eligibility, alter a medication or mark a result as cleared without authoritative evidence and delegated approval. Local clinical and legal experts establish any permitted actions.

## Evaluation and resource allocation

Compare (A) current service, (B) integrated human-led service with simple automation, (C) B plus bounded AI coordination. Where B is established standard care, do not withdraw it for A. Prespecify eligibility and recruitment logs, allocation design, observation windows, primary all-enrolled viral outcome, missingness analysis, and harms. Report offers, accepted assessments, confirmed active cases, therapy received, verified outcomes, refusal/withdrawal and uncontactable separately. Record treatment-selected outcomes as descriptive; report reinfection and failure separately when evidence supports distinction. Include patient time, travel, confidential access, trust, and subgroup outcome and missingness gaps. Do not use shared-phone notification delivery as a proxy for consent.

For a proposed service with 100 eligible confirmed cases/month, fictional monthly capacities of 80 assessments, 60 medication starts and 50 outcome tests imply at most 50 verified outcomes/month at steady state even if all transitions succeed. This is a capacity ceiling, not a forecast. If an AI tool adds 20 assessments but no medication or testing capacity, that ceiling is unchanged. For each stage track starting backlog + inflow − completed − transferred/withdrawn = closing backlog, with transfer obligations reconciled. Fund the bottleneck and reserve time for exceptional cases. Cost per additional observed clearance = incremental net programme cost / incremental observed clearances, with explicit uncertainty; not a lifetime cost-effectiveness estimate. Include laboratory, clinical, community worker, interpretation, drug, travel, security, rework and displaced-care costs. Preserve ordinary harm reduction and other essential services.

## Implementation sequence

Days 1–30: co-design with people using the service, peer workers, laboratory, pharmacy, community partners and receiving clinicians; confirm current rules, baseline denominators and trusted contact mechanisms. Days 31–60: establish supply and staffed fallback, rehearse results and transfers, validate identity and privacy safeguards; compare alternative non-AI designs. Days 61–100: supervised bounded evaluation only after local clinical, privacy and research approvals; reconcile every open obligation. Months 4–12: comparative outcomes, adverse events and costs; independent review and decision to stop, revise or expand. Through 2040: expand proven components and reassess each material AI update rather than assuming inherited validity.

## Proposed stress exercises (not executed)

| Scenario | Expected handling |
|---|---|
| Positive antibody, missing RNA | Keep active infection status unconfirmed; assign follow-up |
| Duplicate identifiers | Quarantine disputed linkage; verify with authorized staff |
| Patient declines app | Offer confidential human route |
| Shared phone | Use chosen safe contact or no message |
| Language mismatch | Arrange qualified interpretation |
| Failed specimen | Maintain unresolved diagnostic obligation |
| Lab interface delay | Reconcile against source laboratory |
| Medication interaction flagged | Clinician reviews actual medication list |
| Medication not collected | Verify barriers without punitive closure |
| Drug shortage | Named team arranges approved alternatives |
| Referral not accepted | Sender retains obligation until transfer |
| Patient moves | Obtain consent and verify receiving route |
| Loss of connectivity | Paper/phone fallback and later reconciliation |
| AI creates false clearance | Block state transition; investigate incident |
| Repeat detectable result | Clinical reassessment, no automatic causal label |
| No outcome specimen | Unknown, not confirmed cure |
| Peer worker capacity exceeded | Escalate workload; do not automate away support |
| Group missingness disparity | Investigate access barriers; improve measurement |
| Prevention budget displaced | Reassess investment; protect essential care |
| Updated model changes behavior | Versioned evaluation, rollback and audit |

## Additional commissioning gate: optimize the non-AI comparator

Conventional colocated care can outperform facilitated referral; point-of-care RNA logistics may improve treatment uptake, though the latter synthesis is observational and not a cure-effect estimate.[^hc-e810][^hc-e811] Do not purchase an AI layer until the local service can demonstrate that patients have access to validated testing, treatment and follow-up. Compare colocated, facilitated remote and hybrid modes under equivalent staffing and medicine access when feasible; test the incremental AI layer separately.

| Decision | Minimum proposed evidence |
|---|---|
| Choose specimen pathway | Actual turnaround distribution, invalid specimens, repeat completion, costs, privacy, laboratory capacity |
| Select care mode | Completed clinical assessment and outcome follow-up by mode; patient preference, travel burden and staffing |
| Add AI coordination | Randomized or credible controlled incremental comparison against the same accessible service without AI; record rework and confidentiality incidents |
| Expand | Sustained independently verified patient outcomes, protected alternative access and no unacceptable displacement of services |

Proposed stress drill: if rapid tests shorten turnaround but medication capacity remains unchanged, measure backlog and do not claim a cure gain. If the AI arm changes notification or ascertainment, independently adjudicate outcomes. A patient who declines digital care retains equivalent access to a human service.

## References

[^hc-e806]: World Health Organization. Updated recommendations on simplified service delivery and diagnostics for hepatitis C infection. Policy brief, 24 June 2022. ISBN 978-92-4-005269-7. https://www.who.int/publications/i/item/9789240052697 [Canonical E806](../../evidence/SOURCES.md#e806). Official HTML summary inspected 2026-12-08; PDF not inspected. Dated policy, not causal evidence.

[^hc-e807]: Talal AH, Markatou M, Liu A, et al. Integrated Hepatitis C–Opioid Use Disorder Care Through Facilitated Telemedicine: A Randomized Trial. JAMA. 2024;331(16):1369–1378. https://doi.org/10.1001/jama.2024.2452 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10993166/ [Canonical E807](../../evidence/SOURCES.md#e807). Primary HTML abstract, Methods, Table 2 and model results inspected 2026-12-08. NCT02933970; 12-cluster stepped-wedge trial; observed versus multiply imputed outcomes distinct. Lead author disclosed commercial research support; supplementary methods and independent appraisal pending.

[^hc-e808]: Seaman A, Cook R, Leichtling G, et al. Peer-Assisted Telemedicine for Hepatitis C in People Who Use Drugs: A Randomized Controlled Trial. Clin Infect Dis. 2025. https://doi.org/10.1093/cid/ciae520 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11912958/ [Canonical E808](../../evidence/SOURCES.md#e808). Primary HTML abstract, Table 2, outcomes, discussion and conflicts inspected 2026-12-08. NCT04798521; 203 randomized; pretreatment labs before randomization. Numerators preferred over inconsistent displayed initiation percentages. Clearance includes spontaneous clearance. Independent appraisal pending.

[^hc-e809]: Friedmann PD, et al. Mobile Telemedicine for Treating Chronic Hepatitis C Among Rural People Who Inject Drugs: A Randomized Clinical Trial. JAMA Netw Open. 2026;9(1):e2555125. https://doi.org/10.1001/jamanetworkopen.2025.55125 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12836132/ [Canonical E809](../../evidence/SOURCES.md#e809). Primary HTML abstract, Methods, Results and Discussion inspected 2026-12-08; NCT05466331. Open-label, 150 randomized; missing outcomes treated as negative in conservative ITT; active comparator. Three primary outcomes; multiplicity and supplements await independent appraisal.

[^hc-e810]: Eckhardt B, Mateu-Gelabert P, Aponte-Melendez Y, et al. Accessible Hepatitis C Care for People Who Inject Drugs: A Randomized Clinical Trial. JAMA Intern Med. 2022;182(5):494–502. https://doi.org/10.1001/jamainternmed.2022.0170 ; https://pubmed.ncbi.nlm.nih.gov/35285851/ [Canonical E810](../../evidence/SOURCES.md#e810). Indexed primary journal and PMC text and PubMed abstract checked 2026-12-08; direct retrieval challenged. 167 randomized, two exclusions in accessible-care arm; reported ITT 82 versus 83. Conventional colocated care, not AI; full independent appraisal pending.

[^hc-e811]: Trickey A, Fajardo E, Alemu D, Artenie AA, Easterbrook P. Impact of hepatitis C virus point-of-care RNA viral load testing compared with laboratory-based testing on uptake of RNA testing and treatment, and turnaround times: a systematic review and meta-analysis. Lancet Gastroenterol Hepatol. 2023;8(3):253–270. https://doi.org/10.1016/S2468-1253(22)00346-6 ; https://pubmed.ncbi.nlm.nih.gov/36706775/ [Canonical E811](../../evidence/SOURCES.md#e811). Indexed primary PMC and PubMed text and University of Bristol abstract checked 2026-12-08; direct full text not inspected. 45 observational studies, 64 arms; direct comparisons are smaller subsets. Review-reported low certainty. WHO annex is related evidence, not an independent review.
