# Medication decision and continuity contract

Proposed system design. Local clinical and legal authority governs actual prescribing.

| Entity | Core fields | Invariant |
|---|---|---|
| Source assertion | patient/episode, medication identity, source, timestamp, asserted status | provenance; not assumed actual use |
| Reconciled assertion | competing source pointers, confirmed/uncertain status | contradictions preserved |
| Clinical indication | approved clinician interpretation, goal, current context | uncertainty explicit |
| Candidate action | suggested review, evidence, model/rule version | not a prescription |
| Patient preference | documented choice or unknown, accessibility needs | no inferred consent |
| Clinical decision | authorized signer, rationale, action or non-action | human authority |
| Monitoring task | expected follow-up, clinically approved timing, owner | pending until accepted |
| Transfer | sender, receiving role, accepted scope and version | responsibility not transferred by message alone |
| Outcome | independent evidence, benefit/harm, time, uncertainty | administrative closure not clinical verification |
| Correction | prior version, new evidence, owner and rationale | immutable lineage |

## Assertions and actual use

A pharmacy dispensing record, prescription, hospital administration record, patient report and clinician plan answer different questions. Do not resolve disagreement by newest timestamp alone. Identify unknown external medicines and patient-reported use without assuming completeness. Normalize medication identity only with approved mappings; preserve original terminology, formulation and units. Do not calculate a dose from an ambiguous record. Source-linked extraction must distinguish observed facts from generated interpretation.

## Decision states

Eligible → source review → clinically reviewed → decision recorded → communicated → follow-up pending → accepted ownership → independently verified outcome or unresolved. A candidate may be rejected, revised, deferred or legitimately declined. A decision to make no change is valid. An AI draft cannot issue a prescription or alter an approved list. Clinical changes require authorized human decision, patient communication and indicated monitoring under local rules.

## Transfer and failure

Every follow-up has an accountable current owner, receiving acceptance where required and an accessible fallback. Partial acceptance transfers only specified tasks. A changed indication invalidates stale suggestions and requires reassessment. Pending work remains visible during outage and rollback. Reconcile medication state and actual patient use before restoration; avoid automatic repeat actions or automatic restarting/stopping.

## Security

Authorized local processing, least-necessary access, source lineage, versioned audit, and explicit clinical permissions. Treat source text as untrusted data rather than instructions. Prevent wrong-person linkage and unauthorized disclosure. Do not upload identifiable records to the public repository. No model-generated clinical signature, inferred consent or automatic adverse-event closure.
