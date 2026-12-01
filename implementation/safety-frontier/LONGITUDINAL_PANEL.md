# Measure safety progress across model generations

## Panel design

Register a task envelope, population, actual comparator and consequence taxonomy before evaluation. Preserve exact model and interface versions, prompt, context, retrieval sources, tool permissions, compute budget, sampling configuration, postprocessing, latency and all attempts. Record the source date and whether case material was available during development.

Use three panels:

- Frozen reference panel for paired changes across configurations. Track possible contamination and avoid tuning against it.
- Refreshed independently curated holdout for contemporary generalization.
- Stress panel for specified failures, incomplete or contradictory information, shift and outages. Its frequency is deliberately artificial and not an estimate of actual prevalence.

A panel of tasks is not a patient cohort. Keep prospective exposure, clinical outcomes and actual harms separate.

## Measures

| Measure | Numerator | Denominator |
|---|---|---|
| Material decision errors | Independently adjudicated incorrect decisions or omissions | All eligible attempts with missingness reported |
| Potential severe consequence | Outputs with prespecified severe potential harm | Appropriate task opportunities, not actual injuries |
| Dangerous overconfidence | Defined unsafe confidence/communication in incorrect outputs | All attempts and conditional incorrect denominator separately |
| Corrected error | Initially incorrect, subsequently correct | Initially incorrect outputs with paired evaluation |
| Induced error | Initially correct, subsequently incorrect | Initially correct outputs with paired evaluation |
| Execution integrity | Verified correct postconditions | Authorized dispatch opportunities; uncertain actions separate |
| Clinical harm | Independently assessed actual events | Relevant exposed patient episodes or person-time |
| Access | Appropriate completed care | All eligible people, including nonusers and exceptions |

Report uncertainty, missingness, case and clinician clustering, subgroups, and clinically relevant severity. A severity score is not a calibrated probability of patient harm.

## Design for comparisons

Compare model changes with matched tool access. Separate effects of generation, evidence, verification, and workflow in a factorial or staged design when appropriate. Keep human access to evidence explicit. Compare compute/cost-matched alternatives and measure actual operating cost. Do not join benchmark scores across changing tasks into a time-series forecast.

Retain failed releases and report unfavorable findings. No review count or benchmark threshold independently authorizes clinical deployment.

## Historical evidence inventory

See the [version-aware evaluation register](../../research/evaluation-register/README.md) for a bounded extraction of eight evidence records with distinct evaluation designs, configuration uncertainties and endpoint definitions. The inventory is not a longitudinal trend estimate or leaderboard; none of its records currently has a completely verified configuration fingerprint.
