# Extracted comparison ledger

Date: 2026-12-01. targeted AI-assisted extraction; independent review pending.

Among adults with abnormal cancer screening results or abnormal findings associated with possible undiagnosed cancer in ambulatory care, what randomized evidence compares active follow-up coordination, electronic identification or quality-improvement support with ordinary or active comparison care?

**Scope:** Selected primary comparative trials; broader patient-navigation reviews retained as contextual, not pooled. Eligibility was operationalized after initial discovery, not prospectively registered.

## Selected randomized reports

| Source | Family | Unit | Clusters | Primary or reported follow-up endpoint | Horizon |
|---|---|---|---:|---|---|
| [E456](../../../evidence/SOURCES.md#e456) | atlas-mfocus | primary-care practice | 44 | Completion of recommended follow-up within 120 days of enrollment | 120 days |
| [E457](../../../evidence/SOURCES.md#e457) | zubkoff-vbts | medical center | 12 | Change in proportion of abnormal result follow-up from preintervention to action phase | Phase comparison; follow-up duration varied by cohort |
| [E463](../../../evidence/SOURCES.md#e463) | murphy-trigger | primary-care provider | 72 | Documented diagnostic follow-up action at final chart review | 7-month review |
| [E464](../../../evidence/SOURCES.md#e464) | chima-fht | general practice | 40 | Recorded guideline-based follow-up at 12 months after practice randomization | 12 months |

## Reported estimates (not pooled)

| Source | Candidate / comparator | Measure | Estimate (95% interval) | Null in interval |
|---|---|---|---|---|
| E456 | navigation / usual | percentage-point-difference | 8.5 (4.8 to 12) | no |
| E457 | action / pre | percentage-point-difference | -0.78 (-6.88 to 5.31) | yes |
| E457 | action / pre | percentage-point-difference | 0.36 (-5.19 to 5.9) | yes |
| E463 | trigger-review / control | risk-ratio | 1.41 (1.25 to 1.58) | no |
| E464 | fht-cancer / active-ckd | percentage-point-difference | 2.6 (-2.8 to 7.9) | yes |
| E464 | fht-cancer / active-ckd | odds-ratio | 1.15 (0.87 to 1.53) | yes |

An interval containing the null is not evidence of equivalence. Reported adjusted contrasts must not be reconstructed from raw percentages. The numeric rows do not establish clinical benefit.

## Denominator and method review

### E456 — atlas-mfocus

11,980 eligible patients overdue for at least one defined screening-result follow-up; 3 networks; English or Spanish eligibility.

- Unblinded, COVID-19 period, integrated EHR networks; exclusions and cancer-type mix limit transportability.
- Adjusted arm rates are not raw event fractions; do not reconstruct counts by multiplying these rates by n.
- Cost was not evaluated; downstream cancer outcomes and harms not established by this endpoint.
- Supplementary protocol, algorithm definitions, subgroup estimates and missingness require independent appraisal.

Independent review questions:

- Check cluster allocation and analysis; determine exact eligible denominator and exclusions after assignment.
- Check primary endpoint definition and completion ascertainment, including outside-system records.
- Assess whether comparator and outreach components are feasible in intended target setting.

### E457 — zubkoff-vbts

12 centers randomized to three implementation sequences; 11 teams completed; results measured using electronic triggers, not unique patient-level enrollment denominators.

- Stepped-wedge, per-protocol analysis; assess secular trends, implementation timing and noncompletion.
- Counts of tests, abnormal results and trigger flags are not interchangeable with patient-level endpoint denominators.
- Locally heterogeneous interventions and electronic outcome ascertainment; no pooled equivalence claim.
- Subgroup/site result requires independent interpretation and multiplicity assessment.

Independent review questions:

- Reconcile 12 randomized centers with 11 completed teams and exact phase denominators.
- Inspect time adjustment, clustering, outcome trigger performance, missingness and sensitivity analyses.
- Assess differences between heterogeneous site-selected interventions and the proposed target intervention.

### E463 — murphy-trigger

10,673 abnormal findings; 1,256 trigger flags; 733 included in reported final delayed-evaluation comparison after review (369 and 364).

- Two integrated systems, provider clusters, manually reviewed records and active provider communication.
- Trigger flags, confirmed delays and all abnormal findings are different denominators.
- Lung trigger comparison small; no significant lung timing difference reported.
- Only 23 cancers detected in follow-up; no definitive cancer-incidence or patient-benefit conclusion.

Independent review questions:

- Verify flow diagram and exclusions from flagged cohort to 733 analyzed cases.
- Check clustering, potential post-randomization selection and definition of documented follow-up action.
- Assess manual review and communication effort, existing ordinary follow-up and outside-system ascertainment.

### E464 — chima-fht

7,555 patients identified by abnormal blood-test algorithms, 21 intervention practices and 19 active-control practices.

- Active quality-improvement comparator with different clinical target; do not call it no-treatment control.
- Open and closed eligible cohorts, EMR ascertainment, potentially high-performing volunteer practices and pandemic context.
- Raw arm difference and adjusted effect are different quantities; do not replace reported adjusted effect with subtraction.
- Limited uptake of supportive components and possible ceiling effect; these are possible explanations, not identified causal mediators.

Independent review questions:

- Check stratification, cluster analysis and eligible accrual relative to randomization.
- Verify coded outcome and sensitivity definitions, timing, missingness and outside-system data.
- Assess implementation fidelity, active comparator and potential ceiling effect without assuming it explains the result.

## Candidate decisions

| Record | Role | Decision | Access | Reason |
|---|---|---|---|---|
| [P01](https://pmc.ncbi.nlm.nih.gov/articles/PMC10565610/) | primary-trial | include | primary-html | Primary randomized implementation trial with abnormal-result follow-up endpoint. |
| [P02](https://pmc.ncbi.nlm.nih.gov/articles/PMC11525607/) | primary-trial | include | primary-html | Randomized rollout of organizational intervention with electronic follow-up outcome; include null result. |
| [P03](https://pmc.ncbi.nlm.nih.gov/articles/PMC4622097/) | primary-trial | include | primary-html | Randomized provider-level trigger plus review and communication intervention. |
| [P04](https://pmc.ncbi.nlm.nih.gov/articles/PMC12010534/) | primary-trial | include | primary-html | Practice-cluster trial of support plus education against active comparator; include null result. |
| [P05](https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2835079) | review | context-only | primary-html | Review spans screening and follow-up; retain follow-up subset and uncertainty, not another independent trial. |
| [P06](https://pubmed.ncbi.nlm.nih.gov/40935221/) | related-report | related-only | indexed-only | Reports two decision support implementations from same multisite trial; avoid double counting. |
| [P07](https://pubmed.ncbi.nlm.nih.gov/23873756/) | development | exclude | indexed-only | Retrospective trigger development and PPV validation; not randomized intervention effect. |
| [P08](https://pubmed.ncbi.nlm.nih.gov/27273602/) | primary-trial | exclude | indexed-only | Initial screening completion in high-risk overdue population, not follow-up of abnormal results. |
| [P09](https://pubmed.ncbi.nlm.nih.gov/38381754/) | review | defer | indexed-only | Potentially relevant review; primary study overlap and extraction not inspected. |
| [P10](https://pubmed.ncbi.nlm.nih.gov/35650466/) | review | defer | indexed-only | Potentially relevant contrary review finding for abnormal result resolution; full source and overlap need review. |
| [P11](https://pubmed.ncbi.nlm.nih.gov/39424768/) | qualitative | defer | indexed-only | Relevant to communication and implementation, not randomized effect; separate qualitative question. |

## Search limitations

Targeted seed-based discovery, not exhaustive MEDLINE, CENTRAL or other database searches; no reproducible total hit count, independent screening, language coverage, full duplicate audit, protocol or supplement extraction. Search result order and indexing may change. Candidate decisions refer only to records inspected for this pilot.

## Interpretation

No pooled estimate: settings, eligible populations, intervention packages, cluster units, endpoint definitions and horizons differ. Two selected primary reports show favorable process findings, two do not establish benefit on their primary follow-up comparison. This is not vote counting or a complete evidence assessment. None establishes a general effect of generative AI, mortality benefit, net economic benefit or clinical authorization. Review overlap and uninspected supplements remain unresolved.

## References

- [E456](../../../evidence/SOURCES.md#e456) — [retrieved or indexed record](https://pmc.ncbi.nlm.nih.gov/articles/PMC10565610/); Abstract; Methods—Study Design and Participants; Results; Discussion—Limitations.
- [E457](../../../evidence/SOURCES.md#e457) — [retrieved or indexed record](https://pmc.ncbi.nlm.nih.gov/articles/PMC11525607/); Abstract; Methods; Results.
- [E463](../../../evidence/SOURCES.md#e463) — [retrieved or indexed record](https://pmc.ncbi.nlm.nih.gov/articles/PMC4622097/); Abstract; Methods—Trial Design, Participants, Intervention; Results—7-month chart review.
- [E464](../../../evidence/SOURCES.md#e464) — [retrieved or indexed record](https://pmc.ncbi.nlm.nih.gov/articles/PMC12010534/); Abstract; Method—Design and Outcomes; Table 4; Discussion—Strengths and limitations.
- [E465](../../../evidence/SOURCES.md#e465) — [retrieved or indexed record](https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2835079); Abstract; Table; Discussion.
- [E466](../../../evidence/SOURCES.md#e466) — [retrieved or indexed record](https://pubmed.ncbi.nlm.nih.gov/40935221/); Indexed title and abstract excerpts; direct PubMed and publisher blocked.
