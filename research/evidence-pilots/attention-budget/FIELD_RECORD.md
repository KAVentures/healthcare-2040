# Field records and reporting

Blank templates for approved local research. No patient information in the public repository.

## Episode schema

| Field | Type / allowed values | Purpose |
|---|---|---|
| episode_key | local pseudonymous unique ID | unit of analysis |
| cluster_key / person_key | local pseudonyms | dependence and repeated events |
| assigned_arm | A/B/C | intention-to-treat |
| eligibility_at_assignment | yes/no/uncertain | all-opportunity denominator |
| event_source / event_time | versioned source and timestamp | provenance |
| context_version / age | version, duration | stale information |
| priority_reference | locally approved code/unknown | independent rubric |
| alert_delivered | yes/no/unknown | delivery failure |
| suppression_reason | duplicate/context/other/none/unknown | auditability |
| material_change | yes/no/uncertain | duplicate validity |
| assigned_role / transfer_acceptance | approved role, timestamp or missing | ownership |
| acknowledgment_time | timestamp/unknown | not action |
| required_action | independently adjudicated code/unknown | ground truth |
| action_time / action_status | timestamp, complete/late/incomplete/unknown | outcome |
| closure_evidence | source-linked local record or missing | verified resolution |
| harm_assessment | none observed/possible/confirmed/unknown | balancing endpoint |
| follow_up_status | complete/partial/unavailable | missingness |
| review_minutes / rework_minutes | nonnegative by role | workload |
| unrelated_work_sample | linked local sample or none | displacement |
| escalation and restoration | reason, owner, timestamps, state | rescue |
| model/rule/workflow version | exact identifiers | reproducibility |
| access group | approved local coding | equity |

## Shift summary

Record arrivals by priority, independently sampled actionable rate, duplicate count, unflagged actionable episodes, review minutes, total staffed capacity, unrelated demand and timely completion, overflow, unowned work, late restoration, missing outcome and staff feedback. Separate counts of alerts, distinct episodes, people and shifts. Record staffing changes, outages, shared resource demand and exceptional events. Report whether sampling probabilities and denominators were preserved.

## Governance meeting template

- Date and exact versions reviewed:
- Clinical owner and independent reviewers:
- Primary effectiveness and safety endpoints with intervals:
- Missingness bounds and known unverified cases:
- Severe missed-care or delayed-treatment cases:
- Unrelated work and staff burden:
- Access group outcomes and limitations:
- Restoration exercise result:
- Decision: continue, narrow, pause, roll back, or remain research-only:
- Owner, dissent, action due date and next review:

An aggregate score, favorable alert acceptance or positive synthetic result cannot compensate for a failed clinical safety gate.
