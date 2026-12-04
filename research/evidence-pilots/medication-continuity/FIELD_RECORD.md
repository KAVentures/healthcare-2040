# Proposed field dictionary

Blank research template. Keep identifiable patient records in approved local systems, not in this repository.

| Field | Definition |
|---|---|
| episode/person/cluster key | approved pseudonymous links |
| eligibility_at_entry | eligible/ineligible/uncertain |
| assigned_arm | A/B/C regardless of use |
| source assertion ID/version | authoritative pointer, observed status/time |
| source availability | complete/partial/unavailable/unknown |
| medication mapping | approved normalized identity plus original assertion |
| actual use | patient/clinician verified/uncertain |
| indication and preference | authorized clinical record, unknown valid |
| candidate status | proposed/no proposal/abstained/failed |
| model/rule/workflow version | immutable identifiers |
| independent reference | warranted change/no change/uncertain |
| authorized decision | start/continue/change/stop/hold/defer/non-action under clinical authority |
| patient understanding | assessed/partial/unknown/declined |
| follow-up task | approved clinical window and scope |
| sender and receiving owner | accepted/declined/pending, timestamp |
| completion status | timely/late/legitimately cancelled/unresolved/unknown |
| potential and actual harm | separate severity and adjudication |
| withdrawal-related outcome | verified/unknown, clinical rubric |
| patient outcome and window | independently assessed |
| reference selection probability | known design weight |
| workload by role | reconciliation/review/communication/follow-up/rework |
| unrelated necessary care | independent sample link |
| access group | approved coding and privacy protection |
| correction and recovery | version lineage, owner, evidence |

Review record: date, versions, eligible patient and opportunity denominators, source missingness, sampled and verified cases, warranted and unwarranted changes, omissions, follow-up, severe possible and actual harm, patient preference/understanding, workload, access, independent dissent, decision and review expiry. Never upgrade unknown to negative because a reviewer is unavailable.
