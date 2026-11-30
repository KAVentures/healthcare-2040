# Synthetic forecast and planning results

## Forecasts (lag one, horizon four)

| Scenario | Method | WIS | MAE | 80% coverage |
|---|---|---:|---:|---:|
| stable | recent | 9.10 | 19.08 | 70.5% |
| stable | seasonal | 2.83 | 5.39 | 77.3% |
| stable | trend | 10.47 | 20.95 | 71.6% |
| stable | ensemble | 5.94 | 12.28 | 71.6% |
| regime_shift | recent | 11.04 | 21.16 | 75.0% |
| regime_shift | seasonal | 9.48 | 19.57 | 72.7% |
| regime_shift | trend | 12.69 | 25.60 | 71.6% |
| regime_shift | ensemble | 7.68 | 13.16 | 75.0% |

## Reserve planning (regime shift, lead four, lag one, base 100, max reserve 40)

| Policy | Unmet units | Unused reserve | Invented loss |
|---|---:|---:|---:|
| none | 2758.0 | 0.0 | 11032.0 |
| fixed | 1295.0 | 217.0 | 6860.0 |
| median | 793.6 | 203.7 | 5342.5 |
| upper | 469.2 | 593.8 | 4759.4 |

The synthetic series is not a national demand forecast. The scores compare conventional methods only; no AI superiority follows. The reserve experiment illustrates costs of insufficient preparation and unused capacity under a deliberately specified loss function. Different resource values, lead times and constraints can change the preferred policy. No actual service outcomes or policy recommendation are established.
