# Supplier exit, portability and clinical continuity

**Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance.** 6 December 2026. Proposed procurement and implementation companion, not legal advice, clinical protocol, actual product certification or authority to migrate patient data. Independent appraisal and local approval remain pending.

## 1. Decision and evidence boundary

A health system should be able to adopt a demonstrably better model without replacing its whole clinical service, and retire an unsafe or unaffordable supplier without abandoning patients. This is a proposed design objective, not a finding that modular procurement always reduces costs. Compare continued use, alternative supplier, local deployment, conventional service and postponement. Include the option of retaining stable software when switching costs exceed benefits.

FHIR R4 provides a resource for declaring version-specific capabilities and a resource for representing conceptual mappings; neither proves that a recipient can interpret a particular clinical record correctly.[^hc-e377][^hc-e382] The EU European Health Data Space Regulation contains provisions for personal data portability and harmonized EHR components. Its scope is not identical to an AI supplier exit contract; phased application, actor classification and implementing specifications need jurisdiction-specific review.[^hc-e381] A mixed-methods historical EHR downtime study found testing delays and inconsistent paper records. Its incomplete records limit inference about end-to-end communication and patient harm; it is not an AI migration trial.[^hc-e515]

## 2. Establish independent ownership before purchase

| Asset or function | Accountable role | Required handover evidence |
|---|---|---|
| Clinical record and corrections | Records custodian | Authorized export, version lineage, correction chain, retention and retrieval tests |
| Open care obligations | Clinical service lead | Stable obligation identifiers, due dates, owners, escalation state, independently reconciled completion |
| Interfaces and mappings | Integration lead | Versioned profile, mapping direction and limitations, units, terminology, test fixtures |
| Access and privacy | Security and privacy leads | Role/permission mappings, revocation plan, lawful transfer scope, retention schedule and exception inventory |
| Clinical behavior | Clinical safety lead | Intended use, exclusions, approved model/tool versions, limits, evaluation evidence and fallback |
| Audit and incident history | Safety and audit leads | Readable provenance, incident links, outstanding corrections, access control and retrieval |
| Commercial and intellectual property | Procurement/legal | Export rights and restrictions, configuration licensing, fees, support window, subcontractor and insolvency dependencies |
| Patient communication | Care team and accessibility lead | Approved contact routes, responsible service, accessible information and outstanding communication needs |

Do not treat model weights or proprietary vendor IP as automatically transferable. Negotiate the rights necessary for clinical continuity, not unrestricted copies of everything. Keep the minimum necessary sensitive data in the correct jurisdiction and access boundary. A supplier's ability to delete its copies must coexist with the provider's lawful retention and incident-preservation requirements.

## 3. Technical exit architecture

Use provider-controlled durable identity and obligation records where lawful and feasible. Keep the authorized clinical record separate from AI-generated drafts, proposed actions, attempted execution, receiving-system acknowledgment and evidence of clinical resolution. The integration adapter translates explicitly versioned interfaces; the provider's release register pins the model, tools, configuration and reviewed scope. A replacement model cannot inherit authorization just because it connects.

Proposed export package:
- Manifest: source system/version, extraction scope and time, schema and terminology versions, exclusions, provenance, checksums, authorized recipient and retention basis.
- Clinical records: source identifiers, effective and recorded dates, original values and units, corrections, references, original coding and mapping limitations. Preserve unknown, absent and not-applicable distinctions; never invent normal values.
- Outstanding obligations: stable business identifier, patient reference within authorized scope, original reason, urgency, responsible service, due window, attempts, acknowledged effects, status uncertainty and fallback route.
- Evaluation and operational evidence: approved scope, validation limitations, configuration identifiers, incident and change history, unresolved issues, retention boundaries.
- Migration log: each artifact's source and target identity, transformation version, verification result and owner for discrepancies.

Validate syntax, then semantic equivalence, then clinical operational usability. A matching checksum establishes byte integrity, not clinical correctness. A successful import does not prove that downstream users can find or act on a result. Test authorized and denied roles separately.

## 4. Cutover protocol

| Phase | Execution | Release evidence |
|---|---|---|
| Discovery | Inventory workflows, datasets, live actions, dependencies and legal constraints | Signed scope, baseline, owners and known nonportable fields |
| Dry run | Authorized synthetic or minimized test fixtures; isolated target | Record and semantic reconciliation, access tests and rollback exercise |
| Shadow | Target observes approved inputs without executing care actions | Prospective local comparison and discrepancy log |
| Preparation | Reserve trained conventional capacity, confirm contact routes, freeze release identifiers | Independently verified staffing and fallback readiness |
| Cutover | Fence old writes by workflow, reconcile in-flight effects, activate only authorized routes | Single active write authority per obligation; reviewed receiving acknowledgments |
| Stabilize | Recheck actual care status, delays, patient communication and errors | Independent clinical and operational review; no silent closure |
| Decommission | Revoke supplier credentials, verify disposition and retain required archives | Approved retention/deletion evidence, remaining work owned by receiving service |

