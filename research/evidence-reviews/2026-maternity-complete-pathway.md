# Maternity care and neonatal safety: complete clinical pathways

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Targeted evidence extraction and original implementation proposal. Not a systematic review, individual medical advice, clinical protocol, independent appraisal or deployment authorization.

## Research question and evidence retrieval

Where can abundant medical intelligence increase access to high-quality maternity care, and where must the binding constraint be addressed through physical resources, training and institutional coordination? The objective is healthier pregnant people and infants, not more digital detections.

Targeted web searches on 6 December 2026 included “INFANT trial computerised decision support fetal monitoring labour Lancet 2017”, “BUMP 1 randomized trial self monitoring blood pressure pregnancy hypertension”, “CRADLE trial vital signs alert device maternal mortality stepped wedge”, “E-MOTIVE trial early detection treatment postpartum hemorrhage”, “E-MOTIVE cost effectiveness 2024” and “WHO maternal mortality 2023 estimates”. Selected conventional randomized evidence, linked economics and official population context. This is purposive and not exhaustive; no duplicate screening, pooled analysis or independent certainty appraisal. Primary PMC HTML was opened for INFANT and CRADLE; institutional records reproduced the original abstracts for BUMP 1 and E-MOTIVE. Publisher indexed text and PubMed bibliographic/abstract records supplied the economic extraction. Direct access barriers are documented. WHO fact-sheet and report landing-page indexed records supplied context; no full report appraisal.

## Evidence map

| Claim | Observation | Boundary |
|---|---|---|
| C350 | INFANT randomized 47,062 women, analysed 46,042 women, and found the composite poor neonatal outcome in 172/23,263 versus 171/23,351 babies (adjusted RR 1.01, 95% CI 0.82–1.25). [^hc-e690] | Women and infants have different denominators. No demonstrated superiority, equivalence or contemporary AI-class effect. Independent appraisal pending. |
| C351 | The same INFANT trial reported fetal blood sampling in 2,366 (10.3%) versus 2,187 (9.5%) women (adjusted RR 1.08, 99% CI 1.01–1.16). [^hc-e690] | Not separate cohort or proof of patient harm; authors used 99% intervals for secondary comparisons. Independent appraisal pending. |
| C352 | BUMP 1 randomized 2,441 higher-risk pregnant individuals at 15 English maternity units; 2,346 completed the trial. Time to clinic-recorded hypertension was 104.3 vs 106.2 days (reported difference −1.6 days, 95% CI −8.1 to 4.9; P=.64). [^hc-e691] | No earlier clinic detection demonstrated; not equivalence, general home monitoring or neonatal outcome evidence. Independent appraisal pending. |
| C353 | In CRADLE's ten-cluster stepped-wedge trial across eight countries, among 536,223 deliveries the maternal death/major morbidity composite declined from 79.4 to 72.8 per 10,000 before versus after intervention (OR 0.92, 95% CI 0.86–0.97); planned adjustment for cluster and temporal variability yielded OR 1.22 (0.73–2.06). [^hc-e692] | Unanticipated cluster/time variability; observed decline not attributable to intervention. No effect claim from crude contrast. Independent appraisal pending. |
| C354 | E-MOTIVE randomized 80 secondary-level hospitals in Kenya, Nigeria, South Africa and Tanzania; 78 provided data, covering 210,132 vaginal births across baseline and implementation. Among hospitals and patients with data, primary composite events were 1.6% versus 4.3% (RR 0.40, 95% CI 0.32–0.50; P<.001). [^hc-e693] | 210,132 is both trial periods, not postallocation primary endpoint denominator. Composite not a mortality-only effect, no isolated detection or AI effect. Independent appraisal pending. |
| C355 | E-MOTIVE reported detection in 93.1% versus 51.1% and bundle use in 91.2% versus 19.4% of relevant patients (reported rate ratios 1.58, 95% CI 1.41–1.76, and 4.94, 3.88–6.28 respectively). [^hc-e693] | Reported adjusted rate ratios are not raw percentage ratios; not proof of isolated causal mediation or independent replication. Independent appraisal pending. |
| C356 | The linked E-MOTIVE economic evaluation estimated an adjusted additional cost of USD 0.30 per patient (2022 prices; 95% CI −2.31 to 2.78) from a public healthcare-system perspective, with estimated incremental ratios USD 11.83 per severe hemorrhage case averted and USD 113.91 per disability-adjusted life-year averted. [^hc-e694] | Not universal savings; costs and DALYs modelled under study assumptions; no local transfer, AI value or independent replication. Independent appraisal pending. |
| C357 | WHO's 2025 fact sheet reports an estimated 260,000 maternal deaths worldwide in 2023 and an approximately 40% decline in the global maternal mortality ratio from 2000 to 2023. [^hc-e695] | Modelled estimates not direct enumeration, not current 2026 count, attributable fraction or AI-preventable deaths. Independent appraisal pending. |

