# Discrete fallback work accounting

## Scope and state

The model has four queues: ordinary service, independent reference review, access-supported reference review, and recovery of an identified necessary service. Each queue is FIFO. Arrivals occur during a five-day fictional intake horizon; an optional no-arrival tail allows outstanding work to continue. Each day supplies a clinician resource and a separate accessibility resource. A modeled review or recovery consumes one clinician unit; access-supported review also needs one accessibility unit.

A shared interruption can reduce both pools. Recovery jobs originate only after a reference review with determinate evidence, using a fixed modular schedule. An unknown reference is removed from the review queue but recorded as an explicitly unresolved reference; it is never counted negative or completed care. It does not resolve in this small prototype. An actual clinical concern can exist before independent review and must be escalated appropriately; the synthetic generator does not represent that clinical workflow.

## Transition ordering

At each time step: set available capacity; add ordinary and review obligations; dispatch queues under the selected candidate accounting rule; record remaining queues, unresolved references, late completions and resource balances. A review can generate a recovery obligation on its completion day. A recovery completion is an abstract accounting completion, not actual observed care. Recovery may be served on the same day when the policy calls its queue again.

Each class preserves arrivals = completed + open. The independently reviewed count equals the two completed review queues. The modeled care-recovery count equals the completed recovery queue. Unknown references remain outside the completed-reference gate. The original review denominator is retained as reviewed plus open review; the recovery denominator is generated obligations, not all potentially needed care. This distinction prevents a policy that does no review from claiming no recovery need.

## Endpoints

Ordinary-clear requires no late ordinary completions or outstanding ordinary obligations. Reconciliation-clear requires no pending review, access review, recovery or unknown references. Clinical accounting gate requires no late or outstanding ordinary or generated recovery work; it does not assess unknown clinical needs. Joint-clear additionally requires reconciliation-clear. Late is completion at or after a fictional due interval. The exposure metric sums pending review, recovery and unknown counts at day end, not measured patient harm.

Ordinary backlog units sum outstanding ordinary queue counts across days, not causal displacement or elapsed patient-hours. Real displacement requires an appropriate counterfactual and independently measured necessary care.