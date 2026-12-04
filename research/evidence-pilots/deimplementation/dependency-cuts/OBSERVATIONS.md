# Verification with failed, unresolved and possibly incorrect checks

The conditional planning model assumes selected checks establish functioning roots. A real check may instead establish a failure, remain unresolved, or misclassify the root. This complementary module retains all possible check outcomes and measures information rather than repair.

## Observation semantics

For a fixed selected root subset C, partition its roots into pass, fail and unknown. A pass asserts the root is functioning; a fail asserts it is failed; an unknown asserts neither. A prespecified nonnegative integer error allowance e bounds incorrect determinate assertions. A separate unknown allowance u bounds unresolved responses in the planning scenario, not the actual workflow. If an observed result exceeds a prespecified allowance, withhold the corresponding planning guarantee and review the design.

A world remains compatible when its failure cost is within the declared budget and the number of incorrect pass/fail assertions is at most e. The error count is the population count of (failed AND pass) OR (not failed AND fail). Unknown checks never eliminate worlds. A check does not change the root failure or repair anything. Error and unknown allowances are external assumptions, not estimated accuracy or missingness probabilities.

If no world remains, return incompatible. Do not select a convenient explanation or interpret incompatibility as no risk. Independently review scope, dependencies, observations, actual care and assumptions.

## Conditional identification

Among compatible worlds, compute the minimum and maximum weighted unavailable-target total. Also compute the union and intersection of unavailable target identities: the union is possibly unavailable; the intersection is necessarily unavailable under the model. The weighted symmetric difference is the ambiguity of target identities. These are deterministic conditional identification bounds, not confidence intervals.

Width can be zero while individual targets remain uncertain: two worlds may have the same total loss but different affected targets. Thus aggregate precision cannot replace accountable identity reconciliation.

## Planning objective

Enumerate every affordable selected root set and every possible ternary response satisfying the unknown allowance. For each compatible response compute the conditional bounds above. Minimize worst-case width first, then worst-case identity ambiguity, then spend, then mask. Retain the worst-case upper loss as a separate outcome.

Because checks only reveal information, the maximum upper loss across possible observations equals the pre-check worst-case loss: every pre-check world can yield at least its correct determinate response, which remains admissible. A plan may reduce uncertainty but cannot guarantee physical recovery. If all selected checks could remain unknown, the all-unknown response preserves every pre-check world, so no strict worst-case information improvement follows.

The implementation does not model adaptive checks, failed reference acquisition, actual clinical resources or time-varying roots. Actual clinical intervention and recovery are separate requirements. Unknown or erroneous clinical evidence must not lead to automatic clinical action.

## Independent verification

The direct oracle enumerates allowable responses from each world and accumulates the same conditional extrema without querying the response filter. It compared 9,600 observation configurations, with 60,160 assertions including monotonicity, all-unknown and non-repair checks. The synthetic planning exercise used four small dependency structures and two graph alternatives. It evaluated 12,960 contexts, 112,320 affordable check selections and 882,180 possible response evaluations. All are deterministic and unweighted, not independent samples or clinical risk rates.

| Metric | Count |
|---|---:|
| Worst-case aggregate width reduced | 510 |
| Worst-case identity ambiguity reduced | 753 |
| Zero worst-case aggregate width | 2592 |
| Zero worst-case identity ambiguity | 2592 |

| Error allowance | Contexts | Aggregate width improved | Identity ambiguity improved |
|---|---:|---:|---:|
| 0 | 4320 | 510 | 723 |
| 1 | 4320 | 0 | 30 |
| 2 | 4320 | 0 | 0 |

No observed clinical effect, actual audit accuracy, patient data or deployment authorization. Repository CI was not awaited.