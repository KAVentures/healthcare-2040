# WP035 — Paired diagnostic information, joint errors and receiving constraints

30 November 2026. AI-assisted methodological note using standard probability bounds and flow conservation. Not a novel theorem, diagnostic threshold or clinical recommendation.

## Paired incremental information

Let A and B be correctness indicators of baseline and augmented configurations on the same eligible case, with marginal probabilities a and b. Let q=P(A=1,B=1). Nonnegative joint cells imply max(0,a+b-1)<=q<=min(a,b). The remaining cells are a-q, b-q and 1-a-b+q. Every q in this interval gives a valid joint distribution, so these bounds are sharp.

Replacing A with B changes aggregate correctness by b-a, but helps b-q cases and harms a-q cases in expectation. Discordance in correctness is a+b-2q. At fixed marginals the net improvement is fixed while these gross quantities vary. This distinction matters for correction and adjudication. Actual output disagreement is not equivalent to correctness disagreement, which ordinarily requires a reference. Both configurations may agree or disagree while both are incorrect.

If the additional configuration is available with probability v independent of paired correctness within a stratum and the baseline is retained otherwise, expected correctness is a+v(b-a). If availability depends on the paired outcomes, this identity no longer holds; use conditional joint probabilities or appropriate missing-data analysis. A high marginal score among available cases does not establish a population-wide improvement.

## Idealized resolution

Suppose an abstract resolver identifies a proportion c of correctness-discordant available cases and restores a fraction r of cases where the baseline was correct and the augmented output wrong, without introducing new errors. Under this deliberately favorable assumption the incremental correctness becomes v[(b-a)+cr(a-q)]. This is not a realistic general verification model. Identifying correctness discordance can itself require independent reference evidence; a real resolver can make new errors and consume heterogeneous resources.

The [paired laboratory](../simulations/paired-diagnostic-information/README.md) implements these identities with two fictional groups. Its low and high overlap scenarios have the same aggregate gain, about 7.02 percentage points, while their correctness-discordance fractions differ substantially. No real diagnostic effect follows.

## Receiving constraints

Suppose a fixed cohort arrives at rate A, fraction e is independently eligible, fraction v of eligible opportunities can actually use a pathway, and fraction y of interpreted opportunities needs a further service. In a bounded steady regime without abandonment within the pathway, acquisition and interpretation each require mean capacity at least Aev; receiving requires capacity at least Aevy. With multiple strata sum these quantities. These are necessary average-load conditions, not sufficient conditions for variable or clinically prioritized queues.

If acquiring or interpreting more information increases the number of cases needing receiving work, the receiving constraint can become binding. A positive diagnostic result is not completed treatment. An unavailable eligible opportunity must be visible separately, including actual alternative care where observed.

The [receiving-flow laboratory](../simulations/precision-receiving-flow/README.md) uses three serial queues, explicit unavailable opportunities and stipulated yield. Its abstract completed receiving work is not a health outcome. An imposed inappropriate fraction is bookkeeping, not estimated diagnostic false positivity.

## Evaluation

Use independently established eligibility and reference criteria, paired and whole-cohort analysis, source provenance, missingness, actual decisions, receiving work, patient outcomes and costs. Compare strong conventional and simpler information sources. Do not equate correctness, clinical utility and appropriate delivery. No clinical rule or empirical effect is inferred.
