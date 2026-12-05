# Proposed multi-service recovery and accountability dossier

**Status:** implementation research guidance, not clinical authority, an actual transaction implementation or a safety certificate.

## Separate work layers

A pathway may contain a number of independently recorded digital operations; their composition is not proof of a completed clinical obligation. Record both the original obligation and the individual effects, plus the semantics of each dependency. A historical follow-up review illustrates why documentation and actual follow-up should not be equated.[^hc-e633]

| Record | Proposed fields |
|---|---|
| Original obligation | Stable local identity, clinical owner, indication, scope, status, time boundary |
| Workflow plan | Version, effect identities, dependency semantics, responsible receiving systems |
| Forward intent | Stable operation identity, authorized payload, prerequisites, current authorization |
| Actual effect | Independent receiving evidence, timestamp, identity linkage, receipt and provenance |
| Dependency evidence | Exact prerequisite, required state, validity, receiving owner, verification time |
| Withdrawal | Scope and time, pending messages, affected intents, clinical owner |
| Recovery decision | Allowed forward actions, allowed compensation actions, actual constraints, reviewer |
| Compensation intent | Separate identifier, reason, authorized effect, proof of present target and dependent status |
| Irreversible residual | Actual historic or persisting effect, independent evidence, owner and required follow-up |
| Closure | Separate digital and clinical closure status, evidence, remaining needs, accountable reviewer |
| Correction | Authorized amendment, prior record retained, changed evidence and affected obligations |

## Forward execution

Specify whether an edge requires prior occurrence, a currently active effect, an available resource, or some other clinically justified condition. The synthetic models use simple monotone occurrence or active prerequisite relations; they do not model general clinical dependencies. Verify the actual condition at the relevant receiving boundary when required. Never use a sent request as sufficient evidence that the underlying prerequisite was performed.

A receiving gate and an aggregate closure gate solve different problems. Verify current authority, effect evidence and all required component outcomes. Preserve open or unknown status when receipts are missing. Repeated messages do not establish independent confirmation.

## Recovery options

Before proposing a compensating action, establish with the receiving owner that the action exists, is authorized, and has defined semantics under the current state. Application-specific compensation can fail and need not restore an earlier state; technical guidance explicitly distinguishes irreversible steps and supports manual intervention where recovery is unreliable.[^hc-e643][^hc-e644]

Do not automatically classify physical care as reversible. Releasing an unused digital reservation, correcting a status, or issuing a new administrative amendment may be possible, but the history remains. A previously administered treatment, performed examination, disclosed information or other physical consequence cannot be erased by changing a workflow record. Actual clinical response requires the responsible clinician's current assessment.

Check every possible active dependent before removing a required effect. When evidence is incomplete, investigate with accountable receiving owners; do not infer absence from an unrecorded event. If automatic recovery cannot be justified, preserve the unresolved record and conventional clinical escalation. No artificial compensation score is a reason to delay necessary care.

## Acceptance and governance

Record partial execution, lost responses, late arrivals, unavailable compensation, irreversible residuals, and clinically appropriate repeated work separately. Include costs and staff burden of verification and recovery, effects on ordinary care, and independent outcome ascertainment. Test technical and clinical endpoints separately. Obtain independent clinical, privacy, security, legal, workforce, ethics and statistical review. No identifiable patient records belong in this public repository.

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory documentation context, not a current rate or AI intervention effect.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E638](../../../evidence/SOURCES.md#e638). HTTP semantics only.
[^hc-e643]: Garcia-Molina H, Salem K. Sagas. Proceedings of the 1987 ACM SIGMOD International Conference on Management of Data. 1987:249–259. https://doi.org/10.1145/38713.38742. [Canonical E643](../../../evidence/SOURCES.md#e643). Indexed publisher record and abstract checked 2026-12-05; direct DOI open failed; no full-text appraisal.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. Updated 20 April 2026. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Primary HTML Solution and Problems and considerations checked 2026-12-05. Vendor engineering guidance, not a clinical standard.

Independent appraisal remains pending. The references supply technical or historical context, not clinical validation of these models or evidence that physical care can be reversed.
