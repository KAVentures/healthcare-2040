# WP038 — Reporting completeness, probabilistic evaluation and advance capacity

30 November 2026. AI-assisted methodological working note using standard measurement accounting, probabilistic forecast scoring and one-period resource accounting. Not a new mathematical theorem, epidemiological model, clinical recommendation or public-health action rule.

## 1. Observation and target identification

Let V_t denote underlying generic event volume in a reference period, a_t in [0,1] the eventual ascertainment fraction, and d_t(k) in [0,1] the fraction of eventual reports available at reporting age k. In the simplified deterministic observation model,

    M_t = a_t V_t
    R_t(k) = d_t(k) M_t.

The observed vintage R is not the eventual reported total M, and neither is necessarily underlying volume V. If assumed completeness d_hat is positive, an adjusted mature report estimate is R/d_hat. Its error relative to M equals M(d/d_hat - 1). The correction is exact only when the assumed and actual completeness agree (or M is zero). If d_hat is zero, this inverse is undefined.

With an additional positive ascertainment assumption a_hat, the inferred volume is R/(d_hat a_hat). Even when delay correction is exact, its ratio to positive underlying volume is a/a_hat. Therefore perfect correction for reporting delays cannot resolve an unknown ascertainment change.

Given only a mature positive report total M and a freely varying ascertainment fraction in (0,1], any volume V>=M can generate that report by setting a=M/V. Without independently justified constraints there is no finite upper bound on V. If instead a lies in a known interval [a_min,a_max] with 0<a_min<=a_max<=1, then M/a_max<=V<=M/a_min. These are identification bounds in the stated observation model, not statistical confidence intervals. If M is zero, a strictly positive ascertainment assumption forces V=0 in this deterministic model; that assumption is generally unsuitable for finite stochastic observations.

Comparing two reported totals gives the product of the volume ratio and ascertainment ratio, when denominators are nonzero. A reporting definition or access change can reverse the apparent direction of change. Independent surveillance mechanisms and representative studies can help constrain the observation process but are not automatically independent or unbiased.

The [reporting laboratory](../simulations/public-health-reporting/README.md) implements ten fictional scenarios and a factorial parameter grid. In the lower-ascertainment scenario, correct delay adjustment gives essentially zero mature-report error by construction while estimated underlying volume retains mean absolute error of approximately 20.61 invented units at age zero. No real incidence, reporting rate, pathogen behavior or forecasting effect is inferred.

## 2. Dated forecast evaluation

At decision origin o, let the information set contain observations actually available by o. A forecast for target o+h may only use that information and prior target outcomes already available. When reporting is delayed by a fixed lag l in the toy series, the latest observed index is o-l. Residuals from historical forecast origins must have target indices no later than o-l. This avoids an elementary form of look-ahead leakage. Actual reporting vintages, revisions and changing source availability require a more complete historical reconstruction.

A point error does not describe uncertainty. For a central interval [L,U] of nominal coverage 1-alpha, the standard interval score for realized y is

    IS_alpha = U-L + (2/alpha) max(0,L-y) + (2/alpha) max(0,y-U).

The first term measures width; the others penalize observations outside the interval. With K central intervals and median m, the weighted interval score (WIS) used here is

    WIS = [0.5 |y-m| + sum_k (alpha_k/2) IS_alpha_k] / (K+0.5).

This is established methodology (Bracher et al., https://doi.org/10.1371/journal.pcbi.1008618), not a new score. Lower is better for the same forecast target and evaluation cohort. Coverage alone can reward overly wide intervals. Compare scores and coverage across forecast horizons, geographies and changing regimes; report missing predictions rather than quietly change the comparison set.

The [demand laboratory](../simulations/public-health-demand/README.md) compares recent-value, seasonal, trend and arithmetic ensemble baselines using empirical historical residual quantiles. Its intervals are illustrative, not a validated uncertainty model. Nonnegative clipping can affect calibration. In the fictional stable series (lag one, horizon four), the seasonal baseline has WIS 2.83 versus ensemble 5.94; after a structural shift, ensemble WIS 7.68 versus seasonal 9.48. No frontier AI model is evaluated. The result is a counterexample to assuming that greater method complexity or ensembling always improves predictions.

## 3. Advance resource commitment

Let D be demand in a target period, B the base capacity, Q a bounded reserve commitment and U used reserve. Under homogeneous one-period accounting,

    U = min(Q,max(0,D-B))
    X = max(0,D-B-Q)
    W = Q-U.

The quantities X and W are unmet units and unused reserve. Conservation gives D=min(D,B)+U+X. A commitment chosen at origin o for target o+h must be determined using the information then available; realized demand cannot determine the earlier commitment.

With a nonnegative reserve unit cost c and shortage cost p, the toy loss is cQ+pX. For a continuous demand distribution and interior unconstrained optimum, minimizing expected loss gives a critical fractile: choose B+Q at a quantile with P(D<=B+Q)=1-c/p when 0<c<p, subject to the capacity bounds. This follows by the marginal reduction in expected shortage per added reserve unit, P(D>B+Q). At discontinuities the corresponding quantile inequalities replace equality. If c>=p, zero reserve is weakly optimal in this simplified model. No real value of c or p is proposed.

The experiment compares zero, fixed, predictive-median and predictive-upper-quantile commitments, not the general optimal policy. It uses invented loss weights c=1 and p=4, and the upper policy uses the 90th percentile rather than the theoretical 75th percentile. In one synthetic shifted series, the upper policy yields lower unmet work and lower specified loss than the median policy, while producing more unused reserve. This does not establish a general optimum or a healthcare resource allocation recommendation.

## 4. Decision value and empirical design

Good prediction is neither necessary nor sufficient for good decisions in every resource setting. A forecast has little marginal value if the relevant resource cannot change before demand arrives. If all demand is already covered, more reserve may create only opportunity cost. A forecast with a lower proper score can yield worse realized loss under a particular constrained decision rule; measure both, using independently defined and appropriate outcomes.

Real public-health and healthcare operations include competing services, urgency, heterogeneous resources, carryover, uncertain lead times, patient preferences and actual health consequences. The simplified one-period model omits these. It is not a clinical triage policy, a public-health order, a staffing tool or a valuation of life.

Use dated source archives, independently supported observation assumptions, qualified epidemiological and statistical review, prospective common-target evaluation, strong conventional comparators and actual service outcomes. Preserve aggregate privacy, correction and accountable authority. Independent review, empirical calibration and production validation remain outstanding.
