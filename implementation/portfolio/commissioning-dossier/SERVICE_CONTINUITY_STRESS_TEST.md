# Essential service continuity during AI-native transformation

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

9 December 2026. Proposed operational design, not clinical guidance or deployment authorization.

WHO provides a facility continuity handbook for emergency preparedness and a broader health-system resilience toolkit.[^who1][^who2] The following original exercise applies the general continuity objective to technology-dependent care; it is not a validated WHO instrument.

## Commission the fallback as a service

Identify the essential clinical obligations independently of the AI system. For each, record the responsible team, authorized alternative, necessary information, physical resources, communication route, maximum clinically justified delay and escalation authority. A fallback that depends on the same identity provider, network or vendor is not independent of that dependency. Verify staffing and access at actual operating times, including nights and weekends. Never use a generic deadline in place of clinical prioritization.

| Failure | Immediate operational question | Recovery evidence |
|---|---|---|
| Model unavailable | Can qualified staff access original information and continue essential care? | Observed alternative workflow |
| Identity service unavailable | Can authorized staff safely establish patient identity? | Verified identity and access records |
| Incorrect model update | Can affected decisions be identified and independently reassessed? | Version-linked review and correction |
| Receiving team unavailable | Who accepts unresolved obligations? | Named acknowledgment and actual capacity |
| Funding interrupted | Which approved continuity resources remain available? | Committed budget and staffing |
| Patient communication unavailable | Is an accessible alternative available? | Actual receipt or documented unresolved status |
| Shared infrastructure failure | Which alternatives share the failed dependency? | Dependency inventory and independent exercise |

## Synthetic capacity calculation

Let backlog B start at 30 obligations. For each of six periods assume 20 new obligations and available qualified completion capacity of 10, 10, 25, 30, 35, 35. Under a deliberately simplified homogeneous fluid model, completed obligations equal min(B + arrivals, capacity); next backlog equals B + arrivals minus completions.

| Period | Arrivals | Capacity | Completed | Closing backlog |
|---|---:|---:|---:|---:|
| 1 | 20 | 10 | 10 | 40 |
| 2 | 20 | 10 | 10 | 50 |
| 3 | 20 | 25 | 25 | 45 |
| 4 | 20 | 30 | 30 | 35 |
| 5 | 20 | 35 | 35 | 20 |
| 6 | 20 | 35 | 35 | 5 |

The system remains behind even after capacity returns above demand. A technical recovery timestamp is not a clinical recovery timestamp. The model assumes all obligations interchangeable and immediately available; it cannot establish safe waiting, individual priority, clinical appropriateness or staff feasibility. Real services need separate queues, deadlines, qualified roles and patient-specific reassessment.

## Recovery decision record

Before resuming ordinary intake, reconcile the original eligible roster, outstanding obligations, duplicates, independently verified completed actions, patients unreachable and unknown status. Assign each unresolved obligation to an accountable receiving team. Document whether ordinary care was displaced and whether the alternative pathway actually worked for patients needing language or accessibility support. Retain the incident version and evidence. Do not equate an empty application queue with no outstanding clinical need.

## Acceptance exercises

1. Simulate an unavailable model while the record system remains available.
2. Simulate failure of both the model and its shared identity provider.
3. Simulate a clinically material erroneous output discovered after restoration.
4. Simulate a receiving team that cannot accept new obligations.
5. Simulate loss of the usual patient communication channel.
6. Simulate a funding interruption during an active care episode.
7. Simulate restoration with duplicate and missing records.
8. Simulate backlog exceeding qualified recovery capacity.

Each exercise requires a locally approved scenario, observable clinical-service completion criteria, named reviewer, evidence and corrective action. A simulated pass does not authorize live exposure.

## References

[^who1]: World Health Organization. Health service continuity planning for public health emergencies: a handbook for health facilities. 2021. ISBN 9789240033337. https://www.who.int/publications/i/item/9789240033337 . Official publication overview checked 2026-12-09; full handbook appraisal pending.
[^who2]: World Health Organization. Health systems resilience toolkit. 2022. ISBN 9789240048751. https://www.who.int/publications/i/item/9789240048751 . Official publication overview checked 2026-12-09; normative guidance, not AI intervention evidence.
