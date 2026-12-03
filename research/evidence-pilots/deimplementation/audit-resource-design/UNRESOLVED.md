# Incomplete independent verification

## Separate two questions

The variance design presumes that each selected case yields a correct binary reference outcome. Actual verification may be indeterminate because a patient is unreachable, records are contradictory, follow-up is immature or an external provider cannot supply evidence.

The selected case remains in the sample. Do not replace it silently or assume a negative result. STARD's discussion of missing and indeterminate test or reference results is relevant reporting guidance, not validation of this programme.[^hc-e561]

## Conservative accounting

For N eligible episodes, n selected, y confirmed events, z confirmed non-events and u unresolved, n=y+z+u. Without a sampling model or other restrictions the true event count is between y and N−z. Thus the logical interval width as a fraction of the roster is 1−(n−u)/N. The small stress exercise computes this width and conservation only; it is not a confidence interval and does not infer a clinical event rate.

The previous [finite-population model](../audit-dependency/FINITE_POPULATION.md) supplies one-sided hypergeometric limits under uniform selection and accurate determinate labels. Unresolved selected cases widen the sample count envelope. Allocate error across strata, endpoints and looks prospectively.[^hc-e560]

## Operational handling

1. Preserve original selection and stratum membership.
2. Record access attempts and evidence maturity.
3. Offer accessible independent verification where appropriate.
4. Escalate serious possible clinical concerns immediately.
5. Record a determinate result only when the approved reference supports it.
6. Retain unresolved cases in reporting and statistical bounds.
7. Update corrections with a new dated extract.

A second reviewer may resolve disagreement, but model agreement is not a clinical reference standard. If the reference itself is systematically wrong, the variance and hypergeometric methods do not repair it. Use a defensible reference error model or classify the study as inconclusive.

## Research extension

Prospectively estimate completion and verification costs by stratum without changing the primary selection design. Analyze differential missingness and outcome maturity. Optimize a richer objective only when its identification assumptions and clinical consequences are independently reviewed.

## References

[^hc-e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110:1491–1499. https://doi.org/10.1080/01621459.2014.966191 [E560](../../../../evidence/SOURCES.md#e560).

[^hc-e561]: Cohen JF, Korevaar DA, Altman DG et al. STARD 2015 guidelines for reporting diagnostic accuracy studies: explanation and elaboration. BMJ Open. 2016;6:e012799. https://doi.org/10.1136/bmjopen-2016-012799 [E561](../../../../evidence/SOURCES.md#e561).
