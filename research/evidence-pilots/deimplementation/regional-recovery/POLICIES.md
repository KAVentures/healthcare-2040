# Comparative dispatch and reservation rules

These are fictional accounting policies, not clinical advice. Local clinical priority and transfer decisions require qualified clinicians and patient-specific evaluation.

| Policy | Local dispatch | Cross-service transfer |
|---|---|---|
| local | Class order, then FIFO | None |
| accept-first | FIFO across classes, including audit | Accept when transport and capability available; no receiver reservation |
| reserved | Earliest fictional deadline, audit last; due inbound reservations first | Reserve nominal receiver capacity less protected amount |
| deadline-reserved | Same dispatch as reserved | Additionally reject arrivals at or after original fictional due day |
| protected-local | Earliest fictional deadline, audit last | None |

The local and protected-local policies separate the effect of queue ordering from transfer. Reserved and deadline-reserved compare the effect of admitting a transfer whose travel interval makes it impossible to complete before its original due day. Accept-first intentionally permits administrative acceptance without adequate receiving proof and is not an admissible clinical rule.

## Non-compensating constraints

Preserve clinically appropriate urgency and ordinary service before discretionary audit. A destination must have appropriate capability, actual staffed availability, accessible communication and an accountable receiving owner. The model's fixed reserve is merely a planning constraint. It does not certify receiver readiness or a safe transfer.

## Heterogeneous costs

A completed job consumes all required reviewer, coordination and accessibility units. Unused capacity in one role does not substitute for another. Priority by nominal due date is not a treatment decision. Sorting inbound reservations first can itself displace receiver-origin obligations, which the model reports separately.

## No silent cancellation

If a transfer cannot complete, the job remains open. If a simulated due date has passed, late completion is still counted as completion and as late. In real care, urgency and available alternatives must be reassessed, not simply denied due to a model threshold. A short-window case is a fictional label, not a clinical triage category.
