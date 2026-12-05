# Executed fictional comparison

The calculation function was executed in the authoring runtime. The committed Node wrapper was not independently run under Node; it contains the same function and a JSON-printing call. Repository CI was not awaited. The machine-readable summary is the full structured result.

| Quantity | Count |
|---|---:|
| Matched contexts | 4,608 |
| Policy optimizations | 13,824 |
| Search nodes visited | 642,895 |
| Pruned candidate extensions | 1,803,713 |
| Raw witness event replays | 460,944 |
| Exhaustive reference comparisons | 216 |
| Exhaustive assignments enumerated | 884,736 |
| Nested-mode inequalities checked | 9,216 |
| Adjacent-grid inequalities checked | 42,624 |
| Isolated optimum strictly optimistic | 1,075 |
| Protected reserve raises objective | 1,121 |
| Maximum concurrent-minus-isolated gap | 13 |
| Maximum protected-minus-concurrent gap | 12 |
| Frozen isolated policies failing concurrent gate | 1,155 |
| Frozen concurrent policies failing protected gate | 1,196 |

All executed assertions passed. Search nodes, pruned extensions, event replays and enumerated assignments are computation counts, not independent samples. All contexts are fictional and constructed deterministically.

## Grid

32 seeds × 2 label-ambiguity modes × 2 joint-state-pair sets × 4 capacities (3,4,5,6) × 3 preparation budgets (3,6,9) × 3 menu caps (1,2,4). The exhaustive reference checks the first seed, capacities 3 and 4, all other factor combinations and all three resource modes. Every primary policy is replayed. The JSON reports 144 strata, each with 32 seeds, and up to eight concrete disagreement witnesses.

## Interpretation

In 1,075 of 4,608 constructed contexts, isolated accounting gave a lower optimized objective than concurrent accounting. In 1,155 contexts the particular selected isolated witness failed at least one concurrent gate. The latter is not necessarily a strict objective gap because tied optima can have different witnesses. In 1,121 contexts preserving the artificial ordinary-care reserve raised the optimized objective; 1,196 frozen concurrent witnesses failed under the protected gate. The two comparisons are distinct.

The first recorded disagreement uses seed 0, unambiguous labels, restricted pairings, capacity 3, preparation budget 6 and cap 2. Its isolated, concurrent and protected optimum values are 11, 12 and 24. Witnesses in site-label order are (1,2,1;1,2,2), (0,2,0;0,2,0), and (0,0,0;0,0,0), respectively. Action zero is the synthetic baseline, not a clinical recommendation.

These frequencies reflect this intentionally constructed parameter grid, not the probability that a hospital, health system or AI tool will experience these failures. The model establishes no staffing requirement, patient benefit or procurement value. Objective improvements or deterioration depend on the hypothetical losses, capacities and event support.

## Reproduction

From the repository directory for this experiment, run:

    node model.mjs > reproduced.json

Then compare parsed JSON with summary.json, for example:

    node -e "const fs=require('fs');const a=JSON.parse(fs.readFileSync('summary.json'));const b=JSON.parse(fs.readFileSync('reproduced.json'));if(JSON.stringify(a)!==JSON.stringify(b))process.exit(1)"

A successful comparison reproduces deterministic calculations; it does not establish scientific validity. Independent review should inspect both algorithms, confirm the proofs, challenge the fixtures and test a different implementation and independently gathered data.
