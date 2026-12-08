# Evidence register audit

This directory contains a reproducible offline structural audit and a dated snapshot. It extends rather than replaces evidence/living/validate.py.

Run from repository root:

    python evidence/audit/audit.py

The audit counts source and claim records, checks duplicate IDs and missing references, reports repeated primary URL strings, identifies claim statuses and certainty labels, and records which claims appear in the chapter-theme registry. It does not retrieve sources, establish study identity, adjudicate bias, verify factual assertions, or inspect whether a manuscript's prose accurately reflects every claim. Identical URL strings are a clue to duplicate sources, not a full deduplication method. Distinct URLs can refer to the same study.

The committed snapshot was generated during editorial work using a separate JavaScript inspection of the exact source records and updated registries. The Python implementation is supplied for reproduction and has not been executed in this session. Never interpret a structurally valid register as independently reviewed evidence.

See [review queue](REVIEW_QUEUE.md) for substantive verification priorities.

## Snapshot freshness

After the cross-setting transition increment E328–E334, C159–C163 and T11 were added to the live registers. Previously committed review-assignment and dependency snapshots predate those additions; they must not be interpreted as complete coverage of the updated live registers. Independent review remains pending.

The regional network increment added E335, E336, E337, E338, E339, E340, C164, C165, C166, C167, C168 and T12. Dated audit, assignment and dependency snapshots remain stale until independently regenerated; live registers are the source of record.


## Reproducible release snapshot generation

The release generator now refreshes structural audit, source-impact inventory, assignment index and five reviewer packets from live canonical registers, replacing the stale snapshots described above. Run from repository root with Node.js:

    node evidence/audit/release-cli.mjs check
    node evidence/audit/release-cli.mjs verify
    node evidence/audit/release-cli.mjs generate

The default check is read-only and fails if a generated output differs, including changed claim text in packets. Generate writes only generated artifacts, not canonical sources, claims or assignments; update assignments explicitly before generation when links change. The exact pure functions were executed during preparation (716 structural assertions), including negative cases for stale links and missing assignments. The filesystem CLI and independent reproduction have not been executed. A valid snapshot is not independent appraisal. [Review packets](packets/README.md) · [Appraisal form](APPRAISAL_FORM.md). Current inventory: 340 sources, 168 claims, 12 recommendations, 12 themes. 24 claims lack a theme link and 7 repeated locator groups require editorial review.

## Structured reviewer intake

[Review intake](REVIEW_INTAKE.md) adds a separate read-only validator for a proposed reviewer record, with stale-claim, partial-access and non-promotion checks. It is not a substitute for human appraisal.


## Administrative increment snapshot status

E341–E346, C169–C174 and T13 have been added to the canonical registers and proposed assignments. Generated snapshots and reviewer packets must be refreshed with the release CLI; existing generated files predate this increment. No independent review completed.

## Rural increment snapshot status

E347–E353, C175–C180 and T14 are registered, with all new claims assigned to proposed review packages. E300 is reused for the WHO integration guide. Generated snapshots remain stale until the release generator is run. No independent review completed.

## Mental healthcare increment snapshot status

E354–E359, C181–C185 and T15 are registered; E189/C060 reused for Therabot. Generated snapshots remain stale until the release generator is run. Indexed-only access and independent review limitations recorded.

## Current release regeneration — 1 December 2026

The release generator was run against the exact canonical registries in an isolated JavaScript execution. Eleven missing proposed review assignments were added for C186–C196 and the nine outputs were regenerated. The current inventory is 432 source records, 196 claims, 12 recommendations and 16 themes; 196 claims have proposed review assignments. Seven repeated primary locator groups remain visible for deduplication review. 23 claims have no registered theme link. 900 structural checks passed. Legacy snapshot filenames are retained for link stability; their contents describe the current registry at generation rather than an immutable historical snapshot. These are structural checks, not independent review or scientific validity. The filesystem CLI was not executed in this session.

## Chapter coverage and stable source identities — 1 December 2026

