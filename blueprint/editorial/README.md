# Editorial programme: one evidence base, three books

Current editorial direction, 15 December 2026. AI-assisted consolidation, not independent review. The default publication scope is three short core manuscripts; extended books remain optional supporting material.

- [Policymaker core](../policymakers/CORE.md) · [Extended book](../policymakers/BOOK.md)
- [Healthcare professionals core](../healthcare-professionals/CORE.md) · [Extended book](../healthcare-professionals/BOOK.md)
- [Public core](../public/CORE.md) · [Extended book](../public/BOOK.md)

[Current candidate and remaining release dependencies](PUBLICATION_READINESS.md) · [Core passage review dossier](core-review/CORE_REPORT.md).

These manuscripts synthesize existing evidence and research rather than replace the detailed technical chapters. The original briefs, evidence reviews, protocols, mathematical working notes, implementation templates and country profiles are preserved.

## Editorial invariants

The three editions share the same empirical claims, uncertainty and distinction between proposals and findings. An accessible explanation must not turn a task result into a clinical outcome, an association into a causal effect, or a scenario into a forecast. A professional edition may offer workflow evaluation examples, not unapproved patient treatment instructions. A policymaker edition must distinguish national policy proposals from existing law and authority.

The project favors rapid realization of benefits. It should test ambitious designs and not assume current capability is permanent. It should also describe adverse evidence, opportunity costs, uncertainty, patient choice and practical alternatives. No requirement to write a favorable conclusion for every intervention.

## Publication process

1. Decide the central audience question and identify affected claim IDs.
2. Check original sources and exact outcomes; record the retrieval level and limitations.
3. Independently appraise important evidence and resolve or record disagreement.
4. Update the shared claim and recommendation records before changing audience-facing conclusions.
5. Update all affected chapters and their uncertainty language; preserve corrections and previous versions.
6. Review for audience clarity, factual consistency, accessibility, legal scope, conflicts and provenance.
7. Publish the dated manuscript and record outstanding issues. Editorial publication is not clinical approval.

## Release status

The core-first candidate supersedes the earlier 0.2-draft reader path and is a coherent working manuscript set for internal review and iteration. It is not a finished book, a peer-reviewed publication or an externally endorsed guide. The detailed source register includes multiple reports of the same study and candidate discoveries; the count is not a count of independent studies. The mathematical prototypes are uncalibrated unless separately documented.

See [claim map](CLAIM_MAP.md), [editorial review gates](REVIEW_GATES.md), [chapter registry](chapter-registry.json) and [autonomy terminology](AUTONOMY_TERMINOLOGY.md).

## Evidence verification tools

See the [structural audit and snapshot](../../evidence/audit/README.md), [independent review queue](../../evidence/audit/REVIEW_QUEUE.md) and [selected evidence recheck](../../research/evidence-reviews/2026-evidence-recheck.md). They identify review priorities without implying scientific verification.

## Integrated policy edition

Version 0.3-draft reorganizes research additions into their relevant chapters, expands all three editions and introduces a [six-decision policy agenda](../policymakers/POLICY_AGENDA.md), [national programme](../../implementation/national-programme/README.md), [country cards](../../systems/NATIONAL_DECISION_CARDS.md) and [publication readiness plan](PUBLICATION_READINESS.md). Independent evidence appraisal and external editorial review remain pending. The chapter registry is the current map; historical notes may refer to pre-consolidation chapter locations.

For external appraisal, use the [complete review assignment](../../evidence/audit/REVIEW_ASSIGNMENTS.md) and [primary-source recheck](../../research/evidence-reviews/2026-publication-anchor-recheck.md). The index assigns work, not review status or endorsement.

## Audience participation and implementation exercises

The [audience review toolkit](audience-review/README.md) adds an original matched scenario bank, facilitated review protocol, version-bound coded-feedback ledger and accessibility review. It includes practical materials for the [public](../public/GLOSSARY.md), [professionals](../healthcare-professionals/TRAINING_CARDS.md) and [policymakers](../policymakers/DECISION_CARDS.md). Actual reader recruitment, testing and independent review remain pending.

## Issue-linked planning

The [roadmap issue deliverable register](issue-tracker/ISSUE_DELIVERABLES.md) traces the current 25 substantive workstreams to draft artifacts, next actions and independent review dependencies. It is an editorial snapshot, not an automatic issue closure mechanism.

## Candidate snapshot and reviewer handoff

