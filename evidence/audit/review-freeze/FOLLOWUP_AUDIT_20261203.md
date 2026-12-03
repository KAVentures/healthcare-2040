# Follow-up publication audit — 3 December 2026

This increment closes the selected internal-destination retrieval queue from PR #68 and rescans the homepage evidence reviews at the subsequent pinned revision. It is not a full repository audit, systematic evidence review, independent appraisal or publication approval.

## Frozen candidate links

The original candidate revision is 374fb3e842fed8bd771bcecaacd62ffc1c8d0eb9. The original freeze covered 20 of 130 recognized relative file paths. All remaining 110 destinations were retrieved from that exact revision in eight nonoverlapping batches. The combined [result](link-check-20261203/RESULT.json) records all 130 targets as retrieved. The [fragment check](link-check-20261203/FRAGMENTS.json) independently compares 442 recognized source-link occurrences (247 distinct fragments) with the 512 canonical source headings; no missing fragment was detected. These are canonical E-number headings, not a general Markdown renderer or external link check. The previous status file is preserved as a historical snapshot.

## Expanded review scan

At revision 93a25ad2a8059a1818d1b8822e76995134c6de32, all 43 distinct direct evidence-review links on the root README were retrieved and scanned. The [scope](expanded-review-20261203/SCOPE.json), five per-document result batches and [consolidated result](expanded-review-20261203/RESULT.json) record the exact input blob identities and recognized definitions.

| Measure | Result |
|---|---:|
| Reviews | 43 |
| Markdown lines | 2,877 |
| Recognized one-line footnote definitions | 502 |
| Definitions linked to canonical IDs | 502 |
| Recognized footnote uses | 734 |
| Distinct cited source IDs | 408 |
| Distinct explicit claim IDs | 43 |
| Recognized structural issues | 0 |

No missing, unused or duplicate definitions or unknown explicit source IDs were detected. This does not imply that every factual passage has a citation or that any individual citation is adequate. The expanded reviews are separate from the historical 23-document candidate snapshot; neither count is a count of the complete repository.

## Bibliographic identity consistency

The new checker compares recognizable DOI, PubMed and PMC tokens in one-line footnote definitions with exact tokens in the canonical register's first identity line. Note-only matches are separately classified because an evidence note may mention a different study. It preserves ambiguity when multiple sources share an identifier; it does not merge records, determine whether reports belong to one trial, or retrieve external sources.

[Consolidated identifier results](expanded-review-20261203/IDENTITIES.json): 306 of 502 definitions contained supported bibliographic identifier forms, with 326 occurrences (323 assigned-identity, three assigned-and-shared). The latter three refer to E128/E308 and the same DOI, an existing declared alias group. None was classified as a token matching only another canonical identity. The remaining 196 definitions do not have one of the supported token forms; they are not thereby invalid, and their external identity has not been assessed by this check.

Reproduce from a checkout containing the pinned revision:

    node evidence/audit/review-freeze/identity-test.mjs
    node evidence/audit/review-freeze/identity-cli.mjs .
    node evidence/audit/review-freeze/cli.mjs links .

The exact pure identity checker and regression bodies passed 21 adapted assertions in isolated JavaScript, with a small assertion adapter. The native Node/Git CLI was not executed. The checker has intentionally limited Markdown and identifier syntax, does not verify title, author, date, correction status, source support, source version, external availability or validity. The displayed DOI and PubMed tokens can themselves be wrong in both the registry and prose. No external verification was performed in this increment.

## Next review dependency

Independent reviewers must still inspect exact primary material, limitations and material claim support, including uncited prose, high-stakes clinical and legal statements, and source access and correction questions. Existing reviewer assignments are proposals only. The original freeze remains historical; all new text must be reviewed against the appropriate revision. No scientific status or clinical authorization has changed.
