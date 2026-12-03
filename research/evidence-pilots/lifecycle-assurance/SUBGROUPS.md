# Subgroup and interaction assurance

Proposed reference audit plan. Do not use demographic or clinical group membership to deny indicated care. Locally approved categories and privacy rules govern collection and analysis.

## Scope

Predefine groups relevant to clinical consequences and intended use: disease subtype, severity, prior intervention, device, language, setting, data availability, referral pattern and approved access groups. Include unknown membership explicitly. A broad diagnosis may contain subtypes with different model behavior; the pneumothorax audit is a documented example for one classifier.[^hc-e575] Choose clinically meaningful categories with clinicians and patients rather than opportunistically selecting the most favorable result.

## Sampling

Freeze the eligible frame, group definitions, reference rubric and sampling probabilities. Include ordinary and rare cases, missing output, abstention and out-of-scope boundary cases. Oversample prespecified high-consequence strata with design weights as required. Independently assess a sample of nonflagged episodes. Protect small cells in public reporting. Do not report a small subgroup as safe merely because confidence intervals are wide or the test is nonsignificant.

## Comparison

Pair incumbent and candidate on the same prediction-time snapshot; record both directions of material error and clinical consequences. Assess calibration and decision-relevant error where applicable. Standardize to a prespecified mixture while retaining actual group results. Review intersections where supported; multiplicity and sparse data require preplanned analysis. Explore newly discovered failures in a separate discovery sample and confirm them independently. Avoid repeatedly tuning the release threshold on the same audit sample.

## Decisions

If a group regresses or remains unassessed, investigate source and label quality, narrow the scope where clinically and ethically appropriate, restore fallback, and plan independent confirmation. Do not hide the group in an aggregate average. If group-specific routing could harm access, compare alternative safeguards and involve patient partners. Group gates are not permission to classify people automatically or exclude them from care.

## Review fields

Group definition and version; eligible count; sampled count; known and unknown outcomes; paired discordant counts; effect and uncertainty; severity; source/label limitations; access impact; decision and owner; confirmation sample; unresolved dissent.

## References

[^hc-e575]: Oakden-Rayner L, Dunnmon J, Carneiro G, Ré C. Hidden Stratification Causes Clinically Meaningful Failures in Machine Learning for Medical Imaging. Proc ACM Conf Health Inference Learn. 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7665161/ ; https://pubmed.ncbi.nlm.nih.gov/33196064/ [Source record E575](../../../evidence/SOURCES.md#e575).
