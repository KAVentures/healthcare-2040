# Three-service disruption accounting

## Scope

Three synthetic sites have separate integer resource capacity per day. Site 0 originates recovery referrals; sites 1 and 2 provide possible destinations and have their own ordinary and recovery workloads. Site 1 can share a capacity shock with site 0. The third service has separate modeled capacity, not demonstrated real-world independence.

Each job has origin, class, birth and due day, access flag, current state, destination and attempt number. Ordinary and audit jobs are not transferred. Recovery jobs can have at most two attempts. The arbitrary access flag adds one resource unit; a capability restriction may exclude site 1. This is a stress test of accessibility constraints, not a recommendation to exclude patients.

## Time ordering

At each integer day:
1. Set actual capacity and apply the declared disruption.
2. Resolve eligible interruption holds back to the origin queue after a fictional reconciliation delay.
3. Process scheduled transport arrivals or deterministic interruptions.
4. Process waiting acceptances: cancellation or actual departure.
5. Generate new ordinary, recovery and audit obligations during the intake window.
6. Dispatch locally by fictional due order, audit after clinical work.
7. Refer remaining eligible origin recovery jobs, limited by modeled transport slots.
8. Preserve all outstanding queues, accepted and in-transit attempts, and unresolved interruption holds.

A transfer accepted on day d can depart at d+1, then arrive after a fixed travel interval. Accepted jobs remain outstanding. Cancellation returns an obligation to the origin queue without claiming completion. An interruption enters a hold and cannot be re-referred until the model's reconciliation event. The hold assumes eventual verified return to origin for simplicity; actual transport incidents may require a different clinical response. The model omits transport fleet routing, vehicle availability at departure, actual geography, bed occupancy, deterioration and real-time clinical urgency.

## Resources

A single integer service resource at each site is used in this extension to isolate process failure. It is not a claim that roles are interchangeable. The earlier multi-resource model addresses separate roles; integrating both is future work. Ordinary and audit tasks cost one plus any access unit; recovery costs two plus any access unit. Capacity is consumed only on actual modeled completion. Unused capacity expires daily. Transport slots limit accepted attempts that day, not the concurrent fleet.

## Conservation

Created obligations = completed + open. Clinical obligations obey the same identity. Accepted attempts = departed + cancelled + open accepted. Departures = arrived + interrupted + open transit. Interrupted attempts = reconciled + open reconciliation. Transferred completion cannot exceed arrivals. Outstanding job identifiers must be unique.

Late is completion at or after the fictional due day. Clinical-clear means zero late completions and zero open clinical obligations; this is a strict accounting result and does not establish clinical safety.

## Limitations

Cancellation and interruption follow deterministic modular schedules, not fitted probabilities. They can correlate with job identifiers and attempt numbers. The model does not simulate changed patient preferences after referral, clinical deterioration, independent verification quality, or a full transfer event journal. The separate ledger tests event replay and stale attempt handling without claiming that the network simulator implements it.
