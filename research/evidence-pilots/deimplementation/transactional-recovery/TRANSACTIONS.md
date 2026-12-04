# Abstract atomic commit

A store consists of an input journal, obligation projections, outbox records, conflict records and a monotonically increasing global version. An input event identifies the obligation, event ID, sequence, type, abstract proof and correction reference. The modeled transition receives an expected version. A mismatch returns stale without changing the store. A matching version permits a copy-on-write transaction.

The entire transaction is represented by a pure function returning either the original store or a new store. Its atomic change includes the input journal, identity indexes, contiguous projection and any derived notification. A simulated failure before commit returns the original store; a simulated failure after commit returns the changed store with an ambiguous result. Retrying the same event preserves projection and notification identity, although journal receipt history and global version can grow.

## State model

The simplified obligation begins new, opens, completes with abstract evidence, and can reopen with an explicit reference to the current completion. A reopening increments revision and clears the current completion identity. Completion count equals revision plus one exactly when currently complete. The model omits the detailed transfer ownership transitions from the earlier package to isolate transaction behavior.

Each obligation has independent event ID and sequence scopes. A future sequence is buffered; a contiguous sequence is applied in order. A conflict or invalid next transition freezes the affected projection. The original conflicting receipt is preserved in the journal and conflict list. Other obligations remain independent.

## Invariants

For each obligation, every sequence below the next expected sequence exists. Every applied completion or reopening has exactly one associated outbox key. Every outbox key refers to an applied event of the correct obligation, sequence and type. Current completion identity exists exactly when phase is complete. A retry cannot create a second logical outbox record.

These invariants are statements about the model. Copy-on-write in JavaScript does not establish physical persistence, database isolation, crash safety or distributed transaction guarantees. The global version is an assumed atomic comparison-and-swap boundary, not a real concurrency mechanism.