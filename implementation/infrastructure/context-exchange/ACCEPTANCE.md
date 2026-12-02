# Local procurement and conformance acceptance record

A blank research worksheet for an accountable provider. Every real gate is blocked. It must not be used as a release certificate, clinical safety standard, purchasing mandate or legal interpretation. The toy test suite is one structural design exercise only.

## Identify the intended use before selecting interfaces

| Item | Required actual evidence | Current status |
|---|---|---|
| Provider and responsible local team | Actual decision authority and accountable roles | Unknown |
| Specific task and population | Independently defined scope, required information, exclusions | Unknown |
| Clinical authority | Approved task/action boundaries and actual review resources | Unknown |
| Ordinary alternative | Actual baseline workflow and conventional improvements | Unknown |
| Endpoint | Independently adjudicated clinical and operational outcome | Unknown |
| Source and receiving service | Actual accountable systems, data owner and receiving roles | Unknown |
| Technical release | Verified FHIR or other standard release, implementation guide, package and terminology versions | Unknown |
| Local authorization | Actual identity, purpose, legal basis, permissions and patient rights | Unknown |
| Operational resources | Real staff, receiving capacity, fallback and recurrent support | Unknown |

## Evidence gates

| Gate | Independent evidence needed | Blocking examples |
|---|---|---|
| Contract and scope | Versioned agreed task and exclusions, source population and allowed requests | Unbounded purpose, undocumented source |
| Actual interface | Approved implementation package, real capability and conformance tests | Advertised feature not implemented, unsupported extension |
| Identity | Local identity matching, actual source/encounter linkage, discrepancy handling | Wrong-patient match, ambiguous duplicate |
| Authorization | Verified policy and enforcement, audit, minimization, access restriction and correction | Stale grant, unauthorized use, unintended secondary disclosure |
| Semantics | Clinically reviewed coding/units, exact versions, meaning and loss reporting | Broader mapping silently asserted equal, false negative from missing value |
| Temporal fidelity | Source effective, observed, recorded and available time, update/revision handling | Later data in historical decision, stale approval |
| Coverage | Requested categories, real source status, restrictions and unavailable information | Empty response treated as comprehensive absence |
| Archive and exit | Approved inventory, independent export reference, lawful retention and reconciliation | Missing prior values, changed permissions, orphaned workflow |
| Transaction recovery | Actual receiving evidence, unresolved operation inventory, correction and fallback | Failed transport treated as proof of nonapplication |
| Security and resilience | Independent security tests, monitored service, recovery exercise and shared dependency inventory | Compromised identity, common-mode outage |
| Clinical and accessibility | Independent appropriateness, meaningful harms, choice and actual care | Digital-only access, task closure without care |
| Economics | Measured actor-specific cost, actual capacity and recurrent financing | Cost shifted downstream, unfunded fallback |
| Decision | Qualified review of entire local configuration and actual authority | Toy result or vendor statement substituted for approval |

A failed, missing or expired item remains insufficient. The organization must independently establish meaningful thresholds and stopping rules in its context. No universal limit, required standard version, legal conclusion or vendor result is asserted.

## Authorized test-environment plan

Create a real conformance matrix outside this public toy repository, pinned to the locally applicable specification and profiles. Where applicable, use a recognized FHIR profile validator and version-specific terminology service, inspect CapabilityStatement, actual endpoint behavior, reference resolution and relevant operations. Record exact package versions, test tool versions, environment, request/response evidence, expected behavior, observed result and independent reviewer. Reuse existing recognized conformance suites rather than duplicate or claim to replace them.

Negative tests must include wrong subject, wrong purpose, stale/expired authorization, explicit patient restriction, unsupported modifier extension, wrong profile/version, missing required data, ambiguous mapping, wrong units, contradictory records, incomplete history, failed response, stale source, late correction, duplicate operation, uncertainty after submission, partial application and unavailable fallback. These are candidate test categories, not an exhaustive security test list.

For each test record which assertion is technical, which requires clinical reference, which requires local legal/security review and which needs actual operational exercise. A successful schema test cannot pass the clinical or continuity gate. A negative fixture that blocks every request is not sufficient; measure valid-request acceptance and ordinary care impact as well.

## Cost and exit rights

Contractually investigate access to lawful exports, export documentation and versions, required history, mappings, permissions, outstanding workflows, audit evidence, transition support, service changes, actual recurring costs, independent portability testing, local fallback, and correction or exit rights. Qualified procurement and legal review is required. Do not prescribe a specific legal clause or assume any current contract includes these rights.

Track actual migration effort, downtime, review, integration, training, staff opportunity costs, independent monitoring, ongoing licenses, backup capacity and patient burden. Measure both the exporting and receiving organization. A supplier's lower inference price or advertised interoperability is not a joint resource saving.

## References

[Technical source check](SOURCE_CHECK.md), [existing exit contract](../portability/EXIT_ACCEPTANCE.md), [procurement checklist](../portability/PROCUREMENT.md), [federated conformance design](../federated-context/CONFORMANCE.md), [readiness and economic workbook](../../../systems/field-pilots/READINESS.md).
