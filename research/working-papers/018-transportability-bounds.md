# WP018 — Bounded transportability when clinical evidence does not cover the target system

30 November 2026. AI-assisted methodological working note. Elementary weighted interval arithmetic and established partial identification and transportability concepts, not a new theorem or a clinical decision standard. Extends WP004 (missing outcome bounds) and the [international transportability framework](../../systems/transportability.md). The subject here is uncertainty in conditional **causal contrasts across settings**, not missing outcome observations.

## 1. Target estimand and assumptions

Define a binary patient-relevant endpoint Y, oriented so a positive risk difference is desirable, a precisely defined intervention and comparator, target population and follow-up. Let X partition the target into finitely many disjoint strata with target weights w_g >= 0 summing to one. The target average causal risk difference is

    D_T = sum_g w_g d_g,

where d_g is the target conditional causal risk difference. This expression follows from linearity of expectation for potential outcomes on a common target population. It presupposes well-defined interventions and outcome, appropriate consistency and no unmodeled interference. It is not by itself an identification formula.

For a stratum with credible source evidence and a plausible mechanism shared with the target, suppose an externally supplied source contrast s_g in [-1,1] and a sensitivity restriction |d_g-s_g| <= delta_g are stipulated. Neither the source contrast nor the restriction is inferred by this note. Identification of s_g requires a valid source design and analysis. The target restriction requires substantive assumptions about effect modifiers, intervention identity, service conditions and measurement. A sensitivity range of zero asserts exact conditional transportability.

A stratum with no credible support is assigned the logical risk-difference range [-1,1] unless justified target information narrows it. This is deliberately cautious. If baseline risk is known and relevant, valid bounds can be narrower; the prototype does not infer that information. Lack of support is not evidence of no benefit.

## 2. Bound and proof

Let [l_g,u_g] be the justified allowable contrast interval for each stratum. A supported stratum has

    l_g = max(-1, s_g-delta_g)
    u_g = min(1, s_g+delta_g).

For an unsupported stratum use [-1,1]. Any credible target constraint [a_g,b_g] may be intersected with this range if it refers to the same causal contrast; an empty intersection indicates inconsistent assumptions or incompatible evidence and must be investigated rather than averaged.

Since w_g is nonnegative, multiplying the stratum bounds and summing yields

    L = sum_g w_g l_g <= D_T <= U = sum_g w_g u_g.

For the specified rectangular set of allowable conditional contrasts, the extrema are achieved by choosing every lower or upper endpoint respectively. This is sharp **relative to that mathematical set**, not necessarily to the real causal model: cross-stratum restrictions, known potential-outcome margins, sampling design or interference could change the feasible set. The model deliberately does not invent these restrictions.

The width U-L equals sum_g w_g(u_g-l_g). This decomposition attributes uncertainty width to strata under the stipulated ranges, not to the quality of individual studies. Zero-weight strata contribute zero.

## 3. Unsupported populations

If unsupported target mass is m and the remaining supported contrast is known exactly as a weighted contribution K, the rectangular bound is [K-m,K+m]. Its width is 2m. Even a strong observed source benefit can therefore have an unresolved target direction if unsupported mass is sufficiently large. Reporting only the supported conditional estimate is not the target average.

If credible local evidence narrows one stratum's interval from width W to width W' <= W, the overall width decreases by w_g(W-W'), holding everything else fixed. This is a geometric sensitivity result, not a value-of-information analysis. Actual research priorities depend on clinical severity, cost, feasibility, equity and whether a study would actually resolve uncertainty. A small population with a high-consequence outcome may deserve priority despite a small contribution to this average.

## 4. Worked example

Take target weights 0.5, 0.3 and 0.2. The first two strata have hypothetical source risk differences +0.08 and +0.03, and an assumed maximum target deviation of 0.02 each. The third is unsupported. The weighted supported contribution centered on the source effects is 0.049, and its maximum deviation is 0.016. With the third stratum in [-1,1], the target bounds are [-0.167, +0.265]. The direction is unresolved. If independent, applicable local evidence restricts the third stratum to [-0.02,+0.04], the interval becomes [+0.029,+0.073] under the same other assumptions.

All numbers are invented. The narrowed interval is conditional on the validity of the supplied local and source restrictions, and is not a confidence interval. A positive lower bound does not establish safety, regulatory eligibility, clinical relevance, acceptable subgroup outcomes, affordability or authority to adopt a service.

## 5. Sampling and identification uncertainty

Source and target effect estimates can have substantial sampling uncertainty. To use estimated intervals in a bound with inferential coverage, specify a method that handles simultaneous uncertainty in effect estimates, weights and assumptions; pointwise confidence intervals do not automatically provide joint coverage. A measured baseline or local observational association cannot be inserted as a causal constraint without a justified design. Overlap in observed variables is necessary for many transport estimators but not sufficient for conditional transportability.

Document unmeasured modifiers, changes to intervention or comparator, missing data, clustering and uncertainty in weights. If an endpoint or intervention changes meaning, do not compute a transported effect at all. For example, a study of successful referral submission does not identify a contrast in clinical outcome, even if the populations match.

## 6. Implementation implications

A source study should supply the mechanism, endpoint, exact configuration, population, context and conditional evidence. A target service should identify unsupported strata and relevant institutional differences before producing any effect estimate. Use appropriate local study methods to reduce uncertainty. Keep the assumed deviations visible and conduct sensitivity analysis; do not select a narrow range simply to obtain a favorable conclusion.

The [synthetic laboratory](../simulations/transportability-bounds/README.md) implements this arithmetic and a sensitivity grid. It contains no real patients, observed clinical effect, country ranking, deployment threshold or medical advice. Independent review and empirical evaluation remain required.
