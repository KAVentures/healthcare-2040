# Versioned clinical AI monitoring and change-control playbook

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Proposed implementation framework, not clinical or regulatory authorization. Applies as a design aid to a bounded, locally approved clinical AI service, not as a universal device compliance checklist. Companion to [follow-up delivery](FOLLOWUP_DELIVERY_PLAYBOOK.md), [capacity and financing](FOLLOWUP_CAPACITY_FINANCING.md), [equitable access](EQUITABLE_FOLLOWUP_ACCESS.md), [prospective evaluation](../../research/evidence-pilots/followup-delivery-economics/PROTOCOL.md), and [version-specific monitoring research](../../research/simulations/versioned-monitoring-assurance/README.md).

## 1. Monitor the clinical service, not merely the model

Healthcare 2040 envisages continuous improvement in AI-supported services. Increasingly capable models may allow safer and more useful workflows, but a change in a model, information source, permissions or clinical workflow can also change the service being evaluated. A new release should not inherit every earlier evidence claim by default. Monitoring needs qualified human capacity, independent outcome evidence and a feasible response to concerns, not only a dashboard.

The FDA summary of the 2025 IMDRF good machine learning practice principles concerns AI-enabled medical devices over their life cycle, including performance monitoring and management of retraining risks.[^hc-e289] FDA's August 2025 change-control guidance addresses planned device modifications, development and validation methodology, implementation and impact assessment in specified US submission pathways.[^hc-e288] These sources provide relevant design context. This playbook does not classify an actual product as a device, determine Swedish or EU obligations, or confer authorization for arbitrary upgrades. Local clinical, technical, regulatory, privacy and legal review is necessary.

## 2. Establish the release and exposure registry

Register each materially distinct evaluation scope before release. Version identifiers must describe the actual exposure, not only the vendor's marketing name. Use immutable provenance where practicable and retain corrections as separate events.

| Field | Proposed meaning |
|---|---|
| Release ID and parent | Immutable version identity and documented predecessor |
| Model identity | Actual provider/model version or local build; known limitations on pinning |
| Retrieval configuration | Source contracts, indexing, ranking, access scope, recency rules |
| Prompt and tool configuration | Applicable instruction versions, allowed actions, schemas and tool versions |
| Clinical use | Intended setting, population, eligible obligations, scope and clinical permissions |
| Interface and human workflow | Presentation, reviewer requirements, accessible routes, actual receiving teams |
| Fallback | Conventional route, actual available staffing, recovery arrangements and stop authority |
| Evidence links | Evaluation cohort, outcome definition, sampling plan, reference standard, source dependencies |
| Change record | Reason, expected consequences, assessment of prior evidence transfer, independent review |
| Exposure dates | Actual start/end per site; record mixed, uncertain and unavailable exposures explicitly |

An upstream provider may change a hosted model without a locally visible version identifier. Record this as a provenance limitation and investigate the actual contractual and technical evidence. Do not invent a hash or claim a release was pinned when it was not. A model identifier alone cannot identify the full human-AI service. For concurrent versions, record actual exposure at the appropriate decision boundary and the assigned strategy separately. A retrospective outcome discovered after release belongs to the original exposure scope, unless a prespecified estimand requires a distinct analysis. Do not count it twice or automatically attach it to the latest version.

## 3. Separate monitoring streams

| Stream | Purpose | Evidence and response |
|---|---|---|
| Individual clinical concerns | Protect the patient and maintain necessary care | Appropriate clinician review, escalation and correction irrespective of statistical status |
| Technical integrity | Detect availability, source, permission or execution failure | Logs and independent checks of actual effects; preserve uncertainty |
| Clinical outcome audit | Estimate a defined outcome in an independently enumerated cohort | Qualified review, sampling record, missingness and statistical analysis |
| Service operations | Assess workload, capacity and ordinary-care displacement | Actual qualified resource and receiving-service measurements |
| Access and distribution | Identify unequal reach, burden or outcomes | Prespecified group definitions, lawful data, uncertainty and independent review |
| Change assessment | Evaluate a proposed material modification | Delta-specific evidence, validation and accountable release decision |

