# Two-account transition liquidity laboratory

All values are invented integer currency units. No real institution, fiscal forecast, contract, clinical authorization or investment advice. The model tests the existence of a transfer sequence under stipulated cash limits. It does not choose a clinically desirable project.

Each account starts with a nonnegative balance. Each period has a signed external net cash flow, a minimum closing reserve and a cap on each direction of transfer. Cash movements within the period are simultaneous, not a daily payment sequence. No borrowing, interest, inflation, uncertainty, additional appropriation or legal interpretation. An externally funded amount is explicit. Transfers cancel in the consolidated account.

The exact algorithm propagates an interval of reachable cumulative signed transfers. At each period the interval is intersected with both reserve constraints. An empty interval certifies infeasibility for that prefix. Otherwise backtracking produces one witness, not a minimum-cost or minimum-total-transfer solution. A separate integer binary search finds the smallest initial grant to a specified account or returns null when no grant to that account can fix the constraints. The finite upper bound includes both accounts' largest standalone deficits and the sum of transfer caps; once the funded account can cover its own largest deficit plus all possible outbound transfers, more cash cannot relax the other account's constraints. Bounds outside the deliberately restricted input domain are rejected.

The named example traces stop at the first infeasible prefix; do not interpret missing subsequent rows as zero balances. A feasible witness is conditional on complete and correct inputs. It does not establish actual fiscal authority or availability. Minimum grant calculations for A and B are separate counterfactuals, not additive. The incremental net cash includes any specified external grant; a grant is not economic savings.

8974 explicit assertions executed directly in JavaScript, including independent enumeration of small two-period integer transfer sequences and reconciliation of feasible witnesses. 1728 factorial sensitivity cases and 42 trace records. Node filesystem reproduction supplied but not independently executed.

    node research/simulations/transition-liquidity/cli.mjs summary
    node research/simulations/transition-liquidity/cli.mjs sensitivity
    node research/simulations/transition-liquidity/test_model.mjs

[Example inputs](examples.json) · [Summary](summary.csv) · [Traces](trajectories.csv) · [Sensitivity](sensitivity.csv). No empirical calibration.
