# Version-pinned independent-review preparation

Research and editorial tooling for HC2040-01, HC2040-24 and HC2040-25 (GitHub #1, #25 and #26). Prepared 3 December 2026. **No independent review or publication approval has been completed.**

The candidate content is frozen at [commit 374fb3e842fed8bd771bcecaacd62ffc1c8d0eb9](https://github.com/KAVentures/healthcare-2040/tree/374fb3e842fed8bd771bcecaacd62ffc1c8d0eb9), the revision after PR #67. The new files in this directory are a review aid for that historical candidate, not an assertion that subsequent edits have been approved. The freeze does not publish an edition, create a release tag, or send invitations.

| Artifact | Purpose |
|---|---|
| [CLAIMS.json](CLAIMS.json) | Exact frozen claim wording, appraisal fields, source IDs, work assignments and registry blob identities |
| [MANUSCRIPTS.json](MANUSCRIPTS.json) | Three integrated books and two editorial controls, exact Git blob IDs and lexical anchors |
| [EMPIRICAL_PILOTS.json](EMPIRICAL_PILOTS.json) | Administration, assisted telemedicine and screening investment source checks/extracts |
| [CAPABILITY_PILOTS.json](CAPABILITY_PILOTS.json) | Capability, screening, time-conversion and follow-up evidence |
| [SYSTEMS_PILOTS.json](SYSTEMS_PILOTS.json) | International source checks, Kenya trial extraction and closed-loop evidence |
| [STATUS.json](STATUS.json) | Selected-scope counts, unresolved citation and link candidates, package coverage |
| [SELECTED_LINK_CHECK.json](SELECTED_LINK_CHECK.json) | Twelve additional internal targets actually retrieved at the pinned revision |
| [REVIEW_PLAN](REVIEW_PLAN.md) | Proposed reviewer handoff and prioritized evidence questions |
| [LIMITATIONS](LIMITATIONS.md) | Boundaries, residual work and correction/refresh rules |
| [model.mjs](model.mjs), [handoff.mjs](handoff.mjs) | Read-only lexical inventory and synthetic review-history model |

## Reproduce from a checkout

Run from the root with Node.js and Git. The checkout needs the pinned commit and objects.

    node evidence/audit/review-freeze/test_model.mjs
    node evidence/audit/review-freeze/cli.mjs check
    node evidence/audit/review-freeze/cli.mjs drift
    node evidence/audit/review-freeze/cli.mjs links
    node evidence/audit/review-freeze/cli.mjs packet . A

The check command reconstructs the frozen inventory from actual pinned Git blobs; drift compares the frozen revision with committed HEAD, not uncommitted changes. The link command checks relative target existence, not external links or fragment anchors. Packet output identifies lexical candidates for the selected package, not all affected passages or a source's actual support for a claim. Use the existing [review intake](../REVIEW_INTAKE.md) for real records. The new synthetic handoff model rejects non-synthetic submissions and never changes claim status.

## Executed preparation

Exact pinned contents and Git blob identities were retrieved through the repository connector. The pure inventory model generated the committed selected packets. The pure model and synthetic review-routing fixtures passed 140 adapted assertions in an isolated JavaScript runtime. The native Node/Git CLI and full checkout audit were not executed here. The selected link retrieval checked 12 additional destinations; the union of retrieved documents, input registry paths and those selected destinations covers 20 of the 130 relative target paths.

This snapshot covers 23 documents, 3,253 Markdown lines, 429 one-line footnote definitions, 489 lexical anchor occurrences, 246 distinct cited source IDs and 250 explicit claim-line occurrences for 141 distinct claims. 428 definitions link to existing source records. One unlinked local footnote deliberately identifies an unrelated publication in a correction note. No missing, duplicate or unused definitions were detected in this scope. All 201 registered claims have frozen proposed assignments across five packages; 42 are marked first-pass. Counts do not measure scientific quality or publication readiness.

## References

[Existing review queue](../REVIEW_QUEUE.md), [external review protocol](../../../blueprint/editorial/EXTERNAL_REVIEW_PROTOCOL.md), [publication readiness](../../../blueprint/editorial/PUBLICATION_READINESS.md), [public corrections](../../../blueprint/editorial/PUBLIC_CORRECTIONS.md), [passage impact index](../../living/impact/passage-index/README.md).

## Subsequent verification

The historical 110-target queue was completed in the [follow-up audit](FOLLOWUP_AUDIT_20261203.md); all 130 recognized destinations and 442 canonical source-link fragments resolve at the frozen revision. The original status remains historical. The follow-up additionally rescans all 43 homepage evidence reviews and checks supported bibliographic tokens against canonical identity lines.
