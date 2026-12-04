# Causal replay, correction and accountable recovery

4 December 2026. Research-only continuation of [transfer reconciliation](../transfer-reconciliation/README.md). The previous model rejected an out-of-order event permanently. This package compares that behavior with an explicitly sequenced, gap-buffered projection that freezes on conflicts and supports verified reopening of completed obligations.

Distributed event order cannot generally be inferred from physical timestamps alone; Lamport's happened-before formulation motivates explicit ordering.[^hc-e591] HL7 FHIR R5 Provenance records activities and entities involved in creating or revising resources and discusses version-specific references and transaction integrity.[^hc-e592] The prototype is not a distributed consensus protocol, FHIR implementation, clinical record system, or production-ready service.

## Package

- [State model](STATE.md)
- [Ordering and liveness](ORDERING.md)
- [Correction and reopening](CORRECTION.md)
- [Durability assumptions](DURABILITY.md)
- [Conflict and gap recovery](RECOVERY.md)
- [Clinical ownership and safety](CLINICAL.md)
- [FHIR and interoperability boundaries](INTEROPERABILITY.md)
- [Prospective validation](PROTOCOL.md)
- [Field contract](FIELD_RECORD.md)
- [Audience guidance](AUDIENCES.md)
- [Results](RESULTS.md)
- [Verification](VERIFICATION.md)
- [Reproducible model](model.mjs) and [tests](test_model.mjs)

All events, actors and sequences are invented. The proof flag represents an abstract prerequisite, not authenticated evidence or a clinical judgment. No real patient records, clinical deployment authorization or empirical effect.

## References

[^hc-e591]: Lamport L. Time, clocks, and the ordering of events in a distributed system. Commun ACM. 1978;21(7):558–565. https://doi.org/10.1145/359545.359563 [E591](../../../../evidence/SOURCES.md#e591).

[^hc-e592]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E592](../../../../evidence/SOURCES.md#e592).
