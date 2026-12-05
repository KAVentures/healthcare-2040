# Executed deterministic results

## Experiment A: reservation and execution validity

| Quantity | Count |
|---|---:|
| Matched contexts | 122,880 |
| Admission policy evaluations | 614,400 |
| Attempted execution event visits | 2,128,896 |
| Initial-infeasible mode-context combinations | 6,144 |
| Invalid execution events | 494,094 |
| Witness assertions | 6,315,506 |
| Ordering assertions | 243,712 |
| Direct reference contexts | 288 |
| Direct admission comparisons | 1,440 |
| Box/support mask equality contexts | 122,880 |
| Robust reservation lower admitted weight than snapshot | 64,312 |
| Snapshot capacity failure event visits | 147,480 |
| Robust fixed reservation capacity-feasible but expiry-invalid event visits | 121,387 |
| Recheck increased minimum executed weight relative to snapshot | 54,736 |
| Valid robust-recheck event visits failing additional one-unit capacity loss | 147,056 |

Grid: 256 seeds × 2 heterogeneity flags × 2 background loads × 2 expiry flags × 5 capacities × 2 reserves × 3 capacity losses × 2 supports. Each context compares five policies. The direct reference covers seed 0 and capacities 3–5 across the remaining factors. All executed assertions passed.

The first illustrative recheck gain uses seed 0, heterogeneity 0, zero background and expiry flags, capacity 4, reserve 0, loss 1, exclusive support. Selected admission masks are 5,4,4,5,4. The snapshot's minimum modeled executed score is zero after a capacity-invalid event; renewed admission increases its minimum to 7. The support reservation retains score 7 in every listed state. These are synthetic scores.

Invalid event counts aggregate repeated mode/state visits; they are not independent incidents. Initial infeasibility is counted once per mode-context rather than as an execution event. The separate expiry count conditions on capacity feasibility. The additional-loss sensitivity is a new, frozen-policy stress condition, not an observed risk estimate.

## Experiment B: two-period recovery and confirmation

| Quantity | Count |
|---|---:|
| Matched contexts | 196,608 |
| Policy evaluations | 983,040 |
| Branch replay records for selected policies | 3,440,640 |
| Counted ordering and confirmation assertions | 4,227,072 |
| Direct reference contexts | 96 |
| Direct second-mask visits | 41,664 |
| Robust objective better than myopic | 30,292 |
| Robust objective better than deadline-first | 35,076 |
| Clairvoyant upper bound strictly better than robust | 5,712 |
| Myopic plus follow-up better than no follow-up | 142,582 |
| Maximum robust-minus-myopic gain | 7 |
| Maximum clairvoyant-minus-robust gap | 6 |
| Records with modeled execution but missing confirmation | 1,338,482 |
| Records with expired unexecuted obligations | 547,600 |
| Records with active pending obligations | 2,411,236 |
| Robust contexts with worst confirmed score below worst executed score | 79,867 |

Grid: 128 seeds × 2 heterogeneity flags × 2 deadline flags × 2 missing-confirmation flags × 4 first capacities × 4 second capacities × 2 reserves × 3 capacity losses × 2 supports. Each context compares five policies. Direct reference covers seed 0 and both period capacities equal to 4, across remaining factors.

The replay-record count covers final selected policies; internal candidate evaluation invokes additional partition assertions not separately counted in this headline metric. The three unresolved categories can coexist in a record but are disjoint at the obligation level. Counts with missing confirmation or expired obligations are counts of records containing at least one such obligation, not counts of patients or independently observed harms.

## Combined computational accounting

| Quantity | Combined count |
|---|---:|
| Matched contexts | 319,488 |
| Policy evaluations | 1,597,440 |
| Selected execution-event or branch-record visits | 5,569,536 |
| Direct objective or mask comparisons | 1,536 |
| Counted witness, ordering and confirmation assertions | 10,786,290 |

The assertion count sums Experiment A witness and ordering counters and Experiment B ordering/confirmation counter; it excludes uncounted internal partition and reference assertions. The experiments have different units, capacities and supports. Their counts cannot be interpreted as a pooled sample or empirical effect. The JSON files preserve factor strata and selected witnesses. No simulated clinical outcome or staffing recommendation follows.

The calculation functions were executed during authoring; all assertions passed. The committed Node wrappers were not separately executed under Node and repository CI was not awaited. Independent clinical, economic, statistical and mathematical review remains pending.
