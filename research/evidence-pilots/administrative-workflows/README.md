# Administrative workflows: verified documentation, coding and authorization

Research increment, 3 December 2026. Refs HC2040-06, HC2040-12, HC2040-18, HC2040-20 and HC2040-24. Not a clinical product, legal interpretation, coding instruction, payment policy or deployment approval.

This package extends the [administrative evidence review](../../evidence-reviews/2026-administrative-redesign.md) and [time-conversion study](../time-conversion/README.md). It distinguishes task performance, draft and final record quality, actual appropriate service, paid and unpaid work, and payment redistribution.

| Artifact | Function |
|---|---|
| [SOURCE_CHECK](SOURCE_CHECK.md) | Dated primary-source checks and access limitations |
| [EXTRACTION](EXTRACTION.md) | Study-specific reported values and unresolved discrepancies |
| [extraction.json](extraction.json) | Machine-readable aggregate data |
| [PROTOCOL](PROTOCOL.md) | Proposed comparative workflow evaluation |
| [FIELD_RECORD](FIELD_RECORD.md) | Local measurement and acceptance worksheet |
| [MODEL](MODEL.md) | Arithmetic and synthetic audit assumptions |
| [paired-audit.mjs](paired-audit.mjs) | Version-bound independent draft/final assessment |
| [accounting.mjs](accounting.mjs) | Overlap-aware time measurement and cash reconciliation |
| [test_model.mjs](test_model.mjs) | Regression tests |

No individual records, clinical algorithm, real authorization transactions or actual staff scheduling. The published data and fictional audit fixtures are separate. The tests verify computational logic, not the empirical validity of a study or clinical quality. No source certainty or release authority is promoted.

## Reproduction

Run from the root with Node.js:

    node research/evidence-pilots/administrative-workflows/test_model.mjs
    node research/evidence-pilots/administrative-workflows/cli.mjs check
    node research/evidence-pilots/administrative-workflows/cli.mjs summary

The committed pure modules and adapted regression bodies passed 49,243 assertions in an isolated JavaScript runtime. Native Node filesystem CLI and CI were not executed here. The exact derived record matched.

## References

[Source check](SOURCE_CHECK.md), [existing administration programme](../../../implementation/administration-2040/README.md), [existing protocol](../../protocols/administrative-redesign.md). Primary citations appear in the extraction.
