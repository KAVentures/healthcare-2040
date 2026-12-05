# Executed deterministic results

## A. Disruption information and scenario support

| Measure | Count |
|---|---:|
| Fixture evaluations | 512 |
| Old-valid new-invalid initial-state visits | 1,629 |
| Matched contexts | 78,192 |
| Policy searches | 547,344 |
| Memoized recursion cells evaluated | 9,572,560 |
| Candidate visits after gate intersection | 8,468,552 |
| Nominal feasible | 47,636 |
| Blind feasible | 34,367 |
| Delayed observation feasible | 34,367 |
| Current observation feasible | 36,257 |
| Clairvoyant feasible | 36,281 |
| Expanded-support current observation feasible | 34,512 |
| Overlap-demand current observation feasible | 31,419 |
| Current observation rescues delayed-observation failure | 1,890 |
| Clairvoyant feasible but no current-observation policy | 24 |
| Expanded support eliminates current-observation feasibility | 1,745 |
| Overlap demand eliminates current-observation feasibility | 4,838 |
| Selected nominal witness fails frozen replay | 15,308 |
| Counted ordering assertions | 469,152 |
| Positive policies replayed | 254,839 |
| Replay transition steps | 6,564,891 |
| Direct reference comparisons | 72 |

The nominal witness failure count is not the difference between nominal and blind optimal feasibility: the selected nominal witness is frozen, whereas Blind searches for a different robust path. In 24 matched contexts every scenario has a clairvoyant feasible path but no common nonanticipative policy can be constructed. All ordering and witness checks executed successfully. Some factor constructions coincide; counts are not independent observations.

Example: seed 0, same orientation, initial mask 4, no locks or prohibitions, slack 1, shock 1, arity 1. Nominal, Observe and Clairvoyant are feasible, but Blind, Delay, RectObserve and OverlapObserve are not. The summary contains the actual fixture and policy branches.

## B. Interrupted operations and deadlines

| Measure | Count |
|---|---:|
| Fixture evaluations | 512 |
| Old-valid new-invalid initial-state visits | 1,633 |
| Matched contexts | 78,384 |
| Policy searches | 548,688 |
| Memoized recursion cells evaluated | 9,592,944 |
| Candidate action visits | 14,290,268 |
| Nominal feasible | 42,432 |
| One interruption feasible | 39,590 |
| Two interruptions feasible | 35,432 |
| Last-slot-only activation, one interruption | 39,590 |
| Last-slot-only activation, two interruptions | 35,432 |
| Overlap demand, one interruption | 34,510 |
| Extra slot, one interruption | 41,062 |
| One interruption eliminates nominal feasibility | 2,842 |
| Second interruption eliminates one-interruption feasibility | 4,158 |
| Overlap demand eliminates one-interruption feasibility | 5,080 |
| Extra slot restores one-interruption feasibility | 1,472 |
| Counted ordering assertions | 548,688 |
| Positive policies replayed | 268,048 |
| Replay transition steps | 2,134,781 |
| Replay terminal leaves | 578,451 |
| Direct reference comparisons | 98 |

Example: seed 0, reverse orientation, initial mask 3, no locks or prohibitions, slack 3, shock 2, arity 1. The nominal policy is feasible but no one-interruption policy meets the four-slot deadline. An extra slot restores robust feasibility. The example is an abstract counterexample to assuming that a feasible nominal schedule has sufficient recovery time, not an estimate of actual required implementation duration.

## Combined scope

156,576 matched context evaluations; 1,096,032 policy searches; 19,165,504 evaluated memoized cells; 22,758,820 candidate visits; 522,887 positive policy replays; 8,699,672 replayed transition steps; 1,017,840 counted ordering assertions; 170 direct reference comparisons. The two candidate counters count different kinds of enumerated work and are combined only as computational accounting. The grids, horizons and fault mechanisms are distinct. These counts are neither clinical samples nor evidence of relative risk or effect size.

No numeric weight, resource unit, horizon, failure budget or support is a clinical or staffing threshold. No clinical deployment, empirical efficacy or independent validation is claimed.
