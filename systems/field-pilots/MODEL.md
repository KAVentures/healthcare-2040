# Versioned evidence and cross-site comparison laboratory

Read-only deterministic research prototype. No patient data, real service, authorization, clinical action, statistical inference or deployment decision. The model extends the local dossiers with explicit evidence history and a guard against comparing unlike outcomes.

## Reproduce

From repository root:

    node systems/field-pilots/test_model.mjs
    node systems/field-pilots/cli.mjs snapshot 20
    node systems/field-pilots/cli.mjs compare 20
    node systems/field-pilots/cli.mjs timeline

## Logical intervals

Let N be the mature declared eligible cohort, P independently declared positives, Q declared negatives and U=N−P−Q unknown outcomes. Conditional on the cohort and verified labels being correct, the occurrence proportion lies in [P/N,(P+U)/N] for N>0. Every assignment of the unknowns lies within the interval; both endpoints are possible when no other constraints are assumed. For intervals [l0,u0] and [l1,u1], the difference lies in [l1−u0,u1−l0]. These are arithmetic identification ranges, not confidence intervals. The same interval arithmetic can compare descriptive differences across two structurally compatible sites, but does not establish causal transport or clinical equivalence.

The comparator requires matching endpoint signature, version, workflow, comparator and arm vocabulary. It explicitly refuses different constructs and returns causalTransportEstablished=false even for matches. It does not pool estimates, check clinical semantics or adjust for site differences. The registered horizon is a fictional clock, not a medical interval.

## Fixture and verification

Seven fictional studies across six contexts; two Germany-labeled sites intentionally share the same structural definition. 224 fictional cohort rows, 69 gate evidence records and 182 outcome events. Each setting is an invented design, not an actual site. At cutoff 20 two fictional studies have a retracted or expired gate; others have all nine declared passes. No study is authorized. The two matched fictional sites have identical constructed outcomes; this demonstrates interval calculation, not actual equality of effectiveness.

The exact committed pure functions and regression bodies were executed in an isolated JavaScript runtime after removing imports/exports and substituting a small assertion adapter for Node assertions. 4,939 assertions passed, covering 41 historical cutoffs, prefix and reverse-order invariance, version, retraction, expiry, self-review, outcome maturity and incompatible comparisons. Native Node CI was not awaited. Independent reproduction and review remain necessary.

## Known limitations

No authentication, actual evidence integrity, clinically meaningful reference, eligibility ascertainment, random allocation, sample-size calculation, causal analysis, sampling uncertainty, clinical timing, actual correction propagation or live action. Declared references and reviewer names are placeholders. Equal timestamps have a lexical tie-break, not distributed causal ordering. Corrections with earlier effective event time require a richer bitemporal model, as described in [DATA.md](DATA.md). The fixture's intentionally similar distributions are not clinical samples.

## References

[Model code](model.mjs), [fixture](fixture.mjs), [tests](test_model.mjs), [data contract](DATA.md), [field protocol](PROTOCOL.md). All results are synthetic.
