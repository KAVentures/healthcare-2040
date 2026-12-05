# Three audience perspectives

## Policymakers and health-system leaders

**Proposal.** AI transformation should require demonstrably reliable handling of concurrent work and uncertain completion, not just faster generation of tasks. An ownership record or successful dispatch is insufficient evidence that a receiving service performed an authorized action. Evaluate the actual effect contract and independently confirmed care, including unresolved work after a failure.

Decision exercise: a regional system loses its response to a task. A second worker takes ownership. Ask whether both requests refer to the same authorized intent, which service can establish what actually happened, and whether a late old request can still execute. Require explicit evidence for the assumptions rather than accepting a generic promise of exactly-once care.

## Healthcare professionals

**Proposal.** Distinguish a missing acknowledgement, actual performed care, and an independently verified unperformed action. Uncertain status should not automatically authorize repeat work or cancellation. Reassess clinical indication and use conventional escalation and local responsibility when evidence remains incomplete. A clinical repeat may be appropriate for reasons unrelated to digital retry, and should have its own explicit clinical justification.

Training exercise: a record shows that a request was sent but its result is unknown. Discuss what independent evidence would establish the performed action, who remains responsible for the patient and how clinically necessary care would continue while the status is reconciled. The finite digital model is not a clinical algorithm.

## Public

**Proposal.** When several teams or computer systems coordinate your care, a sent message should not be confused with completed care. Ask who remains responsible when information conflicts or an expected step has not been confirmed. A reliable evaluation should consider what actually happens to people, not only what the software records.

Consultation question: if an electronic request is lost or its status is unclear, how will the care team find out what occurred and make sure your needs remain addressed without unnecessary repeated work?

## Evidence boundary

These are proposed design principles and discussion exercises. Historical follow-up evidence provides context, while HTTP and concurrency sources describe technical mechanisms.[^hc-e633][^hc-e638][^hc-e639][^hc-e640] No actual clinical benefit, safety threshold, legal conclusion or patient preference is established.

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory follow-up and documentation context; not a current rate or AI-effect estimate.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E638](../../../evidence/SOURCES.md#e638). Official standard text checked 2026-12-05; HTTP semantics only.
[^hc-e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Primary engineering article checked 2026-12-05; intent IDs, atomic mutation/recording, late requests and mismatched parameters; vendor experience, not clinical evidence.
[^hc-e640]: Herlihy M, Wing JM. Linearizability: A Correctness Condition for Concurrent Objects. ACM Trans Program Lang Syst. 1990;12(3):463–492. https://doi.org/10.1145/78969.78972. [DBLP metadata](https://dblp.org/rec/journals/toplas/HerlihyW90.html); [Canonical E640](../../../evidence/SOURCES.md#e640). Bibliographic record and indexed author-hosted abstract checked 2026-12-05; direct publisher page inaccessible; no full-paper appraisal.

Independent appraisal remains pending. None of these sources validates the fictional models, an actual clinical system, or any clinical safety threshold.