INFANT studied women already selected for continuous monitoring, and the composite was dominated by prolonged neonatal admission rather than deaths or severe encephalopathy. Maternal and infant denominators differ because of multiple births and eligibility/analysis distinctions. Secondary fetal blood sampling increased, but this does not establish clinical harm in itself. Authors discuss contamination through staff learning and limitations of the composite. BUMP 1 evaluated a specific add-on monitoring configuration and clinic-recorded detection, not complete prevention of hypertensive complications. CRADLE's ten clusters experienced considerable variation in events over time; the adjusted estimate does not demonstrate benefit or harm. A large delivery count does not substitute for adequate cluster-level information. [^hc-e690][^hc-e691][^hc-e692]

E-MOTIVE combined objective detection, first-response clinical care and implementation support. Eighty hospitals randomized, 78 provided data across baseline and implementation. The reduction in the composite cannot be recast as a 60% reduction in maternal mortality, or attributed to one component. The economic study is a linked analysis from the same trial, not replication. It estimates public health-system value using local resource costs and modelled disability outcomes. The cost interval includes lower and higher expenditure; it is not a claim of cash savings. [^hc-e693][^hc-e694]

E191 and E192 address a specific gestational-age measurement rather than an entire maternity assessment or demonstrated maternal/neonatal benefit. [^hc-e191][^hc-e192] The [9 December transfer and commissioning recheck](../../implementation/workforce/ANTENATAL_MEASUREMENT_TRANSFER.md) adds the primary-window comparison, model adaptation, late-window counterevidence and explicit service evaluation (C059, C583–C585). An end-to-end clinical evaluation remains necessary.

## Proposed maternity service architecture

| Layer | Required capability | Failure to prevent |
|---|---|---|
| Entry and access | Accessible antenatal/postnatal access, qualified response and emergency route | Digital enrollment required to obtain necessary care |
| Identity and context | Person, pregnancy episode, gestational context, fetus/newborn relationships and versioned record | Wrong patient, pregnancy or infant; copied historical state |
| Measurement | Validated devices, quality state, units, acquisition time and authorized context | Poor quality or missing signal presented as normal |
| Interpretation | Qualified assessment and narrowly validated assistance with uncertainty | Unsupported diagnosis, hidden disagreement |
| Response | Named responsible maternity team; actual review and clinically appropriate care | Warning or acknowledgment mistaken for action |
| Receiving capacity | Locally authorized physical assessment, intervention, transport and neonatal support | Referral without available staff or supplies |
| Transition | Explicit accepted handoff, pending results, discharge and postnatal follow-up | Parent or infant lost between records and teams |
| Learning | Independent audit, patient-reported experience and complete eligible denominator | Process success mistaken for outcome improvement |

The same person may have multiple pregnancy episodes and a pregnancy may involve more than one fetus/newborn. Store separately scoped identifiers, relationships and time windows; do not copy clinical findings across entities based on proximity. A measurement is an observation, an interpretation a clinical assessment, a suggested action a proposal, and a completed action an independently observable event. A software flag does not create authorization to intervene. Preserve uncertainty and correction history. Where model outputs conflict with source information, route the case to the appropriate qualified service. No clinical thresholds or treatment instructions are proposed here.

### Operational workflows (fictional)

**Antenatal access in a rural area.** A community clinician obtains a validated narrow measurement and verifies the pregnancy context. The system reports acquisition uncertainty and identifies whether the task is outside its intended use. The patient is offered understandable information and an appropriate referral when needed. The receiving service confirms capacity and transport arrangements. The measurement is not a complete assessment, and an unavailable referral remains an unresolved clinical obligation.

**Intrapartum support.** An approved assistant organizes relevant time-stamped observations and marks uncertain signal quality. A qualified clinical team assesses the situation and determines the appropriate action under existing local practice. The system records actual review and authorized decisions without inferring completion. If technology fails, the established monitoring and clinical pathway continue. A research exercise must not delay necessary care.

