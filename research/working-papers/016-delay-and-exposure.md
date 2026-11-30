# WP016 — The opportunity cost of delay and asymmetric uncertainty

30 November 2026. AI-assisted working note. Elementary conditional exposure accounting, not a new economic theorem, clinical decision rule or estimate of harm.

## 1. Defined comparison

Let a service be eligible for use only after independent evidence and applicable authority. For a fixed eligible cohort in period t, let E_t be additional actual exposures under an earlier eligible adoption strategy relative to a later one. Let d_t be an externally supplied absolute difference in an unfavorable outcome probability, comparator minus intervention, for those incremental exposures.

Under the assumptions that the relevant exposure and outcome contrasts are well defined, with no unmodeled spillovers or double-counted episodes, the expected difference in unfavorable outcomes is

    D = sum_t E_t d_t.

Positive D means fewer expected unfavorable outcomes with earlier adoption. Negative D means more. This is a linear accounting identity, not an estimator of causal effects. If case mix, other services or later outcomes change because of adoption, a more complete causal model is required.

## 2. Bounds with unresolved effect

Assume E_t>=0 and each unknown d_t is in a specified interval [l_t,u_t]. Then

    sum E_t l_t <= D <= sum E_t u_t.

Proof: multiply each inequality by a nonnegative exposure and sum. No independence is assumed. The resulting bounds are exact over the rectangular set of possible contrasts; restrictions on joint contrasts may narrow them. If the intervals are confidence intervals, simultaneous coverage is not implied by this arithmetic. They may instead be explicitly hypothetical scenario bounds.

If the lower bound is positive, earlier adoption is favorable on this modeled endpoint throughout the stated scenario set. If the upper bound is negative, later adoption is favorable on that endpoint. If zero lies inside the interval, the sign is unresolved. None of these conclusions determines whether the intervention meets clinical, legal, equity, severity or financial requirements.

## 3. Synthetic example

Suppose 1,000 additional eligible exposures occur monthly for six months and the assumed outcome contrast is +0.005. The expected difference is 30 fewer unfavorable outcomes in the earlier scenario. If d=-.005, the same exposure produces 30 more. If d is only bounded between −.002 and +.005, the difference is between −12 and +30.

These are invented probabilities and opportunities, not estimates of lives saved, preventable adverse events or acceptable risk. They show why an established beneficial effect and a merely hoped-for effect are different planning objects.

## 4. Cost and learning

Earlier preparation can generate useful evidence and reduce avoidable administrative delay; delayed rollout may allow improved information, stronger capability and reduced uncertainty. Neither strategy has a guaranteed advantage. Compare actual evaluation costs, opportunity cost, evidence produced and plausible outcomes, including ordinary service improvements. A staged research programme is different from exposing patients to unvalidated care.

The objective is to reduce time to trustworthy benefit. Do not monetize away severe harm or treat a positive scenario midpoint as clinical authorization. Actual outcome effects require independent comparative evidence and meaningful follow-up.