All 24 previously unlinked claims now appear with their registered source footnotes in actual chapters in all three audience editions (72 explicit chapter–claim links). The theme registry contains 19 themes and every one of the 196 registered claims has a chapter-theme link and a proposed independent-review assignment. The earlier figure of 23 represented claims with no registered downstream link of any kind; one additional claim already had a recommendation link but lacked a theme. All nine generated outputs were refreshed. The exact pure release model passed 926 structural assertions, including invalid-alias rejection and union-of-dependents checks.

The seven same-primary-locator groups are explicitly declared in [SOURCE_ALIASES.json](SOURCE_ALIASES.json). Stable source IDs and their individual extraction notes remain intact. There are 432 registered records and 425 distinct primary locator strings, not necessarily 425 independent publications or studies. Corrections to a declared shared identity should be considered against the union of affected claims, recommendations and themes. No certainty grade or independent appraisal was changed. Different locators of the same study may still require reconciliation. Full checkout CLI execution remains outstanding.

## 3 December 2026: selected source reconciliation

E467–E468 register earlier companion reports of MASAI (E026); E469–E474 register six official FHIR R4 specification pages and E475–E477 three Swedish statutory identities. The latter nine resolve nine of the 39 local footnote identity candidates recorded in the [previous source-check audit](../../implementation/infrastructure/context-exchange/REFERENCE_INVENTORY.md). No new claim certainty or independent appraisal is asserted. The canonical source register has changed: generated release snapshots and review packets must be regenerated from a checkout before release.

## Updated structural release inventory — 3 December 2026

The exact release model was executed against the current canonical source, claim, recommendation, theme, assignment and alias registries. It passed 1,030 structural assertions, with zero compile errors or warnings. Inventory: 484 source records, 477 distinct primary locator strings, 201 claims, 12 recommendations, 20 themes, 7 declared alias groups, and zero claims without registered downstream links. The three changed generated snapshots were refreshed; the assignment index and five reviewer packets already matched. There are 266 sources without registered graph dependents; some support prose or related documents rather than registered claims. This is not a measure of citation completeness or clinical validity. Native filesystem CLI and independent appraisal remain outstanding.

E478 records a published Swedish modeled economic analysis; E479–E484 reconcile seven Swedish source-check footnotes into six source identities. An erroneous unrelated correction locator for E468 was withdrawn. The original 39-key local reference queue now has 23 keys pending. No new claim grade or clinical authority is asserted.

## International identity and assisted-care update — 3 December 2026

E485–E507 resolve the remaining 23 local keys from the historical 39-key source-check queue. All 54 footnotes in the four selected source-check documents now link to existing source IDs; lexical checks detected no missing, duplicate or unused definitions. Five international pages were verified by indexed official identity rather than substantive direct HTML retrieval. E508–E510 separately register national utilization, rural comparative service-bundle evidence and a viewpoint; no new claim grade is asserted. The release model compiled without errors or warnings and passed 1,082 structural assertions: 510 source records, 503 distinct primary locator strings, 201 claims, 12 recommendations, 20 themes, seven alias groups and zero claims without registered downstream links. There are 292 sources without registered graph dependents; some support prose. The three changed generated structural snapshots were regenerated from the exact canonical registries. Native filesystem CLI and independent scientific review remain outstanding.

## Administrative evidence update — 3 December 2026

E511 registers a selected prospective note-quality pilot and E512 an indexed scoping review. E342 and E344 are reused, with primary-table arithmetic and unresolved reporting discrepancies preserved in the [administrative extraction](../../research/evidence-pilots/administrative-workflows/EXTRACTION.md). The release model compiled with zero errors or warnings and passed 1,086 structural assertions: 512 sources, 505 primary locator strings, 201 claims, 12 recommendations, 20 themes, seven alias groups, zero claims without registered downstream links, and 294 sources without registered graph dependents. Three changed structural snapshots were regenerated from exact canonical registries; the assignment index matched. Native filesystem CLI and independent appraisal remain outstanding.

## Version-pinned independent-review preparation — 3 December 2026

