# Exhaustive finite schedule design

The exercise enumerates all permutations of eight operations: two worker claim attempts, two initial delivery attempts, a correction, two repeated delivery attempts and either a second correction or a conflict. Operations may be attempted before their prerequisite claim exists; in that case they have no effect. This represents a bounded abstract scheduler, not eight real concurrent processes.

Each ordering is crossed with two lease lengths, two operation rates per modeled day, three acknowledgement modes and two final-event types. Each context runs all four policies. No probability distribution is assigned. Different parameter combinations may produce identical state traces.

A modeled day is floor(operation position / rate). Claims expire at the declared day boundary. An operation that does not acquire a lease leaves its worker's previous snapshot unchanged. A successful claim captures the current source revision and current fence.

After the scheduled operations, a fresh claim and delivery are attempted after sufficient modeled time for lease expiry if no conflict exists. This tests convergence under a deliberately favorable recovery assumption. Conflict runs receive no automatic fresh reconciliation.

The experiment does not sample actual network faults or measure latency. It does not simulate continuous clocks, transport, clinical deterioration, database crashes, concurrent physical writes or partitions. The entire finite grid is reproducible with the supplied JavaScript model.