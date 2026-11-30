# WP041 — Annual rollout sequencing with prerequisites, recurring commitments and local readiness

30 November 2026. AI-assisted methodological working note using standard finite-horizon dynamic programming, subset enumeration and accounting. No novel theorem is claimed. Not a national projection, funding recommendation, health valuation or clinical authorization.

## 1. The planning problem

A clinically useful service may require a shared information foundation, independent review, local evaluation, actual receiving resources and funding for continued operation. A list of promising investments does not determine a feasible sequence. Fixed resources, dependencies and annual expenditure limits may require preparations whose own measured output is zero. Conversely, funding a foundation does not establish that later services will succeed.

The existing portfolio research (WP017) addresses selection under stipulated constraints; WP019 considers annual service and affordability trajectories; WP040 examines actor-specific liquidity and nonanticipative transfers. This note addresses a complementary deterministic sequencing problem with an externally supplied eligible project set. It does not infer clinical eligibility or resolve uncertain financing.

## 2. State and annual constraints

Let P be a finite project set of size n. Each project i has an externally declared eligibility flag, earliest start year, predecessor set D_i, capital cost k_i, recurring cost r_i, review-slot requirement e_i, implementation-slot requirement l_i and two nonnegative abstract annual output quantities a_i and b_i. The dependency graph is acyclic. Output quantities are stipulated and assumed additive and comparable within this invented example. They are not patient outcomes or welfare values.

Let S_t denote the set of projects commissioned before year t. An admissible new-start subset X_t is disjoint from S_t. Every i in X_t must be externally eligible, have reached its earliest start year and satisfy D_i subset S_t. Therefore a predecessor started in the same year cannot enable a dependent start. Projects are assumed commissioned at year end and operate from the following year. This assumption deliberately removes completion uncertainty, duration variation and clinical approval risk.

For annual budget B_t, review capacity E_t and implementation capacity L_t, require

    sum_{i in S_t} r_i + sum_{i in X_t} k_i <= B_t,
    sum_{i in X_t} e_i <= E_t,
    sum_{i in X_t} l_i <= L_t.

The next state is S_(t+1)=S_t union X_t. No retirement, borrowing or carryover is represented. The annual output is sum over S_t of a_i+b_i, not over X_t. The initial state is empty. The terminal state must have recurring cost no greater than the stipulated next-period envelope B_terminal, and may be required to meet separate terminal annual output floors A_min and B_min. These floors refer to next-period commissioned capacity, not achieved cumulative output or patient entitlements.

Annual cash and resource quantities are distinct constraints. If real expenditure occurs before receipts or crosses organizational boundaries, this aggregate annual model is insufficient; WP040 supplies a complementary framework for cash timing and actor-specific transfer constraints.

## 3. Exact recurrence

Let F(t,S) be the best attainable ordered pair of cumulative output and negative expenditure from year t through the last modeled year, conditional on commissioned state S. Compare pairs lexicographically: maximize output, and among equal-output plans minimize expenditure. Infeasible states have no value. At the terminal boundary H, F(H,S)=(0,0) precisely when S satisfies the recurring-cost envelope and both optional floors.

For every admissible X at t whose successor has a feasible continuation,

    F(t,S) = lexmax_X [
        (sum_{i in S}(a_i+b_i), -sum_{i in S}r_i-sum_{i in X}k_i)
        + F(t+1,S union X)
    ].

An empty feasible action set yields infeasibility. Backward induction proves exactness for the finite stated model: the terminal condition is exact; every admissible plan has a first-year start set followed by a feasible suffix, and every enumerated start set and feasible suffix can be concatenated. The objective adds across years. The best concatenation is therefore exactly the recurrence value. Store a chosen maximizing X to reconstruct a witness. Ties in both objective components use a deterministic project bitmask ordering.

For a fixed state S, candidate subsets come from P minus S. Over all subsets S there are at most 3^n disjoint ordered pairs (S,X), since each project is already commissioned, newly starting or neither. Across H periods, the enumeration is O(H 3^n) after subset totals are prepared, with additional preprocessing and eligibility checks. The implementation uses O(H 2^n) dynamic-programming states and precomputes admissible transitions, which can itself require O(H 3^n) storage. This is intentionally a small-instance exact research model, not a scalable national planning platform.

The implementation also excludes any successor with recurring costs exceeding the terminal envelope. This does not exclude a feasible complete plan because recurring costs are nonnegative and commissioned projects cannot retire; any such successor would violate the terminal envelope in every continuation.

## 4. Comparators and interpretation

The immediate-output comparator ranks admissible start sets by their newly commissioned annual output. A dependency heuristic adds a stipulated descendant-potential term: ten times immediate output plus eligible downstream output not yet commissioned or in the start set. Neither heuristic optimizes the full future objective. Both use the exact dynamic program as a viability filter, so they cannot select an action with no feasible continuation. This is a deliberately generous feasibility oracle, not an independent deployable online baseline.

An output-free foundation may have high option value because it unlocks subsequent projects. The immediate-output rule can omit it when an ordinary project is available. The dependency heuristic can recognize some of this indirect value but still neglect annual budget timing, interactions and recurring commitments. An exact optimum is optimal only for the supplied costs, outputs and restrictions.

The fixed resource profiles are artificial, not mapped to countries. In the named balanced case, the exact plan yields 534 invented cumulative output units, the immediate-output comparator 140, and the dependency heuristic 500. In the recurrent-limited case, the exact solution gives 380 total units with terminal group B output of two. Imposing a terminal B floor of twelve yields a feasible 308-unit solution with B output sixteen. Blocking the only B-specific project makes that floor infeasible. These are examples of a modeled aggregate-output versus group-floor tradeoff, not a welfare ranking, distributional prescription or clinical allocation decision.

The 1,080 factorial cases vary abstract capital resources, recurrent costs, review and implementation limits, a declared local gate and a temporary funding shock. They produce 16,200 annual exact-plan records; the 450 named annual records compare all three methods. The planner knows the funding shock in advance, so these are deterministic hindsight scenarios, not robust decisions under uncertainty. WP040 studies a different information structure.

## 5. Verification and limits

The [laboratory](../simulations/national-rollout/README.md) contains exact inputs, executable code, named trajectories, sensitivity summaries and per-profile annual decisions. In preparation, 925 assertions were executed directly in JavaScript, including independent forward exhaustive enumeration on small project sets, dependency-cycle rejection, gate checks and budget monotonicity checks. The exhaustive comparator is independent in its traversal and constraint computation but shares the same invented problem definition. No independent scientific review or real clinical validation follows.

Real implementation requires actual service and patient needs, independent evidence, appropriate authorization, local workforce, availability of receiving care, institutional and legal financing arrangements, meaningful outcomes and uncertainty. Actual projects may be delayed, fail or require retirement. Clinical and legal eligibility cannot be optimized away. Annual output units are not appropriate for comparing unrelated services or valuing people. No country ranking, actual appropriation, health benefit or proposed staffing level follows.
