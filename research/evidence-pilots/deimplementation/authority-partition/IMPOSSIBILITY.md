# Information limit under delayed correction delivery

## Proposition (finite model)

Let a deterministic receiver decision depend only on its captured revision-one snapshot, a successful revision-one source read and reply, its local invalidation/repair knowledge, elapsed time and other fixed local context. Suppose there are two admissible executions indistinguishable to that receiver immediately before use:

- Execution A: source remains revision one through use.
- Execution B: source changes to revision two after the read and no later than use; no invalidation or repair has arrived by use.

The receiver observations are equal in the two executions. The receiver must therefore make the same deterministic decision in both. If it accepts in A, it accepts an obsolete snapshot in B. If it blocks in B, it also blocks the still-current snapshot in A.

This is a simple information argument within the stated model, not a general impossibility theorem about every distributed system. A randomized rule with identical observations has the same acceptance distribution in the pair; randomness does not distinguish the worlds. Additional genuinely current authority information or an atomic coordination boundary changes the observation model and is outside this premise.

## Relation to the experiment

For every obsolete context whose remote read returned revision one and whose local receiver has not learned the correction, construct the counterpart by removing the correction while retaining the other inputs. The read result, local knowledge, age, timing and channel conditions are the same. The remote policy accepts in both. The exercise counts such contexts as observation pairs; multiple corrected contexts can share the same no-correction counterpart. The count is not a count of unique pairs of patients or independently observed incidents.

## Consequence for expiry

A freshness limit can reject some indistinguishable pairs by age. It cannot certify that no correction occurred within the accepted age interval. If a correction can occur immediately after a valid check and before use, any positive check-use window can contain such a race. A shorter limit may trade availability for less exposure in a chosen model; its clinical acceptability must be evaluated separately.

## Authority boundary

A hypothetical atomic check at use can distinguish the source state by assumption. A remote read followed by a separate effect does not establish that atomic property. A real system must prove its actual concurrency and effect semantics or restrict the action to an advisory signal requiring independent confirmation.

Lamport's event-ordering work provides context for distinguishing ordering from physical-clock observations.[^hc-e598] The proposition above is derived from the explicit toy observation model, not attributed as a theorem from that paper.

## References

[^hc-e598]: Lamport L. Time, clocks, and the ordering of events in a distributed system. Commun ACM. 1978;21(7):558–565. https://doi.org/10.1145/359545.359563 [E598](../../../../evidence/SOURCES.md#e598).
