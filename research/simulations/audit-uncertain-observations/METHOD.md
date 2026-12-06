# Exact sampling uncertainty with incomplete outcome ascertainment

## 1. Target and sampling assumptions

A finite roster contains N eligible obligations. Each has a fixed, well-defined binary outcome at a prespecified cutoff. The unknown count of true positives is K. The roster and endpoint definition are assumed correct, including identity and eligibility. Draw a fixed-size simple random sample of n distinct obligations, uniformly over subsets of that size. Its true positive count X has a hypergeometric distribution:

    P_K(X=x) = choose(K,x) choose(N-K,n-x) / choose(N,n).

The observed review of the sample may be incomplete or wrong. Let y be recorded positives, f recorded negatives and u unknown reviews, with y+f+u=n. Assume at most e of the y+f recorded binary ratings differ from their actual binary outcomes. Missing ratings have no recorded label to contradict and are not counted as errors. They remain sampled obligations.

The draw must be independent of outcome labels in the design sense of equal probability for every subset; observation failure after the draw need not be random or independent of true outcome. The finite roster is fixed for the coverage calculation. Neither a convenience sample nor a subset of records that happened to be reviewable can substitute for the actual random draw.

## 2. Compatible sampled outcome counts

Among recorded binary ratings, the actual positive count may differ from y by up to e, truncated by the recorded sample size. Unknown outcomes can contribute any integer from zero to u. Therefore the exact set of possible total sampled positives is the integer interval

    L = max(0,y-e)
    H = min(n,y+u+e).

Equivalently, a proposed count x requires at least

    c(x) = max(0,y-x,x-y-u)

wrong recorded ratings. To prove this, choose the unknown positive count to bring the required positive count among recorded ratings as close as possible to y; the distance from x to [y,y+u] is the minimum number of changed recorded labels. This minimum is attainable by flipping that many recorded positives or negatives. All compatible counts are therefore precisely those with c(x)<=e.

Without random-sampling assumptions, the logical finite-cohort outcome count can only be bounded by [L,H+N-n] from these facts alone. This is a deterministic identification interval under the assumed cap, not a confidence interval. Unobserved records outside the sample can have either outcome.

## 3. Fixed-size exact confidence hull

For a fully observed true sample count x, invert two inclusive hypergeometric tail tests. Retain each candidate K in the distribution support when

    P_K(X<=x) > alpha/2
    P_K(X>=x) > alpha/2.

Here alpha=0.05, with exact integer tail comparisons using denominator 40. Taking the smallest and largest retained K defines the interval C(x); the code uses a hull, without claiming the underlying accepted set contains every integer between its endpoints. Each tail test excludes the true K with probability at most alpha/2, by the discrete tail probability construction. By the union bound, C(X) includes K with probability at least 1-alpha. This is a standard conservative exact inversion, not an optimal interval construction.[^e560]

For the incompletely observed sample, report the smallest interval containing all C(x) for compatible x in [L,H]. For any fixed sample and any observation corruption satisfying the stated error cap, the actual X is compatible. Consequently C(X) is contained in the reported hull pointwise. This proves at least 95% design-based coverage for every fixed true finite cohort under the sampling design and cap. The bound can be conservative.

A cap that holds only with some probability is not the same as a deterministic cap. If independently justified evidence gives failure probability at most beta for the cap and the sampling guarantee remains valid for the actual design, then a union bound can give overall failure probability at most alpha+beta, not alpha; no independence is required for that union bound. Estimating a cap using the same audit, choosing it after seeing results, or applying it to a different cohort requires further justification.

The experiment compares two deliberately invalid shortcuts under arbitrary permitted observation corruption: treating unknowns as negatives and treating only completed reviews as a fresh simple random sample of reduced size. Both use the same tail inversion but an unjustified observed count or sampling design. They are diagnostic comparators, not recommendations.

## 4. Stratified fixed-size audit with a shared cap

Partition the original roster into Hs fixed, disjoint, exhaustive strata before selection. In stratum h, size N_h and fixed sample size n_h are known. Each stratum sample is marginally uniform among subsets of its size. The confidence argument uses a union bound and does not require independence between strata, but it does require these marginal designs. An unsampled stratum with n_h=0 has possible total count 0 through N_h.

