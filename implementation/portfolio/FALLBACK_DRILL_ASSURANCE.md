# Demonstrating clinical fallback readiness through exercises

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Proposed implementation and evaluation framework. Not an approved clinical downtime procedure, cybersecurity testing authorization, staffing rule, regulatory compliance certificate or clinical-effect estimate.

Companions: [versioned monitoring and change control](VERSIONED_MONITORING_PLAYBOOK.md), [follow-up delivery](FOLLOWUP_DELIVERY_PLAYBOOK.md), [capacity and financing](FOLLOWUP_CAPACITY_FINANCING.md), [equitable access](EQUITABLE_FOLLOWUP_ACCESS.md), [service continuity research](../../research/evidence-pilots/service-continuity/README.md), [staffed fallback research](../../research/evidence-pilots/deimplementation/reconciliation-capacity/README.md) and [dependency-cut research](../../research/evidence-pilots/deimplementation/dependency-cuts/README.md).

## 1. The claim that matters

An AI-enabled service may become highly productive during ordinary operation. That does not establish that it can continue providing appropriate care when its model, integration, information source, identity service or receiving pathway becomes unavailable. A backup copy, redundant server, signed contract or successful login is not by itself a demonstrated clinical fallback.

The SAFER contingency-planning guide addresses EHR unavailability, backup testing, identity safeguards and downtime testing and monitoring.[^hc-e517] Historical research on laboratory work during EHR downtime describes operational problems and limits of downtime records; it does not supply an AI-specific failure rate or guarantee for a proposed alternative workflow.[^hc-e515] These sources motivate practical validation of the whole pathway. The proposed assurance model below extends the project's existing downtime research rather than reproducing those recommendations as clinical policy.

Define fallback readiness as a bounded claim: a specified team, using specified approved resources and routes under a specified disruption, demonstrated particular fictional workflow tasks and independently verified their actual test outcomes, within a documented operating envelope. It is not a guarantee of real clinical outcomes, all future faults or safe operation outside that envelope.

## 2. Establish the exercise boundary before selecting technology

Create an approved exercise charter. It should specify which services and roles participate, what infrastructure is isolated, which fictional records are used, what is deliberately unavailable, what remains available, who has authority to stop the exercise and what ordinary work is protected.

Prefer tabletop discussion and isolated representative test environments before any operational exercise. Do not disconnect production systems, alter real orders, transmit fictitious patient information to actual clinical receivers, manipulate live credentials or create real patient delays merely to test resilience. More realistic authorized exercises require separate clinical, technical, security and operational approval and a safe termination mechanism. They must not be used to circumvent privacy, authentication or access-control requirements.

Separate the following claims:

| Claim | Appropriate evidence | Insufficient evidence |
|---|---|---|
| Backup is restorable | Authorized isolated restoration and validation of version and integrity | Backup job completed |
| Staff can access necessary information | Qualified staff use approved alternative with correct scope, currency and patient identity | Vendor demonstration |
| Alternative workflow is executable | Actual fictional task carried through every necessary step | Opening a read-only record |
| Receiving service is operational | Actual representative receiver demonstrates appropriate fictional receipt and handling | Sending a request |
| Fallback is adequately staffed | Role-, site- and time-specific qualified resource evidence and workload test | Staffing list without availability |
| Necessary care continues | Separately approved real-world evaluation with independent clinical ascertainment | Successful isolated exercise |
| All plausible shared failures are covered | Explicitly bounded scenario family, known dependencies and unresolved gaps | Multiple products or brand names |

The last claim is especially difficult. A drill cannot demonstrate coverage of a failure that was not actually represented. A dependency inventory may itself be incomplete. Maintain unknown and unsupported scenarios rather than treating them as passed.

## 3. Map the real dependencies of every essential pathway

An alternative is useful only if all of its necessary dependencies remain usable in the relevant scenario. Map at least the following dimensions, using a local approved inventory:

- Clinical information source, record currency and authorized patient identification.
- Authentication and authorization, including whether the alternative depends on the same identity service.
- Connectivity, local infrastructure and endpoint availability.
- Staff access to approved instructions, required physical or digital tools, and qualified support.
- Actual receiving-service capability, communication and acknowledgement.
- Common software/provider services, maintenance, licensing and contractual dependencies.
- Time-specific capacity, qualified clinical role, patient-access and language-support dependencies.
- Independent verification and eventual reconciliation of actual effects.

For each alternative document the dependency source, owner, verification date, observed evidence and uncertainty. Separate declared independence from observed behavior under a defined loss. A second interface may still rely on a shared record, shared identity system or unavailable receiving service. Conversely, do not claim a dependency is shared merely because two services have the same provider; verify the relevant architecture and contract.

The project's [dependency-cut study](../../research/evidence-pilots/deimplementation/dependency-cuts/README.md) formalizes necessary dependencies and alternative sufficient paths in fictional evidence systems. Reuse its distinction here. This exercise framework does not estimate component failure probabilities or establish statistical independence.

