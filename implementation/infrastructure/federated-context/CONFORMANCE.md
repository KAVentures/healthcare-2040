# Independent conformance and clinical validation

Conformance is layered. A successful transport request, a valid schema, a recognized code, a plausible summary and an appropriate clinical outcome are distinct endpoints.

| Layer | Negative test examples |
|---|---|
| Request scope | Wrong purpose, unavailable source, inconsistent authorization |
| Identity | Conflicting identifiers, wrong encounter, unmatched source |
| Syntax | Invalid profile, missing required component |
| Semantics | Broader/narrower mappings, version mismatch, ambiguous path |
| Temporal fidelity | Late correction, stale response, unknown availability |
| Completeness | Restricted category, incomplete response, unknown versus explicit empty |
| Workflow | Unacknowledged handoff, unresolved receiving obligation |
| Clinical evaluation | Material omission, unsafe inference, actual outcome and burden |

Use authorized reference cases with independently established expected behavior; preserve discrepancies and uncertainty rather than coercing all inputs to a valid-looking shape. The toy laboratories only evaluate abstract semantics and observation coverage. They do not authenticate identities, enforce clinical access, validate FHIR, test cryptography or assess a clinical system.

A successful fixture suite is not certification. Obtain qualified local security, clinical, standards, legal and operational review. Publish adverse results and correction.
