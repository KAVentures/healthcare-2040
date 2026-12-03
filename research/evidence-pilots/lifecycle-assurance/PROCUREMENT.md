# Procurement and vendor change-control requirements

Proposed technical and contractual questions for local negotiation, not a statement of current legal requirements. Obtain jurisdiction-specific legal and clinical review.

## Required deliverables

- Version manifest covering model, retrieval, prompt, policy, source mappings, interface and clinical workflow dependencies.
- Advance material-change notice, impact description, testing evidence, known limitations, and a way to pin approved versions or use a compatible alternative.
- Authorized local shadow comparison and independent evaluation access without inappropriate patient-data transfer.
- Traceable prediction-time provenance, missing inputs, output and action version, and exportable audit records.
- Contractual incident contact, clinically appropriate recovery support, data portability and exit plan.
- Documented distinction between provider benchmark, local validation, prospective outcomes and authorized intended use.
- Subgroup and source-dependency disclosure, with evidence gaps explicit.
- Clear cost and capacity terms for review, revalidation, migration, fallback and staff training.

## Acceptance exercises

Request demonstration of a provider model update without changing visible product name; verify exact version identity and ability to preserve approved scope. Test data pipeline migration, retrieval corpus revision, provider outage, source permission loss, and rollback with pending tasks. Verify that audit exports retain lineage and that clinical responsibility is not lost when the service is withdrawn. Evaluate a non-AI fallback and avoid dependence on proprietary dashboards as sole evidence.

## Decision

Compare total cost and independently measured incremental value with simpler alternatives. A faster release schedule is not inherently better; an unannounced material change is a risk requiring review. Record unresolved commercial limitations, conflict of interest, contract owner and review expiry. No vendor claim substitutes for independent clinical authority.
