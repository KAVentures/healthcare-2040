# Worked 2040 scenario comparison

**Synthetic arithmetic only, not a forecast or empirical AI effect.** The calculations in the accompanying CSV were independently reproduced in JavaScript during editorial preparation from the published Python model equations and scenario constants; the Python code and unit tests were not execution-tested in this session. No real healthcare data, national expenditure calibration, clinical outcomes or patient-level waiting times are represented.

All scenarios begin with the same hypothetical annual demand of 100,000, 5,000 opening backlog, 100,000 productive staff-hours, one baseline staff-hour per episode and 100,000 downstream slots. Monetary units are abstract, constant-price units. The endpoint assumptions are deliberately illustrative.

## Terminal year 2040

| Scenario | Annual arrivals | Completed episodes | Closing backlog | Annual cost (millions) | Cost per completion |
|---|---:|---:|---:|---:|---:|
| reference | 131,948 | 114,947 | 124,652 | 11.49 | 100.00 |
| constrained | 131,948 | 114,947 | 124,652 | 11.78 | 102.44 |
| uneven | 131,948 | 114,947 | 124,652 | 11.84 | 102.97 |
| accelerated | 131,948 | 131,948 | 0 | 12.55 | 95.11 |
| demand_pressure | 161,869 | 141,297 | 141,439 | 12.93 | 91.53 |
| high_oversight | 131,948 | 121,663 | 77,213 | 12.13 | 99.69 |

Rounding in the table is for readability; the CSV contains six-decimal values. These outputs are conditional on all assumptions, including fixed quality and no abandonment. Closing backlog is a stock of incomplete hypothetical episodes, not an estimate of days waiting.

## Interpretation

The uneven scenario reduces modeled cognitive work yet retains the reference downstream capacity trajectory. As a result, additional staff capacity does not automatically translate into additional completions. The accelerated scenario assumes both greater net time reduction and more downstream slots. It can therefore improve throughput, but it does not represent a pure AI effect: receiving capacity changes simultaneously.

The demand-pressure scenario has greater arrivals than the reference and the same accelerated supply assumptions. Greater access or revealed need can produce a large backlog despite improved throughput. The high-oversight scenario illustrates how additional review and rework can offset technical savings. These are mechanism demonstrations, not estimates of review burden or likely future AI performance.

The cost model charges staffed hours, per-completion downstream costs, per-use AI costs and fixed programme costs. It excludes patient costs, clinical outcomes, capital detail and costs of unfinished attempts, and does not assume payroll reduction. A higher total cost can accompany more completed care; cost per completion alone does not establish value or safety.

## Reproduction and follow-up

Use the Python model and compare outputs with the [independently calculated CSV](illustrative-results.csv). Small floating-point differences may occur. Execution verification, multi-resource and queue modeling, empirically informed parameter ranges, clinical balancing outcomes and independent review are outstanding. Do not use the numbers for staffing, policy commitments, or clinical authorization.
