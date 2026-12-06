# Publication identity recheck — 6 December 2026

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. Bounded source-identity reconciliation, not independent appraisal, a comprehensive review of study overlap or a clinical evidence update.

## Method and results

At Git base `48676e6e445f1db86e508867587a95d482fbc710`, a lexical scan of registered bibliographic identity lines (669 records) searched repeated HTTP locators after stripping terminal punctuation and slash. Existing formally declared groups were excluded from candidate discovery. Three unregistered repeated-locator groups were found; a fourth cross-locator identity (E093/E248) was identified during the sequential-diagnosis source recheck. Primary or publisher-indexed bibliographic records were checked for each pair. The inspection was not an exhaustive fuzzy match over all publications, trial registrations or overlapping cohorts.

| Registered IDs | Verified identity | Preferred for new prose | Scope |
|---|---|---|---|
| E093, E248 | PMID 42912144; DOI 10.1126/science.aeh7930 | E248 | Published Science article, same title and PubMed identity; E093 indexed discovery and E248 published extraction. Different first locators; not eligible for the current exact-primary-locator alias validator. [Source record](https://pubmed.ncbi.nlm.nih.gov/42912144/) |
| E226, E577 | ISBN 9789240070066; identical WHO item URL | E577 | Same WHO 2023 second-edition WISN user's manual, not the separate software manual. Matching primary locator; candidate for formal alias registration after generated artifacts can be regenerated. [Source record](https://www.who.int/publications/i/item/9789240070066) |
| E241, E305 | DOI 10.1016/j.jchf.2026.103422; PMID 42853165 | E241 | Same final LINK-HF2 publication with matching title and publisher full-text URL; different first locators. Do not treat repeated extraction as independent randomized evidence. [Source record](https://pubmed.ncbi.nlm.nih.gov/42853165/) |
| E516, E600 | DOI 10.1093/jamia/ocx057; PMID 28575417; PMCID PMC7647128 | E600 | Same 2018 journal article, not two downtime cohorts. First locator DOI matches; retain both earlier abstract and later full-HTML extraction histories. [Source record](https://pmc.ncbi.nlm.nih.gov/articles/PMC7647128/) |

## Claim-impact routing

Direct source links in the canonical claim ledger at the same base were inspected. The following are the affected claim sets, not evidence that the underlying claims are identical or scientifically supported.

| Publication identity | Registered claims directly citing either ID |
|---|---|
| E093/E248 | C090 |
| E226/E577 | C078 |
| E241/E305 | C131, C132, C230, C231, C232 |
| E516/E600 | C210 |

Review all direct and downstream dependencies when a publication is corrected, retracted or materially reinterpreted. Two distinct claims may legitimately cite the same paper; that does not make them two independent clinical observations. Do not add the outcomes from repeated extractions.

## Registry compatibility and pending work

The current release model accepts formal source aliases only when all members have identical primary locator strings. E093/E248 and E241/E305 therefore need a separately validated cross-locator identity mechanism or a carefully reviewed locator normalization. E226/E577 and E516/E600 are eligible candidates for formal exact-locator reconciliation, but the canonical alias file and generated snapshots are not modified in this documentation increment. Changing a formal group also changes reviewer packets, preferred IDs and identity-impact outputs; regenerate and validate those together. Preserve source-specific notes, existing footnotes and stable claim IDs. There is no inferred count of independent studies.

The source register now includes identity notes in all eight records, with first bibliographic lines and source IDs checked unchanged. This means the relationships are visible immediately to human reviewers while avoiding an untested schema or generator change. The historical snapshots and review-freeze remain historical and are not certified current by this note.

## References

The authoritative identity locators above resolve to the canonical source entries: [E248](../SOURCES.md#e248), [E577](../SOURCES.md#e577), [E241](../SOURCES.md#e241), [E600](../SOURCES.md#e600). These are explicit bibliographic identities, not new empirical claims. Full-text critical appraisal and external review remain pending.
