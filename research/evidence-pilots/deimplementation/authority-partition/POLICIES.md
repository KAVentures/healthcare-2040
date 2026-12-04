# Matched comparison rules

| Policy | Rule for automatic administrative snapshot |
|---|---|
| blind | Accept regardless of current knowledge |
| local | Accept unless correction knowledge has arrived |
| ttl | Local rule plus strict age bound |
| remote | Local rule plus available revision-one remote check |
| remote-ttl | Remote rule plus strict age bound |
| atomic-reference | Accept only if source is current at use and both check channels reachable |
| advisory | Never automatically apply the captured status |

The blind comparator is intentionally unsuitable for clinical automation. The local policy demonstrates the limit of asynchronous invalidation. The TTL policies expose a trade-off between recency and availability. Remote validation reads an earlier snapshot; its success does not prove that the source remains unchanged at use.

The atomic reference policy is deliberately idealized: it assumes current authority and use form an indivisible operation, conditional on both channels being reachable at that instant. It may accept when an earlier remote check failed; it may block when a historical remote check succeeded. It is not a network algorithm, a clinical approval, or a recommendation that an atomic check is achievable across arbitrary systems.

The advisory mode records no automatic snapshot effect. Blocking every snapshot prevents this modeled effect but does not establish safe or available care. A real advisory pathway must have independently staffed clinical review, accessible contact, timely reconciliation and necessary service capacity.

Every policy receives the same timing inputs. The study reports both freshness conditional outcomes and exposure after use. Do not rank policies by a single aggregate accuracy or throughput score.