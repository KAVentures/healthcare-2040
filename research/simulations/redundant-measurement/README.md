# Redundant hospital measurements and common-cause failure

5 December 2026 · Research only · Continuation of [staged measurement failure](../staged-measurement-failure/README.md) and [action-dependent observations](../endogenous-hospital-observations/README.md).

Can an investment decision recover information value despite measurement failure? What changes if a shared dependency invalidates redundant measurements? This extension distinguishes erasures, arbitrary errors, common outages and loss of information caused by discarding disagreement. It also compares frozen decisions with reoptimization after an expanded uncertainty set.

- [Formal model and proofs](DECISION.md)
- [Executed results](RESULTS.md)
- [Fault-expansion audit](HOLDOUT.md)
- [Prospective operational protocol](PROTOCOL.md)
- [Audience briefs](AUDIENCES.md)
- [Main model](model.mjs), [summary](summary.json), [compatibility sets](channel-cells.json), [fault audit](holdout.mjs), [audit summary](holdout-summary.json)

Four policy tables: [1 day](policies-delay-1.csv), [3 days](policies-delay-3.csv), [7 days](policies-delay-7.csv), [14 days](policies-delay-14.csv). [Fault audit table](holdout-results.csv).

The same fictional pathway bank was recomputed in both experiments; the results are not independent clinical observations. All uncertainty sets and fees are stipulated. No actual clinical outcomes, staffing, costs or legal authorization.

NIST's cyber-resiliency engineering framework supplies general methodological context for anticipating, withstanding, recovering from and adapting to adverse conditions.[^hc-e629] It is not a hospital investment trial or a source for the simulation parameters.

## References

[^hc-e629]: Ross R, Pillitteri V, Graubart R, Bodeau D, McQuaid R. Developing Cyber-Resilient Systems: A Systems Security Engineering Approach. NIST SP 800-160 Vol. 2 Rev. 1. December 2021. https://doi.org/10.6028/NIST.SP.800-160v2r1 ; https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final . [E629](../../../evidence/SOURCES.md#e629). Official bibliographic record and abstract consulted 5 December 2026; no full-text appraisal or clinical-effect claim.
