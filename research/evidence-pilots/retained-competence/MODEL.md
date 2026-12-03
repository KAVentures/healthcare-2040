# Model assumptions and interpretation

Research-only. Published aggregate evidence, fictional assessment records, and invented work/learning mechanisms are separate inputs. No actual learner records, clinical authorization, calibrated competency model, or clinical staffing recommendation.

## Descriptive evidence

The 1,443 examinations in the Polish observational analysis give a raw post-minus-pre ADR difference of -6.051 percentage points and crude OR of approximately 0.726, while the article reports an adjusted OR of 0.69. Rounding and adjustment are distinct. The Norwegian inexperienced subgroup comprises 1,805 examinations; its raw PDR-5 difference after removal is +4.486 percentage points and crude OR approximately 1.221, while the adjusted OR is 1.03. Do not equate PDR-5 and ADR, reconstruct adjusted models from aggregate counts, or treat either result as an isolated effect on latent ability. See [evidence](EVIDENCE.md) and its references.

## Whole-roster bounds

For N eligible mature appointments, P known passes and F known failures, the logical fraction passing lies in [P/N, (N-F)/N] assuming the observed labels are correct and cohort membership is correctly specified. Missing or invalid assessments are unknown, not failures. The difference of two fractions is bounded by the lower comparison minus upper baseline and the upper comparison minus lower baseline. These are logical identification limits, not sampling confidence intervals. The 144 invented missingness scenarios are illustrative; their unobserved values are not estimated from the studies.

Paired changes use the same participant roster and enumerate allowed binary assignments for unknown endpoints. Each known fail-to-pass or pass-to-fail transition is counted separately, without treating repeated observations as independent people. No statistical test or causal estimate is produced. With unknown labels, the net change can have a wide range even when some completed paired observations look favorable.

## Versioned assessment

Eight fictional participants each have four scheduled appointments: independent baseline, assisted task, independent delayed transfer and offline recovery. Explicit form identifiers, item identifiers, declared validation, allowed configuration, rubric and independent reference are required. The model rejects competing revision roots, missing phases, overlapping windows and wrong form-bank assignments. Later-recorded earlier item exposure can invalidate a previously acceptable assessment. A corrected reference record supersedes the earlier one only at its recording cutoff.

This is an illustrative schema, not actual assessment software or authentication. The model trusts declared identifiers, validation flags, independence and observations. It detects only explicit item-identifier overlap, not semantic leakage, item memorization, collusion or all repeated exposure. It does not establish that nominally comparable forms are psychometrically equivalent. A record with partial reference can identify a declared critical concern, but does not establish an overall pass or absence of critical error. It models known observation history, not every possible correction or consent withdrawal. It cannot grant credentials or determine real clinical competence.

## Work and learning resource exercise

The model uses invented integer work slots and dimensionless skill units. Workers have a declared experience category, starting state and maximum state. Practice consumes a worker slot and one faculty slot; a worker cannot use the same slot for service. Ordinary competing work is reserved first. Remaining slots may be allocated to abstract queued cases. Assisted work creates additional fictional throughput only if a base slot was used. During a scheduled outage the extra assistance slots disappear and the model restricts ordinary case work to workers above an invented state threshold. None of these assumptions is evidence that real unqualified clinicians can provide care with AI, that real skill decays at a constant rate, or that qualification can be calculated from one score.

Each worker's state changes under explicit hypothetical gains from ordinary work, protected practice and assisted work, plus non-exercise decay. The state is clipped to the declared range. Work slots, protected ordinary demand, case identities, modeled completion, and independent-state threshold counts are separately reconciled. The model does not measure real costs, quality, preferences, faculty preparation, equity, actual patient benefit or clinical staffing. Faculty investment changes the declared faculty capacity and has no price model, so comparisons are not cost-effectiveness analyses. Round-robin practice and fixed worker order are illustrative allocation policies, not optimized or recommended schedules.

The matched design changes eight axes:

| Input | Levels |
|---|---|
| Abstract arrivals per period | 10, 16 |
| New worker starting state | 3, 5 |
| Faculty slots | 1, 3 |
| Declared non-exercise decay | 0, 1 |
| Declared gain from assisted work | 0, 1 |
| Declared protected practice gain | 1, 2 |
| Outage length | 1, 4 |
| Ordinary competing work demand | 2, 6 |

Four policies: ordinary, routine assistance, protected practice with assistance, and conventional faculty investment. All use the same arrival and initial-state context. The 256 contexts produce 1,024 runs of 16 periods. Every matched context outcome is preserved in [contexts.jsonl](contexts.jsonl). This is a compact machine-readable results artifact, not new independent empirical evidence.

| Comparison: protected practice minus routine assistance | Higher | Same | Lower |
|---|---:|---:|---:|
| Timely abstract completions | 38 | 176 | 42 |
| Workers above state threshold at end | 146 | 110 | 0 |
| Abstract completions during outage | 128 | 26 | 102 |

In 18 contexts, the practice plan had fewer timely completions and more workers above the declared threshold. The conventional faculty-investment alternative also changes both service and state outcomes; no policy uniformly dominates under the modeled assumptions. These counts are conditional on deliberately selected parameter levels and are not probabilities, causal effects, clinical outcomes or policy recommendations. A later real study must estimate or reject the mechanisms and use actual qualified staffing and service measurements.

## Verification

The exact committed pure modules and regression bodies were executed in an isolated JavaScript runtime with explicit module bindings, JSON inputs injected and a small assertion adapter in place of native Node assertions. 593,488 computational assertions passed: 1,771 binary-cohort configurations, 81 paired configurations, 41 historical assessment cutoffs, 1,024 workforce runs, 16,384 modeled periods and 16,384 historical service readouts. Both committed derived outputs matched exactly. Repeated computational assertions do not represent independent scientific observations. Native Node filesystem CLI and CI were not executed here. The underlying clinical studies were not reproduced or independently appraised.

## References

[Source extraction](EVIDENCE.md), [prospective protocol](PROTOCOL.md), [measurement worksheet](MEASUREMENT.md), [derived record](derived.json), [matched contexts](contexts.jsonl), [test suite](test_model.mjs).
