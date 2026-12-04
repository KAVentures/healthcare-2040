# Exact synthetic results

| Quantity | Count |
|---|---:|
| Complete operating-characteristic rows | 801792 |
| Exact candidate-pair likelihood comparisons (precomputed tables) | 7749640 |
| Composite-null risk checks | 696168 |
| Nonrectangular projection states | 22288 |
| Matched true-alternative comparisons per mixture | 35208 |
| Uniform mixture higher certification probability than prefix baseline | 5719 |
| Uniform mixture lower certification probability | 1946 |
| Low-count mixture higher certification probability | 7388 |
| Low-count mixture lower certification probability | 1480 |
| Equal probability, uniform mixture lower cost | 7800 |
| Equal probability, uniform mixture higher cost | 3323 |
| Equal probability, low-count mixture lower cost | 9407 |
| Equal probability, low-count mixture higher cost | 2560 |
| Rows with possible total certification lacking both group bounds | 47037 |

Nonrectangular states have max total strictly below sum of marginal maxima; they are counted across two mixture variants, both risk levels and all declared population-size pairs. They need not be reached by any particular policy. Candidate-pair comparisons are distinct arithmetic evaluations, not complete operating-characteristic rows. The group-bound gap is a claim-scope distinction, not a measured clinical adverse event.

| Verification | Passed |
|---|---:|
| Complete-sequence oracle comparisons | 1488 |
| Additional composite-null risk comparisons | 1140 |
| Exact uniform-mixture likelihood identity checks | 285 |
| Projection monotonicity under uncertainty enlargement | 4725 |

All executed comparisons passed. The calculation functions were executed in the authoring runtime. Independent scientific review, clinical validation, local Node file-writing wrapper and repository CI remain pending. Generated CSV rows are reproducible but not stored in Git. These results neither authorize deployment nor establish clinical effectiveness.
