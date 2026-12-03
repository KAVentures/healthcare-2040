# Common-mode failure sensitivity

## Why a separate model

A deployment may share software versions, integration logic, clinical policies or external dependencies across many encounters. A large number of apparently safe encounters cannot establish that the dependency itself is safe. Cluster randomization and reporting require explicit levels of allocation and inference.[^hc-e547]

The toy model below is a particular correlated binary process, not a fitted description of any healthcare AI product.

## Construction

Let K independent clusters each contain m episodes. Let r be the common marginal probability of the binary event. Let s∈[0,1] be a fictional shared-failure fraction.

For each cluster:

1. Draw an all-member shock with probability q=r*s.
2. If shock occurs, all m episodes experience the event.
3. Otherwise each episode independently experiences an event with probability p=(r−q)/(1−q).

The marginal probability q+(1−q)p equals r. At r=1 every episode experiences the event; the code handles that boundary separately. Different clusters are assumed independent.

The probability of no events in all K clusters is

```
[(1-q)*(1-p)^m]^K
```

Compute its logarithm to avoid underflow. Invert it at alpha for an upper zero-event limit conditional on the specified s and equal cluster sizes.

## Boundary checks

When s=0 the process reduces to K*m independent episodes. The zero-event upper limit is 1−alpha^(1/(K*m)).

When s=1 each cluster is all-or-none. The upper limit is 1−alpha^(1/K).

When m=1, s cannot change the event distribution. When r=0, zero events has probability one. At r=1 the probability is zero. The inversion runs monotonically between these endpoints.

## Interpretation

The marginal risk is an episode-level risk in a deliberately specified hypothetical process. The parameter s is not an intracluster correlation coefficient. It is also not a measured proportion of model errors that are systemic. The actual covariance under the model depends on r and s. The grid intentionally varies s without assigning it a probability.

The contrast with the naive independent bound demonstrates sensitivity to omitted dependencies under the assumed mechanism. It is not a universal bound on real correlated risk.

## Stress mechanisms for a real design

| Dependency | Potential shared unit | Required evidence |
|---|---|---|
| Model/version error | version and task family | version-stratified independent adjudication |
| EHR mapping error | integration or site | cross-site challenge cases and mapping checks |
| Shared guideline interpretation | policy/rubric version | independent expert review and disagreements |
| Capacity disruption | receiving service and time | staffed restoration and spillover measurement |
| Vendor outage | upstream infrastructure | independent fallback and recovery drill |
| Repeated patient encounters | person and disease episode | linked outcome roster and analysis |

Multiple cross-classified dependence structures are not represented in the toy model. A real protocol must identify randomization units, observation units and the levels at which intervention and outcomes operate. The independent reviewer must decide appropriate design and analysis before deployment.[^hc-e547]

## Future extensions

Unequal sizes; cross-cluster common shocks; serial dependence; time-varying version exposure; heterogeneous baseline hazards; nonzero cluster event counts; independent cluster ascertainment; design-based analysis under actual random allocation. None is claimed to be solved here.

## References

[^hc-e547]: Campbell MK, Piaggio G, Elbourne DR, Altman DG; CONSORT Group. CONSORT 2010 statement: extension to cluster randomised trials. BMJ. 2012;345:e5661. https://doi.org/10.1136/bmj.e5661 [E547](../../../../evidence/SOURCES.md#e547).
