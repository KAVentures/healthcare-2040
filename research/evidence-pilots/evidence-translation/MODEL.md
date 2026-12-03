# Model interpretation and reproduction

The model is fictional, offline and not a clinical guideline or authorization mechanism. Its resources are arbitrary units and its decisions are constructed fixtures, not independently established scientific judgments.

## Historical evidence

The 2025 and 2026 versions of the Cochrane review report the same headline estimates. Do not combine their counts. The reported risk-of-bias categories leave an arithmetic residual of five studies; this extraction does not establish why. A prescribing-specific row in the indexed earlier version has an interval that excludes its point estimate. It is not used. The separate Lane review synthesizes guidance rather than measuring intervention effectiveness. See [the evidence note](EVIDENCE.md) and its references.

## Ledger

The fixed fictional roster has three evidence questions, distinct declared actor roles and explicit local site boundaries. Each question starts with a declared source revision and due date. A nomination is separate from appraisal; an appraisal is separate from a decision. A disposition is not proof of correctness. A declared adoption requires a supporting appraisal and the accountable owner; the implementation record binds to a specific site and revision. An independent declared outcome observation may still be unknown.

A material or unresolved revision creates correction obligations for earlier implementations not already corrected. Containment and correction are separate events; a replacement cannot be implemented while an old correction remains unresolved. A nonmaterial revision requires a renewed decision in the toy contract but does not create a correction obligation. Rejected observations are retained. The model accepts a fixed declared roster and monotonic occurrence and recording chronology; it is not a general distributed event store or independent authentication of roles, evidence, reference validity or materiality.

Historical cutoffs use recording time. A later source revision can invalidate the current decision and its linked implementation without erasing prior records. A late outcome report appears only at its recording cutoff. The toy does not accept a newly recorded outcome on a superseded revision; a real service must retain such historical safety observations separately. Outcome assessment is not independently verified patient care. Timeliness is a property of the declared current disposition, not evidence that the decision was correct. No actual reviewer or institution is represented.

## Matched resource exercise

Four plans add resources sequentially: ordinary workflow, more surveillance capacity, additional independent appraisal capacity, and additional implementation/evaluation/correction capacity. The plans are not cost-matched. Every period introduces a fixed declared cohort of evidence questions, some of which are designated adoption-path questions. This assignment is invented, not inferred from real publications. A subset experiences a scheduled material revision. The revision is exogenous and occurs regardless of the progress of the question. If the earlier version has been implemented, correction must occur before the new version is processed.

Each stage consumes one residual abstract resource unit. Ordinary competing demand is reserved first. Work proceeds in fixed arrival order, with at most one work stage per question per period. An abstract completion requires decision for a no-change path and evaluation for an adoption path. Completion does not mean a correct decision, appropriate implementation, or real patient benefit. Recording delay is separately accounted for. The history is read at the requested cutoff so later revisions cannot overwrite earlier observations. A current-version timeliness measure may decline after a correction; it is not a cumulative count of ever-completed work.

| Parameter varied | Values |
|---|---|
| New questions per period | 4, 8 |
| Adoption-path questions | 2, 3 |
| Appraisal capacity | 4, 8 |
| Decision capacity | 3, 6 |
| Implementation capacity | 3, 6 |
| Evaluation capacity | 3, 6 |
| Correction capacity | 2, 5 |
| Material revision lag | 3, 7 |
| Recording delay | 0, 2 |

512 contexts, four plans, 16 periods and a six-period abstract horizon. The selected grid retains one material revision per arrival period and fixed surveillance capacity; it is not exhaustive and does not establish the general irrelevance of surveillance speed.

| Matched comparison | More timely current-pathway completions | Same | Fewer |
|---|---:|---:|---:|
| Faster surveillance vs ordinary | 0 | 512 | 0 |
| Extra review vs faster surveillance | 128 | 384 | 0 |
| Full pathway vs extra review | 96 | 416 | 0 |

All comparisons were equal on the outstanding-correction count at the final cutoff in this grid. That does not establish that correction capacity is unimportant. The selected workload and horizon may fail to exercise a binding correction constraint. The ledger separately exercises explicit unresolved correction. All counts are conditional on invented input levels. No probability, investment recommendation, clinical effect or calibrated resource estimate follows. The full matched results are stored in [contexts.jsonl](contexts.jsonl).

## Verification

The exact committed pure modules and regression bodies were executed with explicit module bindings, JSON inputs injected and a small assertion adapter in an isolated JavaScript runtime. 1,489,951 assertions passed, covering 21 ledger cutoffs, 2,048 matched runs, 32,768 periods and 32,768 historical readouts. Three shorter-horizon replays per run checked prefix consistency. The committed summary and matched output agreed exactly. Native Node filesystem execution and CI were not awaited. Computational checks are not independent scientific observations.

Run from repository root:

    node research/evidence-pilots/evidence-translation/test_model.mjs

## References

[Source extraction](EVIDENCE.md), [prospective protocol](PROTOCOL.md), [ledger](ledger.mjs), [capacity exercise](capacity.mjs), [derived output](derived.json).
