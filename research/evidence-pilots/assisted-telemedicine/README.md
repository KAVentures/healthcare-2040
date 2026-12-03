# Assisted telemedicine: from contact volume to appropriate completed care

Research increment, 3 December 2026. Refs HC2040-09, HC2040-11, HC2040-13, HC2040-16, HC2040-17, HC2040-24. Not a clinical guideline or approved deployment.

This package connects the India and rural field-study proposals to published operational evidence. Three separate source types are retained: national aggregate utilization (E508), a nonrandomized rural service bundle (E509), and a viewpoint on national referral quality (E510). An official 2026 cumulative activity milestone (E507) is not an outcome study.

| Deliverable | Purpose |
|---|---|
| [SOURCE_CHECK](SOURCE_CHECK.md) | Dated retrieval and access limitations |
| [EXTRACTION](EXTRACTION.md) | Published denominators, design, outcomes and discrepancies |
| [extraction.json](extraction.json) | Machine-readable historical aggregate extraction |
| [PROTOCOL](PROTOCOL.md) | Prospective source-cohort and comparison design |
| [FIELD_RECORD](FIELD_RECORD.md) | Local measurement and gate worksheet |
| [MODEL](MODEL.md) | Reproducible descriptive arithmetic and conditional bounds |
| [model.mjs](model.mjs) | Pure arithmetic, not clinical or operational decision software |
| [test_model.mjs](test_model.mjs) | Regression tests |

Verification: 103,963 adapted arithmetic assertions passed; the committed aggregate derived record matched. The historical 36-region table reconciles; the five-state prose/table discrepancy remains flagged. No observed patient benefit, causal AI effect, local staffing or budget, current service authority or independent appraisal is established. The comparison between rural arms cannot be interpreted as a randomized patient-level contrast. National utilization cannot supply an eligible-needs denominator.

## References

[India field pilot](../../../systems/field-pilots/INDIA.md), [rural service archetypes](../../../systems/field-pilots/RURAL.md), [source check](SOURCE_CHECK.md). Primary citations appear in the evidence extraction.
