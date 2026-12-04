# Proof sketches and verification contract

## Exact reachable states

Induct over the processed left prefix. The empty matching with no entities gives the zero state. Any feasible prefix extension assigns the next left record to either an unmatched singleton or an unused right record, and assigns the resulting entity one latent state. The solver enumerates exactly those choices, accounting for selected absent edges and a broken confirmed assertion once on its left endpoint. No future transition can decrease an error cost, so pruning exceeding budgets is exact.

Identical used-right masks and joint tuples have identical feasible suffix choices, and add identical suffix counts. Deduplication preserves reachability. Once the left side is exhausted every unused right record is a singleton. The final set is exactly the feasible tuple set under the budgets. The explicit state-limit exception makes failure visible rather than silently dropping worlds.

## Finite-world expansion

For each compatible tuple, enumerate a number x of omitted affected entities between zero and Q, and a number y of omitted actually recovered entities between zero and x. The expanded world has counts (A+x,R+y,S,A+x−R−y,A+x−S). The ratio extrema in BOUNDS follow from monotonicity at fixed x and choosing x endpoints. The independent enumeration checks these extrema without using their formulas.

## Feasibility frontier

For any finite set of feasible cost vectors, a budget is feasible exactly if it weakly dominates at least one Pareto-minimal vector. Proof: any compatible vector can be replaced by a dominated minimal vector by a finite descending chain. Conversely every frontier vector is attained by an enumerated tuple. A frontier identifies necessary budget trade-offs under the premises, not the actual errors.

The coverage and count claims above are deterministic. No independent clinical reference, actual graph completeness, real-world error budget or clinical effect is established by the code.