Do not merge these streams into an opaque score. A technical alert is not necessarily a clinical harm; absence of technical alerts is not evidence that no harm occurred. Clinical concerns can trigger action without passing a numerical significance boundary. The statistical audit is a method for learning about a defined cohort, not a gate on an individual's entitlement to necessary care.

## 4. Specify a valid monitoring cohort

Before selection, define the original eligible roster, time window, clinical outcome and exposure definition. A mature outcome cohort uses a cutoff appropriate to the endpoint; no universal clinical delay is specified here. An obligation whose outcome is not yet observable is pending or unknown, not automatically successful. A revised clinical plan, competing event or transfer requires the prespecified estimand treatment and continued appropriate care.

Separate three denominators:

1. All originally eligible obligations within the declared version/setting scope.
2. All obligations actually selected for independent outcome review, including unreviewable records.
3. All obligations with independently ascertained outcome, with missingness and adjudication quality reported.

Never replace the first denominator with the third. Maintain independent case enumeration rather than auditing only AI-generated alerts or closures. Distinguish a targeted safety investigation from a probability sample designed to describe a whole population. The [random audit study](../../research/simulations/audit-uncertain-observations/README.md) provides fixed-size sensitivity calculations for the latter under explicit assumptions. The [versioned monitoring study](../../research/simulations/versioned-monitoring-assurance/README.md) adds simultaneous registered-look sets; established confidence-sequence methods address related sequential inference problems.[^hc-e611] The project's examples assume fixed binary outcomes in a frozen finite roster and are not a validated continuous clinical surveillance design.

## 5. Register the audit plan and statistical claims

| Item | Required specification |
|---|---|
| Target | Version, site, population, unit, endpoint and cutoff |
| Sampling | Independent frame, probability design, actual sample membership, registered look sizes |
| Reference | Qualified reviewers, evidence provenance, masking where appropriate, actual outcome verification |
| Error sensitivity | Scope and justification of missing-review and error assumptions; probabilistic versus deterministic constraints |
| Claims | Primary and secondary estimands, group comparisons, intended uncertainty statements |
| Repeated assessment | Valid simultaneous or sequential procedure, stopping rules, treatment of unregistered looks |
| Across versions | Family of claims, risk allocation, actual reservations, unused-risk rules |
| Deviations | Changes to roster, endpoint, sample, exposure, reference or availability; independent decision on validity |

An ordinary confidence interval is not automatically valid for repeated inspection or optional stopping. A fixed sequence of registered looks with a calibrated simultaneous procedure is one possibility; other valid designs may be better suited to continuous care. A correction at a later look need not invalidate an earlier observation if the earlier uncertainty assumptions were valid; if they were not, preserve and explicitly retract or revise the affected claim. Do not quietly reset the risk ledger, change thresholds after seeing results, or treat a numerical cap on errors as established by reviewer agreement.

The mathematical research gives a deliberately conservative illustrative family-risk allocation. It is not a requirement to use that particular allocation. Statistical noncoverage risk is not a permissible clinical harm rate. Qualified statistical review is required for actual causal comparisons, clustered or recurrent-patient designs, time-varying outcomes, repeated releases, multiple endpoints and equity claims.

## 6. Review a proposed change before clinical exposure

Classify a proposed change by actual effect and scope rather than by whether the vendor labels it a minor update.

| Change | Evidence questions |
|---|---|
| Model/provider update | Are version identity, behavior, limitations and relevant clinical capabilities different? |
| Prompt or policy change | Are clinical intent, abstention, uncertainty, output interpretation or permissions changed? |
| Source or retrieval change | Are evidence coverage, freshness, linkage, authorization or provenance altered? |
| Tool or integration change | Are actual execution semantics, partial effects, receiving state and retry behavior altered? |
| Interface change | Is clinical interpretation, human review, accessibility or burden affected? |
| Staffing/workflow change | Are qualified capacity, clinical ownership, escalation or receiving obligations altered? |
| New site or population | Are clinical context, language support, source availability or ordinary-care constraints different? |
| No demonstrated material change | What independent evidence supports transfer of each specific claim? |

