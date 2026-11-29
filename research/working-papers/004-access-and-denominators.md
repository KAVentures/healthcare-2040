# WP004 — Coverage, denominators and the illusion of equitable performance

**Status:** AI-assisted mathematical working note, 30 November 2026; unreviewed. No novelty claim. Based on elementary probability identities and established inequality monitoring, selection-bias and standardization methods. This is not a patient selection or clinical prioritization algorithm.

## 1. Definitions

For a well-defined eligible population partitioned into mutually exclusive groups g, let N_g>0 be eligible people, A_g the fraction reaching a service, and C_g the fraction of reached people completing appropriate care within a defined period. Suppose people not reaching this service do not complete via this route; if other routes exist, they must be included separately.

The population completion rate through this route is R_g=A_g*C_g. This is the chain rule, not an independence assumption. A clinical quality measure conditional on completion has still another denominator. Define the same cohort, observation period and endpoint across comparisons.

## 2. Why technical or reached-case success can be misleading

For two designs, old and new, assume A_old>0 and C_new>0. Then population completion is lower under the new design exactly when

    A_new/A_old < C_old/C_new.

Proof: R_new<R_old is equivalent to A_new*C_new<A_old*C_old. Divide by the positive product A_old*C_new. QED.

Thus a design can improve completion among reached people and nevertheless reduce population completion. This happens when access falls sufficiently. The conclusion depends on the specified route and endpoint; changes in alternative routes, clinical quality or case mix require separate assessment.

### Example (synthetic)

A service reaches 80% of 1,000 eligible people, and 75% of those reached complete appropriate care: 600 completions, or 60% of the eligible population. A digital-only redesign reaches 60%, and 90% of those reached complete: 540 completions, or 54%. The reported reached-case rate rises by 15 percentage points while population completion falls by six points. No empirical effect of any real technology is claimed.

## 3. Multistage decomposition

Let p_k be the conditional probability of proceeding through stage k given that all preceding stages in the defined route were completed. The probability of completing all stages is the product of p_k by the chain rule. If probabilities are positive, the ratio between redesigned and baseline completion probabilities is the product of the stage-specific ratios.

This decomposition can identify which measured transitions changed. It is descriptive, not a causal attribution: people selected into each stage may change after intervention. Stages cannot be treated as independent, and intervention effects on conditional probabilities may not generalize to a different cohort.

## 4. Unobserved outcomes and partial identification

Suppose a binary endpoint is measured for fraction m of a defined population and the observed endpoint rate among those measured is r. Without any assumption on the unmeasured population, overall endpoint probability lies in

    [m*r, m*r + (1-m)].

Proof: the overall probability equals m*r+(1-m)*u where u is the unobserved rate in [0,1]. Both endpoints are attainable under the stated assumptions. QED.

For two groups with bounds [L1,U1] and [L2,U2], the difference group 1 minus group 2 lies in [L1-U2,U1-L2] absent additional cross-group constraints. These bounds describe missing outcome identification, not sampling confidence intervals. Add appropriate statistical uncertainty and sensitivity to missingness assumptions. Do not replace missing outcomes with zero or assume missing at random without justification.

## 5. Composition and standardized comparisons

Let w_g be group shares in a common reference population. For a common set of groups, compare standardized rates sum(w_g*R_g) across designs rather than changing weights with the design. This removes the arithmetic effect of changing these group weights, but does not by itself identify a causal effect or account for differences within groups.

A synthetic two-group example illustrates the distinction:

| Group | Old observed rate | New observed rate | Old observed composition | New observed composition |
|---|---:|---:|---:|---:|
| A | 90% | 91% | 90% | 10% |
| B | 60% | 61% | 10% | 90% |

The crude average changes from 87% to 64%, although each group improves one percentage point. Under common equal weights, the standardized rates are 75% and 76%. In another study the composition shift could be in the opposite direction. Do not infer the crude change represents a within-group deterioration. Conversely, do not hide real changes in who receives care by reporting only standardized rates.

## 6. Improvement and inequality can coexist

If group A and B have rates R_A>R_B and changes delta_A, delta_B, the signed difference changes by delta_A-delta_B. Both groups may benefit while the gap increases if the initially higher-rate group benefits more. Absolute and relative gaps can give different interpretations; report levels and both relevant disparity measures, with justified reference groups and uncertainty.

A gap can also shrink because the better-off group worsens. Equality of a harmful or inaccessible service is not the objective. Population benefit, group levels, clinical need, financial protection and fair opportunity should be considered jointly.

## 7. Implications for AI implementation

Preserve the eligible denominator, actual use, nonuser and deferred-case outcomes, receiving capacity and subgroup data where lawful and appropriate. Include alternative routes. Evaluate outcomes of people not reached by a digital service rather than only performance on completed interactions. Design accessible alternatives with real receiving capacity. A model benchmark or high conditional accuracy cannot by itself establish equitable access.

Where a system uses historic expenditure, utilization or documented diagnoses as labels, validate their relation to actual clinical need and examine relevant subgroup differences. Do not assume observed access equals need. The empirical questions require appropriate comparative designs, independent review and patient involvement.

See [review 10](../evidence-reviews/2026-access-and-equity.md), [implementation toolkit](../../implementation/equity/README.md) and [synthetic measurement examples](../simulations/equity/README.md).
