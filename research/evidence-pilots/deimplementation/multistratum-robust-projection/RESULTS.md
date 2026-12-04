# Synthetic results and verification

All inputs are invented and unweighted. A DP transition is an arithmetic state update, not a clinical trial or independently sampled case. A projection is a distinct calculation of an upper objective under a specified design; the experiment includes repeated variants and correlated calculations.

| Computational quantity | Count |
|---|---:|
| Direct enumeration oracle cases | 4320 |
| Complete oracle assignments examined | 361272 |
| Retained-score entries compared | 45996 |
| Witnesses verified in oracle cases | 4320 |
| Oracle-case DP transitions | 280512 |
| Shared-budget monotonicity checks | 2880 |
| Invalid-input rejection checks | 7 |
| Full-prefix sequential risk settings | 1152 |
| Predictable-policy risk settings | 3456 |
| Complete sequence tuples evaluated | 4224 |
| Fixed-prefix vector exclusion evaluations | 236160 |
| Predictable-path exclusion evaluations | 109440 |
| Multistratum design comparisons | 240 |
| Exact objective projections | 6600 |
| Experiment DP transitions | 4755944 |
| Weighted-objective transitions | 2172820 |
| Largest DP layer | 1294 |
| Experiment witnesses verified | 6600 |

All executed assertions passed.

| Paired projection findings | Count |
|---|---:|
| Shared-cap total/weighted projections strictly tighter than independent local caps | 304 |
| All-prefix total/weighted projections strictly wider than predictable regime | 0 |
| Joint total below sum of marginal maxima (all variants) | 304 |
| Joint weighted total below weighted sum of marginal maxima | 304 |

These are arithmetic properties of the stipulated grid. They are not estimated frequencies of clinical errors, evidence of comparative clinical benefit, or universal performance claims. The reference cap is assumed, not estimated. The all-prefix regime may be wider because it covers more information-dependent sampling choices. A larger confidence region may be the appropriate result rather than an inefficiency.

The authoring runtime executed the functions; the local Node file-writing wrapper and GitHub CI were not independently executed. Independent scientific review and clinical validation remain pending.
