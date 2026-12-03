# Finite-roster bounds and independent binomial confidence limits

## Definitions

For an assigned cohort define:

- N: eligible assigned episodes with frozen entry and follow-up rules.
- O: episodes with independently adjudicated binary outcomes.
- H: confirmed events among the O episodes.
- M = N−O: unknown outcomes.
- A: AI-assisted reform; B: identical conventional reform.

Require 0≤H≤O≤N. Distinguish the cohort from flagged opportunities, visits, orders, accepted referrals and reporting events.

## Logical interval

Under accurate binary outcome adjudication the cohort event fraction lies in [H/N,(H+M)/N]. The comparison interval is [L_A−U_B,U_A−L_B]. This arithmetic does not require independent episodes or random sampling. It does require the full roster and accurate observed endpoints.

A logical bound is not a confidence interval. It cannot establish causality or generalization. Missingness may be differential across arms, access groups and versions; the extremes intentionally do not assume exchangeability.

## Exact binomial component

For N independent identically distributed Bernoulli observations, define upper U(H,N,a) by P(X≤H | p=U)=a when H<N. Define lower L by P(X≥H | p=L)=a when H>0. Use boundary values 0 and 1 as appropriate. These are one-sided Clopper–Pearson limits.[^hc-e546]

To obtain a one-sided upper envelope for risk difference, compute:

```
U(H_A+M_A,N_A,alpha/2) - L(H_B,N_B,alpha/2)
```

The two component failures have probabilities no greater than alpha/2 each under their respective complete-data Bernoulli models. The union bound therefore gives at least 1−alpha coverage for the upper difference. No independence between the arms is needed for this union bound; the within-arm model still matters.

Both endpoints are monotone in event count, so adversarial completion gives an envelope over every possible binary completion of the unknown outcomes. The lower envelope is constructed analogously. Each end is a one-sided statement; displaying both does not make the pair a simultaneous 95% two-sided interval. To claim joint two-sided coverage use an additional allocation.

## Decision interpretation

The hypothetical comparison passes only when the upper envelope does not exceed a prospectively justified risk-difference margin. A margin may not be selected to make the data pass. FDA guidance on margin selection is specific to drug effectiveness trials and is cited as methodological orientation only.[^hc-e545]

A negative risk difference is not automatically causal. Random assignment, adherence reporting, valid outcome measurement and appropriate analysis remain separate. The comparator must not be a known inadequate service. A statistical pass does not replace operational and clinical review.

## Implementation and numerical limits

The model computes binomial tails in scaled log space; upper and lower bounds are inverted separately by bisection. The lower inversion uses CDF at H−1 rather than summing a large complementary series. Endpoint formulas avoid evaluating log(0). Counts and probabilities are validated.

The supplied code is a research prototype. It is not a certified statistical library, may be slow for very large event counts, and has not been independently cross-checked against a reference implementation. The included numerical audit checks small-cohort tail inversion and coverage on a finite parameter grid, not a proof of floating-point accuracy at all inputs.

## Explicit non-applicability

Do not use the independent-binomial limits for correlated patient episodes, cluster assignment without appropriate analysis, sequential unplanned stopping, changing definitions, unverified negative outcomes or pooled heterogeneous products. Do not replace the true number of independent units with an invented effective sample size and call the resulting interval exact.

## References

[^hc-e545]: US FDA. Non-Inferiority Clinical Trials to Establish Effectiveness: Guidance for Industry. November 2016. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/non-inferiority-clinical-trials [E545](../../../../evidence/SOURCES.md#e545).

[^hc-e546]: Clopper CJ, Pearson ES. The Use of Confidence or Fiducial Limits Illustrated in the Case of the Binomial. Biometrika. 1934;26:404–413. https://doi.org/10.1093/biomet/26.4.404 [E546](../../../../evidence/SOURCES.md#e546).
