# Matched comparison policies

| Policy | Deduplication | Receiver monotonicity | Current source and lease check |
|---|---|---|---|
| blind | No | No | No |
| dedup | Yes | No | No |
| monotone | Yes | Revision and observed fence | No |
| authoritative | Yes | Revision and observed fence | Atomic idealized check |

All policies receive the same operation schedule and parameter setting. The blind policy is intentionally inadmissible for high-risk actions. The dedup policy isolates idempotency from revision integrity. The monotone policy illustrates what a receiver can enforce based on previously observed state. The authoritative policy is a stronger hypothetical reference contract and not a production-ready solution.

Deduplication is checked before the other restrictions in the model: a repeated previously applied key produces no new effect even if it is now stale. This is a suppressed attempt, not a stale effect. An unseen stale snapshot can still apply under the weaker policies. A conflict blocks new claims in all policies; only the authoritative policy also checks it at the moment of effect.

The final fresh reconciliation is performed only for conflict-free schedules. It assumes the source can issue a current snapshot after all operations, and is not a realistic outage recovery guarantee. Results after reconciliation must be interpreted together with preceding stale and expired effects.