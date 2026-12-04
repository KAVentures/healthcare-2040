# Probability audit of the verified off-list frame

After independently verifying the list intersection, enumerate the M−u off-list candidates. Draw a prespecified simple random sample without replacement of n unique eligible candidates from this fixed frame. Independently adjudicate actual affected status. Let y be determinate affected and w unresolved. Treat w as possibly affected for the upper bound. This requires an accurate determinate reference process and valid sampling; reference errors and convenience substitution invalidate the stated guarantee.

For a finite frame of size F with D affected candidates, the number X in the simple random sample has a hypergeometric distribution. The one-sided upper confidence endpoint is the largest integer D for which P_D(X≤y+w) is at least alpha (up to conservative numerical tolerance). The lower logical count is y; the logical upper count is F−n+y+w. The computed upper endpoint is restricted by that logical upper count. The previous project's exact audit method motivates this independently implemented tail inversion; it does not reproduce an optimal interval method.[^hc-e560]

## Unresolved results

For any realization, the true sampled affected count lies between y and y+w under the reference assumptions. Since the upper endpoint is nondecreasing in the count, substituting y+w cannot make the upper bound less conservative than using the true count. This does not resolve missing evidence or make the remaining clinical risk zero.

## Reporting

Specify frame size, sampling design, selection record, all sampled cases, determinate and unresolved reference counts, alpha, endpoint, implementation version and limitations. A census with no unresolved reference gives an exact count; a zero sample gives only the logical upper F. The one-sided confidence bound does not provide simultaneous coverage across multiple frames, looks or subgroups. Prespecify multiplicity handling for those designs.

## References

[^hc-e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110:1491–1499. https://doi.org/10.1080/01621459.2014.966191 [E560](../../../../evidence/SOURCES.md#e560).
