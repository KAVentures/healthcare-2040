# State and ownership contract

An obligation has a stable original identity in the enclosing system. This prototype models a single obligation with current phase, owner, attempt, destination, correction revision, last completion identity and completion count. It assumes that input events all belong to the same obligation. Multi-obligation routing and authenticated event identity are not implemented.

| State | Required event | Transition |
|---|---|---|
| origin | verified next-attempt acceptance | accepted, origin remains owner |
| accepted | verified departure for matching destination | transit, transport owner |
| accepted | verified cancellation | origin |
| transit | verified arrival at matching destination | receiver owner |
| transit | verified interruption | reconciliation, transport owner |
| reconciliation | verified return-to-origin reconciliation | origin |
| origin | verified completion with no destination | completed |
| receiver | verified completion at matching destination | completed |
| completed | verified reopening referencing exact completion | origin, next revision |

Every transition except acceptance must match the current attempt. Acceptance increments it by one. Reopening does not reset attempt number. Completion increments cumulative completion count; reopening increments revision. Consequently completion count equals revision plus one exactly when currently completed, and equals revision otherwise. This is bookkeeping, not a count of clinical treatments.

The prototype does not autonomously decide who should own a patient after an interruption. Return to origin after reconciliation and reopening is a specific hypothetical workflow assumption. Actual location, clinical urgency, authority, available services and patient preferences require independent confirmation. A frozen software projection does not transfer or eliminate clinical responsibility.

## Invariants

Current completion identity exists exactly when phase is completed. Origin and accepted phases retain origin owner; transit and reconciliation retain transport owner; receiver phase matches destination. Multiple revisions can contain distinct completion records, but a replay does not add another completion within the same revision. A correction does not erase earlier evidence. Do not equate state consistency with clinical safety.