# Use the hospital flow model responsibly

Proposed operational research worksheet. No clinical triage, capacity target or staffing plan.

## Before modelling

Agree the service perimeter and reconcile observed waiting, assessment, disposition, boarding, ward occupation and actual exits. Define a staffed bed from actual resources rather than inventory. Separate clinical readiness, patient preference and unavailable receiving service. Include missing events, abandonment, death, diversion and recurrent episodes in an actual study. Assess the data quality of each transition and whether the same patient or episode is counted repeatedly.

## Compare candidate mechanisms

| Question | Required local comparison | Misinterpretation to avoid |
|---|---|---|
| Can cognitive work be reduced? | Actual role-specific time and correction | Automatically removing a paid shift |
| Can assessment improve? | Actual clinical outcome and complete care | More assessments are inherently better |
| Can boarding fall? | Transfer, waiting, appropriate care and downstream work | Fewer assessments presented as improvement |
| Can ward capacity expand? | Staffed availability, treatment and receiving services | Physical beds treated as staffed capacity |
| Can transitions improve? | Appropriate actual readiness, receiving care and patient outcomes | Earlier discharge assumed safe |
| Can resilience improve? | Actual fallback work and restoration | Server restored means care recovered |

## Calibration and validation

Fit baseline to observed flow conservation and actual capacity by time, role and case mix. Use independent held-out periods and compare a simple conventional flow model. Check tail distributions and bottlenecks, not only mean throughput. If clinical outcomes are unmeasured, do not impute benefits from simulated throughput. A model that matches average occupancy can still be wrong about queues or individual experience.

## Decision packet

Specify alternative configurations, actual resources, fixed and marginal costs, patient outcomes, uncertainty, clinical authority and independent evaluation. Examine demand surges and component failure. Discuss the model's assumptions with operations, clinical and receiving teams. A scenario that moves work to a different queue is not a complete improvement. Use the synthetic results only to generate questions for real research.