The [review freeze](review-freeze/README.md) preserves the candidate after PR #67. The 23 selected documents contain 3,253 Markdown lines, 429 one-line definitions (428 linked to existing canonical IDs and one intentionally unrelated citation in a correction note), 489 anchors, 246 distinct cited source IDs and 250 explicit claim-line occurrences for 141 claims. All 201 claim records have frozen proposed assignments, including 42 first-pass. Twenty of 130 recognized relative target paths were retrieved in the bounded connector pass; the native CLI can check all targets from a checkout. The pure model passed 140 adapted assertions; native CLI and full checkout audit remain unexecuted. No independent review or publication approval.

## Follow-up selected audit — 3 December 2026

The [follow-up audit](review-freeze/FOLLOWUP_AUDIT_20261203.md) closes the frozen candidate's 110 remaining relative destinations (130/130 total) and checks 442 recognized canonical source-link fragments. At the newer pinned revision, all 43 homepage-linked reviews were rescanned (2,877 lines, 502 linked definitions, 734 uses, 408 distinct cited IDs, zero recognized structural issues). DOI/PubMed/PMC comparison found 326 occurrences in 306 definitions, all matching assigned identity lines; three shared matches belong to declared E128/E308 alias group. External identity and source support, the full checkout and independent appraisal remain open.

## Service continuity evidence — 3 December 2026

E513–E517 register four historical observational reports and one official guidance resource. The [extraction](../../research/evidence-pilots/service-continuity/EVIDENCE.md) preserves missing reporting timestamps, differing endpoint denominators and access limits. The release model passed 1,096 structural assertions with no errors or warnings: 517 source records, 510 distinct primary locators, 201 claims, 12 recommendations and 20 themes. Three generated structural snapshots were regenerated; independent scientific appraisal remains outstanding.

## Prevention participation evidence — 3 December 2026

E518 and E519 register a secondary report and a protocol from the same NCT05056376 trial family as E239 and E240; the latter records have updated identity and access notes. See [the dated extraction](../../research/evidence-pilots/prevention-participation/EVIDENCE.md). The structural release model passed 1,100 assertions with no errors or warnings: 519 sources, 512 distinct primary locators, 201 claims, 12 recommendations and 20 themes. Three generated structural snapshots were regenerated; clinical and methods appraisal remains outstanding.

## Retained competence evidence — 3 December 2026

E390 was rechecked against indexed primary material; E520 is its linked correction (not a separate trial), E521 the prospective sequential counterevidence, E522 a contemporaneous randomized trainee-assistance trial, and E523 a review of related randomized trials. See [the dated extraction](../../research/evidence-pilots/retained-competence/EVIDENCE.md). The structural release model passed 1,108 assertions with no errors or warnings: 523 sources, 516 distinct primary locators, 201 claims, 12 recommendations and 20 themes. Three generated structural snapshots and reviewer packet B were refreshed. The three current audience manuscripts and the new evidence note passed the selected lexical citation check; the previous frozen reviewer candidate remains historical and requires drift review. Corrected supplementary analysis, full-text access and independent appraisal remain open.

## Stewardship and treatment access — 3 December 2026

E323 and E353 were rechecked; E524 registers the Tanzanian randomized package. See [the dated comparative evidence extraction](../../research/evidence-pilots/stewardship/EVIDENCE.md). The structural release model passed 1,110 assertions with zero errors or warnings: 524 sources, 517 distinct primary locators, 201 claims, 12 recommendations and 20 themes. Three generated structural snapshots were regenerated. The three current manuscripts and new evidence note passed the selected lexical citation check. The prior frozen candidate remains historical; primary full-text and supplement appraisal, independent review and clinical validation remain outstanding.

## Evidence translation and audit-feedback version check — 3 December 2026

E525 registers the June 2026 version of the review already recorded as E242; these are one review family, not independent evidence. The [dated extraction](../../research/evidence-pilots/evidence-translation/EVIDENCE.md) preserves headline estimates, a five-study risk-category residual and an unresolved inconsistent prescribing-specific row in the earlier indexed review. E128/E140/E308 identify the same learning-system guidance synthesis. The release model passed 1,112 structural assertions with zero errors/warnings: 525 sources, 518 distinct primary locators, 201 claims, 12 recommendations and 20 themes. Three generated structural snapshots were regenerated. A selected lexical citation check covered the three current audience manuscripts and the new evidence note. Full version comparison, independent appraisal and local clinical validation remain outstanding.

