# Descriptive reconciliation and partial identification

Research-only pure JavaScript. Public historical aggregate values and invented sensitivity assumptions, no live clinical system, clinical recommendations or actual model calls.

## Reproduce

From repository root:

    node research/evidence-pilots/assisted-telemedicine/test_model.mjs
    node research/evidence-pilots/assisted-telemedicine/cli.mjs check
    node research/evidence-pilots/assisted-telemedicine/cli.mjs summary

The national table calculation sums registered and operational sites, checks one-decimal percentages, preserves zero denominators and compares the state sets named in prose and table. It reports the weighted facility fraction and unweighted average across nonzero regions separately. These are not measures of patient access or current staffing.

The rural arithmetic retains record-level denominators. A rounded 98.6% without referral is not an exact event count; the model computes possible integer counts under a declared nearest-one-decimal rounding convention. No appropriateness or completion follows.

## Conditional sensitivity

For observed eligible records N, observed access A, and a hypothetically specified U additional unobserved eligible episodes, the possible access fraction lies between A/(N+U) and (A+U)/(N+U), provided all recorded counts and membership assumptions are correct. These are logical limits, not confidence intervals. The sensitivity table uses first-visit intervention records as an explicitly unvalidated episode proxy and comparison records from a different ascertainment process. None of the added episode counts is measured. A sign that remains positive under a particular assumption does not establish a causal contrast.

For two positive-set marginals on the same roster, with known positive counts a,b and negative counts c,d, joint positive membership can range from max(0,a+b−N) to min(N−c,N−d) without additional constraints. The toy ladder records each outcome separately on a declared mature roster; it does not infer a joint completed-care state from separate marginal totals.

## Limitations

No identification of unique people, clinical eligibility, actual hidden cohort, actual follow-up, causal treatment effect, sample inference, clinical quality, safety, current service readiness, real budget or authority. Real data require lawful independent reference and linked records. No population effect is inferred from the source arithmetic.

## References

[Extraction](EXTRACTION.md), [data](extraction.json), [protocol](PROTOCOL.md).
