# Synthetic comparative release-policy exposure model

All inputs and policies are invented. The model is an algebraic stress test of a binary clinically material error proxy, not a calibrated clinical model or a recommendation about release authority. It does not simulate patients, rare harms, treatment decisions, staff time, clinical deadlines or confidence intervals.

## Model

Two groups have weights 1−w and w. Incumbent error proxy is min(1,b+d) in the common group and min(1,b+d+e) in the second group. A candidate hypothetically repairs fraction r of drift and introduces a second-group regression g: candidate proxies min(1,b+d(1−r)) and min(1,b+(d+e)(1−r)+g). All values are invented; group status is an abstract clinical subgroup, not demographic classification.

The weighted candidate-incumbent difference is D=(1−w)D_A+w D_B. For aggregate gating, a hypothetical oracle declares a detectable problem when D exceeds the illustrative margin; for subgroup gating, when either group difference exceeds it. This oracle is **not available in a real deployment**; the model applies assumed screening and monitoring probabilities conditional on this latent scenario. Pre-release screening blocks with probability screen×screenFactor if harmful by the policy criterion, or with a fictional false-halt probability otherwise. Approved candidates have initial exposure fraction f for the delayed-label portion t of the horizon; subsequently full exposure except when a monitored alarm leads to successful restoration. Expected candidate exposure X=pass×[f t+(1−t)(1−alarm×restore)]. Retention sets X=0. Immediate release uses X=1. The old pathway is assumed compatible and unchanged after restoration; this is optimistic. Group errors under the policy are old+X(new−old). Both groups have identical exposure fraction, simplifying rollout and access. A model that improves average while regressing one group may still be considered acceptable by aggregate gating.

Foregone weighted improvement = max(0,−D)(1−X); second-group excess = max(0,D_B)X. These are abstract error-proxy quantities, not patients harmed or saved. The model does not attach a value to unequal severity or treat aggregate improvement as acceptable clinical authorization.

## Matched profiles and results

Seven five-level factors (group weight, base proxy, drift, extra drift, repair, regression, screening) and three four-level factors (delay, monitoring detection, restoration). The four policies share each context. False-halt and false-alarm rates differ by design; the subgroup policy has higher assumed screening and monitoring sensitivity and lower initial exposure. These assumptions are not measured estimates. The immediate policy is a synthetic comparator, not a recommendation to deploy without safeguards.

| Profile | Lower aggregate proxy | Higher aggregate proxy | Second group worse | Aggregate better but group worse | Mean foregone improvement | Mean group excess |
|---|---:|---:|---:|---:|---:|---:|
| retain | 0 | 0 | 0 | 0 | 0.03577 | 0.00000 |
| immediate | 2873600 | 1799680 | 2608000 | 761600 | 0.00000 | 0.09066 |
| aggregate-gate | 2873600 | 1799680 | 2608000 | 761600 | 0.01242 | 0.04261 |
| subgroup-gate | 2719852 | 1419628 | 2065020 | 607852 | 0.01717 | 0.02113 |

5,000,000 contexts, 20,000,000 evaluations, 120,000,000 arithmetic invariant checks executed directly in JavaScript during authoring. Six checks per evaluation cover exposure bounds, loss bounds, weighted and group identities, opportunity accounting and retention. Enumeration is not a probability distribution; arithmetic means and favorable row counts are not real-world estimates. The saved results are reproducible without storing millions of rows. The repository Node runner and CI were not executed here.

The profiles illustrate an exposure-versus-foregone-benefit trade-off. Any nonzero exposure to a regressing candidate can leave residual group excess, even when average proxy improves. Screening and restoration cannot guarantee safety without actual independent reference information. The idealized oracle and compatible incumbent assumptions are explicit limitations, not implemented detection methods.

## Reproduce

From this directory run `node --test test_model.mjs`, or import `summarize,levels,policies` and call `summarize(levels,policies)`. The validated entry point rejects invalid probabilities for individual evaluations; grid inputs are fixed valid values. Extend with heterogeneous exposure, time-dependent queues, reference uncertainty, clinical severity, independently measured detection operating characteristics, imperfect fallback, actual costs and patient outcomes before any local calibration.
