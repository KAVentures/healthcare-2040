# Mechanism demonstration

All numbers below are computed from stipulated fictional inputs, never measured clinical results. Twelve scenarios over 104 weeks each generate 2496 weekly group records. The complete Cartesian grid contains 256 capacity combinations and 512 group summaries.

| Scenario | Accounting exits | Closing obligations | A exit fraction | B exit fraction |
|---|---:|---:|---:|---:|
| baseline | 9317.2 | 1082.8 | 90.3% | 88.0% |
| prepare_only | 9317.2 | 1082.8 | 90.3% | 88.0% |
| accept_only | 9317.2 | 1082.8 | 90.3% | 88.0% |
| receive_only | 9317.2 | 1082.8 | 90.3% | 88.0% |
| recovery_only | 9317.2 | 1082.8 | 90.3% | 88.0% |
| lower_rejection | 9908.1 | 491.9 | 95.5% | 94.7% |
| lower_return | 9988.5 | 411.5 | 96.3% | 95.5% |
| joint | 10053.4 | 346.6 | 96.8% | 96.4% |
| receiving_outage | 9249.4 | 1150.6 | 89.7% | 87.2% |
| outage_recovery | 9317.2 | 1082.8 | 90.3% | 88.0% |
| demand_surge | 9323.7 | 1716.3 | 85.5% | 82.1% |
| surge_joint | 10693.4 | 346.6 | 97.0% | 96.6% |

The exit fractions divide cumulative exits by arrivals, including recent right-censored arrivals. They are not success rates or observed patient outcomes. Compare the joint mechanism with isolated increases to see which bottleneck limits the chosen configuration. Compare the two outage configurations to study stock recovery rather than server uptime alone. Changes to rejection, extra work and return are assumed inputs; no AI system has demonstrated these changes. Group differences reflect the chosen synthetic inputs, not empirical disparities.

The sensitivity grid holds demand and feedback fixed and changes four independent service capacities. It is not a probability distribution, confidence interval, optimization or recommendation. There is no cost model and no clinical priority, so a higher throughput configuration is not necessarily preferable. Report both groups and all stages; aggregate exits alone can hide a growing stage stock. Independent reproduction, calibration, clinical endpoints and prospective comparison remain necessary.

## Analytic fixed-mix capacity check

WP025 gives a necessary long-run capacity bound from the visit coefficients. The following calculations use base capacity and fixed arrival mixture; temporary events are deliberately excluded from this calculation. They do not prove queue stability, provide finite-horizon predictions, or prescribe service levels.

| Scenario | Base capacity ceiling (obligations/week) | Binding stage(s) | Temporary event omitted |
|---|---:|---|---|
| baseline | 92.66 | prepare+accept | no |
| prepare_only | 92.66 | accept | no |
| accept_only | 92.66 | prepare | no |
| receive_only | 92.66 | prepare+accept | no |
| recovery_only | 92.66 | prepare+accept | no |
| lower_rejection | 98.75 | prepare+accept | no |
| lower_return | 99.52 | prepare+accept | no |
| joint | 135.66 | receive | no |
| receiving_outage | 92.66 | prepare+accept | yes |
| outage_recovery | 92.66 | prepare+accept | yes |
| demand_surge | 92.66 | prepare+accept | yes |
| surge_joint | 135.66 | receive | yes |

The baseline's preparation and acceptance ceilings coincide, explaining why raising either alone does not lift the fixed-mix ceiling. The receiving and recovery stages are not the baseline's binding stages. The joint configuration is deliberately not a one-factor causal experiment; it changes several capacities and feedback parameters at once. For comparison, the one-factor scenarios show only the effects of their stipulated changes. See [stage bounds](capacity_bounds.csv). These are conditional mathematical calculations, not measured clinical outcomes.
