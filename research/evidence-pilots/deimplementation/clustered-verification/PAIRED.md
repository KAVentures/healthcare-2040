# Paired-service sensitivity model

## Motivation

Paired sites may have matched baseline resources or geography. The pair is the independent unit in the paired demonstration. The model does not assume independence of the two cluster outcomes within a pair.

Define D_j=X_{Aj}−X_{Bj}∈[-1,1]. For fixed weights v_j that sum to one, each weighted term has range width 2v_j. If pairs are independent, the one-sided Hoeffding radius for a weighted mean contrast is sqrt(2 sum(v_j²) log(1/alpha)).[^hc-e552] Obtain logical pair bounds by subtracting the comparator upper from intervention lower and vice versa.

## Weighting

Equal-pair weighting gives every pair equal weight. The alternate pair-size weighting uses the frozen sum of the two site sizes as the weight denominator. It targets a weighted average of within-pair differences, not generally the same estimand as the difference of participant-weighted arm means.

Example: pair 1 has a large intervention site and small comparator, pair 2 the reverse. Summing pair sizes cannot reconstruct the arm-specific participant weights. Declare the estimand before analysis.

## Randomization limitation

The paired function is a stochastic bounded-contrast envelope, not a randomization test or estimator of causal effects for a finite set of pairs under treatment assignment. It does not account for treatment-induced cluster sizes, interference across pairs, pair dropping, or covariate-adaptive allocation. A real paired cluster trial must specify analysis compatible with its design and separately evaluate baseline imbalance and missingness.[^hc-e547]

## Stress cases

| Case | Expected consequence |
|---|---|
| Correlation within a pair | Allowed by bounded contrast formulation |
| Shared dependency across pairs | Independence assumption fails |
| One missing endpoint in one arm | Widen logical interval |
| Dominant pair weight | Larger concentration radius |
| Pair dropped after randomization | Target changes; report and investigate |
| Material version change | Reassess estimand and study design |

No live deployment or clinical recommendation follows. The paired routine is a supplement to, not a replacement for, the main independent-arm laboratory.

## References

[^hc-e547]: Campbell MK, Piaggio G, Elbourne DR, Altman DG; CONSORT Group. CONSORT 2010 statement: extension to cluster randomised trials. BMJ. 2012;345:e5661. https://doi.org/10.1136/bmj.e5661 [E547](../../../../evidence/SOURCES.md#e547).

[^hc-e552]: Hoeffding W. Probability Inequalities for Sums of Bounded Random Variables. J Am Stat Assoc. 1963;58:13–30. https://doi.org/10.1080/01621459.1963.10500830 [E552](../../../../evidence/SOURCES.md#e552).
