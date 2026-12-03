# Two-service discrete accounting model

## States

Each obligation has a unique integer identity, original service, class, birth day, due day, synthetic accessibility flag and resource vector. The four classes are ordinary work, short-window recovery, long-window recovery and independent audit. These names represent abstract deadlines, not medical urgency classifications.

At any point an obligation is queued at its origin, queued at the receiver after arrival, in transit, or completed. No obligation is silently discarded. A transfer changes location but not origin attribution, due day or ultimate ownership record. The model permits one-way transfer from site 0 to site 1, only for recovery classes and at most once per obligation. Ordinary work and audit remain local.

| Class | Reviewer | Coordination | Access support |
|---|---:|---:|---:|
| Ordinary | 1 | 1 | 0 |
| Short-window recovery | 2 | 1 | 1 |
| Long-window recovery | 1 | 1 | 1 |
| Audit | 1 | 2 | 1 |

A synthetic accessibility flag adds one access unit to every class. A capability restriction at the receiver can block short-window recovery with that flag. This is deliberately a stress mechanism, not a normative rule that such people should be denied transfers. A real network must provide appropriate accessible alternatives.

## Clock and sequence

For each integer day: initialize actual capacity after shocks; deliver due in-transit obligations to receiver queues; add new obligations if within intake window; dispatch each site's eligible work; attempt transfers of remaining origin recovery obligations; record queue state. Unused capacity expires at day end. Accepted transfers consume one transport slot and arrive after the fixed travel interval. They do not consume clinical service resources until actual completion.

The model does not model a transport fleet returning, medical supervision during transport, beds, continuous-time queues, partial service, treatment effects of transport, external records, patient refusal or clinical deterioration. No actual transfer is authorized.

## Reservation

The reserved policies check nominal receiving resources at arrival day, less a fixed reserve per role and outstanding reservation claims. Acceptance books a claim for that day; actual capacity can be disrupted. On arrival day, the claim is released when dispatch considers the obligation, whether or not it completes. An unsuccessful completion remains queued at receiver. No claim persists beyond the arrival day. Reservations are not guaranteed capacity and can displace receiver-origin work.

## Dispatch

A job can complete only if the receiver's capability allows it and every resource cost fits the residual vector. Costs are consumed together. Except for the acceptance-first comparator, audit work is blocked when previously considered clinical work remains unresolved that day. Policies sort differently, so this is not a universally optimal scheduling procedure. The strict gates test modeled late completion and open work, not actual clinical safety.

## Accounting

For each origin and class, created = completed + open. Late completions are a subset of completed; overdue open a subset of open. Accepted = arrived + in-transit. Transferred completion is a subset of arrivals and is attributed to the origin. Accessibility cohorts retain their own denominators. Conservation assertions are checked for every simulation.

Queueing and simulation methodology provides context for using simplified models carefully.[^hc-e579] A real transfer simulation may require explicit transport and destination scheduling; the hybrid COVID-19 simulation of Watzinger et al. demonstrates a substantially different domain-specific model.[^hc-e581] This package is independent and does not reproduce those algorithms.

## References

[^hc-e579]: Hu X, Barnes S, Golden B. Applying queueing theory to the study of emergency department operations: a survey and a discussion of comparable simulation studies. Int Trans Oper Res. 2018;25(1):7–49. https://doi.org/10.1111/itor.12400 [E579](../../../../evidence/SOURCES.md#e579).

[^hc-e581]: Watzinger S, Olave-Rojas D, Bathe J, Renner HJ, Wnent J, Hannappel L, Gräsner JT, Nickel S. A flexible hybrid simulation model for hospital capacity management through multimodal transfers of COVID-19 patients. Simulation Modelling Practice and Theory. 2025;144:103192. https://doi.org/10.1016/j.simpat.2025.103192 [E581](../../../../evidence/SOURCES.md#e581).
