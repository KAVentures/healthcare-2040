# Synthetic outcome-accountability results

The following numbers were generated from the exact [model](model.mjs) and [fictional fixture](fixture.mjs). No observed patients, clinical effect or real trial is represented. The entire result is available as [three snapshots](example-snapshots.json).

## Primary completion endpoint

| Cutoff | Arm | Registered | Mature | Known | Positive | Unresolved | Complete-case rate | Missing-outcome bounds |
|---:|---|---:|---:|---:|---:|---:|---:|---|
| 12 | Ordinary | 12 | 9 | 6 | 3 | 3 | 50.0% | 33.3–66.7% |
| 12 | Candidate | 12 | 9 | 4 | 3 | 5 | 75.0% | 33.3–88.9% |
| 20 | Ordinary | 12 | 12 | 10 | 6 | 2 | 60.0% | 50.0–66.7% |
| 20 | Candidate | 12 | 12 | 6 | 5 | 6 | 83.3% | 41.7–91.7% |
| 30 | Ordinary | 12 | 12 | 10 | 6 | 2 | 60.0% | 50.0–66.7% |
| 30 | Candidate | 12 | 12 | 6 | 5 | 6 | 83.3% | 41.7–91.7% |

At cutoff 12, the complete-case difference is +25 percentage points, but the mature-cohort difference bounds are −33.3 to +55.6 points. At cutoff 30, the complete-case difference is +23.3 points, but the bounds are −25.0 to +41.7 points. This includes both directions. The positive complete-case contrast does not determine the sign of the mature-cohort contrast without additional assumptions. It is not a measured clinical effect.

At cutoff 12 three registered units per arm are assigned but not yet due for the primary endpoint. These are not missing mature outcomes. Later, some unverified observations become adjudicated and one candidate outcome is retracted. Retraction does not become an adverse outcome or a success. The earlier report is unchanged because it is defined by recorded time.

## Balancing harm endpoint

At cutoff 12 neither arm has mature observations for the longer harm window. The corresponding rate and difference bounds are null, not zero. At cutoff 30 both arms have one recorded positive harm endpoint among nine known observations and three unresolved mature outcomes. The complete-case rates are identical at 11.1%, but each arm's mature-cohort bounds are 8.3–33.3%. Difference bounds are −25 to +25 percentage points. Neither equal complete-case rates nor zero difference identifies equal underlying harm.

## Exposure and denominators

Each arm has 12 assigned units at the final cutoff: nine with recorded exposure only to the assigned arm, one with exposure only to the other arm, one with mixed exposure and one with no recorded exposure. No unit moves between assigned-arm outcome denominators. In actual research the exposure evidence and assignment mechanism would require independent verification; the illustrative categories do not prove adherence.

Site and stratum totals reconcile to the overall denominators. Reporting subgroups is not itself a demonstration of fairness, adequate precision or effect heterogeneity.

## What was checked

The exact pure JavaScript code was executed in an isolated runtime. The named tests exercised 41 historical cutoffs, revisions, maturation, exposure categories, empty denominators, invalid identifiers and fields, stale supersession, duplicate records, future-record noninterference and bounds. 1,044 adapted assertions passed. The three committed snapshots reproduce the actual outputs. Native filesystem invocation and independent scientific reproduction remain outstanding.

## References

Project-derived numerical results: [fixture](fixture.mjs), [model](model.mjs), [snapshots](example-snapshots.json). See [methodological working note](../../../research/working-papers/prospective-outcome-accountability.md) for the finite arithmetic argument. No external empirical effect estimate is asserted.
