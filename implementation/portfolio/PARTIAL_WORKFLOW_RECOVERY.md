# Partial workflow recovery: implementation exercise and investment gate

Project author: Koyar Afrasyab, M.D. AI-assisted drafting and mathematical methods research.

**Research-only exercise.** The example is fictional, involves no real patient information, and authorizes no clinical operation. Use this guide to assess a proposed investment in coordination software before commissioning local validation. It is not a production protocol.

## Example: three administrative services and one unresolved care obligation

Suppose an already authorized, nonurgent administrative workflow contains these abstract effects. The labels describe the exercise, not a particular hospital system.

| Step | Digital effect | Required state | Evidence owner | Potential amendment |
|---|---|---|---|---|
| A | Establish a scheduling reservation | Valid administrative intent | Scheduling service | Explicitly authorized release if unused and not required |
| B | Record a downstream service commitment | Active A | Receiving service | Authorized cancellation if no remaining obligation depends on it |
| C | Deliver a notice to an authorized recipient | Active B | Messaging service | Corrective notice may be possible; prior disclosure cannot be erased |

The dependency edges are A→B→C. For this exercise, the active effect of C continues to require B and B continues to require A. This is a declared synthetic constraint; an actual workflow may define an edge as prior occurrence rather than continuing state. Verify its true semantics with the receiving owner before using any graph rule.

The obligation is separate: arrange the necessary service under appropriate clinical responsibility. Neither a reservation, service commitment, delivered message, nor their combination proves that care happened.

## Exercise 1: a lost response

| Event | Coordinator evidence | Independently established effect | Consequence |
|---|---|---|---|
| Send A | A dispatched | Unknown at this point | Do not credit A as performed |
| A applied; reply lost | A unresolved | A present in receiving system | Reconcile using independently validated evidence |
| Candidate sends B based only on dispatch | B dispatched | B unknown | A dispatch is not evidence that A is active |
| Coordinator receives B result | B acknowledged | Confirm receipt semantics and linkage | Do not close the care obligation |
| C absent from record | Unknown whether notice delivered | Obtain actual source evidence | Keep explicit uncertainty |

The exercise uses no automatic clinical retry rule. An acceptable technical evaluation demonstrates that an effect identity survives retry, authorization is checked at the appropriate boundary, and any success status has a precisely defined meaning. HTTP idempotency is not clinical idempotency.[^hc-e638]

## Exercise 2: cancellation and hidden downstream effect

Assume A and B have been independently confirmed active, C is uncertain, and forward authorization has been withdrawn. The compatible active sets are {A,B} and {A,B,C}. A and B are classified as reversible for this exercise, C as irreversible. The intersection is {A,B}; the union is {A,B,C}.

The [dependency kernel](../../research/simulations/partial-workflow-recovery/KERNEL.md) allows neither A nor B to be removed automatically: C might remain active, so B is blocked; B in turn blocks A. If independently reliable evidence establishes that C did not occur, the compatible set reduces to {A,B}. Under the toy dependency and authority assumptions, the greatest safe compensation set is then {A,B}, performed B followed by A. The real receiving owners must separately establish that release and cancellation exist, are authorized, and have these semantics. If C occurred, a correction might be required but the previous disclosure remains historical fact.

The proposal is not to cancel care or erase an electronic record. The original obligation remains open or is resolved by the appropriate accountable clinical process, independently of the digital cleanup. The historical review of ambulatory follow-up describes documentation-based ascertainment limitations that motivate preserving this distinction.[^hc-e633]

## Investment decision gate

Use these as research questions and evidence requirements, not universal safety thresholds.

