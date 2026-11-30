# Vendor-exit acceptance contract

Proposed acceptance worksheet. Every requirement is scoped to the intended service, exact profile and legal context. Record actual test evidence, reviewer, version, date, limitations and pass/fail/insufficient evidence/not applicable with justification.

| Dimension | Demonstration | Failure example |
|---|---|---|
| Data | Authorized export/import with identifiers, units, terminology, statuses and timestamps | Values silently remapped |
| Provenance | Original source/version, transformations and authors preserved | Generated narrative treated as source |
| Workflow | Outstanding tasks, responsibility, acceptance and exceptions reconciled | Sent request marked complete |
| Permissions | Equivalent or stricter scope, revocation and denial behavior | Old credentials retain access |
| Audit | Required event records retained under applicable controls | New platform cannot explain prior action |
| Model | Intended-use evaluation on the replacement configuration | Previous model results assumed transferable |
| Continuity | Actual available fallback and tested recovery | Two vendors share unavailable identity |
| Patient access | Appropriate ordinary routes, accessible alternatives | Portal migration excludes nonusers |
| Costs | Contract, migration, dual running, support, retention and exit | License price treated as total cost |

Do not treat schema conformance as clinical equivalence. Establish who can authorize the switch, who can stop it, what remains unresolved, and how material discrepancies are reconciled. A mandatory control cannot be bypassed merely to preserve service uptime. Preserve approved fallback and ordinary care arrangements.

The [synthetic audit](audit/README.md) demonstrates exact contract comparison only. Apply real local profiles, terminology, identity and authorization tests separately.
