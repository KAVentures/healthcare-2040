# Challenge catalogue and falsification boundary

All tests use invented data, abstract clocks and synthetic role strings. No scenario is a patient, actual incident, clinical recommendation, prevalence estimate or operational instruction. The executable fixture contains 47 context cases and 15 recovery histories.

## Context and migration challenges

| Group | Required behavior |
|---|---|
| Wrong subject/source/category | Reject need without returning data |
| Missing, expired or future grant | Reject scope at the declared cutoff |
| Revoked grant | Reject; future recorded revocation cannot alter an earlier valid history |
| Revoked grant reused | Reject broken grant lineage |
| Changed actor or ambiguous grant | Reject ambiguous identity/scope |
| Removed category or disallowed label | Reject scope, preserve permitted labels on valid response |
| No or future source response | Unknown rather than empty |
| Stale response | Reject at declared request age |
| Multiple responses | Ambiguity rather than selecting favorable response |
| Unsolicited response | Count separately; no contents returned |
| Future provenance | Reject record not known as of response |
| Partial/unavailable/restricted/unknown | Distinct incomplete states |
| Explicit empty | Bounded source declaration, not clinical absence |
| Missing or wrong map revision | Current record unusable |
| Unreviewed/wider/narrower/related/unmapped | Preserve loss rather than declare equality |
| Ambiguous map | Reject exact mapping assumption |
| Absent value versus zero | Preserve explicit absence and valid integer zero separately |
| Unmapped coded value | Separate value mapping failure |
| Retraction | Current value unavailable as usable evidence |
| Missing predecessor, duplicate version, fork | Reject inconsistent revision chain |
| Reordered record history | Same canonical current view |
| Optional-only request | No all-required usability claim |
| Optional source unavailable | Report explicitly; no clinical sufficiency claim |
| Old value changed after export | Current view may agree but archive fidelity fails |
| Orphan relational row or wrong width | Reject format |
| Extra unsupported field | Reject rather than silently drop |
| Identical ambiguous record copies | No fidelity pass from duplicated identities |

The independent factorial test combines four grant states, five response states, five mapping states, three value states and two required/optional states: 600 configurations. The declared expected rule is conjunctive, with explicit empty requiring valid scope and freshness but no value mapping. These are deliberate combinations, not a probability distribution.

## Recovery challenges

| Scenario | Expected toy result |
|---|---|
| Applied | Separate receipt and application record |
| Sent only | Unresolved application |
| Unknown retry | Block new attempt until independent reconciliation |
| Confirmed retry | New reviewed operation permitted only after declared not-applied |
| Stale approval | Block after source correction |
| Correction then retry | Preserve old operation and use new revision after reconciliation |
| Late receipt | Earlier cutoff remains unresolved |
| Fallback only | Fallback completed, original application unresolved |
| Invalidation | Retain historical application, no new attempt |
| Unauthorized receiver | Block false receipt |
| Applied without receipt | Block inconsistent application evidence |
| Duplicate attempt | Block |
| Denied approval | Block |
| Expired approval | Block |
| Transport failed | Unresolved; cannot infer not-applied |

The suite also checks prefix invariance, reverse input order, operation-count conservation and history-preservation on replacement. Exact event equality is not clinical or operational validation. Real systems require tests of concurrent effects, partial application, distributed time, compensating actions and independently verified service.

## References

[Fixture](fixtures.mjs), [regression tests](test_model.mjs), [contract](CONTRACT.md), [recovery design](RECOVERY.md). No empirical result.
