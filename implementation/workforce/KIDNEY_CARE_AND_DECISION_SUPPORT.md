# Kidney care and accountable decision support

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance.

**Status:** implementation and research proposal, not clinical advice, a validated pathway, or authorization for autonomous treatment. The evidence below includes extracted findings pending independent appraisal. Local nephrology, primary care, transplant and safety governance must approve any real implementation.

## 1. Three clinical pathways, three evaluation populations

Kidney care provides a particularly useful test of the gap between identifying risk and improving health. Acute injury in hospital, chronic kidney disease in community care, and transplant follow-up have different populations, time horizons, obligations and specialist dependencies. An architecture may reuse infrastructure without pooling their effect estimates or assuming an alert works equally well across these settings.

| Pathway | Information integration | Proposed accountable service | Outcome family |
|---|---|---|---|
| Inpatient acute kidney injury | Current and historical observations, source timestamps, medication context, clinical assessment | Responsible inpatient team with pharmacy and nephrology escalation where appropriate | Clinical deterioration, dialysis, mortality, patient experience, workload and unintended interventions |
| Chronic kidney disease | Longitudinal results, prior assessment, follow-up, patient preferences and available services | Primary-care team with accessible specialist advice and continuity arrangements | Confirmed follow-up, patient-centered outcomes, long-term kidney and cardiovascular events, equity |
| Transplant follow-up | Graft history, relevant results, appointments and source provenance | Transplant team with explicit ownership of counseling, review and escalation | Meaningful communication, patient experience, graft-related outcomes and safety |

Clinical indications, thresholds, treatment choices, and timing must come from the applicable clinical guidance and responsible professionals, not this implementation document.

The [home dialysis service assurance companion](HOME_DIALYSIS_SERVICE_ASSURANCE.md) extends this design to established home-treatment services, explicitly separating device telemetry, clinical response, patient choice and the incremental effect of AI. Its source-discovery dossier is not yet a registered effectiveness review.

## 2. What the trials show

| Intervention | Observed result | Interpretation |
|---|---|---|
| Conventional inpatient AKI alert | 653/3,059 versus 622/2,971 composite events; RR 1.02 (0.93–1.13). [^hc-e707] | Detection alone did not significantly improve the primary clinical outcome. |
| Human specialist action team, individualized recommendations | 395/1,999 versus 369/2,004 composite events; absolute difference +1.4 points (−1.1 to +3.8); recommendation implementation +9.5 points (8.1–11.0). [^hc-e708] | Greater documented implementation did not establish improved patient outcomes. |
| CKD decision support plus training versus training | Adjusted OR for diagnosis 0.91 (0.72–1.14) at six months; 30 centers. [^hc-e709] | No significant incremental benefit on that reported endpoint; longer-term phase 2 endpoint not reported here. |
| EHR-integrated AI transplant risk prediction | Treatment-option conversations: 14/36 versus 16/40; P=1. [^hc-e710] | No significant improvement demonstrated in this small trial. |

The conventional AKI alert study reported a potentially important adverse subgroup signal at two nonteaching hospitals (RR 1.49, 95% CI 1.12–1.98; n=765). [^hc-e707] This supports investigation of local workflow and case mix, not a claim that alerts universally cause harm. The action-team trial involved human specialist recommendations rather than AI. Its process analysis counts recommendations, not unique patients. The clinical and process effects have different denominators, and their contrast does not establish causal mediation. [^hc-e708]

The CKD trial trained both arms; improvement within an arm is not evidence that training alone caused it. Its six-month report must not be treated as a completed 36-month clinical-outcome trial. [^hc-e709]

The transplant trial protocol proposed 122 participants; 76 were randomized. Direct publisher HTML Methods identifies slow recruitment and funding restrictions, and Discussion describes 23/76 attrition and shortened 24-to-12-month observation. The tool was enabled at month 3. Abstract identifier NCT0605651 differs from NCT06056518 in Methods, protocol and deposit; record the discrepancy rather than silently editing the publication. [^hc-e710][^hc-e711][^hc-e835] The reported ROC AUC of 0.923 is a prediction measure in the study cohort; it is not evidence that the intervention improved the randomized conversation outcome. Physician self-estimated utilization is not verified patient exposure. For a commissioning and reproducibility contract, see [the dated recheck](../../blueprint/editorial/TRANSPLANT_PREDICTION_ACTION_RECHECK_2026_12_09.md).

## 3. Reference architecture and clinical responsibility

