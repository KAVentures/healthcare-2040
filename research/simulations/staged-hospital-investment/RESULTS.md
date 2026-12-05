# Executed staged-policy results

| Computational quantity | Count |
|---|---:|
| Complete scenario/schedule/delay simulations | 31104 |
| Daily periods | 870912 |
| Conservation, nonnegativity and bed-limit assertions | 11321856 |
| Early-history invariance checks | 27008 |
| Static full-horizon invariance checks | 3072 |
| Matched measurement-policy configurations | 9216 |
| Stage/wait cell candidate evaluations | 1581976 |
| Candidate gate rejections | 322776 |
| Stage/wait direct scenario-signal evaluations | 970752 |
| Independent whole-policy enumeration settings | 12 |
| Enumerated complete reference policies | 228 |
| Policy inclusion and information nesting checks | 27648 |
| Information decomposition/equivalence checks | 21504 |

Every executed assertion passed. Counts describe a deterministic synthetic grid and repeated arithmetic work, not independent clinical observations. Candidate and edge counters include measured-stage and wait calculations only, not the comparator optimization work.

| Paired comparison | Count |
|---|---:|
| Staged measured policy better than immediate | 616 |
| Equal to immediate | 3344 |
| Worse than immediate | 5256 |
| Staged policy better than waiting | 6608 |
| Equal to waiting | 2608 |
| Positive information advantage over blind staging | 904 |
| Equal to blind staging | 8312 |
| Partial signals better than immediate | 0 |
| Partial signals better than blind staging | 0 |
| Partial signals better than waiting | 2288 |
| Information advantage positive but net advantage negative | 288 |
| Unmeasured staging beats immediate (common design settings) | 0 |
| Selected early action nonempty | 6828 |

The denominator for the partial-signal subset is one third of the matched policy configurations. Some rows have identical feasible decisions across weights or delays. The unmeasured-stage count is over common budget/gate/weight/delay settings, not repeated measurement rows. This experiment distinguishes information value from timing flexibility and measurement opportunity cost, and preserves unfavorable results.

## Worked cases

- bestNet: budget 7, gate tolerance 0, prefix gate false, delay 1, cost 0, signal joint/perfect, terminal/boarding weights 5/3. Immediate 4971; unmeasured staging 4971; blind 4971; wait 770; measured stage 634; net 4337, information 4337, opportunity penalty 0. Early mask 2; final branches 0:26|1:26|2:22|3:26.
- worstNet: budget 3, gate tolerance 0, prefix gate false, delay 1, cost 2, signal beds/perfect, terminal/boarding weights 5/3. Immediate 3694; unmeasured staging 3694; blind 9121; wait 9121; measured stage 9121; net -5427, information 0, opportunity penalty 5427. Early mask 0; final branches 0:0|1:0.
- bestVersusWait: budget 9, gate tolerance 0, prefix gate false, delay 14, cost 0, signal beds/perfect, terminal/boarding weights 5/3. Immediate 2204; unmeasured staging 2204; blind 2204; wait 11068; measured stage 2204; net 0, information 0, opportunity penalty 0. Early mask 28; final branches 0:28|1:28.

These are selected arithmetic extremes for inspection, not representative hospital estimates. A lower regret is not evidence of less mortality, shorter actual waiting or a positive financial return. The prefix gate is a model constraint, not proof of clinical safety. Independent empirical calibration and clinical/economic review remain outstanding.

The authoring runtime executed the same JavaScript calculation functions used to generate the committed tables. The Node filesystem wrapper and repository CI were not independently executed. The source citation is methodological, not an empirical parameter.
