# Results — reservation plans, actual service and ordinary-care preservation

The data below come from the deterministic [summary](summary.json), produced by executing the exact [model](model.mjs). No observed patient data, probability weights, clinical outcomes or empirical effect estimates.

## Factorial design

576 equally enumerated fictional contexts, each with a local-only comparator and five alternatives. The grid crosses inherited cohort size (24, 48, 72), interruption duration (12, 20 ticks), lag (1, 3), ordinary-demand forecast (2, 4, 6), receiving shock (none, surge, outage, correlated), ordinary base demand (2, 4) and permission state (steady, revoked). Every horizon contains 64 ticks. Each alternative has 576 matched comparisons.

| Policy | Preserve all final counts | Preserve all backlog areas | Inherited final gain | Ordinary count loss | Ordinary area loss |
|---|---:|---:|---:|---:|---:|
| Open-protected | 513 | 213 | 192 | 63 | 363 |
| Past-spare-protected | 576 | 270 | 192 | 0 | 306 |
| Reservation-first | 554 | 144 | 192 | 22 | 432 |
| Reservation-protected | 552 | 235 | 190 | 24 | 341 |
| Reservation-ordinary-first | 567 | 549 | 187 | 0 | 0 |

Counts of contexts, not percentages of actual institutions. Count preservation requires that all three ordinary-site completion totals and inherited whole-cohort completion total are no lower than local-only. Area preservation requires no greater ordinary backlog area at any site and no greater inherited unresolved area. These are separate comparisons. The ordinary-first reservation policy has nine contexts with lower inherited final count and 27 contexts with worse inherited backlog area despite preserving the ordinary queues. The past-spare policy preserves final counts in the grid, but ordinary backlog areas increase in 306 contexts. Neither finding is a theorem for other settings.

## Reservation adherence

| Policy | Plans issued | Review on target | Review late | Action on target | Action late | Plans canceled |
|---|---:|---:|---:|---:|---:|---:|
| Reservation-first | 14,156 | 9,810 | 3,162 | 9,386 | 3,402 | 1,368 |
| Reservation-protected | 14,210 | 7,477 | 5,397 | 6,821 | 5,673 | 1,716 |
| Reservation-ordinary-first | 14,244 | 6,580 | 5,940 | 5,886 | 6,222 | 1,926 |

A canceled plan can already have consumed review work. Review totals therefore need not partition into the same plan states as action outcomes. Repeated dispatch of a returned obligation creates another plan event. Unfinished plans at horizon are not completed, canceled, or counted as on-time actions. The event denominators are not unique people.

## Named stress example

Context: cohort 72, interruption 20 ticks, lag 3, forecast 4, ordinary demand 4, correlated recipient disruption, temporary permission withdrawal. Local-only inherited completion is 35 with inherited backlog area 3,612. Site ordinary completion vector is (276,300,300) and ordinary backlog-area vector is (960,1165,1412).

| Policy | Inherited final completion | Inherited area | Ordinary completions | Ordinary backlog area |
|---|---:|---:|---|---|
| Local-only | 35 | 3612 | 276 / 300 / 300 | 960 / 1165 / 1412 |
| Open-protected | 45 | 3038 | 276 / 300 / 223 | 960 / 1323 / 3619 |
| Past-spare-protected | 39 | 3454 | 276 / 300 / 300 | 960 / 1165 / 1668 |
| Reservation-first | 60 | 2668 | 276 / 300 / 288 | 960 / 1347 / 3190 |
| Reservation-protected | 58 | 2881 | 276 / 300 / 288 | 960 / 1284 / 2882 |
| Reservation-ordinary-first | 53 | 3431 | 276 / 300 / 300 | 960 / 1165 / 1412 |

The ordinary-first policy issued 32 plans, with three reviews on time, zero actions on time, and six recalls. Final resolution therefore does not imply adherence to promised timing. The inherited-first reservation policy completed more inherited work but reduced the recipient's ordinary completion count. The comparison illustrates different objective functions and why a service evaluation must retain all denominators.

## Limitations

This finite arithmetic model does not model individual clinical urgency, deterioration, actual health outcomes, differential patient needs, resource types, costs, transport risk, service equivalence or fairness. It assumes divisible abstract ordinary jobs, deterministic review/action resource costs, fixed decision rules, perfect identification and no accidental duplication. Reservation budgets use fixed nominal forecasts rather than adaptive probabilistic scheduling. It does not show real-world clinical effectiveness, policy superiority or a lawful mechanism for transfers.

## References

Project-derived numerical results: [model](model.mjs), [summary](summary.json), [working note](../../working-papers/reservation-capacity-frontier.md). The prior [mutual-aid model](../mutual-aid-accountability/README.md) motivates the comparison. No external empirical claims are made.