| Gate | Evidence before progressing | Failure disposition |
|---|---|---|
| Semantics | Receiving owners document effects, dependencies, irreversible actions and permitted recovery operations | Do not infer reversibility; revise design |
| Authority | Current receiving-boundary authorization, withdrawal behavior and human oversight validated | No automated effect authorization |
| Identity | Stable semantic operation identity, mismatch handling and independent linkage tested | Reconcile identity before further action |
| Observation | Actual-effect status and missing/contradictory replies independently evaluated | Preserve unknown status |
| Recovery | Synthetic partial failure, late requests, compensation failure and blocked dependency tested | Accountable unresolved status and conventional route |
| Resources | Actual verification and recovery workload measured, ordinary care protected | Revise budget or scope |
| Outcomes | Independent local definitions and ascertainment of completed care, delays and harms | No clinical benefit claim |
| Governance | Local clinical, privacy, security, legal, workforce, ethics and statistical review | No clinical exposure |

A receiving architecture might support a genuine atomic transaction, individually idempotent digital operations, application-specific compensation, or no reliable automated compensation at all. The original saga paper and later engineering guidance concern technical recovery, including limitations on restoring an earlier state.[^hc-e643][^hc-e644] They do not establish that the specific example can be implemented safely.

## Field work products

For each candidate, produce: a versioned workflow and authority map; an inventory of actual receiving contracts; the complete original obligation roster; a synthetic adversarial replay report; a time-pinned prospective silent protocol; an independent outcome ascertainment plan; a staff/resource impact report; and an unresolved-need and escalation dossier.

Record actual resource cost separately from modeled scores. Keep positive and negative results, missing observations, partial completion and irreversible residuals. Use the [24-case acceptance catalogue](../../research/simulations/partial-workflow-recovery/ACCEPTANCE.md) and [prospective protocol](../../research/simulations/partial-workflow-recovery/PROTOCOL.md) as starting points. Test the actual environment separately; the finite research package is not evidence of its conformance.

## Exercise 3: interrupted recovery and late forward arrivals

In the fictional A→B→C pathway, suppose A is currently active, B was dispatched earlier but has not been confirmed active, and C cannot arrive in the current modeled interval. Forward authorization has been withdrawn. The static observation alone permits releasing A if B is known absent at the observation time. However, if B remains in flight and could activate afterward, a release of A followed by activation of B would violate the declared continuing prerequisite relation. The future-aware safe set therefore excludes A until the actual receiver's withdrawal gate, supported drain or other independently verified evidence rules out the conflicting arrival. This is a result under the [future-aware dependency model](../../research/simulations/interrupted-compensation/FUTURE_KERNEL.md), not a universal real-world recovery rule.

If a permitted administrative compensation is attempted but its response is lost, distinguish the actual mutation from its recorded receipt, preserve the original obligation and identify the accountable receiving owner. Test whether the recovery itself can be interrupted, whether a previous intent can still create an effect, and whether closure reflects the actual residual state. Technical guidance describes application-specific compensation under concurrent changes and possible recovery failures.[^hc-e644] It does not establish that physical care can be reversed or that a medical decision should be postponed. Necessary care continues under appropriate clinical responsibility.

For synthetic acceptance and silent evaluation, record the withdrawal scope and time, pending messages, actual receiving effects, compensation authorization, evidence of completed or unresolved recovery, and independent clinical outcome. See the [interrupted recovery dossier](../../research/simulations/interrupted-compensation/CONTRACT.md) and [validation protocol](../../research/simulations/interrupted-compensation/PROTOCOL.md).

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../evidence/SOURCES.md#e633). Historical context only.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E638](../../evidence/SOURCES.md#e638). HTTP semantics only.
[^hc-e643]: Garcia-Molina H, Salem K. Sagas. Proceedings of the 1987 ACM SIGMOD International Conference on Management of Data. 1987:249–259. https://doi.org/10.1145/38713.38742. [Canonical E643](../../evidence/SOURCES.md#e643). Indexed publisher abstract checked; direct DOI open failed; full-text appraisal pending.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. Updated 20 April 2026. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../evidence/SOURCES.md#e644). Vendor engineering guidance, source checked 2026-12-05; no clinical effect or independent appraisal.

No independent appraisal, clinical outcome evidence, implementation validation or regulatory approval is implied.
