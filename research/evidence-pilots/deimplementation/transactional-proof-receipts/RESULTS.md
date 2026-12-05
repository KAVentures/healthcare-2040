# Completed real database experiments

The exact committed Python sources were checked against Git blob hashes of the files executed locally. The primary experiment was rerun after the anchor and event-size hardening. Python 3.13.5, SQLite 3.46.1, DELETE journal, synchronous FULL. No WAL results are claimed.

| Primary experiment | Completed |
|---|---:|
| Synthetic designs | 4 |
| Valid root and full-cut proofs | 8 |
| Noncanonical request rejections | 28 |
| Work-limit boundary checks | 16 |
| Abrupt process exits and recovered proof states | 20 |
| Exactly-once retry checks | 20 |
| Integrity checks after retry | 20 |
| Conflicting operation id rejections | 4 |
| Stale epoch rejections | 4 |
| Historical receipt and successor history checks | 8 |
| Invalid rollback/fork-anchor checks | 8 |
| Missing receipt rejections | 4 |
| Competing identical-request process cases | 4 |

The separate history probe used two designs and four selected five-event patterns: all publications, alternating patterns 5 and 21, and all fences. The original exhaustive 128-history attempt exceeded the execution limit and is excluded; the completed bounded experiment is reported below.

| History and backup experiment | Completed |
|---|---:|
| Selected complete histories | 8 |
| Primary history events | 40 |
| Anchored prefix continuation checks | 48 |
| Older backup verified at its own anchor | 8 |
| Restored backup read rejections | 8 |
| Restored backup publication rejections | 8 |
| Restored backup fence rejections | 8 |
| Alternative history read rejections | 8 |
| Alternative history publication rejections | 8 |
| Alternative history fence rejections | 8 |
| Historical receipt replays | 20 |
| Integrity checks | 8 |
| Malformed anchor rejections | 12 |
| Mutated journal/materialized state rejections | 12 |

All completed assertions passed. The history probe also checked no state change after rejected writes and historical retries. These are counts of deterministic test cases and correlated observations, not estimates of clinical or storage failure probabilities. The full primary model, history probe and compact JSON summaries are committed. The larger timed-out sweep is not represented as a pass. Neither experiment tested real patients, actual network failures, power loss, malicious administrators or concurrent anchor updates. Independent scientific review, deployment-specific security and clinical validation remain pending.
