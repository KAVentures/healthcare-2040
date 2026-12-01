# Autonomy, safety and accountability

This is a proposed design framework, not a new regulatory classification or authorization. Existing clinical automation taxonomies and emerging autonomy-gradient work should be credited and compared before any novelty claim.

| Level | Permitted action in a locally authorized scope | Example |
|---|---|---|
| A0 | Retrieve or summarize | Retrieve source-linked guideline text |
| A1 | Suggest, no execution | Draft possible options for clinician consideration |
| A2 | Prepare executable action; authorized person explicitly approves | Draft referral or order |
| A3 | Execute bounded, validated actions with monitoring and escalation | Approved administrative appointment reminder |
| A4 | Manage a validated bounded multi-step workflow | Selected follow-up coordination with exceptions, if locally justified |
| A5 | Broad clinical delegation | Research target, not a blanket deployment recommendation |

The same model may operate at different levels for different tasks. Scope includes patient population, contraindications, permitted data, action, reversibility, consequence, time horizon, and maximum authority. Risk is assessed separately from autonomy. A low-risk autonomous administrative action may require less evidence than a high-risk non-autonomous suggestion.

## Promotion checklist

- Define comparator including real-world errors and delays; assess uncertainty and severity-weighted harm.
- Demonstrate prospective performance and generalizability for the intended action and population with adequate sample size and subgroup analysis.
- Test missing, conflicting, stale and adversarial inputs; distribution shift; correlated failures; tool misuse; escalation; downtime and recovery.
- Validate the *whole human–AI workflow*, including whether humans can recognize failure and whether they have capacity and authority to intervene.
- Set action permissions and independent checks where feasible, audit trails, data minimization, version pinning, change control, and incident reporting.
- Establish legal authority, accountable owners, patient communication and accessible routes to human care; validate fallback and rollback.
- Evaluate actual patient/system outcomes, cost, workload and unequal effects after deployment. Retest after material model or workflow changes.

## Stop and rollback

Predefine conditions: material increase in severe harm, missed critical escalation, unacceptable subgroup performance, silent drift, compromised data or authorization, unrecoverable action, inability to monitor, or failure of human fallback. Contain affected workflow, preserve evidence, notify responsible parties as required, provide continuity of care, investigate, and revalidate before reinstatement.

## Safety catching up: testable, not guaranteed

Track capability and residual harm on fixed and refreshed tasks, after controls, alongside real clinical baselines. Technical progress can justify faster experiments and eventually less routine review where evidence supports it. Safety is a property of a deployed system, not simply the model. Compare constrained tool use, retrieval, independent monitors, selective escalation and ordinary human review in representative tests; check common-mode failure. No assumption that all failures disappear soon or that broad autonomy is inevitably unsafe forever.

Regulatory and policy anchors: [WHO LMM guidance](https://www.who.int/publications/i/item/9789240084759), [FDA lifecycle draft guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/artificial-intelligence-enabled-device-software-functions-lifecycle-management-and-marketing). Check current local legal requirements separately. [^hc-e011][^hc-e025]


## Editorial terminology clarification

The A levels describe action scope, not the L-level organizational arrangements in the autonomy transition programme. See the [crosswalk](../blueprint/editorial/AUTONOMY_TERMINOLOGY.md). Neither scheme establishes risk, readiness or legal authorization.


## Comparative safety frontier extension

The [longitudinal safety programme](../implementation/safety-frontier/README.md) compares actual care and specific AI configurations, conditional verification errors, all-case outcomes and exception capacity. Review 21 registers recent benchmark evidence and human–AI meta-analysis, alongside historical diagnostic harm estimates. Do not compare benchmark error rates with observed clinical harms. No synthetic target or date authorizes promotion.

## Clinical authority and professional responsibility

The [responsibility 2040 programme](../implementation/responsibility-2040/README.md) distinguishes statutory, product, service, actor, patient-specific and operational conditions. The [synthetic scope audit](../implementation/responsibility-2040/scope-audit/README.md) tests exact declared contexts and current records only. Neither defines legal authorization, clinical eligibility or production controls. The A and L taxonomies remain unchanged.

## References

Registered source identities and existing supplemental locators are reproduced from the project records. No new independent appraisal or complete uncited-prose audit is implied. Local references are provisional remediation items; exact identity and claim support must be checked before release.

[^hc-e011]: WHO. Ethics and governance of artificial intelligence for health: guidance on large multi-modal models. https://www.who.int/publications/i/item/9789240084759 [Source record E011](../evidence/SOURCES.md#e011).

[^hc-e025]: FDA. Artificial Intelligence-Enabled Device Software Functions: Lifecycle Management and Marketing Submission Recommendations (draft guidance, January 2025). https://www.fda.gov/regulatory-information/search-fda-guidance-documents/artificial-intelligence-enabled-device-software-functions-lifecycle-management-and-marketing [Source record E025](../evidence/SOURCES.md#e025).
