# Hearing care: commission meaningful communication and reliable access

Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.

7 December 2026 | Proposed implementation and evaluation framework. Not a clinical guideline or legal authorization. See [targeted review](../../research/evidence-reviews/2026-hearing-care-and-communication.md).

## Objective and evidence constraints

Build a choice-based hearing service that delivers functional communication, timely clinical assessment when needed, supported fitting and reliable maintenance. The evidence supports testing accessible alternatives, not universal specialist substitution: a small supported self-fitting trial reported similar short-term measures, a factorial trial favored best-practice professional service over preset pathways, and a recent randomized-trial review judged comparative evidence very uncertain. [^hc-e769][^hc-e770][^hc-e772] Community-worker delivery improved a short-term communication scale versus waiting, while ACHIEVE found no overall cognitive benefit at three years. [^hc-e771][^hc-e768]

## Service configurations to compare

| Configuration | Delivery | Protection |
|---|---|---|
| A: improved conventional care | Streamlined direct audiology access, accessible booking, fitting and follow-up | Active benchmark; do not preserve avoidable administrative burden merely to favor another arm |
| B: supported self-service | Eligible users choose validated device-specific fitting and accessible remote support | Escalation to audiology or medical assessment, no forced digital enrollment |
| C: community-assisted | Trained workers deliver bounded assistance, with supervision, supplies and referral access | Verify scope, accessible communication, support for dexterity and technology barriers |
| D: AI-enhanced version of B or C | Same staff, equipment, entry rules and escalation; isolate added AI support | Version-specific evaluation, abstention, review, rollback and human contact |

Local clinicians define eligibility and medical referral rules using current jurisdiction-specific guidance. No new diagnostic rule is specified here. An urgent or concerning symptom, unexplained discrepancy or missing prerequisite goes to a qualified assessment route rather than automatic reassurance. Pediatric pathways, implant candidacy and complex or severe hearing problems need separately designed and authorized services.

## Operational workflow and information architecture

1. Receive a request through a person, accessible text, telephone relay or other supported channel. Record preferred communication method, consent, patient goals and barriers; do not infer ability or preference from age.
2. Establish medical assessment need, eligibility and choice via approved local rules and appropriately qualified roles. Distinguish an incomplete assessment from a reassuring assessment. Track receiving-service acknowledgement.
3. Offer the eligible service configurations; explain realistic options, cost, device support, limitations and the right to switch. Record actual choice separately from recommendation.
4. Bind fitting and training to device identifier, software version, accessibility needs, baseline measures, named provider, documented handover and approved settings. AI-generated advice is distinguishable from verified clinical information.
5. Establish follow-up and maintenance responsibility before closing the encounter. Capture unresolved fit, pain, device failure, nonuse, communication difficulties, unexpected change and patient-requested reassessment.
6. Measure goal attainment, speech-related function where suitable, patient-reported communication benefit and burden with predeclared instruments and timepoints. Treat nonresponse as unknown; pursue accessible follow-up without coercion.
7. Escalate unresolved needs or clinical concerns with a time-bound owner and confirmed receipt. Do not equate shipment, successful login, device pairing or referral creation with care completion.

A minimal record comprises episode ID; channel and communication preferences; assessment status; eligibility rule version; patient choice; device and software identifiers; professional verification status; support contacts; referral and receiving acknowledgements; outcome instrument, version and date; burden; follow-up status; access barrier; and accountable owner. Retain only authorized necessary information; do not continuously collect environmental audio merely to measure use. Separate service evaluation from device telemetry and research consent.

## Economic and capacity model (fictional)

Let N be eligible referrals, a the uptake fraction, f the proportion of users needing extra support, m initial qualified minutes per user and s additional qualified minutes per supported user. Required qualified minutes = N×a×(m+f×s), plus medical referrals, maintenance, training and reserve. A service that lacks reserve has not demonstrated safe access.

