# Transactional notification outbox

An applied completion or reopening creates a reconciliation notification in the same abstract commit as the projection. The stable notification key combines obligation and event identity. A notification remains pending until acknowledgement is recorded.

The delivery function separates the durable store from a fictional external sink. If a failure happens before delivery, neither changes. If a failure happens after the sink effect but before acknowledgement, the external effect exists while the notification remains pending. Retry is therefore necessary but may duplicate effects.

## Comparators

| Sink | Retry behavior |
|---|---|
| Idempotent | Records at most one abstract effect per stable key |
| Non-idempotent | Applies another effect on every successful delivery attempt |

The idempotent sink is a stipulated mechanism, not a demonstrated property of any external healthcare system. The model assumes atomic effect-plus-key recording in that sink. A real integration may not provide such a guarantee. Never promise exactly-once clinical actions from an outbox alone.

The exercise delivers sorted pending notification keys after the input batch, not concurrently with projection. A completion followed by reopening remains two historical signals; neither authorizes a current clinical action. Real consumers must verify revision, ordering requirements, current clinical evidence and authority before acting. A frozen obligation blocks unsent notifications but cannot recall prior messages.

## Reconciliation

Record acknowledgement and actual downstream effect separately. Unknown acknowledgement is not proof of failure or success. Query the authorized independent source when feasible; avoid repeating a clinical action merely because a digital acknowledgement was lost. Keep the affected obligation visible and appropriately escalated.