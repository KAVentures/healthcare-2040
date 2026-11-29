# Minimum pathway measurement dictionary

All measurements need an owner, collection protocol, units, interval, denominator, missingness, scope, source provenance and privacy controls. Use aggregated or synthetic data in the public repository. Do not collect identifiable information merely because it might be analytically useful.

| Variable | Unit / definition | Cautions |
|---|---|---|
| Requests | Unique eligible service requests per period | Separate duplicate requests, unmet need and repeat visits |
| Arrivals | Episodes entering defined boundary per period | Distinguish referrals, walk-ins, scheduled visits and no-shows |
| Completions | Appropriate episodes reaching defined endpoint | A routed patient is not necessarily a completed episode |
| Staff availability | Productive staff-hours by role, skill and shift | Exclude leave, unavailable time; measure unpaid work separately |
| Room/bed availability | Staffed usable room/bed-hours | Physical beds are not always staffed capacity |
| Work per episode | Direct and indirect resource minutes by stage/role | Account for rework, cases needing multiple resources |
| Elapsed time | Timestamp difference between defined events | Waiting is not equivalent to staff work; censor at study cutoff |
| Queue | Waiting count at fixed interval or time average | Include priority and cases transferred outside boundary |
| Boarding | Decision to admit to physical transfer under local definition | Report exclusions, pediatric/psychiatric and other pathway differences |
| Service time | Distribution of productive processing time | Report median and tails, not only mean |
| Tool exposure | Assigned, eligible, used, successfully completed | Distinguish intention-to-treat and treatment received |
| AI review | Human or other monitoring time per case | Include alerts, false alarms, corrections and escalation |
| Rework | Repeat resource demand attributable to correction or failure | Do not count as additional appropriate episodes |
| Quality | Task/pathway-specific valid outcome | Use blinded adjudication when feasible |
| Serious harm | Adjudicated events by severity per defined exposure | Include uncertainty, reporting completeness and time horizon |
| Patient experience | Prespecified accessible measures | Include language, disability and non-digital access |
| Workforce experience | Validated wellbeing measures, overtime and workload | Capture effects on every affected professional group |
| Cost | Currency and price year per period or episode | Separate payer, provider, patient and societal perspectives |
| Opportunity cost | Value of feasible displaced alternatives | Do not assume released labor is immediately cashable |
| Equity | Access, quality, harm and burden by prespecified subgroup | Protect privacy; report missingness, small samples and uncertainty |
| Fallback | Time and success of safe continuity when AI unavailable | Exercise downtime and recovery before scaling |

## Example episode event model (proposed)

Each episode may have multiple events with consistent clock semantics: request, booking, arrival, triage, clinician contact, test order, specimen, result, decision, transfer/discharge, follow-up acknowledgment and closure. An event record has pseudonymous local episode identifier, event type, timestamp/time zone, service, source system, status, actor role and provenance. Local privacy governance determines whether linkage is lawful. Publish aggregated durations and synthetic fixtures, not individual records.

Use consistent cohort entry/exit. For unfinished episodes, do not discard long waits simply because they were incomplete at cutoff; use suitable censoring-aware methods and report backlog separately. Avoid changing definitions mid-study without documenting a version.
