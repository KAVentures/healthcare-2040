# Authorization as an intersection of applicable scopes

## Independent gates

A candidate action needs all applicable conditions, not the most favorable one. The service must distinguish:

- statutory or regulatory eligibility for the actor, action and intended use;
- product-specific evidence and applicable conformity or authorization;
- locally approved service, site, population and exact configuration;
- authorized actor or service identity and actual delegated scope;
- patient-specific requirements and applicable consent, preference or restrictions;
- current resources, source context, receiving capacity and functioning recovery.

A missing condition must not be silently inferred from another gate. A model score does not supply an absent permission. An approved service does not justify an action outside its intended population or at an unapproved site. A consent to one purpose does not grant all possible data uses.

## Scope contract

| Field | What must be established |
|---|---|
| Actor | Actual authorized human or service identity |
| Function | Precisely defined action, not merely a specialty name |
| Configuration | Product, model, tools, relevant dependencies and versions |
| Context | Site, intended population and exclusions |
| Authority | Applicable law, local approval, permitted operation |
| Review | Any required preaction review or exception route |
| Time | Effective period, change and withdrawal conditions |
| Evidence | Provenance, comparator, applicability and independent appraisal |
| Recovery | Actual fallback, ownership, monitoring and safe suspension |

The machine-readable prototype checks declared synthetic predicates only. A complete record may still contain false assertions, outdated evidence or an inappropriate decision. A real authorization system needs independently authenticated authorities, current revocation state, authoritative clocks, integrity, local clinical review and controls against race conditions. It is not created by this document.

## Intersections, not privilege expansion

A receiving service cannot inherit more scope than any authority required for the task supplies. An identity with multiple valid roles may have different scopes, but permissions from separate roles must not be stitched together to create a new authorization without an explicitly justified policy. The proposed prototype conservatively requires one active matching record for each required gate and the same exact context across gates. It does not interpret real clinical conditions.

A5 is a research target in the existing governance taxonomy. No action becomes lawful because a service assigns it a high level. Actual authority must be demonstrated independently.
