# Model interpretation and reproduction

Research-only. Published aggregate evidence is separate from invented service and obligation histories. No local capacity estimates, actual clinical results, real emergency response, approved system restart, or clinical authorization.

## Evidence arithmetic

The source register identifies five records, of which four are empirical observational reports and one is an official guidance resource. The descriptive module preserves eight reported emergency-department measures, four event-study contrasts, fifteen laboratory test-specific rows and the selected incident-report denominators. A simple relative change computed from displayed rounded aggregates may differ from the original publication's reported change. No confidence interval is reconstructed from rounded counts.

The laboratory rows reconcile to 10,376 normal-operation observations and 293 downtime observations. Eleven relative test-time contrasts are positive; nine are marked significant in the publication. Their simple unweighted arithmetic mean is 38.512%, not the paper's reported aggregate 62%. These are different summaries; the original weighting or aggregation cannot be recovered from this calculation, so neither is substituted for the other. The actual elapsed time to clinician receipt remains unknown. The incident narrative counts give descriptive proportions of reports, not of patient exposures, and the 20 remaining procedure records are an arithmetic residual, not an inferred clinical category. See [source extraction](EVIDENCE.md) for sources and access limits.

## Version-bound reconciliation

The declared roster is fixed before replay and retains opening times, current source versions, receivers and due times. The 39-event fictional history exercises ordinary and candidate channels, suspension, technical restoration, duplicate observation, recipient mismatch, version revision, stale attempt, reconciliation and delayed verification. The model accepts only a structurally consistent declared sequence. It never authenticates the actors, records or evidence.

A successful attempt is not automatically a completed obligation: the declared receiver must handle the correct version and a distinct declared reviewer must verify the handling evidence. A subsequent source revision removes current closure while preserving the previous version's history. A reconciliation record binds to the roster, current versions and open status at that point; new obligations, changed versions and changed open states can require renewed reconciliation. Technical restoration alone does not reopen the toy candidate channel.

The recording-cutoff snapshots do not see later-recorded evidence. The conditional timely range treats current verified on-time closures as known positive, verified late closures as known negative, and mature unresolved items as unknown. This is a declared-current-version measurement, not a reconstruction of whether earlier clinical care was appropriate, an observed patient outcome or a confidence interval. A revision can change the current-version endpoint after a previous verification. The model assumes a fixed roster with known opening times and a monotonic observed event chronology; real out-of-order discovery, data loss, wrong roster membership, adversarial records and clock disagreement require separate controls. Whole-history structural validation can reject malformed future records even for earlier queries.

## Two-service capacity exercise

All demand, capacities, transfer rules, time steps, protected ordinary work and delays are invented. The model reserves ordinary work before allocating residual resources to the source, receiver and reconciliation stages. Each abstract item advances at most one stage per period. During a disruption, source capacity is constrained by a declared fallback; a shared-failure scenario also restricts receiving work and the neighboring source. The technical-restoration interval retains fallback constraints. No clinical priority, clinical queue policy, actual resource price, calibrated arrival process or automated response is supplied.

The two matched plans differ only in the declared overflow transfer policy: no transfers or transfers consuming a neighboring source coordination slot. Transfer changes the item's site but not its origin or eligible denominator. Receiving capacity is never created by transferring an item. Ordinary demand can remain unmet; an apparently improved local count is not evidence that the region is better off.

| Axis | Levels |
|---|---|
| Local arrivals per period | 3, 6 |
| Neighbor arrivals per period | 2, 5 |
| Fallback source capacity | 1, 3, 5 |
| Outage length | 2, 5 |
| Technical restoration interval | 0, 2 |
| Shared failure | absent, present |
| Transfer capacity | 1, 3 |
| Recording delay | 0, 2 |

The 384 matched contexts each contain two plans, 14 periods and a four-period abstract completion horizon. Total: 768 runs and 10,752 modeled periods. Compared with no transfers, the declared-overflow rule yields more total timely completions in 98 contexts, equal in 156 and fewer in 130. In 170 contexts the neighboring-origin cohort has fewer timely completions; in 130 contexts local-origin completion improves while neighboring-origin completion declines. These counts are conditional on the invented grid; they are not probabilities, clinical benefit estimates or evidence for a transfer policy. The outcome is synthetic completion of three abstract stages, not delivered appropriate medical care. Latent modeled completion and recorded completion are separate.

## Verification

The exact committed pure modules and regression bodies were executed in an isolated JavaScript runtime with explicit module bindings, JSON inputs injected and a small assertion adapter. 575,348 assertions passed, covering 36 historical cutoffs, 768 matched runs, resource and cohort conservation, negative recovery fixtures, evidence arithmetic and equality with the derived record. The assertion count measures repeated computational checks, not independent observations. Native Node filesystem CLI and CI were not executed here. The underlying historical studies were not reproduced or independently appraised.

## References

[Source extraction](EVIDENCE.md), [recovery contract](CONTRACT.md), [prospective protocol](PROTOCOL.md), [ledger](ledger.mjs), [capacity model](capacity.mjs), [tests](test_model.mjs), [derived record](derived.json).
