# WP034 — Functional occupancy, survival and support under competing transitions

30 November 2026. AI-assisted methodological note using standard multistate cohort accounting and partial identification. Not a new mathematical theorem, clinical forecast, disability valuation or intervention recommendation.

## 1. Closed cohort

Let x_t be a row vector of expected counts in three mutually exclusive living states and an absorbing death state. Define a stochastic transition matrix P_t with nonnegative entries and rows summing to one. Then x_(t+1)=x_t P_t. The total cohort is conserved, and cumulative deaths cannot decrease. A state denotes a hypothetical functional classification, not the overall wellbeing or worth of a person.

Let L_t be the sum of living counts at a boundary. For a finite horizon T, trapezoidal occupancy approximates the restricted alive time by sum from t=0 to T-1 of (L_t+L_(t+1))/2. Apply the same operation to each living-state count. Linearity gives exact equality between the sum of state-specific approximations and the alive-time approximation. It does not make the half-cycle approximation exact for actual within-period trajectories.

## 2. Two distinct dimensions of improvement

For two configurations define changes in restricted alive occupancy A, capable occupancy C and remaining living occupancy R. Then delta A = delta C + delta R. An increase in A alone says nothing about the sign of delta R. If C increases by more than A, R decreases. If C increases by less than A, R increases. This accounting identity is independent of the transition model.

The baseline and mortality-only scenarios illustrate the latter possibility. Under the fictional parameters, mortality reduction adds approximately 5.24 alive years and 2.40 capable-state years per initial cohort member over forty years, implying approximately 2.84 additional years in the other living states. The integrated scenario adds approximately 8.39 alive years and 8.62 capable-state years, with approximately 0.23 fewer years in the other states. These are uncalibrated examples, not predicted longevity effects.

## 3. Transition perturbations and exposure

In the companion model, an off-diagonal probability p_ij is multiplied by 1+e_t(m_ij-1), where e_t is a stipulated population-average exposure fraction and m_ij is a nonnegative multiplier. The diagonal is the residual needed for a stochastic row. A valid row requires the sum of modified off-diagonal entries not to exceed one. Infeasible combinations are rejected. This approach treats exposure as a common transition modifier; it does not identify a causal effect of individual participation, nor preserve person-specific histories.

Effective exposure is specified as coverage times persistence to elapsed periods after a start date. This is a stylized waning mechanism, not a measured persistence model. Mortality, recovery and decline can be varied separately. Real hazards, age progression, competing events, heterogeneity, recurrent episodes and outcome uncertainty require more appropriate empirical methods.

## 4. Resource accounting

Let c_i be an invented cost per state occupancy unit and r_i be an invented support-resource weight. Total state expenditure is the scalar product of occupancy and cost. Adding programme expenditure yields a finite-horizon resource ledger, not a fiscal forecast. Changes in survival and support can move in opposite directions from changes in unit resource intensity. No universal savings implication follows from lower mortality or from improved function.

The model does not attach quality weights to lives. Support requirements are not moral valuations. Actual health economics requires clinically meaningful outcome measurement, preferences, lawful decision processes, appropriate alternatives, actual resource prices, discounting and uncertainty.

## 5. Missing functional observations

Suppose an eligible baseline cohort of N has D known deaths by a fixed horizon, F observed alive people meeting a prespecified functional outcome, G observed alive people not meeting it, and U known alive people with an unknown functional outcome. Assume vital status is known and N=D+F+G+U. The all-cohort proportion alive and meeting the outcome lies between F/N and (F+U)/N. The conditional proportion among survivors lies between F/(N-D) and (F+U)/(N-D) when N>D. Both intervals are sharp under only these assumptions, because the unknown observations may all fail or all meet the outcome. Death is not treated as missing function.

For two independent cohort summaries, the sharp difference bounds for the all-cohort proportion are lower(intervention)-upper(comparator) and upper(intervention)-lower(comparator). A positive complete-case contrast does not establish a positive all-cohort contrast when missingness permits reversal. These are logical identification intervals, not confidence intervals and not evidence of causal treatment effects. If vital status is itself incomplete, the formulas do not apply without expanding the state space.

## 6. Research use

Prespecify meaningful function measures with patient participation, survival, eligibility, follow-up, missingness and statistical methods. Do not equate survivor-conditioned estimates with the effect in the baseline cohort. Independently evaluate access, treatment burden, harms, wellbeing and actual resource use. Distinguish biomarker changes from demonstrated clinical benefit.

[Closed cohort laboratory](../simulations/healthy-lifespan/README.md) and [missing observation laboratory](../simulations/healthy-lifespan-observation/README.md) implement the fictional examples. No empirical effect, new treatment, clinical authorization or independent appraisal is claimed.
