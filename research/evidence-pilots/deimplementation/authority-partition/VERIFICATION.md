# Evidence and verification scope

Canonical E598 (Lamport, distributed event ordering) and E599 (FHIR R5 Provenance) provide limited methodological and interoperability context. Their earlier registry status is retained; no new external empirical claim or source appraisal is asserted. The finite observation-pair argument and interval model are independently derived, not a reproduction of these sources.

The authoring runtime executed the complete deterministic grid, endpoint conservation checks, pair-count equality, focused race examples and a separate tick-by-tick exposure calculation compared against interval arithmetic. The test file is supplied for independent reproduction. Repository CI was not awaited.

The strongest comparator assumes an indivisible authority/effect boundary. Actual infrastructure, clock behavior, security, physical network failures, clinical evidence, staffed fallback, resource calibration and independent scientific appraisal remain outstanding. No patient data or clinical deployment authorization.

## References

[^hc-e598]: Lamport L. Time, clocks, and the ordering of events in a distributed system. Commun ACM. 1978;21(7):558–565. https://doi.org/10.1145/359545.359563 [E598](../../../../evidence/SOURCES.md#e598).

[^hc-e599]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E599](../../../../evidence/SOURCES.md#e599).
