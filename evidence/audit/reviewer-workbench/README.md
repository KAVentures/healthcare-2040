# Independent reviewer workbench — 3 December 2026

Candidate revision: `160d13e5b8c25da2e129684f53441bcabacce1bd` (after PR #76). This is an unreviewed editorial handoff, not a publication decision, clinical authorization, scientific endorsement or independent appraisal.

## Start here

| Artifact | Purpose |
|---|---|
| [Scope](SCOPE.json) | Pinned commit, input blobs and 57 selected paths |
| [Drift](DRIFT.json) | Changed and added source records since the historical freeze |
| [Inventory](INVENTORY.json) | Selected document and citation coverage |
| [Claim queue](CLAIM_QUEUE.jsonl) | Explicit claim mentions and source-related candidate locations |
| [Source queue](SOURCE_QUEUE.json) | 322 sources without a direct registered claim link |
| [Reviewer instructions](REVIEWER_GUIDE.md) | Human assessment workflow |
| [Blank record](REVIEW_TEMPLATE.md) | Copy privately for each claim or passage |
| [Validation and limitations](VERIFICATION.md) | Executed checks and unresolved dependencies |

The five proposed packets contain exact claim wording, registered source records, limitations and proposed scope, not the underlying publications: [A clinical capability](packets/A.json), [B pathways and access](packets/B.json), [C economics and workforce](packets/C.json), [D institutions and infrastructure](packets/D.json), [E learning and publication](packets/E.json). All 201 registered claims are covered, including 42 first-pass assignments. No appointments or endorsements have been made.

## Navigation

From a checkout containing the pinned revision:

    node evidence/audit/reviewer-workbench/cli.mjs summary
    node evidence/audit/reviewer-workbench/cli.mjs claim . C001
    node evidence/audit/reviewer-workbench/cli.mjs source . E531
    node evidence/audit/reviewer-workbench/test_model.mjs
    node evidence/audit/reviewer-workbench/cli.mjs check .

The source and claim queries expose exact line candidates, not attribution of each proposition. Inspect surrounding paragraphs and primary material. The JSON Lines inventories preserve exact selected lines for the two book/pilot batches and seven review batches.

## Current handoff

The 57-document inventory has 900 recognized linked definitions, 1,168 anchors and 609 candidate lines. Four claims (C074, C082, C084, C106) have neither explicit claim mentions nor source-related candidates in the selected documents. The scope is incomplete; absence here is not absence from the repository. Of 322 directly claim-unlinked sources, 259 have a selected lexical hit and 63 do not. This direct-claim definition differs from the release graph's broader dependent count. No removal or grade change is automatic.

Nine source records changed and 19 were added after the historical freeze; seven claims have directly linked changed source records. Claim wording is unchanged. Review source revisions and linked contrary findings independently before approving changes.

## References

[Historical freeze](../review-freeze/README.md), [prior selected audit](../review-freeze/FOLLOWUP_AUDIT_20261203.md), [existing structured intake](../REVIEW_INTAKE.md), [external review protocol](../../../blueprint/editorial/EXTERNAL_REVIEW_PROTOCOL.md).
