# Fictional counterexamples and worked timelines

Times below are invented integer units. No clinical deadline or treatment rule follows.

## 1. Check-use race

Snapshot at 0; request at 1; source read at 2; reply at 3; correction at 4; use at 6. Invalidation and repair at 9. The read was correct at 2, but the revision-one notification is obsolete at 6. Remote validation accepts because it sees no correction; the idealized atomic reference blocks. The accepted display is stale for three units (6 through 8).

## 2. Later correction of a valid effect

The same read and use, but correction at 8 and updates at 13. The effect at 6 was current when applied. The display is nevertheless stale for five units after correction. Zero stale-at-use effects does not imply zero stale exposure.

## 3. Partitioned response

The request read succeeds but the reply channel is blocked at reply. The remote comparator has no usable check; the source may still be current. Blocking prevents this automatic snapshot but cannot establish clinical care readiness. Human fallback remains an independent requirement.

## 4. Short TTL

A notification aged six units is blocked by a TTL of five and accepted by a TTL of ten if no other restriction applies. If the source changed at four, the shorter TTL blocks an obsolete effect; if no correction occurred, it blocks a still-current snapshot. Neither age threshold proves actual clinical validity.

## 5. Invalidation before blind use

Correction at 4; invalidation and repair at 5; blind effect at 6. The earlier update cannot clear a later stale overwrite. In the model the old status persists to the cutoff unless another update is modeled. Local/remote comparators use receiver correction knowledge to reject the overwrite.

## 6. Indistinguishable pair

Keep the first timeline but remove correction. All receiver observations before use match those in example 1. The same remote-only decision accepts both. Additional current authority information is necessary to distinguish the cases.