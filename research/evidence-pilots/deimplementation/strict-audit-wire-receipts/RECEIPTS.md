# Idempotent publication and ambiguous acknowledgments

The state machine models one immutable design, an ownership epoch, monotonically increasing state sequence, authoritative head certificate, and a map from operation id to committed request and proof. The initial head is a validated revision-zero proof. An operation id is scoped to this design/store, not globally unique. The model holds full strings for identity comparison rather than digests.

## Transition

1. Parse the bounded canonical request and verify its proposed certificate using the trusted design and work limit.
2. Verify the current authoritative head, then look up the operation id.
3. If an existing receipt matches the entire canonical request, independently verify its historical proof and return historical-commit with that historical revision. Do not claim it is the current head. If the operation id exists with different canonical content, reject.
4. Otherwise compare expected epoch and revision to the authoritative state. Reject a stale ticket.
5. Reject a successor that widens the interval. Require the exact next proof revision. Construct a new state in isolation, including the proof and its receipt.
6. Atomically replace the complete state. The model simulates acknowledgment loss immediately before and immediately after this replacement.

If acknowledgment is lost before commit, the prior state remains visible; retrying the same request can perform the operation. If acknowledgment is lost after commit, the new state is visible; retrying the same request returns a historical receipt without applying another transition. If other writers have since advanced the head, the historical receipt still identifies the earlier successful operation but cannot be used to claim current assurance. A changed request under the same id is not a retry. The proof checker can also fail on replay, in which case the caller receives no successful result.

## Atomicity and linearization

Under the stipulated single atomic replacement, every committed operation has exactly one receipt and the matching head at the instant of commit. A precommit interruption changes neither. An after-commit interruption changes both but loses acknowledgment. An ownership fence increments epoch and state sequence, invalidating earlier tickets for new operations. Existing historical receipts do not authorize a new write. The state transition returns a new map and does not mutate the supplied map during commit. The model's caller must install the returned state atomically; it does not supply a concurrent or durable implementation.

In a real store, the receipt, immutable proof body, head compare-and-swap and sequence increment must be in the same transaction. The state read, ticket check, idempotency lookup, and commit must be linearized under a suitable isolation/locking contract. Two calls concurrently operating on a copied state could otherwise both claim success. The prior SQLite research tests proof-body transactions, but this extension does not integrate receipt storage into SQLite or rerun actual database crash tests.

## Operational response

A timeout, disconnected client or unknown commit outcome is not evidence that the operation failed or succeeded. Reconcile against the authoritative committed receipt and current head using the identical request id and identity. Do not retry with a changed payload or create a new logical operation automatically. Keep clinical escalation and individual follow-up independent of receipt state. Explicitly record historical versus current status. Retention and deletion policy must preserve retry semantics; this model never deletes receipts.
