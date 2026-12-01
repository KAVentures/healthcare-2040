# Constructed results

These are exact counts of fictional configurations, not estimated probabilities, clinical effects, actual outcomes, a validated safety gate or deployment recommendation.

93312 runs and 1679616 periods; 19440 matched robust screens. For each policy the robust screen compares the four latent worlds with current at identical context. The adverse-period diagnostic is evaluated using hidden reference truth offline, not available to the policy.

| Policy | Contexts screened | Preserves both site completion counts in every world | Also strictly increases total completion in every world | Runs with scaled exposure during an adverse reference period |
|---|---:|---:|---:|---:|
| pilot-only | 3888 | 234 | 0 | 0 / 15552 |
| fast | 3888 | 16 | 0 | 4080 / 15552 |
| cautious | 3888 | 241 | 0 | 3420 / 15552 |
| responsive | 3888 | 357 | 0 | 2700 / 15552 |
| delayed | 3888 | 120 | 0 | 3924 / 15552 |

The policy can pass a local positive-report rule and still expand during an adverse reference state when measurement is biased or the world changes. Named checks demonstrate a fast-policy adverse expansion under the optimistic signal pattern; an accurate adverse pattern blocks it in the named comparator. Reports from one site cannot substitute for local pilot reports at another; expired and undelivered reports do not count. A short validity window can block all expansion when every report arrives after expiry. The model also checks an authorization withdrawal, a funding shock requiring retirement, and a drift-responsive retirement. Ring-fencing the assumed rollback cost prevents the model's own incremental account from exhausting funds required for immediate retirement, given its strong assumptions (nonnegative inflows, no other liabilities and fixed known stop costs). It does not ensure actual recovery, continuity, staffing or clinical safety.

All rows are deterministic factorial results; many current-policy worlds have identical outcomes by construction. Do not treat them as independent observations. A site may retire or not start, producing equality with current; weak preservation can therefore be trivial. There is no optimization of medical outcomes, no clinical severity or outcome measurement, no real costs, and no statistical confidence in the evidence gate. The selected traces and full reproducible CLI expose individual transitions and reports. Independent appraisal remains necessary.
