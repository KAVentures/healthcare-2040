# Reproducible synthetic results

All inputs are invented and unweighted. Configurations are not independent patients, empirical clinical outcomes or probabilities of real programme success. Several parameter combinations yield identical traces.

| Metric | Count |
|---|---:|
| Matched contexts | 124,416 |
| Policy simulations | 622,080 |
| Per-simulation conservation checks | 6,842,880 |
| Focused small-case checks | 1,620 |

| Policy | Clinical-clear | Audit-clear | Joint-clear | Receiver-origin late | Receiver-origin open |
|---|---:|---:|---:|---:|---:|
| local | 26160 | 65136 | 16008 | 124704 | 111888 |
| accept-first | 23278 | 72868 | 22866 | 302758 | 385160 |
| reserved | 41340 | 65436 | 23898 | 192470 | 278512 |
| deadline-reserved | 41868 | 65436 | 24162 | 188464 | 254846 |
| protected-local | 37224 | 65136 | 21540 | 104616 | 98928 |

| Policy | Accepted | Transferred completions | Late transferred completions | Access-flag clinical open |
|---|---:|---:|---:|---:|
| local | 0 | 0 | 0 | 328176 |
| accept-first | 749640 | 635904 | 277186 | 529256 |
| reserved | 596088 | 588308 | 157560 | 333768 |
| deadline-reserved | 549450 | 542646 | 12302 | 339524 |
| protected-local | 0 | 0 | 0 | 398160 |

Matched comparisons against protected-local: reserved policy alone cleared the strict fictional clinical gate in 5286 settings; deadline-reserved alone in 5736 settings. Reserved policy increased receiver-origin late-plus-open accounting burden in 28824 settings. Reserved acceptance exceeded transferred completion by cutoff in 2716 settings.

The latter counts show why an aggregate source benefit or accepted transfer must not substitute for receiving-service and actual completion evidence. They are not causal clinical results. No real thresholds or policy recommendations follow.

The authoring runtime executed the grid and small-case checks. Repository CI was not awaited. Independent implementation validation and actual clinical/operational calibration are outstanding.
