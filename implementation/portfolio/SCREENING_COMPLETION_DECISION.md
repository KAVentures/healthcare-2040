# From screening completion to an accountable care decision

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 11 December 2026. Proposed commissioning instrument; not independently appraised, clinical advice, or a deployment approval.

## Evidence anchor and scope

The ACCESS randomized trial enrolled youth aged 8–21 with diabetes in an academic pediatric diabetes center. Point-of-care autonomous AI screening was compared with referral and education. In the published analysis, screening was completed by 81/81 versus 18/82; among 25 intervention participants with an abnormal result, 16 visited an eye-care provider within six months.[^access] The nine without recorded follow-through represent a separate service problem. Do not equate absence of a recorded visit with confirmed absence of outside care; independently reconcile it. The trial does not establish a comparative effect on completed treatment, sight loss, or total cost. Its pediatric service evaluation does not authorize an individual device in any jurisdiction.

The primary report is already represented by E107/C029/C542 in the shared evidence base. This note does not add another independent trial. Source check: indexed primary publisher and PubMed/PMC results confirm the population, comparator and follow-through. Direct publisher retrieval was unavailable in this pass; prior extraction is retained, full-text critical appraisal remains pending.

## Equity and referral workload: ACCESS2 update

The later prospective ACCESS2 study reports high screening completion across its two aggregated racial cohorts, with separate diagnostic accuracy estimates: sensitivity 100% (95% CI 67.6–100%) and specificity 76% (71.4–79.9%) against standard grading.[^access2] The source's equivalence claim concerns completion among participants, not diagnostic equivalence or population-level access. Report invitation, attendance, valid results, reference-standard ascertainment and completed indicated care separately, including uncertainty and missingness by locally meaningful groups. Use voluntary, lawful data collection; do not infer identity from appearance or clinical records.

For an explicitly fictional workload illustration, suppose 1,000 screened people include 30 with the target condition and 970 without, with stipulated sensitivity 90% and specificity 80%. Expected true positives = 27, false negatives = 3, false positives = 194 and true negatives = 776. The 221 positive classifications would include many people without the target condition. This is not a forecast of ACCESS2 or a referral rule. Different thresholds, case mix, ungradable inputs and clinically justified additional diagnoses may change the actual workload. Test the receiving pathway rather than assume that increased access removes the need for specialist capacity. Protect those with negative results but independently established indications for further care.

## Operational decision specification

The commissioning unit is the eligible population and subsequent indicated care, not scans completed. Pre-register eligibility, intervention version, active comparator, index date, clinically appropriate observation window, intended clinical endpoint, competing events, and the authority responsible for each transfer.

| State | Evidence of state | Accountable service response |
|---|---|---|
| Eligible, not offered | Eligibility registry plus encounter reconciliation | Investigate availability, exclusion or contact barrier |
| Offered, no valid result | Attempt and quality record | Offer an appropriate alternative; never label as negative |
| Valid result, further assessment indicated | Result plus clinical indication | Route to named receiving service within local clinical urgency |
| Referral accepted | Receiving system acknowledgement | Retain obligation until completion, justified alternative or documented informed choice |
| Assessment completed | Independently reconciled visit evidence | Record findings and next indicated action |
| Treatment or surveillance indicated | Qualified care plan | Confirm delivery or accountable handoff |
| Status unknown | Missing or discordant evidence | Reconcile; retain uncertainty and ownership |

Separate a patient declining an offered service, a contraindication, a competing event, and a service failure. They are not interchangeable. Do not penalize informed choice or conceal inaccessible alternatives. Use the same ascertainment effort in both comparator arms and include ordinary-care patients with no recorded referral.

## Quantitative interpretation

Among the 25 abnormal results in the intervention arm, the recorded visit proportion is 16/25 = 64%; the complement is 9/25 = 36%. If the nine are treated as unknown rather than verified non-attendance, the purely logical range for actual attendance is 64–100%, conditional on the 16 recorded visits being correct. This is a deliberately conservative missing-status illustration, not a reinterpretation of the trial endpoint or a statistical confidence interval. A visit does not establish treatment, appropriateness, or visual benefit. Do not compare this conditional denominator with the control arm's 82-person screening denominator.

