# Hospital resilience and safe recovery

Proposed institutional assurance requirements, not a substitute for incident response, cybersecurity testing or applicable regulations.

## Failure domains

Consider unavailable models, record access, identity linkage, delayed and stale observations, partial execution, lost acknowledgments, unavailable staff, erroneous predictions and correlated failures across services. Shared components may reduce duplication but also enlarge the impact of an outage. Separate technical recovery from actual clinical continuity.

## Degraded operation

For each candidate service establish an ordinary or otherwise authorized alternative, necessary information, responsible staff, and communication route. Test whether the alternative is staffed and usable during actual demand. Do not assume a manual fallback is feasible merely because it exists on paper. High-consequence events follow established emergency processes.

The intelligence layer should make uncertainty and unavailable functions visible. A failed operation must not masquerade as success. Reconcile actual state before any retry, including pending and partially executed work. Avoid duplicated orders or communication. A recovered server does not establish that patient care has recovered.

## Exercises

Use synthetic cases and appropriately authorized environments: stale record, unavailable receiving service, interface conflict, lost acknowledgment, component outage, restoration with pending work, contradictory records and version regression. Define expected behavior and independent verification before each exercise. Do not deliberately compromise live care or real clinical infrastructure.

## Governance

Document the accountable incident owner, escalation, patient communication where appropriate, version and exposure, recovery and independently reviewed learning. Protect sensitive records. Assess actual continuity, unresolved work, false closures and time to recovery. Revisit architecture when a common failure affects several departments. No universal availability target is claimed.
