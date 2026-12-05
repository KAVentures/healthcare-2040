# Finite staged optimization with nonfungible role budgets

## Feasible policies

For a fixed scenario set S, common early mask E, and observed label y, select a final portfolio F(y) containing E. Every possible label must be assigned a final mask, and the same mask must pass the inherited group gate for every scenario compatible with that label. The compatibility relation depends on E and is determined exclusively by the pre-later-action state. The menu contains at most K distinct masks. Let U be their union, B the financial budget, m the measurement cost, c the inherited implementation cost and r the common per-capability readiness fee. The financial constraint for every branch is c(F)+m+r(U minus E)<=B.

For role i in {clinical, technical}, let a_i(E) be additive early investment load, p_i(U minus E) additive preparation load and v_i(F minus E) additive later activation load. The early role constraint is a_i(E)+m<=A_i. The later constraint is p_i(U minus E)+v_i(F minus E)<=D_i. Early investment load is charged in the early period; later preparation is assumed to consume the later period's protected resource envelope before the selected addition. This is a coarse aggregate ledger, not a calendar or a schedulability guarantee. The measurement consumes m units in each early role ledger as a stipulated coupling, in addition to the monetary cost m.

The score and scenario-specific no-fee, financial-only clairvoyant oracle O_s are inherited. Minimize the maximum L_s(E,F)-O_s over all possible scenario-label pairs. The oracle is held fixed across resource and fee profiles so that reported regret penalties are comparable within matched settings. It is an optimistic benchmark, not an achievable role-constrained optimum. Gates are hard arithmetic constraints, not clinical standards.

## Exact algorithm

Enumerate the 32 common early masks and all prepared supersets U. For fixed E,U, a final mask is eligible when it is a subset of U, contains E, and passes the financial and role ledgers under the proposed U. Role feasibility does not depend on the observation once E,U,F are fixed. Scenario gates are checked separately in the observation cells.

All role loads and fees are nonnegative and additive over bits. Any feasible original policy has an enumerated prepared superset equal to its actual union. A policy constructed under a proposed U may use a smaller actual union V. Since V is a subset of U, its common preparation and readiness charges cannot exceed those originally checked, in either role or financial ledger. Thus the enumeration is exact for the stated model. Deduplicate identical eligible-action sets and discard sets strictly contained in another feasible set for the same E: all policies using the smaller set remain available in the larger. This is primary-objective pruning; it need not preserve minimum-resource witnesses among tied optima.

For a fixed eligible action set, reuse the previous exact label-partition recurrence. For each nonempty subset of labels, compute the minimum worst regret of one eligible action passing all compatible scenario gates. Partition labels into at most K blocks and minimize the largest block cost. Every deterministic label-to-action policy induces such a partition; conversely each finite partition supplies a feasible policy. The recurrence enumerates the block containing the first remaining label and recurses on the complement. This covers all partitions by induction. At most five labels are possible in this grid, so K=5 is unrestricted.

The caches key exact early mask, final mask, scenario membership, eligible-action set and ordered cell masks within a fixed loss/gate/budget context. Resource profiles are not directly included in the frontier key because two profiles admitting identical sets of actions under a fixed E have identical partition objectives. Actual resource feasibility is rechecked against the witness's union. Ties retain the first encountered feasible witness; no claim of secondary cost or resource optimality is made.

## Relaxations and falsification

The pooled-role relaxation replaces the two componentwise inequalities in each phase by one inequality on their sum. Every strictly feasible policy remains feasible under pooling; the pooled feasible set is contained in the financial-only feasible set. Therefore, for matched costs and cap, financial-only regret <= pooled regret <= strict regret. These are inequalities on the primary mathematical objective, not monetary benefits.

If pooled unrestricted regret is strictly lower than strict unrestricted regret, any pooled-optimal witness must violate at least one separate role constraint; otherwise it would be a strictly feasible better policy, contradicting exact optimization. We verify this implication directly. Even if the objectives match, a returned pooled witness could violate a role constraint because of tie selection; objective equality alone would not demonstrate that a specific pooled policy is executable.

Increasing K expands the policy set; increasing monetary readiness fees or tightening componentwise resource limits contracts it. The model checks these inclusions. With one final action, information does not improve the optimum because every possible scenario must be covered by that one action. With uninformative observations, all cells are the full scenario set and no larger menu improves the objective.

## Scope of verification

The independent reference enumerates complete label-to-action assignments with up to five labels and five candidate final masks, including nonzero early masks and infeasible problems. It forms the actual union, uses explicit independent loops for the early and late role accounting, checks money and all resource bounds, and evaluates the primary objective for each cap under strict and pooled rules. It does not use eligible-set dominance or the partition recurrence.

The main calculation directly checks all four strict witnesses and the unrestricted pooled witness for each fee/resource setting. The other three pooled cap optima are computed and checked for objective nesting but their individual witnesses are not separately audited on every edge. No independent reimplementation of the underlying hospital transition has been performed. The finite optimization theorem depends on monotone charges, one realized branch, known resource loads, and the finite stipulated compatibility relation. It does not establish clinical safety or real-world resource feasibility.
