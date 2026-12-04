# Verification and source scope

Existing references E598 (distributed event ordering) and E599 (FHIR R5 Provenance) provide methodological and standards context. Their previous verification status is retained; no new external empirical claim or source appraisal is asserted.

The authoring runtime executed the complete deterministic permutation/failure experiment and focused stale-writer, gap, conflict and frozen-delivery cases. Repository Node tests are supplied but CI was not awaited. The model assumes atomic store updates and atomic idempotent effect recording; neither is implemented in an actual database or network.

Independent implementation validation, clinical and operational calibration, security review and scientific appraisal remain outstanding. No patient data, actual clinical effect or clinical deployment authorization.

## References

[^hc-e598]: Lamport L. Time, clocks, and the ordering of events in a distributed system. Commun ACM. 1978;21(7):558–565. https://doi.org/10.1145/359545.359563 [E598](../../../../evidence/SOURCES.md#e598).

[^hc-e599]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E599](../../../../evidence/SOURCES.md#e599).
