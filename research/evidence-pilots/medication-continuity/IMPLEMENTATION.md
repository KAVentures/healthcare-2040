# Implementation and architecture

Proposed research-to-operation sequence. No step grants clinical authorization.

## Modules

1. Source ingestion preserves assertions and provenance; source health and freshness are monitored.
2. Identity and terminology reconciliation uses authorized mappings, retains ambiguity and blocks unsafe linkage.
3. Review workspace exposes differences, indications and uncertainties to authorized staff; AI suggestions are distinct from source facts.
4. Clinical decision record preserves signed action/non-action, rationale and patient communication.
5. Follow-up service tracks accepted ownership, actual care and pending tasks; fallback remains available.
6. Independent reference service samples eligible episodes independently of candidate selection.
7. Outcome service records patient benefit, harm, withdrawal-related events, treatment omissions, workload and access.
8. Version and incident service records exact components, affected episodes, recovery and independent review.

## Staging

Baseline: map existing approved clinical pathway and outcome denominator. Conventional reform: source provenance, human reconciliation, patient communication, task ownership, reference sample. Shadow AI: compare matched eligible episodes and review clinically material errors; no output changes care. Assistive pilot: limited authorized scope, independent comparative evaluation and compatible recovery. Expansion: only with independently assessed incremental value, clinical outcomes, equity, capacity, and explicit expiry. Sustained learning: monitor exact versions, preserve rejected and failed candidates, revalidate changes, evaluate corrective actions and report negative findings.

## Gates

- Clinical scope and decision authority approved.
- Source completeness and identity safe within scope; unknowns explicit.
- Independent evaluation includes unflagged and no-change cases.
- Appropriate treatment and severe-harm outcomes acceptable with prespecified uncertainty.
- Receiving and reference capacity protected.
- Patient choice, language and non-digital access supported.
- Compatible recovery drill verifies care, not only software.
- AI increment compared with optimized conventional reform.
- All material versions and dissent recorded.

If a gate is inconclusive, do not treat it as passing. Do not trade a failed serious-harm gate for reduced workload. Maintain approved conventional pathways.
