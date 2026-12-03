# Failure modes, counterexamples and falsification

Proposed tests for local evaluation. Each row describes a hypothesis, a potential observation that would contradict it, and an operational response. These are not empirical findings.

| Hypothesis | Falsifying observation | Response |
|---|---|---|
| Repeated messages are redundant | A later message carries a material change in indication or urgency | Preserve distinct episode and test deduplication semantics |
| Lower alert volume preserves necessary care | Unflagged independently adjudicated actionable cases increase | Pause suppression and investigate missed detection |
| Greater acceptance means better care | Inappropriate actions increase among accepted alerts | Audit action appropriateness instead of clicks |
| Prioritization improves timely response | Time-critical work waits behind routine tasks | Restore protected routing and review priority rules |
| More signal detection helps patients | Additional work displaces unrelated necessary care | Reserve capacity and compare whole-pathway outcomes |
| Automation releases staff time | Review, rework and restoration consume the apparent gain | Measure all roles, redesign or retain simpler comparator |
| Work is safely handed over | Acknowledged sender transfer has no receiving owner | Require receiving acceptance and reconcile backlog |
| Rescue closes the incident | Care is restored late or without evidence of completion | Distinguish late restoration from timely care |
| Confidence predicts urgency | High-confidence routine message outranks uncertain urgent case | Decouple urgency from confidence |
| Stable average indicates equitable access | A subgroup has worse missingness or deadline completion | Stratify and narrow scope pending remedy |
| New version inherits safety | Routing, context or output semantics change | Repeat version-specific gate |
| Queue is healthy | Mean delay falls while oldest urgent cases remain unresolved | Inspect tail age and severity |
| Fallback is effective | Downtime leaves previous tasks unowned or duplicated | Conduct restoration drill and reconcile |
| AI adds value over rule reform | C fails to improve clinically meaningful endpoints versus B | Retain B unless new evidence changes decision |

## Counterexample exercises

1. An initially low-priority repeated item becomes urgent after new information. A duplicate key based only on alert type would hide the change; the versioned context contract must distinguish the new event.
2. A high-priority item is accepted by the wrong service. The sender sees acknowledgment, but no one can perform the required action. The episode remains pending until appropriate receiving ownership is confirmed.
3. A system reduces alerts by suppressing uncertain cases. Positive predictive value rises, but independently sampled unflagged episodes reveal omissions. The correct decision depends on all eligible opportunities.
4. A protected alert queue is fully served during a surge by drawing time from unrelated necessary care. The alert dashboard improves while the clinical service deteriorates. The intervention has not passed a system-level benefit gate.
5. A restored episode is completed after the approved clinical window. Counting restoration as timely completion would erase delay. Report both separately.
6. A vendor changes model or threshold without changing the user interface. Preserve exact version and review scope; the prior evidence does not establish safety of the new configuration.
7. A hospital has few observable adverse outcomes because follow-up is unavailable. A missing record does not establish no harm. Use an independent denominator and bounds.
8. A high-performing pilot uses a dedicated pharmacist who is absent at scale. Test receiving-role capacity explicitly before expansion.

## Negative-result policy

Register failed mechanisms, affected versions, denominators, known uncertainties and corrective actions. Preserve unsuccessful results alongside successful ones. Independent clinical review, local readiness and explicit authority are required before any progression. Do not retrospectively redefine actionable episodes or acceptable delays to make the experiment pass.
