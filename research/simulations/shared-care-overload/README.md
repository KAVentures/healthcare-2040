# Shared-care overload laboratory

Continuation of the [correction-resolution laboratory](../correction-resolution-capacity/README.md), for issues #18, #19, #20 and #25. The previous experiment assumed separate review/action resources and a finite arrival burst with complete eventual resolution. This experiment adds sustained arrivals and a shared staff pool for ordinary service, correction review, and correction follow-through. All units, staff budgets, due ticks and permission patterns are fictional. No actual medical advice, staffing rule, clinical priority or deployment authority is supplied.

## Design

Two services share their own integer staff capacity across three work stages: ordinary one-stage work O, correction review R, and correction action A. A correction requires a review at an earlier tick. Each job consumes at most one unit per tick. Ordinary jobs may only use their home service; a correction can use an externally stipulated alternate scope (local, reciprocal, or one-way from home 0 to service 1). The greedy scheduler prefers home then alternative capacity and sorts by arrival order, ordinary-first, or correction-first. No comparator is claimed optimal. Both classes continue arriving through tick 99. Jobs stay open until completed; no death, abandonment, escalation, repeated amendments, overhead, variable work durations, or clinical heterogeneity is represented. Each synthetic deadline is arbitrary. No conclusion about real clinical urgency follows.

The full factorial crosses four ordinary-demand patterns, two correction-load patterns, four capacity patterns, three scheduling policies, three scope arrangements and three outage patterns: 864 configurations with 100 ticks each, or 86,400 trace records plus 864 summaries. An ordinary-only reference with the same demand, capacity and outage pattern supplies 48 additional summaries. It removes correction work by construction; it is not a forecast or a causal estimate. Comparing against it isolates displacement inside this particular model, not the value of correction work or changes in patient health.

A deadline is fully observed if it falls before tick 100. Timely, late and overdue-open outcomes use that denominator; completion and open stock use all arrivals. A job whose due time is beyond the horizon is not counted as timely even if already complete. The model separately reports this not-fully-observed group. See [data dictionary](DATA.md) and [results](RESULTS.md).

## Reproduction

    node research/simulations/shared-care-overload/cli.mjs verify
    node research/simulations/shared-care-overload/test_model.mjs
    node research/simulations/shared-care-overload/cli.mjs summary steady high
    node research/simulations/shared-care-overload/cli.mjs case steady/high/balanced/oldest/local/none

5762352 explicit assertions executed against the exported functions in a JavaScript runtime. Independent ledger reconstruction checks stocks, event uniqueness, scope, strictly ordered stages, deadlines and shared capacity. The Node filesystem CLI is supplied but not executed here. All rows are generated and deterministically reproducible, not independent samples. No clinical deployment is authorized.
