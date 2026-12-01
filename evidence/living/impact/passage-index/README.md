# Passage-level correction impact index

Research-publication tooling for HC2040-24 and HC2040-25. This read-only prototype extends the structured evidence dependency graph with lexical anchors in actual Markdown. It does not evaluate whether a citation supports a claim, infer scientific invalidity or modify clinical guidance.

## What is indexed

- Canonical document-local footnotes, explicit E/C/R/T identifiers, and bounded E/C ranges.
- Exact URL matches on source-record identity lines; declared common bibliographic identities are combined, but ambiguous locators are retained as review candidates.
- Explicit claim, recommendation and theme mentions connected through the canonical graph; source corrections expand declared alias groups before tracing dependents.
- Missing, duplicated or unused canonical/provisional footnote definitions, and unresolved local references.
- Document path, line number and heading context, with a short excerpt. Heading-adjacent source markers retain a link to the heading but do not attribute every later paragraph to that source.

The parser skips fenced blocks, indented code, inline code, HTML comments and reference-section prose for impact anchoring. It is a lexical Markdown approximation, not a CommonMark renderer or semantic reviewer. Nested list continuation, HTML content, escaped punctuation, bare identifiers used for other purposes, references in prose without explicit identifiers, bibliographic aliases not yet declared and non-Markdown documents can be missed or misclassified. A source may be relevant even if no anchor is found. Direct mentions, exact identity locators, dependent record mentions and unresolved locator candidates remain distinguishable. Line numbers apply to the particular scanned revision, not future edits.

## Reproduction

From the repository root:

    node evidence/living/impact/passage-index/test_model.mjs
    node evidence/living/impact/passage-index/cli.mjs inventory
    node evidence/living/impact/passage-index/cli.mjs impact E456 E464
    node evidence/living/impact/passage-index/cli.mjs impact C197
    node evidence/living/impact/passage-index/cli.mjs issues
    node evidence/living/impact/passage-index/cli.mjs unresolved
    node evidence/living/impact/passage-index/cli.mjs check-selected
    node evidence/living/impact/passage-index/cli.mjs generate-selected

Inventory/impact/issue commands scan Markdown outside evidence infrastructure and common excluded build/cache folders; symlink paths are rejected. Only the explicit generate-selected command writes generated reports. No source, claim or recommendation is automatically edited. A checkout with later evidence or text changes may legitimately make the selected snapshot stale; regenerate and review differences.

## Executed selected scan

[SCOPE.json](SCOPE.json) identifies the three integrated manuscripts and all 43 distinct evidence-review links on the root README at the pinned base revision. Exact file contents were retrieved from GitHub and processed with the committed pure model in batches in an isolated JavaScript runtime. The [inventory](SELECTED_INVENTORY.json) aggregates nonoverlapping sorted document batches; the [unresolved queue](SELECTED_UNRESOLVED.json) was re-extracted from the affected files.

| Metric | Selected scope |
|---|---:|
| Documents | 46 |
| Markdown lines, including references and blank lines | 5,000 |
| Lines with registered or unresolved anchors | 506 |
| Distinct typed anchor occurrences within lines | 2,172 |
| Distinct directly anchored registered source IDs | 433 |
| Distinct explicitly mentioned claim IDs | 156 |
| Recognized structural footnote issues | 0 |
| Unresolved exact-locator occurrences | 0 |

The initial scan had 12 unresolved occurrences referring to nine distinct URLs. The [targeted reconciliation](LOCATOR_RECONCILIATION_2026-12-01.md) verified bibliographic or official-document identity, registered the alternative locators, and reran the eight affected documents. All 12 occurrences resolved. The snapshot was incrementally refreshed; this is not a new independent full-scope or full-checkout audit. A source ID not directly anchored in this selected scope may appear in excluded files or support a claim indirectly. No completeness or independent scientific review is claimed.

The named fixtures passed 39 adapted assertions in isolated JavaScript, including alias identity, missing definitions, ambiguous locators, ignored code and comments, and transitive impact. The full native filesystem scan and independent reproduction of the combined selected snapshot have not been performed.

## Correction workflow

1. Confirm the bibliographic identity, nature and materiality of the correction, and applicable source version.
2. Run an impact query on the relevant source or claim IDs. Preserve the scan revision and review candidate reasons separately.
3. Inspect the complete affected passages and primary material, including uncited prose and related studies.
4. Obtain qualified independent appraisal as appropriate. Record disagreement and resulting editorial dispositions.
5. Update the shared register, all materially affected editions and public correction record. Do not equate lexical impact with a required change or actual clinical harm.
6. Regenerate the release inventory and passage snapshot after changes; preserve historical version links.

See the [registered graph](../README.md), [public correction policy](../../../../blueprint/editorial/PUBLIC_CORRECTIONS.md), and [evidence policy](../../../../EVIDENCE_POLICY.md). The project is research and planning, not a clinical guideline or authorization.
