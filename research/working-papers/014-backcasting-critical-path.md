# WP014 — Backcasting, readiness gates and the critical path to benefit

AI-assisted methodological working note, 30 November 2026. Established critical-path and dependency scheduling principles, not a new theorem or empirical forecast. See OECD foresight methods E274–E276.

## Model

Let G=(V,E) be a finite directed acyclic graph. Node i represents an indispensable activity of duration d_i>=0 with earliest external readiness r_i>=0. Edges j→i mean j must finish before i starts. Assume unlimited parallel resources, deterministic durations, successful completion of all activities and no alternative dependencies.

For a topological ordering define

    S_i=max(r_i,max_{j→i} F_j)
    F_i=S_i+d_i.

For a source node the inner maximum is zero. F_i is the earliest completion under these assumptions.

## Earliest completion proof

For a source, no feasible start can precede its release r_i. Suppose all predecessor finishes F_j are earliest possible. Every feasible schedule of i starts no earlier than r_i and each predecessor's feasible finish, hence no earlier than S_i. Scheduling each node at S_i is feasible under unlimited resources and achieves F_i. Induction over the topological order proves the result.

This is ordinary precedence-constrained scheduling, not a novel mathematical result.

## Path interpretation

Introduce a synthetic source with a release edge to each node, or equivalently regard each node's release as a possible starting constraint. Expanding the recurrence shows that F_i equals the maximum over directed paths ending at i of the release of the first node plus the sum of all durations on that path.

A bottleneck need not be a model-release date. The longest dependency chain may instead involve data access, independent evaluation, physical capacity, procurement or actual receiving services.

## Monotonicity and noncritical work

Reducing any duration or release time cannot increase the earliest finish of any descendant: this follows by monotonicity of addition and maximum, applied inductively. However, reducing a duration on a path that remains shorter than another controlling path may not improve the target finish at all.

Suppose two parallel prerequisites finish at 8 and 13 months and both are necessary for the next activity. Accelerating the first from month 8 to month 4 does not move the next start before month 13. This is an invented example. Faster individual progress is not always faster overall progress.

## Parallel preparation versus waiting

For a task requiring a future model, a reusable interface, a prospective evaluation and local clinical authorization, consider two schedules. In the first, interface preparation starts only after model availability; in the second, it starts earlier if the required specification is sufficiently stable. The second weakly improves the calculated completion time when it introduces no additional dependencies, durations or resource conflicts. This follows from reducing a release time in the same graph.

That proviso is important. Early interfaces may require rework, consume resources needed for another service or become obsolete. A real decision compares expected value, alternative usefulness, switching, actual resource constraints and uncertainty.

## Failed gates

A failed indispensable dependency is not a long duration or an implicit approval. Mark the node unavailable and its descendants blocked. If alternatives are possible, model them as separate candidate graphs or explicit disjunctive dependencies. Do not interpret absence of a modeled failure as safety.

## Research

Measure actual elapsed time and work effort separately; reconstruct prerequisites, dependencies, resource conflicts, rework and negative decisions. Compare predicted bottlenecks with observed blockers. Independently assess clinical outcomes before labeling a programme successful. No calculated timeline authorizes a clinical task.

See [synthetic dependency laboratory](../simulations/backcasting/README.md).
