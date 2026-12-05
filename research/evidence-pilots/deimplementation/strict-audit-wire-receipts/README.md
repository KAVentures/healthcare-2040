# Strict audit proof interchange and idempotent publication receipts

5 December 2026. Research-only continuation of [integrated SQLite publication](../verified-sqlite-publication/README.md), [replayable proof cuts](../replayable-audit-checkpoints/README.md), and [compute-limited projections](../budgeted-outer-projection/README.md). Contributes to #18, #20, #25 and #7.

The prior experiments bound proofs to insertion-order JSON and modeled retries as stale writes. This extension defines a restricted canonical wire format, a work-metered exact proof checker, and an atomic-state publication model that distinguishes an acknowledged commit, an ambiguous acknowledgement, and a historical idempotent receipt. It includes a minimal independently supplied rollback anchor. JSON interoperability and canonicalization are established topics.[^hc-e620][^hc-e621] The wire format here is deliberately restricted and is not a claim of full JCS compliance.

- [Wire contract](WIRE.md)
- [Resource-bounded mathematical verification](VERIFICATION.md)
- [Publication receipts and state machine](RECEIPTS.md)
- [Rollback and threat boundaries](THREATS.md)
- [Clinical implementation and safety](IMPLEMENTATION.md)
- [Validation protocol](VALIDATION.md)
- [Executed results](RESULTS.md)
- [Full-history replay and anchor experiments](HISTORY.md), [model](history.mjs) and [summary](history-summary.json)
- [Reproduction](REPRODUCE.md)
- [Executable model](model.mjs) and [summary](summary.json)

All designs and proof records are fictional. Atomic replacement is stipulated in the in-memory model, not demonstrated on a real durable store. No patient data, actual clinical gates, clinical-effect estimate or deployment authorization.

## References

[^hc-e620]: Bray T (ed). The JavaScript Object Notation (JSON) Data Interchange Format. RFC 8259, December 2017. https://www.rfc-editor.org/rfc/rfc8259. [E620](../../../../evidence/SOURCES.md#e620).

[^hc-e621]: Rundgren A, Jordan B, Erdtman S. JSON Canonicalization Scheme (JCS). RFC 8785, June 2020. https://www.rfc-editor.org/rfc/rfc8785. [E621](../../../../evidence/SOURCES.md#e621).
