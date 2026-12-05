# Prospective measurement resilience evaluation

**Draft for local governance. No approved clinical study, deployment authorization or staffing recommendation.**

The project proposes evaluating measurement reliability before making irreversible decisions. NIST's general cyber-resiliency engineering guidance is relevant methodological context for designing systems that can withstand and recover from adverse conditions.[^hc-e629] It does not specify hospital investment criteria or validate this design.

## Register the decision and information contract

Record a named accountable decision owner, decision deadline, affected population, alternative improvements, baseline services, irreversible commitments, fees, resource availability and independent clinical escalation. Specify the operational meaning of each signal, reference time, source and transformation version, denominator, missingness definition, observation window and authorized use. Retain uncertainty and disagreement, rather than automatically collapsing them into a single reassuring status.

## Dependency and fault ledger

For every measurement feed, record the upstream record system, extraction job, time synchronization, network, identity service, permissions, transformation code, terminology, hardware, operators and maintenance ownership. Classify dependencies as verified separate, verified shared, unknown or not relevant. Do not describe two feeds as independent merely because they have different dashboards or vendors. Document how shared data entry or shared definitions can produce common wrong readings. Map who owns verification and fallback when a dependency fails.

## Proposed acceptance exercises

| Scenario | Expected research observation | Escalation if not demonstrated |
|---|---|---|
| One feed missing | Detect missingness and preserve source identity | No automatic commitment |
| Two non-erased feeds disagree | Expose disagreement; do not infer correct feed without evidence | Independent review |
| One of three readings wrong | Test agreement logic against adjudicated reference | Reassess claimed fault bound |
| Shared network unavailable | Verify alternative source or decision fallback | Halt affected investment decision |
| Shared definition error | Compare against independently defined denominator | Correct and revalidate all affected claims |
| Stale plausible measurement | Check freshness, provenance and actual window | Reject or flag unavailable |
| Unseen observation | Confirm accountable human route and resource feasibility | Block model-dependent commitment |
| Expanded uncertainty set | Reevaluate prior decisions and record retained regret and constraints | Reoptimize or defer nonurgent commitment |

These are proposed nonclinical or shadow-mode exercises. No patient's necessary care should depend on completion of a measurement study. Do not introduce deliberate errors into live patient records or suppress urgent safety responses.

## Comparative study

Prespecify a conventional planning comparator, an appropriately justified single-feed approach, and a redundancy or alternative independent reference strategy where ethically feasible. Track assigned strategy separately from actual measurement availability. Include all decision units, including outages and unresolved cases; report coverage by service, time and patient group, and record reference adjudication limitations. Estimate actual resource use and opportunity cost, not synthetic units. Distinguish forecast accuracy, decision quality, patient-centered outcomes, operational measures, safety and equity. Determine sample size and analysis from actual baseline data, not fictional counts. Assess causal inference limitations and report null or unfavorable results. Local authorization, independent review and monitoring remain necessary.

## References

[^hc-e629]: Ross R, Pillitteri V, Graubart R, Bodeau D, McQuaid R. Developing Cyber-Resilient Systems: A Systems Security Engineering Approach. NIST SP 800-160 Vol. 2 Rev. 1. December 2021. https://doi.org/10.6028/NIST.SP.800-160v2r1 ; https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final . [E629](../../../evidence/SOURCES.md#e629). Official bibliographic record and abstract consulted 5 December 2026; no full-text appraisal or clinical-effect claim.
