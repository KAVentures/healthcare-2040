# Proposed audit design for independent clinical outcome verification

**Unapproved research proposal.** Companion to the [prospective follow-up evaluation](../../evidence-pilots/followup-delivery-economics/PROTOCOL.md), [measurement specification](../../evidence-pilots/followup-delivery-economics/MEASUREMENT.md) and [reference-assurance protocol](../adjudication-error-assurance/PROTOCOL.md). The calculations are research tools; they do not establish clinical readiness.

## 1. Design the clinical denominator first

Define the eligible roster, endpoint, cutoff, clinical authority and independent reference process before identifying the candidate system's apparent successes or failures. Include cases without an AI flag, inaccessible records, revised clinical plans, referrals that were not accepted and people not using digital services. A binary endpoint must be well defined for every eligible record; where it is not, choose a clinically defensible estimand rather than relabeling undefined outcomes.

Protect necessary care and use authorized escalation. Research sampling must not determine which patients actually receive follow-up or which concerns clinicians address. Outcome audit and real-time clinical care serve different purposes.

## 2. Proposed fixed-size probability audit

| Step | Evidence to record |
|---|---|
| Freeze original eligibility | Source, version, inclusion/exclusion, counts, timing and independent completeness assessment |
| Specify strata | Prespecified disjoint exhaustive strata, size and clinical rationale; no post-outcome definitions |
| Select sample | Sampling frame, fixed size per stratum, design, randomization record and eligible unit |
| Preserve actual sample | All selected IDs in locally authorized environment; no quiet replacement of inaccessible records |
| Review | Original rating, source provenance, missing or indeterminate status and responsible clinical route |
| Verify reference | Independent source, error and linkage checks, actual verification coverage, shared dependencies |
| Define uncertainty | Justified cap or clearly hypothetical cap grid, actual scope, separate sampling and observation uncertainty |
| Analyze | Design-valid statistical procedure, complete selected denominator, uncertainty and error-cap sensitivity |
| Report | Population and sample flow, outcome definition, design deviations, subgroup scope, burden and independent review |

The proposed simple-random-sampling model assumes uniform fixed-size selection without replacement. Complex designs may require other methods; a risk-targeted audit may be operationally useful while being unsuitable for the same population inference. If both are used, retain them as different samples with different purposes. Verification-selection bias is relevant methodological context, not evidence that the actual audit is biased.[^e660]

Sampled records that cannot be reviewed must remain in the sampling record as unknown. Do not silently substitute new records, assume unknown is failure or success, or treat the reviewable subset as a fresh probability sample. If a valid replacement or nonresponse design is specified, use an analysis that actually reflects it.

## 3. Error cap and verification dossier

A cap of e means that no more than e recorded binary labels in the specified sample are wrong relative to the defined actual endpoint. It is not a false-negative rate, inter-rater agreement score, statistically estimated upper bound or universal accuracy assumption. An audit team must document the evidence supporting the cap and whether the support is deterministic, probabilistic, hypothetical or absent.

For stratified audit, distinguish a single shared cap from independent per-stratum caps. Do not allocate an overall cap independently to every group and call the result an exact representation of the shared constraint. Conversely, do not impose a narrow shared cap simply to obtain tighter results. If the available evidence does not justify such a constraint, label it a scenario and show alternatives, including no reliable cap.

A second review is not automatically independent actual-outcome verification. Record where reviewers rely on the same clinical notes, summaries or administrative states. Preserve initial and corrected ratings and distinguish incomplete review from incorrect review. STARD's explanation provides useful diagnostic-reporting context concerning reference and missingness.[^e561]

## 4. Tabletop and analysis acceptance checks

