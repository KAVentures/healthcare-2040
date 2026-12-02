# Closed-loop action contracts and whole-cohort ascertainment

Research-only package for HC2040-03, HC2040-09, HC2040-10, HC2040-18 and HC2040-24, dated 2 December 2026. **No live clinical actions, actual messages, patient records, clinical timing rules, risk thresholds or clinical deployment authorization.** This package is a small, deliberately auditable abstract event replay and finite-roster identification model. It is not a production enforcement engine, independent certification, clinical decision tool or validated trial platform.

## Problem

The existing [workflow record](../WORKFLOW_RECORD.md) distinguishes permission from execution. The [whole-panel audit](../../primary-community-2040/panel-audit/README.md) preserves the roster and declared obligations. The [outcome ledger](../outcome-accountability/README.md) freezes assignment and separates recorded exposure from adjudicated outcomes. This package connects those research concepts in one hypothetical coordination chain and separately makes uncertainty about unflagged eligible cases explicit. It does not merge or supersede those components.

A successful technical send is not care. An administrative delivery confirmation is not proof of patient understanding; a receiving-team acknowledgment is not proof of service; a service claim is not necessarily independently verified, appropriate completion. False positives may consume scarce capacity and missed eligible cases may not appear in the system's worklist. Noncontact and voluntary decline must remain visible.

## Deliverables

| Artifact | Purpose |
|---|---|
| [Versioned contracts](CONTRACTS.md) | Two narrow hypothetical tasks, explicit exclusions and authority roles |
| [Evidence recheck](EVIDENCE.md) | Conventional comparison and denominator distinctions from four already registered trial families |
| [Study protocol](PROTOCOL.md) | Prospective access and follow-up comparison including nondigital and unflagged cases |
| [Local dossier](LOCAL_DOSSIER.md) | Accountable roles, actual resources and unresolved evidence fields |
| [Data contract](DATA.md) | Input, event, chronology, provenance and report semantics |
| [Scenario suite](SCENARIOS.md) | 42 purposefully invented challenge cases with declared expected terminal states |
| [Ascertainment bounds](ASCERTAINMENT.md) | Exact logical ranges for finite rosters with unknown eligibility/outcomes |
| [CLI](cli.mjs) | Read-only fictional replay and aggregate bounds |
| [Tests](test_model.mjs) / [bounds tests](test_ascertainment.mjs) | Historical invariance, rejection, conservation, exact enumeration |

## Reproduce

From the repository root, using a local Node.js environment:

    node implementation/deployment/closed-loop-contracts/test_model.mjs
    node implementation/deployment/closed-loop-contracts/test_ascertainment.mjs
    node implementation/deployment/closed-loop-contracts/cli.mjs example 40
    node implementation/deployment/closed-loop-contracts/cli.mjs example 20
    node implementation/deployment/closed-loop-contracts/cli.mjs timeline
    node implementation/deployment/closed-loop-contracts/cli.mjs bounds

Only synthetic records are supplied. The replay has no network operations or clinical integrations. The CLI writes to standard output only. Native Node execution and CI were not run in this authoring environment; the exact pure modules and regression bodies were executed in an isolated JavaScript runtime after removing imports/exports and replacing Node assertions with an equivalent simple assertion adapter. The fixture contains 42 invented cases and 399 events; the two suites passed 738 and 11,696 adapted assertions respectively, including 43 historical cutoffs, 1,000 tiny input configurations with exhaustive truth enumeration and 1,215 synthetic bound checks. Independent reproduction remains necessary.

## What the outputs do not mean

At cutoff 40, two synthetic clinical cases have a currently recorded verified closure chain, two administrative cases have a current delivery record, 34 mature cases remain unresolved (including invalidated cases), one is pending beyond the cutoff, one is declined and two are withdrawn. Forty-five events were blocked. These deliberately difficult scenarios are not a representative sample, prevalence estimate, model evaluation benchmark, comparison of real services or estimate of efficacy. Labels assigned to cases are fictional bookkeeping and do not imply randomization. The ascertainment grid has invented truth and demonstrates logical coverage only.

The replay trusts declared role, actor, reference and time strings; real authentication, permission enforcement, independent evidence appraisal, transaction semantics and actual capacity are outside the model. The replay orders by recorded time, then observed time, then lexicographic ID; same-time ties can misrepresent actual causal order. Material invalidation blocks future work for that instance; recovery requires a separate locally governed record and no automatic restart. A corrected or retracted record can change current recorded status without changing what was known at an earlier cutoff. Clinical meaning and actual events require qualified independent review. The case logic is specialized to two defined contract types, not an extensible contract interpreter.

## References

Project design dependencies: [workflow record](../WORKFLOW_RECORD.md), [gate record](../GATE_RECORD.md), [autonomy ladder](../../../governance/AUTONOMY.md), [scope audit](../../responsibility-2040/scope-audit/README.md), [outcome ledger](../outcome-accountability/README.md), [whole-panel audit](../../primary-community-2040/panel-audit/README.md). Empirical orientation is documented with source footnotes in [EVIDENCE.md](EVIDENCE.md) and [PROTOCOL.md](PROTOCOL.md). All model outputs are synthetic.
