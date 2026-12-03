# Retrospective prose reference programme

**Status: incomplete editorial migration.** The three integrated manuscripts and a first set of policy and evidence companions have been migrated from existing source and claim IDs to reader-facing Markdown footnotes. The sources themselves retain their previously documented appraisal status. No blanket verification or complete coverage is claimed.

## Run the structural audit

From the repository root:

```sh
node evidence/audit/prose-reference-audit.mjs . > /tmp/healthcare-2040-prose-references.json
```

The report inventories Markdown outside evidence infrastructure and .github, detects missing or duplicate definitions, orphaned definitions and known claim/source IDs without corresponding footnotes, and flags a limited set of uncited factual passages for manual review. A nonzero exit indicates structural errors, not an assessment of clinical accuracy. The audit has been exercised on three synthetic fixtures during preparation; the filesystem-wide command has not yet been executed against a checkout.

## Retrospective work order

1. Integrated manuscripts: inspect every factual paragraph, including claims lacking IDs; check citation placement, source identity and claim alignment.
2. Audience companion chapters and national policy recommendations: reconcile shared claims against the books.
3. Evidence reviews and source discovery notes: recover exact DOI, PMID, title, version, date and access status; identify overlapping study families.
4. Country and legal roadmaps: use current primary government and statutory sources; retain jurisdiction and effective dates.
5. Implementation guidance and working papers: distinguish empirical claims, standards, proposals and reproducible synthetic model results.
6. All remaining narrative Markdown: inspect uncited factual passages, including figures, tables and appendices. For each unresolved claim, find the actual source or remove/qualify the assertion; do not attach a merely related citation.
7. Refresh the release audit and obtain qualified independent appraisal. Require a second reviewer for high-stakes clinical and legal claims.

A reference definition is not proof of claim support. Automated pattern checks cannot find every implicit assertion, detect citation laundering or establish source accuracy. Human source-by-source verification is required before publication. Keep the claim ledger, source registry and document footnotes consistent. Supplemental sources not yet in the canonical register require extraction and appraisal rather than silent promotion.

## Retrospective expansion — 1 December 2026

The 43 evidence reviews linked from the repository homepage now have document-level reference sections, including 40 migrated in the second retrospective wave. Six jurisdiction/context implementation plans, the national decision cards and the transportability framework also received footnotes. The migration preserved existing narrative claims, source IDs, citation locators and evidence limitations. Registered sources were mapped by exact IDs, explicit inclusive ranges or unambiguous exact URLs. Where an existing source locator did not uniquely resolve against the first-line canonical source entry, a local footnote retains the locator rather than creating a new canonical source record or inventing metadata.

`[^hc-local-NNN]` references are provisional. They identify an existing locator, not necessarily a distinct study or an unregistered publication. Resolve each against the full canonical register, reconcile alternate DOI/PMID/publisher URLs and overlapping study families, then verify authoritative bibliographic metadata, source accessibility, actual claim support and status. Replace with the appropriate canonical ID only after identity is established. The auditor reports these footnotes separately and treats unresolved supplemental sources as review candidates; it also flags external locators without recognized footnotes. It does not certify publication readiness, validate legal dates or guarantee all claims have citations.

Next priorities: all working papers, intervention and implementation guides, standalone blueprint chapters, country-specific supporting documents, and precise source-to-claim verification in the integrated books. The repository-wide audit must be run against the current checkout and its results adjudicated before any complete-coverage claim.

## Reconciliation and reusable migration — 1 December 2026

The third wave adds bibliographies to a working paper, implementation guides, shared foundation and illustrative case studies, governance and country overview. The migration engine refuses to infer external support from a theme alone. Original mathematical derivations and synthetic scenarios without explicit external anchors remain unchanged pending manual review of any factual premises or prior-art statements.

Seventeen supplemental identities were checked against authoritative records and registered as E377–E393. The three affected reviews (medical education, portability standards and federated context) now use canonical footnotes. Publisher/official access and abstract-only/indexed access are separately recorded, including known corrections. This is bibliographic verification, not independent appraisal; no claim-ledger status has been promoted. Release audit snapshots may require regeneration after source-register additions.

To inventory remaining structurally migratable prose from a checkout:

```sh
node evidence/audit/reference-migration-cli.mjs check . > /tmp/healthcare-2040-migration-plan.json
node evidence/audit/reference-migration-cli.mjs apply . path/to/reviewed-document.md
node evidence/audit/prose-reference-audit.mjs . > /tmp/healthcare-2040-prose-references.json
```

Review every planned change first. Apply requires explicit paths, excludes evidence infrastructure and symlinks, checks input hashes, and refuses unresolved ID or definition failures. Local locator matches found only in notes are candidates, not automatic same-source mappings. This is not a transactional filesystem writer: use a clean version-controlled checkout and review the diff before committing. The pure migration engine passed five synthetic checks; the complete filesystem CLI has not yet been run against the repository. No-reference documents need manual factual/technical prior-art review; missing references cannot be detected exhaustively from ID patterns.

