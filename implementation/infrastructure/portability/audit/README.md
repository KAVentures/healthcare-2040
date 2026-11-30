# Synthetic migration semantic audit

Read-only comparison of a deliberately small, fictional canonical contract: clinical-like records, outstanding obligations and permission grants. It is not a FHIR parser, terminology validator, production identity system, security audit, legal compliance tool or clinical release gate. It assumes that stable IDs are preserved and that source and target have already been mapped to this exact synthetic representation. A real semantic mapping needs independent clinical and technical validation; matching two erroneous snapshots does not establish correctness.

The comparator detects missing and unexpected records, duplicate IDs, unmapped fields, changed semantic values, lost provenance, incorrect ownership/status, cross-subject and dangling references, and changed permissions including revived revoked grants. Strict equality intentionally rejects even narrower permissions: a justified authorized scope change needs a separate explicit decision, not a silent exception. Set ordering and row ordering are ignored. It does not interpret timestamp equivalence, clinical code equivalence, hidden target state, actual enforcement, completeness of export, asynchronous transactions, or source trust. Only synthetic public fixtures are supported here.

    node implementation/infrastructure/portability/audit/cli.mjs verify
    node implementation/infrastructure/portability/audit/cli.mjs compare implementation/infrastructure/portability/audit/fixture.json implementation/infrastructure/portability/audit/fixture.json

The exact exported pure functions executed 40 assertions across 19 mutated cases and two positive cases. See [verification report](verification-report.json). Node filesystem wrapper not executed. No patient data, actual migration or independently verified interoperability claim.