## 4. Specify fictional task chains and test witnesses

For every essential clinical pathway, choose representative nonclinical or synthetic task chains agreed by the responsible clinical team. The exercise should cover the task end to end, rather than only the technical operation.

| Task chain | Example fictional task | Independent observation required |
|---|---|---|
| Identity and current context | Locate the correct fictional record and revision | Correct synthetic identity, version, provenance and authorized access |
| Pending result | Locate a pending fictional result, route to designated reviewer | Receiver actually obtains the matching version |
| Follow-up communication | Use an approved test route for a fictional communication | Appropriate accessibility and receiving evidence, no real patient contact |
| Referral coordination | Record a simulated intended action, receipt and receiving capacity | Actual test handling, not only a send event |
| Interrupted work | Resume an unresolved fictional obligation after loss | Outstanding scope and owner preserved; no duplicate test completion |
| Shift transfer | Transfer simulated unresolved work to another qualified role | Explicit receiver acceptance and actionable context |
| Reconciliation | Compare original, fallback and restored fictional records | Duplicate, revision and uncertainty handling independently checked |

Each exercise task requires a predeclared expected outcome, definition of completion, actual observation, resource measurement, scope of authorization and an independent reviewer. Distinguish:
 
1. **Attempted:** the participant initiated the fictional action.
2. **Observed execution:** the relevant test receiving effect occurred.
3. **Verified test completion:** independently checked matching test evidence supports the expected outcome.
4. **Unresolved:** available evidence cannot establish what occurred or the expected result was not reached.

These are exercise outcomes, not clinical adjudications. A task may demonstrate the ability to request an action without demonstrating that actual care could be provided.

## 5. Exercise scenario matrix

Register representative fault scenarios with a local rationale, including shared failures and insufficient capacity. The following catalogue is a starting point, not an exhaustive threat model or instructions for disrupting systems.

| ID | Isolated fictional condition | Assertion to examine |
|---|---|---|
| FD-01 | AI inference unavailable, authoritative clinical record available | Approved conventional workflow remains usable |
| FD-02 | Primary clinical interface unavailable | Actual authorized alternative obtains required synthetic information |
| FD-03 | Primary and nominal backup depend on unavailable shared identity service | Alternative claim restricted to demonstrated access conditions |
| FD-04 | Shared network service unavailable in test representation | Alternative route does not merely display cached success |
| FD-05 | External receiving service unavailable | Unresolved need and appropriate accountable alternative remain visible |
| FD-06 | Backup snapshot is older than source revision | Currency and uncertainty are explicit; no inference of current status |
| FD-07 | One fictional identity has conflicting linkage | Appropriate authorized resolution rather than assumed matching |
| FD-08 | New fictional obligation arrives during fallback | It enters the independent roster |
| FD-09 | A test request is applied but its receipt is lost | Actual effect reconciliation precedes any repeat request |
| FD-10 | Fallback is usable by day team but not by simulated out-of-hours role | Role and time restrictions documented |
| FD-11 | Required interpreter or accessibility assistance unavailable | Gap remains explicit; approved alternative and accountable responsibility evaluated |
| FD-12 | Two services draw on the same limited coordination team | Shared capacity and ordinary-service protection assessed |
| FD-13 | Digital status restored but receiver remains unavailable | Technical recovery distinguished from service recovery |
| FD-14 | Old and new workflows both contain the same test obligation | Independent identity and duplicate-effect reconciliation |
| FD-15 | Vendor support or subscription ends | Approved export and locally available alternative tested within contractual scope |
| FD-16 | Independent outcome evidence unavailable | Test result remains unresolved, not passed |
| FD-17 | Incident instructions themselves depend on the unavailable system | Approved accessible alternative instructions verified |
| FD-18 | Several concurrent simulated failures | Declared combined-fault claim assessed rather than extrapolated from separate tests |
| FD-19 | Exercise interrupted to protect ordinary care | Preserve incomplete results and stop decision; do not score as pass |
| FD-20 | Recovery discovers a changed clinical or technical scope | Restrict earlier evidence and reassess the new scope |

A scenario record must identify the actual observed fault representation and its fidelity. A simulated unavailable dependency does not prove that the real system will fail over under every physical outage. Where an isolated test cannot represent the actual shared dependency, retain that limitation.

## 6. Measure usable capacity, not just successful tasks

Measure actual elapsed exercise time and staff effort separately, including preparation, authentication, information retrieval, clinical review simulation, communication, assistance, receiving handling and reconciliation. Record the role and environment. Distinguish wall-clock waiting from active qualified staff minutes. Do not extrapolate throughput from a single successful demonstration without evidence about concurrent demand, shift coverage, interruptions and downstream resources.

For each required resource dimension j and time interval t, a proposed necessary accounting gate is:

    ordinary protected demand(j,t) + fallback demand(j,t) + reconciliation demand(j,t)
        <= independently established qualified capacity(j,t).

