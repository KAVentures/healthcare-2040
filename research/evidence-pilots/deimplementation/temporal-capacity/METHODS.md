# Discrete temporal accounting model

## State and clock

A finite integer day horizon H receives ordinary-care obligations (O), recovery obligations (R), and independent audit obligations (A). The model permits a follow-up tail with no new arrivals; it is a bookkeeping exercise, not a clinical forecast. Each class has a FIFO queue of arrival days. All arrivals at a day are available before service that day. Completion consumes integer units simultaneously from three nonfungible resource pools. Unused capacity expires at day end. There is no preemption, partial service, transfer, abandonment, or clinical severity model.

| Class | Reviewer | Coordination | Access support |
|---|---:|---:|---:|
| Ordinary | 1 | 1 | 0 |
| Recovery | 2 | 1 | 1 |
| Audit | 1 | 2 | 1 |

These costs are synthetic, not calibrated clinical workloads. A class can complete a case only when all required resources are available. Each completion decrements all three resource pools. Every class preserves arrivals = completions + open obligations. A completed case is late if completion day minus arrival day is at least the fictional deadline. An open case is overdue if the exclusive horizon end minus arrival day is at least that deadline. Late completed and overdue open cases are distinct. Neither count is patient harm.

## Demand and capacity

Ordinary arrivals include a periodic burst, recovery arrivals include a one-day burst, and audit arrivals continue through the intake horizon. Capacity shocks remove reviewer, coordination, or reviewer and access units during a declared interval. The same burst size affects demand and capacity loss; this is a stress coupling, not a fitted correlation. Different parameter combinations may generate identical traces. Role-specific capacities are clipped at zero. No unused capacity is transferable to other days or roles.

## Metrics

Report late completions, open obligations, overdue open, peak backlog, blocked days, audit pauses and used resource units separately. Clinical-clear means ordinary and recovery queues both end empty with no late completions. Audit-clear means the audit queue ends empty with no late completions. These are deliberately strict fictional accounting gates. A clinical-clear result does not establish safety or valid care, and an audit-clear result does not establish valid ascertainment.

Queueing models can simplify complex emergency operations and may disagree with simulation estimates; the review by Hu and colleagues provides methodological context.[^hc-e579] This prototype is neither a queueing-theoretic steady-state result nor a validated discrete-event hospital simulation. Validate real urgency, task duration, handoffs, carryover, skill requirements and patient experience independently.

## References

[^hc-e579]: Hu X, Barnes S, Golden B. Applying queueing theory to the study of emergency department operations: a survey and a discussion of comparable simulation studies. International Transactions in Operational Research. 2018;25(1):7–49. https://doi.org/10.1111/itor.12400 [E579](../../../../evidence/SOURCES.md#e579).