| ID | Fictional test | Expected research response |
|---|---|---|
| AV-01 | Audit includes only cases marked closed by AI | Restrict claim to actual reviewed population; independently enumerate original roster |
| AV-02 | Selected record inaccessible | Retain selected membership and unknown review |
| AV-03 | Nonresponse depends on actual outcome | Do not assume complete cases form a random sample |
| AV-04 | Two reviewers repeat one false status | Record shared dependency; no accuracy inference from agreement alone |
| AV-05 | Sample size changed after interim result | Fixed-size confidence claim no longer applies without valid sequential design |
| AV-06 | Sampled outcome undefined after competing event | Revise endpoint handling with independent review; no forced binary label |
| AV-07 | Observed labels include a recorded error | Include compatible latent count under justified sensitivity assumptions |
| AV-08 | Every selected review missing | Retain full uncertainty; no positive or negative claim |
| AV-09 | Entire eligible population sampled | Distinguish remaining observation uncertainty from sampling uncertainty |
| AV-10 | One stratum unsampled | Report its unconstrained contribution; no inference from other strata alone |
| AV-11 | Shared error cap imposed across strata | Enforce once across the actual scope |
| AV-12 | Error cap estimated from same data | Address cap uncertainty and selection; no deterministic-cap guarantee |
| AV-13 | Strata changed after inspecting results | Do not claim original fixed-stratum guarantee |
| AV-14 | Missing group membership or overlapping strata | Use a compatible joint model; do not infer individual attributes |
| AV-15 | Reviewer time diverts ordinary clinical care | Record resource burden and protect necessary services |
| AV-16 | Apparent improvement depends on disputed cap | Report sensitivity and withhold unsupported efficacy conclusion |

These are proposed falsification and process-review cases, not passed real clinical tests. AV-02/03/07–11 have direct analogues in the synthetic calculations; other cases require additional design, source or governance evidence.

## 5. From audit to service decision

Report the original population denominator, the actual sampling design, verified outcomes, missingness and correction history, interval assumptions, actual audit cost and staff burden. Distinguish finite-cohort description from generalization, causal inference and future operational safety. An exact interval under a specified design does not demonstrate that an intervention caused any difference or is safe to deploy.

A final comparative protocol must prespecify primary contrasts and account for repeated patients, cluster assignment, interference, subgroup analyses and multiplicity. For an actual study, obtain qualified independent clinical and statistical review, patient-partner input, approved access and data governance, resource and conventional fallback plans, and separate authorization for clinical exposure. Do not use the example's counts as clinical sample-size or safety thresholds.

**Policymakers:** commission independent probability-based outcome assurance where appropriate; fund the verification work and report missing and erroneous observations transparently.

**Healthcare professionals:** preserve selected records and uncertainty in research evaluation, while maintaining current clinical responsibility and appropriate care regardless of sample membership.

**Public:** an evaluation should include people whose records are difficult to check, explain how cases were selected and be candid about what remains unknown. The examples do not describe an actual service.

No actual patient records, confidential small-cell counts or identifying data should be uploaded to the public repository.

## References

[^e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110(512):1491–1499. https://doi.org/10.1080/01621459.2014.966191. [Canonical E560](../../../evidence/SOURCES.md#e560). Author institutional repository abstract and bibliographic record checked 2026-12-06. Methodological context; the construction here is elementary two-tail inversion, not a replication of Wang's optimal procedures.
[^e660]: Begg CB, Greenes RA. Assessment of diagnostic tests when disease verification is subject to selection bias. Biometrics. 1983;39(1):207–215. https://doi.org/10.2307/2530820. [Canonical E660](../../../evidence/SOURCES.md#e660). PubMed-indexed abstract passage and institutional metadata checked 2026-12-06; direct PubMed open blocked. Diagnostic verification-selection methodology, not an AI trial.
[^e561]: Cohen JF, Korevaar DA, Altman DG et al. STARD 2015 guidelines for reporting diagnostic accuracy studies: explanation and elaboration. BMJ Open. 2016;6:e012799. https://doi.org/10.1136/bmjopen-2016-012799. [Canonical E561](../../../evidence/SOURCES.md#e561). Publisher and PMC-indexed passages on reference standards, variability and missing or indeterminate results checked 2026-12-06. Diagnostic-accuracy reporting guidance.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological background.
[^e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://arxiv.org/abs/2006.04347. [Canonical E611](../../../evidence/SOURCES.md#e611). Previously source-checked sequential inference context, not implemented here.

Independent appraisal remains pending. None of these sources provides clinical parameters, deterministic reviewer error caps, healthcare AI effectiveness, or validation of the proposed application.