## Language access and completed communication — 3 December 2026

E526–E531 register six studies of written translation and human interpretation. The [dated extraction](../../research/evidence-pilots/language-access/EVIDENCE.md) distinguishes sentence, instruction-set, paired-section, participant and error denominators, preserves a rounded noninferiority boundary, and reports conditional all-assigned comprehension bounds. The release model passed 1,124 structural assertions with zero errors/warnings: 531 sources, 524 distinct primary locators, 201 claims, 12 recommendations and 20 themes. Three generated structural snapshots were regenerated. A selected lexical citation check covered the three current audience manuscripts and the new evidence note. Independent appraisal, full-text and supplementary-data verification and real-world clinical validation remain outstanding.

## Current reviewer workbench — 3 December 2026

The [new workbench](reviewer-workbench/README.md) pins the post-PR76 revision and preserves the historical freeze. All 201 claims and 42 first-pass assignments have exact registered wording/source packets. Selected lexical coverage: 57 documents, 5,664 lines, 900 linked definitions, 1,168 anchors and 609 candidate lines, no recognized structural issues. Nine source records changed and 19 were added; seven claims directly reference changed records. Of 322 sources without a direct claim link, 259 have selected lexical hits and 63 do not. This is a different denominator from the broader release graph. Four claims have neither explicit nor source-related candidates in the selected scope. The 27 adapted regression assertions passed and committed queues match the recomputation. Native CLI, full checkout, independent appraisal and reviewer appointment remain outstanding.

## Bounded claim integration — 3 December 2026

The [integration supplement](claim-integration/README.md) adds C202–C227 from existing dated pilot extractions and explicit pointers for C074/C082/C084/C106 after indexed-source recheck. The canonical graph contains 531 sources, 227 claims, 12 recommendations, 20 themes, 790 nodes and 619 edges; 288 sources lack registered graph dependents. Release model: 1,124 structural assertions, zero errors/warnings. The two new evidence documents have 58 linked definitions and 61 anchors, with no recognized structural issues. 140 additional adapted checks passed. Five additional selected documents locate 38 of 63 previously unmatched sources; 25 remain unresolved. Historical workbench preserved. No independent review, certainty upgrade, full-text reappraisal or clinical authorization.

## Endpoint-transfer evidence and reference routing — 3 December 2026

The [reference-resolution supplement](reference-resolution/README.md) adds seven claims (C228–C234), preserves the oncology abstract/Results discrepancy and distinguishes process and clinical outcomes. The earlier 63 unlocated sources have 50 recovered existing locations and 13 new scope-note citations, not 63 recovered historical citations. The current registry has 531 sources, 234 claims, 12 recommendations and 20 themes, with 1,124 structural checks passed. Five updated evidence/manuscript documents have 387 linked definitions and 419 anchors; no recognized structural issues. Independent appraisal and whole-repository coverage remain outstanding.

## Publication identity recheck — 6 December 2026

The [bounded identity review](PUBLICATION_IDENTITY_RECHECK_20261206.md) records four verified duplicate-publication pairs across eight source records and the directly dependent claim sets. Stable source IDs and primary locator lines remain unchanged. Formal alias registration and regenerated reviewer artifacts remain pending; do not interpret source counts as independent evidence.

## 6 December 2026: validated publication-identity integration

The four identity pairs in the [dated review](PUBLICATION_IDENTITY_RECHECK_20261206.md) are now formally declared. Exact primary-locator matching remains the default. Cross-locator groups require an explicit shared DOI or PubMed identifier on every member's first bibliographic line; a matching identifier only in a contextual note does not suffice. The original primary locators and stable IDs are preserved. Executed the exact pure release model against pinned registers at `7aff19b5138ce3090da601b2bbeb8207b5181bb6`: 1430 structural assertions passed, zero compile errors/warnings, 670 source records, 317 claims, 11 declared identity groups, and 661 distinct primary locator strings. All nine generated outputs were regenerated. Counts are not independent publications or clinical effects. Native checkout CLI, external scientific appraisal and rendered-book review remain pending.

