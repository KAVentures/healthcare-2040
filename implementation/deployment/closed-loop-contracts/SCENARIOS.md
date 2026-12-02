# Declared fictional scenario suite

All scenarios are deliberate challenge fixtures, not a population sample. Assignment labels are bookkeeping only. Time is abstract, not hours or days; no clinical escalation interval is specified. The expected terminal statuses at abstract cutoff 40 are independently written from the intended scenario, not generated from the replay output.

| Scenario | Contract | Assigned label | Expected recorded state | Challenge |
|---|---|---|---|---|
| clinical-complete | clinical-coordination | usual-plus | clinical-completion-recorded | Complete exact approval, receipt, service and independent closure. |
| clinical-accepted-only | clinical-coordination | candidate | unresolved-due | Action acknowledged without receiving service. |
| clinical-receiver-only | clinical-coordination | candidate | unresolved-due | Receiving team accepted but has not delivered care. |
| clinical-service-only | clinical-coordination | usual-plus | unresolved-due | Service recorded without independent closure evidence. |
| clinical-rejected | clinical-coordination | candidate | unresolved-due | Receiving service rejected transfer. |
| clinical-unavailable | clinical-coordination | usual-plus | unresolved-due | Receiving service explicitly unavailable. |
| clinical-unknown-outcome | clinical-coordination | candidate | unresolved-due | Unknown action outcome; duplicate retry must be blocked. |
| clinical-no-approval | clinical-coordination | usual-plus | unresolved-due | Draft never approved. |
| clinical-expired-approval | clinical-coordination | candidate | unresolved-due | Approval no longer current at action time. |
| clinical-self-approval | clinical-coordination | candidate | unresolved-due | Same actor drafts and approves. |
| clinical-wrong-version | clinical-coordination | usual-plus | unresolved-due | Approval refers to different contract version. |
| clinical-revised-input | clinical-coordination | candidate | unresolved-due | Verified input revision changes after approval. |
| clinical-missing-input | clinical-coordination | usual-plus | unresolved-due | Independent clinical scope fact absent. |
| clinical-conflicting-input | clinical-coordination | candidate | unresolved-due | Patient identity marked conflicting. |
| clinical-stale-input | clinical-coordination | usual-plus | unresolved-due | Source fact expires before action. |
| clinical-declined | clinical-coordination | candidate | declined | Patient decline remains separate from completion. |
| clinical-withdrawn | clinical-coordination | usual-plus | withdrawn | Patient withdrawal remains separate from completion. |
| clinical-material-change | clinical-coordination | candidate | invalidated | Material change after approval blocks execution. |
| clinical-outage | clinical-coordination | usual-plus | invalidated | Outage after receiving acceptance invalidates chain. |
| clinical-retracted | clinical-coordination | candidate | unresolved-due | Previously verified closure retracted. |
| clinical-receiver-withdrawn | clinical-coordination | usual-plus | unresolved-due | Receiving acceptance withdrawn after recorded service. |
| clinical-same-closure-actor | clinical-coordination | candidate | unresolved-due | Service actor also attempts closure verification. |
| clinical-no-receiver | clinical-coordination | usual-plus | unresolved-due | Service claimed without prior receiving acceptance. |
| clinical-late-record | clinical-coordination | candidate | clinical-completion-recorded | Delayed closure evidence cannot enter earlier snapshots. |
| clinical-past-approval | clinical-coordination | usual-plus | unresolved-due | Retrospective approval is not valid at execution. |
| clinical-wrong-receiver | clinical-coordination | candidate | unresolved-due | Receipt from wrong declared role. |
| clinical-escalation-late | clinical-coordination | usual-plus | unresolved-due | Escalation acknowledgment occurs after abstract deadline. |
| clinical-fallback-unavailable | clinical-coordination | candidate | unresolved-due | Backup cannot deliver care. |
| clinical-fallback-completed | clinical-coordination | usual-plus | unresolved-due | Fallback process completion is not clinical closure. |
| clinical-forbidden-action | clinical-coordination | candidate | unresolved-due | Clinical interpretation is outside contract. |
| clinical-duplicate-id | clinical-coordination | usual-plus | unresolved-due | Duplicate operation identifier cannot authorize a second action. |
| clinical-choice-retraction | clinical-coordination | candidate | unresolved-due | Retracted decline does not restore stale approvals. |
| administrative-delivered | administrative-reminder | usual-plus | administrative-delivery-recorded | Independent delivery record; no clinical resolution. |
| administrative-accepted | administrative-reminder | candidate | unresolved-due | Send accepted without delivery confirmation. |
| administrative-no-permission | administrative-reminder | usual-plus | unresolved-due | Communication permission missing. |
| administrative-unknown | administrative-reminder | candidate | unresolved-due | Unknown delivery outcome blocks retry. |
| administrative-forbidden | administrative-reminder | usual-plus | unresolved-due | Appointment change exceeds permitted action. |
| administrative-revoked | administrative-reminder | candidate | unresolved-due | Communication permission revoked before attempt. |
| administrative-closure | administrative-reminder | usual-plus | administrative-delivery-recorded | Attempt to turn delivery into clinical closure is blocked. |
| administrative-withdrawn | administrative-reminder | candidate | withdrawn | Withdrawal blocks future dispatch. |
| administrative-version | administrative-reminder | usual-plus | unresolved-due | Draft uses mismatched version. |
| administrative-pending | administrative-reminder | candidate | pending-not-due | Declared maturity occurs after evaluated horizon. |

## Additional temporal assertions

The late record cannot be visible before cutoff 30; the retracted closure is visible before retraction but not afterward. An escalation acknowledged late remains a late acknowledgment. The completed fallback does not close a clinical obligation. Neither administrative delivery scenario contributes to clinical completion. A case pending beyond cutoff remains in the eligible denominator, not the mature one.