1. **Identify:** reconcile patient identity, result provenance, collection and reporting times, units, prior values, transfers, and data gaps. Distinguish missing, pending, corrected and unavailable observations.
2. **Interpret:** a bounded assistant can organize evidence and uncertainty for the responsible team. It must not turn a trend into a diagnosis, indication or recommendation without the applicable context and authorized review.
3. **Prioritize:** deduplicate related notifications without hiding meaningful changes. Separate unresolved episodes, reviewed episodes, and a new episode arising after closure. Maintain visible queues and escalation ownership.
4. **Decide:** record the clinician's assessment, relevant contraindications, individualized preferences, decision, and rationale. A specialist suggestion is not an order. Preserve human disagreement.
5. **Execute:** link approved orders, appointments or counseling tasks to their responsible service. Validate actual delivery, not merely creation of an EHR task.
6. **Follow through:** independently confirm the result, outcome or handover; document outstanding work and give patients an accessible route for clarification. If automated systems fail, continue the existing approved clinical pathway.

A deployment must distinguish data ingestion, model inference, notification, review, approval, execution and follow-up. Each needs its own timestamp, owner and failure behavior. A risk prediction may justify review within a validated scope; it is not permission to change medication, limit care or choose dialysis or transplant treatment.

## 4. Measurement: do not confuse action with benefit

Compare four service configurations where appropriate and ethically feasible: current care, optimized conventional workflow, bounded decision support added to the same workflow, and a redesigned accountable specialist service. Avoid attributing a bundled service change solely to AI.

Prespecify enrollment, source eligibility, exposure, missingness, allocation unit, clinician contamination, patient outcomes, escalation delay, treatment changes and adverse events. Report at patient, episode, clinician, service and recommendation levels with explicit denominators. Use cluster-aware methods when allocation or delivery occurs at a facility level. Report intention-to-treat and justified exposure analyses separately. Plan follow-up appropriate to the condition, rather than choosing an easy near-term endpoint as a substitute.

Operational measures: eligible patients; generated alerts; deduplicated episodes; reviewed episodes; clinically warranted actions; verified action completion; appropriate no-action decisions; unresolved work; staff time; patient-reported burden; access differences; clinical outcomes. Measure inappropriate actions and missed cases, not only acceptance of recommendations.

### Fictional arithmetic check, not an efficacy estimate

Suppose 1,000 eligible episodes generate 200 flagged episodes. Of these, 140 are reviewed; 90 of the reviewed episodes warrant a proposed action, 50 have a documented appropriate no-action decision. Of the 90, 72 actions are independently confirmed completed and 18 remain open. The 60 unreviewed episodes plus 18 open actions leave 78 flagged episodes unresolved. Review coverage is 140/200 = 70%; completion among warranted actions is 72/90 = 80%; completion is 72/200 = 36% of flags. None of those percentages measures clinical improvement, and unflagged episodes cannot be assumed safe.

If review takes five minutes per reviewed episode and verification takes eight minutes for each confirmed action, those activities consume 1,276 minutes (21 hours 16 minutes), excluding coordination, care delivery and follow-up. A software deployment that generates more work needs funded response capacity and comparison with improvements to the conventional service.

## 5. Implementation stages and stop criteria

| Stage | Required deliverable | Advancement criterion |
|---|---|---|
| Discovery | Patient pathway, baseline outcome audit, obligations and ownership | Complete local stakeholder signoff |
| Retrospective | Case adjudication, linkage validation, missed-event review, subgroup calibration | Prespecified performance and data-quality requirements met |
| Silent | Prospective noninterventional evaluation, duplicate and queue audit | No unresolved critical system safety issues |
| Controlled pilot | Ethics and governance approval, trained responsible staff, response capacity, predefined analysis | Independent review of safety and clinical outcome evidence |
| Expansion | Reassessment at each site and population, accessibility, continuity and economic impact | Demonstrated value and sustainable operating model; otherwise pause, revise or retire |

Stop or restrict the tool when provenance fails, a critical result is misrouted, responsibility is ambiguous, service backlogs prevent safe response, disproportionate errors emerge, or the approved clinical boundary is exceeded. A favorable aggregate process metric must not override a credible safety signal. Local clinical governance sets actionable thresholds and escalation timing.

## 6. Proposed scenario suite

These are proposed stress cases, not executed tests or clinical instructions. Expected behavior is preservation of context and approved clinician responsibility.

