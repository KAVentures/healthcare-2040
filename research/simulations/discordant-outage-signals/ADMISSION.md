# Verified joint admission and fallback sensitivity

## Stronger architecture

The second experiment has three sites, the same binary local-signal mechanism, outage-specific eligibility and two resource dimensions. It omits the first experiment's additional background-load factor and paid-signal charge. A central abstract admission mechanism sees actual current outage, all proposals and verified eligibility and runtime capacities. It is therefore an information and coordination architecture, not just another local rule. This stronger information assumption is material.

Each site proposes one of three alternatives from its local signal. An admission mechanism can either execute that exact proposal or substitute the fictional zero-incremental-load baseline. Every policy must prepare action zero, whether or not a proposal uses it; the menu includes zero in all four comparison modes. Substitution does not mean treatment is withheld, nor does the model establish that a real fallback is available or safe. All preparation and runtime units are invented.

## Four comparison mechanisms

| Mode | Abstract decision rule |
|---|---|
| Strict | Reject the whole policy if any proposed tuple is ineligible or exceeds actual capacity |
| Atomic | Execute the complete tuple if it fits; otherwise execute the all-baseline tuple |
| Fixed | Visit sites in fixed numeric order and retain a proposal only if the resulting partial tuple fits |
| Count | Enumerate all eight subsets and choose a feasible subset with the greatest number of nonbaseline proposals, first mask in a tie |

All four use the same prepared menu and capacity gates. The baseline is feasible over the constructed grid. The fixed and count rules are artificial allocation comparators, not ethically justified clinical priority systems. The count rule is not an oracle for patient benefit: it maximizes the number of admitted nonbaseline actions, not the loss reduction. It can favor inappropriate distributional outcomes if used as a clinical priority rule.

Eligibility and capacity are checked for every candidate accepted tuple. A guard may only select a subset of offered actions and baseline substitutions, never an unprepared alternative. Since demands are nonnegative, any prefix of a feasible complete tuple fits when all other sites are at baseline. Therefore if a proposed tuple passes the strict gate, each guard executes the complete tuple: the atomic rule directly, fixed by induction, and count because all offered nonbaseline actions fit. A guard can reproduce every feasible strict policy. Its optimum cannot be worse on the common primary objective under these assumptions. There is no general objective ordering between atomic, fixed and count because accepting a particular subset may change the worst loss and the optimization's attainable policy set.

## Exact algorithm

For each fixture and capacity/reserve pair, cache the result of each mechanism on each true outage and each of the 27 possible proposal triples. Every possible local-signal policy can then be evaluated over its admitted joint signal events using this cache. Compute the maximum aggregate regret, maximum individual regret and maximum number of rejected nonbaseline proposals; reject missing outputs. For each budget and menu cap, enumerate all 729 proposal policies and select the minimum maximum aggregate regret, then minimum worst rejection count, then minimum individual regret. Ties follow deterministic policy enumeration.

The cache is valid because each event's guard outcome depends only on the true outage, proposal triple, capacity and reserve under this construction. It would not be valid if authorization were sequence-dependent, an earlier action depleted capacity, obligations were coupled across episodes, or coordination itself changed workload. Direct reference recomputes guard outcomes rather than using the cache and enumerates all admissible policy assignments. It shares the guard evaluator with the main optimizer; the witness audit independently recomputes selected action eligibility, resource sums, regret and rejection count.

## Verification-use race sensitivity

A selected policy is replayed with the originally verified decision retained but actual capacity in each dimension lowered by one unit. Count whether at least one event now exceeds the reduced capacity. No reoptimization or renewed admission is performed in this sensitivity. A failure shows that verifying at one capacity does not establish feasibility under later capacity loss. It does not estimate an incident rate, validate atomic admission software, or model clinical harm.

The guard is assumed to have true current capacity and eligibility at its decision boundary. The experiment does not implement a distributed transaction, reservation, identity, authorization, privacy, fault detection, recovery, or receiving-service acknowledgement. A real verification step can itself be stale or erroneous, may incur work and delay, and may share failures with the underlying services. No execution should be authorized by this abstract model.

## Rejected work is not completed care

The rejection counter measures how many nonbaseline proposals were substituted in a modeled event. It does not count patients, unresolved referrals, necessary treatments, or confirmed care completions. A real study must retain the full denominator of affected obligations, accountable receiving owners, delays, fallback availability and actual independent completion. A capacity-feasible decision may remain clinically unacceptable; hard clinical requirements and independently verified outcomes cannot be replaced by a model objective.
