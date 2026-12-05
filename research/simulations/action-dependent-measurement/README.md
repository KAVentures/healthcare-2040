# Action-dependent hospital measurement and robust policy transfer

5 December 2026. Extends [staged hospital investment](../staged-hospital-investment/README.md) under issues #5, #6, #8, #13, #18 and #20. The previous laboratory assumed the measurement compatibility relation did not change after early investment. Here the observed signal is derived exclusively from the preceding simulated pathway state. We compare correctly specified action-dependent signals, incorrectly frozen no-action signals, and conservative union uncertainty. Decision-dependent information is an established robust optimization topic.[^hc-e628] The present discrete model is different from the cited optimization methods: it studies changes in the observation itself, not just choices about when information is revealed.

- [Mathematical formulation and proof](METHOD.md)
- [Synthetic assumptions and signal design](ASSUMPTIONS.md)
- [Executed results](RESULTS.md)
- [Clinical and implementation protocol](PROTOCOL.md)
- [Model](model.mjs), [summary](summary.json), [reproduction](REPRODUCE.md)

The inputs are the predecessor's fictional integer pathway records, not measured patients or hospitals. Aggregate workload proxies do not identify causal bottlenecks, clinical harm, welfare, staffing needs or appropriate admission or discharge. This is a finite sensitivity exercise, not a medical or investment recommendation.

## References

[^hc-e628]: Vayanos P, Georghiou A, Yu H. Robust Optimization with Decision-Dependent Information Discovery. Management Science. 2026;72(2):1509–1528. https://doi.org/10.1287/mnsc.2021.00160. [E628](../../../evidence/SOURCES.md#e628).
