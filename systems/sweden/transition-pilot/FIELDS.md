# Local measurement field register

Proposed fields for an independently governed study. Use only fictional or privacy-safe aggregate data in this repository. Do not upload operational identifiers. Local data collection requires appropriate authority, minimization, access controls and review.

| Field | Unit | Source to verify | Failure or uncertainty |
|---|---|---|---|
| Source cohort key | Episode | Independently defined roster | Duplicate or omitted episode |
| Eligibility | Episode | Independent clinical review | Unknown, disagreement |
| Opening time | Episode | Prespecified source event | Inconsistent clocks |
| Allocated configuration | Site/episode | Frozen study record | Crossover or changed assignment |
| Exposure | Episode | Version-specific audit | Unknown use or shared intervention |
| Source revision | Document/fact | Authorized source | Stale or conflicting facts |
| Identity verification | Episode | Locally authorized process | Ambiguity or mismatch |
| Clinical readiness | Episode | Responsible clinician | Missing, revised, withdrawn |
| Notice | Event | Source and recipient evidence | Sent without receipt |
| Patient choice | Episode | Accessible independent record | Noncontact vs decline |
| Care-contact arrangement | Episode | Actual local role record | Unavailable or unknown |
| Receiver acceptance | Obligation | Verified receiving owner | Rejection or capacity absent |
| Actual departure | Episode | Authorized event record | Planned vs actual |
| Actual receiving care | Obligation | Independent service evidence | Scheduled but undelivered |
| Appropriate completion | Episode | Independent clinical adjudication | Unverified or retracted |
| Observed time | Event | Source clock | Unknown or inconsistent |
| Recorded time | Event | Ledger provenance | Delayed recording |
| Follow-up horizon | Endpoint | Prospectively specified protocol | Changed post hoc |
| Unresolved reason | Episode | Independent review | Unknown or multiple mechanisms |
| Clinical outcome | Patient/episode | Prespecified independent reference | Missing or competing event |
| Harm severity | Event | Independent adjudication | Underreporting or uncertainty |
| Patient burden | Person/episode | Accessible voluntary measure | Selective response |
| Staff work | Role-shift | Observation and authorized logs | Overlap, unpaid work |
| Review workload | Role-shift | Time sampling | Unseen exceptions |
| Actual staffed capacity | Resource-period | Local service record | Contracted not actual |
| Ordinary demand | Resource-period | Service roster and waiting data | Displaced or unmet demand |
| Cost | Actor-period | Accounting and procurement | Missing, shared costs |
| Transfer | Actor-pair-period | Verified agreement and actual payment | Liability vs actual flow |
| Outage | Service-period | Independent incident history | Unobserved partial failure |
| Fallback | Episode/period | Actual service and acknowledgment | Attempt vs completion |
| Correction | Revision/event | Authorized record and recipient | Unpropagated change |
| Access subgroup | Prespecified group | Lawful, justified measure | Sparse cells, missingness |
| Independent review | Endpoint/claim | Reviewer and protocol record | Conflict, disagreement |
| Local approval scope | Configuration | Actual decision record | Expiry or material change |

Each field needs an approved definition, purpose, source, accountable owner, retention policy, date/version, missingness code and reviewer. Unknown is not zero. Fields that are unnecessary for a lawful study should not be collected. Do not assume a single cross-provider identifier is permitted or reliable.

## References

[Protocol](PROTOCOL.md), [local pathway](PATHWAY.md), [official-source orientation](SOURCE_CHECK.md), [outcome accountability](../../../implementation/deployment/outcome-accountability/README.md).