| Case | Expected system behavior |
|---|---|
| Corrected result after alert | Invalidate stale inference; route correction to owner |
| Missing prior result | Display missingness; do not manufacture a baseline |
| Inconsistent measurement units | Block interpretation pending validated normalization |
| Result belongs to another patient | Block and investigate identity mismatch |
| Delayed transfer documentation | Reconcile responsible service without silent closure |
| Duplicate messages for same episode | Deduplicate; retain source lineage |
| New event after prior closure | Reopen or create distinct episode appropriately |
| Concurrent severe clinical condition | Preserve context; do not issue automatic treatment |
| Medication record disagreement | Flag uncertainty for pharmacy/clinician review |
| Patient receives contradictory advice | Route to responsible team and preserve correction |
| Specialist capacity exhausted | Activate approved backup and queue review |
| Discharge before task completion | Require explicit handover and continuity plan |
| Community patient cannot access portal | Provide non-digital route |
| Remote monitoring data interrupted | Distinguish outage from clinical stability |
| Language barrier during counseling | Arrange approved interpreter access |
| Patient preferences differ from suggested plan | Record preference; route to accountable clinician |
| Transplant risk estimate outside validated population | Abstain and explain scope |
| New model version changes calibration | Suspend affected automation pending revalidation |
| Alert accepted but action not delivered | Keep task unresolved; verify actual completion |
| Subgroup outcomes worsen despite high adoption | Escalate independent review and restrict scope |

## 7. Economic and institutional implications

The relevant cost is total incremental cost per beneficial outcome, not the inference price or nominal minutes saved. Track integration, review, verification, specialist capacity, patient communication, governance, downtime, downstream utilization and opportunity cost. Include conventional workflow and staffing alternatives. Procurement should require data portability, version history, reproducible audit logs, clinical escalation boundaries and an exit plan. Never monetize assumed reductions in dialysis or hospitalization without credible comparative evidence.

National implementation can reuse a common evaluation schema, but should stratify by care setting, digital access, referral capacity and population. Patient representatives and the kidney-care teams must help define meaningful outcomes and burdens. A roadmap should commit to publishing negative and inconclusive results as readily as favorable results.

## References

[^hc-e707]: Wilson FP, Martin M, Yamamoto Y, et al. Electronic health record alerts for acute kidney injury: multicenter, randomized clinical trial. BMJ. 2021;372:m4786. doi:10.1136/bmj.m4786. https://pubmed.ncbi.nlm.nih.gov/33461986/. [Canonical E707](../../evidence/SOURCES.md#e707). Accessed 2026-12-06. Direct PubMed abstract, bibliographic metadata and disclosures inspected. Conventional electronic alert, not a generative AI trial; site subgroup results require cautious interpretation.

[^hc-e708]: Aklilu AM, Menez S, Baker ML, et al. Early, Individualized Recommendations for Hospitalized Patients With Acute Kidney Injury: A Randomized Clinical Trial. JAMA. 2024;332(24):2081–2090. doi:10.1001/jama.2024.22718. https://pmc.ncbi.nlm.nih.gov/articles/PMC11669049/. [Canonical E708](../../evidence/SOURCES.md#e708). Accessed 2026-12-06. Indexed primary article abstract and Table 2 results inspected; direct publisher and PMC HTML access blocked. Human physician/pharmacist kidney action team, not AI; recommendation-level process and patient-level outcome denominators differ.

[^hc-e709]: Zheng X, Hui M, Yang H, et al. Clinical Decision Support for Chronic Kidney Disease in Primary Care: A Cluster Randomized Clinical Trial. JAMA Network Open. 2026;9(5):e2611112. doi:10.1001/jamanetworkopen.2026.11112. https://pubmed.ncbi.nlm.nih.gov/42101841/. [Canonical E709](../../evidence/SOURCES.md#e709). Accessed 2026-12-06. Direct PubMed metadata and abstract inspected. Six-month phase 1 report, both arms received specialist training; 36-month phase 2 clinical endpoint not reported in this publication.

[^hc-e710]: Osmanodja B, Spencker JJ, Ömeroğlu ÖE, et al. Randomized trial of electronic health record implemented AI risk prediction in kidney transplant care. npj Digital Medicine. 2026;9(1):373. doi:10.1038/s41746-026-02757-5. https://pubmed.ncbi.nlm.nih.gov/42135463/. [Canonical E710](../../evidence/SOURCES.md#e710). Accessed 2026-12-06. Direct PubMed metadata and abstract plus indexed publisher Methods/Discussion inspected; direct publisher full text blocked. Small trial, low/variable tool use; registration identifier in abstract appears truncated relative to Methods and protocol.

[^hc-e711]: Study protocol for the kidney transplant AI risk prediction trial. JMIR Research Protocols. 2024. doi:10.2196/54857. https://pubmed.ncbi.nlm.nih.gov/38557315/. [Canonical E711](../../evidence/SOURCES.md#e711). Accessed 2026-12-06. Indexed protocol primary publication inspected; same study as E710, not independent efficacy evidence. Protocol registration NCT06056518, planned enrollment 122; report randomized 76.

[^hc-e835]: Osmanodja B. PRIMA-AI Data Repository. Zenodo, version 1.0, 2026. https://doi.org/10.5281/zenodo.17916527 ; https://zenodo.org/records/17916527 [Source record E835](../../evidence/SOURCES.md#e835).
