# Synthetic expected-value sensitivity model

The model generates a balanced schedule with two clusters per sequence, one untreated baseline period and staggered adoption until every cluster is assigned. Each row represents a cluster-period expectation, not a patient observation. Allocation order is fixed for reproducibility and does not simulate a randomization distribution. Cluster offsets and heterogeneous trends are deterministic. No uncertainty intervals, statistical significance, trial power or clinical effect estimates are produced.

For cluster i, period t, let Z indicate assigned intervention and A denote exposure age (1 at first assigned period). Let p0 be baseline completion probability plus calendar and cluster terms. The stipulated direct benefit curve d(A) is multiplied by stipulated uptake. Control cells receive spillover proportional to the treated share. A separate missingness process removes success and failure mass, potentially asymmetrically. All rates are bounded by construction; parameters are hypothetical.

The outputs are distinct:

| Output | Definition |
|---|---|
| target | Equal-cluster-period mean direct probability increment among assigned cells, excluding spillover and missingness |
| oracleFE | Two-way cluster and calendar fixed-effect coefficient for the hypothetical direct-only complete outcome |
| actualFE | Same coefficient after specified control spillover but before missingness |
| observedFE | Coefficient using observed outcome expected risks |
| crudeObserved | Treated versus untreated observed risk weighted by expected observed episode counts |
| concurrentObserved | Average within-calendar crude risk contrast, only in periods with treated and untreated clusters, equally weighted across those periods |
| lower/upper | All-eligible crude risk-difference logical missing outcome bounds |
| support | Fraction of treated cells with concurrent untreated comparator |
| weightSum/minWeight | Sum and smallest exposure-age coefficient weight |
| timingBias/spilloverShift/missingShift | Oracle minus target, actual minus oracle, and observed minus actual; descriptive decomposition |

The fixed-effect coefficient residualizes binary assignment against cluster and calendar means in this balanced grid. Because it uses unweighted cluster-period expected risks, volume scenarios affect episode-weighted crude contrasts and logical bounds rather than that coefficient. The direct-only target differs from the assignment coefficient's weighting under dynamic effects. This echoes a known methodological concern but is not a reproduction of the published mixed-model calculations.[^hc-e534] Real inference needs a statistician, a justified estimand and a correlation model.

## Design lattice

Sequence counts 2/3/4/5; calendar trend -0.04/-0.02/0/0.02/0.04 per full study; effect shapes constant/ramp/delayed/fade; spillover 0/0.01/0.03/0.06; missingness complete/balanced/differential; uptake 0.5/0.8/1; cluster trend -0.03/0/0.03; volume equal/early-heavy/late-heavy. Full factorial, not sampled real settings. Every parameter combination retained. CSV rounded to six decimal places; calculations use full precision.

Missingness bounds: among the treated and control groups separately, observed success mass divided by all eligible mass is the lower bound and one minus observed failure mass divided by eligible mass is the upper bound. Subtract opposite extrema to bound the unadjusted contrast. This does not bound an adjusted causal estimand.

The model does not account for recurrent patients, random variation, correlated clinical harm, dynamic assignment, interference among treated sites, resource optimization or actual adoption decisions. It is not a clinical trial sample size calculator. Read [verification](VERIFICATION.md) and [grid](grid/README.md).

## References

[^hc-e534]: Kenny A, Voldal EC, Xia F, Heagerty PJ, Hughes JP. Analysis of stepped wedge cluster randomized trials in the presence of a time-varying treatment effect. Stat Med. 2022;41(22):4311–4339. https://doi.org/10.1002/sim.9511 [Source record E534](../../../evidence/SOURCES.md#e534).
