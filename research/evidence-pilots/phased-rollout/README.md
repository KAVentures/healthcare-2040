# Phased rollout: separating implementation from causal evidence

Research increment, 3 December 2026. A synthetic design laboratory and targeted methodological source recheck. Not a systematic review, empirical validation, or deployment authorization.

The central question is whether phased AI implementation changes independently measured patient-relevant service completion rather than documentation speed, staff enthusiasm or the mix of observable people. Allocation is at service cluster level. Observation is at eligible episode level. Calendar time, exposure time, implementation fidelity, shared resources and outcome ascertainment are separate variables.

- [Primary source recheck](EVIDENCE.md) and [structured extraction](extraction.json)
- [Prospective protocol](PROTOCOL.md), [implementation worksheet](FIELD_RECORD.md)
- [Model assumptions](MODEL.md), [reproducibility](VERIFICATION.md)
- [Independent review worksheet](REVIEW.md)

A randomized stepped-wedge design can accommodate a phased schedule but must account for time and clustered data.[^hc-e532] It has a specific reporting extension.[^hc-e533] The immediate-effect estimator may be misleading when benefits evolve over exposure time.[^hc-e534] Power calculations need the intended estimand and local design parameters.[^hc-e535] A large non-AI emergency-surgery quality-improvement programme did not demonstrate survival benefit.[^hc-e536] These sources support careful evaluation, not automatic deployment.

Related work: [endpoint transfer](../endpoint-transfer/README.md), [evaluation register](../../evaluation-register/README.md), [adaptive rollout](../../simulations/adaptive-local-rollout/README.md).

## References

[^hc-e532]: Hemming K, Haines TP, Chilton PJ, Girling AJ, Lilford RJ. The stepped wedge cluster randomised trial: rationale, design, analysis, and reporting. BMJ. 2015;350:h391. https://doi.org/10.1136/bmj.h391 [Source record E532](../../../evidence/SOURCES.md#e532).

[^hc-e533]: Hemming K, Taljaard M, McKenzie JE et al. Reporting of stepped wedge cluster randomised trials: extension of the CONSORT 2010 statement with explanation and elaboration. BMJ. 2018;363:k1614. https://doi.org/10.1136/bmj.k1614 [Source record E533](../../../evidence/SOURCES.md#e533).

[^hc-e534]: Kenny A, Voldal EC, Xia F, Heagerty PJ, Hughes JP. Analysis of stepped wedge cluster randomized trials in the presence of a time-varying treatment effect. Stat Med. 2022;41(22):4311–4339. https://doi.org/10.1002/sim.9511 [Source record E534](../../../evidence/SOURCES.md#e534).

[^hc-e535]: Kenny A, Voldal EC, Xia F, Chan KCG, Heagerty PJ, Hughes JP. Factors affecting power in stepped wedge trials when the treatment effect varies with time. Trials. 2026;27:241. https://doi.org/10.1186/s13063-026-09558-x [Source record E535](../../../evidence/SOURCES.md#e535).

[^hc-e536]: Peden CJ et al. Effectiveness of a national quality improvement programme to improve survival after emergency abdominal surgery (EPOCH): a stepped-wedge cluster-randomised trial. Lancet. 2019;393(10187):2213–2221. https://doi.org/10.1016/S0140-6736(18)32521-2 [Source record E536](../../../evidence/SOURCES.md#e536).
