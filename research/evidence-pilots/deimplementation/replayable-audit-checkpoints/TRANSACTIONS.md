# Simulated atomic publication and recovery

Transactional storage is intended to expose consistent committed state despite certain crashes; actual guarantees depend on the storage engine, configuration and failure assumptions.[^hc-e616][^hc-e617] The research model makes atomicity explicit as an assumption, not a property established by JavaScript Map.

## State

The simulated store contains an immutable design identity, monotone ownership epoch, current head record identifier, unique staged record identifiers, and record bodies. A writer captures a ticket (epoch,head), constructs a complete next certificate and stages its serialized body under a new identifier. Staging does not change the visible head. Publication validates the current and proposed proof against the trusted design, requires exactly next revision, nondecreasing lower and nonincreasing upper, and atomically compares the writer's ticket against the current epoch and head. Only a successful comparison can update the head.

A reader obtains the authoritative head and validates its certificate. It never selects the newest staged object by timestamp, highest revision or optimistic score. An absent, corrupted or incompatible head yields unavailable rather than a passing claim. Staged data may be orphaned after failure; it is not automatically visible. The prototype does not implement reclamation, reader pins or a real transaction manager.

## Crash and concurrency cases

| Point | Expected visible state |
|---|---|
| Before staging | Previous committed proof |
| After staging, before publication | Previous committed proof |
| After atomic head update | New committed proof |
| Torn or missing uncommitted body | Previous committed proof; publication refused |
| Epoch changes before publication | Previous committed proof; stale writer refused |
| Another writer publishes first | Winning proof; stale ticket refused |
| Duplicate delivery of same publication | Winning proof; duplicate refused |
| Authoritative head body missing or corrupt | Unavailable; no automatic reassuring fallback |
| Trusted reference changes | Old proof unavailable under new design |

The table stipulates atomic pointer update and read consistency. It does not simulate write reordering, disk cache loss, WAL tearing, power failure, process isolation, SQL transaction semantics or an actual distributed service. A head can be lost in the modeled corruption cases; the system refuses assurance, not silently rolls back to a possibly stale result. Real durability requires a validated storage implementation, backups, verified recovery and independently tested fault handling.

## Monotonicity and ownership

Epoch fencing blocks an old owner even if the head has not advanced. Head comparison blocks concurrent writers using an old snapshot. Revision numbers prevent accepting a proof with the wrong successor revision; they alone do not authenticate a writer. Monotonic interval checks prevent replacing a sound result with a worse interval for the identical design. All these conditions must be checked and committed within one real transaction or equivalent linearizable operation.

A separately validated old proof may still bound the old design, but it cannot automatically represent a changed endpoint, reference or roster. Clinical ownership and urgent escalation continue when the computation is unavailable.

## References

[^hc-e615]: Lawler EL, Wood DE. Branch-and-Bound Methods: A Survey. Operations Research. 1966;14(4):699–719. https://doi.org/10.1287/opre.14.4.699. [E615](../../../../evidence/SOURCES.md#e615).

[^hc-e616]: SQLite. Atomic Commit In SQLite. https://www.sqlite.org/atomiccommit.html. [E616](../../../../evidence/SOURCES.md#e616).

[^hc-e617]: SQLite. Isolation In SQLite. https://www.sqlite.org/isolation.html. [E617](../../../../evidence/SOURCES.md#e617).
