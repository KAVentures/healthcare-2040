# Executed deterministic results

Each architecture evaluates 512 fixture/orientation pairs, 1,658 old-valid new-invalid initial-mask visits and 79,584 matched constraint contexts. They share the same fixtures, so the 159,168 combined context evaluations must not be interpreted as distinct empirical cases.

| Measure | Absolute command | Expected-state guarded |
|---|---:|---:|
| Policy searches | 557,088 | 557,088 |
| Evaluated memo cells | 4,824,477 | 4,961,895 |
| Candidate action visits | 7,750,433 | 8,226,513 |
| Counted ordering assertions | 477,504 | 477,504 |
| Winning policies replayed | 261,204 | 260,595 |
| Replay transition steps | 1,343,756 | 1,343,361 |
| Replay terminal leaves | 506,207 | 505,948 |
| Ambiguous-belief visits in selected witness trees | 11,066 | 354 |
| Query-action visits in selected witness trees | 111 | 352 |
| Direct reference comparisons | 238 | 238 |

Witness-tree visits count observation branches rather than equally likely real outcomes. Selected policies use deterministic search ordering; counts of queries or ambiguous branches are not minimum query counts, probabilities or measures of clinical workload.

## Feasibility by comparator

| Mode | Absolute command | Expected-state guarded |
|---|---:|---:|
| Nominal | 45,075 | 45,075 |
| StutterExact | 39,798 | 39,798 |
| PartialExact | 34,512 | 34,512 |
| PartialCoarse | 34,512 | 34,264 |
| PartialQuery | 34,512 | 34,288 |
| ExtendedQuery | 39,283 | 39,271 |
| OverlapQuery | 33,512 | 33,387 |

## Matched losses and gains

| Comparison | Absolute command | Expected-state guarded |
|---|---:|---:|
| Stutter eliminates nominal feasibility | 5,277 | 5,277 |
| Partial effects eliminate stutter feasibility | 5,286 | 5,286 |
| Coarse observation eliminates exact feasibility | 0 | 248 |
| Exact query option restores coarse feasibility | 0 | 24 |
| Extra slot restores query-enabled feasibility | 4,771 | 4,983 |
| Union demand eliminates query-enabled feasibility | 1,000 | 901 |

Example partial-effect loss: seed 0, initial mask 8, slack 1, shock 0, arity 2. Nominal and StutterExact succeed but PartialExact does not. This shows why an all-or-nothing or stutter-only interruption model can overstate robust feasibility under partial effects.

Example guarded ambiguity loss: seed 7, initial mask 12, slack 2, shock 0, arity 2. PartialExact is feasible but PartialCoarse and PartialQuery are not within three slots; ExtendedQuery is feasible. Example guarded query rescue: seed 10, initial mask 10, slack 2, shock 0, arity 2. PartialExact and PartialQuery are feasible but PartialCoarse is not. Full fixture fields, locks, prohibitions, orientation and selected winning trees are in guarded-summary.json. These examples concern abstract digital masks, not patient care.

In the absolute-command fixture bank the coarse and exact optimal feasibility indicators agree; this is a finite negative finding, not a general equality theorem. In the guarded comparison query restores only 24 of the 248 ambiguity-loss contexts within the base horizon. Neither an exact query nor extra time resolves all constraint failures.

Combined accounting: 1,114,176 policy searches; 9,786,372 memo cell evaluations; 15,976,946 candidate action visits; 955,008 counted ordering assertions; 521,799 positive witness replays; 2,687,117 replay transition steps; 1,012,155 replay leaves; 476 direct reference comparisons. The two architectures reuse inputs and several identical comparator semantics. Counts are computational scope, not independent evidence of incidence, clinical efficacy or actual implementation durations.
