# Proposed transfer contract

A transition is an obligation with an identified purpose, origin, destination, accountable role, version and relevant authorization. Separate delivery of a message from acceptance of accountability and actual care. This is a semantic design, not an interoperability standard or clinical protocol.

| State | Meaning | Required evidence |
|---|---|---|
| proposed | Origin identifies a possible transition | origin and rationale recorded |
| sent | Request transmitted | destination and transport receipt |
| acknowledged | Recipient confirms receipt | recipient identity and timestamp |
| accepted | Authorized receiving role accepts defined obligation | scope, owner and effective handoff |
| unavailable | Recipient cannot accept within agreed scope | reason and retained responsibility |
| in progress | Actual receiving work begins | authorized service event |
| reconciled | Required results and outstanding actions reconciled | review and remaining tasks |
| closed | Defined obligation is complete or explicitly ended | outcome category and reviewer |
| reopened | New information requires action | link to original, new owner and reason |

Receipt is not acceptance. Acceptance is not treatment. A cancellation is not a clinical success. Reopening must preserve the original audit trail; the system may not silently overwrite contradictory source records. Concurrent obligations need separate identities. No transition in the state list authorizes an AI system to make clinical decisions.

## Exceptions and integrity

Use stable obligation IDs, version numbers and idempotent event handling. Distinguish event occurrence time from observation time; late data can update the reconstruction but not erase what was known at the earlier decision. Record conflicting records without declaring one correct unless authority and evidence support it. If the recipient cannot receive, the existing owner retains responsibility until an authorized alternative is confirmed under local arrangements. Where responsibility is contested, notify accountable humans rather than infer transfer from timestamps.

Require minimum necessary data, provenance, patient preferences, explicit clinical uncertainty, and pending results when relevant and authorized. No real records in this research repository. Actual deployment must follow local confidentiality, security, access and recordkeeping requirements.
