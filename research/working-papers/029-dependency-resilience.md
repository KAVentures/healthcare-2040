# WP029 — Shared dependency bounds and finite fallback capacity

Preliminary mathematical note for issues #19 and #18. Prior art: reliability block diagrams, fault trees, common-cause failures and expected shortfall. No novelty or empirical healthcare effect asserted.

## Formulation

A service has demand D≥0 within a period. Each route r has capacity c_r and availability indicator A_r. Under the deliberately strong assumption of interchangeable eligible obligations and no additional shared capacity constraint, service is S=min(D,Σ c_r A_r). A route is available only if every required dependency is available. Represent primitive failure states jointly; independence is optional, not needed for the following pointwise statements.

## Proposition 1: common prerequisite ceiling

Suppose every route requires dependency Z, with Z=1 when available. Then S≤DZ pointwise, hence E[S]≤D P(Z=1). For positive D, full coverage implies Z=1, so P(S=D)≤P(Z=1). Proof: if Z=0 all route indicators vanish, otherwise service cannot exceed D. Adding arbitrarily many routes with this dependency cannot exceed the ceiling. This is not a statement that all cloud or local providers actually share a particular dependency.

## Proposition 2: bounded fallback

If cloud routes require Z and independent fallback routes have combined capacity C, then S≤min(D,C) when Z=0. Thus E[D-S]≥P(Z=0) max(0,D-C). Proof: apply the pointwise lower bound to the shortfall on that event and nonnegativity elsewhere. Even a perfectly available fallback of capacity less than D cannot eliminate the expected shortfall caused by common failure. The inequality is necessary, not sufficient for resilience; actual backup may itself be unavailable or inadequate.

## Proposition 3: optional capacity

Adding a nonnegative available capacity term while retaining other routes cannot decrease S in any state. Expected service and probability of full coverage cannot fall; shortfall probabilities cannot increase. Proof: min(D,x) is nondecreasing. These results fail to justify a replacement that removes existing routes, changes permissions or introduces shared dependencies. They also say nothing about clinical quality, cost or security.

## Proposition 4: independence error

Let two routes each have availability p and enough capacity to serve all demand. If their availability indicators are independent, probability of at least one route available is 1-(1-p)^2. If the indicators are identical, it is p. For p in (0,1), the independent calculation overstates availability by p(1-p). Marginal uptime alone cannot identify redundancy benefit. Without joint information, the union probability is bounded by p and min(1,2p) for equal marginals (Fréchet bounds).

## Proposition 5: availability versus recovery

Two systems can have identical probability of available service in a randomly sampled period while exhibiting different consecutive outage durations. For example, a deterministic cycle with one failed period per ten and a cycle with ten consecutive failures per hundred have the same marginal failure fraction but different maximum run lengths. Therefore marginal availability cannot identify recovery risk or accumulated unresolved obligations. A longitudinal model with actual event and reconciliation data is needed.

## Experiment and falsification

The accompanying laboratory enumerates independent primitive states and produces dependent route availability through shared prerequisites. It compares architecture variants using expected assigned obligations, full-coverage and shortfall probabilities. Parameters are invented, not actual supplier uptime or clinical tolerances. Independently validate dependency mapping, joint failure histories, actual fallback capacity, patient eligibility and service outcomes. Compare strong ordinary continuity plans. If shared dependencies or independent fallback assumptions cannot be demonstrated, revise the model rather than infer resilience from provider labels.
