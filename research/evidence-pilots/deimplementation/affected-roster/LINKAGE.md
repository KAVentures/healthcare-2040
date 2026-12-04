# Record linkage and uncertainty contract

The two lists must represent the same original eligible obligation definition, time window and service boundary. A patient may have multiple distinct obligations, while one obligation may create several messages. Deduplicate within each source before cross-source reconciliation. Linkage is not merely matching patient names or identifiers.

## Proposed local review

Freeze source snapshots and versioned linkage rules. Preserve verified matches, verified nonmatches and unresolved candidate links. Independently review conflicting identities, repeated referrals, repeated laboratory orders, multiple episodes, changed indications and amendments. Record explicit evidence and current clinical responsibility. Avoid storing identifying information in the public research repository.

A verified true affected entry is a premise of the mathematical model. Unverified candidates, false positives, split or merged records and incorrect within-list deduplication are not handled by adjusting overlap alone. Establish a separate adjudication process and preserve unresolved candidates; if true-positive counts are uncertain, the present model is insufficient.

The interval for m is an externally supplied deterministic bound. Pairwise candidate links may not all be simultaneously feasible, and a simple count interval can contain impossible matches. The resulting bounds can be conservative relative to a full matching graph. A real system may need one-to-one matching constraints and independent manual review. Do not use a model-predicted link to automatically merge actual clinical records.

For off-list probability auditing, the frame must be independently fixed; a variable overlap count cannot simply be substituted into the sampling denominator.