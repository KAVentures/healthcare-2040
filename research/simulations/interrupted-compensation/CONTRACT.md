# Proposed operational dossier for interrupted recovery

Research-only implementation guidance. No clinical authorization, safety certification, actual transaction implementation or patient outcome claim.

## Separate boundaries

| Record | Proposed evidence |
|---|---|
| Original obligation | Stable local identity, clinical owner, time boundary and remaining need |
| Forward intent | Immutable semantic identity, authority, receiver, pending status |
| Withdrawal | Scope, time, authoritative source, in-flight request disposition |
| Forward effect | Independently established occurrence and active-state semantics |
| Compensation intent | Distinct identity, actual target, reversible semantics, authority and prerequisites |
| Receiving check | Current target and dependent state, authority, version and conflict outcome |
| Interrupted recovery | Attempt, actual effect, lost or ambiguous receipt, residuals and accountable owner |
| Future support | Possible pending arrivals, evidence of rejection/drain, unresolved sources |
| Closure | Actual digital residuals, unknown outcomes, irreversible effects, independent clinical status |

Do not treat controller cancellation as proof of message retraction. Determine whether each receiver has independently verified current-authority enforcement. A past observation that no dependent is active does not establish that a pending dependent cannot become active later. Distinguish an operation that actually executed from an acknowledgement, and distinguish a digital amendment from a historical clinical event.

The technical compensation pattern explicitly addresses concurrent changes, failure during recovery and resumption or human intervention.[^hc-e644] This motivates testing actual semantics, not automatic rollback of clinical care. An HTTP method's retry contract cannot establish that a real clinical action is repeatable.[^hc-e638]

## Acceptance catalogue

| ID | Failure injection | Evidence question |
|---|---|---|
| IC-01 | Compensation sent but lost | Is cleanup still distinct from actual removal? |
| IC-02 | Compensation occurs but acknowledgement lost | Is actual effect independently ascertainable? |
| IC-03 | Compensation authority withdrawn after dispatch | Can receiving boundary prevent new unauthorized removal? |
| IC-04 | Forward message delivered after withdrawal | Can a new forward effect still occur? |
| IC-05 | Dependent arrives after prerequisite removed | Is the complete possible-arrival support included? |
| IC-06 | Current-state query becomes stale | Does action revalidate relevant conditions? |
| IC-07 | One compensation succeeds and another fails | Is partial recovery explicitly retained? |
| IC-08 | Irreversible dependent blocks reversible prerequisite | Is the blocked target and remaining need recorded? |
| IC-09 | Cleanup closed while unacknowledged effect remains | Is closure semantics explicit and independently checked? |
| IC-10 | Forward receiver cannot verify withdrawal | Is the unsupported capability visible? |
| IC-11 | Two recovery actors target same effect | Is stable intent deduplication actually enforced? |
| IC-12 | Previously removed effect is reactivated | Is the static monotone model rejected as inapplicable? |
| IC-13 | Dependency changes during recovery | Are old plans invalidated and actual state reconciled? |
| IC-14 | Receiver is unavailable at cutoff | Is unknown status retained with an accountable route? |
| IC-15 | Recovery consumes capacity needed for ordinary care | Are real costs, workload and clinical escalation assessed? |
| IC-16 | Technical cleanup succeeds but care remains unfinished | Is independent clinical completion separately evaluated? |

IC-01 through IC-09 are related to the finite mechanisms; none is a real conformance result. IC-10 through IC-16 include unmodeled extensions. Every case needs versioned receiver contracts, synthetic IDs, timestamps, actual evidence, independent reviewer and unresolved-owner record.

Never use real patients or destructive clinical actions as fault-injection fixtures. Do not delay necessary care for reconciliation research. An accountable clinician must assess ongoing care needs, appropriate clinical actions and locally authorized escalation. No identifiable patient data belongs in the public repository.

## References

[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [canonical E638](../../../evidence/SOURCES.md#e638). HTTP semantics, not clinical execution safety.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Solution and considerations rechecked 2026-12-05 for concurrent changes, application-specific compensation, recovery of interrupted compensations, and human intervention. Vendor guidance, not a clinical trial or independent appraisal.

Both sources are technical context. They supply no model parameters, clinical-effect estimate or authorization. Independent appraisal remains pending.
