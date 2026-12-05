# Executed deterministic results

## Experiment A: four-item one-round reconciliation

| Measure | Count |
|---|---:|
| Matched contexts | 147,456 |
| Policy-mode optimizations | 884,736 |
| Raw history/observation replay visits | 4,317,588 |
| Counted ordering assertions | 737,280 |
| Direct reference comparisons | 32 |
| Reference retry candidates visited | 8,672 |
| Naive comparator contexts with at least one duplicate attempt | 135,664 |
| Naive duplicate-attempt event visits | 351,210 |
| Paid exact verification better than blind | 80,794 |
| Paid erasure score below paid exact | 80,794 |
| Free exact verification better than blind | 135,664 |
| Free ideal score greater than paid exact | 120,194 |
| Maximum paid-minus-blind gain | 15 |
| Maximum paid-exact-minus-erasure gap | 9 |

The grid is 256 seeds × 2 layouts × 2 prior-completion supports × 2 expiry flags × 6 capacities per resource dimension × 2 fee settings. The six modes are evaluated in every context. The reference covers seed 0, capacity (4,4), both fees and remaining factors for paid exact and paid erasure modes. Every selected safe witness is replayed and asserted to have no duplicate or expired retry. The naive comparator is intentionally incompatible with the robust gate and is included to expose the risk of treating missing evidence as known noncompletion.

In the first stored positive example, seed 0, layout 0, unrestricted support, no expiry, capacities (4,6), fee 1, the scores of blind, paid exact, paid erasure and ideal are 8,14,8,14. A paid exact verification of bit 1 permits a contingent safe retry; the naive fixed mask can duplicate that obligation when it was already completed. All weights, states and masks are artificial. The result illustrates the mechanism, not a prevalence or effect estimate.

The selected paid witnesses have zero gap between the worst certain-completion and worst actual-completion weight in this fixture bank, but none guarantees full closure in every compatible event. Equality of scalar worst scores does not imply equality of the sets of completed and confirmed items in every event.

## Experiment B: two-round repeat-error support

| Measure | Count |
|---|---:|
| Matched contexts | 22,528 |
| Policy-mode optimizations | 135,168 |
| Raw replay event visits | 725,288 |
| Ordering assertions | 157,696 |
| Direct reference comparisons | 32 |
| Reference retry candidates visited | 57,424 |
| Single better than blind | 0 |
| Redundant better than blind | 13,980 |
| Adaptive better than blind | 18,620 |
| Adaptive better than redundant | 12,042 |
| Common-fault score below truthful adaptive | 0 |
| Ideal better than adaptive | 13,872 |
| Maximum adaptive gain | 18 |

The grid is 128 seeds × 2 layouts × 2 state supports × 2 expiry flags × 11 capacities (2–12) × 2 fees. The reference covers seed 0, capacity 6, all remaining factors and adaptive/common-fault modes. The repeat-error support permits only an error inherited from the first query, so the adaptive optimizer can avoid the initial unreliable observation and use the second directly. The observed zero common-fault gap is therefore conditional on a strong support restriction.

## Experiment C: expanded second-round fault support

This repeats Experiment B with one change: a possible flipped bit in the common-fault mode's second query need not have appeared in the first.

| Measure | Count |
|---|---:|
| Matched contexts | 22,528 |
| Policy-mode optimizations | 135,168 |
| Raw replay event visits | 725,288 |
| Ordering assertions | 157,696 |
| Direct reference comparisons | 32 |
| Reference retry candidates visited | 62,592 |
| Truthful adaptive better than blind | 18,620 |
| Expanded common-fault score below truthful adaptive | 18,620 |
| Maximum expanded common-fault loss | 18 |
| Expanded-fault optimum equals blind | 22,528 |
| Additional counted equality assertions | 22,528 |

In the first positive example, seed 0, layout 0, unrestricted support, no expiry, capacity 2, fee 1, the blind, single, redundant, adaptive, common-fault and ideal scores are 0,0,0,1,1,4 in Experiment B. Under expanded fault support the fifth score becomes 0, with other scores unchanged. In these constructed contexts the expanded fault erases the adaptive advantage over blind whenever the truthful adaptive mode improves on blind. The equality is established for the declared supports by the all-zero indistinguishability argument in [ADAPTIVE.md](ADAPTIVE.md); it is not a general theorem that all two-round verification loses value under errors.

## Combined scope

| Measure | Count |
|---|---:|
| Matched context evaluations across all calculations | 192,512 |
| Policy-mode optimizations | 1,155,072 |
| Raw replay visits | 5,768,164 |
| Counted ordering assertions | 1,075,200 |
| Direct reference comparisons | 96 |
| Reference retry candidate visits | 128,688 |

These are repeated computational counts, not independent samples. B and C reuse the same scenarios and five unchanged comparator architectures. The calculation functions were executed and the counted assertions passed. The committed Node entry points were not separately executed under Node and repository CI was not awaited. Other safety and partition assertions are executed but not counted in the headline ordering counter.

No actual clinical outcomes, staffing costs, false-reading frequencies, rates of duplicate work or independently validated clinical thresholds are estimated.
