# Proposed effect-boundary and obligation-accountability contract

Status: implementation research design, not an actual transaction system, clinical protocol, authorization, security certification or interoperability conformance statement.

## Separate identity and lifecycle

A local task ID, a dispatch attempt ID, a claim epoch, an intent ID, a receiving effect ID and a clinical obligation ID have different purposes. Do not equate any pair without verified linkage. A stable intent identifier should identify one authorized semantic operation across retry and ownership transfer; the same identifier with materially changed intent or payload must be handled as a conflict, not silently deduplicated. A new clinically indicated action may require a new explicit intent and authorization. Engineering precedent for caller-provided identity and parameter-mismatch detection is documented in E639.[^hc-e639]

| Record | Proposed fields and evidence |
|---|---|
| Original obligation | Opaque local ID, accountable owner, clinical indication and scope, validity interval, unresolved status |
| Authorized intent | Stable intent ID, linked obligation, semantic operation, canonical payload/version, current authorization |
| Claim | Actor, epoch or version, grant/release timestamps, authoritative owner and scope |
| Attempt | Attempt ID, stable intent ID, caller, delivery status, retry reason, current authorization evidence |
| Receiver decision | Verified identity/payload, current authorization and token, accepted/rejected/unknown, source |
| Effect receipt | Intent linkage, committed effect ID, authoritative evidence and durable retention policy |
| Reconciliation | Independent completion evidence, pending/unknown/confirmed status, accountable owner |
| Correction | Revision, superseded claims, actual effect evidence, receiving owner and follow-up |

An accepted request, outbox entry, queued message, reservation marker, HTTP response or database row does not by itself prove a clinical action occurred. A committed digital effect is still distinct from completed care. Retain all eligible obligations in evaluation, including unknown and cancelled records. Historical follow-up evidence illustrates why documentation may be incomplete.[^hc-e633]

## Receiver capability classification

Before any field evaluation, characterize the actual operation with the receiving owner:

| Capability | Research implication |
|---|---|
| Read-only or independently verified idempotent digital operation | Verify intended semantics, scope, authorization and response contract |
| Durable stable intent key and atomic mutation/receipt | Test fault and retention assumptions at the actual effect boundary |
| Reliable authoritative effect status but separate write | Test freshness, identity and concurrent check/use race; do not assume sequential oracle |
| Non-atomic external or physical effect, uncertain status | Preserve uncertainty; evaluate accountable human reconciliation and locally approved escalation |
| Unknown capability or undocumented retention | No automated retry assurance; investigate in silent evaluation |

HTTP semantics alone do not classify a clinical workflow. RFC 9110 Section 9.2.2 limits automatic retry of non-idempotent requests to cases with known idempotent semantics or evidence the original was not applied.[^hc-e638] That rule does not confer medical authority or make a clinical effect idempotent.

## Changes and late messages

The proposed research contract should test cancellation and ownership changes at the receiving effect boundary, not merely when an actor first reads a record. Delayed requests and retention expiry must have an explicit supported horizon, identity mismatch behavior, and fallback for out-of-horizon attempts. A deleted key must not quietly convert an old request into a new authorized intent. Actual retention must balance lawful data handling, privacy, audit needs and late-request semantics; no retention duration is prescribed here.

Separate digitally enforced safety properties from a clinical outcome guarantee. A remote or physical effect may not share a transaction with the local receipt. A durable reservation may show only intent to act. A missing receipt is not evidence of nonexecution. Retrying, withholding or repeating actual care requires current clinical assessment and the responsible clinician's locally authorized decision.

## Escalation and recovery

For unknown outcome, retain the original obligation and accountable owner. Collect independent evidence, reconcile identity and timestamps, record unresolved discrepancies, and preserve a conventional clinical escalation route. Do not silently convert uncertainty to either success or failure. If a clinician determines repeated work is appropriate, document the current indication and distinguish it from retrying the same immutable digital intent.

No identifiable patient information belongs in this public repository. Actual privacy, security, access, human factors, clinical safety, resource constraints and local law require separate independent review. This proposal is deliberately not a production design.

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory follow-up and documentation context; not a current rate or AI-effect estimate.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E638](../../../evidence/SOURCES.md#e638). Official standard text checked 2026-12-05; HTTP semantics only.
[^hc-e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Primary engineering article checked 2026-12-05; intent IDs, atomic mutation/recording, late requests and mismatched parameters; vendor experience, not clinical evidence.
[^hc-e640]: Herlihy M, Wing JM. Linearizability: A Correctness Condition for Concurrent Objects. ACM Trans Program Lang Syst. 1990;12(3):463–492. https://doi.org/10.1145/78969.78972. [DBLP metadata](https://dblp.org/rec/journals/toplas/HerlihyW90.html); [Canonical E640](../../../evidence/SOURCES.md#e640). Bibliographic record and indexed author-hosted abstract checked 2026-12-05; direct publisher page inaccessible; no full-paper appraisal.

Independent appraisal remains pending. None of these sources validates the fictional models, an actual clinical system, or any clinical safety threshold.
