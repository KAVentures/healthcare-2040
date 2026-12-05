# Paired decomposition: useful information is not necessarily a useful investment

For every measured policy, match a blind policy with the same budget, activation delay, measurement cost, group gates, loss weights, measurement type and uninformative compatibility relation. In the blind case every signal is possible in every scenario. Since all cells coincide, selecting a single best action achieves the same worst regret as assigning independently optimized actions to each indistinguishable signal. This preserves the measurement's opportunity cost and delay but removes its decision-relevant information.

Let R0 be the immediate static policy's worst regret, RB the cost- and delay-matched blind policy's worst regret, and RM the measured policy's worst regret. Define information advantage I=RB-RM, opportunity penalty P=RB-R0, and net advantage V=R0-RM. Algebraically V=I-P. I is nonnegative because the measured compatibility cells are subsets of the blind cell and each branch can imitate the blind policy. P can in principle be negative: delayed activation could improve a finite-horizon outcome, and this immediate comparator is not an optimum over all timing schedules. The decomposition is a model-specific comparison of worst regrets, not a financial valuation or an additive causal effect on patients.

The diagnostic program independently reads the committed paired policy CSV, checks complete unique keys and matches each row to the blind and free-immediate comparators. It verifies nonnegative information advantage, identity of the decomposition, agreement with the earlier net-gain column and equality of static comparator values. It retains examples without selecting only favorable rows.

| Matched diagnostic | Count |
|---|---:|
| Rows paired | 3456 |
| Algebraic and pairing assertions | 13824 |
| Positive information advantage | 506 |
| Zero information advantage | 2950 |
| Positive net advantage | 262 |
| Zero net advantage | 370 |
| Negative net advantage | 2824 |
| Positive information but negative net advantage | 244 |
| Positive opportunity penalty | 2976 |
| Zero opportunity penalty | 480 |
| Negative opportunity penalty | 0 |
| Partial signals with positive information advantage | 0 |
| Partial signals with positive net advantage | 0 |

All executed checks passed. These are counts of synthetic matched configurations, not probabilities or evidence of real clinical or economic value.

## By measurement and information regime

| Measurement | Regime | Matched rows | Positive information | Positive net | Negative net |
|---|---|---:|---:|---:|---:|
| beds | perfect | 288 | 74 | 42 | 228 |
| beds | partial | 288 | 0 | 0 | 248 |
| beds | uninformative | 288 | 0 | 0 | 248 |
| community | perfect | 288 | 162 | 88 | 192 |
| community | partial | 288 | 0 | 0 | 248 |
| community | uninformative | 288 | 0 | 0 | 248 |
| ai | perfect | 288 | 88 | 16 | 248 |
| ai | partial | 288 | 0 | 0 | 248 |
| ai | uninformative | 288 | 0 | 0 | 248 |
| joint | perfect | 288 | 182 | 116 | 172 |
| joint | partial | 288 | 0 | 0 | 248 |
| joint | uninformative | 288 | 0 | 0 | 248 |

The sum of score differences in the JSON is an arithmetic diagnostic across the grid, not a population-weighted expected value. No scenario probabilities are supplied. Do not rank measurements by summing incomparable configurations with different loss weights. The paired comparison and the distribution of signs are useful for falsification, not a claim that one measurement is clinically superior.

## Concrete examples

- largestNetGain: measurement joint, noise perfect, delay 0, cost 0, budget 7, gate tolerance 0, terminal weight 5, boarding weight 3. Immediate regret 4971, blind regret 4971, measured regret 634; information 4337, opportunity penalty 0, net 4337.
- informationButLoss: measurement beds, noise perfect, delay 7, cost 2, budget 9, gate tolerance 0, terminal weight 5, boarding weight 3. Immediate regret 2204, blind regret 8331, measured regret 8312; information 19, opportunity penalty 6127, net -6108.

## Implications for local pilots

Before commissioning a measurement, declare the actual decision it may change, possible informative and uninformative outcomes, measurement delay and budget, ordinary-care opportunity cost, the feasible no-measure comparator, and the evidence required for a changed investment. If even a perfect signal cannot change a decision under the budget, measurement may serve other purposes but should not be justified by this decision model. If the informative signal has value but its delay makes the net comparison unfavorable, consider parallel measurement, lower-cost independent data collection, reversible initial improvements, or an explicitly staged portfolio. Those alternatives require a new model with shared early decisions; they are not established by this one.

Never postpone urgent clinical remediation solely to collect more investment information. Clinical safety, accessibility, actual patient outcomes and staff capacity remain separate decision gates. The diagnostic functions were executed against the committed CSV in the authoring runtime. The Node filesystem wrapper was not independently executed. No new empirical sources or parameter estimates are introduced.
