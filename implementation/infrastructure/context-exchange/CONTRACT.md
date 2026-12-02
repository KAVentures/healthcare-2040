# Synthetic context exchange contract 0.1.0

This is a custom research-only JSON contract, not FHIR, not a national standard, not a permission system. FHIR R4 4.0.1 is the version-specific design orientation described in [SOURCE_CHECK](SOURCE_CHECK.md). No actual patient record or clinical meaning is represented.

## Request

A request fixes an invented subject, actor, purpose, unique request ID, abstract cutoff, required mapping revision and a nonempty list of source/category needs. Each need states whether it is required in this **fictional** request and its maximum allowed response age. Source and category pairs must be unique. Required and optional are study configuration labels, not a clinical determination of necessity. All clocks are abstract integers, not medical timing rules.

| Field | Role |
|---|---|
| contract | Exact local research contract version |
| orientation | Fixed technical orientation, not a FHIR resource |
| synthetic | Explicit fixture marker |
| id | Request identity |
| subject | Declared fictional subject |
| actor | Declared fictional requesting actor |
| purpose | One of two bounded fictional purposes |
| cutoff | Knowledge/recording cutoff |
| mappingRevision | Exact declared registry revision |
| needs | Requested source/category, required marker and response age |

The model checks exact fields and types. It rejects extra fields rather than silently dropping unsupported data. It does not establish identity, lawful purpose, actual permission or data authenticity. A marker saying synthetic=true is not a real de-identification or access control mechanism.

## Permission evidence

Grants are fictional, versioned declarations bound to source, subject, actor and purpose. A grant may cover a subset of categories and handling labels; a historical grant chain uses consecutive integer revisions and an explicit predecessor. All evidence recorded after cutoff is ignored for the current evaluation, but input schema still validates the full supplied fixture. A current grant must be active, within its declared window and cover the specific need and all included record-history labels. A revoked grant cannot be reactivated under the same ID. Changing its subject, actor, purpose or source breaks the chain. Multiple candidate chains are conservatively ambiguous. A distinct newly authorized local access decision may be appropriate in reality; the toy evaluator is not such a decision.

Do not infer that a recorded grant is consent, or that a scope label proves lawful use. The toy contract intentionally has no emergency-access route, real authorization token, delegation or onward sharing. It cannot revoke copies already made or prevent downstream processing. Actual enforcement must exist independently of the manifest.

## Source response

A response identifies the exact request, source, category, claimed as-of time and recorded time, state, limitations and record history. Only one response known by cutoff is accepted per need. Multiple responses are ambiguous rather than resolved by selecting the favorable one. An unsolicited response affects overall structural usability, and its content is not returned.

| Response | Meaning in this contract | Not equivalent to |
|---|---|---|
| complete | Source declares complete records within bounded scope, without declared limitations | Complete longitudinal record |
| empty | Source declares no items within bounded scope | Absence of disease, medication or need |
| partial | Source declares incomplete coverage and a limitation | Clinical sufficiency |
| unavailable | Source not available, with reason | No existing records |
| restricted | Source declares restricted access, with reason | No clinical findings |
| unknown | Source state unresolved, with reason | Negative result |

The contract's age rule is measured from the source response as-of marker, not clinical freshness of each individual record. A recently retrieved old record can still be clinically outdated. Local clinical reviewers must define actual fact-level freshness and intended use. No real clinical time interval is supplied.

## Record and version chain

A record declares source-scoped ID, exact resource revision, subject, category, original versioned fictional coding, typed value, effective and recorded time, status, predecessor, labels and provenance. Source identity, logical record identity and revision identity are different. The fixture supplies the full revision chain: one original root, explicit linked corrections or retraction, no forks, duplicates, disconnected branches or reuse after retraction. Real systems may have other legitimate correction structures; this deliberately restrictive prototype rejects rather than guesses. No source deletion or clinical correction is performed.

A current manifest includes the current value and version, and metadata for preceding versions. It does not include earlier value contents in the consumer view. The separately privileged synthetic archive comparator checks the full historical values for replacement fidelity. Retracted current values are not returned as usable facts; historical trace metadata remains for reconciliation. This toy rule is not a clinical retention policy.

## Values and mappings

The three toy value types are integer quantity, coded value and explicit absence. A zero is a quantity; absence has its own reason. No real clinical code system or unit is permitted. Integer quantities preserve the supplied unit and unit-system revision without conversion; correctness of actual unit meaning is not checked. Numeric magnitude bounds are fixture limits, not clinical plausibility.

A mapping declares exact original code system/version/code, target code (or null for unmapped), category, map revision and declared review status. The evaluator selects only the request-pinned revision. A single reviewed equal relation is required for a usable mapped code. Wider, narrower, related, unreviewed, ambiguous or missing mappings are preserved as unusable rather than coerced. Coded values receive an independent mapping check from their concept code. No inferred reverse mapping or composition. The original code and value remain distinguishable from the declared target.

The model cannot establish that an asserted equal mapping is actually equal. Independent terminology and clinical review are necessary, including direction, context, units, version, loss, mapping coverage and real conformance.

## Manifest result

The report retains required count, declared covered count and structurally usable count, plus per-need source state and reasons. A denied or invalid need returns no record contents or history, no grant details and no source-specific error payload. The report retains the requested source/category because these are already part of the declared request. Successful responses include declared limitations and provenance; a partial response may contain individually usable records but is not a complete usable need.

An explicit empty source can satisfy the toy declared coverage rule without providing a record. If there are no required needs, allRequiredUsable is false. Optional needs are reported separately and may still be important clinically. These flags never grant clinical authority; clinicalAuthorization is always false.

## References

The design is local research. Technical context and exact version-specific references: [SOURCE_CHECK](SOURCE_CHECK.md). Project context: [manifest design](../federated-context/MANIFEST.md), [semantic transformations](../federated-context/SEMANTICS.md), [workflow record](../../deployment/WORKFLOW_RECORD.md).