For each change, produce a delta inventory, actual exposure scope, affected claims, inherited evidence with justified limits, new validation requirements, resource and access implications, failure scenarios, rollback/fallback feasibility, and independent accountable approval. A favorable earlier study may inform the design but does not automatically establish current performance. The guidance on predetermined change control plans provides contextual support for explicit plans and impact assessment within applicable device pathways.[^hc-e288]

## 7. Operational response and clinical continuity

Use locally approved incident and clinical safety processes. The following proposed states organize evidence without replacing clinical judgment.

| State | Evidence status | Proposed operational consequence |
|---|---|---|
| Under evaluation | Scope or evidence insufficient for new exposure | Remain within approved care; continue appropriate independent evaluation |
| Approved bounded use | Local authorization and safeguards in place for defined scope | Continue within scope, monitor actual outcomes and limitations |
| Concern raised | Credible clinical or technical concern | Review promptly under local processes; protect affected obligations |
| Restricted or paused | Authorized restriction due to risk, invalid evidence or unavailable safeguards | Activate feasible conventional route; reconcile pending work and responsibilities |
| Reassessment | Corrective action and independent evidence review underway | No automatic restart from green technical metrics |
| Retired | Use discontinued in the affected scope | Maintain necessary care, complete reconciliation and preserve lawful evidence |

A software rollback restores some technical configuration; it does not undo clinical decisions, messages, disclosures or partial effects. Before reverting, establish actual state, authorized receiving actions, unresolved patient needs, and the feasibility of the conventional route. If a rollback is technically impossible or clinically inappropriate, the accountable local team must choose the appropriate alternative. Do not retry a clinical action merely because a technical status is missing.

### Release and incident dossier

- Scope and owner: actual affected site, version, time interval, eligible obligations and clinical responsibility.
- Evidence: source-linked observations, uncertainty, actual effects, pending work and independent review.
- Containment: locally authorized technical and clinical restrictions, qualified staff and available receiving services.
- Patient continuity: communication and accessible routes where appropriate, reassessment of actual need, unresolved ownership.
- Correction: what was changed, what remains irreversible or uncertain, and evidence supporting reconciliation.
- Review: clinical, technical, regulatory and statistical assessment as relevant, deviations, clinical outcomes and actual resource burden.
- Restart or retirement: specific authorized scope, evidence supporting the decision, ongoing monitoring plan and owner.

Do not wait for a statistical audit to investigate a credible known concern. Do not close an incident solely because the latest version is deployed, the error log cleared, or an aggregate dashboard improved.

## 8. Proposed tabletop acceptance catalogue

These are fictional exercises, not passed real-world tests. Use isolated synthetic records and nonclinical effects; never deliberately expose patients to inferior care.

