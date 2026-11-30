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
