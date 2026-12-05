# Proposed migration acceptance dossier

Research and implementation review guidance only. No clinical authorization or conformance claim.

## Distinct gates

| Boundary | Evidence required |
|---|---|
| Initial state | Independently verified active effects, unresolved original care, version and observation time |
| Old and new contract | Actual prerequisite meanings, current applicability, receiving owners and authority |
| Immutable constraints | Which active effects cannot be removed and which additions are prohibited, why and by whom |
| Resource constraints | Qualified nonfungible capacity and actual time-indexed service obligations |
| Continuity | Local requirements for preserving necessary service at each intermediate boundary |
| Joint state | Evidence that both old and new rules apply at the proposed activation state |
| Permitted transitions | Actual receiving-operation semantics, authorization, failure behavior and indivisibility if claimed |
| Activation | Verified valid state, supported pending-request handling and version boundary |
| Outcome | Independently measured completed care and accountable unresolved needs |

Do not silently infer that a final configuration can be reached safely. The mathematical distinction between configurations and transformation rules is well established.[^hc-e645] The local review must establish the actual graph, effects, capacity, intermediate states and clinical governance separately. Application-specific compensation cannot be assumed to undo a physical or historical event.[^hc-e644]

## Adversarial acceptance catalogue

| ID | Test | Diagnostic |
|---|---|---|
| EM-01 | New-only valid endpoint violates old rule | Distinguish atomic replacement from joint activation |
| EM-02 | Old and new DAGs have opposing edges | Detect union cycle; avoid unjustified shared ordering |
| EM-03 | Locked item requires forbidden prerequisite | Record no valid joint endpoint where applicable |
| EM-04 | Fixed count forbids any single change | Do not assume sequential reachability |
| EM-05 | Nominal count permits an exchange, resource vector does not | Check each actual dimension separately |
| EM-06 | Valid endpoints separated by insufficient capacity or service coverage | Retain infeasible path result |
| EM-07 | Only a multi-operation atomic move passes modeled gates | Independently establish real atomic capability or reject the inference |
| EM-08 | Partial completion of purported atomic move | Evaluate actual intermediate failure and recovery |
| EM-09 | Qualified capacity changes before execution | Renew evidence and assess actual constraints |
| EM-10 | Required service floor cannot be measured | Retain unknown status, no readiness claim |
| EM-11 | Authority changes after path selection | Check at receiving boundary |
| EM-12 | Old request remains in flight at activation | Establish withdrawal and applicable version |
| EM-13 | Digital migration succeeds but original care remains open | Verify care independently |
| EM-14 | Migration consumes ordinary-care resources | Measure local displacement and escalation |
| EM-15 | No valid transition exists | Preserve conventional care and accountable unresolved state |

EM-01 through EM-07 have related mathematical mechanisms. EM-08 through EM-15 require additional mechanisms, actual evidence or independent clinical evaluation. None is a passed real-world test. Do not use real patients or destructive clinical actions in synthetic testing. Do not delay necessary care for a migration experiment.

## References

[^hc-e645]: Nishimura N. Introduction to Reconfiguration. Algorithms. 2018;11(4):52. https://doi.org/10.3390/a11040052. [Canonical E645](../../../evidence/SOURCES.md#e645). Publisher Sections 1–2 and bibliographic record checked 2026-12-05 for feasibility, adjacency, reachability and shortest transformations. Mathematical context only.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Source rechecked 2026-12-05 for application-specific recovery, concurrent changes and interrupted compensation. Vendor engineering guidance, not a clinical standard.

Neither source establishes the invented fixture parameters, clinical effects or production safety. Independent appraisal remains pending.
