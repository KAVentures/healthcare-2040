# Exact finite shared-readiness optimization

## Registered design

Use the previous action-dependent observation model. S is a finite set of 32 scenarios, E is a common early mask, F(y) contains E and is selected only from the observed label y. The compatibility cell C(E,y) contains every scenario in which y may occur after E. Let c(F) be the total implementation cost including early purchases; m the measurement cost; B the budget. The maximum number of distinct final masks is K. The pathway score, group gates and no-fee clairvoyant scenario oracle O_s are inherited unchanged. Regret L_s(E,F)-O_s is nonnegative for every budget-eligible gated schedule.

Define U as the union of all final masks in the menu (hence E subset U). Let r(U minus E) be the sum of nonnegative preparedness charges for all distinct later capability bits. Every branch is required to satisfy

c(F(y)) + m + r(U minus E) <= B.

The charge for a capability appearing in several branches is paid once, and is paid even if that branch is never realized. Early capabilities are assumed already prepared within the early investment price. The common charge is incremental preparation, not the full investment price of unrealized alternatives. The objective remains worst regret over every scenario-label edge. The no-fee oracle is fixed across readiness profiles; it is a benchmark, not an achievable readiness-budgeted optimum.

## Enumerate prepared capability sets

For fixed E and a proposed prepared superset U, restrict final masks to subsets of U containing E and satisfying the shared charge budget. Every feasible original policy has an enumerated U equal to its actual union, so it remains eligible in at least one subproblem. Conversely a policy selected from a subproblem has actual union V subset U, and r(V minus E)<=r(U minus E) by nonnegativity. The policy is feasible under its actual common charge. Thus minimizing over E and U exactly recovers the original primary objective. It is not necessary to force each prepared bit to occur in a selected branch; unused preparation may be omitted without worsening feasibility. The returned witness reports its actual union and actual common charge.

For each E and U, form the set of eligible final masks. Deduplicate identical action sets. If an eligible set A is a strict subset of B from another feasible U for the same E, every policy feasible with A is feasible with B. Drop A for primary minimax optimization. This pruning is not a claim about a secondary objective such as lowest actual expenditure or readiness burden. A chosen witness need not minimize cost among tied primary optima.

## Label partition and verification

For a fixed eligible action set, reuse the previous exact label-partition theorem. For each nonempty subset of labels, compute the best maximum regret of a single final action serving the union of their scenario cells, with infinity for infeasibility. Minimize the maximum block value over partitions of the labels into at most K blocks. Inductively enumerate the unique block containing the first remaining label, then solve the remaining labels with one fewer block. This enumerates all feasible partitions, and each selected block supplies one witnessing final mask. Equal actions in multiple blocks reduce actual menu count. At most five labels are possible, so K=5 is unrestricted.

Caching a cell evaluation is valid within a fixed loss/gate/budget setting because the key includes early mask, final mask and scenario membership. The partition frontier also keys the exact eligible action set and ordered scenario cell masks. A cache entry contains abstract label indices, not hidden scenario-conditioned actions. Every returned policy is checked directly against every scenario-label edge, including the actual common union charge and maximum realized cost. Cache and set-pruning counters measure computational operations, not wall time.

## Comparators

Increasing K cannot worsen optimum; increasing the common per-bit fee cannot improve it, because the feasible policy set shrinks. K=1 has one final mask, so signal content cannot affect the achievable optimum. Blind observation cells all contain all scenarios, so any menu is equivalent in objective to a single final mask. Zero charge recovers the predecessor. These properties are checked on each applicable row.

A branch-only relaxation charges readiness solely for the selected branch: c(F(y))+m+r(F(y) minus E)<=B. It ignores common preparation of unselected alternatives, so its unrestricted optimum is a lower bound on the true unrestricted shared-charge regret. The original zero-fee optimum is a lower bound on both. A positive gap identifies a modeled cost of shared preparation; zero gap does not establish that actual readiness is free. The relaxation is not an executable budget policy unless actual shared preparation is independently feasible.

The independent small matrix oracle enumerates complete label-to-action maps, forms their actual union, computes the maximum branch cost and charges it once, and applies each cap. It compares with the pruned eligible-set plus partition solver, including infeasible cases. The matrix tests use one early mask (zero) and abstract regrets, not hospital data. The hospital solver separately enumerates all early masks and verifies its witnesses. All results are conditional on the finite synthetic uncertainty set and cost definition.
