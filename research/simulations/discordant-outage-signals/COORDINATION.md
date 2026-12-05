# Proposed versioned regional coordination dossier

## Separate records

| Record | Minimum proposed fields |
|---|---|
| Decision episode | Stable ID, service boundary, time window, owner, eligible obligation roster |
| Outage status | Source, actual status evidence, version, uncertainty, time |
| Signal delivery | Site, received content, receipt time, version, missingness, consistency |
| Resource availability | Qualified resource, interval, unit, capacity, current owner, verification |
| Protected service | Existing obligation, required capacity, actual owner, verification |
| Prepared alternative | Version, scope, prerequisites, training, authorization and receiving dependency |
| Proposal | Site, visible signal, decision timestamp, alternative, unresolved inputs |
| Admission | All proposals, verified joint capacity, decision, rejected proposals, expiry, owner |
| Execution | Actual start/end, capacity change, execution evidence, deviation |
| Reconciliation | Unresolved obligations, receiving owner, fallback, independently confirmed completion |
| Correction | Revision, affected records, discrepancy, reviewer, follow-up owner |

A signal's creation record is not proof every site received it. A capacity record is not proof the capacity remained available at execution. An admission decision is not proof a patient received completed care. Preserve all three distinctions.

## Research acceptance gates

- Validate that all observations used by a policy were available to the relevant decision owner before the decision.
- Check every included joint signal vector and shared-resource demand; avoid relying on pairwise approval.
- Verify that ordinary-care resources and qualified receiving capabilities have not been double counted.
- Preserve hard clinical eligibility and local authorization separately from mathematical resource feasibility.
- Record the complete set of affected obligations when proposals are refused, revised or substituted.
- Test the verification-to-use interval, actual capacity changes, version inconsistency and common dependencies.
- Keep an accountable conventional route and escalation for unresolved care.
- Obtain independent local review before any clinical exposure.

## Failure register

| Proposed failure | Research evidence to collect |
|---|---|
| One service sees old version | Per-site receipt and decision timestamps |
| Message never arrives | Explicit missing delivery record |
| All sites agree on wrong status | Independent outage ascertainment |
| Actual simultaneous demand exceeds plan | Full resource-owner ledger |
| Guard has stale capacity | Verification and execution capacity snapshots |
| Guard rejects necessary obligation | Clinical owner, actual alternative, independent completion |
| Shared fallback unavailable | Qualified capacity, receiving acceptance and unresolved roster |
| Apparent recovery hides unfinished care | Independent follow-up and reconciled denominator |
| Priority mechanism harms a group | Patient-level and subgroup outcome data |

The proposed dossier is not an implementation of a distributed reservation protocol or clinical standard. A real architecture requires separate transactional, authorization, privacy, reliability, human-factor and recovery evaluations. No identifiable patient records belong in this repository.
