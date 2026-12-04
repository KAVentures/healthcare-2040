# Matched network policies

| Policy | Referral behavior |
|---|---|
| local | No transfer; local clinical obligations and audit dispatched by fictional priority |
| single | Attempt only destination 1, subject to capability and transport slot |
| alternate | Try destination 1 then 2; reverse preference on retry |
| protected-alternate | Same candidate order plus nominal receiver backlog, outstanding claims, reserve and fictional travel deadline checks |

All policies use the same local dispatch and external inputs. The protected rule compares current receiver-origin clinical backlog and pending inbound claims with nominal capacity, not actual future capacity; it is a deliberately conservative filter, not an optimal reservation system. It may decline an otherwise useful transfer and cannot guarantee arrival or completion.

In a real service, local and receiving clinicians jointly determine transfer appropriateness, urgency and alternatives. A patient may require clinically appropriate transfer even after a target window has passed. No model rule should delay necessary care. The study treats all uncompleted obligations as open and reports the receiving cohort separately. It does not interpret greater referral acceptance as improvement.
