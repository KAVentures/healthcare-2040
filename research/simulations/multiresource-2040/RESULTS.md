# Synthetic 2040 transition results

Not a forecast. All inputs are invented; JavaScript arithmetic was performed separately from the supplied Python implementation. No patient outcomes or actual costs were measured.

| Scenario | Annual arrivals | Completed episodes | Closing backlog | Limiting resource | Annual cost (million units) | Cost/completion |
|---|---:|---:|---:|---|---:|---:|
| reference | 169,521 | 132,310 | 307,253 | physical | 42.37 | 320.20 |
| constrained | 169,521 | 132,310 | 307,253 | physical | 43.28 | 327.09 |
| cognition_only | 169,521 | 132,310 | 307,253 | physical | 43.63 | 329.73 |
| accelerated_joint | 169,521 | 166,026 | 29,851 | nursing | 46.78 | 281.78 |
| accelerated_high_demand | 189,863 | 166,026 | 169,065 | nursing | 46.78 | 281.78 |
| accelerated_high_review | 169,521 | 149,889 | 118,647 | nursing | 45.73 | 305.12 |
| accelerated_retention | 169,521 | 175,390 | 0 | demand | 49.48 | 282.13 |
| physical_only | 169,521 | 145,643 | 158,470 | nursing | 43.83 | 300.94 |

## Workforce and role-specific effects

| Scenario | Physician FTE | Nursing FTE | Physician capacity | Nursing capacity | Physical capacity |
|---|---:|---:|---:|---:|---:|
| reference | 115.84 | 200.89 | 145,956 | 145,643 | 132,310 |
| constrained | 115.84 | 200.89 | 149,125 | 146,310 | 132,310 |
| cognition_only | 115.84 | 200.89 | 197,213 | 166,026 | 132,310 |
| accelerated_joint | 115.84 | 200.89 | 197,213 | 166,026 | 176,638 |
| accelerated_high_demand | 115.84 | 200.89 | 197,213 | 166,026 | 176,638 |
| accelerated_high_review | 115.84 | 200.89 | 158,671 | 149,889 | 176,638 |
| accelerated_retention | 123.39 | 213.65 | 210,076 | 176,576 | 176,638 |
| physical_only | 115.84 | 200.89 | 145,956 | 145,643 | 176,638 |

## Cumulative interpretation

| Scenario | 2026–2040 completions | Discounted costs (million units) |
|---|---:|---:|
| reference | 1,890,932 | 491.20 |
| constrained | 1,890,932 | 496.24 |
| cognition_only | 1,890,932 | 498.23 |
| accelerated_joint | 2,168,335 | 516.70 |
| accelerated_high_demand | 2,168,335 | 516.70 |
| accelerated_high_review | 2,079,539 | 512.62 |
| accelerated_retention | 2,198,186 | 525.74 |
| physical_only | 2,039,716 | 501.64 |

The cognition-only scenario increases role capacity but retains the reference physical trajectory. If physical capacity binds, its completion path is unchanged despite technical improvement. The joint scenario changes the physical trajectory too; it is not a pure AI effect. The physical-only comparison reveals what a conventional receiving-capacity investment can do under unchanged cognitive work.

The high-review scenario demonstrates the consequences of additional human work. The retention scenario is an assumed workforce change, not a claim that AI improves retention. Additional demand can consume capacity and increase backlog even when more patients receive appropriate care. Costs include the assumed workforce, capacity and programme; a lower unit cost can coexist with higher total spending.

All scenario numbers are conditional on fixed mix, full fluid resource pooling, no attrition, and constant quality not evaluated. A real service may not attain any of these bounds. There are no patient-level wait distributions, QALYs, harm estimates or employment forecasts. Use the full [CSV](results.csv) for year-specific trajectories and [inputs](scenarios.json) to understand each comparison.

## Further sensitivity

The [inverse planning extension](SENSITIVITY.md) examines a 72-combination grid and 18 conditional threshold cases rather than relying on any one trajectory. These are synthetic inputs, not probabilities or forecasts.
