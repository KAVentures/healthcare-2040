# Regional coordination contract: proposal

## Resource authority

A proposed shared resource contract has one accountable owner per capacity dimension and time interval, named participating services, a versioned capacity declaration, a protected ordinary-service reserve, a documented method of measuring actual concurrent demand, and a local escalation pathway. The regional owner must not declare capacity on behalf of an unverified receiving service.

A shared software component, a prepared clinical workflow, a qualified professional, a bed, a scanner and a scheduled transfer slot are different resource types. Preparation cost may be shared; simultaneous runtime capacity must be demonstrated separately. Do not convert unlike units into one score without explicit, independently justified assumptions.

## Admission

1. Freeze the complete demand set for each resource, including ordinary service.
2. Establish that each service is eligible to execute its proposed alternative.
3. Check all simultaneous demands against verified available capacity after reserve.
4. Record any unverified dependency or missing observation as unresolved.
5. Assign an accountable local decision owner and preserve conventional escalation.
6. Do not use a relaxed pairwise plan as an authorization.
7. Record the decision, version, validity interval and material uncertainty.

If capacity is uncertain, a proposed admission policy must explicitly encode the uncertainty and the locally approved response. An abstract infeasible policy is not itself a clinical instruction to delay treatment or withhold care.

## Revocation and recovery

Capacity declarations can become stale, unavailable, revised or contested. A proposed coordination layer needs version-aware validity windows, confirmation by the resource owner, an incident route, and a reconciliation record for all affected obligations. An acknowledgement is not proof of actual completion. If a commitment is withdrawn, verify the receiving service and the actual alternative, rather than silently marking the episode resolved.

This mathematical study does not implement a distributed reservation protocol, locking, atomic admission, identity, authorization, privacy, failure recovery or interoperability conformance. Those engineering and governance requirements would need their own design, independent verification and local authorization.

## Decision record

| Record | Content |
|---|---|
| Capacity declaration | Resource, qualified role, interval, owner, unit, current version, uncertainty |
| Protected commitment | Ordinary-service obligation, priority, reserve, source and verification |
| Demand set | All services sharing the resource and scenario coverage |
| Alternative | Site, visible signal, eligibility and preparation dependencies |
| Full-network replay | Capacity by dimension, worst cases, unresolved data |
| Accountability | Authorizer, receiving owner, expiry and escalation |
| Reconciliation | Actual completion, unresolved obligations, incident status and independent check |

Do not publish real patient records in the public repository. All fields above are proposed implementation design, not assertions about legal obligations or actual clinical standards.
