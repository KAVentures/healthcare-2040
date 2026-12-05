# Prospective evaluation of regional signal consistency and admission

Status: proposed research protocol, not approved, preregistered or deployed.

## Questions

1. Does a common coordination signal actually arrive consistently and before decisions at all participating services?
2. Which frozen policies depend on synchronous delivery, and which remain feasible under independently observed discordance, missingness or delay?
3. Can a separately verified full-network admission mechanism improve feasible service decisions without displacing ordinary care?
4. Which obligations remain unresolved following declined proposals, stale verification, cancellation or capacity loss?
5. Does any operational improvement persist for patient-level outcomes and relevant protected populations?

## Unit and comparisons

Define a decision episode with a stable service boundary, accountable resource owners, eligible obligation roster, decision timestamp, actual capacity record and outcome window. Compare existing conventional coordination, verified common-signal planning, locally discordance-robust planning, and a separately verified admission architecture. Include non-AI improvements and ordinary-care alternatives. Do not expose patients to deliberately infeasible or unapproved policies.

Keep the denominator intact when messages fail, when receiving services decline, when obligations are cancelled or revised, and when outcome evidence is missing. Do not treat repeated observations from the same outage, site or capacity owner as independent without a justified analysis.

## Time-pinned measurement

For each signal, record creation, receipt, visible content, version, expiry, site, actual decision time and independently verified outage status. Distinguish shared generation from verified consistent delivery. Keep missing and conflicting signals as explicit observations. Freeze compatibility assumptions before analysis and retain an expanded-support sensitivity.

Record current qualified resource availability by dimension, interval and owner, all concurrent commitments and ordinary-care protections. Distinguish preparation, proposed actions, admitted actions, rejected proposals, confirmed receiving capacity, actual execution and independently verified completion. Record the time between verification and execution, changes to capacity, and recovery obligations.

## Endpoints

Primary research endpoint: fraction of frozen candidate policies satisfying all independently verified eligibility and whole-network capacity gates on the declared episode support. Report each reason for failure, with an explicit category for unknown or unverifiable data. Secondary research outcomes include independently confirmed completed care, delays, unresolved obligations, actual receiving-service availability, ordinary-care displacement, patient experience, workload by role, costs, harms and missing outcomes.

The synthetic loss, gate and reserve values are not real clinical thresholds, outcome measures or authorization criteria. An independent clinical/statistical review must establish the actual endpoints, precision, subgroup analysis, dependence and sample size before any field study.

## Evaluation sequence

Conduct retrospective replay with no future-information leakage and prospective silent observation. Freeze policy and channel versions. Exercise simultaneous resource shortages, discordant and stale signals, expanded fault support, common dependency failures, unavailable fallback, and capacity change after verification. Preserve frozen-policy results separately from reoptimized alternatives.

Obtain appropriate local clinical, legal, privacy, information-security, workforce, procurement, ethics and statistical review. Only a separate authorized evaluation may change real workflows. Retain conventional escalation and stop authority; a rejected modeled proposal must not become an instruction to delay necessary care.

## Analysis and transparency

Use matched episodes and prespecified denominators, report absolute counts and appropriate uncertainty, account for clustering by service and resource owner, and retain negative findings. Assess effects on patient-level and relevant subgroup outcomes rather than infer fairness from worst-site synthetic regret. Document every support restriction, data limitation, unresolved obligation and implementation revision. Report channel and admission overhead separately.

The methodological sources are for robust optimization background, not clinical effect evidence.[^hc-e578][^hc-e630][^hc-e631]

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578).
[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630).
[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [Canonical E631](../../../evidence/SOURCES.md#e631).

Publisher-indexed bibliographic records rechecked 2026-12-05; no independent critical appraisal. These are mathematical background, not clinical evidence or estimates of the fictional model parameters.
