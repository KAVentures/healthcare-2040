# Integrated verified SQLite publication of synthetic audit proofs

5 December 2026. Research-only continuation of [replayable audit checkpoints](../replayable-audit-checkpoints/README.md) and [budgeted projections](../budgeted-outer-projection/README.md). Contributes to #18, #20, #25 and #7.

The prior study separated proof verification from a dummy-body SQLite transaction probe. This study implements a second-language exact rational proof-cut checker and connects it to actual SQLite transactions. It exercises subprocess interruptions, concurrent publication attempts, stale tickets, reader snapshots and malformed mathematical proof bodies in disposable local databases.

- [Mathematical verification](VERIFIER.md)
- [Transaction and failure model](TRANSACTIONS.md)
- [Executed results](RESULTS.md)
- [Version-specific WAL risk](VERSION-RISK.md)
- [Implementation and safety boundaries](IMPLEMENTATION.md)
- [Independent evaluation plan](VALIDATION.md)
- [Cross-language regression corpus](EXCHANGE.md), [JavaScript generator](exchange.mjs), [Python checker](check_exchange.py), [summary](exchange-summary.json)
- [Reproduction](REPRODUCE.md)
- [Python prototype](probe.py) and [completed summary](summary.json)

SQLite documents its transaction and WAL behavior, including a known WAL-reset defect in versions covering the local test version.[^hc-e618][^hc-e619] Passing the bounded experiment is not evidence that the defect is absent. This prototype is not a production storage adapter, a security implementation, a clinical-effect study or clinical deployment authorization. All proof inputs are invented.

## References

[^hc-e618]: SQLite. Transaction. https://www.sqlite.org/lang_transaction.html. [E618](../../../../evidence/SOURCES.md#e618).
[^hc-e619]: SQLite. Write-Ahead Logging, including section 11 (WAL-reset bug). https://www.sqlite.org/wal.html. [E619](../../../../evidence/SOURCES.md#e619).
