# Panel denominator and obligation multiplicity methods

AI-assisted methodological working note, elementary counting and weighted averages; not a novel theorem or clinical rule.

For n people with at least one known eligible obligation, m_i>0 obligations and c_i declared completions, obligation completion is sum(c_i)/sum(m_i). Person-weighted completion is the average r_i=c_i/m_i. The first is E[m r]/E[m] = E[r]+Cov(m,r)/E[m]. Neither is a general measure of care quality. The all-complete person fraction is at most the person-weighted fraction. People with no known obligations must be reported separately; they do not have a defined conditional completion fraction.

With one and nine eligible obligations and one and three completions respectively, obligation completion is 40%, person-weighted completion 66.7%, all-complete fraction 50%. Adding someone with no observed obligations leaves these conditional rates unchanged. The same weighting identity applies to usual-provider encounters.

If an independently defined universe contains M eligible obligations, K are observed, V verified complete and U observed but uncertain, then assuming the remaining observed obligations are reliably classified as not complete, possible completion is bounded by V/M and (V+U+M-K)/M. Width is (U+M-K)/M. The bounds are sharp for these stipulated classifications: all unknowns and missing obligations may be assigned incomplete or complete. They are not confidence intervals and do not identify a causal effect. Declines and withdrawals require explicit estimand definitions.

For M=100,K=70,V=50,U=5 the observed verified fraction is 71.4%, while the possible complete population fraction ranges from 50% to 85%. The independent eligible denominator is essential; a ledger cannot establish its own sensitivity.

The [CSV](sensitivity.csv) contains 240 invented scenarios varying universe size, coverage, observed completion and uncertainty. 480 JavaScript order/width checks were executed. No probabilities are assigned to the cases, and no clinical decision follows.
