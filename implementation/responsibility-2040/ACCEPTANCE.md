# Synthetic authorization acceptance catalogue

Research-only cases; the listed properties are not legal or clinical standards and no live service has been tested.

| ID | Situation | Expected structural result |
|---|---|---|
| AUTH01 | Product declaration absent | No structural match |
| AUTH02 | Local approval absent | No structural match |
| AUTH03 | Actor scope absent | No structural match |
| AUTH04 | Patient-specific requirements unresolved | No structural match |
| AUTH05 | Exact configuration changed | Stale record does not match |
| AUTH06 | Scope expired | No current match |
| AUTH07 | Effective date in future | No current match |
| AUTH08 | Record revoked | No current match |
| AUTH09 | Wrong actor | No match for that actor |
| AUTH10 | Wrong action | No match for that action |
| AUTH11 | Wrong site | No match for that site |
| AUTH12 | Wrong population | No match for that population |
| AUTH13 | Validity ends at evaluation cutoff | Exclusive end prevents match |
| AUTH14 | Duplicate identifier | Reject malformed ledger |
| AUTH15 | Reversed interval | Reject malformed ledger |
| AUTH16 | Unknown gate | Reject malformed ledger |
| AUTH17 | Resource readiness unknown | No structural match |
| AUTH18 | Evidence reference missing | Reject malformed ledger |
| AUTH19 | Similar version name | Exact comparison only |
| AUTH20 | All declarations match | Structural consistency only; no permission inferred |
| AUTH21 | Concurrent change after evaluation | Outside snapshot auditor; production enforcement required |
| AUTH22 | False or forged declaration | Outside snapshot auditor; independent authentication required |
| AUTH23 | Clinical contraindication not in schema | Outside auditor; clinical assessment required |
| AUTH24 | Actual service unavailable despite declaration | Independent operational validation required |

For each case document exact configuration, fixture, independent expected property, observed result and remaining limitations. The executable prototype covers only structural predicates. No medical action, clinical workflow or security system follows from the tests.
