# Structural fallback exercise-evidence checker

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Research-only worked example accompanying the [fallback drill assurance playbook](../FALLBACK_DRILL_ASSURANCE.md). It checks declared synthetic evidence structure and scope, not the authenticity of evidence or clinical readiness.

## Inputs and semantics

The plan lists unique claim identifiers, exact release, site, role, shift, task, and a set of represented fault conditions, plus required evidence identifiers. The records list exercise identifiers, unique sequential positions, exact scopes, declared status, actually represented faults, evidence identifiers, operator and reviewer identifiers, isolation and ordinary-care protection declarations, deviations, and explicitly superseded record IDs. Array order in fault and evidence sets does not matter. The checker requires exact scope matches; it deliberately does not infer generalization from a subset, superset, another shift, role or release. The evidence identifiers are opaque fictional tokens, not authenticated documents.

| Output | Structural interpretation |
|---|---|
| demonstrated | At least one active exact-scope record exists; every active record satisfies all declared requirements |
| failed | At least one active exact-scope record has declared failure |
| unresolved | Exact-scope records exist but do not jointly meet all requirements |
| not-exercised | No active exact-scope record exists |

Supersession requires an explicit earlier record of the same scope; historical records remain in the output as superseded. The checker does not verify the authority or clinical validity of a supersession, so the real governance process must independently approve it. A distinct reviewer identifier is only a structural proxy, not demonstrated independence. The record declaring an exercise isolated or ordinary care protected is not proof of either. A failed record takes precedence until explicitly superseded; a stopped or incomplete record cannot be scored as demonstrated. No inferred transitive dependency coverage is allowed.

## Worked fixture

Four registered claims describe day/night teams and AI-only/combined AI-and-identity faults for fictional release v2. Six records include an older release, a daytime pass, an interrupted night drill, a combined-fault claim with only one fault actually represented, a daytime failure and a later exact-scope re-exercise. The checker returns one demonstrated claim, two unresolved claims and one not exercised. The older-release record remains unmatched. The later re-exercise explicitly supersedes the earlier daytime records; this is fictional bookkeeping, not a valid clinical decision by itself.

## Reproduction

Run in this directory:

    node check.mjs > reproduced.json
    node -e "const fs=require('fs');if(JSON.stringify(JSON.parse(fs.readFileSync('example.json')))!==JSON.stringify(JSON.parse(fs.readFileSync('reproduced.json'))))process.exit(1)"

The script contains a deterministic embedded fixture and a reusable evaluate function; it is not a production command-line ingestion interface. It checks 275 assertions including seven malformed-input rejection checks and all 256 combinations of four declared statuses and six independent structural failure flags. The example is illustrative, not empirical. All calculations were executed in the JavaScript authoring runtime; the committed checker was fetched and re-executed, reproducing the stored parsed JSON exactly. Relevant inline footnotes across the playbook and three manuscripts were checked against unique definitions and canonical evidence IDs. No separate Node execution or repository CI result is asserted.

## Operational and evidence boundaries

This is a minimal conservative structural ledger, not a full workflow simulator. It does not validate actual dependencies, timing, staffing, clinical content, security, source integrity, cryptographic signatures, access permissions, actual reviewer qualifications or the correctness of a claim's requirements. It cannot certify that a backup route works, even if all registered synthetic claims pass. It always reports clinicalAuthorization false. Do not upload real patient records, actual credentials, sensitive infrastructure details or confidential small-cell results to the public repository. Real exercises require independently approved scope and clinical authority.

The [playbook references](../FALLBACK_DRILL_ASSURANCE.md#references) explain the contextual EHR downtime guidance and historical evidence, including retrieval and appraisal limits. The checker is an original illustrative structural implementation, not a replication or validation of a source standard.
