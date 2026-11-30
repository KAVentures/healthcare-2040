# Capacity-limited correction resolution laboratory

Continuation of the [correction accountability audit](../federated-correction-audit/README.md), for issues #19 and #25, with relevance to #18 and #20. All arrivals are stipulated valid correction obligations needing two sequential abstract work stages. The experiment asks how receiving capacity, outages, authorized alternative service and scheduling affect the backlog and closure accounting. No patient information, actual staffing data, clinical urgency classification, legal authority, clinical timing or routing recommendation.

The 1,800 deterministic configurations cross four demand patterns, five capacity patterns, three scheduling policies, three fixed scope arrangements, two disruption patterns and five alternative-availability delays. Each has 30 abstract ticks: 54,000 trace rows and 1,800 summaries. Delays are eligibility restrictions, not clinical targets. The 30-tick delay disables alternatives within the horizon. Each correction is an abstract unit of work; review and action each consume one unit at one service. Work is conserved, never abandoned or duplicated, and action requires review in a strictly earlier tick. Capacities are separate stage-specific resources. An alternative may perform either stage if permission and availability are stipulated. There is no modeled information-transfer latency beyond the eligibility delay, continuity penalty, joint resources, preemption, resubmission or new correction versions. All jobs arrive before tick 12 and have arbitrary observation windows of two, four or seven ticks; all due times are observable within the horizon.

The policies are arrival order, earliest synthetic due time, and largest abstract weight (with deterministic ties). For each ready job, the algorithm tries its home service then an eligible alternative with capacity. This is a greedy comparator, not an optimal scheduler or clinical priority rule. Abstract weights have no interpretation as patient worth, severity, or utility. See [data dictionary](DATA.md) and [results](RESULTS.md).

## Reproduction

    node research/simulations/correction-resolution-capacity/cli.mjs verify
    node research/simulations/correction-resolution-capacity/test_model.mjs
    node research/simulations/correction-resolution-capacity/cli.mjs summary burst
    node research/simulations/correction-resolution-capacity/cli.mjs case burst/asymmetric/arrival/local/outage/0

The exported functions were run in a JavaScript runtime before commit: 1449000 assertions, including independent reconstruction of per-tick stocks from the event ledger, capacity and permission checks. Node filesystem reproduction supplied but not executed here. The data are generated mechanism examples, not independent samples. No clinical deployment is authorized.
