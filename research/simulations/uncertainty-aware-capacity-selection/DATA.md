# Data dictionary

## Planning groups and holdouts

All quantities are fictional counts or abstract resource units. The underlying context is defined in the [multi-resource data dictionary](../multiresource-capacity-contracts/DATA.md). The visible key concatenates cohort/duration/lag/load. The hidden key concatenates shock/permission/support/dependency. Horizon and incident remain fixed.

| Family | Held-out values | Training rows per group | Test rows per group |
|---|---|---:|---:|
| holdout-shock | none, surge, loss, correlated | 24 | 8 |
| holdout-permission | steady, revoked | 16 | 16 |
| holdout-support | 0, 1 | 16 | 16 |
| holdout-dependency | independent, shared | 16 | 16 |

Each family partitions its context bank into disjoint folds. A group has 32 contexts. The same context appears in all four families.

## Primary rules

| Rule | Objective | Maximum training losses permitted |
|---|---|---|
| reference | None; fixed local comparator | Not constrained |
| mean-inherited-area | Mean inherited unresolved area | Not constrained |
| strict-mean | Mean inherited unresolved area | Zero in all dimensions |
| strict-worst | Worst inherited unresolved area | Zero in all dimensions |
| strict-regret | Maximum inherited-area regret | Zero in all dimensions |
| bounded-regret | Maximum inherited-area regret | (1, 24, 2, 48) |
| bounded-mean | Mean inherited unresolved area | (1, 24, 2, 48) |

Loss-vector order: maximum ordinary count loss at any site, maximum ordinary backlog-area increase at any site, inherited count loss, inherited unresolved-area increase. The thresholds are illustrative numbers in artificial units. They are not acceptable adverse-outcome rates or real resource limits.

## Selection table

One row per fold, visible group, budget tier and rule. The selection ID joins these fields with vertical bars. Training metrics describe the selected candidate only; the summary aggregates held-out outcomes. Eligible policies are separated by semicolons. Mean count/area/regret are unweighted across training rows. Worst regret is relative to each training row's smallest inherited area among the same tier's candidate set. The four recorded maximum losses are componentwise maxima across training rows.

## Evaluation export

One row per selected policy and held-out context. Context, tier and reference preserve the matched counterfactual. Ordinary count and area differences are site-specific. Inherited count and area differences refer to the full cohort. A positive count difference or negative area difference favors the alternative on that endpoint. Nonworse means no positive loss in any of four dimensions. Within-rule-limits is blank for unconstrained rules; otherwise it is a Boolean coded 0 or 1. Within-training-envelope compares held-out losses to the chosen policy's observed maximum training losses. Area regret compares to a hindsight-best same-tier alternative, not a practical selection strategy.

Actual area/count describe inherited endpoints. Purchased, realized and reference-realized are aggregate fictional resource quantities. Plans issued, completed and completed on target refer to reservation events, not unique patients. Support unmet is the sum of model support-unit shortages.

## Sensitivity

The five nested allowance vectors are:

| Level | Ordinary count | Ordinary area | Inherited count | Inherited area |
|---|---:|---:|---:|---:|
| zero | 0 | 0 | 0 | 0 |
| small | 1 | 24 | 2 | 48 |
| medium | 4 | 96 | 6 | 192 |
| large | 12 | 384 | 18 | 768 |
| very-large | 48 | 1536 | 54 | 3072 |

Each sensitivity table row aggregates all held-out contexts in one group and fold for a selected rule. It includes the count of eligible alternatives, selected policy, number of evaluations, counts of endpoint losses, constraint violations, training-envelope violations, sums of inherited differences and regret, and maximum observed losses. The five levels are nested in training eligibility, but held-out violation counts need not be monotone because the selected policy may change.

No confidence interval, hypothesis test or estimated distribution is attached to these enumerations. No patient data are involved.

## References

[Selection model](model.mjs), [sensitivity model](sensitivity.mjs), [underlying resource data dictionary](../multiresource-capacity-contracts/DATA.md). These are project-specific definitions.
