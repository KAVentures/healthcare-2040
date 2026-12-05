# Proposed acceptance catalogue for multi-step recovery

These are future synthetic or silent-evaluation cases. Passing a toy calculation does not establish that a real service satisfies them.

| Case | Challenge | Required evidence or question |
|---|---|---|
| PW-01 | Three requests sent, none performed | Aggregate record remains distinct from actual effects |
| PW-02 | Dependent request arrives before prerequisite | Receiving boundary checks actual required state |
| PW-03 | Prerequisite performed but reply lost | Independently establish actual state without false closure |
| PW-04 | All digital effects performed but closure absent | Preserve unresolved receipt and outcome record |
| PW-05 | Authorization withdrawn with pending message | Verify whether any new effect occurred after withdrawal |
| PW-06 | Deduplicated historical success returned after withdrawal | Distinguish historical evidence from new authorization |
| PW-07 | One branch completes, another fails | Retain complete original roster and partial state |
| PW-08 | Two prerequisites jointly required | Check both rather than one positive status |
| PW-09 | Unrecorded dependent effect remains active | Do not remove its prerequisite on incomplete evidence |
| PW-10 | Reversible prerequisite of irreversible dependent | Preserve dependency; record blocked recovery |
| PW-11 | No active reversible effects, irreversible residual remains | Do not label original history erased or patient outcome restored |
| PW-12 | Compensation target not actually present | Reject unsupported compensation in the declared digital semantics |
| PW-13 | Verification returns explicit erasure | Preserve unknown status, not negative status |
| PW-14 | Verification budget competes with recovery resources | Account for actual staff/resource cost |
| PW-15 | Compensating operation fails halfway | Track each new effect, residual and accountable owner |
| PW-16 | New external action arrives after recovery snapshot | Revalidate support and current authorization before acting |
| PW-17 | Two recovery actors target same effect | Test receiving deduplication and concurrency independently |
| PW-18 | Old receipt or stale dependency observation | Verify freshness and source independence |
| PW-19 | New clinically necessary action resembles a retry | Require current clinical indication, not generic deduplication |
| PW-20 | Record correction hides historic action | Preserve an appropriate audit record and actual clinical evidence |
| PW-21 | Digital workflow closes but care still incomplete | Confirm care independently and retain unresolved need |
| PW-22 | Recovery shifts burden onto ordinary care | Measure real resource displacement and escalation access |
| PW-23 | Irreversible information disclosure or physical effect | Record actual consequence; no software rollback claim |
| PW-24 | Outcome evidence unavailable at cutoff | Report missingness and accountable follow-up |

PW-01 through PW-14 have related mechanisms in the finite models. PW-15 through PW-24 are important unmodeled extensions, not implemented guarantees. The graph kernel checks static dependency constraints, not concurrent compensation or changing real-world authorization.

Evidence record: synthetic case ID; pathway/version; actual and recorded effects; dependency semantics; receiving authority; time boundary; irreversible residual; all recovery attempts; independent evidence; unresolved obligation and owner; ordinary-care impact; reviewer; reproduction artifact; limitation; disposition.
