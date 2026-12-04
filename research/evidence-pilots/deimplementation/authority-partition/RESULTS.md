# Reproducible fictional results

All contexts are deterministic, invented and unweighted. The experiment crosses ten channel profiles, four request times, four read delays, four reply delays, five use delays, eleven correction options, four invalidation delays, three repair delays and three TTLs. No-correction contexts retain only one invalidation/repair setting because those delays are irrelevant. Other repeated numerical traces can remain.

| Metric | Count |
|---|---:|
| Matched timing contexts | 1,161,600 |
| Seven-policy evaluations | 8,131,200 |
| Source current at use | 378,960 |
| Source obsolete at use | 782,640 |
| Unavailable remote checks | 448,305 |
| Obsolete-at-use with successful earlier revision-one check | 159,768 |
| Indistinguishable corrected/no-correction observation pairs | 61,239 |

| Policy | Fresh accepted | Fresh blocked | Stale accepted | Stale blocked |
|---|---:|---:|---:|---:|
| blind | 378960 | 0 | 782640 | 0 |
| local | 378960 | 0 | 156036 | 626604 |
| ttl | 108760 | 270200 | 31284 | 751356 |
| remote | 237087 | 141873 | 61239 | 721401 |
| remote-ttl | 73891 | 305069 | 11663 | 770977 |
| atomic-reference | 258477 | 120483 | 0 | 782640 |
| advisory | 0 | 378960 | 0 | 782640 |

| Policy | Total stale exposure units | Contexts with exposure | Valid-at-use later stale | Residual stale at cutoff |
|---|---:|---:|---:|---:|
| blind | 10538757 | 1000212 | 217572 | 416220 |
| local | 1642389 | 373608 | 217572 | 0 |
| ttl | 429909 | 96307 | 65023 | 0 |
| remote | 974127 | 206991 | 145752 | 0 |
| remote-ttl | 294253 | 58416 | 46753 | 0 |
| atomic-reference | 614025 | 154194 | 154194 | 0 |
| advisory | 0 | 0 | 0 | 0 |

## Partition breakdown

| Profile | Contexts | Fresh at use | Remote stale accepted | Remote fresh blocked | Atomic-reference fresh blocked |
|---|---:|---:|---:|---:|---:|
| none | 116160 | 37896 | 4971 | 0 | 0 |
| all-early | 116160 | 37896 | 2340 | 19656 | 7248 |
| all-middle | 116160 | 37896 | 2256 | 28209 | 18351 |
| all-late | 116160 | 37896 | 5916 | 12612 | 19335 |
| read-only | 116160 | 37896 | 1293 | 28932 | 22692 |
| reply-only | 116160 | 37896 | 1560 | 27471 | 22692 |
| invalidation-only | 116160 | 37896 | 8910 | 0 | 0 |
| repair-only | 116160 | 37896 | 8499 | 0 | 0 |
| source-check | 116160 | 37896 | 1467 | 24993 | 30165 |
| revocation-repair | 116160 | 37896 | 24027 | 0 | 0 |

## TTL trade-offs

| Age limit | Contexts | TTL stale accepted | TTL fresh blocked | Remote+TTL stale accepted | Remote+TTL fresh blocked |
|---|---:|---:|---:|---:|---:|
| 2 | 387200 | 198 | 121840 | 108 | 122288 |
| 5 | 387200 | 4534 | 102160 | 1859 | 107882 |
| 10 | 387200 | 26552 | 46200 | 9696 | 74899 |

The atomic reference has zero stale-at-use acceptance by its stipulated predicate, not because actual independent systems have been shown to enforce it. It can still have later stale exposure after a subsequent correction. Advisory-only applies no status; this does not establish availability of human review or clinical safety. Final exposure and fresh blocking are separate outcomes, not a compensatory clinical score.

The remote policy's stale acceptance count exactly equals the modeled indistinguishable pair count. This follows from the model's observation rule; it does not estimate a real failure probability. TTLs and all time units are fictional.

The authoring runtime also executed 67,200 direct tick-by-tick versus interval comparisons, 516 small indistinguishability cases and 269,836 focused assertions. Repository CI was not awaited. No patient data, actual clinical outcome or clinical authorization.