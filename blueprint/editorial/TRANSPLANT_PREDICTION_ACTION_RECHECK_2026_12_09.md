# From transplant risk prediction to meaningful patient decisions

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** 9 December 2026.

Targeted AI-assisted source recheck and proposed implementation design, not independent appraisal, clinical guidance or deployment authorization.

## Evidence and source access

Direct publisher HTML for PRIMA-AI (Results, Methods, Discussion, Data availability), indexed protocol records and direct Zenodo deposit metadata were checked. Direct JMIR access was challenged; the clinical registry page exposed only its interface, not historical versions. The deposit's data and code were not downloaded or run. [^hc-e710][^hc-e711][^hc-e835]

| Dimension | Reported observation | Interpretation |
|---|---|---|
| Population | 76 randomized in one German transplant center; 36 intervention, 40 control | Selected population, not all transplant patients |
| Primary endpoint | 14/36 vs 16/40 recalled a treatment-option discussion; P=1 | No superiority demonstrated; not equivalence |
| Per-protocol | 13/28 vs 11/25 | Selected follow-up population, not a second randomized trial |
| Prospective prediction | ROC AUC 0.923; PR AUC 0.644 across 76 | Discrimination, not calibration, clinical utility or treatment effect |
| Trial changes | 122 planned, 76 enrolled; 24-month observation reduced to 12 months | Authors report recruitment, funding and attrition constraints; history not independently verified |
| Attrition | 23/76: two deaths, ten graft losses, ten consent withdrawals and one loss to follow-up | Distinguish medical events and incomplete observation |
| Exposure | Model enabled from month 3; physician self-estimated use variable | No objective encounter-level fidelity estimate |
| Reproducibility | Public deposit lists data, dictionary and code, omits physician and potentially identifying text variables | Not all published analyses can necessarily be reproduced exactly |

[^hc-e710][^hc-e711][^hc-e835]

The crude randomized primary contrast from the published counts is 14/36 minus 16/40 = −1.11 percentage points. The report's null test is not a demonstration of equivalence or proof of no clinically important effect. Comparing the PP and ITT contrasts does not identify a causal effect of actual use. The reported higher-than-anticipated control conversation rate, recruitment shortfall, attrition and limited exposure matter for design of a subsequent study. Do not assume that forcing more alerts or conversations would improve health.

## Proposed service contract

Compare A: ordinary specialist follow-up; B: strengthened conventional discussion and appointment pathways; C: B plus risk prediction; D: a separately evaluated decision-support configuration combining risk, decision aids and patient preferences. Distinguish the effect of improved access and qualified counseling from the effect of the prediction. Clinical indications and treatment choices remain with authorized teams and patients under applicable local rules.

| State | Required evidence | Failure route |
|---|---|---|
| Eligibility | Valid patient, episode, scope, current clinical context | Qualified ordinary assessment |
| Prediction | Model version, time, data coverage, intended horizon, uncertainty | Abstain or route to reviewer |
| Review | Actual qualified review and clinical relevance, not merely a view | Named responsible team |
| Discussion | Accessible explanation, preferences, questions, opportunity to defer | Alternative appointment or communication support |
| Decision | Accountable clinical and patient decision, rationale and options | Resolve disagreement; no automatic treatment |
| Follow-up | Actual service receipt and unresolved obligations | Receiving owner and accessible fallback |

Evaluate the appropriateness and quality of a discussion as well as frequency. Respect patient choice about how and when to discuss future treatment; never optimize discussion counts at the expense of dignity or necessary care. The risk estimate is a prognosis, not a causal estimate of an intervention's benefit.

## Proposed evaluation

Prespecify eligible denominator, actual assignment, model exposure and clinical action separately. Use independently assessed communication quality, patient-reported experience, meaningful clinical outcomes, harms and access. Document intended follow-up, competing events, missingness and justified analysis strategies. Compare discrimination, calibration and decision utility separately. A same-center study with few outcome events cannot authorize a different population or product. Measure clinician workload and actual receiving capacity. A change to intervention timing, alert design or decision scope requires its own evaluation.

## Fictional resource illustration

Suppose 120 patients are eligible for a review in one month. If 80 are actually seen and 30 discussions are clinically appropriate, 30 conversations of 25 minutes require 12.5 clinician-hours, excluding preparation and follow-up. If only ten hours are protected, the direct conversation capacity is short by 2.5 hours. This is hypothetical scheduling, not clinical advice, a study-derived estimate or a target conversation fraction. The 40 people not seen still require an appropriate access pathway; do not infer their preferences or needs from missing contact.

## Reproducibility handoff

The publicly listed deposit is a valuable starting point, not proof of scientific validation. Independent reviewers should pin the deposit version and checksums, inspect the dictionary and code in an approved environment, reproduce only authorized analyses, document software versions and missing-variable restrictions, and distinguish exact reproduction from alternative models. Never attempt reidentification or republish participant-level data. Start with published aggregate counts and confirm endpoint definitions; compare registry and protocol versions before adjudicating deviations. If physician-adjusted analyses require omitted variables, explicitly record that restriction rather than silently claiming an equivalent reanalysis.

## Proposed acceptance exercises

1. High score without clinically relevant action: retain qualified review and document rationale.
2. Patient prefers not to discuss a future treatment today: respect the choice and maintain access.
3. Score based on stale or corrected information: mark invalid and preserve version history.
4. Model unavailable: maintain ordinary follow-up.
5. High prediction performance but no communication improvement: report both, revise or retire the configuration.
6. Low reported use: distinguish self-report from logged exposure; investigate barriers without coercion.
7. Medical event interrupts observation: preserve competing-event and missingness distinctions.
8. Insufficient receiving capacity: resource an alternative before expansion.
9. Public analysis lacks a physician covariate: record exact reproducibility limitations.
10. Different site or model version: reassess scope and local validity before reliance.

No tests involving patients have been performed. Independent clinical, trial-methods, patient-experience and technical reviewers remain necessary.

## References

[^hc-e710]: Osmanodja B, Spencker JJ, Ömeroğlu ÖE, et al. Randomized trial of electronic health record implemented AI risk prediction in kidney transplant care. npj Digit Med. 2026;9:373. https://doi.org/10.1038/s41746-026-02757-5 ; https://pubmed.ncbi.nlm.nih.gov/42135463/ [Source record E710](../../evidence/SOURCES.md#e710).

[^hc-e711]: Osmanodja B, Sassi Z, Eickmann S, et al. Investigating the Impact of AI on Shared Decision-Making in Post-Kidney Transplant Care (PRIMA-AI): Protocol for a Randomized Controlled Trial. JMIR Res Protoc. 2024;13:e54857. https://doi.org/10.2196/54857 ; https://pubmed.ncbi.nlm.nih.gov/38557315/ [Source record E711](../../evidence/SOURCES.md#e711).

[^hc-e835]: Osmanodja B. PRIMA-AI Data Repository. Zenodo, version 1.0, 2026. https://doi.org/10.5281/zenodo.17916527 ; https://zenodo.org/records/17916527 [Source record E835](../../evidence/SOURCES.md#e835).
