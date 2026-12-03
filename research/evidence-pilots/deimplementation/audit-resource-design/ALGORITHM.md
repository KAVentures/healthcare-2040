# Exact integer budget allocation

## Contract

Inputs: unique stratum identifiers, positive finite sizes, unit costs, minimum and maximum sample sizes, prior risk and rectangular risk range, total integer budget. All inputs are frozen before outcomes. Return a feasible allocation, actual cost, unspent budget and variance objective, or explicit infeasibility.

The implementation does not silently drop a stratum to fit a budget. A minimum coverage constraint is a design obligation. The sample design still requires random selection within the chosen stratum, and the algorithm does not choose individual patients.

## Dynamic program

Let F_i(b) be the smallest sum of variance contributions for the first i strata at exactly integer cost b. Initialize F_0(0)=0 and F_0(b)=infinity otherwise. For each permissible integer n_i,

```
F_i(b) = min over n_i [F_(i-1)(b-c_i*n_i) + A_i*(1/n_i-1/N_i)]
```

Ignore unreachable states and costs above the budget. At the final stratum take the minimum over costs not exceeding B, storing choices to reconstruct the allocation. If two objectives are indistinguishable within the stated numerical tolerance, the final scan prefers the lower cost. Internal ties follow deterministic iteration order, not a clinical ranking.

The reachable-state recurrence enumerates every possible terminal sample allocation by appending one valid integer decision at each stage. Additivity permits retention of only the best preceding value at each exact cost. Induction therefore establishes the optimal recurrence in exact arithmetic. The implementation uses floating-point comparisons with tolerance 1e-14, so the claim is numerical rather than symbolic exactness.

## Complexity

For H strata, capped integer budget C and feasible per-stratum sample range lengths R_i, the algorithm uses O(C sum R_i) time and O(H C) backtracking memory. C is capped at the cost of all permitted maxima. Very large budgets or fine-grained monetary units are outside this prototype's intended range; rescaling costs changes the feasible set and must be disclosed.

Do not run a large unbounded allocation in a clinical workflow. A real optimizer needs input size limits, timeout behavior, independent implementation validation and explicit handling of uncertain costs.

## Comparison policies

- Equal allocation with cost-aware priority.
- Size-proportional allocation with cost-aware priority.
- Recorded-negative-priority heuristic.
- Exact prior-coefficient optimization.
- Exact rectangular-robust optimization.

The heuristic rules choose the highest weight/(next sample count times unit cost) among affordable non-full strata, starting at minima. These are specific deterministic comparators, not claims to reproduce all classical survey allocations.

## Failure behavior

Reject duplicate strata, invalid probabilities, negative budget, inconsistent floors, nonpositive costs and invalid counts. Return infeasible when minimum cost exceeds budget. Verify reconstructed sample counts and resource conservation. No fallback silently violates coverage. Unspent budget is legitimate if no affordable increment exists or extra sampling does not improve the chosen objective.

## Review

Verify cost units, clinical feasibility, random sampling process, access strata, reference quality and appropriateness of the objective. Confirm independently that a plan is affordable in actual role-specific resources, not merely in fictional scalar units.
