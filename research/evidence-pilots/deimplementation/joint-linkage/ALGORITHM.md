# Joint identification by subset dynamic programming

## State

Process left vertices in fixed order. State consists of a bit mask of used right vertices and a four-vector of counts (N,A,R,U) for entities already constructed. For the next left vertex either retain it as unmatched or choose a compatible unused right neighbor. Required edges force their left vertex to select that right vertex; reserve required right endpoints from other vertices.

For an unmatched vertex add its label's unit vector. For a matched vertex add the combined label's unit vector and set the right bit. Deduplicate identical states, which have identical remaining choices and count contributions. After all left vertices, add every unmatched right label. Discard states where the unique candidate count exceeds M. Deduplicate final count tuples.

The implementation caps each side at 16 vertices. It is a small-component research algorithm, not a large-scale record-linkage service. The number of reachable masks and count vectors can grow exponentially. It does not silently approximate or provide production throughput claims.

## Joint bounds

For tuple (n,a,r,u), inside-frame represented entities E=n+a+r+u. Known affected K=a+r. Possible affected range is [K,K+u+M−E+B] with finite B. Verified recovery is exactly r in that tuple; outstanding range follows by subtracting r. The recovery ratio is r/N for N>0. Evaluate its extrema at permitted endpoints, treating r=0 and zero denominator explicitly. With no finite outside limit the upper total and outstanding are unbounded; ratio infimum is zero, not attained if r>0.

Take the minimum or maximum across feasible tuples. Count tuples are not matchings or probabilities: different matchings can produce the same tuple. The output preserves extremal feasibility but not matching multiplicities or posterior weights.

## Scaling proposal

A real implementation could split a graph into independent connected components and convolve feasible count sets, then apply global frame constraints. The exact implementation and its separate validation are in [COMPONENTS.md](COMPONENTS.md). Any global constraints coupling components must be retained. Do not combine extrema componentwise for a nonlinear ratio without proving joint attainability.