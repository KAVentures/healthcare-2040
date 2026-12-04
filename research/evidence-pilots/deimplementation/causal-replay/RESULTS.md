# Synthetic computational results

Four invented eight-event sequences, each valid under the canonical authoritative order, were evaluated under every permutation. Every arrival was followed by an exact duplicate. Both ordered and direct policies used the same transition reducer and identity checks. No clinical observations or fitted probabilities.

| Metric | Count |
|---|---:|
| Event orders | 161,280 |
| Paired policy runs | 322,560 |
| Event applications including exact replay | 5,160,960 |
| State invariant checks | 5,160,960 |

| Policy | Runs | Exact canonical state | Terminal completed | Duplicates | Rejected transitions |
|---|---:|---:|---:|---:|---:|
| ordered | 161280 | 161280 | 161280 | 1290240 | 0 |
| direct | 161280 | 4 | 7932 | 1290240 | 999684 |

| Trace | Orders | Ordered exact | Direct exact |
|---|---:|---:|---:|
| 1 | 40320 | 40320 | 1 |
| 2 | 40320 | 40320 | 1 |
| 3 | 40320 | 40320 | 1 |
| 4 | 40320 | 40320 | 1 |

All ordered runs converged to the canonical state under the stipulated complete, valid, conflict-free sequence. Direct runs can terminate in a completed state yet differ from the canonical correction revision or attempt. Terminal status alone is not equivalence.

## Separate fault tests

| Test | Cases |
|---|---:|
| Missing-event subsets, forward and reverse | 2048 |
| Journal replay cut points | 204 |
| ID and sequence conflict injections | 64 |
| Invalid ordered transitions | 32 |
| Focused assertions | 2584 |

All focused assertions passed in the authoring runtime. Replay cut points are deterministic in-memory reconstruction, not physical storage crash tests. No production liveness, clinical validity or real-world effectiveness follows. Repository CI was not awaited.