# Core review coverage and uncited-passage routing

This package complements the [previous core citation docket](../CORE_REVIEW_DOCKET_CURRENT_2026_12_08.md), which remains historical, and the broader [passage impact index](../../../evidence/living/impact/passage-index/README.md). It inventories the actual ten numbered chapters in each edition plus the policymaker executive synthesis. Every classified prose paragraph, list item and table row is a review unit, whether or not a canonical citation is present. It keeps exact Git commit and blob identities, line ranges, chapter, excerpt, canonical and other footnotes, explicit claims, source-related claim candidates, proposed reviewer packages and lexical cues. The full passage, not the excerpt, is the unit of human appraisal.

The `cueUncited` count uses broad numerical-expression and research/decision-language patterns to prioritize manual review. Cues can flag hypothetical calculations, ordinary proposals or appropriately uncited material; they can miss actual empirical claims. A canonical footnote is not proof of support. No automatic citation assignment, certainty grade, removal, scientific sign-off or legal assessment is made. All units remain unreviewed; never copy generated status over an actual independent review. The parser is a bounded ATX Markdown approximation, not a renderer: contiguous prose and list/table boundaries are used, comments and fenced code are excluded and counted, and nested or unusual Markdown may require manual interpretation. Line coverage is not prose support.

## Reproduction

From the repository root, with the exact pinned revision available in local Git history:

```sh
node blueprint/editorial/test-core-review-model.mjs
node blueprint/editorial/core-review-cli.mjs check
node blueprint/editorial/core-review-cli.mjs verify
# Only this explicit command rewrites the generated queue and report:
node blueprint/editorial/core-review-cli.mjs generate <40-character-commit-sha>
```

The CLI reads pinned Git objects (no network, no shell expansion) and verifies the commit and book blob identity. `check` reconstructs the historical snapshot, not an assessment of unpinned HEAD drift. To create a current candidate after material changes, pin the new revision and regenerate. The pure compiler and fixture tests were run in isolated JavaScript; native filesystem/Git CLI execution and independent review remain pending. The [report](REPORT.md) and [queue](QUEUE.json) are review preparation only.

## 9 December refresh

The current [report](REPORT.md) and [queue](QUEUE.json) are pinned to 526e55d51fc7c07372f466db10679af85954575e, following PR #276. The preceding f940cbcd1e94847591c95a7f7702fa15aba6a9ec checkpoint is historical. The preceding 8c212cd3417ef32bea0336f7fcf8a0712ca69b57 checkpoint is historical. The preceding 482-unit docket is preserved by [its exact Git revision](https://github.com/KAVentures/healthcare-2040/tree/27e40474c4d55305b75a17ab4162c7cb67b0ec60/blueprint/editorial/core-review). The current queue includes 491 units, all awaiting human review. Scope, cue and inference limitations remain unchanged.

The [quantitative illustration recheck](QUANTITATIVE_CHECK.md) verifies five fictional core examples and records assumptions requiring reviewer attention. It does not establish empirical validity.

## Current pinned core review — after PR #287

