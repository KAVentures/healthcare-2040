# Evidence dependency and correction impact prototype

This is a research-publication traceability tool for Healthcare 2040. It is not a clinical guideline engine, safety alert system, actual deployment inventory or clinical authorization. It does not change any record or workflow. It cannot establish whether a new study, correction or retraction invalidates a claim.

## Why this matters

The proposed learning healthcare system needs a reliable answer to a mundane but consequential question: when a source changes, what should a responsible reviewer revisit? A research library that links a claim to a source, a proposal to claims, and themes to evidence can use those relationships to identify candidates for review. A change to one source can have consequences beyond the first document that cited it.

The tool builds a directed dependency graph from the existing canonical registries, rather than inventing a separate evidence database. A source may have no structured dependents because it is background material, not yet extracted, or incompletely mapped. A theme link is a navigation aid, not proof that every associated claim appears verbatim in every edition. The graph omits actual clinical deployment records and unstructured prose citations. The results are therefore a lower bound on *registered* relationships, not a complete list of real-world effects.

## Commands

From the repository root:

    python evidence/living/impact/model.py inventory
    python evidence/living/impact/model.py impact E307
    python evidence/living/impact/model.py impact C134 C135
    python evidence/living/impact/model.py --fixture evidence/living/impact/fixture.json impact S1
    python -m unittest discover -s evidence/living/impact -p 'test_*.py'

The commands read and report only. Multiple triggers are combined without duplicate review candidates. The output preserves a shortest dependency path from each trigger to each affected record; a shortest path is an explanation, not a complete proof of every dependency. No record is labeled invalid, withdrawn or clinically unsafe automatically. A missing trigger or dangling edge fails closed. Cycles are rejected. The fixture is fictional and demonstrates more detailed operational dependencies; it does not assert that a real service uses them.

## Governance

The reviewer determines whether a source change is material, what claims are actually affected, and whether a proposal or publication should change. Actual clinical owners, not this tool, decide whether a clinical workflow needs reassessment, restriction or correction. Use established urgent incident processes separately. A study with a correction can still be informative; a newly published paper may not warrant changing care.

Track accountable review, evidence, uncertainty, independent appraisal and actual correction. Do not copy patient data or internal deployment records into the public repository. An implementation with private operational records would require separate lawful access, security, independent clinical and technical validation, and local accountability.

## Snapshot

[Inventory and source-level impact counts](snapshot-2026-11-30.json) were computed separately in JavaScript from the current canonical register files. They report registered graph structure, not truth or clinical effect. Python code and test definitions were authored; Python execution was not performed in this increment. A fresh run is necessary after registry changes.


## Release audit integration

The current inventory and source impacts are generated from live canonical registers by the [release audit](../../audit/README.md). This supersedes the earlier snapshot status; the Python graph implementation remains available. Neither implementation determines factual correctness or actual clinical deployment effects.

## Passage-level correction impact

The [passage index](passage-index/README.md) extends the registered graph with candidate textual anchors in actual Markdown: direct footnotes, explicit claim/source identifiers, exact identity locators, and unresolved provisional or ambiguous matches. It expands declared source aliases and returns registered dependency paths alongside document/line/heading candidates. No claim is automatically invalidated or changed. A selected scan of the three manuscripts and all 43 homepage-linked reviews is recorded; a full-checkout CLI is supplied but has not yet been executed.
