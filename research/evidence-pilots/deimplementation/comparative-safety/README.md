# Comparative safety under incomplete ascertainment and shared failure

3 December 2026. Research-only continuation of [PR82's zero-event laboratory](../safety-frontier/README.md).

The new research asks whether incremental AI-supported reform can be distinguished from conventional reform when adverse events are nonzero, outcomes are missing, observations are correlated, and a programme is repeatedly examined before scale-up.

## Package

- [Independent-binomial comparison](COMPARATIVE_METHOD.md)
- [Shared-failure model](CLUSTER_METHOD.md)
- [Repeated looks and multiplicity](MONITORING.md)
- [Independent ascertainment protocol](ASCERTAINMENT.md)
- [Three-arm prospective protocol](PROTOCOL.md)
- [Decision and restoration contract](DECISION.md)
- [Three audience briefs](AUDIENCES.md)
- [Worked examples](EXAMPLES.md)
- [Synthetic sensitivity results](RESULTS.md)
- [Source and validation record](VERIFICATION.md)
- [Machine-readable local data dictionary](field_dictionary.json)
- [Reproducible model](model.mjs) and [test suite](test_model.mjs)

## Scope

All numerical scenarios are invented and unweighted. No real clinical effects, staffing recommendations or safety approvals follow. The independent-binomial model does not provide clustered confidence intervals. The separate shared-failure model applies only to zero-event cohorts under its explicit common-shock assumptions. Do not mix the two estimands or extrapolate to unmodeled dependencies.

Clopper–Pearson tail inversion is a statistical method, not evidence that an intervention is safe.[^hc-e546] Cluster trial reporting distinguishes levels of assignment, intervention and outcome.[^hc-e547] Harms must be defined and reported transparently.[^hc-e544]

## Reproduce

From this directory run `node --test test_model.mjs` and `node --input-type=module -e "import {summarize,audit} from './model.mjs'; console.log(JSON.stringify({summary:summarize(),checks:audit()},null,2))"`.

No independently reviewed clinical evidence was added. No patient data.

## References

[^hc-e544]: CONSORT Harms 2022 statement, explanation, and elaboration: updated guideline for the reporting of harms in randomised trials. BMJ. 2023;381:e073725. https://doi.org/10.1136/bmj-2022-073725 [E544](../../../../evidence/SOURCES.md#e544).

[^hc-e546]: Clopper CJ, Pearson ES. The Use of Confidence or Fiducial Limits Illustrated in the Case of the Binomial. Biometrika. 1934;26:404–413. https://doi.org/10.1093/biomet/26.4.404 [E546](../../../../evidence/SOURCES.md#e546).

[^hc-e547]: Campbell MK, Piaggio G, Elbourne DR, Altman DG; CONSORT Group. CONSORT 2010 statement: extension to cluster randomised trials. BMJ. 2012;345:e5661. https://doi.org/10.1136/bmj.e5661 [E547](../../../../evidence/SOURCES.md#e547).
