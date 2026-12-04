# Transactional recovery and downstream reconciliation

4 December 2026. Research-only continuation of [causal replay](../causal-replay/README.md). The preceding prototype assumed a retained journal and omitted downstream action delivery. This package introduces an abstract atomic transaction, obligation-scoped sequencing, stale-writer rejection, an atomic notification outbox, ambiguous acknowledgement retries and an explicitly idempotent downstream comparator.

The model is deliberately not a physical database or clinical action executor. Its notifications are administrative reconciliation signals, not authorization for treatment, transfer or patient communication. FHIR Provenance discusses provenance integrity in the context of RESTful operations; that informs the proposed design review, not a claim of standards compliance.[^hc-e599]

- [State and transaction contract](TRANSACTIONS.md)
- [Concurrency and sequencing](CONCURRENCY.md)
- [Outbox and delivery](DELIVERY.md)
- [Fault and recovery model](FAULTS.md)
- [Clinical reconciliation](CLINICAL.md)
- [Security and privacy](SECURITY.md)
- [Real-system validation plan](VALIDATION.md)
- [Prospective clinical study](PROTOCOL.md)
- [Field records](FIELDS.md)
- [Decision gates](DECISION.md)
- [Audience guidance](AUDIENCES.md)
- [Results](RESULTS.md)
- [Verification](VERIFICATION.md)
- [Model](model.mjs) and [tests](test_model.mjs)

No real patient data, clinical effect or deployment authorization. Atomicity, sequencing and idempotent sink behavior are assumptions of a finite model, not verified production properties.

## References

[^hc-e599]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E599](../../../../evidence/SOURCES.md#e599).
