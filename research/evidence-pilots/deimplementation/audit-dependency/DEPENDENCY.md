# Dependence across services and study arms

## Assumption, not observed network truth

Different sites may depend on the same clinical model, identity provider, integration, policy, receiving service or outage recovery team. The dependency map is a conservative proposed partition into groups that may have arbitrarily dependent outcomes within them. Distinct connected components are assumed mutually independent conditional on a fixed design. Lack of a drawn edge is not evidence of independence.

Represent each fixed site as a node, and each suspected shared dependency as an undirected edge. A connected component merges all transitively connected nodes. This may overmerge where pairwise links do not imply arbitrary joint dependence; that is deliberate conservatism. A global dependency can merge the entire study into one component. The component approach is not a general dependency-graph concentration theorem.

## Signed weighted contrast

Let X_i be true site risk in [0,1] and let w_i be a fixed nonnegative participant or site weight, separately normalized in each arm. The contrast is S=sum_A w_i X_i − sum_B w_i X_i. Within component g the contribution T_g lies between −sum_B w_i and sum_A w_i. Its range width R_g is sum of all nonnegative weights in that component, even if it includes both arms. Never cancel opposite signs when calculating a worst-case range.

Assuming the component variables are mutually independent, Hoeffding gives the one-sided radius

```
r = sqrt( log(1/alpha) * sum_g R_g^2 / 2 )
```

for deviations of S from its expected value.[^hc-e552] Combine with deterministic site logical intervals by adding the radius to the upper signed sum or subtracting it from the lower. Clip to [-1,1]. For independent components containing both arms this direct contrast is a distinct bound; it does not require independence between arms. All weights and graph choices must be fixed in advance.

## Interpretation and comparators

The target is the expected weighted contrast conditional on fixed sizes and the stated stochastic component structure. It is not automatically a finite-population randomization estimand. Participant-weighted and clinic-weighted targets answer different questions.[^hc-e553] Analyze the actual trial design separately.

| Topology | Fictional stress interpretation |
|---|---|
| none | all sites independent |
| paired | one cross-arm pair per site pair |
| regional | groups of five sites within an arm |
| regional-cross | groups of five site pairs sharing a receiving network |
| vendor | all sites in each arm connected |
| global | all sites connected through one dependency |

The grid compares these structures with identical site rosters and logical outcomes. Merging components cannot decrease sum R_g² because the weights are nonnegative. It therefore cannot improve this particular radius. That does not establish that actual correlations are harmful, nor does it quantify the actual covariance. The conservative approach can be too wide to be useful.

## Real verification

Document exact versions and dependency ownership. Test shared failures and independent alternatives, compare cross-site residual dependence where defensible, and preserve unknown dependencies. Do not select a favorable graph after seeing results. If a credible cross-component dependency is missing, the nominal coverage statement fails. No clinical certification follows.

## References

[^hc-e552]: Hoeffding W. Probability Inequalities for Sums of Bounded Random Variables. J Am Stat Assoc. 1963;58:13–30. https://doi.org/10.1080/01621459.1963.10500830 [E552](../../../../evidence/SOURCES.md#e552).

[^hc-e553]: Kahan BC et al. Estimands in cluster-randomized trials: choosing analyses that answer the right question. Int J Epidemiol. 2023;52(1):107–118. https://pubmed.ncbi.nlm.nih.gov/35834775/ [E553](../../../../evidence/SOURCES.md#e553).
