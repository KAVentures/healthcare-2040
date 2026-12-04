# Prospective independent validation

Research proposal only. The engineering question is whether an explicitly sequenced projection preserves state integrity and recovers valid reordered messages better than a direct arrival-order comparator. The clinical question is whether actual necessary care, ownership and recovery improve over conventional coordination. These questions require separate endpoints.

Freeze event semantics, sequencing authority, input validation, evidence definitions, correction authorization, clinical workflow, target roster, outcome windows and comparator before evaluation. Use approved synthetic or de-identified aggregate materials for engineering tests. Conduct independent clinical reference review under applicable approvals. Report missing, conflicting and unresolved events rather than conditioning on successful message delivery.

## Stages

1. Independent engineering review of state machine, ordering assumptions, security boundaries and failure modes.
2. Separate implementation test with actual durable storage, transactional failure injection and external-action reconciliation.
3. Shadow evaluation against independently reconciled local clinical obligations and actual completed care.
4. Human fallback exercises under missing data, stale messages, conflicting ownership and inaccessible communication.
5. Independent review of clinical, patient, statistical, service, privacy and security outcomes before any live decision.

## Outcome domains

| Domain | Required denominator |
|---|---|
| State convergence | All valid complete event sets |
| Conflict handling | All injected or observed conflicting events |
| Reconciliation latency | All affected obligations including unresolved |
| Actual necessary care | All independently adjudicated indicated obligations |
| Clinical harm | All eligible mature clinical episodes |
| Receiver displacement | Receiver-origin clinical obligations |
| Patient communication | All relevant eligible people, including missingness |
| Staff burden | Actual role-specific workload and rework |

Do not infer clinical benefit from message replay alone. Record protocol deviations, negative results, provenance, uncertainty, version and correction history. Clinical concerns require appropriate immediate escalation, not a wait for a statistical result.