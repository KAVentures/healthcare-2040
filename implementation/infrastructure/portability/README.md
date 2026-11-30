# Vendor portability and dependency-aware continuity

Issue [#19](https://github.com/KAVentures/healthcare-2040/issues/19); supports #3, #18 and #20. Candidate infrastructure design, not certification or a clinical release authorization.

The objective is to make the healthcare organization able to change suppliers and recover from failures while preserving clinically meaningful data, permissions, workflow ownership and accountability. Portability is not merely exporting a file or swapping a model endpoint.

[Exit acceptance contract](EXIT_ACCEPTANCE.md) · [Dependency inventory](DEPENDENCIES.md) · [Migration and reconciliation](MIGRATION.md) · [Procurement checklist](PROCUREMENT.md) · [Comparative protocol](../../../research/protocols/vendor-portability.md) · [WP029](../../../research/working-papers/029-dependency-resilience.md) · [Evidence and standards note](../../../research/evidence-reviews/2026-portability-standards.md).

Maintain a documented interface, exact versions, export semantics, authorized data access, change-control gates, and independently exercised ordinary fallback. Clinical evaluation does not automatically transfer to another model. A migration must preserve evidence, role boundaries and outstanding obligations, and must support cancellation and rollback where feasible. No real patient records belong in this public project.

## Synthetic migration audit

[Read-only semantic contract comparator](audit/README.md) provides synthetic negative fixtures for records, obligations and grants; not actual FHIR conformance.
