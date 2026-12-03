# Synthetic sequential continuity model

**Not calibrated, not empirical, not a clinical safety threshold.** All parameters and policies are invented. The model describes a hypothetical sequence of handoffs for one required action. It explores why correct content, ownership, receiving capacity and common-mode source availability jointly matter. It cannot predict mortality, adverse events, clinical workload or AI effectiveness.

## State model

Initially the reference information is correct. At each transfer, information can become stale because context changes (drift d) and a generated or copied representation can introduce error e. Under ordinary source access a refresh occurs with probability q = requested refresh × policy refresh multiplier × source availability. A successful refresh replaces the previous information with the authoritative reference, assumed correct before representation error. Otherwise previous correctness survives only if no context drift occurs. Thus c(t+1) = [q+(1−q)c(t)(1−d)](1−e). This is an intentionally simplified conditional mechanism, not an empirical error model.

A persistent common-mode source outage affects the whole chain with probability g. Conditional on it, q=0 at every handoff. The final information-correct probability is (1−g)c(normal)+g c(outage). Unlike an independent outage per transfer, the common source state is shared throughout. In real systems authoritative data can themselves be wrong; this model assumes correctness when refreshed, which is optimistic. Multiple correlated data sources and errors, actual clinical uncertainty and recovery of a previously wrong representation require additional modelling.

The probability that every transfer has accepted responsibility is a^h, where a is hypothetical per-transfer acceptance after a policy-specific fallback and h the number of handoffs. A failure at any transfer is counted as a chain ownership defect even if a real process might later restore it. The model is strict about continuous ownership, not a forecast of eventual rescue.

An abstract work budget B covers review cost h×r and a final action cost t. Availability is min(1,B/(h×r+t)), zero at B=0. The final conditional action completion factor is receiving capacity × availability. Units are normalized work, not minutes or staff costs; the function is a simplifying expected availability factor, not a queueing model. The same budget and receiving capacity apply to all configurations within a matched context.

The joint chain endpoint is final information correctness × continuous ownership × action factor. Conditional independence is assumed for ownership and action relative to the source state. The decomposition is sequential: stale/incorrect information, current information but ownership defect, correct/owned but action not completed, joint completion. Categories sum to one by construction; they are not mutually exclusive clinical harms in reality. A missed joint endpoint is not a patient injury.

## Policies

| Fictional configuration | Refresh multiplier | Representation error multiplier | Acceptance multiplier | Fallback | Review work per transfer |
|---|---:|---:|---:|---:|---:|
| usual | 0.15 | 1 | 0.9 | 0 | 0.2 |
| structured | 0.55 | 0.75 | 1 | 0.25 | 0.5 |
| source-linked | 1 | 0.5 | 1 | 0.45 | 0.9 |
| fast-draft | 0.65 | 0.85 | 0.95 | 0.05 | 0.12 |

These profiles intentionally expose trade-offs. Source-linked review has greater assumed refresh/acceptance but more work; fast drafting uses less work but weaker assumed safeguards. They are NOT estimates for conventional or AI products, and the policy names are descriptive scenarios rather than recommendations. The structured profile is an active comparator; compare to it as well as usual care.

## Grid and results

Seven five-level factors (representation error, drift, source access, refresh, receiving acceptance, receiving capacity, shared outage) and two four-level factors (chain length and budget). Four policies per matched context. All outcomes were evaluated directly in JavaScript during authoring. 1,250,000 contexts, 5,000,000 evaluations, 35,000,000 invariant assertions passed. The repository Node runner and CI were not executed here. Enumeration is not a probability distribution; arithmetic grid means and favorable row counts are not real-world estimates or probabilities of success.

| Policy | Better than usual | Worse than usual | Better than structured | Worse than structured | Grid mean joint endpoint |
|---|---:|---:|---:|---:|---:|
| usual | 0 | 0 | 112295 | 1137705 | 0.17527 |
| structured | 1137705 | 112295 | 0 | 0 | 0.24258 |
| source-linked | 991625 | 258375 | 730625 | 512625 | 0.25110 |
| fast-draft | 1250000 | 0 | 435070 | 814930 | 0.22504 |

The grid illustrates that improving information fidelity alone cannot guarantee successful care; under low budget review work can reduce final action availability. Conversely lower review work can come at the cost of information or ownership. Neither synthetic comparison establishes a clinical ranking. In particular the active comparator and candidate profiles are hypothetical and not measured AI effects. The joint endpoint deliberately treats each component as necessary and does not value severity, alternative actions, patient preference or partial completion.

## Reproduction

From this directory run `node --test test_model.mjs` and `node --input-type=module -e "import {summarize,levels,policies} from './model.mjs'; console.log(JSON.stringify(summarize(levels,policies),null,2))"`. The full matched grid is reproducible without storing millions of generated rows. Seven assertions per evaluation test bounds, common-mode mixture, conservation, joint upper bounds and work availability. A passing invariant does not establish empirical validity.

## Further research

Replace normalized work with measured role-specific time and a receiving queue; model real clinical deadlines, priority, restoration, repeated source defects, different dependency structures, independent source access, partial ownership, patient choice and outcome ascertainment. Use prospective comparison against optimized conventional care and collect independent empirical outcomes before calibrating. Publish results that contradict the proposed mechanism.
