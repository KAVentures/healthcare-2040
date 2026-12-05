# Executed deterministic results

## A. Versioned digital workflow graphs

| Measure | Count |
|---|---:|
| Configuration graphs | 128 |
| Reachable state visits | 4,098,837 |
| Enabled transition visits | 21,162,901 |
| Counted assertions | 29,362,343 |

Grid: eight architectures × two attempt bounds × two settings each for reauthorization, contract revision and receipt loss. Request drop is enabled throughout. All state graphs were explored to exhaustion. Predicate witnesses were replayed.

Full stress: two attempts, reauthorization, revision and receipt loss enabled.

| Architecture | States | Stale effect | Wrong version | Duplicate | Wrong receipt | Invalid current | False closure |
|---|---:|---:|---:|---:|---:|---:|---:|
| Snapshot | 901,308 | 532,076 | 304,344 | 361,492 | 0 | 321,244 | 45,712 |
| CurrentAuthority | 853,776 | 484,544 | 287,984 | 342,112 | 0 | 308,808 | 45,712 |
| VersionFence | 249,144 | 0 | 0 | 87,248 | 0 | 75,620 | 0 |
| EpochKey | 161,896 | 0 | 0 | 0 | 0 | 50,220 | 0 |
| StableStepKey | 152,128 | 0 | 0 | 0 | 77,040 | 50,532 | 13,488 |
| GenerationKey | 161,896 | 0 | 0 | 0 | 0 | 50,220 | 0 |
| GenerationGuard | 75,192 | 0 | 0 | 0 | 0 | 11,424 | 0 |
| GenerationGuardClosure | 71,060 | 0 | 0 | 0 | 0 | 11,424 | 0 |

Counts represent reachable states, not distinct incidents, probabilities or empirical risks. Different architectures have different state spaces. In the last two architectures the historical broken-effect predicate is absent, but direct contract revision can still invalidate the current active state. EpochKey and GenerationKey are identical under the enforced fence and should not be counted as separate evidence of the identity principle.

## B. Contract migration kernel

| Measure | Count |
|---|---:|
| Ordered old/new graph pairs | 4,096 |
| Old-closed initial state visits | 32,512 |
| Initially invalid under new contract | 7,728 |
| Locked/forbidden configurations for initially invalid states | 123,648 |
| Removal-only feasible | 54,670 |
| Addition-only feasible | 54,670 |
| At least one monotone joint-contract endpoint | 85,309 |
| Atomic new-contract endpoint feasible | 86,364 |
| Atomic endpoint feasible but neither monotone comparator feasible | 1,055 |
| No valid atomic endpoint respecting locks and prohibitions | 37,284 |
| Direct candidate mask visits for extrema | 520,192 |
| Direct endpoint candidate visits | 1,978,368 |

Each graph uses a common fixed topological order. The immutable configurations include every subset of active locked vertices and every subset of inactive forbidden vertices for each initially invalid state. Both monotone comparisons can hold simultaneously. The atomic endpoint count is a relaxation, not the number of verified executable migrations. The direct enumeration checked the greatest subset, least superset and joint-contract extrema for 32,512 state visits each, and checked the endpoint condition over 123,648 configurations.

## Scope

All executed assertions passed. The two calculations answer different questions; their counts should not be pooled as patient samples or treated as a comparative risk estimate. No new empirical clinical claims are made. Independent mathematical, technical and clinical appraisal remains pending.
