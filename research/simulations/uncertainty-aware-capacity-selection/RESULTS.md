# Results — finite scenario selection and omitted support mechanisms

The tables summarize the exact model and committed output artifacts. All findings are synthetic.

## Primary experiment

768 contexts, 24 planning groups, ten folds in four families, two budget tiers and seven rules. The 3,360 training selections generate 43,008 held-out evaluations. Each family/tier/rule row contains 768 matched held-out contexts. The four families overlap; counts cannot be combined as independent evidence.

The unconstrained mean-area selector tends to reduce inherited unresolved area, but it does not explicitly protect ordinary services or inherited final counts. The following table compares held-out results against each tier's fixed local reference.

| Held-out mechanism | Tier | Ordinary area worsened | All endpoints nonworse | Inherited area difference total | Training envelope exceeded |
|---|---|---:|---:|---:|---:|
| Shock | No increment | 472 | 296 | -182402 | 120 |
| Permission | No increment | 564 | 200 | -186592 | 68 |
| Support | No increment | 400 | 364 | -156628 | 306 |
| Dependency | No increment | 456 | 308 | -193196 | 0 |
| Shock | Equal purchased units | 584 | 184 | -130002 | 133 |
| Permission | Equal purchased units | 576 | 192 | -135005 | 95 |
| Support | Equal purchased units | 560 | 208 | -144265 | 78 |
| Dependency | Equal purchased units | 560 | 208 | -130651 | 216 |

Each total area difference is a sum over invented contexts, not an average clinical wait or economic benefit. A zero training-envelope exceedance does not imply good outcomes: training can already have included adverse modeled losses.

## Strict constraint selection and omitted coupling

For the no-increment tier, all three strict objectives choose the fixed reference in every held-out shock, permission and dependency evaluation. They also choose the reference in all equal-purchased-unit evaluations. This is a result of the fixed candidate set and componentwise constraints, not evidence that local investment is universally optimal.

When the entire continuing-support mechanism is held out, the strict objectives in the no-increment tier do select alternatives. Of 768 held-out contexts, 400 use the local reference, 176 nominal reservations and 192 guarded open transfers. Although every selected policy satisfies all zero-loss constraints in its training scenarios, 184 held-out evaluations breach at least one constraint. All 184 include an ordinary backlog-area loss; 72 also have ordinary final count loss. Inherited final count falls in six and inherited area increases in two. The 584 remaining evaluations are nonworse on all modeled endpoints.

This is a counterexample to treating finite training-set feasibility as a universal guarantee. The design intentionally omits an entire mechanism; it is not a clinical false-negative rate.

## Exploratory constraint sensitivity

The sensitivity experiment uses five nested allowance vectors and three objectives. It generates 7,200 fold-level decisions and 92,160 held-out evaluations from the same bank. All 7,320 nesting and denominator checks pass.

For the no-increment tier with support held out and maximum-regret selection:

| Allowance | Reference evaluations | Nonworse | Held-out limit breaches | Training envelope breaches | Inherited area difference total |
|---|---:|---:|---:|---:|---:|
| Zero | 400 | 584 | 184 | 184 | -73070 |
| Small | 384 | 576 | 192 | 192 | -74630 |
| Medium | 384 | 576 | 120 | 192 | -74630 |
| Large | 0 | 452 | 140 | 252 | -166308 |
| Very large | 0 | 356 | 148 | 308 | -159534 |

Larger modeled allowances expand training eligibility but can change the selected policy. For example, the medium allowance has fewer held-out limit breaches than the small allowance while selecting the same policies and preserving the same endpoints. The comparison illustrates that redefining a numerical threshold is not an improvement in underlying service performance.

In the equal-purchased-unit tier with shock held out and maximum-regret selection, zero/small/medium allowances choose the reference throughout. The large allowance chooses nonreference alternatives in 184 contexts; inherited backlog-area difference totals +4,796 and eight evaluations exceed a limit. The very-large allowance chooses nonreference alternatives in 624 contexts, with total inherited area difference −86,580 and eight limit breaches. These different rules encode different tradeoffs and are not clinically endorsed.

## What the experiment does not establish

The service model has fictional resource vectors, fixed arrival patterns and deterministic shocks, with no clinical needs, outcomes, individual waiting, staffing qualifications or actual costs. Planning inputs include stipulated interruption duration and load; a real planner would not know future values exactly. The fold families reuse the same underlying scenarios, and the sensitivity analysis is exploratory. The results are not an empirical estimate of generalization or a proof that a selected policy is safe, fair or economically preferable. Real use requires a independently justified uncertainty model, actual outcomes, adequate comparators and prospective evaluation. The numerical allowances cannot be interpreted as acceptable clinical losses.

## References

All numerical findings are generated from [model.mjs](model.mjs), [summary.json](summary.json), [selections.csv](selections.csv), [sensitivity.mjs](sensitivity.mjs) and [sensitivity-summary.json](sensitivity-summary.json), using the prior [service model](../multiresource-capacity-contracts/model.mjs).