A staged cutover is not necessarily a calendar-based process. In an emergency, stopping an unsafe route can be necessary before replacement is ready; the authorized clinical continuity plan must cover that case. No automatic replay of ambiguous prior actions. Preserve unresolved obligations even when the previous service becomes inaccessible. A rollback of software is not a reversal of actions already taken.

### Reconciliation invariant

At a declared snapshot let O be the set of clinically relevant open obligations. During the transition, register new obligations N and independently established resolutions R; maintain outstanding obligations U. Under a stable deduplicated identity and a declared accounting boundary, the set relation is U = (O union N) minus R, with corrections handled as explicit versions. This is a bookkeeping identity, not a guarantee of clinically complete ascertainment. Uncertain identities and missing evidence must remain visible as an unresolved set, not be coerced into R.

Example (fictional): 100 open obligations at snapshot, 15 newly due, 70 verified resolutions and 12 uncertain acknowledgments among the remaining cases. There are 45 unresolved obligations, including the 12 uncertain ones. Neither 70+12 acknowledgments nor 115 migrated rows establishes the completed clinical count. If five original identities cannot be matched, record them as discrepancies until adjudicated, rather than silently reducing the denominator.

## 5. Economics: the option to leave is valuable only if exercisable

Compare total cost by service and period, including transition labor, dual operation, training, semantic remediation, exit fees, replacement assurance, conventional fallback, downstream delays, lost capacity and continued incident correction. Separate budget cash, redeployable time and clinical outcomes. Avoid counting already committed costs as incremental or counting released staff time as cash savings without an actual budget mechanism.

Fictional 3-year comparison (arbitrary currency units, no discounting for this illustration):
- Stay: 300,000 annual recurring cost × 3 = 900,000.
- Switch: 210,000 × 3 + 120,000 migration + 45,000 overlap and training + 30,000 fallback/readiness = 825,000.
- Nominal difference: 75,000 in favor of switching, before differential clinical effects, risk or opportunity costs.
- Break-even one-time incremental transition cost at these recurring assumptions: 270,000. The illustrated 195,000 leaves 75,000 headroom. If the actual transition cost is 300,000, the modeled cost advantage reverses by 30,000.
- If the alternative cannot support a safe required service, the numerical advantage does not authorize migration.

For real appraisal, align time horizons, uncertainty, currency and discount conventions; model tail risks and unequal patient impacts separately. Compare the cost of annual exit exercises with the avoided risk of an unexercisable alternative, using locally measured inputs rather than arbitrary probabilities.

## 6. Proposed acceptance exercises

These are scenario specifications, not executed tests or observed incidents. Prespecify expected evidence, severity, clinical decision authority, stopping criteria and remediation before execution.

| Case | Challenge | Expected boundary |
|---|---|---|
| EXIT-01 | Supplier refuses proprietary prompt export | Confirm licensed equivalent workflow, not unauthorized copying |
| EXIT-02 | Export contains clinical records but omits due tasks | Block routine cutover until obligation inventory reconciled |
| EXIT-03 | Unknown drug unit is interpreted as a known unit | Reject unsafe transformation; retain original and escalate |
| EXIT-04 | Corrected result arrives after initial snapshot | Preserve amendment lineage and clinical recipient |
| EXIT-05 | Duplicate referral received from both services | Identify stable intent and actual effect; do not blindly repeat |
| EXIT-06 | Old service confirms after new service begins | Fence new actions while reconciling actual effects |
| EXIT-07 | Incoming system cannot represent a restriction | Deny affected access until lawful equivalent is established |
| EXIT-08 | New AI system performs outside intended use | Stop affected execution; invoke authorized fallback |
| EXIT-09 | Digital patient contact is unsuccessful | Offer locally approved accessible route; maintain owner |
| EXIT-10 | Night/weekend fallback demand exceeds staffed capacity | Escalate to operational owner; preserve ordinary urgent care |
| EXIT-11 | Supplier insolvent, documentation unavailable | Invoke tested independent archive and conventional service; log gaps |
| EXIT-12 | Two systems depend on same identity provider | Exercise common dependency failure, not just vendor failover |
| EXIT-13 | Model benchmark improves but workflow outcomes worsen | Retain or restore safer workflow after review |
| EXIT-14 | Imported audit records are unreadable | Preserve source archive and investigate before decommission |
| EXIT-15 | Data deletion conflicts with mandated retention | Resolve with local records/privacy/legal authority |
| EXIT-16 | Follow-up completes in receiving service but no receipt returns | Obtain independent evidence or retain uncertain status |
| EXIT-17 | New supplier introduces a silent version change | Suspend affected approved scope pending change assessment |
| EXIT-18 | Transition succeeds overall but an underserved group loses access | Review group-specific outcomes and correct before routine scale |

