# Synthetic portfolio and released-time models

This folder contains analytical research tools for #5, #6 and #20. It is not a calibrated simulator, clinical model, forecast or decision-support product. Inputs are explicitly synthetic and no patient data is used.

Run with Python 3, standard library only:

    python research/simulations/portfolio/model.py
    python -m unittest discover -s research/simulations/portfolio -p 'test_*.py'

## Model A: multiple resources and case mix

Each patient class has resource hours per completed episode, including expected rework if known. A fixed case mix gives weighted resource demand. Available productive hours per period divided by demand gives a capacity bound; observed completion is also bounded by eligible demand. This is a fluid upper bound, not a feasible schedule. Interventions can change resource availability and work requirements; costs are additive illustrative units. No inference of benefit without measurement.

The example uses 80 clinician hours, 60 diagnostics hours and 48 bed-related hours in a period, with case mix 70% routine (0.5 clinician, 0.25 diagnostic, zero bed hours) and 30% complex (1 clinician, 1 diagnostic, 2 bed hours). Weighted requirements are 0.65, 0.475 and 0.6 hours per episode. Thus the resource bounds are approximately 123.08, 126.32 and 80 episodes. The baseline binds at the bed resource. A 20% clinician-time reduction alone does not increase this theoretical throughput bound. A 25% bed-hour increase raises it to 100 if demand is at least 100. At low demand, no capacity investment increases completions in this simplified model.

A 20% reduction in service time implies dividing by 0.8, i.e. 25% greater theoretical capacity if all other conditions hold. A 20% capacity increase is not the same intervention. Keep units consistent.

## Model B: time release

Gross time savings = eligible cases × adoption × successful use fraction × saving per successful case. Net time = gross minus per-use review, expected correction, integration/training and other measured incremental burden. This is a bookkeeping model; observed data should distinguish the roles incurring and gaining time. In the example, 100 eligible cases, 80% uptake, 90% success, 5 minutes saved per success, 1 minute review per use, 0.1 correction events per use at 10 minutes each, and 40 minutes fixed overhead imply 360 gross and 160 net minutes. Negative net time is allowed.

Potential additional episodes are bounded by released time allocated to care, marginal resource requirements, unmet demand and downstream headroom. It is not assumed all savings should be used for additional visits.

## Model C: queueing illustration

For a stationary M/M/1 queue with arrival rate lambda and service rate mu, expected time in queue = lambda/(mu*(mu-lambda)), for lambda < mu. At lambda=9 and mu=10 cases/hour, expected queue time is 0.9 hours. At mu=12, it falls to 0.25 hours. This is an idealized example to illustrate utilization nonlinearity. It does not prescribe utilization targets for actual hospitals or account for priorities, multiserver staffing, blocking or variable rates. If arrival rate is at least service rate, there is no stationary distribution under these assumptions.

## How to extend

Calibrate to a real pathway using authorized aggregate data; compare alternative patient mixes, bottleneck locations, demand, resource variability, costs, adoption and rework. Use discrete-event simulation for actual queue distributions and blocking. Report parameter uncertainty and validation, with clinical balancing outcomes and equity. Test combined portfolios, including non-AI choices. Do not convert a model-generated capacity difference into an empirical estimate of AI impact.
