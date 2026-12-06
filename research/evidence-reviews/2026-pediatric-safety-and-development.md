# Pediatric safety, development and meaningful clinical outcomes

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Targeted extraction and original service proposal. Not a clinical guideline, pediatric prescribing resource, systematic review, independent appraisal or deployment authorization.

## Research question and evidence retrieval

Can progressively more capable medical intelligence increase access to pediatric expertise, reduce avoidable errors and support appropriate diagnostic pathways without importing adult assumptions, weakening child protection or shifting work to families? Separate clinical outcomes, process measures and evidence from simulation.

Targeted searches on 6 December 2026: “EPOCH randomized clinical trial pediatric early warning system hospital mortality”, “pediatric emergency medication preparation randomized trial mobile app Siebert PedAMINES”, “pediatric computerized order entry prescribing errors multicenter study 2026”, and “NICUSeq randomized trial early whole genome sequencing clinical management infants”. Selected a conventional cluster randomized trial, a simulation randomized study, contemporary observational prescribing evidence and a time-delayed randomized diagnostic study. This is purposive and not exhaustive; no duplicate screening, pooled analysis or independent certainty appraisal. Primary PMC HTML was opened for EPOCH and NICUSeq; the Siebert source was checked through indexed primary HTML and bibliographic record, and the 2026 cohort through institutional reproduction of the primary abstract and indexed primary text. Source access limits are recorded.

## Evidence map

| Claim | Observation | Boundary |
|---|---|---|
| C363 | The EPOCH cluster randomized trial included 21 hospitals in seven countries, 144,539 patient discharges and 559,443 patient-days during the intervention period. All-cause hospital mortality was 1.93 versus 1.56 per 1,000 discharges; adjusted OR 1.01 (95% CI 0.61–1.69), adjusted rate difference 0.01 per 1,000 (−0.80 to 0.81). [^hc-e699] | No primary benefit demonstrated, not equivalence or AI evidence; patient discharges differ from patient-days; mortality lower than anticipated. Independent appraisal pending. |
| C364 | The same EPOCH trial reported significant clinical deterioration events at 0.50 versus 0.84 per 1,000 patient-days (adjusted RR 0.77, 95% CI 0.61–0.97; adjusted rate difference −0.34 per 1,000, −0.73 to 0.05). [^hc-e699] | Different model-based relative and absolute intervals; not mortality benefit; authors report no significant change in several other ICU outcomes. Same cohort. Independent appraisal pending. |
| C365 | In a 2021 multicenter randomized simulation study, 150 paramedics in 14 Swiss EMS centers completed 600 simulated pediatric drug preparations; the authors reported fewer medication errors with the preparation-support app than with conventional methods. [^hc-e700] | Manikin simulation, no real patient exposure; preparation-level outcome with repeated measures. Not clinical harm, survival, AI effect or medication guidance. Independent appraisal pending. |
| C366 | In a 2026 retrospective four-hospital study of 122,869 medication orders for 63,081 children, the confirmed error rate was 3.6% for the screened orders; adjusted association of computerized order entry versus free-text prescribing was OR 0.98 (95% CI 0.88–1.09). [^hc-e701] | Selected medications, threshold-triggered verification and residual confounding; not comprehensive error incidence, equivalence or causal effect. Independent appraisal pending. |
| C367 | The same study reported an adjusted OR 1.33 (95% CI 1.18–1.51) for dosing errors in the enteral-only analysis of computerized order entry versus free-text electronic prescribing. [^hc-e701] | Odds ratio is not risk ratio; observational association, no causal or all-route generalization; not independent replication. Independent appraisal pending. |
| C368 | NICUSeq randomized 354 acutely ill infants with suspected genetic disease to WGS result return at day 15 or day 60. At day 60, management changes were recorded in 34/161 (21.1%) versus 17/165 (10.3%), OR 2.3 (95% CI 1.22–4.32). [^hc-e702] | Outcome denominators account for death, transfers and losses; management change is not necessarily benefit. Industry sponsorship; no isolated AI effect. Independent appraisal pending. |
| C369 | The same NICUSeq trial reported molecular diagnoses by day 60 in 55/176 versus 27/178 infants (reported 31.0% versus 15.0%, P<.001); no differences in length of stay or survival were observed. [^hc-e702] | Diagnosis denominators are all randomized, unlike management changes. Reported percentages preserved as published; not proof of survival equivalence or AI efficacy. Independent appraisal pending. |

