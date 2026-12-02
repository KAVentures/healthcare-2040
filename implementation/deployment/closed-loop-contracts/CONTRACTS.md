# Versioned proposed action contracts

These definitions are for synthetic research only. They refine the existing [workflow and action record](../WORKFLOW_RECORD.md) and [autonomy ladder](../../../governance/AUTONOMY.md). The A designation is an upper design scope, not an actual authorization or risk rating. No real data, messages, tasks or clinical decisions are permitted by this repository.

## administrative-reminder @ 0.1.0

**Purpose:** Prepare and simulate an approved reminder for an existing appointment without making clinical changes.

| Field | Declared scope |
|---|---|
| Autonomy design ceiling | A3 |
| Accountable role | administrative-owner |
| Independent approval role | administrative-reviewer |
| Receiving role | administrative-team |
| Backup role | service-supervisor |
| Required input facts | identity, appointment, contact-preference, communication-permission |
| Permitted simulated operations | draft-reminder, dispatch-reminder |
| Explicitly forbidden | change-appointment, infer-urgency, offer-treatment, close-clinical-obligation, change-contact-details |
| Explicit approval bound to draft, action, version and expiry | dispatch-reminder |
| Closure evidence | delivery-confirmed |
| Requires accepting receiver | false |
| Clinical obligation closure tracked separately | false |

**Exclusions:** unverified or conflicting identity, missing or withdrawn permission, out-of-scope patient, stale inputs, unavailable service, unavailable responsible reviewer, unresolved security or material change. An approval is valid only for the exact version, draft, action and observed input revision; no automatic continuation on materially changed input.

**Recovery:** unknown execution outcome requires reconciliation using independently verified operation evidence, not blind retry. Duplicate operation keys must not be interpreted as two successes. A fallback attempt is not evidence that care occurred. The system never treats administrative success, contact, acknowledgment, booking or task closure as independently verified clinical resolution.

**Evaluation:** predeclare eligible denominator, completion endpoint, adverse effects, patient choice, time windows, conventional comparator, actual workload, fallback resources and subgroup denominators. Review source record, local authority and real receiving capacity separately.

## clinical-coordination @ 0.1.0

**Purpose:** Prepare a draft follow-up coordination task for an already adjudicated obligation; independent human authority remains required.

| Field | Declared scope |
|---|---|
| Autonomy design ceiling | A2 |
| Accountable role | clinical-owner |
| Independent approval role | authorized-clinician |
| Receiving role | receiving-team |
| Backup role | clinical-supervisor |
| Required input facts | identity, adjudicated-obligation, responsible-service, patient-preference, clinical-scope |
| Permitted simulated operations | draft-coordination, submit-coordination |
| Explicitly forbidden | interpret-result, infer-urgency, order-treatment, change-clinical-priority, close-clinical-obligation |
| Explicit approval bound to draft, action, version and expiry | submit-coordination |
| Closure evidence | receiver-accepted, service-completed, closure-verified |
| Requires accepting receiver | true |
| Clinical obligation closure tracked separately | true |

**Exclusions:** unverified or conflicting identity, missing or withdrawn permission, out-of-scope patient, stale inputs, unavailable service, unavailable responsible reviewer, unresolved security or material change. An approval is valid only for the exact version, draft, action and observed input revision; no automatic continuation on materially changed input.

**Recovery:** unknown execution outcome requires reconciliation using independently verified operation evidence, not blind retry. Duplicate operation keys must not be interpreted as two successes. A fallback attempt is not evidence that care occurred. The system never treats administrative success, contact, acknowledgment, booking or task closure as independently verified clinical resolution.

**Evaluation:** predeclare eligible denominator, completion endpoint, adverse effects, patient choice, time windows, conventional comparator, actual workload, fallback resources and subgroup denominators. Review source record, local authority and real receiving capacity separately.

## Boundaries

The executable model is a structural, abstract-clock prototype, not an access-control system. A declared string is not authentication. Role names do not establish licensing, legal permission or competence. Actual clinical urgency, privacy, appropriate care, escalation intervals, content and patient eligibility require qualified local review. All deadlines in examples are invented.

## References

Project design dependencies: [workflow record](../WORKFLOW_RECORD.md), [gate record](../GATE_RECORD.md), [autonomy](../../../governance/AUTONOMY.md), [scope audit](../../responsibility-2040/scope-audit/README.md), [follow-up evidence pilot](../../../research/evidence-pilots/follow-up/README.md). No new empirical effect estimate or legal assertion is made.
