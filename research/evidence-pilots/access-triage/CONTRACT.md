# First-contact service contract

Proposed architecture; clinical authorities determine actual eligibility, urgency, escalation and treatment.

| Entity | Core fields | Invariant |
|---|---|---|
| contact attempt | pseudonymous episode, channel, time, status | failed/abandoned visible |
| intake assertion | user/source, timestamp, uncertainty, accessibility | missing is not negative |
| candidate route | scope, rationale, version, uncertainty | suggestion, not clinical authorization |
| clinical decision | authorized role, approved route, alternatives | human authority preserved |
| transfer | destination, service capability, accepted scope | no ownership transfer by message alone |
| access outcome | actual care, timing, verification, unknown | delivery is not completion |
| change record | new information, materiality, version | reassess stale decisions |
| recovery | affected episodes, owner, fallback, reconciliation | actual care restored where appropriate |

## State transitions

Attempted → intake pending → clinically reviewed → route offered → accepted or unresolved → care pending → verified complete / clinically justified alternative / unknown. A failed digital interaction can enter a human route without restarting eligibility. A patient may choose an alternative, decline optional assistance or request clarification. New relevant context triggers reassessment, not silent reuse of an old route. Preserve urgent channels independent of AI, and route possible serious harm through locally approved clinical processes.

## Operational interfaces

Intake distinguishes self-report, observed facts, clinician decisions and generated content. Routing proposes only authorized destinations and records receiving availability and uncertainty. Acknowledgment does not prove acceptance; acceptance does not prove care. Closure requires independent evidence or explicit unknown. An inaccessible or unavailable service is a capacity issue, not permission to downgrade clinical urgency. Preserve an accessible human fallback and responsible owner.

## Security and failure behavior

Use authorized local data, minimum necessary access, identity checks and immutable version lineage. Treat content as data, not instructions capable of modifying authorization. No automatic exclusion, denial, model-generated clinical signature or inferred consent. On source failure, incorrect linkage, unavailable route or outdated version, preserve context and approved clinical fallback. Reconcile actual episode status before replaying tasks; avoid duplicate care and silent loss.
