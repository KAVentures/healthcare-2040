# Synthetic shared-attention capacity model

All inputs and policies are invented, uncalibrated, and not clinical recommendations. The model describes a single period and one fungible unit of work. It does not simulate arrival times, deadlines, actual clinician behavior, severity-weighted utility or clinical events. Fractional counts are deterministic expected-work quantities, not patients.

## Mathematical specification

For N opportunities with actionable prevalence q and urgent fraction u among actionable cases, urgent workload = Nqu, routine actionable = Nq(1-u), and non-actionable = N(1-q). Detection sensitivity applies equally to urgent and routine. False flags arise at 1-specificity among non-actionable opportunities. The protected urgent channel has no extra suppression. Routine and false flags have separate hypothetical suppression probabilities; deduplication reduces repeated work in proportion to admitted distinct flags. A repeat is represented as additional expected workload, not a probability that it is unnecessary in a real system.

Capacity K includes both alert work and background necessary work B. Reserve min(B,K*r) before allocating alert work. Serve admitted urgent distinct items first; divide remaining alert capacity proportionally across routine, false and repeated work. After alert allocation use residual capacity for background work. This proportional sharing is an algebraic assumption, not a recommended triage rule. It intentionally ignores sequencing and heterogeneous cost. A duplicate never resolves a separate actionable episode in the model. Unserved urgent, routine and background opportunities remain distinct. Suppressed actionable cases count as unresolved. More specificity, less duplicate work or more capacity can improve outcomes, but suppression can also reduce attainable routine resolution.

Compare each active configuration with unreformed alerting in the identical context. An unweighted total of three missed-work categories is illustrative and cannot establish net clinical benefit; it assigns equal units to different severity. Pareto improvement requires at least one category to improve and none to worsen. All policies share urgent detection and capacity reservation, so identical urgent results are structural and not evidence that real urgent care is protected.

## Grid

Seven five-level parameters and one four-level reserve parameter: prevalence, sensitivity, specificity, repeat load, capacity, urgent share, background work and reserve. The four policy parameters are illustrative (false suppression, true routine suppression, deduplication). Grid enumeration is not a probability distribution. A policy's number of favorable rows is not a chance of benefit.

| Policy | Lower total missed work | Higher total missed work | Pareto improvement | Urgent worse | Routine worse | Background worse |
|---|---:|---:|---:|---:|---:|---:|
| unreformed | 0 | 0 | 0 | 0 | 0 | 0 |
| rule-reform | 195885 | 65565 | 167231 | 0 | 94219 | 0 |
| context-reform | 194717 | 66730 | 165062 | 0 | 96388 | 0 |
| aggressive | 190910 | 70536 | 157267 | 0 | 104181 | 0 |

Evaluated 312,500 matched contexts, 1,250,000 policy evaluations, and 11,250,000 invariant assertions directly in JavaScript during authoring. Full repository Node runner and CI not executed here. The nine invariants cover finite nonnegative quantities within tolerance, category conservation, capacity, detection upper bounds and total decomposition.

## Reproduction

Run `node --test test_model.mjs` and `node --input-type=module -e "import {summarize,levels,policies} from './model.mjs'; console.log(JSON.stringify(summarize(levels,policies),null,2))"` from this directory. The full grid is reconstructed, avoiding unnecessary generated CSV volume.

## Limits and next research

Collect independent flag and unflagged reference samples, actual time-to-action, per-role workload distributions, cross-team routing, response-time targets, outage and rescue observations, changing context, correlated misses, repeat value and patient outcomes. Extend to discrete-event queues with shift transitions, heterogeneous resource requirements and severity. Compare against optimized non-AI reform. Never use the synthetic parameter values as clinical thresholds.
