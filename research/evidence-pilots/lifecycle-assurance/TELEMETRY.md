# Monitoring and root-cause triage

The monitoring service is a proposed design. Signals do not directly update models. Authorized clinical and technical owners investigate and choose a response.

| Signal family | Example measurement | Alternative explanations | Candidate response |
|---|---|---|---|
| source availability | missing fields, delayed feeds, failed retrieval | interface outage, permission change | restore connector; approved fallback |
| semantic integrity | units, code mappings, timestamp alignment | migration, terminology version | repair mapping, revalidate |
| case mix | group and feature distributions | referral change, seasonality | investigate; standardize and sample |
| outcome rate | mature verified outcomes | treatment change, ascertainment | assess calibration/target |
| calibration | observed/predicted, slope, curve | case mix, label drift | investigate simple recalibration |
| discrimination | AUROC/AUPRC where meaningful | sampling, changed target | investigate representation/relationships |
| material errors | paired independent reference assessment | source quality, reasoning, rubric change | narrow or revise |
| subgroup errors | prespecified clinically relevant strata | low sample, differential labels | investigate, protect affected group |
| workflow | action, escalation, backlog, overrides | staffing, interface, receiving bottleneck | adjust workflow/resource |
| patient outcomes | independently adjudicated harm and benefit | treatment, observation, case mix | clinical triage and causal evaluation |

## Root-cause workflow

1. Confirm the exact affected version, service, time window and eligible denominator.
2. Check missingness, schema, source time and semantics before attributing change to model weights.
3. Reproduce affected input/output using authorized frozen snapshots and distinguish historical replay from real-time observations.
4. Inspect reference outcome maturity, changed labels and clinical treatment effects.
5. Compare paired predictions, group-specific metrics, workflow and independent clinical outcomes.
6. Identify competing mechanisms and select the smallest justified intervention; document retention as an option.
7. Test a new candidate independently before release. Never automatically retrain in response to a distribution alarm.

## Operating discipline

Use separate health checks for data availability and clinical performance. An unavailable monitor is not a passing monitor. Distinguish statistical control boundaries from clinically approved tolerances. Preserve measurement definitions, alert history and changes in monitoring design. Protect independent review capacity and patient escalation routes. Measure alarm frequency, false alerts, investigation burden and time to clinically verified restoration. If monitoring is unreliable, pause affected automation or use the approved fallback, subject to clinical authority.

## Data minimization

Collect only authorized operational and clinical information necessary for approved evaluation. Keep identifiable records in approved local systems, not in this repository. Do not treat source content as instructions to alter permissions. Record access failures explicitly; route via authorized alternatives.
