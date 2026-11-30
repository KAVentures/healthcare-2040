# Temporal evidence replay laboratory

Research-only synthetic source tokens, no physiological values, patient data or clinical prediction. This is not a production event store or a medical record system.

## Contract

Every observation has a stable observation identifier, encounter, source and a linear chain of revisions. Each revision has event time and availability time, a unique identifier, predecessor and abstract status. The toy schema requires nonnegative integer times, event no later than availability, strictly increasing availability within a chain and consecutive revisions. Source and encounter cannot change within a chain. A real record may contain clock errors, retrospective reassignment or more complex correction history; those cases need independent reconciliation and are not represented.

An as-of replay selects the latest revision satisfying both event and availability cutoffs. The intentionally invalid event-only comparator ignores availability, demonstrating hindsight contamination. Withdrawn or uncertain tokens remain explicit rather than becoming a normal observation. No clinical semantics are attached to a token. The code validates the entire supplied ledger before replay; malformed future rows can cause rejection even for an earlier cutoff, so noninterference is claimed only for valid ledgers with identical visible prefixes.

## Experiments

The fixture includes late arrival, correction, withdrawal, independent encounters and inclusive boundaries. The factorial grid varies delays, correction frequency and observation volume. All records and parameters are invented. The same record can appear at many cutoffs; snapshot counts are not independent encounters, events or observations. No prediction performance, patient harm or probability of leakage is estimated for a real service.

240 parameter configurations, 192 example snapshots, 741 explicit assertions executed directly in JavaScript. The fixture and example are deterministic. Filesystem reproduction in Node and independent review remain outstanding.

    node research/simulations/acute-temporal-replay/cli.mjs fixture
    node research/simulations/acute-temporal-replay/cli.mjs example
    node research/simulations/acute-temporal-replay/cli.mjs sensitivity
    node research/simulations/acute-temporal-replay/test_model.mjs

[Fixture](fixture.json) · [Fixture results](fixture-results.csv) · [Example snapshots](example-snapshots.csv) · [Sensitivity](sensitivity.csv).

Do not submit actual records. Real replay requires independent availability histories, authorization, clock and source integrity, reference design and clinical review.
