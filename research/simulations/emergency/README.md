# Emergency flow: synthetic discrete-event model

**Research prototype — not validated, not a staffing tool, not clinical advice.** Linked issue #8, and #5–6. See the [emergency-care case study](../../../blueprint/shared-foundation/case-studies/emergency-flow.md) and [pathway evidence review](../../evidence-reviews/2026-pathway-productivity.md).

## Purpose

The earlier fixed-mix model calculates theoretical capacity bounds. This prototype instead represents finite treatment spaces, a finite pool of assessment clinicians, patients admitted to staffed inpatient beds, and blocking when no bed is available. The same synthetic patient characteristics are used across scenarios for paired comparisons. It tests a mechanism, not the magnitude of an AI intervention.

### Event sequence

1. Synthetic arrivals follow a homogeneous Poisson process over a fixed horizon. Each synthetic episode receives a pre-sampled assessment duration, admission indicator, inpatient stay and priority category.
2. An available ED treatment space is assigned to the next waiting episode. Priority is nonpreemptive; this is deliberately not a clinical triage policy.
3. An available assessment clinician handles an episode in a treatment space.
4. At assessment completion, a nonadmitted episode releases the treatment space. An admitted episode enters the boarding queue and holds the treatment space.
5. An available staffed inpatient bed accepts the next boarding episode, releasing the ED space. An inpatient stay occupies the bed until discharge.
6. No new arrivals are generated after the observation horizon. The run reports completed events and outstanding cases at the horizon, not an artificial fully drained steady state.

Time is measured in hours, resources in concurrent staffed places. Arrival and episode random draws are generated independently of the intervention to allow common-random-number comparison. The model starts empty, so early occupancy and waiting are transient. Use a warmup period before counting the observation cohort, and disclose censoring.

## Running

Standard library Python 3:

    python research/simulations/emergency/flow.py --replications 20 --seed 2040
    python -m unittest discover -s research/simulations/emergency -p 'test_*.py'

The report gives each scenario's mean across independent replications, and paired mean differences versus baseline. Results are illustrative and **execution testing and clinical calibration have not yet been completed**. The report does not output clinical outcome estimates.

### Experiments

| Scenario | Mechanism |
|---|---|
| Baseline | Synthetic resource and arrival parameters |
| Faster assessment | Reduce synthetic assessment duration by 20%; could represent any process redesign |
| Faster discharge | Reduce synthetic inpatient stay by 10%; not an assumption that discharge should occur before clinical readiness |
| Added beds | Increase staffed inpatient capacity by two |
| Combined | Faster assessment plus faster discharge and additional staffed capacity |
| Demand surge | Increase arrivals by 15%; uses a different arrival stream and is not included in paired intervention comparisons |

Default parameters intentionally create a hypothetical capacity-constrained setting, not a real hospital. In particular, all cases occupy ED treatment spaces and admitted cases hold them until transfer. Models of real settings must represent additional pathways, nurse and diagnostic resources, competing inpatient demand and clinically appropriate waiting.

### Metrics and censoring

Report arrivals and ED exits in the observation interval (including exits of earlier cohorts), cohort size, assessment and ED completion fractions, outstanding cohort count, ED length of stay among completed cohort cases, time to assessment among cohort cases starting assessment, boarding time among admitted cohort cases transferred, ongoing boarding at cutoff, time-weighted ED/ward occupancy and maximum queues.

Completed-case wait and boarding statistics are subject to censoring and may improve spuriously if the slowest cases remain unfinished. Always examine outstanding counts, completion fractions, occupancy and tails together. The simulator does not estimate survival-adjusted wait distributions. Do not compare conditional wait statistics as if they were whole-cohort estimands.

## Limitations

No clinical triage decision rules, patient deterioration, mortality, diagnostic quality, left-without-being-seen, variable staffing, ambulance arrivals, infection isolation, competing elective admissions, ward specialties, pediatric or psychiatric pathways, discharge destinations, feedback to demand, rework or AI failure are modeled. Exponential times and stationary rates are convenience assumptions. The model is not validated against real-world data and cannot justify discharge acceleration or staffing reductions. Real-world evaluation must preserve balancing measures and independent oversight.

## Validation and extension plan

- Verify resource conservation, event ordering, repeatability, empty-demand and blocked-flow edge cases.
- Conduct face validation with ED, ward, nursing and community service experts.
- Calibrate to authorized aggregate or secure local data: time-of-day arrival distributions, acuity, case mix, service times, staffed capacity, boarding and length of stay.
- Split calibration and holdout periods; compare queue distributions, occupancy, waiting tails, throughput and variation across shifts.
- Investigate priority rules, shared resources, elective demand, delayed discharge, abandonment and correlated demand/capacity shocks.
- Add costs, clinically meaningful outcomes, equity, intervention uncertainty and prospective evaluation.
- Publish parameters, assumptions, code versions, negative results and external review status. Do not publish patient-level data in the public repository.