Illustration: 1,000 referrals, 60% uptake, 20 initial minutes, 25% requiring 40 more minutes produces 18,000 minutes (300 hours), before other duties. If uptake rises to 90%, extra support rises to 40% and initial minutes stay constant, 32,400 minutes (540 hours) are required. The 240-hour difference is an assumed scenario, not a forecast or staffing norm. If 400 hours are available, the second configuration is short 140 hours before protected reserve. Redesign or expand qualified support before offering more places.

Calculate incremental whole-pathway cost per additional independently measured meaningful communication improvement, including device, returns, travel, maintenance, training, interpreter access, professional escalation, patient time, and displaced clinical work. Separate recurrent public budgets, patient expenditure, provider cash and staff capacity. A device sale or avoided appointment is not a realized saving. Compare against A–C before funding D.

## Evaluation contract

- Primary estimand: assignment to service configuration on a validated patient-reported communication measure at a prespecified horizon, including users who decline, switch or cannot finish.
- Secondary outcomes: time to completed appropriate assessment, individual goals, repair and replacement access, sustained use where desired, referral closure, patient costs and qualified workload; measure unwanted effects and delayed diagnoses independently.
- Include consecutive eligible referrals; publish screened, eligible, offered, assigned, started, completed, switched and followed counts with reasons.
- If claiming noninferiority, define clinically justified margin and analysis populations before enrollment; report confidence bounds and both assignment-based and adherence-sensitive analyses. Do not derive margins from these small studies.
- Prespecify missingness sensitivity, accessibility strata, device class and service setting, adverse events and protected human alternatives. Report absolute estimates and uncertainty by supported subgroup; do not label insufficient evidence equal outcomes.
- Assess incremental AI with matched non-AI processes; software change, new device class or eligibility expansion triggers reassessment rather than inherited assurance.
- Local oversight sets numeric benefit, harm, workload and time bounds using baseline data and independent review. Pause expansion if referral backlogs, accessibility failures or clinically important harm breach the approved gates.

## Governance, rollout and ownership

| Stage | Accountable role | Required evidence |
|---|---|---|
| 0. Map need | Service lead with patients and audiology/medical representatives | Current waits, completion, unmet needs, choice, outcomes, local legal and professional scope |
| 1. Prepare | Procurement, accessibility, clinical safety and privacy leads | Device-specific verification, accessible instructions, incident drills, supply and support capacity |
| 2. Compare | Independent evaluation lead | Registered active comparator, denominators, outcome and missingness plan, predefined stop rules |
| 3. Limited rollout | Named clinical owner and receiving-service owner | Actual completion, validated escalation and acceptable uncertainty for approved scope |
| 4. Scale or revise | Budget holder and clinical governance committee | Net benefit, budget impact, equity, maintained conventional option and exit plan |

Adapt to local institutions: regions with established public audiology can test referral optimization; mixed payer environments should explicitly measure out-of-pocket cost and insurance discontinuity; rural services may test community support and transport alternatives; resource-constrained programmes should guarantee repairs, supervision and an accessible escalation pathway before expanding device distribution. These are institutional proposals, not descriptions of existing law.

## Proposed stress exercises

| Failure case | Required observed response |
|---|---|
| Sudden change reported | Route to local qualified pathway without automated reassurance |
| Contradictory assessment | Flag uncertainty and qualified review |
| Patient cannot use app | Offer non-app route with same follow-up |
| Patient prefers sign language | Provide suitable communication access without assuming spoken-language goals |
| Low dexterity | Offer assisted setup or alternative |
| Device cannot be paired | Maintain support obligation |
| Failed remote connection | Recover through accessible alternative |
| Patient declines device | Respect choice and offer suitable alternatives |
| Product withdrawn | Identify affected devices and preserve continuity |
| Software update changes fitting | Suspend inherited validation; reassess scope |
| Manufacturer support ends | Activate repair/replacement and supplier exit |
| Referral unacknowledged | Escalate to named owner |
| Support queue saturates | Restrict expansion, preserve urgent capacity |
| Device use falls | Ask about goals, comfort, access; no punitive inference |
| Outcome survey inaccessible | Offer equivalent accessible assessment |
| Missing outcome | Record unknown, not success |
| Patient cannot afford maintenance | Activate agreed affordability route |
| AI drafts unsupported dementia claim | Reject, correct and log |
| AI recommends unapproved settings | Block execution and route to qualified staff |
| Privacy complaint or unwanted recording | Stop unauthorized collection and resolve through governance |

