# Arithmetic and interpretation

Run from the repository root:

    node research/evidence-pilots/endpoint-transfer/test_model.mjs

The structured [extraction](extraction.json) and [derived record](derived.json) preserve source-reported estimates and separately calculated descriptive quantities. No pooling, inferred patient-level data, reconstructed adjusted model or actual clinical decision is produced.

The oncology abstract and main Results pairs give arithmetic differences of 5.4 and 4.6 percentage points respectively. Both are retained. The reported mean chart review time difference is -0.4 minutes; no demonstrated time superiority. Mean chart-element accuracy is not a binary proportion of eligible patients.

LINK-HF2 reports 176 randomized and 171 analyzed, with five intervention-arm withdrawals before discharge. A conditional binary exercise retains all assigned participants and assumes the reported analyzed hospitalization labels are correctly classified for a common outcome window. If every excluded person is unknown, the intervention-minus-control crude proportion difference lies between -3.39 and +2.50 percentage points. This is not a reconstruction of censoring, survival analysis, a confidence interval, or an estimate of actual outcomes for withdrawn participants. Even the analyzed crude proportion difference (-2.43 points) is not the reported HR. The 108 communicated notifications represent 52.43% of 206 generated intervention notifications. Documented successful contact occurred for 92/108 communicated notifications (85.19%) or 92/206 generated notifications (44.66%); protocol-suppressed notifications are not defined as failed contacts. No appropriateness or completion inference follows.

TIM-HF2 has 194 original full-analysis participants who did not enter the extension; these are not automatically missing extension outcomes or losses to follow-up (death or other intercurrent events may matter). The weighted percentage-of-days contrasts are not patient risks. Retain the source's reported ratio rather than inferring it from weighted rounded percentages.

Outreach differences are 8.4 and 9.2 percentage points at three and six months; no counts inferred from the 1:1 allocation because exact endpoint denominators were not inspected.

The invented sensitivity grid varies equal assigned group sizes (20, 40, 80), observed positive fractions (0.2, 0.4, 0.6) and missing fractions (0, 0.1, 0.2) independently across arms. Counts are rounded by JavaScript's Math.round. The logical range for a whole cohort with Y known positives and F known negatives is [Y/N, (N-F)/N]. Differences use opposite marginal extrema. Across 243 hypothetical contexts, 71 strictly favor the first arm, 71 strictly favor the second, and 101 permit zero. These numbers reflect the selected grid, not probabilities, estimates of trial missingness, or clinical effect. Reference labels and cohort membership must be independently established.

## References

[Source extraction](EVIDENCE.md), [protocol](PROTOCOL.md), [arithmetic](model.mjs), [regression checks](test_model.mjs).
