# Executed deterministic results

## A. Three-step forward workflows

| Measure | Count |
|---|---:|
| Configuration graphs | 240 |
| Reachable state visits | 196,168 |
| Enabled transition visits | 550,525 |
| Counted assertions | 947,689 |
| Nonmemoized reference graphs | 12 |
| Reference trace-node visits | 48,074 |

The grid is five architectures × three dependency graphs × two attempt bounds × two settings each for request drop, response loss and cancellation. The bounded status comparator permits one query per sent step. All graphs were explored to exhaustion.

Full stress configuration: chain, two attempts, request drop, response loss and cancellation enabled.

| Architecture | States | False closure | After-cancel effect | Broken prerequisite | Partial effect mask | Full but open |
|---|---:|---:|---:|---:|---:|---:|
| Dispatch | 14,440 | 1,380 | 5,820 | 10,807 | 6,496 | 6,338 |
| Receipt | 206 | 0 | 42 | 0 | 108 | 80 |
| ReceiptGate | 178 | 0 | 0 | 0 | 102 | 56 |
| StatusGate | 885 | 0 | 0 | 0 | 450 | 352 |
| DispatchGate | 3,439 | 690 | 0 | 0 | 1,834 | 686 |

Counts are reachable states, not distinct incidents or frequencies. The different architectures have different state spaces. Partial and open states can be transient. The status architecture introduces additional state variables and opportunities; counts cannot be interpreted as comparative risk rates. Dispatch and DispatchGate both admit a shortest false-closure trace consisting of the three sends followed by closure, with no effects yet performed.

## B. Compensation under uncertain history

| Measure | Count |
|---|---:|
| Matched contexts | 21,504 |
| Policy-mode optimizations | 129,024 |
| Raw replay event visits | 332,795 |
| Counted objective ordering checks | 86,016 |
| Direct reference contexts | 48 |
| Reference compensation candidate visits | 2,688 |
| Naive invalid contexts | 3,698 |
| Naive invalid event visits | 6,024 |
| Paid exact better than blind | 7,122 |
| Erasure worse than paid exact | 7,111 |
| Free exact better than blind | 10,318 |
| Ideal better than paid exact | 5,629 |
| Paid exact guarantees zero reversible residual | 7,574 |
| Paid exact has an irreversible residual in at least one compatible history | 16,044 |
| Zero reversible residual but irreversible residual possible | 4,212 |
| Maximum paid gain in fictional residual weight | 18 |

The grid is 128 seeds × three graphs × two irreversible patterns × two support rules × seven capacities × two fees. Six modes are evaluated in every context. The direct reference covers seed 0, capacity 5, both fees and remaining factors, for the paid exact and erasure modes. Each safe witness was replayed, including all intermediate states of the selected compensations. The naive invalid events all failed the dependency gate; its mistaken assumed history omitted a dependent effect.

The first stored positive verification example has chain, seed 0, irreversible pattern 1, unrestricted support, capacity 2, fee 1, and histories 0 and 1. Blind leaves worst reversible weight 1; paid exact reduces it to zero; erasure restores the worst value 1. The paid strategy queries the uncertain bit and compensates it only when present. No physical event is undone.

## C. Universal kernel

| Measure | Count |
|---|---:|
| Four-vertex topologically ordered edge-subset graphs | 64 |
| Nonempty history supports across graphs | 106,688 |
| Support × irreversible-mask pairs | 1,707,008 |
| Direct candidate/local-gate comparisons | 1,707,008 |
| Greatest-set checks | 1,707,008 |
| Reverse-order intermediate-step checks | 27,605 |
| Pairs with a blocked certain reversible effect | 42,156 |

The last count includes uncertainty and irreversible-dependent constraints, not only uncertainty. All assertions passed. The kernel checks all candidate sets using a per-history feasible bitset reference and verifies the greatest-set construction for every pair. The dependency proof explains the result beyond these four-node fixtures.

## Interpretation and computational scope

The three calculations address distinct questions. State-space visits, optimization counts, and finite-kernel checks are not commensurate samples. We do not add them into a single clinical sample size or use state proportions to infer real-world event probabilities. Internal assertions beyond the headline counters were also executed; no inflated count is inferred from generated JSON size.

All models use abstract digital effects and invented parameters. Independent mathematical, technical, clinical and economic appraisal remains pending. The Node commands are reproduction instructions, not evidence of separately executed Node CI.
