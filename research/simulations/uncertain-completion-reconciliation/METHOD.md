# Finite duplicate-safe reconciliation under uncertain prior completion

## States and observation

The original obligation roster U has four distinct synthetic items, each with a positive artificial weight and a nonnegative demand vector in two different resource dimensions. Initial evidence identifies a confirmed-complete subset K, an uncertain subset Q, and a known-incomplete remainder P. These three sets are disjoint and cover U. The actual previously completed set X is unknown but lies in the declared finite support S, with K contained in X and X contained in K∪Q. The support includes all subsets of Q or, in a sensitivity setting, restricts the uncertain previously completed subset to at most one element. This restriction is artificial, not an estimate of actual missingness.

An expired subset T cannot be executed again in this interval; it remains in the denominator. The weights and expiry conventions are mathematical parameters, not clinical urgency or treatment priorities.

A verification action V is chosen before its result is known and is a subset of Q. In the exact model the result reveals X∩V. The erasure model permits no erasure or erasure of any one verified item's reading, with the remaining readings truthful. Erased items are distinguishable from reported negatives. The observation records the visible subset and positive subset separately. Each observed result defines a nonempty compatibility cell C of latent histories. Cells may overlap under erasure.

No probability distribution over histories or observations is specified. The uncertainty support is not a forecast of the actual number of missed or duplicated tasks.

## Resource and duplicate constraints

The total capacity vector c is available to verification plus subsequent execution. A verification subset has nonnegative additive vector cost v(V), scaled by the fictional fee. A subsequent retry subset A has nonnegative additive demand d(A). Require the sum of verification and retry demand to fit each resource dimension. No conversion between dimensions is used.

For a compatibility cell C, let X+ be the union of all X in C and X- their intersection. The retry must exclude expired items and satisfy A∩X+=∅. This is equivalent to A∩X=∅ for every compatible true history X, because intersection distributes over union. It is necessary and sufficient for no duplicate in the declared model. The complement of X+ contains items known not previously completed under the stated support; X- contains items known previously completed. The ambiguous set X+\X- is neither category.

This model's hard gate is intentionally conservative and applies to synthetic non-repeatable obligations only. Actual medicine can require repeated testing or treatment for independent clinical reasons. Nothing here determines whether any particular task should be repeated, withheld, or delayed.

After a valid retry, the actual completion set is X∪A and the set supported as certainly completed is X-∪A. This assumes successful retry and trustworthy independent confirmation of new work. That assumption must not be silently transferred to real healthcare, where the execution may fail or confirmation itself may be uncertain.

## Robust objective

Let W be additive artificial weight. For a fixed V and result C, choose a feasible A maximizing min over X∈C of W(X∪A). For each V take the minimum of these cell optima and maximize across feasible verification subsets. This is exact for the finite policy class: each observation branch occurs alternatively, its capacity budget includes the same first-stage verification cost, and it has no additional constraint coupling its retry with other mutually exclusive observation branches. Every first-stage subset and every candidate retry is enumerated.

The code uses per-cell confirmed weight as a tie-breaker, then worst confirmed weight and smaller query size when choosing verification among primary-objective ties. It does not claim global lexicographic optimization of confirmed weight over all primary-optimal contingent policies, because a cell with slack in the primary objective could admit a different secondary choice. The primary robust objective is exact.

## Six modes

| Mode | Information and decision |
|---|---|
| Naive | Incorrectly assumes all unknown items were incomplete, then freezes its retry mask and replays against true support |
| Blind | No verification; retry only items absent from every compatible prior completion |
| Free | Choose exact verification subset at zero modeled cost |
| Paid | Choose exact verification subset at positive resource cost |
| Erasure | Choose paid verification subset robust to one erasure or none |
| Ideal | Free exact verification of all uncertain items |

The naive comparator is deliberately unsafe under this mathematical gate. Its planning score is computed on an incorrectly restricted support; only its replay can reveal duplicate attempts. A repeated action receives no additional unique-completion credit. It is not a candidate safe policy or a clinical recommendation.

The robust mode inclusion relations hold on the primary objective:

    blind ≤ paid-erasure ≤ paid-exact ≤ free-exact = ideal.

Blind is available by choosing no verification. Exact observations refine erasure support, and reducing verification cost cannot remove feasible options. Free exact full verification can reproduce any free exact subset policy by ignoring extra observations, and is itself available in the free subset search. These are structural relationships, not empirical comparisons.

## Verification

Every selected policy is replayed across its declared raw histories and observations. Safe-mode witnesses must have no duplicate or expired retries, respect capacity, and reproduce worst actual and certain completion weight. The final partition of certainly completed, completed but not certain, and incomplete is disjoint and covers U. The naive comparator is separately audited for duplicate attempts, without treating its mistaken planning score as a valid robust objective.

The direct reference reconstructs observation cells by explicit erased-mask enumeration, calculates capacity directly from item vectors, tests every retry mask and recomputes worst objective on selected contexts. It does not call the primary subset optimizer. The same artificial fixtures are shared, so this is not independent clinical or mathematical replication.

The robust framework follows general finite uncertainty and recourse concepts.[^hc-e578][^hc-e630] The clinical distinction between documentation and performed follow-up is contextually motivated by historical review evidence, not a validation of these masks.[^hc-e633] The missing-data report motivates explicit ascertainment assumptions, not the particular optimization rule.[^hc-e634]

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Existing registered mathematical-methods reference.
[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Existing registered mathematical-methods reference.
[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. Journal of General Internal Medicine. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Publisher Methods, Results and Discussion checked 2026-12-05; historical US ambulatory evidence, not a current rate or AI effect estimate.
[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: The National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../../evidence/SOURCES.md#e634). Publisher summary and bibliographic record checked 2026-12-05; trial-methodology background only.

Independent critical appraisal of these references and independent validation of the project models remain pending. No source establishes the artificial parameters or clinical deployment safety.
