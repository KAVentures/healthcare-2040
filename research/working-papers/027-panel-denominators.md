# WP027 — Longitudinal panel denominators and independent reference audits

30 November 2026. AI-assisted methodological note using elementary counting, conditional ratios and standard stratified survey sampling; not a novel theorem, empirical effect or clinical rule.

## Person versus obligation estimands

See [panel denominator methods](../../implementation/primary-community-2040/panel-audit/METHODS.md) for the covariance identity relating obligation-weighted and person-weighted completion, all-complete person rates, and the logical consequences of missing obligations. The measures answer distinct questions; no known obligation is not proof of no need. The same issue arises for encounter-weighted versus person-weighted usual-provider continuity.

## A two-stratum reference audit

A detection system may flag opportunities for follow-up. Define a finite candidate frame independently of the flag mechanism and partition into flagged (a) and unflagged (b). A qualified reference process adjudicates a prespecified binary target with an explicit uncertain category. If the true positive counts are x and y, precision is x/N_a when N_a>0, and sensitivity is x/(x+y) when x+y>0. Flag-only review can estimate a precision-related measure but cannot determine false negatives.

Let each stratum have population N, sample n, verified positive v and unknown u; assume all other sampled labels are correct negatives. Its true positive count lies between v and v+u+N-n. This is a finite-population logical bound, sharp for the rectangular set with no further restrictions. If the flag and nonflag positive counts are constrained to [a0,a1] and [b0,b1], monotonicity of x/(x+y) gives the minimum a0/(a0+b1) and maximum a1/(a1+b0) when denominators are positive. If all positives must be flagged, defined sensitivity is one; if all must be unflagged it is zero. When there can be no positives, sensitivity is undefined. If a0+b0=0, an undefined all-negative configuration is possible even if some defined values exist.

These results follow from nonnegative counts, not a medical model. The candidate frame may itself miss eligible opportunities. An observed sensitivity estimate in that frame is not population-wide sensitivity without further assumptions.

## Probability sampling and uncertainty

In a stratum sampled by simple random sampling without replacement, the expanded count N*v/n is unbiased for the finite-population count of the fixed confirmed-positive category, when n>0. The sample mean of each binary indicator is unbiased by equal inclusion probability n/N. Its expanded-total variance estimator is N^2(1-n/N)s^2/n with the usual sample variance s^2; for binary indicators this equals N^2(1-n/N)p(1-p)/(n-1) when n>1. A census has zero sampling variance. A noncensus sample of one cannot estimate within-stratum variance.

If unknown labels are assigned all negative or positive, expansion provides descriptive endpoints under those assumptions. These endpoints are not confidence bounds. A ratio of estimated counts need not be unbiased. Valid uncertainty analysis requires the actual sampling design, handling of nonresponse, reference reliability and appropriate ratio inference. The companion prototype reports the count variance but does not estimate ratio confidence intervals.

## Research use

Independently define the frame, sample both strata and retain missingness. Adjudicate false negatives and false positives with appropriate expertise, investigate frame omissions separately, and measure actual clinical follow-up and patient outcomes. A high flag precision could coexist with many missed opportunities. A low flag precision might reflect an overly broad flag definition; clinical consequences and burden must be assessed separately.

[Computational laboratory](../simulations/panel-reference-validation/README.md). No empirical data, independent appraisal or clinical authority.
