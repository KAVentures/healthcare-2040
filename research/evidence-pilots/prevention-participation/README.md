# Prevention participation, patient choice and durable benefit

Research increment, 3 December 2026. Refs #9, #11 and #20. Not a clinical guideline, a diabetes prevention eligibility policy, an approved digital intervention, or a recommendation about an individual's care.

This pilot examines a specific randomized trial family, NCT05056376, rather than counting its primary and secondary publications as independent replications. It separates programme referral, access, initiation, completion, independently measured outcomes and patient preference.

| Artifact | Purpose |
|---|---|
| [EVIDENCE](EVIDENCE.md) | Dated source extraction, denominator distinctions and reviewer questions |
| [extraction.json](extraction.json) | Published aggregate inputs |
| [PROTOCOL](PROTOCOL.md) | Proposed prospective comparison of accessible prevention pathways |
| [FIELD_RECORD](FIELD_RECORD.md) | Local measurement and readiness worksheet |
| [MODEL](MODEL.md) | Rounding reconstruction, missingness and fictional resource exercise |
| [model.mjs](model.mjs) | Descriptive and conditional aggregate arithmetic |
| [choice-capacity.mjs](choice-capacity.mjs) | Fictional service access model |
| [derived.json](derived.json) | Reproducible derived output |
| [test_model.mjs](test_model.mjs) | Regression tests |

From repository root:

    node research/evidence-pilots/prevention-participation/test_model.mjs
    node research/evidence-pilots/prevention-participation/cli.mjs check

The exact pure modules and adapted regression bodies passed 336,268 assertions in an isolated JavaScript runtime. No native CI was awaited. Clinical appraisal and real-world evaluation remain outstanding.

## References

[Prevention programme](../../../implementation/prevention/README.md), [public-health evaluation](../../../implementation/public-health-2040/INTERVENTION_EVALUATION.md), [source extraction](EVIDENCE.md). No patient-level data or clinical recommendations.
