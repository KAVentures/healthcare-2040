# Fail-closed transfer event ledger

## Research state machine

A single abstract obligation starts at its origin, with attempt zero. Acceptance creates the next attempt number and sets a destination. Departure assigns the transport owner. Arrival requires the current destination and assigns receiver ownership. Cancellation is valid only before departure. Interruption preserves transport ownership in an explicit reconciliation state. Reconciliation requires a positive evidence flag to return to origin. Completion requires an evidence flag and a valid current location.

| Current state | Event | Required condition | Result |
|---|---|---|---|
| origin | accept | next attempt, valid destination | accepted |
| accepted | depart | current attempt | transit |
| accepted | cancel | current attempt | origin |
| transit | arrive | current attempt and destination | receiver |
| transit | interrupt | current attempt | reconciliation |
| reconciliation | reconcile | current attempt and evidence | origin |
| origin | complete | current attempt, evidence, no destination | completed |
| receiver | complete | current attempt, matching destination, evidence | completed |

Other transitions are rejected without changing the state. Completion is terminal in this prototype; correction or reopening requires a separate explicit workflow, not implemented here.

## Replay semantics

Each event has a stable event identity. The first occurrence records a signature consisting of type, attempt, destination and evidence flag. Exact replay returns duplicate without applying the transition again. Reusing an identifier with changed fields returns conflict. A rejected event is remembered and must not silently become valid through replay. A trusted reconciliation process must issue a new event identity after evidence and prerequisites are confirmed.

Out-of-order events are fail-closed, not buffered or automatically reordered. The prototype does not implement distributed consensus, trusted clocks, signature authentication, transactional persistence, access control, delivery guarantees, or a retry queue. In particular, evidence=true is only a fictional input, not a verified clinical document. A durable real system requires authenticated evidence, atomic durable state updates, authorized actors, conflict resolution, audit history and tested recovery from partial writes.

## Exhaustive permutation exercise

Three small event sets encode a nominal transfer with conflicting messages, an interruption/reconciliation/alternate route, and a cancellation with a stale completion. Enumerate every ordering of each set. After each unique event inject an exact replay and a conflicting message using the same identity. Check state and ownership invariants after every application. At most one completion can occur.

Permutations are adversarial delivery orders, not independent patients or estimates of message-loss frequency. Rejected valid-in-another-order messages are intentionally not recovered automatically. This exercise examines preservation of state invariants, not liveness, clinical correctness or production availability.
