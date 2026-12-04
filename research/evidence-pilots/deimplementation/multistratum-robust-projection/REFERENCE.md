# Shared reference uncertainty and scope

The observed center vector x is not necessarily the definitive count vector. Allow latent z in the set defined by 0<=z_i<=n_i, |z_i-x_i|<=r_i, and sum_i |z_i-x_i|<=B. The shared cap can model a justified bound on total label disagreements across the inspected rosters. It cannot be inferred merely from counts of observed disagreements, apparent source independence, or a desire to pass the audit.

Taking the union over z rather than substituting a single pessimistic label vector is necessary because two-sided likelihood confidence regions need not be monotone in each observed count. Enlarging B or r expands the union and therefore cannot decrease any upper projection. Relaxing to B=sum r_i discards shared information and is conservative, but can materially widen the result. Conversely, imposing an unvalidated small shared cap can exclude the truth and make the result falsely reassuring.

A symmetric count-error envelope loses individual label identities. If a valid case-level error model implies the count envelope, the relaxation is safe but potentially loose. If error costs depend on case type, correlate across groups, or are constrained by a shared provenance failure, encode a justified outer set or use a more general dynamic state. Do not claim that a single scalar budget models all reference dependencies. A validated cap on adverse obligations outside the frame is separate from the reference cap; include it in whole-scope gates only with compatible units and scope. If it is unknown, the whole-scope assurance remains unidentified.

Clinical ownership is not altered by the uncertainty budget. Unresolved individual evidence remains unresolved and serious concerns require timely clinical follow-up.