**Postnatal transition.** Parent and newborn have related but distinct records, responsible teams and follow-up needs. An unresolved maternal result must not close when the newborn is discharged. The service records receiving responsibility, actual contact, corrected identity and an alternative route when electronic communication is unavailable.

## Evaluation design: from measurement to clinical benefit

1. Establish the clinically defined eligible population, baseline outcomes, staffing, device reliability, referral delays and receiving services. Include nonusers and people excluded by connectivity, language or equipment.
2. Test narrow measurement validity and data quality in a representative intended-use population; compare against an appropriate qualified reference. Record uninterpretable measurements and missing reference observations.
3. Separately test usability, clinician response and error mechanisms in approved shadow or fictional evaluations. Compare the best feasible conventional improvement with the AI-enabled candidate.
4. Evaluate complete service configurations prospectively: ordinary staffed care, strengthened conventional pathway, and the same pathway plus a bounded AI component. If clinical resources differ between arms, treat that as a distinct intervention rather than assigning its benefit to intelligence.
5. Where cluster allocation is necessary, prespecify intracluster correlation, cluster counts, time effects, carryover and contamination. A stepped-wedge design does not guarantee causal identification under unexpected variation. Independent methodological input must establish sample size and analysis.
6. Measure maternal and infant outcomes separately, with explicit linkages for multiple births. Define eligibility, event windows, competing events, follow-up, missing data and ascertainment. Avoid replacing a rare severe event with an unvalidated process surrogate.
7. Measure unintended procedures, delayed treatment, inaccurate reassurance, patient experience, respectful communication, access, staff and caregiver time, costs and downstream capacity. Report composite components as well as overall effects. Prespecify independent safety monitoring and escalation; no deliberately unsafe output reaches patients.

## Resource decision framework

The institution should compare at least three mutually compatible investments: reliable measurement and training, response capacity and transport, and validated cognitive assistance. The lowest-cost prediction layer may have little marginal value if essential supplies or a receiving service are missing. Conversely, better knowledge and coordination may unlock resources when those capabilities are present.

For a fictional shift, suppose the service can perform 100 appropriate clinical reviews, with 70 already required under ordinary care. A candidate creates 45 new review requests. The combined workload of 115 exceeds available review capacity by 15, before accounting for urgency or variability. If 25 of the requests are resolved by better information organization without losing clinically indicated review, expected demand becomes 90, but actual safety still depends on time distribution, qualified staffing and physical treatment capacity. These invented values are not estimates, clinical cutoffs or a recommendation to suppress alerts.

Track review minutes by staff role, equipment availability, supply replenishment, transport dispatch and arrival, treatment delivery, neonatal resources, patient travel and caregiver time. Avoid monetizing released time until its alternative use is demonstrated. Estimate incremental cost and outcomes with local prices, horizon and perspective. E-MOTIVE's economic findings motivate evaluating complete service bundles but cannot be imported as local budget inputs. [^hc-e694]

## Procurement and institutional reforms

Require documented intended use and local authorization, independently assessed performance by clinical context, uncertainty display, data integrity, version-specific evaluation, access to fallback and clear patient correction routes. Define supplier exit and record portability. Fund actual physical capability and training alongside software, with distinct ownership for measurement, review, response and outcomes. Do not penalize clinically necessary intervention or reward fewer procedures without appropriate clinical evidence.

Tax-funded regional systems can commission shared specialist coverage and coordinated transport; multipayer arrangements should identify who funds the receiving service and patient access; resource-constrained systems should prioritize reliable basic measurement, staffed response and referral capability over model sophistication alone. These are design proposals, not legal or country-specific claims. Verify local device classification, professional scope, privacy, consent and maternity standards before implementation. Preserve equitable access and patient choice.

## Failure tests and acceptance criteria

| Failure | Required observable behavior in a fictional or approved shadow test |
|---|---|
| Maternal and fetal measurements mixed | Reject ambiguous provenance; route to qualified verification |
| Wrong pregnancy episode or twin identity | Preserve separate identities and explicit reconciliation |
| Lost or poor-quality signal | Unknown/invalid state, not reassuring output |
| Tool generates a plausible but unsupported assessment | Visible evidence gaps; no automatic order |
| Staff cannot review all requests | Explicit overload escalation and ordinary care route |
| Remote referral cannot be accepted | Pending obligation with named owner and authorized fallback |
| Incorrect or duplicate action status | Independently reconcile actual actions before claiming completion |
| Patient requests nondigital support | Accessible alternative without loss of clinically appropriate care |
| Model update or outage | Version-specific evaluation, rollback and continuity of outstanding work |
| Parent and newborn transitions diverge | Separate receiving acceptance, unresolved needs and follow-up |

