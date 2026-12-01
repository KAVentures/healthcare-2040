# Working note — robust selection, omitted mechanisms and ordinary-care preservation

1 December 2026. Finite synthetic decision problem extending the [multi-resource capacity contracts](multiresource-capacity-contracts.md) construction. No claim of mathematical novelty, patient benefit or clinical validation.

## 1. Decision problem and prior art

Robust optimization and robust discrete optimization are established mathematical fields. [^hc-e453][^hc-e454] Held-out evaluation under distribution shift likewise has established methodological precedents, including WILDS. [^hc-e455] The present construction is a small, auditable application to the project's fictional resource and custody model, not an implementation or reproduction of those publications.

Fix stipulated planning inputs x and a candidate set P within one purchased-capacity tier. Let S be a finite set of training scenarios and T a disjoint test set. For policy p and scenario s, let O_i(p,s) and A_i(p,s) denote final ordinary completions and ordinary unresolved area at site i, and H(p,s), B(p,s) the corresponding inherited cohort outcomes. Let q be a fixed reference policy in P.

Define the nonnegative loss vector L(p,s) relative to q as
- maximum over sites of max(0,O_i(q,s)-O_i(p,s));
- maximum over sites of max(0,A_i(p,s)-A_i(q,s));
- max(0,H(q,s)-H(p,s));
- max(0,B(p,s)-B(q,s)).

For a nonnegative vector u, policy p is training-feasible when the componentwise maximum over s in S of L(p,s) is at most u. This is an accounting rule only; no numerical u is medically justified here.

The candidate q has zero loss relative to itself and is therefore feasible for every nonnegative u. Hence the finite feasible set is nonempty. If u <= v componentwise, every policy feasible at u is feasible at v. This inclusion does not imply that the selected policy's held-out performance or breach count is monotone: the minimizing policy may change.

## 2. Objectives and information boundaries

Among eligible candidates the prototype minimizes mean B, maximum B, or maximum inherited-area regret. For the latter, regret at s is B(p,s)-min over p' in P of B(p',s). The comparator is unconstrained within the same purchased-unit tier and can violate the ordinary-service loss bounds. It is an informative hindsight lower bound on inherited unresolved area, not a deployable policy or welfare optimum.

The chosen policy depends only on the training outcomes, the fixed candidate set and the predetermined rule. Selection does not consume any test outcomes. Perturbing all held-out outcome values without modifying the training rows leaves this decision unchanged. The held-out evaluator uses the selected policy and measures actual losses, training-envelope exceedances and constraint exceedances. Equal-purchased-unit comparisons do not establish financial equivalence or equal actual realized capacity.

## 3. Finite guarantee and omitted mechanism

Training feasibility asserts a universal property over S, not over an unmodeled scenario set. If T is not a subset of S, a new mechanism can alter the loss vector. A simple example has reference ordinary count 10, candidate ordinary count 10 in every training scenario, and candidate count 9 against reference 10 in a new scenario. The training maximum count loss is zero, while the new loss is one. No contradiction occurs.

This limitation matters when a resource planner models nominal capacity but omits ongoing support work caused by previously accepted transferred obligations. A guarded scheduling rule can protect ordinary service against discretionary actions while still sharing resources with continuing obligations. If the support mechanism changes the resource budget before ordinary work, the conditional ordinary-queue invariance in the prior working note no longer applies.

A bound over a wider stipulated scenario set has a wider mathematical scope, but that does not prove that the set contains the actual clinically relevant mechanisms. Independent mechanism review and prospective measurement remain necessary.

## 4. Synthetic study

The [laboratory](../simulations/uncertainty-aware-capacity-selection/README.md) recomputes 6,144 service runs over 768 contexts from the previous model. Within 24 groups defined by stipulated planning inputs, complete levels of shock, permission, support or contract dependency are withheld. Each fold family evaluates the same context bank once per rule and tier. Different fold families are correlated analyses rather than independent samples.

The seven primary rules produce 3,360 training selections and 43,008 held-out evaluations. A separate five-level, three-objective sensitivity sweep produces 7,200 decisions and 92,160 evaluations of the same context bank. In the no-increment tier, when support state is held out, all strict objectives choose policies feasible in their training sets, but 184 of 768 held-out evaluations breach at least one zero-loss constraint. The result illustrates missing-mechanism sensitivity; it is not an empirical failure probability. The [full results](../simulations/uncertainty-aware-capacity-selection/RESULTS.md) also show how changing numerical allowances can lower breach counts without changing underlying policy outcomes.

## 5. Next methodological questions

A future design should measure uncertainty in the planning inputs themselves, use independent empirical or prospectively specified scenarios, and separate calibration from final evaluation. It should represent resource qualification and actual care needs, local permissions, clinical harms, equity and costs. The synthetic objective is not a patient-level utility function. A reference that is mathematically nonworse than itself may already provide poor care; preserving its modeled outcomes does not establish adequacy or safety.

## References

[^hc-e453]: Ben-Tal A, Nemirovski A. Robust Convex Optimization. Mathematics of Operations Research. 1998;23(4):769–805. https://doi.org/10.1287/moor.23.4.769 [Source record E453](../../evidence/SOURCES.md#e453).

[^hc-e454]: Kouvelis P, Yu G. Robust Discrete Optimization and Its Applications. Springer, 1997. https://doi.org/10.1007/978-1-4757-2620-6 [Source record E454](../../evidence/SOURCES.md#e454).

[^hc-e455]: Koh PW et al. WILDS: A Benchmark of in-the-Wild Distribution Shifts. PMLR 139:5637–5664, 2021. https://proceedings.mlr.press/v139/koh21a.html [Source record E455](../../evidence/SOURCES.md#e455).

Project-derived methodology and calculations: [multi-resource working note](multiresource-capacity-contracts.md), [selection model](../simulations/uncertainty-aware-capacity-selection/model.mjs), [results](../simulations/uncertainty-aware-capacity-selection/RESULTS.md), [protocol](../protocols/uncertainty-aware-capacity-selection.md). Indexed methodological records are not independently appraised clinical evidence.
