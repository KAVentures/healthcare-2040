# Revision-aware notification delivery and stale-worker fencing

4 December 2026. Research-only continuation of [transactional recovery](../transactional-recovery/README.md) and [causal replay](../causal-replay/README.md). The earlier outbox exercise delivered after the source event batch. This extension examines overlapping worker claims, expiry, corrections during delivery, ambiguous acknowledgement and conflict isolation.

A stable idempotency key prevents duplicate abstract effects for that key but does not itself guarantee that the effect represents the current clinical record. This distinction is demonstrated within the synthetic model, not an empirical claim about a real system.

## Research outputs

- [Scope and estimands](ESTIMANDS.md)
- [Formal state model](MODEL.md)
- [Lease and fencing contract](FENCING.md)
- [Correction and downstream ordering](CORRECTIONS.md)
- [Acknowledgement semantics](ACKNOWLEDGEMENT.md)
- [Policy comparisons](POLICIES.md)
- [Fault and stress design](STRESS.md)
- [Counterexamples and limits](COUNTEREXAMPLES.md)
- [Clinical responsibility](CLINICAL.md)
- [Independent implementation validation](VALIDATION.md)
- [Prospective clinical study](PROTOCOL.md)
- [Field records](FIELD_RECORD.md)
- [Release and recovery gates](DECISION.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproducible results](RESULTS.md)
- [Source and validation record](VERIFICATION.md)
- [Model](model.mjs) and [tests](test_model.mjs)

The strongest policy assumes an atomic authoritative check at the moment of an abstract effect. This is intentionally a stronger hypothetical contract, not an implementation of distributed locking, actual leases, network transactions, clinical records or treatment execution. Notifications are synthetic administrative snapshots. No real patient records, clinical outcome effects or deployment authorization.