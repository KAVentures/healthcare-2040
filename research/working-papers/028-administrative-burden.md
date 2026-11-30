# WP028 — Administrative work conservation, reallocation and financial transfers

Preliminary mathematical note. Established prior art includes time-driven activity-based costing, opportunity cost, incidence accounting and process reengineering. The contribution is an explicit accounting formulation for candidate AI-native administrative pathways, not a novelty or empirical claim.

## Definitions

For a fixed comparable period and volume, let B_i be manual minutes of role i, U_i legitimately removed work, G_i gross avoided work from assistance, R_i review, X_i exception and correction, F_i fixed setup, and H_ji work shifted from role j to i. Treat each quantity as actual role-minutes, not simultaneous wall-clock durations. All values are nonnegative; assume the resulting role workload is nonnegative. Candidate work is W_i = B_i - U_i - G_i + R_i + X_i + F_i + sum_j H_ji - sum_j H_ij.

Assume minute-for-minute transfers only for this identity. If the recipient takes a different amount of time, account for the difference explicitly as added or avoided work. In real systems a role transfer may change quality, competency, cost and patient experience. Work classified as removed must genuinely be unnecessary, not merely unrecorded or deferred.

## Proposition 1 — work conservation

The total minutes saved equal sum_i(U_i + G_i - R_i - X_i - F_i). Proof: sum B_i-W_i across roles; each internal H_ij enters once positively and once negatively and cancels. Transfers outside the perimeter do not cancel unless the receiving role is included. This explains why sender-only time reductions can be misleading. A positive aggregate saving can coexist with higher workload for a scarce receiving role.

## Proposition 2 — fixed cost and adoption threshold

Suppose N eligible obligations, removal fraction u, adoption a, per-adopted-obligation net monetized opportunity v before fixed costs, and incremental fixed technology/setup cost K>0. Holding all other inputs fixed, incremental value of the assisted component is N(1-u)av-K for positive adoption. If v>0 and remaining volume positive, nonnegative incremental value requires a ≥ K/[N(1-u)v]. If v≤0, no positive adoption can recover positive fixed cost under these assumptions. If the required fraction exceeds one, the candidate cannot break even at this volume. This does not imply maximizing use: appropriate scope, quality, preference and safety remain separate constraints.

## Proposition 3 — work and cash are distinct

Let c_i be an agreed role-specific opportunity valuation per minute. Gross resource opportunity from savings is sum c_i(B_i-W_i). Cash impact requires actual expenditure change, not imputation from opportunity value. Even with positive valued opportunity, cash can be negative if fixed and variable technology costs are paid and no staffing expenditure is reduced. Retained time can improve wellbeing or quality without creating cash savings; these are possible outcomes to measure rather than assume.

## Proposition 4 — transfer cancellation

For a defined provider-payer perimeter, a monetary payment t from payer to provider adds t to provider cash and subtracts t from payer cash. Their sum is invariant. Proof: add the two balances. A transaction can still change incentives, distribution and viability, and an external transfer need not cancel within a narrower perimeter. Genuine changes in work, technology cost, treatment and health are distinct from redistribution. Increased billing revenue is not automatically social productivity.

## Proposition 5 — role capacity and false aggregation

For role capacity C_i, overload is max(0,W_i-C_i). Reducing total workload does not imply reducing every role's overload. Counterexample: role A falls from 100 to 60 minutes and B rises from 50 to 80; total falls by 10, but if B has capacity 60 its overload increases from zero to 20. The example is an accounting mechanism, not a queue prediction. Measure actual service effects across roles and periods.

## Disconfirmation

Compare the model with independently observed role-specific work, ordinary process simplification and actual cost. Prespecify a clinically appropriate obligation definition and include unsuccessful transactions, omitted work, time transferred outside the organization, and nonusers. If the identity cannot be reconciled, investigate measurement and perimeter before interpreting savings. If work falls but safety, access or outcomes worsen, the intervention may be undesirable. The [laboratory](../simulations/administrative-burden/README.md) provides synthetic sensitivity only.
