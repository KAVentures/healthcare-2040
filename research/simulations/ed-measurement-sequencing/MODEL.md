# Conservation-based pathway laboratory

## System

Model two artificial population groups, each split into three fixed routes: assessment then exit, assessment then inpatient bed followed by direct exit, and assessment then inpatient bed followed by community-dependent exit. Route membership is assigned at arrival and is not changed by the intervention. This omits diagnostic errors, uncertain diagnoses, clinical priorities and changing needs. Groups A and B have no real demographic identities. All counts are integers solely for accounting.

On each of 28 days, new arrivals enter a six-class assessment queue. Ward occupants mature after a fixed two-day model stay and enter ready stocks. Direct and community-dependent ready stocks exit subject to separate service limits. Existing boarding stock transfers into free staffed beds; the remainder reduces assessment opportunities by one unit per five boarders. Assessment advances up to its daily capacity. Direct-route episodes exit; admission-route episodes enter boarding. Remaining free beds accept additional boarding episodes. The precise sequence is a modeling convention; it is not a hospital protocol. No actual discharge or admission decision is represented.

The ward capacity is an integer stock limit shared by active and ready occupants. The two-day lag is invented, not clinical length of stay. Adding staffed beds increases the limit after the registered activation delay. No intervention reduces the bed limit below existing occupancy. For each stage, a round-robin count allocation starts at the day-indexed class offset and serves available classes until the stated capacity is exhausted. This synthetic allocation has no acuity or priority information and must not be used to allocate care.

## Outcomes

For each group and day, record assessment queue, boarding, ready-to-exit queue and active ward stock. Sum end-of-day stocks to get exposure proxies. The total stock includes active ward care, which is not necessarily undesirable in real life; the proxy is deliberately limited to illustrating the operational trade-offs of the model. Separate assessment, boarding and ready exposure are available. At horizon, report unresolved stock and completed episodes by group. No unserved episode disappears.

Conservation for each route is arrivals = completed exits + assessment stock + boarding + ready + active. Assert equality and nonnegative integer stocks daily. Assert the bed capacity limit. Count transfers and assessments separately from completed exits; these are not interchangeable. Daily snapshots are not exact person-days or patient-level time distributions. End-of-horizon stock is retained and optionally penalized in the decision score; this avoids treating a backlog as harmless merely because the observation ends.

## Intervention mechanisms

Five binary actions can be combined: AI-supported assessment (cost 2), conventional workflow redesign (2), staffed beds (3), community capacity (3), discharge coordination (2). Costs are stipulated budget units. AI changes assessment capacity by +8 if the stipulated reliable regime holds and -3 in the low-benefit/overhead regime. Ordinary redesign adds five assessment units. Beds add ten stock units. Community expansion adds four community exit opportunities per day. Coordination adds three direct and one community exit opportunity. These mechanisms are assumptions, not estimated effects. No action creates free clinicians or staff; actual workforce feasibility is outside the laboratory and must be a separate gate.

The model explicitly excludes clinical severity, mortality, clinical correctness, patient-level queues, treatment delays, return visits, patients leaving before evaluation, demand response, elective workload, adverse effects, multi-hospital referral, staffing shifts, and financial or legal constraints. A policy ranking from this model is not a clinical recommendation.
