# Proposed clinical reference-assurance and adjudication evaluation

**Unapproved research proposal.** No patient data, clinical exposure or validated reference standard. Complements the [follow-up clinical/economic protocol](../../evidence-pilots/followup-delivery-economics/PROTOCOL.md) and [measurement specification](../../evidence-pilots/followup-delivery-economics/MEASUREMENT.md).

## 1. Establish what the reference is meant to measure

The proposed endpoint must be clinically meaningful and defined before outcomes are compared. For an original eligible care obligation, distinguish timely appropriate performed action, justified clinical non-action, appropriate revision, incomplete or inappropriate care, and insufficient evidence. If a binary endpoint is used, specify how those states map to it. Do not force a genuinely undefined or competing-event outcome into a binary label. Independently establish the original eligible cohort, actual outcome window, responsible service and source coverage.

A clinician's review of an electronic status is not automatically independent evidence of actual care. Two clinicians can rely on the same inaccurate or incomplete record. A third reviewer who sees the earlier opinions may improve resolution but is not an independent observation by design. Diagnostic-methodology work highlights the assumptions needed when no error-free reference is available.[^e658][^e659] The STARD explanation emphasizes reference quality and missing or indeterminate results in diagnostic-accuracy reporting.[^e561] These are methodological contexts, not clinical adjudication standards.

## 2. Proposed review architecture

| Layer | Evidence and process | Failure to avoid |
|---|---|---|
| Eligibility | Independently maintained original roster and relevant clinical scope | Audit only AI-flagged or completed tasks |
| Reference rubric | Prespecified outcome definitions, edge cases, time window and reviewer qualifications | Rewrite the rubric after comparative outcomes |
| Evidence inventory | Primary records, actual receiving actions, timestamps, patient evidence where appropriate and lawful | Treat two copies of one upstream record as independent |
| First-pass review | Appropriate qualified reviewer, original evidence and explicit uncertainty | Mandatory binary classification despite inadequate evidence |
| Second-pass review | Prespecified sampling frame, qualification and masking where feasible | Only review cases the first reviewer doubts |
| Disagreement resolution | Document each initial rating, independent rationale, actual evidence and resolution | Erase disagreement history or label consensus as truth |
| Independent verification | Where available, suitably independent source and clinically appropriate reference comparison | Use the candidate AI or same shared evidence as its own ground truth |
| Reporting | All eligible cases, missing reviews, reviewer pairs, coverage, outcomes, errors and scope limitations | Report agreement alone as accuracy |

A second reviewer should not intentionally receive less information than appropriate for safe clinical care. Research masking and retrospective review must be separated from real-time clinical authority and cannot delay necessary care. The actual clinical decision remains with the responsible authorized team, irrespective of the research label.

## 3. Reference quality and independently justified uncertainty

Before using a numerical error cap, define exactly which recorded classifications it constrains, whether it is an absolute count or a probabilistic statement, and how the evidence supports it. A validation subsample does not automatically establish a deterministic upper cap for the entire cohort. Statistical upper limits, sampling weights, differences in reviewers, group composition, source availability and uncertainty require a separately justified statistical approach. Never convert inter-rater agreement into a cap on each reviewer's errors.

Where no independently justified cap exists, display that limitation; broad sensitivity ranges may be informative as hypothetical assumptions but are not evidence of actual accuracy. The paired-rating analysis provides conditional logical bounds, not a replacement for reference validation. Use its incompatible-cap result to question assumptions and recheck source evidence rather than discard disagreements or choose a favorable cap.

## 4. Falsification and acceptance scenarios

Use fictional records and nonclinical isolated effects for fault injection; none of the following is a passed real-world test.

| ID | Scenario | Evidence question |
|---|---|---|
| RA-01 | Both reviewers agree on a copied but wrong receipt | Can independent actual-effect evidence contradict both? |
| RA-02 | Both reviewers use the same incomplete source | Is shared dependence visible in the reference dossier? |
| RA-03 | Reviewers disagree on a defined outcome | Are initial ratings retained and actual evidence reconciled? |
| RA-04 | One reviewer has insufficient information | Is indeterminate distinguished from a negative rating? |
| RA-05 | Neither reviewer can assess an eligible case | Does the original denominator retain it? |
| RA-06 | Second review sampled only from apparent failures | Is review selection recorded; can the design support inference? |
| RA-07 | Reviewers see AI-generated labels | Is incorporation or review bias investigated? |
| RA-08 | AI arm has more available documentation | Is differential ascertainment measured? |
| RA-09 | Reviewer disagreement appears despite very low assumed caps | Does analysis report the inconsistency instead of deleting cases? |
| RA-10 | The source links to the wrong obligation | Is linkage independently checked? |
| RA-11 | The endpoint is not defined after a competing event | Is an appropriate estimand used rather than forced binary labeling? |
| RA-12 | One patient contributes multiple obligations | Is correlation and actual unit distinguished? |
| RA-13 | Group-specific review coverage differs | Are unknown outcomes and review selection retained by group? |
| RA-14 | A source or rubric version changes | Are original and revised classifications and scope documented? |
| RA-15 | Reviewer time diverts clinical staff from necessary care | Are workload, protected care and local stop authority assessed? |
| RA-16 | The consensus label differs from actual clinical evidence discovered later | Is correction possible without erasing original evidence? |

