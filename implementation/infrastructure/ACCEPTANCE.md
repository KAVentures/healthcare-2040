# Reference architecture acceptance record

A checklist for evidence collection, not an automatic release gate or certification. Review applicable requirements separately.

| Dimension | Evidence to record |
|---|---|
| Intended use | Defined scope, population, owner, actions, exclusions, comparator and version |
| Identity | Patient/episode match, conflicting identifier rejection, role and authorization tests |
| Data | Local mapping, provenance, freshness, completeness, missing and contradictory fields |
| Model | Intended-use tests, model/configuration version, limitations and uncertainty |
| Authorization | Least privilege, denied action tests, approval/delegation conditions and scope |
| Verification | Clinically relevant error detection, false alarms, correlated failures, reviewer burden |
| Workflow | Acknowledgment, exception ownership, timeouts, retry, duplicate prevention and recovery |
| Clinical outcomes | Local prospective evaluation and independent review as appropriate to risk |
| Security | Access, isolation, vulnerability management, egress, audit and incident response |
| Privacy | Data protection assessment, purposes, retention, rights and approved processing |
| Continuity | Downtime exercise, fallback, reconciliation, support and rollback |
| Equity/access | Accessibility, language, patient choice, non-digital alternatives and subgroup outcomes |
| Economics | Full incremental cost, expected and realized benefit, affordability and exit |
| Change control | Version registry, material-change triggers, reassessment and retirement |

Record pass/fail/insufficient evidence/not applicable with rationale, source or test artifact, responsible owner and reviewer. Unknown is not pass. Clinical evidence and legal authorization are not replaced by technical conformance.
