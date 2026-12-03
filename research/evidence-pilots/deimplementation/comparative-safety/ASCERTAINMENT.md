# Independent ascertainment of harm and missed necessary care

Proposed field specification. The central denominator is the frozen assigned roster, not the number of alerts or responses.

## Data flow

1. Generate an eligible episode roster from approved independent sources before observing tool flags.
2. Preserve assignment, eligibility, exclusions and duplicate resolution with reason and version.
3. Link outcome evidence with timestamps, provenance and version. Retain contradictory records.
4. Adjudicate outcomes using an approved clinical rubric independent of the evaluated tool.
5. Freeze a dated analysis extract; log late evidence and corrections separately.
6. Reconcile outcomes, including external care and people who are harder to contact.

Harms reporting guidance calls for explicit assessment methods and analysis denominators.[^hc-e544] This proposed workflow does not claim that the listed measures are sufficient.

## Endpoint categories

| Code | Interpretation | Statistical status |
|---|---|---|
| confirmed_event | Independent evidence meets endpoint definition | H |
| confirmed_no_event | Complete adjudication supports no event within window | O−H |
| insufficient | Insufficient or inaccessible data | M |
| contradictory | Conflicting evidence awaiting adjudication | M |
| not_mature | Prespecified follow-up has not elapsed | M in fixed assigned roster until resolved |
| withdrawn | Follow-up unavailable under applicable rules | M unless valid evidence otherwise available |

Do not infer a negative outcome from silence, a closed ticket, an unsigned note, absence of an alert, or lack of a local record.

## Verification sampling

Independently sample flagged and unflagged opportunities with documented inclusion probabilities, preserving sampling strata. Reviewers should not rely on the same model being evaluated. Record reviewer disagreement, missing context, adjudication changes and reasons.

The simple logical bounds require that H and O represent accurately adjudicated counts in the full roster. When only a sample is reviewed, do not insert weighted fractional counts into the binomial routine as if they were integer Bernoulli observations. A design-aware estimator and uncertainty analysis are required. If adjudication accuracy is uncertain, derive a separate misclassification sensitivity analysis.

## Equity and accessibility

Predeclare meaningful access groups with patient partners. Preserve denominator, missingness and outcome maturity for each. Ensure an accessible human reconsideration route, including non-digital alternatives where appropriate. Small-group privacy suppression for publication must not erase internal safety review.

## Corrections

Never overwrite an earlier analysis silently. Recompute from the corrected version, identify impacted claims and notify decision owners. Maintain previous results and explanation. No real patient records belong in the repository.

## References

[^hc-e544]: CONSORT Harms 2022 statement, explanation, and elaboration: updated guideline for the reporting of harms in randomised trials. BMJ. 2023;381:e073725. https://doi.org/10.1136/bmj-2022-073725 [E544](../../../../evidence/SOURCES.md#e544).