These are proposed exercises, not observed performance. An exercise passes only with actual recorded completion by the named accountable role under the tested conditions.

## References

[^hc-e768]: Lin FR, Pike JR, Albert MS, et al. Hearing intervention versus health education control to reduce cognitive decline in older adults with hearing loss in the USA (ACHIEVE): a multicentre, randomised controlled trial. Lancet. 2023;402(10404):786–797. https://doi.org/10.1016/S0140-6736(23)01406-X ; https://pubmed.ncbi.nlm.nih.gov/37478886/ [Canonical E768](../../evidence/SOURCES.md#e768). Primary PubMed abstract, figure captions and disclosures inspected 2026-12-07. Overall cognitive outcome null; prespecified recruitment-source interaction. Selected older adults, unmasked treatment; independent appraisal and full protocol review pending.

[^hc-e769]: De Sousa KC, Manchaiah V, Moore DR, Graham MA, Swanepoel DW. Effectiveness of an Over-the-Counter Self-fitting Hearing Aid Compared With an Audiologist-Fitted Hearing Aid: A Randomized Clinical Trial. JAMA Otolaryngol Head Neck Surg. 2023;149(6):522–530. https://doi.org/10.1001/jamaoto.2023.0376 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10102918/ [Canonical E769](../../evidence/SOURCES.md#e769). Primary PMC HTML abstract, methods, limitations and funding text inspected 2026-12-07. One commercially available device, six weeks, 68 randomized and 64 analyzed, nonblinded; remote support available on request after week two. Device and software support supplied by funder. No independent appraisal.

[^hc-e770]: Wu YH, Stangl E, Branscome K, Oleson J, Ricketts T. Hearing Aid Service Models, Technology, and Patient Outcomes: A Randomized Clinical Trial. JAMA Otolaryngol Head Neck Surg. 2025;151(7):684–692. https://doi.org/10.1001/jamaoto.2025.1008 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12082484/ [Canonical E770](../../evidence/SOURCES.md#e770). Primary PMC HTML methods, flow description, Table 2 and disclosures rechecked 2026-12-07. Of 290 intervention recipients, 245 completed; the global score analysis was per protocol. Preset-based simulated OTC, six to seven weeks. NIH funding and Signia nonfinancial support reported. Independent appraisal pending.

[^hc-e771]: Nieman CL, Betz J, et al. Effect of a Community Health Worker–Delivered Personal Sound Amplification Device on Self-Perceived Communication Function in Older Adults With Hearing Loss: A Randomized Clinical Trial. JAMA. 2022;328(23):2324–2333. https://doi.org/10.1001/jama.2022.21820 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9856971/ [Canonical E771](../../evidence/SOURCES.md#e771). Primary PMC HTML abstract, methods, follow-up and disclosures inspected 2026-12-07. Open-label wait-list comparator; personal amplification plus instruction; nonprofit and other relevant author interests reported. Control offered intervention after three months. No independent appraisal.

[^hc-e772]: Albazee E, Alismail H, Albannai N, et al. Self-Fitting Versus Professional-Fitting Hearing Aids: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. Audiol Res. 2026;16(5):139. https://doi.org/10.3390/audiolres16050139 ; https://pubmed.ncbi.nlm.nih.gov/42776781/ [Canonical E772](../../evidence/SOURCES.md#e772). Primary PubMed abstract and figure descriptions inspected 2026-12-07. Review authors report very low certainty, high heterogeneity and sparse safety evidence; search through June 1, 2026. Overlaps primary trial literature; not an independent trial cohort. Full extraction and independent appraisal pending.
