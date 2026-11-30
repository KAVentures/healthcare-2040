# WP040 — Institutional liquidity, transfer constraints and nonanticipative financing

30 November 2026. AI-assisted methodological working note using standard interval reachability, accounting and scenario-tree recourse. No novel theorem is claimed. Not a real budget estimate, fiscal recommendation, contract or clinical decision tool.

## 1. Distinguish economic value and finance

A clinically justified project may release real resources without realizing spendable cash. Its costs and benefits may fall on different institutions, and they may occur at different times. This note conditions on externally supplied, realized or hypothetical cash flows. It does not infer cash from model efficiency, measure health benefit, or compare the social value of clinical services.

Consider two accounts with initial balances A0 and B0. Period t has net external cash flows a_t and b_t, minimum closing balances alpha_t and beta_t, and permitted net transfer d_t from B to A satisfying -v_t <= d_t <= u_t. All movements within a period are treated as simultaneous. Positive net flows can include explicit outside grants; these are not savings. Define the cumulative transfer S_t=sum_{k<=t}d_k, and pretransfer cumulative balances A_t=A0+sum_{k<=t}a_k and B_t=B0+sum_{k<=t}b_k. Actual closing balances are A_t+S_t and B_t-S_t.

Both reserve constraints hold exactly when

    alpha_t-A_t <= S_t <= B_t-beta_t.

Call this local interval I_t. It is empty if the consolidated balance is less than the sum of reserves. Transfers cannot repair a consolidated shortfall because they cancel in the total. Conversely a nonempty local interval does not establish feasibility under transfer limits or past reserve requirements.

## 2. Exact forward reachability

Starting from J_-1=[0,0], suppose J_(t-1)=[l,h] is the set of feasible cumulative transfers after the previous period. Adding any permitted d_t produces the interval [l-v_t,h+u_t]. Intersecting with I_t gives

    J_t = [max(l-v_t, alpha_t-A_t), min(h+u_t, B_t-beta_t)].

An inverted interval is empty. This follows from the Minkowski sum of intervals; in the integer model, every integer between the endpoints is attainable because the summands are consecutive integer sets. Induction therefore proves necessity and sufficiency over all finite prefixes. If the last interval is nonempty, choose any cumulative transfer in it. For each preceding period intersect its J with the predecessor interval induced by the chosen next value and transfer bounds. Each intersection is nonempty by construction. This yields a complete witness. The algorithm is linear in the number of periods, ignoring integer bit complexity, and does not minimize transfer volume.

The [liquidity laboratory](../simulations/transition-liquidity/README.md) independently compares the interval calculation with exhaustive enumeration on small integer instances. All amounts are invented. The named example has positive terminal consolidated incremental cash of 68 units but is infeasible under separate accounts; a stipulated shared funding arrangement makes every period feasible. No health benefit or real savings is implied.

## 3. Initial funding and distribution

An unrestricted initial grant to one account cannot destroy feasibility under the model: any formerly feasible sequence still meets both reserve constraints. This monotonicity permits integer binary search for the smallest feasible grant to a specified account.

For the funded account let D be the maximum positive standalone deficit relative to its reserve, and U the sum of all possible outbound transfer caps. Once its initial grant reaches D+U, its reserve constraint cannot bind for any allowed transfer sequence, because the worst cumulative outward transfer is bounded by U. More funding to that account cannot repair the other account's remaining constraints. Consequently a sufficiently large bounded grant test can distinguish an infeasible transfer structure from a grant shortfall. The implementation uses a conservative upper bound including both accounts' standalone deficits and total directional caps; it rejects calculations outside its integer input domain.

Minimum grants to the two accounts are separate counterfactuals, not components to add. The model has no borrowing, restrictions on the source of funds, interest, payment-day timing or legal authority.

## 4. Funding under unresolved future flows

Perfect foresight can overstate feasibility. Consider a finite rooted scenario tree; each node represents a distinct observed history, carries its own external cash flow, reserves and transfer caps, and has possible future child nodes. A decision at a node is common to all its descendant histories. A subsequent transfer can depend on the observed child. There are no assigned probabilities.

At node n, cumulative pretransfer balances are determined by the history to n. Let I_n be its local reserve interval. Let K_n be the set of cumulative transfers immediately after the node decision that can be continued feasibly for every descendant branch. At a leaf K_n=I_n. For a child c with nonempty K_c=[L_c,H_c], a parent cumulative transfer s permits a feasible child decision if and only if

    L_c-u_c <= s <= H_c+v_c.

Indeed the available child range [s-v_c,s+u_c] must intersect K_c. Because distinct observed branches can use different child decisions, the parent must meet each child's condition:

    K_n = I_n intersect all [L_c-u_c,H_c+v_c].

Any empty child makes K_n empty. Backward induction proves this is exact for the stated information structure. At the root, K must intersect the range [-v_root,u_root] reachable from zero. A contingent witness is constructed by forward selection from the appropriate intersection at each observed node. Every parent decision is shared across its possible continuations, rather than recomputed using hindsight.

This is a finite-tree special case of robust feasibility with recourse. It takes linear time in the number of explicit nodes, ignoring bit complexity. The number of nodes can grow rapidly with branching and time. No optimality, probability, expected value or robustness to unlisted scenarios follows. Delayed information, coupled commitments, restrictions on cash sources or decisions before observation require a different model.

## 5. Counterexample to pathwise funding

Start with five units in each account, zero minimum reserves, and an initial transfer limit of five units in either direction. At the next observation either A loses eight units or B loses eight units. No later transfer is allowed.

Under the A-shock history the initial cumulative transfer must be at least three. Under the B-shock history it must be at most minus three. Each path is independently feasible with knowledge of the future; no single initial decision is feasible under both possibilities. The intersection is empty. Permitting a three-unit transfer after the shock becomes known makes a zero initial transfer feasible in this particular example.

The [uncertainty laboratory](../simulations/transition-finance-uncertainty/README.md) enumerates 7,776 invented combinations and finds 452 cases where all separate paths pass but the contingent decision test fails. The distribution is determined by chosen grid points and is not an estimate of actual fiscal risk. The test only addresses the stipulated scenario set.

## 6. Empirical application

A real financing evaluation requires actual appropriation, legally available funds, dated cash payments, independently evaluated costs and effects, verified receiving resources, cash realization, clinical and legal eligibility, patient access, ordinary alternatives and distributional outcomes. Model uncertainty and fiscal uncertainty must be independently assessed. Compare staged investment, authorized transfers, shared infrastructure and strengthened ordinary services. Preserve necessary care even when financial arrangements fail.

No mathematically feasible funding path establishes clinical desirability; no adverse funding scenario justifies withholding necessary treatment. Independent economic, legal and clinical appraisal and filesystem reproduction remain outstanding.