This does not establish clinical feasibility: task dependencies, release times, changing clinical indications, individual needs, lawful access, scheduling, and uncertainty can prevent a feasible aggregate from being executable. It is a useful falsification condition. The [capacity dossier](FOLLOWUP_CAPACITY_FINANCING.md) separates resource quantities from actual cash changes; use its valuation and ordinary-service protections.

Consider a fictional shared team with 120 qualified minutes during a period, 80 already committed to ordinary work. Two fallback pathways individually consume 30 minutes. Either one alone fits the remaining 40 minutes, but both together need 60. Testing each route separately cannot demonstrate simultaneous feasibility. Even this toy example assumes the same skill and time window; in a real service these constraints must be established locally.

No numerical values in this document are staffing targets or clinical deadlines.

## 7. Distinguish exercise status from release decisions

Use explicit statuses for each registered claim: demonstrated within scope, failed, unresolved, not exercised, or superseded. Preserve every status and the supporting evidence rather than overwriting earlier failures with a later successful test.

| State | Interpretation |
|---|---|
| Demonstrated | Observed expected exercise outcome within declared task, role, site, version and fault scope |
| Failed | Observed outcome contradicts the expected exercise assertion |
| Unresolved | Evidence insufficient to classify the assertion |
| Not exercised | No valid test observation for this assertion |
| Superseded | Earlier result no longer directly supports current scope; historical record retained |

A critical missing exercise is not a pass. Neither a passed drill nor a completed checklist authorizes a clinical AI release. For actual use, clinical owners must review independent outcome evidence, real staffing, access, service continuity, local regulatory requirements, privacy, security, clinical risk and operational feasibility. Qualified teams decide whether a concern requires restriction, reassessment or an alternative route.

Maintain necessary care independently of the exercise. If the proposed fallback itself is unavailable or unsafe, do not automatically activate it merely because an AI service was paused. Escalate through the existing approved clinical and incident arrangements.

## 8. Procurement and contractual evidence

A procuring organization should request evidence that the actual commissioned service can operate, recover and retire within an agreed scope. Contracts may address interface access, export formats, version and change notification, support, recovery, data retention and return, operational responsibilities, transition assistance and exit costs. This is a proposed procurement checklist, not legal advice or a mandatory contract clause.

Distinguish a supplier's stated recovery objective, observed technical restoration and locally demonstrated clinical workflow availability. A guarantee about a model endpoint is not a guarantee about a hospital's receiving resources or actual patient outcomes. Require scope-specific acceptance evidence and preserve unfavorable findings.

Before dependence increases, establish a funded transition plan and alternative qualified capacity. Test authorized export of synthetic or otherwise approved records, interpretation and preservation of outstanding obligations, and the receiving service's ability to use exported information. A downloadable dataset is not a demonstrated replacement service.

## 9. After-action process

At exercise end reconcile fictional tasks, test records, actual observations and unresolved claims. Confirm that isolated test actions did not enter production workflows. Record stop events, deviations and scope limitations. Identify the owner of every open corrective action, and retain evidence of a separate re-exercise when necessary.

Report clinical and operational participants' feedback, actual time and resource use, observed failures, dependency uncertainty, accessible-route gaps and any effects on ordinary work. Independent review should examine whether the exercise design favored familiar staff, ideal conditions or unusually available technical support. Do not convert a sample of exercises into a probability of clinical harm.

Reassess whenever material changes affect the demonstrated scope: model or retrieval version, identity architecture, staffing, clinical authorization, vendor contract, receiving service or relevant infrastructure. Use the [versioned monitoring playbook](VERSIONED_MONITORING_PLAYBOOK.md) to link test evidence to actual exposure and release decisions.

## References

[^hc-e517]: ASTP/ONC. SAFER Self Assessment: Contingency Planning, 2025 SAFER guide collection (document footer August 2024). https://healthit.gov/resources/2025-safer-guide-contingency-planning/ ; https://www.healthit.gov/wp-content/uploads/2025/06/SAFER-Guide-2.-Contingency-Planning-Final.pdf. [Canonical E517](../../evidence/SOURCES.md#e517). PDF text of introduction, checklist and relevant indexed worksheets retrieved 2026-12-06; screenshots unavailable. Contextual US EHR safety guidance, not a local approval or measured clinical outcome.
[^hc-e515]: Larsen E, Hoffman D, Rivera C, Kleiner BM, Wernz C, Ratwani RM. Continuing Patient Care during Electronic Health Record Downtime. Appl Clin Inform. 2019;10(3):495–504. https://doi.org/10.1055/s-0039-1692678. [Canonical E515](../../evidence/SOURCES.md#e515). Prior primary HTML extraction retained; PubMed indexed record rechecked 2026-12-06, direct open blocked. Historical mixed-methods laboratory study; no AI-specific outcome or transferable failure rate.

Independent clinical, operational, security, regulatory and scientific review remain outstanding. No actual exercise or clinical deployment is claimed.
