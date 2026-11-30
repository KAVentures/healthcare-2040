# Causal evidence workbench

Research design aid based on established causal inference and target trial methods, including E314–E315. Not a clinical recommendation or an automated causal estimator.

## Start with the decision

Write the target question before accessing outcome results. Define eligibility, treatment or service strategies, assignment procedure in the hypothetical trial, time zero, follow-up, endpoints, causal contrast and analysis plan. Identify why a randomized design is unavailable, impractical or unnecessary for the particular question; do not assume observational analysis is always preferable. Review relevant existing randomized evidence.

## Map the study to available data

| Target-trial field | Required assessment |
|---|---|
| Eligibility | Can criteria be measured at the intended time? |
| Strategies | Are actual exposures and changes reliably recorded? |
| Time zero | Do eligibility, assignment and follow-up align? |
| Follow-up | Are loss, competing events and administrative censoring characterized? |
| Outcome | Does the recorded measure correspond to the intended endpoint? |
| Confounding | What determinants of treatment and outcome are measured or missing? |
| Overlap | Do comparable people receive the alternatives? |
| Estimand | Which population and contrast does the estimate address? |

Use a causal diagram or other explicit substantive assumptions with qualified reviewers. Document measurement error, missingness, treatment changes and interference. A model must not hallucinate unavailable fields. A proxy variable is not automatically a valid adjustment variable. Where the necessary assumptions are implausible, no causal estimate is the correct output.

## Analysis development

A research assistant may generate alternative analysis plans, code, diagnostics and sensitivity analyses. A separate reviewer checks time alignment, estimand, design, data provenance, uncertainty, confounding and coding. Reproduce key results using an independent implementation when useful. Report all prespecified analyses and distinguish subsequent exploration.

Use negative controls or external comparisons where scientifically appropriate, not as automatic guarantees of validity. Do not force agreement with an existing study; investigate disagreements and population differences. Avoid selecting an analysis solely because it produces an attractive effect.

## Translation

An observational estimate and its assumptions enter the evidence register. It does not confer clinical permission. Compare applicability to a defined service, relevant randomized evidence, harms and practical alternatives. If important uncertainty persists, consider a suitably designed prospective study.

## Evaluation of the assistant

Compare conventional analyst workflows and AI-assisted designs on prespecified question packets, including deliberately nonidentifiable cases. Measure correct estimand specification, major design errors, valid code, independent reproducibility, uncertainty reporting, inappropriate causal claims, review time and total cost. A useful system should explicitly recognize when a question is not answerable.
