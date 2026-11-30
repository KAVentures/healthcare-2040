# WP039 — Representative population observation and intervention-effect identification

30 November 2026. AI-assisted methodological working note using finite-population accounting and linear contrast decomposition. Standard mathematical tools, not a novelty claim, clinical recommendation, epidemiological forecast or validated causal estimator.

## 1. Finite-population observation

Let N_j>0 denote the size of stratum j in a specified finite target population. Let n_j be the number with a known verified binary outcome, and y_j the number of these observed outcomes that are positive. Assume 0<=y_j<=n_j<=N_j. No random sampling, perfect representativeness or exchangeability is assumed. Within this toy accounting, the known observed outcomes and group sizes are stipulated to be correct.

There are m_j=N_j-n_j missing outcomes. If z_j of them are positive, the true finite-population proportion in that stratum is

    p_j=(y_j+z_j)/N_j, 0<=z_j<=m_j.

Consequently y_j/N_j <= p_j <= (y_j+m_j)/N_j. These endpoint bounds are sharp: the lower endpoint is attained by making every missing outcome negative, and the upper by making every missing outcome positive. Intermediate feasible values are discrete because z_j is an integer. The interval hull has width m_j/N_j.

If independently justified information restricts the missing positive fraction to [l_j,u_j], the feasible integer counts satisfy ceil(l_j m_j)<=z_j<=floor(u_j m_j). When the lower count exceeds the upper count, the restriction is infeasible. Such restrictions must come from an appropriate empirical or substantive basis; an imputation method does not independently justify them. If m_j=0, z_j=0.

For mutually exclusive and exhaustive strata, let N=sum_j N_j and w_j=N_j/N. The population proportion is sum_j w_j p_j. Without cross-stratum restrictions, its sharp endpoints are the weighted sum of the corresponding stratum endpoints. In the unrestricted case, the total identification interval width is sum_j m_j/N=1-sum_j n_j/N. This result is an accounting identity, not a sampling confidence interval. Under uncertainty about the actual target population or reference labels, these bounds need not apply.

## 2. Composition versus within-stratum selection

If n_j>0, the observed stratum proportion is q_j=y_j/n_j. The pooled observed proportion uses weights n_j/sum_k n_k, whereas the population-standardized observed proportion uses N_j/N. They can differ solely because the observed composition differs from the target composition. Standardization can address this composition difference for the selected stratification, but it does not establish that q_j=p_j.

Indeed, where 0<n_j<N_j, with c_j=n_j/N_j and missing positive proportion v_j=z_j/(N_j-n_j),

    p_j=c_j q_j+(1-c_j)v_j.

The within-stratum deviation q_j-p_j=(1-c_j)(q_j-v_j) remains unidentified unless the missing outcomes are known or restricted. If a positive-weight stratum has no observation, the standardized observed proportion using its observed rate is undefined. Inventing an observed rate in that stratum silently adds an assumption.

The [representativeness laboratory](../simulations/public-health-representativeness/README.md) provides an invented population of 1,000 split into two abstract strata. With 76% observed, the pooled proportion is 11.58%, the standardized observed proportion is 16%, and the unrestricted finite-population interval is 8.8–32.8%. Balancing coverage changes the pooled proportion to 16% while retaining 16% standardized observed proportion. These numbers concern only the specified invented counts.

## 3. Contrasts with incomplete observations

For two populations with interval hulls [L_A,U_A] and [L_B,U_B], the difference p_A-p_B lies in [L_A-U_B,U_A-L_B]. The endpoints are jointly attainable if missing outcomes in each population are freely assignable under their respective restrictions and there are no shared constraints. The sign of a descriptive difference is not identified if both positive and negative values remain feasible. This does not identify a causal effect, even when the interval is narrow.

Independent representative observation may improve what is known; it can also introduce measurement error or ethical and resource burdens. The accounting identities cannot choose an appropriate sampling design, measurement procedure or data-collection programme. Actual evaluation should address sampling variation, measurement validity, nonresponse and clustering separately.

## 4. Measurement and causal contrasts

For a binary reference outcome with probability p, suppose a recorded positive outcome has conditional sensitivity s and false-positive fraction f. By total probability,

    q=s p+f(1-p)=f+(s-f)p.

The measurement discrepancy is q-p=f+(s-f-1)p. When s and f are known and s>f, inversion gives p=(q-f)/(s-f), provided the result lies in [0,1]. If s=f, q does not identify p. Other identifying arrangements are possible; this laboratory restricts its inverse to s>f. Near equality, inversion amplifies error in q by 1/(s-f). Actual uncertainty in s and f and imperfect reference labels require additional analysis.

Define D(x) as the treated-group post-minus-pre mean of x minus the analogous comparison-group change. The operator is linear. Therefore

    D(q)=D(p)+D(q-p).

If p in the stipulated toy mechanism is a sum of untreated counterfactual, treatment and comparison spillover components, with treatment zero before introduction and in the comparison group,

    D(p)=tau+D(counterfactual)+D(spillover),

where tau is the treated-group mean post-introduction effect in this exact construction. Substitution yields

    D(q)-tau = D(counterfactual)+D(spillover)+D(q-p).

The expression separates three possible discrepancies in this specific additive accounting model. It does not generally identify those components from observed data. For stable common measurement parameters, D(q)=(s-f)D(p) because the constant f cancels. Different measurement parameters across groups or time need not preserve sign.

The [intervention evaluation laboratory](../simulations/public-health-intervention-evaluation/README.md) gives several counterexamples. With parallel latent trends, no spillover and a stipulated -2 percentage-point effect, stable imperfect measurement gives -1.18 points recorded difference-in-differences. Improving ascertainment in the treated group from .6 to .95 gives +4.34 points. Conversely, an imposed +2-point unfavorable effect combined with reduced ascertainment can produce a -2.78-point recorded contrast. All inputs are invented.

## 5. Counterfactual validity is distinct from measurement validity

Even an oracle with exact simulated measurement parameters can recover only the latent contrast. When the untreated trends differ or spillover affects the comparison, the latent difference-in-differences generally differs from the stipulated causal effect. For example, an invented differential trend of .001 per period across equal 24-period pre and post windows contributes .024 to the contrast, reversing the sign of a stipulated -.02 effect.

Interrupted time-series analysis and appropriate comparison series may assist population evaluation under their assumptions (E375–E376). Neither is equivalent to the simple difference-of-means operator here. Counterfactual selection, autocorrelation, time-varying confounding, heterogeneous effects, adoption timing, spillover and uncertainty require appropriate study-specific methods. The laboratory does not fit an interrupted time-series model or assess sampling uncertainty.

## 6. Implications for public-health intelligence

Separate surveillance observation, forecasting, decision authority, actual intervention and patient-relevant outcomes. Where observation changes, investigate how this affects measured trends. Evaluate credible conventional alternatives and actual service access and delivery. Keep surveillance proportionate, accountable and subject to independent review (E373–E374).

No real effect, surveillance target, operational threshold, allocation rule or personal profiling follows from these mathematical examples. Empirical validation and independent appraisal remain outstanding.
