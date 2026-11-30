# Replaceable medical intelligence interface

The proposed durable contract separates authorized source context, the exact task, model and retrieval configuration, candidate output, independent evaluation and actual action. Avoid binding clinical semantics or permissions to a proprietary conversation history.

## Input and output contract

- Input: bounded request, exact intended use, source-linked context and missingness.
- Configuration: model identity/version, adapter, retrieval, mapping and policy versions.
- Output: candidate interpretations or proposed work, provenance, explicit unresolved questions.
- Review: actual independent evaluation, applicability and decision authority.
- Delivery: separately authorized action, actual receipt and externally verified postcondition where appropriate.

A different model may consume the same manifest, but it does not inherit the previous model's clinical evidence or permissions. Re-evaluate the exact combined configuration, including changed tokenization, context limits, tool behavior, retrieval, latency, output validation and downstream effects. A benchmark gain does not establish operational interchangeability.

Keep vendor-specific translation at a documented boundary. Where necessary retain appropriately protected original records and transformations outside the model. Compare simple deterministic integrity checks and stronger ordinary workflows. No model selection, live medical inference or execution implementation is supplied.