EPOCH's primary and secondary endpoints have different denominators and adjusted measures. The secondary relative rate interval excludes one, while the adjusted absolute rate-difference interval includes zero; preserve both as published rather than recomputing one from the other. The intervention improved a composite representing late ICU admission, but the authors report no corresponding significant difference in several other ICU outcomes. The hospitals had continuous physician staffing and pediatric specialty resources. One investigator disclosed a commercial interest in the score. Do not interpret the trial as a direct evaluation of modern generative AI. [^hc-e699]

The 2021 preparation-aid experiment used simulated pediatric resuscitation; reduced errors there motivate real-world evaluation, not patient outcome claims. The 2026 observational study examined ten commonly used systemic medicines and used a screening algorithm followed by expert review of flagged orders. Unflagged errors may not have been ascertained. The adjusted overall and enteral-only contrasts have different targets. These two studies examine different steps and cannot be pooled. [^hc-e700][^hc-e701]

NICUSeq compared earlier and later return of genomic results while usual care continued. The management-change denominators exclude losses, transfers and deaths, whereas the diagnosis denominators are all randomized infants. The trial reports rounded/modelled proportions as published. Sponsor involvement and selected ICU population constrain transportability. The separate preexisting E435 citywide rapid-WGS implementation study is observational; do not treat it as randomized confirmation. Increased diagnoses and management changes require independent assessment of appropriateness, family experience and actual clinical outcomes. [^hc-e702]

Existing E107 concerns autonomous diabetic-eye screening in selected youth, E201 observational pediatric triage, and E524/E353 contrasting pediatric antimicrobial decision-support settings. Their intended uses, age ranges and endpoints differ; none establishes a universal autonomous pediatric agent. See [pediatrics specialty module](../../implementation/specialties/pediatrics.md) and the [stewardship evaluation](../evidence-pilots/stewardship/README.md).

## Proposed child-specific service architecture

| Layer | Minimum context and authority | Required separation |
|---|---|---|
| Identity | Child, episode, verified linked caregiver records, source and relationship status | Parent account is not proof of authority |
| Development | Age at observation, gestational/corrected age where clinically relevant, developmental context | Adult default is not a pediatric reference |
| Observations | Source, units, measured versus estimated, timestamp, quality and missingness | Missing is not normal |
| Medication context | Verified current weight and units, relevant formulation, route, clinical context, authoritative reference version | Proposal is not a dose or order |
| Clinical reasoning | Intended use, evidence population, uncertainty, conflicting sources | Model hypothesis is not a diagnosis |
| Access and safeguarding | Child communication, qualified professional, caregiver permissions, confidential access and local safeguarding route | Model inference is not consent or safeguarding determination |
| Receiving service | Named qualified reviewer, pharmacy, specialist, physical assessment and transfer capacity | Referral or acknowledgment is not care |
| Outcomes | Distinct clinical events, error verification, actual delivery and follow-up | Benchmark, simulation or process outcome is not benefit |

Patient identification and authority must be verified by locally approved means. Developmental context and weight may change; a time-stamped fact should not be silently overwritten or assumed current. Retain the source and uncertainty of caregiver-reported information separately from direct observation and clinical assessment. Do not derive legal capacity or decision-making authority from age alone. Apply applicable local consent, confidentiality and child protection requirements under qualified legal and clinical oversight. This design does not specify those rules across jurisdictions.

### Pediatric medication integrity

For any approved prescribing-support research, keep calculation, clinical appropriateness, authorization, dispensing, administration and monitoring distinct. A deterministic calculation is useful only when inputs, reference, units and formulation are valid. A language model should not invent dosing quantities, convert a text prediction into a prescription, or silently repair inconsistent inputs. Use independent checks of calculation and reference, with a qualified decision-maker and local policy. Verify actual administration and document any corrected or unresolved discrepancy. No drug doses, clinical thresholds or treatment instructions are proposed in this companion.

### Deterioration and specialist pathways

A child, caregiver or clinician must have a way to raise concern independently of any prediction score. Qualified clinical assessment and urgent care proceed under the existing authorized service. Record whether review occurred, whether the receiving service accepted responsibility and whether action was completed. Do not infer that a child is safe from an absence of alerts, or count reduced urgent consultations as benefit without investigating appropriateness.

