# Asymmetric communication and dependency scenarios

The experiment defines four independent channel labels: source request, source response, correction invalidation, independent repair. A scenario supplies a single half-open partition interval [start,end) and a channel mask. Outside the interval the modeled channel is reachable. These are invented availability traces, not service-level agreements.

| Profile | Blocked interval | Channel scope |
|---|---|---|
| none | 0–0 | none |
| all-early | 0–5 | request, response, invalidation, repair |
| all-middle | 3–9 | request, response, invalidation, repair |
| all-late | 8–16 | request, response, invalidation, repair |
| read-only | 2–10 | request |
| reply-only | 2–10 | response |
| invalidation-only | 2–14 | invalidation |
| repair-only | 2–14 | repair |
| source-check | 5–18 | request, response |
| revocation-repair | 4–22 | invalidation, repair |

A source request is checked only at its read point and a response only at its reply point. This simplification ignores queueing, loss in transit, retry and transport session semantics. Invalidation and repair scheduled during an unavailable period are delayed to the first reachable instant. The model assumes eventual delivery on recovery for these updates; actual networks do not guarantee it.

## Dependency inventory for a real deployment

Identify service ownership, common identity providers, transport routes, interface queues, shared cloud or network dependencies, credential expiry, clinical record availability and independent human fallback. A nominally separate repair route can share the same dependency as the primary route. Test actual independence and actual capacity.

Report disruption duration and unresolved obligations rather than assuming a recovered API means care was delivered. A communication channel can recover while its data remain stale or contradictory. Reconcile independently before resuming high-consequence automatic effects.