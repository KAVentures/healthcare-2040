# Executed calendar-constrained sensitivity study

All completed assertions passed. The experiment evaluated 9,437,184 calendar-constrained cap-specific objectives, four times the prior role-constrained study's strict cap-specific count. It used 2,359,296 fee/calendar settings and 36,864 underlying pathway configurations. The source 31,104 pathway records are reused. The count is not the number of independent optimizations: 875,520 distinct bank/observation optimization calls were made within their matched context and 2,073,600 calls reused mathematically equivalent solutions, including comparator requests. Each call returns four cap objectives. Even these cache-miss calls are not independent real-world observations.

## Schedule precomputation

| Quantity | Count |
|---|---:|
| scheduleChecks | 4,608 |
| calendarFeasible | 1,989 |
| aggregateFeasible | 3,504 |
| falseAggregate | 1,515 |
| referenceChecks | 2,304 |
| referenceWork | 32,883 |

The 4,608 phase/mask/measurement/layout combinations include repeated early/activation entries for different measurement amounts because only preparation uses measurement capacity. Among the 3,504 aggregate-feasible entries, 1,515 were calendar-infeasible. This is a synthetic mechanism diagnostic, not a real-world probability. The exact schedule reference checked 2,304 entries with at most two chains and agreed on each. Precomputation was repeated for each delay; the reference count is reported once to avoid artificially multiplying it.

## Unrestricted portfolio comparisons

| Quantity | Settings |
|---|---:|
| Worse calendar optimum than aggregate comparator | 769,396 |
| Selected aggregate witness fails calendar | 853,516 |
| Equal objective but selected aggregate witness fails calendar | 84,120 |
| Information improves on one prepared portfolio | 428 |
| Two portfolios retain unrestricted calendar objective | 2,359,296 |

The largest strict calendar penalty is 12,052 in the invented regret units. The first two rows are not disjoint: every strict gap necessarily implies an invalid selected aggregate witness. The third row is their difference. Tie-dependent witness invalidity is not proof that all aggregate-optimal plans fail. The deliberately extreme clinical-first calendar makes technical-before-clinical chains impossible and contributes substantially to the gap. It is not representative of actual hospitals.

| Capacity level | Layout | Settings | Worse calendar optimum | Invalid aggregate witness | Tied but invalid |
|---|---|---:|---:|---:|---:|
| High total | Balanced | 147,456 | 0 | 0 | 0 |
| High total | Clinical first | 147,456 | 135,168 | 135,168 | 0 |
| High total | Technical first | 147,456 | 132 | 13,084 | 12,952 |
| High total | Alternating slots | 147,456 | 132 | 10,476 | 10,344 |
| Broad | Balanced | 147,456 | 0 | 0 | 0 |
| Broad | Clinical first | 147,456 | 135,168 | 135,168 | 0 |
| Broad | Technical first | 147,456 | 132 | 13,084 | 12,952 |
| Broad | Alternating slots | 147,456 | 132 | 10,476 | 10,344 |
| Constrained | Balanced | 147,456 | 80 | 1,616 | 1,536 |
| Constrained | Clinical first | 147,456 | 135,168 | 135,168 | 0 |
| Constrained | Technical first | 147,456 | 132 | 13,084 | 12,952 |
| Constrained | Alternating slots | 147,456 | 45,392 | 53,456 | 8,064 |
| Tight | Balanced | 147,456 | 78,720 | 80,256 | 1,536 |
| Tight | Clinical first | 147,456 | 135,168 | 135,168 | 0 |
| Tight | Technical first | 147,456 | 22,464 | 32,448 | 9,984 |
| Tight | Alternating slots | 147,456 | 81,408 | 84,864 | 3,456 |

## Completed computational checks

| Quantity | Count |
|---|---:|
| matched | 36,864 |
| calendarSettings | 2,359,296 |
| decisions | 9,437,184 |
| aggregateDecisions | 2,359,296 |
| uniqueOptimizations | 875,520 |
| reusedOptimizations | 2,073,600 |
| auditedWitnesses | 2,359,296 |
| edges | 160,432,128 |
| objectiveChecks | 17,104,896 |
| strictPenalty | 769,396 |
| aggregateWitnessInvalid | 853,516 |
| tiedButInvalid | 84,120 |
| information | 428 |
| twoRetains | 2,359,296 |
| maxPenalty | 12,052 |
| partitionSteps | 25,932,592 |
| cellScans | 7,073,068 |

Direct scenario-label counts audit the unrestricted calendar witness in each setting. Aggregate unrestricted witnesses also undergo edge checks, but those are not included in the reported edge count. Lower-cap objectives are checked for nesting and relaxation inclusion, not separately audited on every edge. The reference schedule solver uses at most two chains and does not independently verify the full portfolio optimization. The role loads, calendar patterns and outcomes are synthetic; no empirical clinical or operational conclusion follows. The JavaScript calculation functions from the committed model were executed in an isolated runtime; Node filesystem wrappers and GitHub CI were not independently executed.

The complete summary records all strata and maximum-gap examples by delay. No new clinical effect estimates, staffing recommendations or actual financial returns are asserted.
