# Candidate release and retention decision record

A blank proposal for local governance. Thresholds, action permissions, deadlines and statistical methods require independent approval before evaluating the candidate.

| Gate | Required evidence | Decision if inadequate |
|---|---|---|
| scope | intended use, population, permitted actions, comparator | remain research-only |
| data integrity | real-time schema/semantic replay, missingness, source freshness | repair pipeline and retest |
| independent reference | held-out sample, labels, maturity and uncertainty | acquire evidence |
| paired performance | material errors and discordance in both directions | narrow, revise or retain |
| subgroup | group denominators, prespecified margins, unknowns | restrict or investigate |
| clinical outcomes | independently assessed necessary care and serious harm | no expansion; clinical review |
| workflow | receiving capacity, escalation and unrelated care | redesign/resourcing |
| privacy and security | authorized access, provenance, incident response | suspend affected processing |
| recovery | compatible fallback, affected episode reconciliation drill | do not release |
| incremental value | actual benefit over simpler comparator and burden | retain current approved option |
| approval | named authority, scope, exposure, review expiry | no deployment |

A gate is pass, fail, inconclusive or not applicable with rationale. Inconclusive is not pass. A favorable aggregate metric cannot offset a failed serious-harm gate. Document independent objections and conflict of interest. For a candidate with no meaningful improvement, retention may be justified. For an incumbent with an infrastructure defect, retaining weights alone may not be safe; repair and validate the actual pathway. Compare candidate, incumbent, pipeline-only repair, simpler recalibration and approved non-AI fallback when relevant.

## Release packet

Include exact manifest, change reason, candidate and incumbent comparison, intended use, known failures, uncertainty, subgroup results, actual clinical and operational outcomes, response plan, training, rollback compatibility, affected-task inventory, deployment budget, review date and responsible owners. Do not publish patient-level data. A decision is version-specific and expires on material dependency change or the approved review date.
