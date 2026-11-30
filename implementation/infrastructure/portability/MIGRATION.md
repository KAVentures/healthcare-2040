# Migration and reconciliation

## Preparation

Inventory source and target versions, data categories, contract rights and export restrictions, authorization, interfaces, outstanding obligations and accountable owners. Verify applicable legal and privacy requirements. Use synthetic data for public development and separately authorized test data for local evaluation. Do not copy real patient records to this repository.

## Dry run

Perform a read-only export into a controlled environment. Check record counts, stable identifiers, references, units, code semantics, status meanings, timestamps, version provenance, missingness and deliberately conflicting cases. Reconcile exceptions with owners rather than silently dropping unsupported records. Compare a reversible migration plan and fallback. Test roles and denied actions independently.

## Controlled transition

Obtain authorized release decision for the replacement configuration. Define source of truth during any overlap, idempotency, version control, reconciliation and stop criteria. Dual running can create duplicate work and actions; do not activate two consequential write paths without explicit authority and controls. Verify actual receiving teams and patient-accessible alternatives.

## Recovery

Reconcile obligations created before, during and after interruption. Review late and duplicate events, uncertain outcomes and pending actions; retain audit evidence. A restored endpoint or completed import is not proof of recovered care. Suspend or roll back when material safety or data-integrity concerns cannot be resolved. If rollback is infeasible, document an authorized recovery alternative.

No generic procedure establishes compliance or clinical safety. Independently evaluate actual intended-use behavior, security, access and outcomes.
