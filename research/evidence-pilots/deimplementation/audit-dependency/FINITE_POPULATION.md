# Exact discrete audit bounds with nonzero and unresolved results

## Fixed finite roster

Freeze an eligible roster of N labels or opportunities before random selection. The target D is an integer count of binary true outcomes in that fixed roster. Draw n uniformly without replacement, with every n-element subset equally likely. The true sample event count X is hypergeometric:

```
P(X=x | N,D,n) = choose(D,x) choose(N-D,n-x) / choose(N,n)
```

Its support is max(0,n−(N−D)) through min(n,D). A finite-population interval can be obtained by inverting hypergeometric tails; Wang discusses exact intervals for these parameters.[^hc-e560] Our implementation is a simple conservative tail inversion, not a claim to implement that article's optimal interval algorithms.

## One-sided limits

For observed x, retain all D in [x,N−n+x] for which P_D(X≤x)≥a. The largest retained D is U(x). The smallest lower bound is obtained by reflection, L(x)=N−U(n−x). The upper tail probability is monotone in D by coupling nested event sets in the same uniformly drawn subset.

When the true D is fixed, the event U(X)<D is contained in the set where P_D(X≤X)<a. This lower-tail rejection set has probability at most a. Reflection gives the corresponding one-sided lower bound. Discrete probabilities generally make the interval conservative. The two endpoints are separately one-sided, not automatically a simultaneous two-sided interval at the same alpha.

## Unresolved adjudication

If the selected n cases contain y confirmed events, z confirmed non-events and u unresolved, then X∈[y,y+u] and n=y+z+u. No missing-at-random assumption is needed to envelope the unknown sample result, provided confirmed labels are accurate and selection itself was uniform. Monotonicity yields lower L(y) and upper U(y+u). The extreme logical bounds without sampling inference are y and N−z.

Do not replace an inaccessible sampled case with a convenient available one. Keep it selected and unresolved. A census can still be indeterminate: if n=N, the interval is [y,y+u]. With n=0, the interval is [0,N]. No confidence procedure establishes ground truth if both recorded and adjudicated labels are unreliable.

## Numerical implementation

The prototype caches log-factorials and uses scaled log summation for the lower tail. Binary search retains equality plus a small numerical tolerance in the conservative direction. Reflection avoids subtracting a near-one CDF. Inputs are checked for integer consistency. Large populations, extreme alpha values and numerical libraries require independent validation; this is not certified clinical software.

The finite coverage audit enumerates all possible event counts and sample outcomes for small N, tests monotonicity and calculates one-sided rejection probabilities. It checks finite examples, not a formal floating-point proof. No patient data.

## References

[^hc-e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110:1491–1499. https://doi.org/10.1080/01621459.2014.966191 [E560](../../../../evidence/SOURCES.md#e560).
