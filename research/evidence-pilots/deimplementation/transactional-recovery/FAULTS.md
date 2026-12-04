# Fault injection and recovery limits

Four deterministic failure schedules are crossed with all eight-event arrival orders: no fault, alternating pre-commit loss, alternating post-commit ambiguity, and a mixed schedule. Delivery uses corresponding before/after-effect faults. Each ambiguous or failed attempt is retried once without an injected failure. There is no random failure probability or calibration.

| Fault | Model response | Unmodeled real obligation |
|---|---|---|
| Before commit | Original store returned | Verify no partial write or acknowledgement |
| After commit | New store, ambiguous result | Read durable authoritative record |
| Stale version | Reject candidate | Reread, revalidate, retry if appropriate |
| Missing sequence | Buffer | Investigate missing evidence |
| Identity conflict | Freeze affected projection | Preserve both payloads and clinically reconcile |
| Before external effect | Pending notification | Confirm actual downstream state |
| After effect before ack | Pending despite effect | Avoid duplicate actual action |
| Frozen obligation | Block unsent notifications | Reconcile existing effects and continue necessary care |

There are no disk writes, process kills, independent replicas, torn writes, network partitions, clock jumps, concurrent delivery workers or schema migrations in this experiment. It is not a crash durability benchmark. It examines an abstract commit boundary and the consequences of retry semantics.

A real failure injection programme must run against the actual persistence and delivery implementation, exercise unbounded retry and recovery cases under approved limits, and check clinical fallback. A missing event cannot be invented merely to resume projection.