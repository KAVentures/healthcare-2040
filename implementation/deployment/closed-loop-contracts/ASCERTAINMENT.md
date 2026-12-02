# Finite-roster identification ranges under incomplete ascertainment

Research arithmetic, not clinical or statistical inference. [Model](ascertainment.mjs), [tests](test_ascertainment.mjs), [protocol](PROTOCOL.md). The model considers a finite declared source roster at a fixed cutoff, split into disjoint strata with documented flag, documented unflagged, or unknown flag status. It makes no probability-sampling, exchangeability or missing-at-random assumption. It assumes independently adjudicated eligible/ineligible labels and completed/not-completed labels are correct and refer to the same fixed horizon. If that assumption fails, these ranges need not cover the truth.

## Inputs

Each stratum has population N, reviewed R, known eligible E, known ineligible I, known completed C, known noncompleted D and unknown outcome among eligible U. All are nonnegative integers. E+I ≤ R ≤ N and C+D+U=E. Unknown eligibility X=N−E−I includes unreviewed and reviewed-but-indeterminate records. No unit may appear in multiple strata. The code checks arithmetic and unique stratum IDs, not underlying unit identity or roster completeness.

Totals are sums across strata. The true eligible denominator lies in [E,E+X]. A stratum with zero eligible or potentially eligible units has no defined completion fraction. If E=0 and X>0, bounds are conditional on nonempty actual eligibility and the denominator-may-be-empty flag remains true.

## Completion bound

If E+X>0, the logical range for completed eligible fraction is

    [C/(E+X), (C+U+X)/(E+X)].

Proof: at the lower end all X unknown-eligibility units are eligible and none complete; U known-eligible outcomes are also noncompleted. At the upper end all X are eligible and complete, and U complete. Adding noncompleted units can only lower a fraction with fixed nonnegative numerator; adding completed units can only increase a fraction with numerator no greater than denominator. Therefore both endpoints are attainable subject to the supplied state constraints, conditional on nonempty denominator. These are sharp logical bounds within this toy model. They are not confidence intervals and do not capture sampling variability, misclassification, clustering, competing clinical events or incorrect cohort definition.

## Documented flag coverage

Let E_f and X_f be known eligible and unknown eligibility in the flagged stratum. Let E_o and X_o sum these in all other strata. For E+X>0, the documented flag fraction among eligible units has lower bound

    E_f / (E_f + E_o + X_o)

and upper bound

    (E_f+X_f)/(E_f+X_f+E_o).

A zero lower denominator means only flagged eligibility is possible and the fraction, conditional on any eligibility, is one. A zero upper denominator means only other eligibility is possible and the fraction is zero. Unknown flag status is deliberately not a documented flag: the bounds concern documented detection, not the latent classifier result when flag records are unavailable. True sensitivity of a system with unknown flag status would require additional assumptions or evidence.

Known flagged eligible divided by all flagged, and (known flagged eligible + flagged unknown eligibility) divided by all flagged, bound the eligible proportion among documented flags. This differs from a reviewed-only PPV and does not establish clinical utility or correctness.

## Comparisons

For two separately defined populations, if completion ranges are [l0,u0] and [l1,u1], the broad arithmetic difference interval is [l1−u0,u1−l0]. The same construction applies to documented flag fractions. This interval is an identification region under independent unconstrained possibilities, not a causal effect, statistical confidence interval or hypothesis test. It may be unnecessarily wide when shared constraints exist; it can also be misleading if cohorts or endpoints are incomparable. Do not use the code to decide on clinical deployment.

## Validation

The exact pure model was executed with an adapted regression suite: 1,000 small combinations of flagged, unflagged and unknown-flag strata were compared to exhaustive discrete truth assignment enumeration (up to 12 unknown units); 1,215 larger deterministic invented configurations varied review coverage, documented flag fraction, eligibility distributions, outcome coverage and fictional completion. Each invented underlying truth was checked for inclusion within the calculated logical ranges. 11,696 adapted assertions passed. Native Node execution remains unverified.

An unknown outcome is not automatically a failure, and a patient choice may require a separate estimand. This model does not encode competing risks, person-time, censoring, repeated obligations, inverse-probability weights or independent clinical adjudication. Actual study design, privacy, clinical review and methods expertise remain required.

## References

Mathematical expressions above are derived in this note; validation code and fixtures are linked above. Project context: [whole-panel audit](../../primary-community-2040/panel-audit/README.md), [outcome accountability](../outcome-accountability/README.md), [bounded follow-up evidence](../../../research/evidence-pilots/follow-up/README.md). No new empirical or novelty claim.
