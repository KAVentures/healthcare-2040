# Working note — Shared staff, correction obligations and displacement of ordinary care

AI-assisted methodological working note, 1 December 2026. Extends correction-resolution capacity research. Elementary conservation and finite deterministic experiments; no novelty, actual effect, staffing recommendation, or authorization claimed.

## Shared resource bound

Suppose O(t), R(t) and A(t) are cumulative ordinary completions, correction reviews and correction actions by tick t. Each consumes one unit of a common staff budget B(t), the cumulative sum of service capacities through t. Therefore O(t)+R(t)+A(t) <= B(t). As every correction action requires a prior review, A(t)<=R(t-1)<=R(t). Hence O(t)+2A(t)<=B(t). This is a necessary, not sufficient, condition: work already spent on unresolved corrections, arrivals, timing, permission and per-service capacities can make the feasible frontier strictly smaller. A reported rise in correction action counts cannot be interpreted as costless if resources are shared. Actual tasks have heterogeneous and overlapping work requirements, so this unit-coefficient bound is only a property of the stipulated model.

Let N_O(t) and N_C(t) be cumulative arrivals. Then open ordinary work equals N_O(t)-O(t), and open correction work equals N_C(t)-A(t), partitioned into N_C(t)-R(t) and R(t)-A(t). This accounts for each obligation once; counting a review and action as two patients would inflate the denominator. Without abandonment or re-entry the combined stock is N_O+N_C-O-A. A completed-only waiting-time mean ignores unresolved obligations. A fixed horizon distinguishes due-within-horizon eligibility from all arrivals; late completion and open overdue are separately observable.

## Finite experiment

The [laboratory](../simulations/shared-care-overload/README.md) enumerates 864 configurations and 86,400 period records, with 48 ordinary-only matched reference configurations. 496 of the constructed configurations have fewer timely ordinary completions than the reference. In 204 of 288 matched correction-first versus oldest comparisons, timely correction completions increase while timely ordinary completions decrease. These counts establish existence under the specified arithmetic, not clinical rates or a causal effect. Greedy scheduling is not optimized. An ordinary-only comparator deliberately removes work and therefore cannot be interpreted as a recommendation to omit corrections.

A realistic decision requires independently assessed clinical consequences of each obligation, resource heterogeneity, interaction with care pathways, local authority, staff well-being, fallback, equity and opportunity cost. A future empirical comparison should measure both classes' outcomes and not maximize a proxy count. See [research protocol](../protocols/shared-care-overload.md). No actual clinical deployment is authorized.
