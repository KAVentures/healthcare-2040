# Authority partitions, validation-use races and reconciliation

4 December 2026. Research-only continuation of [revision fencing](../revision-fencing/README.md), [transactional recovery](../transactional-recovery/README.md) and [causal replay](../causal-replay/README.md).

The preceding strongest comparator assumed that the source-authority check and the effect occur atomically. This package explicitly separates the remote request, read, reply, use, revocation and repair. It examines an administrative completion snapshot that can become obsolete after an independent source correction. It measures both unsafe acceptance within the model and blocking of still-current information.

The proposed authority bound is not a real distributed transaction or clinical action guarantee. The model's most conservative advisory mode has no automatic effect; appropriate clinical human review must continue independently.

## Research outputs

- [Research scope and estimands](ESTIMANDS.md)
- [Temporal model and clock conventions](MODEL.md)
- [Formal indistinguishability result](IMPOSSIBILITY.md)
- [Comparison policies](POLICIES.md)
- [Asymmetric partition scenarios](PARTITIONS.md)
- [Expiry and freshness limits](FRESHNESS.md)
- [Stale exposure and independent repair](RECONCILIATION.md)
- [Clinical ownership and fallback](CLINICAL.md)
- [Implementation and infrastructure contract](IMPLEMENTATION.md)
- [Clinical study protocol](PROTOCOL.md)
- [Procurement and release gates](DECISION.md)
- [Field records](FIELD_RECORD.md)
- [Worked examples](EXAMPLES.md)
- [Three audience briefs](AUDIENCES.md)
- [Results](RESULTS.md)
- [Verification](VERIFICATION.md)
- [Reproducible model](model.mjs) and [tests](test_model.mjs)

All times, delays, partitions, corrections and policies are invented. The package does not contain patient records, an empirical clinical effect estimate, clinical triage guidance or clinical deployment authorization. Existing methodological references provide context only. Independent engineering, clinical, operational and statistical review remain required.