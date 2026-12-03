# Fictional investment scenario design

The scenario grid varies abstract quantities, not clinical or economic estimates. No patient cases, clinical priorities, probability weights, real staffing units or approved intervention. The separate evidence arithmetic uses published counts and clearly declared hypothetical conversions; no numerical parameter from MASAI or the published economic model was used to fit this queue.

## Eight fixed plans

| Plan | Purchase sequence |
|---|---|
| Baseline | No purchases |
| Ordinary first | Ordinary process improvement at period 0 |
| Receiving first | Receiving capacity at period 0 |
| Candidate first | Integration at period 0, candidate at 1 |
| Ordinary then receiving | Ordinary at 0, receiving at 2 |
| Receiving then candidate | Receiving at 0, integration at 1, candidate at 2 |
| Candidate then receiving | Integration at 0, candidate at 1, receiving at 2 |
| Combined staged | Ordinary at 0, integration at 1, receiving at 2, candidate at 3 |

The labels describe hypothetical purchase sequences, not recommended clinical implementation. Actual activation requires the declared lead time and prerequisites. Costs are invented units, with recurring expenses beginning at purchase and continuing through the entire model horizon. Budgets cannot be borrowed across periods. A blocked candidate or integration gate prevents the proposed purchase. The declared eligible state in fictional contexts is not real authority.

## Grid

| Axis | Levels |
|---|---|
| Arrivals per period | 3, 6 |
| Reader capacity | 12, 20 |
| Reviewer capacity | 3, 8 |
| Receiver capacity | 4, 10 |
| Receiving need indicator | every 2nd, every 4th fictional case |
| Candidate interruption | none, every 4th period |
| Additional candidate installation delay | 0, 2 periods |
| Period funding | 7, 10, 12 invented units |
| Declared candidate gate | blocked, eligible in toy model |

There are 768 matched contexts and 6,144 plan evaluations. Infeasible plans are reported with reasons, not treated as zero clinical outcome. Each feasible plan replays twelve periods with the same arrival and receiving-need sequence as the baseline. The receiving-need indicator is deliberately invented and independent of configuration; the model does not model changes in diagnostic yield, patient need or any clinical classification.

## Boundary challenges

- Blocked integration and candidate gates.
- Missing or unready prerequisites.
- An installation that finishes beyond the observed horizon.
- Recurrent budget unavailable after a feasible capital purchase.
- Review resources unavailable despite reader work reduction.
- Receiving service unavailable despite upstream improvements.
- Candidate interruption switches new reader work to ordinary workload.
- Previously initiated candidate work still requires review.
- Delayed outcome recording does not change modeled latent completion.
- Same-period resources and stage totals conserve exactly.

The model is deliberately restrictive and discrete. It does not select a clinical priority, optimize patient-level routing, model review mistakes, predict care outcomes or authorize substitution of clinical staff. Real process behavior requires local reference evidence and independent review.

## References

[Sequencing code](sequencing.mjs), [model](MODEL.md), [prospective protocol](PROTOCOL.md). All queue assumptions are fictional.
