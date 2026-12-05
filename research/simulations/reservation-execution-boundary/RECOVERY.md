# Two-period recovery, deadlines and independently confirmed completion

## Information and timing

Four fictional obligations have positive weights and nonnegative two-resource demand. Some are eligible only in the first period; these are designated deadline obligations. Other obligations may be executed once in either period. The first capacity is known. The second capacity is uncertain and belongs to a finite declared support of nominal and one- or two-dimensional capacity reductions. The actual second-period vector is revealed before the second selection. The model assumes additive per-period resource use with no carryover consumption, and a fixed reserve deducted separately in each period.

A confirmation flag is attached deterministically to each obligation. It indicates that the modeled execution has not been independently confirmed by the evaluation cutoff. It is not an actual observation process, reliability rate or measure of patient outcome. The optimizer does not use this flag for its primary score; the confirmed score is a separate accounting diagnostic.

The first decision A must be chosen without knowing the future capacity. The second decision B(c) may depend on the observed second-period capacity c. It must not overlap A and must exclude every deadline-only obligation. An expired obligation is retained in the denominator rather than discarded. Each period independently enforces the two capacity dimensions.

Let U be the four-item roster, T the deadline-only subset, and W(M) the total artificial weight of mask M. For first decision A and possible future capacity c, define

    V(A,c) = W(A) + max{ W(B) : B ⊆ U\(A∪T), D(B)≤c }.

The robust two-period objective is

    max{ min_c V(A,c) : A⊆U, D(A)≤c0 }.

The second-stage empty mask is always feasible in the constructed grid. This follows from nonnegative residual capacities and the absence of additional background demand in this experiment, not from an actual guarantee of conventional care.

## Five comparators

| Mode | First-period rule | Second-period rule |
|---|---|---|
| No follow-up | Maximize first-period weight | Empty mask |
| Myopic | Maximize first-period weight | Maximize eligible remaining weight |
| Deadline first | Lexicographically maximize deadline weight, then total weight | Maximize eligible remaining weight |
| Robust | Maximize worst total weight over possible future capacities | Maximize eligible remaining weight |
| Clairvoyant | Choose first mask with future capacity already known | Maximize eligible remaining weight |

All policies use the same initial obligations and hard resource gates. The clairvoyant comparator is an information relaxation, not an implementable policy. The deadline-first and myopic rules are mathematical comparators, not ethically justified clinical priority criteria. Neither the weights nor the one-period deadline convention is a clinical recommendation.

## Exact calculation

There are sixteen possible first masks and at most sixteen possible second masks. Enumerate all feasible first masks; for each future capacity, enumerate all eligible nonoverlapping feasible second masks and select the greatest incremental weight. Since branches are alternative future states, the second choices do not share another budget across states. The maximum over first masks of the minimum branch score is therefore the exact robust objective for this finite model.

The direct reference independently computes resource use and weight by explicit loops and evaluates every second mask for every feasible first mask and future state. It does not call the primary subset optimizer. It checks the robust primary objective for 96 selected contexts. The reference shares the fixture generator, so it is algorithmic cross-checking, not independent data collection.

No-follow-up cannot outperform myopic under the same first action because the empty second mask is feasible and all weights are positive. The robust first-stage search includes the myopic and deadline-first masks, so its score cannot be lower than either. For each fixed first mask, its performance in any capacity state is at most the clairvoyant state-specific optimum. Taking the minimum over states then the maximum over first masks preserves the upper-bound relation. This proves the checked ordering, without asserting an order between myopic and deadline-first.

## Four-way reconciliation

Let E=A∪B be modeled executed work, M the set missing confirmation, and T the deadline set. The four final masks are

    confirmed = E\M
    executed but unconfirmed = E∩M
    expired without execution = (U\E)∩T
    active pending = (U\E)\T.

They are pairwise disjoint and their union is the full original roster. Every record checks this partition. Confirmed weight is no greater than executed weight. An unconfirmed record may not be marked completed, and expiration does not remove an obligation from accountability. The implementation uses mask partitions, not an actual clinical record system; it does not address identity linkage, duplicate documentation, erroneous confirmation, or later corrections.

The robust objective maximizes guaranteed executed weight, not confirmed weight or clinical outcomes. The difference between the two worst-case scores is an ascertainment diagnostic in a constructed missingness mechanism. It must not be interpreted as a real missing-data estimate or a causal treatment effect. A prospective clinical evaluation would require independent outcome ascertainment and appropriate handling of missing observations.

## Counterexample to short-term maximization

The first stored disagreement has seed 0, homogeneous demand generation, deadline flag enabled, missing-confirmation flag disabled, first capacity 3, second capacity 5, no reserve or capacity loss, and exclusive support. Myopic executes mask 4 first and mask 2 second, obtaining weight 11 while masks 1 and 8 expire. The robust and deadline-first policies execute mask 9 first, then mask 6, obtaining weight 13. No-follow-up obtains 7.

These are invented masks, not patient identities. The result illustrates that maximizing a single interval can leave time-limited obligations unresolved even when a better two-period allocation exists. Actual clinical urgency cannot be inferred from this example.

The robust optimization and finite-recourse literature is methodological context.[^hc-e578][^hc-e630] This exact four-obligation construction is not an empirical reproduction or independent clinical validation.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Publisher-indexed bibliographic record and abstract context rechecked 2026-12-05; independent critical appraisal pending.

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Publisher-indexed bibliographic identity rechecked 2026-12-05; independent critical appraisal pending.

These references concern mathematical robust optimization, not clinical outcomes, actual staffing requirements, authorization, project parameter estimates, or an independent validation of these experiments.
