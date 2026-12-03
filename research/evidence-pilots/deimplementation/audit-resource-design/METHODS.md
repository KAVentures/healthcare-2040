# Finite-population variance and bounded allocation

## Assumptions

A fixed population has H disjoint strata, with N_h positive integer units and unknown true binary event count D_h. Within each stratum select n_h units uniformly without replacement, independently of selection in other strata. Every selected reference outcome is assumed determinate and correct for this variance objective. Define p_h=D_h/N_h and W_h=N_h/N where N=sum N_h.

The estimator is sum_h W_h times the observed sample event fraction in stratum h. Under the sampling assumptions it is unbiased for the finite-roster event proportion. This is a sampling design statement, not an independent-episode clinical risk model.

## Derivation

For N_h>1 the finite-population variance with denominator N_h−1 is S_h²=N_h p_h(1−p_h)/(N_h−1). The simple-random-sampling sample-mean variance is S_h²(1/n_h−1/N_h). Independence of the stratum samples makes the weighted total variance additive:

```
V(n,p) = sum_h A_h(p_h) * (1/n_h - 1/N_h)
A_h(p_h) = W_h^2 * N_h/(N_h-1) * p_h*(1-p_h)
```

A singleton stratum must be fully sampled and has variance zero. A fully sampled stratum contributes zero sampling variance even if its true event proportion is not zero. Unsampled strata are excluded from this estimator contract, not assigned zero variance.

The formula is evaluated against exact finite-roster event proportions in the held-out grid: p_h is rounded to an attainable D_h/N_h. The prior objective uses continuous hypothetical p_h and the robust objective maximizes over a continuous interval, deliberately enclosing any discrete event fractions in that interval.

## Cost and box constraints

Choose integer n_h with l_h≤n_h≤u_h≤N_h and sum c_h n_h≤B. Costs are positive integers in fictional normalized units, not estimates of clinical salary or patient burden. The minimum feasible budget is sum c_h l_h. An insufficient budget is explicitly infeasible.

Classical optimum allocation and its box-constrained extensions motivate the question.[^hc-e569] The project uses an integer dynamic program because unit costs and the available budget are discrete. It is not a reproduction of the cited continuous algorithm.

## Prior and robust objectives

For a fixed prior p_h, minimize V. For rectangular uncertainty p_h∈[a_h,b_h], the maximum of p_h(1−p_h) is attained at the point in the interval nearest 0.5. Every coefficient (1/n_h−1/N_h) is nonnegative. Because the intervals are independent Cartesian restrictions, the worst-case sum equals the sum of separate maxima.

Minimizing this worst-case sum is therefore equivalent to the same separable optimization using those maximizing coefficients. This is exact for the stated continuous rectangular model up to floating-point tolerance; it is not exact for a correlated joint uncertainty set, uncertain audit cost, uncertain reference accuracy, or a clinical loss function. A prior outside the uncertainty interval is rejected.

## Boundaries

A design with small variance can still miss a rare severe event, fail to cover an inaccessible population or have systematically incorrect reference labels. Variance minimization is not noninferiority testing. Finite-population confidence envelopes and unresolved adjudication belong in the separate analysis after selection.[^hc-e560] Clinical oversight and staffed restoration remain independent gates.

The validation suite enumerates all simple random subsets of small binary populations and checks the formula numerically. It also compares the integer optimizer against all feasible allocations of small problems. These finite checks are not independent statistical replication.

## References

[^hc-e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110:1491–1499. https://doi.org/10.1080/01621459.2014.966191 [E560](../../../../evidence/SOURCES.md#e560).

[^hc-e569]: Wesołowski J, Wieczorkowski R, Wójciak W. Recursive Neyman algorithm for optimum sample allocation under box constraints on sample sizes in strata. Survey Methodology. 2024;50(2):487–511. Statistics Canada. https://www150.statcan.gc.ca/n1/pub/12-001-x/2024002/article/00003-eng.htm [E569](../../../../evidence/SOURCES.md#e569).
