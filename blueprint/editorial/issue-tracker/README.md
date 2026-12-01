# Issue deliverable tracker

A dated editorial planning aid, not a live synchronization or completion score. All 25 substantive roadmap issues were returned by an open-issue search on 1 December 2026; the connector omitted individual state fields. The [machine-readable snapshot](roadmap.json) records the exact requested deliverables, confirmed primary draft paths, identified companion paths, proposed next actions and unresolved blockers.

Read [the workstream-by-workstream register](ISSUE_DELIVERABLES.md). Workstream IDs HC2040-21 through HC2040-25 correspond to GitHub issues #22 through #26, not their displayed workstream numbers. The five P0 entries identify shared prerequisites, not GitHub priority labels. Draft presence is not scientific validity or issue completion.

From the repository root:

    node blueprint/editorial/issue-tracker/test_model.mjs
    node blueprint/editorial/issue-tracker/cli.mjs check
    node blueprint/editorial/issue-tracker/cli.mjs generate

The tool checks all identified artifact paths in a checkout, rejects invalid paths and inconsistent issue links, and compares the deterministic Markdown report. The generated report and 19 adapted structural assertions were executed in an isolated JavaScript environment. The 25 primary file paths were retrieved via GitHub; the complete 89-path filesystem check and native Node tests have not been executed. Companion paths are identified for verification, not individually certified. Do not automatically close an issue or change a clinical approval based on this register. Refresh issue states, titles and definitions of done from GitHub before editing the snapshot.

The next increment should prioritize bounded primary-source extraction and independent reviewer participation, then local calibration and practical implementation evidence. See [research methodology](../../../METHODOLOGY.md) and [external review](../EXTERNAL_REVIEW_PROTOCOL.md).
