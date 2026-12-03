# Predeclared stress evaluation and regret

## Avoid selecting on the answer

An allocation may be optimized using prespecified historical variance assumptions, a bounded uncertainty set or external evidence. It must not be tuned using its own selected audit outcomes and then presented as an unadjusted confirmatory design.

The laboratory constructs five plans for each context before evaluating a fixed held-out Cartesian grid. Every stress point is evaluated against every plan in the context. The same outcomes are not used to fit the plan.

## Stress grid

For each roster, a fixed five-level risk vector is declared independently for each of the four strata. Risks are rounded to the closest feasible finite-population event fraction when evaluating design variance. Values include points outside some prior intervals to expose misspecification. Equal weighting of parameter settings is a numerical exercise; it is not a distribution over actual clinical risk.

The grid crosses eight size profiles, three cost profiles, six budgets, three minimum-coverage rules and two prior families. These contexts represent different hypothetical resource and access arrangements. The risk vectors are held fixed across contexts so that comparisons are matched.

## Metrics

For every plan and stress point calculate exact finite-population design variance under the complete-correct-reference assumption. The regret is its variance minus the smallest variance among the five candidate plans at that point. This is comparator-set regret, not regret against an oracle over all possible allocations.

Report mean variance, mean regret, maximum regret, tied-best counts, spending and priority-stratum minimum coverage. A tied-best count may include multiple plans; proportions across policies need not sum to one. Mean variance over unweighted synthetic settings is not an expected clinical outcome.

## Limits of minimax

The rectangular-robust optimizer minimizes the maximum variance within its specified uncertainty intervals. It does not necessarily minimize mean held-out variance, worst regret or variance under points outside those intervals. A robust plan can be less efficient than a well-specified prior plan. Conversely, an apparently efficient prior can fail when its assumptions are wrong.

The exact optimization has a narrow guarantee: under the fixed cost/box constraints and the defined separable objective it is no worse than the feasible heuristic alternatives for that same objective. The authoring checks verify that ordering in every context. No claim is made about universally optimal clinical audits.

## Future research

Use independently estimated uncertainty sets and actual cost distributions; model multiple role-specific budgets and correlated uncertainty; validate against design-aware finite-population confidence bounds; test changes in roster and verification success prospectively. Retain protected access coverage and do not optimize it away. Any safety or outcome decision requires an appropriate clinical study.