The [version-pinned reviewer preparation](../../evidence/audit/review-freeze/README.md) freezes the three manuscripts, selected evidence extracts and claim assignments at a historical Git revision. The [review plan](../../evidence/audit/review-freeze/REVIEW_PLAN.md) provides proposed scopes and questions, and the drift tools identify later changes requiring human review. No invitations have been sent or reviews completed.

## Reader navigation and clinical endpoint check

The three manuscripts now link their ten core chapters separately from the extended research material. See the [6 December targeted endpoint recheck](ENDPOINT_RECHECK_2026_12_06.md) for the ACCESS, diagnostic-reasoning and Kenyan primary-care examples, structural footnote audit and outstanding access/appraisal limitations.

## Pinned cross-edition reading and review map

The [reading and review map](READING_AND_REVIEW_MAP.md) expands chapter ranges and resolves legacy chapter references to actual manuscript headings, with a pinned lexical footnote audit. It makes the growing research library navigable without implying that review is complete.

## Reproducible review-map checks

Run from the repository root with Node.js:

```sh
node blueprint/editorial/review-map-cli.mjs check
node blueprint/editorial/review-map-cli.mjs verify
node blueprint/editorial/review-map-cli.mjs rows
```

The read-only checker validates the actual theme references, canonical manuscript footnote links and current generated map rows and counts. The `rows` mode prints regenerated rows and statistics for an editorial update; it does not overwrite the historical revision or narrative. The pure model passed 48 assertions on pinned revision `ae10f292ad0c849eea9da18ef6db077c3735d0c4`, including negative cases. Native checkout CLI execution and rendered GitHub anchor testing remain outstanding. This is a restricted Markdown structural audit, not a scientific citation-support or publication-readiness assessment.

## Core-first independent review routing

[Core manuscript review docket](CORE_REVIEW_DOCKET_2026_12_08.md) pins the ten opening chapters and policy executive synthesis to revision ace4d87f0ba7f86afcfb3a48ce501e21f3ac7e26, enumerates 143 canonical sources and exact citation occurrence lines, and provides a staged independent review worksheet. It is not a comprehensive citation-completeness audit, an independent appraisal or a release candidate approval.

### Prevention, patient choice and context-sensitive evaluation

[Core prevention and choice recheck](PREVENTION_CHOICE_RECHECK_2026_12_08.md) documents the source-level check of C085, C086, C212, C297 and C298, the three-edition changes and a proposed local comparative evaluation. The pinned docket and generated reading map remain historical until regenerated against the actual candidate. A [new colonoscopy review discovery card](../../research/evidence-reviews/2026-colonoscopy-context-discovery.md) identifies a candidate for context-specific appraisal; it has not been added to the canonical evidence inventory or promoted into the books.

[Core communication and results recheck](COMMUNICATION_RESULTS_RECHECK_2026_12_08.md) verifies selected translation and portal-access anchors and proposes a stage-specific commissioning specification. It distinguishes translation errors from clinical injuries and message counts from completed clinical obligations.

## Current pinned core review snapshot

[Current core review docket after PR #254](CORE_REVIEW_DOCKET_CURRENT_2026_12_08.md) supersedes the earlier docket for passage routing, while retaining the historical record. The three core editions contain approximately 30,659 whitespace-delimited words and 144 distinct canonical source IDs (39 shared across all three). All 69 themes and 576 claims remain mapped; the full manuscripts have 1,008 footnote definitions and passed a direct lexical consistency check. The [reading map](READING_AND_REVIEW_MAP.md) was refreshed against the same pinned revision. These checks do not establish scientific accuracy, independent review, or publication readiness.

[Core reasoning and productivity recheck](REASONING_PRODUCTIVITY_RECHECK_2026_12_08.md) documents the distinct 92-physician management trial and five-center scribe cohort, including time trade-offs, nonadditive measures, correction metadata, and a proposed service-evaluation design. The pinned core docket and reading map require refresh after these manuscript changes.

[Core mental-health evidence recheck](MENTAL_HEALTH_RECHECK_2026_12_09.md): human safety-layer requirements, uncertain pooled effects, comparator choice and accountable service commissioning. C579–C581; independent appraisal remains pending.

[Existing-care harm and workforce recheck](BASELINE_HARM_AND_WORKFORCE_RECHECK_2026_12_09.md): C582/E827 and the missing E219 professional footnote; proposes matched service evaluation without treating historical harm as AI-preventable.

## Pinned core review coverage, including passages without footnotes

The [core review package](core-review/README.md) provides exact pinned passage locations, every classified core prose/list/table unit, lexical cue routing for units without canonical footnotes and deterministic reproduction. Reviewers must assess actual assertions, not merely citation presence; all units are unreviewed. Historical citation-only dockets remain available.
