# Exact finite two-stage minimax regret

## Information and feasibility

A common early action E must be chosen without knowing the scenario. On day d a signal y is observed; one final mask F(y) must be chosen for the entire compatibility cell S_y={s:y is possible in s}. No later decision can see the hidden true scenario. The final mask must include the same early mask, and cost(F(y))+measurement cost must not exceed the budget for every branch. The budget is a branch resource limit, not a sum over mutually exclusive branches. If early resources must also be reserved across branches, this model does not represent that constraint.

Signals retain the predecessor's perfect, partial and uninformative compatibility relations for bed, community, AI or joint bed/community measurement. All possible labels are adversarial, not random. Partial joint measurement includes separate bit flips in stipulated scenario subsets but not necessarily simultaneous double flips. Measurement itself does not alter demand or care in the simulator; only the cost and time of the later decision are represented.

For each group, the full-horizon gate compares completions and cumulative stock with ordinary no-investment care under the same scenario. Tolerance tau permits tau fewer completions and 28*tau more stock exposure. An optional prefix gate also compares these values at d, permitting tau fewer completions and d*tau more exposure. That gate forces the common early action to meet a stipulated prefix comparison regardless of the eventual signal. Neither gate is a clinical safety or fairness standard, and neither rules out serious individual harm.

Loss = total stock exposure + t*terminal stock + (b-1)*boarding exposure; t in {0,5} and b in {1,3}. The score does not value health outcomes or convert arbitrary costs into money. For fixed delay, weights, gate and budget, the clairvoyant oracle O_s minimizes loss over every eligible schedule, with no measurement cost and knowledge of the scenario before early investment. This oracle is an unattainable comparator and now includes delayed schedules, unlike the prior immediate-only oracle. Every feasible policy's branch regret is nonnegative. Values from different delay-specific oracles are not directly comparable as absolute welfare.

## Algorithm and proof

For a fixed early mask, candidate final masks are its supersets. For each signal separately, minimize the largest regret over compatible scenarios while rejecting any portfolio violating a gate or branch budget. If any possible cell has no feasible candidate, discard this early mask. The maximum of the cell minima is the smallest attainable worst regret for that fixed E: any policy must attain at least each cell minimum, while picking every minimizer realizes that maximum. Enumerate all 32 common early masks and select the smallest resulting worst regret. Thus the algorithm is exact for the finite stated action set. It is not a general two-stage solver or a claim of optimality for a real hospital.

Tie breaks among cell minimizers use lower worst absolute loss, cost and mask. Across early choices, use lower worst loss of the selected branches, maximum branch cost and early mask. These are deterministic tie breaks for the returned policy, not a proof of globally minimizing all secondary criteria. A nonbinding cell might choose another policy with the same global regret and lower secondary cost. The primary minimax optimum is unaffected.

## Comparators and invariants

Immediate: all actions bought at day zero, no measurement cost. Unmeasured stage: common early and common later masks, no measurement cost. Blind stage: same measurement cost and decision time but no informative signal. Wait: no early action, later measurement-guided action. Measured stage: arbitrary common early mask and later measurement-guided additions. Each comparator uses the identical scenario oracle and gate within the matched design.

Measured stage includes wait and blind stage for fixed measurement cost and delay, and includes immediate at zero measurement cost. Unmeasured stage includes immediate. Enlarging signal compatibility cells cannot improve the minimax objective. Uninformative measured stage equals blind stage. These inclusion results are asserted on every applicable design. They do not imply that paid measurement always improves on immediate action.

Let immediate regret R0, blind-stage regret RB and measured-stage regret RM. Net advantage R0-RM equals information advantage RB-RM minus opportunity penalty RB-R0. Information advantage is nonnegative; the opportunity penalty can be negative because staged timing itself can improve the stipulated finite-horizon objective. A separate unmeasured-stage comparator identifies whether timing flexibility alone changes the decision. No quantity is a monetized value of information.

The reference check independently enumerates complete binary-signal policy vectors, including their common early choice, in selected small-budget configurations. All scenario-signal edges of the returned policy are checked directly. The independent enumeration is restricted to that subset, not a separate solver for every four-label design.
