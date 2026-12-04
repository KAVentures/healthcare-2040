# Finite interleaving state model

## Source and receiver

The source has a nonnegative revision r, with phase r mod 2. Revision zero is an open administrative obligation. Before the operation schedule, one source update produces revision one. Subsequent corrections increase revision by one. The receiver has its own revision and phase, initially zero. This parity is a toy representation of completion and reopening, not clinical semantics.

The source maintains a monotonically increasing claim fence, current lease and conflict flag. A claim captures source revision, phase, fence, worker and lease expiry. Each worker retains its most recent successful claim snapshot. The receiver retains observed notification keys and its maximum observed fence.

## Atomic operations

Claim succeeds only when no unexpired lease exists and no conflict is present. It assigns a new fence. A correction changes the source revision without changing the existing lease. Delivery may occur later using the worker's old snapshot. An acknowledgement may be unknown after an effect. A repeat uses the same snapshot if no later claim replaced it.

There is no actual clock, parallel execution, database, network, durable journal, or external effect. The day index is derived deterministically from the interleaving position. Each operation is atomic in the model. A lease is current only if worker and fence match and modeled day is strictly before expiry.

## Invariants

Source and receiver revisions cannot be negative. Receiver cannot refer to a revision not yet created. Phase is consistent with the modeled revision. Current lease fence equals the source's fence. Acknowledgements cannot exceed the loose modeled accounting bound. The experiment additionally verifies absence of regression under the monotone policy and absence of stale or expired effects under the authoritative policy.

These invariants are not formal verification of a production system. The model omits real lock acquisition, clock uncertainty, partition behavior, actor authentication, persistent deduplication, multiple simultaneous obligations and actual clinical effects.