For each case document the expected and observed behavior, evidence source, affected denominator, unresolved owner, version, reviewer, corrective action and scope of any conclusion. Cases RA-03/04/05/09 relate directly to the synthetic model; the remainder require actual source, workflow or evaluation validation.

## 5. Comparative analysis and progression

Review samples must have known selection design, positive inclusion probabilities where population inference is intended, and documented missing reviews. Complete-table logical bounds apply only when the whole original cohort has a recorded rating or explicitly missing rating category. If only a sample is reviewed, incorporate the sampling design rather than assuming reviewed outcomes represent the full cohort. Clinical harms, patient experience, receiving capacity and ordinary-care displacement are separate outcomes.

For each arm and prespecified group report the original eligible denominator, paired rating table if permissible, incomplete and indeterminate ratings, initial and resolved reviews, source coverage, independently verified reference quality, adjudication time and error-assumption sensitivity. Protect small cells and confidential information. The two-reviewer bounds do not address unknown group membership, mislinkage or shared caps across groups automatically; such analyses require a joint model.

A positive comparative outcome does not establish safety if the reference process is differentially incomplete, dependent on the intervention, or unsupported. Proceed through isolated testing, authorized time-pinned replay and prospective silent assessment, with independent clinical and statistical review. Live evaluation requires separate approval, appropriate data governance, patient-partner input, conventional fallback and local stop authority. Never delay or withhold necessary care to improve the completeness of research ratings.

## 6. Audience translation

**Policymakers:** require an independent clinical outcome evaluation, not only agreement among evaluators or vendors. Fund reliable reference ascertainment and report uncertainties about what was actually measured.

**Healthcare professionals:** preserve uncertainty, actual evidence and original clinical responsibility. Review disagreement is a reason for appropriate clinical assessment, not an instruction to repeat or cancel an action. A research consensus label cannot replace current clinical judgment.

**Public:** when a service evaluates whether care improved, ask how it checked actual care, included people whose records were incomplete and corrected mistaken conclusions. Two reviewers agreeing does not necessarily mean their shared information was correct.

These are proposed evaluation principles, not empirical effects, a locally applicable legal standard or medical advice.

## References

[^e658]: Hui SL, Walter SD. Estimating the error rates of diagnostic tests. Biometrics. 1980;36(1):167–171. https://pubmed.ncbi.nlm.nih.gov/7370371/. [Canonical E658](../../../evidence/SOURCES.md#e658). PubMed record and abstract opened 2026-12-06; conditional-independence methodology, no full-text appraisal.
[^e659]: Toft N, Jørgensen E, Højsgaard S. Diagnosing diagnostic tests: evaluating the assumptions underlying the estimation of sensitivity and specificity in the absence of a gold standard. Prev Vet Med. 2005;68(1):19–33. https://doi.org/10.1016/j.prevetmed.2005.01.006. [Canonical E659](../../../evidence/SOURCES.md#e659). Publisher-indexed abstract and institutional record checked 2026-12-06; veterinary methodology, not a human clinical effect estimate.
[^e561]: Cohen JF, Korevaar DA, Altman DG et al. STARD 2015 guidelines for reporting diagnostic accuracy studies: explanation and elaboration. BMJ Open. 2016;6:e012799. https://doi.org/10.1136/bmjopen-2016-012799. [Canonical E561](../../../evidence/SOURCES.md#e561). Indexed publisher passages rechecked 2026-12-06 for imperfect references and missing/indeterminate results. Diagnostic-accuracy reporting guidance, not validation of this model.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological context.

Independent critical appraisal remains pending. No source establishes the artificial error caps, actual reviewer reliability, clinical effect or permissible deployment scope.
