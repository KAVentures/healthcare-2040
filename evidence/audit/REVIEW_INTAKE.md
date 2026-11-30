# Structured reviewer intake

The intake validator checks a submitted record against the current canonical claim wording and linked source IDs. It is an optional companion to the narrative appraisal form. It does not authenticate a reviewer, assess independence, determine whether evidence is true, or alter any registry. Its strict partial-access rule is a conservative publication intake policy, not a universal evidence-grading standard.

## Required fields

| Field | Meaning |
|---|---|
| record_id | Stable AR- identifier, allocated outside this tool |
| claim_id | Canonical claim under review |
| claim_wording | Exact reviewed proposition, must match current ledger |
| source_ids | Unique registered sources actually reviewed for this claim |
| source_version | Date, revision or other version description |
| source_access | full_text, abstract_only, official_document, unavailable, other_partial |
| source_locator | Exact location in retrieved material when available |
| review_date | ISO calendar date |
| reviewer_id | Approved public reviewer identifier, with consent |
| qualification | Relevant competence for the specific scope |
| independence | declared_independent, not_independent, unclear |
| conflicts | Declared interests, funding or no known conflicts |
| method | Appraisal tool, version and method |
| judgment | supported, needs_qualification, incorrect, not_assessable, disputed |
| certainty | not_assessed, very_low, low, moderate, high, not_applicable |
| rationale | Evidence and limitations supporting judgment |
| scope | Outcome, population and boundaries of review |
| remaining_work | Unresolved review work or explicit statement |
| revised_wording | Required for incorrect or needs_qualification |
| contrary_evidence | Array of contrary evidence records or empty array |
| affected_passages | Array of actual affected passages or empty array |
| editorial_disposition | Always pending at intake |

The intake record is not a completed review by virtue of passing a schema. A qualified human editor must confirm identity, scope, conflicts, access, evidence and consequences. Cross-record uniqueness and version history require separate editorial controls. A claim changed since the review must be reviewed against its archived version or explicitly rebased.

## Commands

From the repository root:

    node evidence/audit/review-intake-cli.mjs verify
    node evidence/audit/review-intake-cli.mjs check /path/to/record.json

The exact validation functions passed 26 synthetic assertions during preparation; the Node filesystem CLI was not executed. No real reviewer records were created. Do not include patient data, private contact information or confidential clinical material. The validator rejects unknown top-level fields but cannot detect secrets embedded in permitted text fields.

## Editorial handoff

The accepted structural record is merely a candidate for human review. Check actual affected prose and downstream recommendations, preserve dissent, and document a separate decision with date, owner, rationale and scope. No automated promotion or publication.
