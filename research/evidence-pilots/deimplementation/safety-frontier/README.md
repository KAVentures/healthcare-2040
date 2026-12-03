# De-implementation: rare harm and restoration readiness

3 December 2026. Research-only continuation of [the parent protocol](../PROTOCOL.md). The goal is to remove unnecessary work without withholding indicated care. No clinical deployment, empirical effect or threshold is asserted.

## Methods

Freeze N assigned opportunities, O independently observed outcomes and H confirmed binary events. Require 0≤H≤O≤N. Under accurate binary adjudication, risk in the finite cohort lies between H/N and (H+N−O)/N. This is a logical identification interval, not a confidence interval. For arm A versus B subtract B's upper bound from A's lower bound, and B's lower bound from A's upper bound. These are finite-cohort arithmetic bounds, not causal estimates. Do not equate absence of reports with absence of harm.

For zero events in N completely observed independent Bernoulli opportunities, the one-sided upper confidence limit is U=1−α^(1/N).[^hc-e543] This follows from (1−p)^N=α. A hypothetical absolute risk ceiling m requires N≥ceil(log α/log(1−m)). This is not a comparative noninferiority calculation, and the complete follow-up and independent sampling assumptions are essential. Correlated errors, site-level failures, version changes, multiple endpoints and repeated looks invalidate direct application of the nominal bound. At incomplete follow-up the demonstration reports only the logical interval; it refuses to treat the observed subset as representative. Real comparative analyses require a justified margin and appropriate cluster-aware inference. FDA guidance is about drug effectiveness, not AI deployment.[^hc-e545]

## Prospective comparative protocol

A: current care; B: clinician-led review and simple reform; C: identical reform plus AI assistance. Compare C vs B for incremental package value and B vs A for reform. Freeze eligibility, episode definitions, indication rubric, assignment, clinical harms, follow-up, clustering, margin and multiplicity before viewing outcomes. Include people with unknown outcomes, withdrawals and unflagged opportunities. Use independent adjudication with disagreement recorded, active ascertainment and linkage where authorized. CONSORT Harms describes explicit reporting of harms assessment, follow-up, denominators and zero events.[^hc-e544]

| Measure | Required denominator or evidence |
|---|---|
| Necessary care retained | All independently adjudicated indicated opportunities |
| Delayed or omitted indicated care | All indicated opportunities including unknown |
| Clinical harm | All assigned episodes within approved follow-up |
| Patient choice | Invited patients, including nonresponses and accessibility needs |
| Rescue completed | All affected obligations, not only referrals accepted |
| Ordinary care displaced | Role-specific capacity, waiting and unmet demand |
| Redeployment | Independently confirmed slots used for other indicated care |

Use cluster-aware intention-to-treat comparisons with independently justified clinically important margins. Analyze missing-not-at-random sensitivity and subgroup uncertainty; absence of significance does not establish safety. Keep severe safety signals under immediate clinical triage independent of aggregate evidence. Do not combine money saved with safety into a score that can override a failed gate. Require service-owner, independent clinical and statistical and patient representative approval before any live study.

## Restoration contract

| State | Evidence | Failure response |
|---|---|---|
| Detected | source and affected version | quarantine stale rule; independent review |
| Triaged | clinically determined urgency and accountable owner | escalate missing ownership |
| Accepted | named receiving service accepts | staffed alternative |
| Delivered | independent confirmation of completed service | reconcile external care |
| Resolved | clinical review or legitimate alternative | reopen on contradictory evidence |
| Unknown | missing reliable outcome | keep unresolved and plan contact |

Exercise simultaneous service disruption, staff absence, rural travel, interpreter requirements, and withdrawal after a burst. Preserve ordinary care before using remaining capacity for restoration. The fictional FIFO model admits a burst plus daily arrivals and counts ordinary shortfall, late completions, open and overdue separately. Completion at age≥w is late; an open obligation is overdue at horizon end if horizon−arrival day≥w. These windows are arbitrary discrete accounting conventions, not clinical advice. The model omits urgency, resource heterogeneity, travel and cross-setting capacity. No administrative closure establishes clinical resolution.

## Synthetic results

All inputs invented; configurations are not independent observations or probabilities of success. 120 zero-event/ascertainment settings; 57 meet a fictional logical ceiling, 12 have complete follow-up and meet a fictional one-sided confidence ceiling. 2304 restoration queue configurations; 823 have no late completions, no open work and no ordinary shortfall; 1090 have overdue open work and 432 have ordinary shortfall. No real harm rate or service capacity follows.

| Fictional absolute ceiling | Independent zero-event N, 95% | N, 97.5% |
|---|---:|---:|
| 0.001 | 2995 | 3688 |
| 0.002 | 1497 | 1843 |
| 0.005 | 598 | 736 |
| 0.01 | 299 | 368 |

## Audience implications

**Policymakers:** require funded recovery capacity, independent safety endpoints, accessible reconsideration and verified redeployment before investment expansion. Compare non-AI and AI-enabled reform.

**Healthcare professionals:** preserve clinical judgment, patient preference and accountable receiving services. Track missed care, late care, rework and ordinary care displacement separately.

**Public:** the goal is to remove needless work, not deny needed care. Ask who will review a decision and how care will be restored if something goes wrong. A pilot with zero reported problems may be too small to establish that problems are rare.[^hc-e543]

## Verification

Targeted search on 3 December 2026: Hanley Lippman-Hand zero numerators JAMA 1983; CONSORT harms 2022 randomized trials BMJ; FDA non inferiority trials margin 2016. Indexed primary JAMA/PubMed bibliographic identity, indexed publisher reporting guidance, and official FDA landing page checked. Not a systematic review; independent appraisal and complete source assessment pending. Grid and four checks executed directly during authoring. Repository CI not run. Future work: exact comparative intervals with nonzero events, cluster and sequential methods, differential ascertainment, clinically calibrated rescue capacity and independent review. No identifiable records in this repository.

## References

[^hc-e543]: Hanley JA, Lippman-Hand A. If nothing goes wrong, is everything all right? Interpreting zero numerators. JAMA. 1983;249:1743–1745. https://doi.org/10.1001/jama.1983.03330370053031 [E543](../../../../evidence/SOURCES.md#e543).

[^hc-e544]: CONSORT Harms 2022 statement, explanation, and elaboration: updated guideline for the reporting of harms in randomised trials. BMJ. 2023;381:e073725. https://doi.org/10.1136/bmj-2022-073725 [E544](../../../../evidence/SOURCES.md#e544).

[^hc-e545]: US FDA. Non-Inferiority Clinical Trials to Establish Effectiveness: Guidance for Industry. November 2016. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/non-inferiority-clinical-trials [E545](../../../../evidence/SOURCES.md#e545).
