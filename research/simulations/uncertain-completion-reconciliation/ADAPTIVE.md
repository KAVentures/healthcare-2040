# Contingent second-round verification and fault-support sensitivity

## Three-item model

A separate model has three obligations, a subset with uncertain prior completion, a possible expiry bit and one capacity dimension. A first observation subset V may be empty. Except in the blind and ideal modes, the first reading is either truthful or has one flipped bit within V. This is not an erasure: the observer cannot tell whether a reported positive or negative is false. No probability is assigned to the alternatives.

Given the first reading y, choose the second observation subset Z(y) before seeing its result w. The branch pays the cost of both queries and may choose a retry subset only after w arrives. A retry must be eligible, nonexpired, and absent from every compatible completed history. Every possible subset is enumerated.

The mathematical architecture is deliberately simple. It has no time-dependent underlying completion changes, concurrent external actors, network latency or correction after retry. The verification cost is synthetic. The objective maximizes guaranteed unique modeled completion weight, not independently observed patient outcomes.

## Six modes

| Mode | Information and second-stage decision |
|---|---|
| Blind | No verification |
| Single | One potentially erroneous observation; no second query |
| Redundant | Repeat the same selected subset in the second round with a truthful reading |
| Adaptive | Choose any second subset conditional on first observation; second reading truthful |
| Common fault | Adaptive second query with expanded second-round reading support |
| Ideal | Free truthful observation of all unknown items |

The term redundant describes repeat selection of the same items. It does not mean that real repeated readings are independent or trustworthy. The truthful second reading in redundant and adaptive is a strong idealized architecture. These modes can select empty first observations. In adaptive mode a decision can therefore bypass the unreliable first channel and use the truthful second channel directly.

## Two fault models

The original two-round experiment permits a second result to be truthful or to repeat the first-round erroneous bit if that bit is also queried in the second round. If the first query was empty, no first-round bit was corrupted and the second reading is forced truthful. A newly queried bit cannot be corrupted by this specific repeat-error mechanism.

The expanded-fault sensitivity retains all other modes, fixtures and constraints, but permits the common-fault mode's second reading to contain any one flipped bit within the second query or none, including previously unqueried bits. This is a wider possible-event set; it is not an independent stochastic model of channel reliability. It explicitly removes the assumption that skipping the first query avoids all second-round corruption.

The first version is retained as a useful negative control, not as evidence that common-cause failures are harmless. The expanded version tests the exact limitation rather than concealing it.

## Backward induction

For a fixed first query V, enumerate every compatible first result y and the corresponding latent history set. For each permissible second query Z, enumerate every compatible second result and update the history set by intersection with the observation relation. For each final cell, choose the greatest worst unique-completion weight among all safe retries fitting remaining capacity. Minimize over compatible second results, maximize over second queries, minimize over first results, then maximize over first queries.

Each observation-history branch is an alternative, not simultaneous consumption of every branch's verification budget. The first query is chosen before its result. The second query is selected only from the first observed result, not the hidden state. Retry is selected only from the full observed history. This establishes finite nonanticipativity.

By the same argument as the one-round model, branchwise enumeration is exact for the declared primary objective. Replaying a witness over all compatible histories and readings checks duplicate safety, expiry and capacity and reproduces the worst objective. The direct reference enumerates first and second masks, possible readings, compatible state sets and every retry mask without using the primary group helpers.

## Inclusion relations

Blind is reproducible in every mode by using empty queries. Adaptive with a truthful second reading can reproduce either single or redundant mode; single and redundant are not necessarily ordered. The common-fault mode adds possible second readings, so it cannot improve the truthful-adaptive optimum. Ideal free full truthful information can reproduce the eventual retry decision for any feasible observed history while removing information cost, and is an upper bound on the robust primary score.

The expanded fault support is applied to every selected second query; it cannot be bypassed merely by changing whether the first query is empty. The two common-fault supports have different assumptions, not different measured probabilities. A verification architecture's value depends on which possible erroneous histories actually remain compatible, the cost of checking and the available clinical escalation. No result validates a real information channel.

## All-zero history indistinguishability under the expanded support

For the specific supports used here, the no-prior-completion state and every singleton completion of an unknown item are admissible. Consider any deterministic adaptive policy. Along the branch receiving all-zero readings in both rounds, each such singleton is compatible: a query either omits that item (truthful zero) or includes it (one flipped bit suffices). This remains true for the second query selected after the first all-zero result, even if it is disjoint from the first query. Therefore the final retry on this branch cannot include any uncertain item under the hard duplicate gate. When the actual history is the empty state, completion weight on this branch is no greater than the blind optimum, since the retry only uses known-incomplete items and query costs are nonnegative. Every blind policy is reproducible with empty queries, so the expanded-fault optimum equals blind in this model. The implementation explicitly asserts equality in all 22,528 contexts.

This proof depends on the stated support containing the empty state and every uncertain singleton, on the all-zero history remaining possible, on the universal duplicate gate, and on nonnegative query costs. It is not a theorem about actual clinical verification or about systems with different error budgets, independently validated evidence, additional clinical indications or richer observations.

## Interpretation

An exact second verifier is not justified by the first reader's uncertainty. Its evidence source, dependency, applicability, time boundary and error modes require separate local validation. Two messages, two user interfaces or two copies of one record are not by themselves independent observations.

This research addresses synthetic non-repeatable obligations. No repeated clinical action should be recommended solely by the model. The correct real-world question is whether an independently justified clinical action remains indicated, whether earlier performance is reliably established, and how uncertainty is managed by accountable clinicians.

Robust uncertainty and finite recourse provide mathematical context.[^hc-e578][^hc-e630] No clinical effectiveness or fault probability comes from those sources.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Existing registered mathematical-methods reference.
[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Existing registered mathematical-methods reference.
[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. Journal of General Internal Medicine. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Publisher Methods, Results and Discussion checked 2026-12-05; historical US ambulatory evidence, not a current rate or AI effect estimate.
[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: The National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../../evidence/SOURCES.md#e634). Publisher summary and bibliographic record checked 2026-12-05; trial-methodology background only.

Independent critical appraisal of these references and independent validation of the project models remain pending. No source establishes the artificial parameters or clinical deployment safety.
