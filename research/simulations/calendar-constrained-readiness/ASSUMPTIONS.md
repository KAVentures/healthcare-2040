# Synthetic calendar and task assumptions

The five intervention bits, financial implementation prices (2,2,3,3,2), 32 fictional scenarios, 243 nested early/final schedules, 28-day trajectory horizon, four source delays (1,3,7,14), group gates, loss weights, indicator families, thresholds and ambiguity sets are inherited from the earlier research. The importer validates schedule keys, integer outputs, costs, conservation and equality of prefix outputs across final actions sharing an early mask. There are no patient data. The score is a fictional stock/terminal/boarding proxy, not waiting time, harm, health utility or monetary value.

The role loads reuse the earlier role vectors but split the later resource envelope into common pre-observation preparation and selected activation. Each row gives the number of unit tasks for one capability.

| Role and phase | AI assessment | Conventional redesign | Staffed beds | Community capacity | Discharge coordination |
|---|---:|---:|---:|---:|---:|
| Early clinical | 3 | 2 | 1 | 1 | 2 |
| Early technical | 3 | 1 | 1 | 2 | 1 |
| Preparation clinical | 2 | 1 | 1 | 2 | 1 |
| Preparation technical | 2 | 1 | 1 | 1 | 1 |
| Activation clinical | 2 | 2 | 3 | 2 | 2 |
| Activation technical | 2 | 1 | 1 | 2 | 1 |

The role units are invented and not interchangeable. The early and activation chains are technical-then-clinical; preparation chains are clinical-then-technical. This directional assumption is chosen to test the mechanism, not inferred from healthcare operations. There are no task-specific qualifications beyond two roles, no work in progress carried between windows, and no uncertain absences. Measurement consumes m independent units per role in preparation. This placement differs from the prior experiment.

| Capacity level | Early C,T | Preparation C,T | Activation C,T |
|---|---|---|---|
| High total | 20,20 | 20,20 | 20,20 |
| Broad | 10,9 | 8,7 | 11,8 |
| Constrained | 6,5 | 5,4 | 7,5 |
| Tight | 3,3 | 3,3 | 4,3 |

For each phase, divide each role's total units across six slots by repeatedly assigning one unit to the next slot in its layout. The four layouts are balanced round robin across all six slots; clinical in slots 0–2 and technical in slots 3–5; the reverse; and both roles in slots 0,2,4. These layouts have exactly the same total capacity for a matched level. The clinical-first layout deliberately makes every nonempty technical-then-clinical chain impossible: all clinical opportunities precede all technical opportunities. This is an extreme structural stress case, not an estimate of ordinary scheduling frequency. High total is not an unconstrained calendar: chain length and time placement still bind. The actual intervals are abstract and do not correspond to the source trajectory's number of days. Different layouts and levels can produce identical eligible action sets; such equivalent cases are retained for transparent factorial comparisons and solved via cache reuse.

Cross four delay values, four financial budgets, two tolerances, two terminal weights, two boarding weights, two prefix-gate choices, three measurement amounts, four indicators, three thresholds, four ambiguity regimes, four monetary readiness fee levels, four capacity levels, four layouts and four menu caps. This yields 36,864 underlying settings, 2,359,296 calendar-specific settings and 9,437,184 cap-specific objectives. The aggregate comparator is shared by all four layouts at a matched level, so its cap-specific count is 2,359,296. These are sensitivity-grid counts, not independent samples or frequency estimates.

Real operations require actual qualification and availability calendars, ordinary-care residual capacity, realistic task dependencies, interruptions, joint appointments, approval delays, uncertain task duration, alternative routes, handovers and contingency resources. None is estimated here.