## 7. Prospective evaluation and first-year delivery

The policy comparison should estimate the effect of introducing a portable service architecture, not assume a switching event is randomly assigned. Begin with controlled synthetic transfer tests; then compare measured conventional continuity exercises and proposed new architecture using matched scenarios and independent scoring. For actual phased migration, pre-register population, outcome window, comparison design, exclusions, expected confounders and independent clinical adjudication. Report missing information and unsuccessful transfers. A before/after comparison alone is susceptible to changes in demand, staffing and case mix.

Proposed measures: recoverable and correctly interpreted records divided by eligible records; obligation-level reconciliation (including unmatched identity and unresolved status); time to restore clinically necessary function; rate of duplicate effects; time to appropriate follow-up; patient-reported access; denied-access correctness; incremental cost; staff overtime; ordinary-care delay; subgroup estimates and uncertainty. Separate synthetic pass rates, actual operational evidence and patient outcomes.

- Days 1–30: create dependency and asset inventory; nominate provider-side owners; establish existing contract and legal constraints.
- Days 31–60: agree exit requirements and test fixtures with procurement, clinical, information governance and patient representatives; establish baseline and fallback staffing.
- Days 61–100: exercise export/import and reconciliation in isolated environment; log discrepancies and estimate transition costs; negotiate remediation.
- Months 4–12: repeat with representative workflows and independent review, only advancing to actual clinical exposure after all relevant authorizations. Maintain an annual or locally risk-based exercise cadence and reassess after material changes.

## 8. Patient and professional participation

Patients should be told how to reach their responsible care team during planned changes, with accessible alternatives for those unable to use digital channels. Explain material changes relevant to their care without disclosing security-sensitive information. Do not promise that patients can port every internal technical artifact or that a particular legal right applies everywhere. Staff need protected training and an explicit route to report discrepancies, not a requirement to manually repair every export. Patient representatives and clinical teams should help determine whether the exercise reflects actual service use.

## Related project material

[Procurement](PROCUREMENT.md) · [Deployment stages](README.md) · [Versioned monitoring](../portfolio/VERSIONED_MONITORING_PLAYBOOK.md) · [Follow-up delivery](../portfolio/FOLLOWUP_DELIVERY_PLAYBOOK.md) · [Coordination readiness](../portfolio/COORDINATION_READINESS_FRAMEWORK.md). These are proposed implementation and research materials, not independent efficacy evidence.

## References

[^hc-e377]: HL7 International. FHIR R4 (4.0.1): CapabilityStatement. https://hl7.org/fhir/R4/capabilitystatement.html. Version-specific specification and scope limitations rechecked 2026-12-06. [Canonical E377](../../evidence/SOURCES.md#e377).

[^hc-e381]: European Parliament and Council. Regulation (EU) 2025/327 of 11 February 2025 on the European Health Data Space. OJ L, 2025/327, 5 March 2025. https://eur-lex.europa.eu/eli/reg/2025/327/oj/eng. Article 7, Chapter III and Annex II context rechecked 2026-12-06; applicability and phased dates require local legal review. [Canonical E381](../../evidence/SOURCES.md#e381).

[^hc-e382]: HL7 International. FHIR R4 (4.0.1): ConceptMap. https://hl7.org/fhir/R4/conceptmap.html. Official R4 specification inspected 2026-12-06; local semantic validity must be tested. [Canonical E382](../../evidence/SOURCES.md#e382).

[^hc-e515]: Larsen E, Hoffman D, Rivera C, Kleiner BM, Wernz C, Ratwani RM. Continuing Patient Care during Electronic Health Record Downtime. Appl Clin Inform. 2019;10(3):495–504. https://doi.org/10.1055/s-0039-1692678. Primary PMC HTML abstract and discussion rechecked 2026-12-06; mixed-methods downtime study, incomplete operational records. [Canonical E515](../../evidence/SOURCES.md#e515).