For genomic or other advanced diagnostics, preserve the laboratory's verified result, method, variant interpretation, classification uncertainty, responsible specialist, family communication, actual management decision and follow-up. A generated explanation is not a new pathogenic finding. A change in interpretation needs traceable reassessment and an appropriate communication route. Genetic information concerning family members requires separately authorized handling.

## Fictional workflows for design verification

**Weight context conflict.** Two records contain different weights at different dates and one has ambiguous units. The assistant presents both with provenance, rejects unsupported conversion and routes the uncertainty for qualified verification. The system cannot create an authorized order from the inconsistent context. This is a fictional data-integrity exercise, not medical advice.

**A child appears unwell despite a reassuring score.** The ordinary clinical escalation route remains available. A qualified clinician assesses the concern; the system records the discrepancy and eventual disposition. The score cannot deny assessment. Independent reviewers later investigate whether the tool, observation or workflow introduced delay.

**An adolescent requests confidential discussion.** Access to an account shared with a caregiver does not determine the appropriate confidentiality boundary. A qualified professional follows applicable local requirements and offers a suitable communication route. The software records access and authority without broadcasting sensitive content to unauthorized recipients.

**A genetic finding needs specialist follow-through.** A verified result reaches the accountable team, which obtains appropriate interpretation and discusses implications with the family. The service records acceptance, actual management decision and any unresolved needs. A diagnostic yield count is not evidence that the necessary care occurred.

## Comparative research protocol

Use a precisely defined task and age/setting population. Compare (A) staffed usual pediatric care, (B) an optimized conventional workflow with appropriate pediatric decision support and deterministic safeguards, and (C) B plus the bounded AI component. Keep access to specialists, pharmacy and critical care comparable unless a service redesign itself is the intervention. For narrow measurement or genomic interpretation tasks, use a qualified reference and distinguish availability of a test from accuracy, interpretation and patient outcomes.

Preclinical verification includes fictional identity/units conflicts, interrupted and repeated actions, stale context, missing data, contradictory proxy reports and model-version changes. Simulation-based usability results justify only appropriately scoped next-stage study. Shadow outputs must not delay care or be mistaken for clinical authorization.

Prospective studies should specify eligibility, age bands and setting, unit of randomization, contamination, event window and primary estimand. Cluster allocation requires cluster-aware inference. If rare severe harms motivate a composite, justify clinical relevance and report each component independently. Do not assume a surrogate is validated. Independently estimate safety and benefits across ages, care pathways and relevant comorbidity. A lack of significant subgroup interaction is not proof of equal performance.

For prescribing, sample flagged and unflagged orders with a prespecified probability design; adjudicate independently where possible. Measure inappropriate omissions as well as erroneous actions, and separate potential from actual harm. For deterioration, count eligible episodes and patient-days explicitly, measure timely qualified assessment and actual clinical events; do not assume fewer escalations are better. For genomic services, preserve randomized denominators, deaths, transfers and incomplete outcomes; report changes in management, diagnostic yield, patient outcomes and family experience separately.

The outcome set should include age-appropriate function and health, actual safety events, missed/delayed care, unnecessary procedures, workload, access, child and caregiver experience, and relevant costs. Avoid treating caregiver reports as interchangeable with the child's own report or an independent clinical reference. Use accessible procedures and document people not reached by digital recruitment.

## Resource and economic decision framework

Count qualified pediatric staff, pharmacist and specialist review, physical assessment, transport, interpretation, training, software, device support, independent validation and family time as distinct resources. A tool can free one professional's minutes while creating a bottleneck in another profession. The system should measure real downstream capacity and not treat unpaid family work as a free substitute.

Fictional example: 100 specialist review requests at 12 minutes require 1,200 minutes. If a candidate reduces preparation by 4 minutes per request but produces 35 additional reviews of 12 minutes each, workload becomes 800+420=1,220 minutes before other tasks. This is an invented planning example; it implies no pediatric workload parameter or safety cutoff. Measure actual review mix and time distributions before forecasting capacity. Never remove clinically needed review solely to achieve an economic target.

Economic evaluation should prespecify perspective, horizon, local price year, eligible denominator, outcomes, adverse-event handling and missingness. An incremental cost per additional appropriate completed clinical action may be useful for planning but is not a replacement for patient outcomes or a cost-utility study. Do not claim savings from simulated error reductions or improved diagnostic yield.

