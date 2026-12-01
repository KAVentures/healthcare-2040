# Operational recovery and continuity frontier

Continuation of the [adaptive local rollout](../adaptive-local-rollout/README.md) and [dependency resilience](../dependency-resilience/README.md) laboratories. Tests the distinction between withdrawal of an intervention, funding a retirement action, actual fallback availability, primary-service restoration, and clearance of inherited work. Research-only arithmetic. No patient data, real service reliability, clinical timing, routing, staffing or financial recommendation, or clinical authorization.

## Mechanism

Two invented services receive ordinary work throughout 64 ticks. Each starts with a stipulated ordinary backlog. An incident begins at tick 12. Service 0 is affected in all cases; service 1 is affected only under the regional-shared dependency. Each affected service inherits a fixed, separately counted set of unresolved handoff obligations, requiring reconciliation (two work units) followed by action (one work unit in a later tick). Ordinary work requires one unit. No clinical priority, death, abandonment, repeated correction, heterogeneous clinical harm, transfers or individual waiting-time distribution is modeled. The primary service is unavailable for a stipulated duration, and manual fallback is only eligible during that outage if its activation delay and dependency condition are met. Independent manual dependencies are available immediately after activation delay; shared dependencies block manual readiness for at least the first half of the outage. These are toy external readiness rules, not predictions or legal permissions.

All routes and tasks draw from the same local staff budget. Manual work has its own cap and cannot add capacity on top of a ready primary route. A separate finite incremental account pays a four-unit activation cost, one per active period and a reserved two-unit retirement cost. No borrowing, inflow or other liabilities. A manual route is retired when primary readiness returns, dependency readiness is lost, or operations would exhaust the retirement reserve. It never restarts in this horizon. Primary capacity and its funding are stipulated separately. A restored site requires primary readiness and clearance of inherited handoff work, not necessarily clearance of all ordinary work. The restore tick is the first such observation after the incident; the outstanding ordinary stock is recorded at that tick. A restoration is an arithmetic predicate, not proof of clinical continuity.

The grid crosses four ordinary demand patterns, eight three-level context axes and four policies. 104976 runs produce 6718464 time-period records (13436928 site-period observations), with 78732 matched comparisons against no fallback. Policies compare no fallback, ordinary-first fallback, handoff-first fallback, and alternating order; the latter two also change task order when primary service is available. The scheduling comparators are not medical priority rules and do not optimize outcomes. No probabilities are assigned. See [data dictionary](DATA.md) and [results](RESULTS.md).

## Reproduction

    node research/simulations/operational-recovery-frontier/cli.mjs verify
    node research/simulations/operational-recovery-frontier/test_model.mjs
    node research/simulations/operational-recovery-frontier/cli.mjs summary steady
    node research/simulations/operational-recovery-frontier/cli.mjs trace steady
    node research/simulations/operational-recovery-frontier/cli.mjs comparison uneven
    node research/simulations/operational-recovery-frontier/cli.mjs case steady/36/3/regional-shared/4/12/6/8/24 handoff-first

121369105 explicit consistency assertions executed in JavaScript, including independent allocation and stock reconstruction, funding and lifecycle invariants, availability, nonnegative capacity, stage ordering and named adversarial examples. The full trace is generated on demand; sixteen CSVs contain all matched comparisons, selected site-period traces and aggregates. Node filesystem reproduction and independent review remain outstanding. Not a validated recovery plan or deployment system.
