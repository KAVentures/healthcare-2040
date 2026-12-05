# Proposed prospective evaluation of completion uncertainty and verification

Status: unapproved, unregistered research proposal. No patient enrollment or real intervention.

## Questions

1. How often do missing or contradictory completion records correspond to performed versus unperformed obligations, when checked independently?
2. Which candidate recovery plans rely on treating unknown as incomplete?
3. Can independently validated verification reduce unresolved uncertainty and improve completed care without unnecessary repeat work or delay?
4. Does any benefit survive missing or incorrect readings, common-source errors, verification costs and resource changes?
5. Are effects consistent across services and relevant patient groups, including those with incomplete access to records?

The historical ambulatory review motivates the first questions and explicitly cautions about documentation-based ascertainment.[^hc-e633] The missing-data report motivates a prespecified evaluation design that limits missing outcomes and makes analysis assumptions explicit.[^hc-e634] Neither supplies parameters or real-world effect sizes for this project.

## Population and denominator

Define a local decision episode and a stable eligible obligation roster before examining outcomes. Use the actual clinical indication and local eligibility, not the artificial masks. Preserve cancelled, revised, expired, unknown and transferred obligations with accountable owners and reasons. Distinguish repeated medically indicated work from unintended repeat performance of the same obligation.

Do not count multiple records of one event as multiple completed obligations. Establish linkage accuracy and independent outcome ascertainment. Episodes sharing a record source, patient, clinician, service or fault are not necessarily independent.

## Comparators and timing

Compare conventional reconciliation, candidate evidence-aware decision support, and separately evaluated verification mechanisms in retrospective time-pinned replay and prospective silent observation. Include non-AI improvements and ordinary-care alternatives. Retain the intentionally naive policy only as an offline diagnostic, never as an exposed clinical arm.

Freeze version, available evidence, timing, uncertainty assumptions and eligibility at the decision boundary. Record first and second verification requests, results, errors, time-to-result and costs. Preserve the observed history and independent retrospective truth separately to avoid future-information leakage.

## Endpoints

Primary operational research endpoints: independently verified unique completion, and fraction of eligible obligations with an explicit, independently reviewed resolution or unresolved status at cutoff. Report unintended duplicate execution separately from clinically indicated repeated care. Secondary outcomes include missed or delayed needed care, actual verification burden, ordinary-care displacement, patient experience, harms, costs, and relevant subgroup outcomes.

Treat unknown outcomes as unknown. Report denominators, missingness and sensitivity to the ascertainment mechanism. A toy robust weighted-throughput objective is not an actual clinical endpoint or allocation priority.

## Evaluation sequence and analysis

First validate record identity, source reliability, timing, provenance and linkage under local governance. Then run retrospective replay followed by version-pinned prospective silent evaluation. Include erased readings, contradictory readings, common-source failures, unavailable second verification, capacity change and expired eligibility. The expanded-fault scenario is a stress support, not an estimate of probability.

Obtain appropriate local clinical, legal, privacy, security, workforce, procurement, ethics and statistical review. Any actual workflow change requires separate authorization, stop authority, conventional escalation and independent monitoring.

Use matched episodes with prespecified estimands, account for relevant clustering, and report absolute counts and appropriate uncertainty. Assess false closure, unnecessary repetition and delay as separate outcomes. Distinguish documentation changes from actual care and outcome improvements. No sample size or clinical threshold is provided because baseline rates, dependence, precision and safety considerations must be established locally.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Existing registered mathematical-methods reference.
[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Existing registered mathematical-methods reference.
[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. Journal of General Internal Medicine. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Publisher Methods, Results and Discussion checked 2026-12-05; historical US ambulatory evidence, not a current rate or AI effect estimate.
[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: The National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../../evidence/SOURCES.md#e634). Publisher summary and bibliographic record checked 2026-12-05; trial-methodology background only.

Independent critical appraisal of these references and independent validation of the project models remain pending. No source establishes the artificial parameters or clinical deployment safety.
