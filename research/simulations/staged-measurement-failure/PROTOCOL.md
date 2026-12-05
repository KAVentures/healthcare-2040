# Prospective measurement reliability and investment pilot

**Status:** proposed protocol, not a registered study, approved intervention, or legal authorization.

## Design before procurement

- Define a decision window, eligible services, baseline flow constraints, non-AI comparator, accountable owner, and separately funded fallback. Record the irreversible costs and what can be paused or reversed.
- Establish the intended use of each measurement, source lineage, timestamp, coverage denominator, freshness limit, local definition of missing/conflicting data, and who can challenge a signal.
- Predefine a missingness and error taxonomy: delayed feed, missing source, unlinked encounter, changed definition, denominator drift, inconsistent reports, corrupted record, staffing outage and unavailable receiving-service status. Do not silently substitute zero for missingness.
- Compare signals against an independently adjudicated reference over the same time window; keep ambiguous cases separate. Specify acceptable uncertainty with local safety and operational reviewers before inspecting comparative outcomes.
- Preserve subgroup and service-level coverage, including periods when the measurement system itself is unavailable. Do not condition the analysis only on successful data feeds.
- Record measurement cost separately from investment expenditure, including maintenance, clinician verification time, and fallback operation. Check that the fallback remains affordable after information acquisition.

## Proposed evaluation sequence

| Gate | Required local deliverable | If absent |
|---|---|---|
| G0 | Local governance, applicable approvals, data minimization, ownership and clinical safety scope | No live use |
| G1 | Reconciled denominators, versioned data definitions, missing/conflicting observations visible | Shadow analysis only |
| G2 | Predeclared reference evaluation, service/time/subgroup coverage, explicit error uncertainty | No measurement-dependent commitment |
| G3 | Feasible fallback, resource and receiving-service sign-off, tabletop outage exercise | No irreversible purchase based on signal |
| G4 | Comparative evaluation against conventional improvement and no-measurement strategy | No causal claim or automatic scale |
| G5 | Independent review, ongoing incident monitoring, correction and rollback arrangements | Stop expansion |

A possible comparative design would prospectively assign eligible decision units to conventional planning or planning with the new measurement workflow when feasible and ethical; otherwise use an explicitly justified alternative with documented confounding and sensitivity analysis. Analyze by assigned strategy, record actual exposure separately, and include all eligible units. Predefine primary patient-centered outcomes, operational and cost outcomes, safety and equity outcomes, time windows, missing-outcome bounds and uncertainty intervals. Measure decision quality and effects on care separately. Determine sample size from actual local baseline data and prespecified clinically meaningful differences, not from this simulation.

## Fallback exercise

Inject a missing, stale or conflicting signal in a nonclinical test environment. Verify that staff can recognize the condition, halt the affected decision, access an independent alternative, preserve ownership and accountability, document the exception, and restore normal service only after review. The synthetic erasure branch is a research abstraction; it cannot prescribe actual patient flow or triage. Escalate unresolved clinical issues through existing local clinical governance, not an investment optimizer.

Report negative results, subgroup limitations and implementation failure. No universal safety threshold or automatic deployment decision is proposed.
