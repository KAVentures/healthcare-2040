# Small counterexamples to insufficient protection

## Deduplication does not prevent stale effects

A worker claims revision one. The source advances to revision two. The worker's key for revision one has never been applied. A deduplicating receiver can accept it even though it no longer represents current source state. The stale-effect metric records this event.

## Monotonicity cannot detect an unseen correction

A receiver is still at revision zero. The source advances from one to two, but the receiver has not seen revision two. Revision one is monotone relative to zero and can be accepted by the receiver-only rule. The stronger policy rejects it under the stipulated effect-time authority check.

## Expiry without replacement

A worker's lease expires without another claim. A receiver observing only the earlier fence cannot infer that expiry occurred. A delayed message can apply under the weaker policy. The stronger policy checks modeled time and current lease.

## Final convergence conceals transient errors

A stale completion snapshot can apply and later be replaced by a current open snapshot. The final state is correct but the earlier effect occurred. Real consequences require separate reconciliation. Do not evaluate only the endpoint.

## Conflict after claim

A claim is acquired while the source is unambiguous. A conflict occurs before delivery. Blocking new claims is insufficient to prevent the existing snapshot from applying. The authoritative policy rejects the new effect; earlier effects cannot be undone by this model.

These are reasoning examples and synthetic model behaviors, not empirical descriptions of a particular healthcare implementation.