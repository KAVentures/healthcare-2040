# Full-history reconciliation against an independently retained exact prefix

The main wire/receipt model rejects an earlier sequence or epoch and detects conflicting content at the same sequence. It cannot establish continuity at a higher sequence. This extension models a stronger, deliberately non-scalable alternative: replay every committed transition from trusted genesis, compare every event of the independently retained historical prefix, and recompute the current materialized state including every receipt.

## Exact event contract

Each journal event is either a successful new publication carrying its exact canonical request, or an ownership fence. Failed, stale, duplicate, historical-receipt and ambiguous precommit attempts are not committed events. A successful publication is recorded exactly once even if the client loses acknowledgment. The replay adapter must return a new committed state for a publication; historical-commit is not a new event. For each event, require state sequence to advance by one. The verifier reconstructs the state from genesis and checks equality of the entire final materialized snapshot, not only its head or sequence. Receipt map entries are sorted by identifier before canonical serialization.

The trusted anchor contains an exact list of prior committed event strings and the corresponding full snapshot. Reject any shorter history or nonmatching prefix. At the anchored boundary, compare the recomputed snapshot with the independently retained snapshot. A longer history is accepted only if every transition after the prefix is valid and the claimed state equals the replay result. This detects a fork before or at the anchor even when the fork is longer. It cannot detect two valid alternative continuations after the latest trusted anchor; an independent serialization authority or stronger distributed protocol is still needed. The anchor must be independently trustworthy and retained; if the same adversary can modify genesis and anchor, replay cannot establish provenance.

## Abstract adapter boundary

The checker accepts an adapter defining init, submit and fence. The executed experiment uses a separate **toy interval** adapter: the exact maximum is fixed by construction; any interval containing it and satisfying successor monotonicity is allowed. This is a test of journal continuity, receipt preservation and replay semantics, not an additional implementation of the clinical finite-population confidence region. The adapter in a real integration must independently verify every actual mathematical certificate, enforce schema, ownership, revision and complete request identity, and use an atomic persistence implementation. No integration with the version-2 proof checker or a real SQLite receipt table was executed in this extension.

## Verification

Twelve stipulated maxima crossed with all 64 six-event publication/fence patterns produce 768 complete histories. For each one, anchor at every prefix length, then verify the entire continuation. Reject every earlier prefix against the full final anchor. Mutate the claimed state sequence, epoch, head or design (skip no-op mutations); delete a committed receipt; append a duplicate publication event; replace the history by a different valid branch beginning with the opposite first event; and exceed the event or character budgets. All assertions passed.

| Check | Count |
|---|---:|
| Complete histories | 768 |
| Anchored prefix continuations | 5376 |
| Event replays (repeated work, not independent trials) | 52992 |
| Rollbacks rejected | 4608 |
| Claimed-state mutations rejected | 3060 |
| Receipt omissions rejected | 756 |
| Anchored forks rejected | 768 |
| Duplicate committed events rejected | 756 |
| Event/character-limit failures rejected | 1536 |

## Wire edge hardening

The main prototype's ASCII predicate was tightened to reject any nonprintable code unit anywhere, including terminal line breaks. Schema-key equality now compares sorted key arrays by length and element, rather than joining them with a delimiter that can collide with a property name. The separate executed boundary test exercised 1033 ASCII/control/Unicode checks and 19 schema-field checks, including the delimiter collision. These checks exercise the hardened predicates; the entire original main-model grid was executed before this narrow patch and was not rerun afterward.

## Cost and security limitations

The verifier stores the exact journal and the full anchor, replays all events, and serializes the full receipt map. It is intentionally not a production-scale append-only log. The character/event limits do not bound all CPU or memory use, especially within the adapter or snapshot serialization. A digest or Merkle commitment could reduce the retained data only with a precisely specified authenticated encoding and independently validated proof of inclusion/consistency. No cryptographic construction is implemented here. No actual durable writes, authenticated writers, concurrent execution, receipt retention, process crash or database power failure is tested. The Node filesystem wrapper was not independently executed; the model functions were run in the authoring runtime.

Clinical reporting must distinguish verified current state, historical receipt and unavailable state. Mathematical and history verification do not establish clinical benefit, reference truth, patient-level completion or deployment authorization. Keep human follow-up, urgent escalation, accessibility and ordinary-care protection independent of the audit. No patient data.
