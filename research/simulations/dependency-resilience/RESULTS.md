# Synthetic continuity results

12 principal cases and 972 Cartesian sensitivity configurations across five architectures. Each run evaluates 256 binary states; 5120 selected state records are exported for transparent reconstruction. No empirical inputs.

| Architecture (base assumptions) | Expected assigned out of 100 | Probability of full assignment | Probability of shortfall >20% |
|---|---:|---:|---:|
| single | 83.21 | 83.21% | 16.79% |
| two_shared | 87.12 | 83.21% | 11.91% |
| two_separate | 89.13 | 83.21% | 9.39% |
| local_cache | 94.16 | 90.32% | 9.39% |
| hybrid_manual | 97.90 | 90.61% | 0.56% |

A second provider can improve availability under its assumed dependency structure, but cannot eliminate a failure of a shared prerequisite. Compare the identity_failure, records_failure and network_failure scenarios. The independent fallback rows only improve these cases because their ability to operate without those prerequisites was explicitly stipulated. They do not prove that cached data, identity or manual workflows are actually available.

A partial fallback may reduce the expected shortfall without ensuring complete service. Demand pressure changes the adequacy of fixed backup capacity. The grid is a sensitivity set, not a distribution over real settings. Compare expected shortfall and tail metrics with actual service restoration, clinical outcomes and security controls before making procurement decisions.
