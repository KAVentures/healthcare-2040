# Matched stress design

The scenario grid varies capacity imbalance, ordinary demand, recovery demand, audit workload, demand burst, outage duration, resource loss, daily transport slots, travel delay, capability restriction, protected receiving reserve, shared shock type and fictional due window. The intake horizon is six days and the follow-up tail is three days. Phase is fixed to one to preserve a manageable reproducible study.

The same input and arrival generator are used for every policy in each context. Accessibility flags are deterministic and assigned by an arbitrary modular rule, not demographics or an inferred patient trait. The grid is unweighted and deliberately includes no-transfer and no-outage cases. Some parameter combinations produce identical traces, especially when an outage duration is zero. Counts are computational configurations rather than independent observations.

## Shared failures

A source outage can affect reviewer and access capacity. The shared shock variant also removes reviewer capacity at the receiving site; the alternate variant affects receiving accessibility capacity. The reservation rule uses nominal capacity, not future realized capacity, to avoid assuming perfect foresight. A nominally reserved transfer can therefore arrive when required resources are unavailable.

## Evaluation questions

- Does a network help origin recovery without displacing receiver-origin ordinary or recovery work?
- How often is administrative acceptance not followed by completed service by the cutoff?
- Does a conservative travel-deadline check reduce transfers that cannot meet their original window?
- What happens to accessibility-stratum completions under capability limits?
- How do audit workload and demand bursts affect the clinical and audit accounting gates?

No scenario probability or severity calibration is asserted. Actual uncertainties include clustered staff loss, transport variability, receiving-service staffing, external dependencies, bed constraints, patient choice and different clinical indications. These require local evidence and independent review.
