# Stratified verification and allocation before outcomes

## Three disjoint strata

The full assigned roster is partitioned into recorded-positive, recorded-negative and unrecorded/unknown labels. In each, independently select a uniform fixed-size sample; the audit asks whether the true clinical endpoint occurred, not merely whether the original label agreed with itself. For the unknown stratum, verification may establish outcomes previously missing. The reference process must be sufficiently accurate and independent of the evaluated tool.

| Stratum | Primary purpose | Failure mode |
|---|---|---|
| Recorded positive | Validate apparent events | False positives, inappropriate attribution |
| Recorded negative | Identify hidden events | False negatives, inaccessible external records |
| Unknown | Recover previously unascertained outcomes | Differential access, immature follow-up |

All labels remain in the denominator. Preserve the selected count even if verification fails. STARD guidance emphasizes reporting indeterminate and missing test or reference-standard results; application here is a project-specific design analogy rather than a clinical validation claim.[^hc-e561]

## Allocation rules

The fictional exercise compares proportional, equal-stratum and negative-priority allocation. Each uses only frozen stratum sizes and a predeclared budget. The deterministic allocation helper repeatedly assigns the next selection to the non-full stratum with largest weight/(already selected+1). The actual cases within the stratum must then be sampled uniformly, not chosen by the weight rule.

Proportional weights equal stratum sizes. Equal weights are one each. Negative-priority weights are [1,4,2] in positive, negative, unknown order. None is claimed universally optimal. Equal or targeted sampling can oversample small strata. Oversampling is legitimate only with correct stratum-specific inference; it must not be treated as an unweighted simple random sample of all episodes.

## Family allocation

For J nonempty strata, give each a=alpha/J. Sum lower or upper count bounds across disjoint strata and divide by the frozen total N. The union bound yields a one-sided family envelope regardless of dependence between stratum audits if each marginal sampling procedure is valid. For an A−B difference, allocate alpha/2 to each arm before allocating within strata. If both directions, multiple endpoints or looks are confirmatory, allocate again prospectively.

## Selection before evidence

Do not choose a favorite allocation after inspecting results and report its unadjusted interval. The sensitivity grid compares fictional policies, not an actual adaptive audit. A future study may optimize expected width or worst-case width using preregistered assumptions and evaluate the selected policy prospectively. It must include cost, access, endpoint maturity, reference quality and group coverage, not just statistical width.

## Interpretation

An audit confidence upper can be narrower than the deterministic logical upper. It remains a probability statement about a fixed roster under its sampling assumptions, not a guarantee or estimate of future clinical risk. A margin used in a fictional simulation is not an approved safety threshold. Small or inaccessible strata may leave the entire clinical conclusion inconclusive.

## References

[^hc-e561]: Cohen JF, Korevaar DA, Altman DG et al. STARD 2015 guidelines for reporting diagnostic accuracy studies: explanation and elaboration. BMJ Open. 2016;6:e012799. https://doi.org/10.1136/bmjopen-2016-012799 [E561](../../../../evidence/SOURCES.md#e561).
