# Living editorial registry

This is a research-publication workflow for Healthcare 2040, not a clinical decision system. Existing evidence/SOURCES.md and evidence/claims.json remain the canonical source and claim registers. Proposed recommendations are separate from observations and projections.

## Lifecycle

- Candidate: idea, evidence discovery or proposed synthesis; not reviewed.
- Extracted: source and material claim checked to the extent documented.
- Appraised: appropriate methodological appraisal completed by a qualified reviewer.
- Independently reviewed: review identity, scope, date, limitations and conflicts recorded.
- Editorially adopted: project decision with explicit status and affected editions; not clinical authorization.
- Superseded, corrected, withdrawn or retired: preserved historical record with reason and replacement where applicable.

These are editorial lifecycle states. Local clinical deployment has separate gates and authorization. A status must never be advanced solely because an AI produced a convincing answer.

## Recommendation and correction records

The initial [recommendations.json](recommendations.json) contains proposed research and policy design statements, not approved clinical recommendations. Each links to existing claim IDs or source IDs, specifies uncertainty and scope, and identifies the relevant decision owner and affected editions. IDs are stable; update through a versioned record rather than replacing meaning silently.

A correction record should include record ID, previous version, new version, date, reason, source and locator, affected publications, reviewer and status. Significant errors should be visibly corrected in affected editions. Preserve negative findings and rejected hypotheses.

## Structural checks

The [validator](validate.py) checks limited machine-readable structure: unique IDs, source and claim links, recommendation scope, status and version fields. It does not check the truth of a claim, adequacy of evidence, source existence, clinical safety, copyright or regulatory compliance.

Run from repository root:

    python evidence/living/validate.py

Tests and execution validation are pending. Manual review remains essential.

## Correction impact prototype

The [read-only dependency graph](impact/README.md) traverses the canonical source, claim, recommendation and theme links to identify registered review candidates. It does not decide whether a record is incorrect or change a clinical workflow. The snapshot reports registered coverage gaps and is not independent appraisal.


## Release freshness

Use the [reproducible release audit](../audit/README.md) for stale snapshot checks, review assignments and reviewer packets. It does not update scientific status or authorize care.
