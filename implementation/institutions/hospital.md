# The AI-native hospital

## Target operating model

A hospital is a coordinated physical care system supported by a shared information, intelligence and workflow layer. Its value lies in skilled teams, examination and procedures, diagnostics, beds, equipment, emergency response and treatment. AI may increasingly perform cognitive and coordination tasks, but it does not automatically supply these physical resources.

Organize the hospital around complete episodes, not isolated digital applications. Maintain local clinical responsibility and operational authority. A central coordination service may detect unowned tasks, forecast load and prepare proposals; it should not acquire unrestricted control over patient priorities or treatment.

## Layers

| Layer | Responsibilities | Initial implementation |
|---|---|---|
| Entry and emergency | Accessible intake, assessment and disposition | Context assembly, documentation, administrative handoffs |
| Clinical teams | Diagnosis, treatment, physical care and communication | Source-linked support, evidence retrieval, reviewed drafts |
| Diagnostics and procedures | Appropriate tests, results and intervention capacity | Queue visibility, result acknowledgment and scheduling |
| Hospital operations | Staffed beds, resources, demand and exceptions | Verified capacity map, accountable coordination |
| Discharge and transitions | Safe readiness, receiving team and follow-up | Structured handoff and persistent outstanding-action register |
| Assurance | Risk-specific validation and recovery | Independent tests, protected monitoring and incident learning |

## The coordination cycle

Observe demand and actual staffed resources; identify bottlenecks and exceptions; prepare possible actions under local rules; route to the accountable owner; confirm acknowledgment and resolution; update the state. Where administrative actions are validated and authorized, automate them within the exact scope. Clinical decisions require their separate approval and evidence.

Distinguish a physical bed from a staffed bed, a forecast from actual capacity, an accepted referral from completed care, a discharge prediction from clinical readiness, and a message from an acknowledged handoff. Missing data should prevent affected actions rather than silently default to success.

## Service-specific opportunities

Emergency departments: compare documentation improvement alone with combined bed and discharge coordination. Measure boarding, tails of waiting, time to appropriate treatment, missed care and staff burden.

Inpatient wards: evaluate task ownership, result follow-up, medication information preparation and discharge planning; preserve clinical decisions and patient-specific care. Include nursing and allied-health work.

Surgical services: evaluate administrative schedule preparation, cancellation causes, preoperative information availability and turnaround; account for anesthesia, recovery beds, staff and downstream constraints. Do not optimize the schedule against unvalidated clinical priorities.

Diagnostics: evaluate source-linked preparation, validated device support, and coordination of results and confirmatory services. Increased detection may generate additional appropriate or inappropriate demand.

## Evidence and counterfactuals

Existing command centre evidence E172–E174 is heterogeneous; E173 reports no consistent significant flow or data-quality benefit. Compare the proposed architecture against existing operations, a simpler dashboard, and conventional pathway redesign. Use independent prospective or credible time-series evaluation, measure implementation fidelity, and preserve clinical and workforce balancing outcomes. More alerts or higher occupancy are not independently proof of benefit.

## Readiness and exit

Require local authorization, identity and data integrity, real-time capacity definitions, receiving service responsibility, patient protections and rehearsed recovery. Clinical teams must be able to work through infrastructure failure. Scale only when observed benefit, cost, safety and access warrant it. Do not remove essential staffing based solely on a theoretical capacity model.

## Detailed companion

The [hospital 2040 package](../hospital-2040/README.md) expands the operating model into service modules, acceptance scenarios and a comparative programme. See the [hospital evidence update](../../research/evidence-reviews/2026-hospital-operating-model.md). No clinical authorization or deployment is claimed.
