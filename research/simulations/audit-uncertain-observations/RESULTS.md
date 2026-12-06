# Executed deterministic results

## Single-stratum fixed-size sampling

For each N=2 through 16 and n=1 through N, examine every possible true cohort positive count K. For each of nine combinations of maximum missing ratings m=0,1,2 and maximum recorded-rating errors e=0,1,2, enumerate every supported sample count and every observation triple attainable by deleting and flipping within those caps. Missingness and flips can be chosen adversarially after observing the sample. For each method, sum the hypergeometric weights of sample counts for which at least one permitted observation causes noncoverage. The resulting worst-case coverage is calculated using integer combinatorial weights, not Monte Carlo.

| Computational measure | Count |
|---|---:|
| Fixed-size designs | 135 |
| Design/true-total pairs | 1,630 |
| Design/true-total/observation-budget contexts | 14,670 |
| Supported sample-count visits | 42,210 |
| Permitted observation comparisons | 228,270 |
| Compatible-count exact-interval containment checks | 49,140 |
| Logical-bound containment checks | 49,140 |
| Robust coverage below 95% | 0 |
| Unknown-as-negative coverage below 95% | 10,171 |
| Complete-case shortcut coverage below 95% | 8,938 |

The smallest robust coverage in this grid is 200/210 = 95.2381%, at N=10,n=4,K=5 and no missingness or error. The two naive shortcuts can attain zero coverage in a constructed setting: N=2,n=1,K=0 and one permitted erroneous rating. This is an existence counterexample under deliberately adversarial observation support, not a claim about the prevalence or magnitude of bias in actual clinical audits.

For one fixed sample of 20 among 100 obligations, with 12 recorded successes, 6 recorded non-successes and 2 unknowns:

| Stipulated recorded-error cap | Logical count interval | 95% confidence hull |
|---:|---|---|
| 0 | 12–94 | 39–86 |
| 1 | 11–95 | 34–90 |
| 2 | 10–96 | 30–93 |
| 5 | 7–99 | 18–99 |

The two naive intervals are 39–79 and 44–85 respectively, unchanged when the allowed rating error increases. Their nominal confidence interpretation is unsupported under the declared arbitrary observation faults. When the 20 sampled records are the entire population, with cap 1, the robust hull is exactly the logical interval 11–15. If all 20 sampled reviews among 100 are missing, the robust hull is 0–100.

## Shared-error-budget stratified study

The second calculation enumerates all observed triples y,f,u with nonnegative integer entries and y+f+u<=N. It combines two strata of sizes 3 and 4 (700 tables) and three strata of size 2 (1,000 tables). Every table is assessed at shared caps E=0,1,2. A separate direct reference enumerates sampled truth-count vectors and explicitly enumerates possible unknown-outcome positives to calculate minimum recorded errors; it uses the same marginal confidence intervals and therefore independently checks the budget optimization, not the statistical tail-inversion theorem.

| Computational measure | Count |
|---|---:|
| Synthetic observed stratum tables | 1,700 |
| Shared-cap comparisons | 5,100 |
| Direct reference vector visits | 40,165 |
| Endpoint witness checks | 10,200 |
| Cap monotonicity checks | 3,400 |
| Separate-cap relaxation containment checks | 5,100 |
| Shared cap strictly tightens the relaxation | 1,625 |
| Complete-census formula comparisons | 1,098 |

Every optimized endpoint matched the reference. The strict-tightening count is a property of the constructed grid, not a frequency in a clinical population.

Worked example: strata of sizes 100 and 60, sampled sizes 20 and 12; recorded positives 12 and 4, negatives 6 and 6, unknowns 2 and 2. With a single shared cap of two wrong recorded ratings, the total-count simultaneous hull is 34–141 of 160 (21.25–88.125%). If each stratum is instead allowed two errors independently, the relaxed hull is 29–147. With shared cap zero, both yield 43–135. If the second stratum is not sampled at all, its contribution remains unconstrained from 0 to 60; the shared-cap total interval is 27–154. These examples show why the sample and error-budget boundaries must be stated explicitly.

No real patient observations, measured reviewer error rate, sample-size recommendation or clinical outcome estimate follows.