## Source-integrity triage — 6 December 2026

The [source-integrity queue](SOURCE_INTEGRITY_TRIAGE.md) consolidates 16 selected previously documented corrections, source discrepancies and protocol/report limitations. Direct claim and theme dependencies and manuscript footnote uses were resolved at a pinned revision. The queue retains explicit restrictions and required next verification steps; it does not assert independent appraisal, misconduct or final correction resolution.

## 7 December 2026: reproducible structural checkpoint

At pinned input revision [c6e66c0d679e](https://github.com/KAVentures/healthcare-2040/tree/c6e66c0d679e8f24af04fb8e0fdb37b1567ccf23), the repository's existing pure release model was executed against the exact canonical registries in an isolated JavaScript environment. The compiler reported zero errors and zero warnings; 1650 structural assertions passed. All 9 generated outputs were compared byte-for-byte; one differed and was regenerated from the model. The registry includes 780 source records (771 distinct primary locator strings), 503 claims, 60 themes and 12 recommendations. The filesystem CLI and independent reproduction were not run. These checks do not establish completeness of primary evidence, scientific validity, accessibility, independent appraisal or clinical authorization.

## 8 December 2026: epilepsy and current release regeneration

At pinned input revision [6611c8b13911](https://github.com/KAVentures/healthcare-2040/tree/6611c8b139117290ce312a05a47cfeeba090e861), executed the existing pure release model against the exact canonical registries in an isolated JavaScript environment. Zero errors and 0 warnings; 1674 structural assertions passed. Compared 9 generated outputs byte-for-byte; 6 differed and were regenerated. Canonical inventory: 518 claims, 62 themes, 12 recommendations and 792 source records. This is a structural checkpoint only; no native filesystem CLI execution, independent replication, clinical appraisal or complete prose citation audit is claimed.

## 8 December 2026: tuberculosis integration checkpoint

Executed the exact existing pure release model with proposed post-integration canonical records from pinned main revision 138da63b7795279c78b737f1c76e236ebd87342a. 1684 structural assertions passed; 0 errors and 0 warnings. All nine generated files were produced from the model. Five documents were checked for one definition and at least one use of each new source. Canonical inventory: 526 claims, 63 themes and 797 source records. Native filesystem CLI, complete prose audit and independent scientific appraisal not performed.

## 8 December 2026: HIV continuity and evidence checkpoint

Rechecked existing E350 against full primary HTML; registered E798–E801 and C527–C534. Exact existing pure models executed against proposed canonical records: 1692 evidence assertions and 48 editorial assertions passed; 0 evidence errors, 0 warnings, 0 editorial errors. Regenerated nine release artifacts and reading map. 801 source records, 534 claims, 64 themes, 214 heading references, 930 manuscript footnote definitions. Parent revision da30d15f23db8bcef5da29c54d82fd7680ec2612. No native filesystem CLI, complete prose-support audit, independent appraisal or clinical authorization.

## 8 December 2026 — retrospective E350/C177 reconciliation

Updated the older claim and rural evidence review after recovery of full VITAL HTML. Regenerated the changed release outputs with the existing pure model: 1692 structural assertions, 0 errors and 0 warnings. Recorded alternate-threshold inference issue in the source-integrity queue. No new claim IDs or certainty upgrade; independent appraisal and native CLI reproduction remain outstanding.

## 8 December 2026 — malaria integration checkpoint

Parent revision 6b0abb03f8dbda063de37c38ed91a3424cbcc716. Registered E802–E805 and C535–C541; 1700 evidence and 48 editorial assertions passed using exact existing pure models; 0 errors, 0 warnings and 0 editorial errors. Generated nine release artifacts and reading map; 805 sources, 541 claims, 65 themes. Dated WHO estimates and report inconsistencies retained. No native CLI execution, independent appraisal or clinical authorization.

## 8 December 2026 — hepatitis C service delivery

Parent revision d940466bc2c78c5495fb58d7965e34775f1fd3a2. Registered E806–E809, C543–C549 and T66. 1708 evidence and 48 editorial assertions passed using exact pure models; 0 errors and 0 warnings. Regenerated release artifacts and reading map; 809 sources, 549 claims and 66 themes. Targeted primary HTML/official summary extraction, not independent appraisal, full supplement review or clinical authorization; native filesystem CLI not executed.

## 8 December 2026 — active comparator and audit correction

Parent revision 87ee1fa0ee757e594a59be5f3a02d95d4637e544. E810–E811 and C550–C551 extend T66 with conventional colocated care and observational testing logistics. 1712 evidence and 48 editorial structural assertions passed using exact pure models; 0 errors and 0 warnings. 811 source records, 551 claims and 66 themes. Independent appraisal and native CLI execution remain pending. A historical tuberculosis checkpoint incorrectly printed zero source records; the pinned post-integration revision bad4b4491cdf6fd7bf2631687a0b8c2b0bcdabc0 contains 797 unique E headings and a generated snapshot with source_records=797. Corrected the prose only; no independent study count is implied.

## 8 December 2026 — community fall prevention and functional independence

Parent revision 0cd50eca5fd43f3125f5b04d2e27df3e5978499a. Registered E812–E815, C552–C559 and T67. 1720 evidence and 48 editorial structural assertions passed using exact pure models; 0 errors and 0 warnings. Regenerated release artifacts and reading map; 815 sources, 559 claims and 67 themes. Safe Step and eSTEPS full-text access blocked; primary abstract/indexed results inspected. No independent appraisal, full supplement review, native filesystem CLI execution or clinical authorization.

## 8 December 2026 — sickle cell continuity and accountable innovation

Parent revision 4e5fc76812884614fd62c9f35bf62a5ca5166c60. Registered E816–E821, C560–C568 and T68. 1732 evidence and 48 editorial structural assertions passed using exact pure models; 0 errors and 0 warnings. Regenerated release artifacts and reading map; 821 sources, 568 claims and 68 themes. Dated US authorization/withdrawal and clinical-study denominators preserved; indexed exa-cel direct access blocked; source inconsistencies queued. No independent appraisal, full supplement review, native filesystem CLI execution or clinical authorization.

## 8 December 2026 — breast-screening primary outcomes and comparator recheck

Parent revision 10751838099f7f2410b57d8b731f1a69706db8bf. Rechecked C007/E026 and registered E822–E824, C569–C574 and T69. 1738 evidence and 48 editorial structural assertions passed using exact pure models; 0 errors and 0 warnings. Regenerated release artifacts and reading map; 824 sources, 574 claims and 69 themes. Indexed primary/reproduced abstracts and DENSE direct PubMed abstract inspected; no full independent appraisal, native CLI run or clinical authorization.

## 8 December 2026 — medication economics and correction identity recheck

Parent revision 4629b706b36c23735941de1b23cb522b39b392de. Registered E825–E826 and C575; strengthened C349 and E236-related limitations. 1742 evidence and 48 editorial structural assertions passed, 0 errors and 0 warnings. 826 sources, 575 claims and 69 themes. Corrected PINCER abstract and linked model abstract, LOOP correction metadata inspected; exact correction texts and full model not retrieved. No independent appraisal, native CLI run or release authorization.

## 8 December 2026 — core argument source recheck

Parent revision 6a1ed0621ef4ea063a06cd994804079c92cd9a00. Rechecked E006, E038, E121/E155 and C006, C013, C046–C047; registered C576 on secondary time uncertainty. Updated all three core manuscripts and linked [source recheck](../../blueprint/editorial/CORE_ANCHOR_RECHECK_2026_12_08.md). 1742 evidence and 48 editorial structural assertions passed; 0 errors and 0 warnings. 826 sources, 576 claims and 69 themes. Primary PubMed, PMC HTML and official summary inspected as documented; full Kenyan HTML and independent review unavailable. Native CLI not executed.