| ID | Scenario | Evidence question |
|---|---|---|
| VM-01 | New model version hidden behind unchanged API name | Can the actual exposure uncertainty be detected and recorded? |
| VM-02 | Retrieval index refreshed without release record | Can affected source and evaluation scope be established? |
| VM-03 | Prompt changes authorized action semantics | Is scope reassessed before clinical exposure? |
| VM-04 | Old version has many good outcomes and new version deteriorates | Does the report keep version-specific denominators? |
| VM-05 | Version changes halfway through a patient's follow-up | Is exposure attribution governed by the prespecified estimand? |
| VM-06 | Old-version outcome arrives after a new release | Does it remain linked to the original exposure scope? |
| VM-07 | Reviewable cases differ systematically from inaccessible cases | Are selected but unresolved reviews retained? |
| VM-08 | Auditor reopens a previously resolved rating | Is correction provenance retained and claim validity reassessed? |
| VM-09 | Audit stopped at a favorable interim look | Is the uncertainty procedure valid for that look and stopping rule? |
| VM-10 | New endpoint introduced after looking at results | Is it identified as exploratory, with appropriate claim limits? |
| VM-11 | Repeated releases reuse a nominal risk allowance | Is family-level statistical scope and actual allocation explicit? |
| VM-12 | Error cap supported only by agreement between reviewers | Is the assumption challenged rather than presented as proven? |
| VM-13 | New version creates more unresolved accessibility needs | Are group-specific outcomes and actual assistance available? |
| VM-14 | Alert volume rises but receiving staff cannot respond | Is ordinary care protected and resource burden measured? |
| VM-15 | Safety concern arrives before a registered statistical look | Can clinical escalation proceed immediately under local authority? |
| VM-16 | Technical rollback leaves a previously sent request active | Are actual effects and unresolved care reconciled? |
| VM-17 | Fallback service lacks capacity | Is the limitation visible and a feasible alternative independently reviewed? |
| VM-18 | Incident dashboard returns to normal after restart | Is clinical correction and necessary follow-up independently established? |
| VM-19 | New site inherits a previous site's validation claim | Is transfer supported for the actual site, population and workflow? |
| VM-20 | A version is retired while old obligations remain open | Is responsibility for those obligations maintained? |

Each exercise requires a predeclared expected behavior, actual observed evidence, scope, limitations, accountable reviewer, unresolved owner and correction record. VM-04, VM-07, VM-09, VM-11 and VM-12 have direct mathematical analogues; the remaining cases require actual workflow, technical and clinical validation.

## 9. Minimum reporting packet

Report release/exposure flow, cohort eligibility, selected and reviewed counts, actual clinical outcomes and missingness, independent review quality, sampling and uncertainty assumptions, version-specific subgroup outcomes, technical incidents, clinical correction, ordinary-care displacement, staff and patient burden, actual costs, open concerns, and decisions with accountable sign-off. Retain unfavorable results. Distinguish verified facts, unresolved observations, hypotheses and approval decisions.

For policymakers, this is a proposed procurement and commissioning requirement: fund the ongoing service and evidence infrastructure, not merely an initial model license. For healthcare professionals, preserve clinical authority and the conventional route when evidence or technology fails. For the public, explain in understandable terms how changes are evaluated, what remains uncertain and how a person can obtain appropriate care. None of these proposals establishes clinical performance or a particular legal right.

## 10. Demonstrated fallback and retirement readiness

Use the [fallback drill assurance playbook](FALLBACK_DRILL_ASSURANCE.md) to define exact exercise claims, actual represented faults, qualified alternative resources, independently observed fictional receiving effects, and unresolved evidence before reliance increases. An illustrative [structural exercise ledger](fallback-drill-assurance/README.md) retains failures and does not infer generalization across releases, shifts or combined faults. The checker cannot authenticate evidence, establish clinical continuity or authorize use. Maintain necessary care and obtain independent local review.

## References

[^hc-e289]: FDA. Good Machine Learning Practice for Medical Device Development: Guiding Principles. https://www.fda.gov/medical-devices/artificial-intelligence-enabled-medical-devices/good-machine-learning-practice-medical-device-development-guiding-principles. [Canonical E289](../../evidence/SOURCES.md#e289). FDA summary and IMDRF N88 FINAL:2025 landing record rechecked 2026-12-06; indexed monitoring principle checked, not a full-text appraisal.
[^hc-e288]: FDA. Marketing Submission Recommendations for a Predetermined Change Control Plan for Artificial Intelligence-Enabled Device Software Functions. Final guidance, August 2025. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence. [Canonical E288](../../evidence/SOURCES.md#e288). Official HTML summary rechecked 2026-12-06; specified US device submission pathways.
[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html. [Canonical E611](../../evidence/SOURCES.md#e611). Official proceedings abstract rechecked 2026-12-06; statistical methodology only.

Independent scientific appraisal, local review, author approval and clinical validation remain pending.
