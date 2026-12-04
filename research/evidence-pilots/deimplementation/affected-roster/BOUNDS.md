# Logical bounds with an uncertain intersection

Let a,b be the verified unique list sizes and m the true overlap. Linkage review supplies an integer interval [l,h] for m. The affected union is u=a+b−m. Let x be the number of affected obligations not in either list. For a separately established finite universe M, feasibility requires 0≤m≤min(a,b), u≤M and 0≤x≤M−u. Let R be the independently verified recovered subset of the union; require 0≤R≤u.

The total affected is N=u+x. Enumerate all permitted integer m and x. The deterministic logical identification set is the collection of feasible tables. Its minimum and maximum N give bounds on the affected total; the minimum and maximum x give bounds on unseen affected. Outstanding affected lies between N_min−R and N_max−R. For positive totals, recovery coverage lies between R/N_max and R/N_min. An undefined denominator remains null.

The implementation does not assume list independence. A bounded universe alone can permit every off-list candidate to be affected. A large known-list recovery fraction may therefore coexist with substantial unseen work.

## Exactness

For each feasible overlap, every integer x between zero and M−u defines a compatible four-cell table of affected status and list membership. Conversely, every table satisfying the premises yields such an overlap and unseen count. Enumerating this interval therefore gives exact extrema over the stipulated feasible tables. This is a deterministic identification set, not a confidence interval. Uncertainty about whether the premises are correct is outside the bound.

If no feasible table remains, the model returns incompatible rather than inventing a population count. Investigate universe size, verification status, linkage, recovered count and assumptions. Do not repair incompatibility by relaxing clinical definitions after seeing the result.