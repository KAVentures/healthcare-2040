# Replayable proof cuts and interruption-safe audit publication

5 December 2026. Research-only continuation of [budget-limited outer projections](../budgeted-outer-projection/README.md) and [multistratum projections](../multistratum-robust-projection/README.md). Contributes to #18, #20, #25 and #7.

The previous algorithm produced a conservative upper bound from an in-memory search frontier. This study adds a complete proof cut and a separate verifier capable of checking that every feasible branch is represented. It also models atomic checkpoint publication and recovery, stale-writer fencing and malformed proof rejection. Branch-and-bound and transactional persistence are established methods; the prototype specializes their concepts to the earlier synthetic audit model.[^hc-e615][^hc-e616][^hc-e617]

- [Problem, proof and verifier](PROOF.md)
- [Exact arithmetic and identity](IDENTITY.md)
- [Publication and recovery model](TRANSACTIONS.md)
- [Fault and threat boundaries](FAILURES.md)
- [Results](RESULTS.md)
- [Implementation contract](IMPLEMENTATION.md)
- [Clinical safeguards and independent validation](VALIDATION.md)
- [Audience guidance](AUDIENCES.md)
- [Reproduction and data dictionary](REPRODUCE.md)
- [Separate real SQLite process-exit probe](SQLITE-PROBE.md), [Python script](sqlite_probe.py) and [probe results](sqlite-probe-summary.json)
- [Executable model](model.mjs) and [summary](summary.json)

The study uses fictional rosters and a simulated in-memory store with stipulated atomic pointer updates. The proof-cut model itself is not a tested durable database, security implementation or clinical-effect study. A separate local SQLite probe tests synthetic body/head transactions under abrupt process exits, not integration with the mathematical checker or power-loss durability. No patient data, actual medical thresholds or deployment authorization.

## References

[^hc-e615]: Lawler EL, Wood DE. Branch-and-Bound Methods: A Survey. Operations Research. 1966;14(4):699–719. https://doi.org/10.1287/opre.14.4.699. [E615](../../../../evidence/SOURCES.md#e615).

[^hc-e616]: SQLite. Atomic Commit In SQLite. https://www.sqlite.org/atomiccommit.html. [E616](../../../../evidence/SOURCES.md#e616).

[^hc-e617]: SQLite. Isolation In SQLite. https://www.sqlite.org/isolation.html. [E617](../../../../evidence/SOURCES.md#e617).