The regenerated queue and report pin [57213246d46d](https://github.com/KAVentures/healthcare-2040/tree/57213246d46d44d49efd666363339ffe04264f32) and supersede the earlier snapshot. 498 classified review units; 173 with canonical citations, 325 without, including 144 with broad lexical cues. 27 core fixture assertions and deterministic replay passed. See [standalone assumptions repair](STANDALONE_ASSUMPTIONS_2026_12_09.md). The counts do not measure scientific accuracy or publication readiness.

## 10 December refresh — after PR #289

The current queue and report pin [8f6d6129d7d6](https://github.com/KAVentures/healthcare-2040/tree/8f6d6129d7d61ab160bc0600c4f6819856befe39). 507 review units; 180 with canonical footnotes, 327 without (146 with broad lexical cues); 164 distinct source IDs. All units remain unreviewed. Exact pure compiler replay and 27 fixture assertions passed; native Git CLI and independent appraisal pending. The 498-unit snapshot is historical.

## 11 December refresh — after PR #293

The current queue and report pin [c3634de6aeb4](https://github.com/KAVentures/healthcare-2040/tree/c3634de6aeb436505bd9bcc0432b99ca6dee9178). 516 classified units, 188 with canonical footnotes, 328 without (146 with broad lexical cues), 167 distinct source IDs. All units remain unreviewed. Exact pure compiler replay and 27 fixture assertions passed. The previous delirium snapshot is historical. No native CLI execution, independent semantic review, audience testing or publication approval claimed.

## 15 December 2026 — separate the release core from extended books

The historical `QUEUE.json` and `REPORT.md` index the numbered chapters of `BOOK.md`, not the shorter public-facing `CORE.md` manuscripts. Do not use their unit counts as release-core coverage. The CLI now supports an explicit `CORE` scope, including the policy chapter 4A; its independent output paths preserve existing historical book snapshots. Run from the repository root after selecting an exact candidate commit:

```sh
node blueprint/editorial/core-review-cli.mjs generate <40-character-commit-sha> . CORE
node blueprint/editorial/core-review-cli.mjs verify <40-character-commit-sha> . CORE
```

The short-core files must be generated and verified against the actual candidate before circulation. No independent review or publication approval follows from this correction. The optional extended editions retain their separate review obligations.

## 15 December 2026 — release-core review snapshot

The exact short-core candidate is pinned at [d15a0c26bf84](https://github.com/KAVentures/healthcare-2040/tree/d15a0c26bf841ba26d6885972e1b9cfd4bbc3241). [CORE_REPORT.md](CORE_REPORT.md) and [CORE_QUEUE.json](CORE_QUEUE.json) are generated by the repository's actual compiler with scope CORE, including policy chapter 4A. The historical extended-book dossier remains separate.

| Edition | Narrative words | Units | Canonically cited units | Cue-bearing units without canonical footnote |
|---|---:|---:|---:|---:|
| policymakers | 9670 | 159 | 22 | 80 |
| healthcare-professionals | 2711 | 53 | 9 | 17 |
| public | 2676 | 57 | 8 | 10 |

269 units, 39 with canonical footnotes, 230 without; 107 of the latter have lexical cues. Among those 107, 21 have an explicit HTTP(S) URL and 1 a direct local canonical-source link (categories can overlap); these are routing observations, not proof of citation support. There are 26 distinct canonical footnote source IDs, 7 shared by all three cores. All units remain unreviewed. 31 exact fixture assertions passed; deterministic live compilation reproduced byte-for-byte in isolated JavaScript using retrieved Git blobs and canonical inputs. Only ESM module import/export wrappers and the test CLI entrypoint were adapted to the runtime. Native filesystem/Git CLI execution remains outstanding.

Prioritize the consumer-AI evidence and correction, the new E090 correction, clinical reasoning comparator distinctions, then the expected-effects table and the numerical service examples. Review external and local source links as well as canonical footnotes. Do not equate uncited units with unsupported claims; many are proposals, scenario inputs or tables. The freeze is a review candidate, not final publication approval.

## 15 December 2026 — revised candidate after clinical evidence reconciliation

The current short-core report and queue pin [92739976d00d](https://github.com/KAVentures/healthcare-2040/tree/92739976d00dae7dfab0d99988c5d435681733d6) and supersede the earlier d15a0c26 snapshot. 269 review units; 39 canonically cited; 107 with lexical cues and no canonical footnote. All remain unreviewed. Exact pure compiler replay and 31 fixture assertions passed in isolated JS; native CLI and independent appraisal pending. All six core/extended manuscripts passed the actual repository footnote-integrity function. See [clinical comparator reconciliation](../CORE_FIRST.md#15-december-2026--clinical-comparator-and-source-text-reconciliation) for the evidence changes. No numerical reliance on E090 in core planning until correction reconciliation. This is not a final release.

## 15 December 2026 — economic sensitivity and global screening candidate

The revised short-core dossier pins [14c95fc3337f](https://github.com/KAVentures/healthcare-2040/tree/14c95fc3337fe7c624a673f8209b5d8d64fd4868) and supersedes the earlier snapshot. 269 review units; 39 canonically cited; 107 with lexical cues and no canonical footnote. All remain unreviewed. Exact pure compiler replay and 31 fixture assertions passed in isolated JavaScript; all three revised core manuscripts passed repository footnote-integrity checks. A separate 57 arithmetic assertions checked the stated scenario corners, budgets and selected new denominator/workload calculations; no empirical calibration or price verification claimed. See [economic and global evidence review](../CORE_FIRST.md#15-december-2026--economic-assumptions-and-novelty-challenge). The prior E090 correction, independent appraisal, real audience feedback, and native Git/filesystem execution remain outstanding. The viewpoint's closer prior-art comparison is targeted, not systematic. No final release approval.

## 15 December 2026 — reader layout and balanced version-specific evidence

The short-core review candidate is pinned at [c957bed5dc2c](https://github.com/KAVentures/healthcare-2040/tree/c957bed5dc2ce7eba62f3bf167d99ab5d0838480). The policy application matrix has been converted into fourteen readable sections, preserving all 84 cells after evidence corrections. Consumer AI references now distinguish 1,298 recruited adults from 2,400 simulated responses and the verified April publisher correction (figure-axis labels only); the 2026 prospective sepsis model evaluation is included alongside the older external validation, with explicit exclusions, local tuning, predictive values and absence of an outcome evaluation. E090's December correction remains inaccessible; its original estimates remain flagged in the registry. The exact release-model checks passed 1,796 assertions without errors or warnings; cross-edition review-map checks passed 48 assertions; core fixture checks passed 31 assertions and deterministic replay. These are isolated JavaScript executions of repository models using Git blobs, not native filesystem/CI runs or independent scientific appraisal. All review units remain unreviewed. Actual rendering, independent clinical and economic review, audience feedback and final author approval remain outstanding.

## 16 December 2026 — E090 correction reconciled

Current review candidate: [2f8fdd5e6e7b](https://github.com/KAVentures/healthcare-2040/tree/2f8fdd5e6e7bbed318323cf553903b6fb1f4fde1). The 12 December author correction text was retrieved and reconciled with Table 2: 178 AI-assisted and 197 conventional-resource physician cases, 375 total. No effect-estimate revision is described. The original effect estimates are restored with explicit simulated-task and independent appraisal limits. The registry and packets were regenerated: 1,796 structural assertions, 48 map assertions and 31 core fixtures passed; deterministic core replay passed. Publisher PDF visual rendering remained unavailable. The historical 15 December correction access blocker is superseded; independent scientific appraisal, native execution, actual reader feedback, rendered exports and author approval remain outstanding.

## 20 December 2026 — consolidated policy core

The [current short-core dossier](CORE_REPORT.md) pins [8fda1b934e6d](https://github.com/KAVentures/healthcare-2040/tree/8fda1b934e6d70e4d9d26019aea3c35f200c74a3), replacing the historical 16 December snapshot. There are 257 units (44 with canonical footnotes, 85 with lexical cues but without canonical footnotes), all unreviewed. The unchanged repository compiler and all 31 fixture assertions passed in Node using the pinned Git blobs; deterministic output replay and manuscript footnote integrity passed for the three cores and the full relocated chapter. Native verification against the actual Git history and all full release checks remain pending. The [companion scope](COMPANION_SCOPE.md) includes the complete planning chapter, central argument and acceleration framework in the review gate without counting them as generated core units.

## 20 December 2026 — reader-path source and voice refresh

Current pinned revision [a954793ee9c3](https://github.com/KAVentures/healthcare-2040/tree/a954793ee9c309eff091c1fd27ef958e7031e220); previous 8fda1b934e6d freeze is historical. The unchanged repository compiler produced 257 unreviewed units (44 canonically cited; 83 with lexical cues and no canonical footnote); 31 fixture assertions and deterministic replay passed in Node on retrieved exact blobs, and all three cores and the planning chapter passed footnote integrity checks. The [companion scope](COMPANION_SCOPE.md) also pins the US companion and extended US companion for independent review before distribution. The [source checks](../READER_PATH_SOURCE_CHECK_2026_12_20.md) retain access limitations. Native Git-history CLI, full release tests, rendering and independent review remain outstanding.