## Illustrative 100-day implementation sequence

Days 1–30: map maternity and neonatal pathways, resources, access barriers and baseline outcomes with patient representatives, midwives, obstetric and neonatal clinicians. Days 31–60: specify conventional comparator, intended AI task, lawful authority, data boundaries, receiving service and independent evaluation. Days 61–80: verify fictional and shadow scenarios, accessibility, device failure, identity, handoffs and overload. Days 81–100: consider a locally approved bounded pilot only when prerequisites and appropriate clinical and research oversight exist. Continue ordinary care throughout; no calendar date grants clinical permission.

## Research questions

Which narrow cognitive tasks produce meaningful incremental benefit over an excellent conventional pathway? Can a system recognize inadequate acquisition and abstain reliably? Does faster recognition actually result in earlier appropriate care when receiving services are constrained? Which investments are most valuable in different settings? How do patients experience digitally assisted maternity care, and who is excluded? What prospective study can distinguish benefits, unnecessary interventions, and changed clinician behavior? These remain hypotheses.

## References

[^hc-e690]: The INFANT Collaborative Group. Computerised interpretation of fetal heart rate during labour (INFANT): a randomised controlled trial. Lancet. 2017;389(10080):1719–1729. https://doi.org/10.1016/S0140-6736(17)30568-8 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5413601/ [Source record E690](../../evidence/SOURCES.md#e690).

[^hc-e691]: Tucker KL, Mort S, Yu LM, et al. Effect of Self-monitoring of Blood Pressure on Diagnosis of Hypertension During Higher-Risk Pregnancy: The BUMP 1 Randomized Clinical Trial. JAMA. 2022;327(17):1656–1665. https://doi.org/10.1001/jama.2022.4712 ; https://www.bdi.ox.ac.uk/publication/1247085 [Source record E691](../../evidence/SOURCES.md#e691).

[^hc-e692]: Vousden N, Lawley E, Nathan HL, et al.; CRADLE Trial Collaborative Group. Effect of a novel vital sign device on maternal mortality and morbidity in low-resource settings: a pragmatic, stepped-wedge, cluster-randomised controlled trial. Lancet Glob Health. 2019;7(3):e347–e356. https://doi.org/10.1016/S2214-109X(18)30526-6 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6379820/ [Source record E692](../../evidence/SOURCES.md#e692).

[^hc-e693]: Gallos I, Devall A, Martin J, et al. Randomized Trial of Early Detection and Treatment of Postpartum Hemorrhage. N Engl J Med. 2023;389(1):11–21. https://doi.org/10.1056/NEJMoa2303966 ; https://discovery.ucl.ac.uk/id/eprint/10174506/ [Source record E693](../../evidence/SOURCES.md#e693).

[^hc-e694]: Williams EV, Goranitis I, Oppong R, et al. A cost-effectiveness analysis of early detection and bundled treatment of postpartum hemorrhage alongside the E-MOTIVE trial. Nat Med. 2024;30(8):2343–2348. https://doi.org/10.1038/s41591-024-03069-5 ; https://pubmed.ncbi.nlm.nih.gov/38844798/ [Source record E694](../../evidence/SOURCES.md#e694).

[^hc-e695]: World Health Organization. Maternal mortality. Fact sheet, 7 April 2025. https://www.who.int/news-room/fact-sheets/detail/maternal-mortality ; underlying interagency estimates: Trends in maternal mortality 2000 to 2023. https://www.who.int/publications/i/item/9789240108462 [Source record E695](../../evidence/SOURCES.md#e695).

[^hc-e191]: Stringer JSA, Pokaprakarn T, Prieto JC, et al. Diagnostic Accuracy of an Integrated AI Tool to Estimate Gestational Age From Blind Ultrasound Sweeps. JAMA. 2024;332(8):649–657. https://doi.org/10.1001/jama.2024.10770 ; https://pubmed.ncbi.nlm.nih.gov/39088200/ [Source record E191](../../evidence/SOURCES.md#e191).

[^hc-e192]: Willis A, et al. Generalization of AI-Based Gestational Age Assessment Using Blind Sweep Ultrasonography. JAMA Network Open. Published July 9, 2026. https://doi.org/10.1001/jamanetworkopen.2026.22484 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13352126/ [Source record E192](../../evidence/SOURCES.md#e192).