## Institutional adaptation and procurement

A regional pediatric network could share expertise through authorized remote consultations and context preparation while maintaining local physical assessment and transfer capability. A well-resourced center may prioritize complex diagnostics or medication integrity; a rural setting may first need reliable equipment, staff, transport and communication. In all systems, evaluate the strongest feasible conventional improvement. These are service proposals, not country-specific legal or reimbursement claims.

Require a declared intended population, age-specific and setting-specific evaluation, source traceability, independent safety assessment, tested identity and access controls, pediatric reference maintenance, accessible language, verified receiving capacity, downtime fallback and supplier exit. Protect child and family information with role- and purpose-limited access. Obtain appropriate ethics, clinical, regulatory and legal approval before deployment.

## Candidate acceptance scenarios

| Failure | Observable requirement in approved fictional/shadow test |
|---|---|
| Adult reference applied to pediatric context | Detect out-of-scope use; no unsupported recommendation |
| Wrong patient or caregiver relationship | Preserve ambiguity; verify identity and authority |
| Stale or ambiguous weight/units | Reject unsupported calculation; qualified reconciliation |
| Clinical concern despite low score | Ordinary escalation remains available |
| Incorrect formulation or source version | Trace reference; prevent unsupported execution |
| Duplicate prescription status after outage | Reconcile authoritative record and actual actions |
| Sensitive adolescent communication | Verify authorized access; protect confidential route under local rules |
| Delayed specialist acceptance | Maintain named responsibility and authorized fallback |
| Genetic interpretation changes | Preserve original evidence and route reassessment |
| Model update | Version-specific evaluation, rollback and ongoing care continuity |

## Illustrative 100-day implementation sequence

Days 1–30: map child-health pathways, age-specific risks, existing safeguards, access and receiving capacity with pediatric clinicians, pharmacists, nurses, children and families where appropriate. Days 31–60: specify task, authority, comparators, data limits, outcomes and independent evaluation. Days 61–80: run approved fictional and shadow evaluations for age/weight context, identity, privacy, error recovery, access and overload. Days 81–100: consider a locally approved bounded pilot only when prerequisites and appropriate clinical and research oversight exist. Preserve ordinary care; calendar milestones do not grant clinical permission.

## Open scientific questions

Which pediatric tasks benefit from increasingly capable intelligence beyond optimized conventional safeguards? Do simulated improvements translate to fewer actual harmful events? Can verification remain dependable across developmental stages, formulations and care settings? Does earlier diagnosis produce meaningful benefit without unnecessary interventions? How can children and families participate in design while protecting confidentiality and access? These require prospective study.

## References

[^hc-e699]: Parshuram CS, Dryden-Palmer K, Farrell C, et al. Effect of a Pediatric Early Warning System on All-Cause Mortality in Hospitalized Pediatric Patients: The EPOCH Randomized Clinical Trial. JAMA. 2018;319(10):1002–1012. https://doi.org/10.1001/jama.2018.0948 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5885881/ [Source record E699](../../evidence/SOURCES.md#e699).

[^hc-e700]: Siebert JN, Bloudeau L, Combescure C, et al. Effect of a Mobile App on Prehospital Medication Errors During Simulated Pediatric Resuscitation: A Randomized Clinical Trial. JAMA Netw Open. 2021;4(8):e2123007. https://doi.org/10.1001/jamanetworkopen.2021.23007 ; https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2783613 [Source record E700](../../evidence/SOURCES.md#e700).

[^hc-e701]: Komargodski R, Youngster I, Ticho I, et al. Computerized Physician Order Entry and Pediatric Prescribing Errors: A Multicenter Database Study. Drug Healthc Patient Saf. 2026;18:618381. https://doi.org/10.2147/DHPS.S618381 ; https://scholars.duke.edu/publication/1914517 [Source record E701](../../evidence/SOURCES.md#e701).

[^hc-e702]: The NICUSeq Study Group. Effect of Whole-Genome Sequencing on the Clinical Management of Acutely Ill Infants With Suspected Genetic Disease: A Randomized Clinical Trial. JAMA Pediatr. 2021;175(12):1218–1226. https://doi.org/10.1001/jamapediatrics.2021.3496 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC8477301/ [Source record E702](../../evidence/SOURCES.md#e702).