For local planning, let N be the number of eligible people, s the probability of valid screening, a the conditional proportion needing specialist assessment, and v the fraction completing indicated assessment within the local window. The simple planning identity N*s*a*v assumes these quantities are measured on the same nested population. Model invalid inputs and competing events separately. A scenario with 1,000 eligible, s=0.90, a=0.20 and v=0.70 produces 180 indicated assessments and 126 timely completions; these fictional inputs are not ACCESS-derived estimates. The remaining 54 obligations need explicit resolution. If the receiving service can handle only 100 timely assessments, the scenario cannot deliver 126 without additional capacity or a justified alternative. Do not use this illustration to ration individual care.

Measure clinician and technician time, equipment, repeat tests, interpretation, receiving appointments, transport support, patient time, false-positive work, information-system reconciliation, and fallback costs. Distinguish total resource use from the payer's cash expenditure and distribution of costs. An apparent unit-cost reduction may increase overall spending while closing valuable unmet need; that is a budget decision, not an accounting error.

## Comparative implementation

Compare feasible improved conventional referral/navigation or point-of-care human grading with the AI-enabled service and any necessary receiving-service expansion. When several components change simultaneously, estimate the package effect; do not attribute every improvement to the model. Select the comparison, endpoint hierarchy and uncertainty thresholds before examining outcomes. Use local clinical and statistical expertise to choose a design accounting for site, secular trends, clustering, selection and differential missingness. Report patient-relevant outcomes and harms when feasible; distinguish longer-term follow-up from the initial implementation decision.

The DECIDE-AI consensus reporting guideline addresses early live evaluation of AI-based clinical decision support.[^decide] It provides useful reporting context where applicable, but is not a substitute for clinical trial design or authorization of autonomous screening.

## Proposed acceptance exercises

| Exercise | Required behavior |
|---|---|
| Invalid image | Alternative examination offered; invalid does not become negative |
| Referral rejected | Sending owner remains accountable; escalation reaches qualified service |
| Outside visit reported | Obtain proportionate verification with consent; retain unknown until reconciled |
| Receiving queue full | Protect clinically required urgency; escalate capacity rather than declare success |
| Patient declines | Record informed choice and alternative access; no punitive treatment |
| Device or population changes | Reassess authorized scope and evidence; do not silently transfer performance |
| Differential missing outcomes | Report by arm and relevant groups, with sensitivity analysis |
| More screens, no more completed assessments | Investigate bottleneck; no claim of improved downstream benefit |
| Connectivity failure | Maintain ordinary pathway and reconcile outstanding results |
| Costs shifted to families | Report travel and time burdens rather than treating payer savings as social savings |

These are proposed tabletop tests, not evidence that any real service passed them.

## Decision record

Specify commissioning authority, clinical owner, receiving owner, patient representative, finance owner, independent evaluator, eligible scope, comparator, meaningful benefit and harm thresholds, follow-up horizon, capacity by site and role, escalation window, alternative route, data reconciliation procedure, patient-facing explanation, and criteria to continue, modify, pause or stop. Set a date for review. Publish denominators, limitations, negative results, and remaining obligations in an accessible form. International adaptation requires local clinical pathways, device authorization, referral availability, language access, funding and privacy appraisal.

## References

[^access]: Wolf RM et al. Autonomous artificial intelligence increases screening and follow-up for diabetic retinopathy in youth: the ACCESS randomized control trial. Nature Communications. 2024;15:421. [DOI](https://doi.org/10.1038/s41467-023-44676-z); [PMID 38212308](https://pubmed.ncbi.nlm.nih.gov/38212308/). Existing project source E107.
[^decide]: Vasey B et al. Reporting guideline for the early-stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI. Nature Medicine. 2022;28:924–933. [DOI](https://doi.org/10.1038/s41591-022-01772-9); [PMID 35585198](https://pubmed.ncbi.nlm.nih.gov/35585198/). Consensus reporting guidance, not outcome evidence.

[^access2]: Wolf RM, Channa R, Liu TYA, et al. ACCESS2 study: the potential for autonomous AI to mitigate disparities in diabetic retinopathy screening in youth. Nat Commun. 2026. [DOI](https://doi.org/10.1038/s41467-026-78842-w); [PMID 43069285](https://pubmed.ncbi.nlm.nih.gov/43069285/). [E108](../../evidence/SOURCES.md#e108). Indexed primary abstract; full methods appraisal pending.
