# Patient flow and operational coordination

Proposed hospital operations design. Not a clinical priority algorithm.

## State-based operations

Use authoritative state from participating systems and human owners to distinguish physical from staffed capacity, planned from actual availability, admission decision from transfer, clinical readiness from discharge, and completion from a generated message. A state may be unknown. Avoid turning a forecast into a booking or an estimate into a commitment.

A coordination function can surface a queue, explain a bottleneck, prepare alternatives and route a resource decision to its owner. A dashboard is useful only if it supports actual action. C052 reports inconsistent command-centre results; ordinary improvement is an essential comparator.

## Capacity ledger

| Resource | Required distinction |
|---|---|
| ED | Assessment capacity and physical spaces occupied by awaiting admission |
| Ward | Staffed beds, actual occupancy, clinically ready but unresolved transitions |
| Diagnostics | Acquisition, interpretation and actual result response |
| Procedures | Teams, facilities, emergency reserve and recovery |
| Community | Actual accepting service, transport and appropriate support |
| Workforce | Paid hours, productive availability, work by role and shift |

The hospital cannot operate indefinitely at full utilization when arrivals and service times vary. Evaluate appropriate reserve and surge response with local experts. Do not infer an optimal occupancy from an aggregate model. Track cancellation and waiting distributions, not merely means.

## Comparative decisions

For a measured bottleneck, compare information improvement, physical and professional capacity, receiving service redesign and combinations. Model conservation to identify where queues migrate. Use actual patient outcomes before judging benefit. Track what work is newly enabled and what demand is displaced or excluded.

## Evaluation

Use an appropriately controlled design where feasible, with timestamp definitions, case mix, missingness and independent ascertainment. Include external arrivals, appropriate diversions, abandonment, recurrent episodes, waiting outside the system and whole-pathway outcomes in actual studies. The synthetic laboratory deliberately omits many of these; it supplies mechanism tests, not recommendations.

## Daily stock-flow companion

Use [WP023](../../research/working-papers/023-hospital-flow-conservation.md) and the [synthetic laboratory](../../research/simulations/hospital-flow/README.md) to investigate migration of unresolved work and recovery under assumed capacity. The model omits clinical priority, real waiting times and clinical effects. See [decision worksheet](QUANTITATIVE_DECISIONS.md) before considering local calibration.
