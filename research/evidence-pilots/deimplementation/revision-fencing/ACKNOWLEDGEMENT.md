# Unknown acknowledgements and retries

An applied effect can be followed by an unknown acknowledgement. The model counts that effect and leaves the worker snapshot available for a repeated call. Deduplicating policies recognize the same revision key; the blind comparator can repeat the effect. The experiment measures suppressed repeats separately from applied effects.

The key identifies a synthetic revision snapshot, not an actual clinical action. A real key must be scoped to the obligation, operation type, semantic intent, revision and target as required by the approved design. A receiver must durably associate the key with the actual effect if it claims at-most-once effect semantics. A deduplication cache that disappears on restart does not establish durable protection.

Unknown acknowledgement does not prove that the effect failed or succeeded. Reconcile independently before retrying irreversible clinical actions. The model has no response-payload persistence, durable receipt, external transaction, timeout policy or query-back procedure. The reconciliation phase is an idealized fresh snapshot, not a guarantee of actual care.

A prior delivery may remain historically valid but no longer represent the current state. Preserve both the history and current revision. Do not delete the previous clinical evidence or infer that a later successful notification fixes all earlier consequences.