## Fourth reconciliation wave — 1 December 2026

Six evidence reviews (clinical authority, therapeutic innovation, healthy lifespan, physical-care robotics, transition finance and national rollout) now have no document-local provisional footnotes. Forty-seven provisional locator entries were reconciled: 39 additional canonical source records E394–E432, four mappings to existing records E311, E121, E224 and E062, and four additional alternate locators consolidated into records in this wave. Official HTML pages and indexed primary bibliographic records were used, with direct access failures recorded explicitly. Related trial reports and follow-ups, regulatory explainers and original legislation, and publisher/PubMed links are not independent efficacy studies. No empirical claim status or certainty assessment has changed. The 432-record register is not a count of independent trials, nor is the migration complete scientific appraisal. Release snapshots require refresh; remaining documents and source-support adjudication remain open.

## Chapter coverage increment — 1 December 2026

Added nine chapters (three per audience edition) to address the 24 claims previously missing theme links. All 24 claims appear with explicit registered source footnotes in each edition; 71 additional document-local reference definitions were added. The new chapters distinguish infrastructure and legal scope, specialty study endpoints, workforce and expenditure denominators, and nonclinical productivity evidence. These additions were based on the existing claim ledger, not fresh primary-source extraction. Footnote definition/use integrity and chapter–claim/source presence were checked in the exact updated manuscript contents. Full sentence-level support and independent appraisal remain open.

## Fifth reconciliation wave — 1 December 2026

Reconciled 24 provisional footnotes in rural service, precision diagnostics, acute monitoring, respiratory surveillance and the international systems overview. Twenty new bibliographic source records (E433–E452) and four existing source IDs (E349, E193, E194 and E055) were used. The PREPARE DOI was corrected from a truncated locator, and the CUPISCO 2026 erratum was flagged (not independently appraised). Indexed PubMed/publisher records and official HTML were checked; related studies and programme documents are not independent efficacy evidence. All five updated documents have no remaining hc-local definitions and their footnote uses and definitions match. No independent appraisal or certainty promotion. Remaining prose and documents require a full checkout audit.

## Reader-facing reference repair — 1 December 2026

Added 72 reference occurrences in 24 specific passages across all three integrated manuscripts and the whole-panel accountability implementation guide. Added 66 document-local reference definitions (58 canonical and eight provisional definitions representing four distinct PubMed locators). Existing registered source identities are reused; the four panel sources were preserved provisionally because fresh primary retrieval was unavailable in this pass. All updated documents passed reference definition/use checks. Balanced parentheses in DOI locators are now preserved by the migration engine, with six locator fixtures and one canonical mapping fixture executed in isolated JavaScript. No fresh appraisal, empirical claim promotion, complete sentence-level review or native filesystem test is implied.

## Primary-care follow-up reconciliation — 1 December 2026

Four previously provisional publications were matched to primary PubMed or publisher-indexed records (E456–E459), replacing eight local footnote definitions across the policy and professional editions and the whole-panel accountability guide. The positive 2023 cluster trial and 2024 null collaborative are retained together as distinct conventional comparators. Primary PubMed abstracts were opened for E456 and E459; direct access did not expose text for E457 and E458, so publisher-indexed evidence and access limitations are recorded. This was targeted verification, not a systematic search or independent full-text appraisal. Claim certainty has not been upgraded.

## Passage-level selected audit — 1 December 2026

The [passage impact inventory](../living/impact/passage-index/README.md) was executed in batches on exact GitHub contents for 46 documents (three books, 43 homepage-linked reviews), 5,000 Markdown lines, 506 lines with textual anchors, 2,160 explicit anchors, 433 distinct directly anchored source IDs and 156 explicit claim IDs. No recognized footnote-structure issues occurred in this scope; 12 exact-identity-locator candidate occurrences remain unresolved. These can be alternate locators already footnoted through canonical IDs. The scan does not establish sentence-level citation completeness or claim support; other documents and the native full checkout audit remain pending.

## Exact-locator reconciliation — 1 December 2026

The 12 unresolved locator occurrences in the preceding selected audit refer to nine distinct URLs. Publicly indexed PubMed bibliographic records and official WHO/CMS pages were checked for identity. Nine alternate locators were added to existing source identity lines, preserving their primary locators and IDs. The eight affected documents were rescanned; all 12 occurrences resolved and the selected inventory now has 2,172 anchors and zero unresolved exact-locator occurrences. The other selected rows are unchanged. This does not establish claim support, independent appraisal or complete reference coverage.

## Expanded selected reference scan — 3 December 2026

The [follow-up publication audit](review-freeze/FOLLOWUP_AUDIT_20261203.md) rescanned all 43 homepage-linked evidence reviews at an exact newer revision, with 502 linked footnote definitions and 734 recognized uses. No recognized missing, duplicate or unused definitions were detected. Supported bibliographic identifier tokens match assigned source identity lines, including a declared alias group. This structural consistency is not external verification, source appraisal or exhaustive factual citation coverage.
