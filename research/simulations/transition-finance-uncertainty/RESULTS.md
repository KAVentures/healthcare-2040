# Fictional contingent financing results

| Scenario | Every path feasible with hindsight | Feasible contingent decisions | Root admissible interval |
|---|---|---|---|
| hindsight_only | true | false | 3 to -3 |
| contingent_transfers | true | true | 0 to 0 |
| extra_reserves | true | true | 0 to 0 |
| upfront_commitment | true | false | 5 to -3 |
| one_sided_risk | true | true | 3 to 4 |
| stronger_reserve_floor | true | false | 1 to -1 |

The hindsight-only case starts with five units in each account. Either A or B later incurs an eight-unit shock; the affected account is unknown when the initial transfer is made. Later transfers are prohibited. The initial transfer must be at least three units toward A for the A shock and at least three units toward B for the B shock. No shared first decision exists despite separate path feasibility. Allowing three units of transfer after the shock is observed makes the zero initial transfer feasible. These are mathematical illustrations, not probabilities or funding recommendations.

Across 7776 constructed cases, 3050 pass the robust test, and 452 pass the clairvoyant test but not the robust test. The distribution is determined by the arbitrary grid and does not estimate a real failure frequency.