Construct C_h(x_h) using tail threshold 1/(40 Hs). For the vector of actual sampled counts, the probability of simultaneous coverage of all K_h is at least 95%. A shared deterministic total error cap E imposes

    sum_h c_h(x_h) <= E.

This differs from independently imposing a full E on every stratum, which permits up to Hs*E errors in aggregate. The latter is a relaxation, not the same uncertainty model.

For each h and candidate x_h, store the minimum necessary errors c_h and the lower and upper endpoints of C_h(x_h). A dynamic program processes strata, keyed by accumulated error count. Each key stores the smallest sum of lower endpoints and largest sum of upper endpoints, with witness paths. Adding the next stratum extends each key by the candidate error cost and endpoint. Discard costs exceeding E; take the minimum and maximum across remaining keys. This optimizes the hull for the total population outcome count over all compatible sampled-count vectors and the product of the stratum confidence hulls.

The recurrence is exact for these extrema: future options depend only on spent error count, and the total objective is additive. Every candidate count vector with the shared cap has a corresponding path, and every stored extremum has a feasible path. The endpoint witnesses attain the bounds within this constructed product of confidence hulls; they are not demonstrated actual population states. The aggregate interval need not be the shortest possible exact confidence interval.

On the simultaneous-coverage event the actual sampled-count vector respects E, and the actual population count in each stratum lies in its respective interval. The total therefore lies in the reported aggregate hull. Divide endpoints by the full population count for the corresponding descriptive rate bounds. These are simultaneous sampling confidence bounds combined with a deterministic observation-error restriction, not causal estimates.

The implementation has illustrative computational guards (at most eight strata, at most 1,000 records per stratum and shared cap at most 1,000); those are not clinical design restrictions. The fixed-size proof does not cover outcome-adaptive sample sizes, repeated interim looks with optional stopping, changing strata after observation, or unknown inclusion probabilities. Sequential sampling requires a separately valid approach; confidence sequences for sampling without replacement are relevant methodological context.[^e611]

## 5. Boundaries

The calculations do not assume that actual clinical truth is easily observed. A missing outcome definition is not a missing binary rating. Mislinked records, incomplete roster, changing outcome cutoff, uncertainty about group membership, correlated cap failures, survey nonresponse, complex sampling and error-prone independent verification require separate treatment. The shared-cap procedure bounds a total, not the disparity between rates or an intervention effect. For cross-arm or subgroup comparisons, predefine the estimand and account for dependence, multiplicity, design and any shared constraints. An audit of only AI-flagged cases cannot establish full-cohort clinical effectiveness.

Reference-selection bias and incomplete reference ratings are longstanding measurement problems.[^e660][^e561] The mathematical guarantee here is conditional on the declared design and observation assumptions, not a solution to those problems in an actual health service.

## References

[^e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110(512):1491–1499. https://doi.org/10.1080/01621459.2014.966191. [Canonical E560](../../../evidence/SOURCES.md#e560). Author institutional repository abstract and bibliographic record checked 2026-12-06. Methodological context; the construction here is elementary two-tail inversion, not a replication of Wang's optimal procedures.
[^e660]: Begg CB, Greenes RA. Assessment of diagnostic tests when disease verification is subject to selection bias. Biometrics. 1983;39(1):207–215. https://doi.org/10.2307/2530820. [Canonical E660](../../../evidence/SOURCES.md#e660). PubMed-indexed abstract passage and institutional metadata checked 2026-12-06; direct PubMed open blocked. Diagnostic verification-selection methodology, not an AI trial.
[^e561]: Cohen JF, Korevaar DA, Altman DG et al. STARD 2015 guidelines for reporting diagnostic accuracy studies: explanation and elaboration. BMJ Open. 2016;6:e012799. https://doi.org/10.1136/bmjopen-2016-012799. [Canonical E561](../../../evidence/SOURCES.md#e561). Publisher and PMC-indexed passages on reference standards, variability and missing or indeterminate results checked 2026-12-06. Diagnostic-accuracy reporting guidance.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological background.
[^e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://arxiv.org/abs/2006.04347. [Canonical E611](../../../evidence/SOURCES.md#e611). Previously source-checked sequential inference context, not implemented here.

Independent appraisal remains pending. None of these sources provides clinical parameters, deterministic reviewer error caps, healthcare AI effectiveness, or validation of the proposed application.
