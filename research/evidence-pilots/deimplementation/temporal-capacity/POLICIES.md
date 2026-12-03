# Policy comparison contract

The four deterministic dispatch policies are candidate accounting rules only. They are not triage instructions. Real clinical decisions require qualified clinicians and local urgency rules.

| Policy | Order and restriction | Intended comparison |
|---|---|---|
| Audit-first | Audit, ordinary, recovery | Deliberately inadmissible priority comparator |
| Ordinary-first | Ordinary, audit, recovery | Ordinary care protected first, rescue can be displaced |
| Protected | Ordinary, recovery; audit only when both empty | Strict clinical-work protection |
| Adaptive | Ordinary, recovery; audit only when both empty, no recovery present at start, outside declared disruption, limited daily intake | More conservative pause and restart rule |

All four use identical arrivals, costs, capacity traces and deadlines. The first two policies deliberately illustrate the consequences of allowing audit work ahead of recovery. The protected and adaptive policies do not permit audit work when ordinary or recovery backlogs remain. They do not prove that the priorities between ordinary and recovery are clinically appropriate. In real services urgency can require a different order, independent of research.

Do not interpret the adaptive rule as a robust optimal policy. It conserves capacity in an intentionally restrictive manner and may unnecessarily delay audit completion. A temporary disruption can create backlog that persists beyond the disruption window. When an audit is suspended, preserve its original selected cases and report unresolved verification rather than replacing them or assuming no harm.

An operational release decision is conjunctive: necessary care, recovery, independent ascertainment, access, resource readiness and governance must all be satisfied. Neither resource savings nor statistical precision can offset a failed clinical gate.