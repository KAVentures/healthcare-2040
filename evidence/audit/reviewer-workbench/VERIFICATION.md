# Verification and limitations

## Executed

At the pinned post-PR76 revision, exact selected contents and Git blob identities were retrieved through the repository connector. The lexical scanner processed 57 documents: three audience manuscripts, 43 previously scoped evidence reviews and 11 directly linked pilot source notes. The scope uses the earlier 43-review list and current README direct pilot evidence-note links, not a full checkout search.

The selected documents contain 5,664 Markdown lines, 900 recognized footnote definitions (all 900 linked), 1,168 uses and 609 candidate passage lines. No recognized structural citation issues, unknown explicit source IDs or unknown explicit claim IDs were detected. 463 registered source IDs occur in the selected lexical inventory. There are 146 claims with explicit mentions and 197 with a source-related candidate. Four claims have neither type. Source-related candidates are not a determination that the exact source supports the exact claim.

All five claim packets cover 201 claims. Comparing complete registered source record text at the historical and current revisions identifies nine changed, 19 added and zero removed records. Seven claims refer directly to changed sources. The wording comparison identified no changed registered proposition. Other metadata and uncited prose may change independently. No claim has been appraised by this procedure.

The exact committed pure workbench and test bodies passed 27 adapted regression assertions in isolated JavaScript with module bindings and a small assertion adapter. The committed passage-derived claim and source queues were recomputed from all nine inventory batches and matched exactly. The new native Node/Git CLI was not executed, and no CI result is asserted.

## Outstanding

- Full checkout prose and external-link inspection, including unsupported citation syntax, uncited factual passages, tables, figures, translated versions, and non-selected pilot material.
- Actual primary publication and supplement retrieval, version/correction validation and independent scientific or local legal appraisal.
- Independent reproduction of empirical studies and actual evaluation of models.
- Human appointment, conflict declarations, patient/community review, adjudication, editorial decisions and final release.
- Recheck of any future revision and actual clinical evaluation; no clinical authority or verified publication status.

The lexical parser does not represent every Markdown construct, infer semantic support, establish absence of bias, or assess scientific accuracy. A passing structural check is not evidence of exhaustive reference coverage. The historical freeze remains available unchanged.

## References

[Scope](SCOPE.json), [inventory](INVENTORY.json), [drift](DRIFT.json), [source queue](SOURCE_QUEUE.json), [claim queue](CLAIM_QUEUE.jsonl).
