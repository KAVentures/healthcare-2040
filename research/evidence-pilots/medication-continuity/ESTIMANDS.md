# Measurement and uncertainty

Proposed methodology, not a clinical guideline. Define patient, medication assertion, decision opportunity, actual action and adverse event separately. One person may have multiple medicines and repeated actions; a discrepancy is not a distinct patient injury. Record event multiplicity and denominators.

## All-opportunity treatment integrity

Classify a sampled decision opportunity independently as change warranted, no change warranted, uncertain or not evaluable, with approved clinical alternatives and patient preference. Distinguish warranted change from its direction: addition, continuation correction, cessation, dose adjustment, temporary hold or review. Never reward change volume alone. Count warranted decisions completed, unwarranted changes, missed warranted decisions, and explicitly unresolved cases. A legitimate refusal or changed indication must be adjudicated rather than relabeled as an error automatically.

For N eligible opportunities, k verified failures and m unknown outcomes, logical failure bounds are [k/N,(k+m)/N], assuming verified labels are correct. These are not confidence intervals. Apply analogous bounds to patient-level harm, not task-level counts unless the estimand is task-level. For a difference between two arms, subtract the other arm's upper bound from the first lower, and vice versa; add design-based sampling uncertainty separately. Reference labels can themselves be wrong and require sensitivity assessment.

## Mechanism versus patient outcome

Separate record reconciliation, recommendation, human acceptance, clinically appropriate action, patient understanding/access, monitoring, rescue and clinical outcome. Each transition can fail. A medication-count reduction could reflect benefit, unnecessary change, contraindicated cessation or a clinically appropriate temporary interruption. Process measures may improve while clinical outcomes remain uncertain, as illustrated in the selected studies.[^hc-e580][^hc-e584]

## Expected value and workload

For a simplified decision-opportunity population, suppose p fraction truly warrants change. A candidate's sensitivity s and false-positive fraction f create Nps warranted proposals and N(1−p)f unwarranted proposals. Under a hypothetical random review fraction v, corrected true and false candidate counts must be limited by both review capacity and availability. A clinically appropriate reviewer may reject false proposals and legitimately reject a proposal that is inconsistent with patient preference. This formula is a mechanism illustration, not an instruction to prioritize cases randomly.

A clinically acceptable decision depends on separate omission and commission risks, severity, clinical benefit, preferences and follow-up. A single scalar total cannot compensate for a failed severe-harm gate. The proposed model retains distinct workload, omissions, inappropriate changes and unresolved follow-up, and reports conditional net-loss sensitivity only when hypothetical harm weights are declared.

## Selection and competing outcomes

Analysis among accepted changes conditions on a postassignment variable. Retain the eligible denominator regardless of acceptance. For clinical outcomes with death, transfer, loss to follow-up or changed treatment indication, prespecify competing-event and observation strategy; never assume missing outcome is a favorable outcome. Distinguish incidence rate, risk, hazard ratio and adjusted odds ratio; do not pool unlike effect scales. Preserve exact window and cohort.

## Verification design

Use known selection probabilities by signal, clinical risk, setting and access group. Sample no-proposal and no-action strata. Retain incomplete source access and uncertain labels. Report weighted population estimates and variance appropriate to the design, independent adjudicator disagreement, and outcome maturity. Reference audit capacity must be protected from the operational candidate queue. Clinical care for discovered urgent concerns takes priority over research blinding under approved procedures.

## References

[^hc-e580]: McDonald EG et al. The MedSafer Study—Electronic Decision Support for Deprescribing in Hospitalized Older Adults: A Cluster Randomized Clinical Trial. JAMA Intern Med. 2022;182:265–273. https://doi.org/10.1001/jamainternmed.2021.7429 ; https://pubmed.ncbi.nlm.nih.gov/35040926/ [Source record E580](../../../evidence/SOURCES.md#e580).

[^hc-e584]: Tamblyn R et al. Effect of an Electronic Medication Reconciliation Intervention on Adverse Drug Events: A Cluster Randomized Trial. JAMA Netw Open. 2019;2:e1910756. https://doi.org/10.1001/jamanetworkopen.2019.10756 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6755531/ [Source record E584](../../../evidence/SOURCES.md#e584).
