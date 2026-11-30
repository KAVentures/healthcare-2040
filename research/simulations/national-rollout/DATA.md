# Data dictionary

- Named examples: explicitly configured artificial cases, including terminal floors.
- Summary: feasibility, cumulative output and spending, heuristic gaps, terminal operating obligations and group output.
- Named trajectories: annual starts, commissioned projects, review/implementation slots, budget, operating and capital expenditure and abstract output for all three methods.
- Grid files: one summary row for each of 216 combinations per abstract profile. All five profiles use identical project outputs; only resource assumptions differ.
- Annual files: 15 annual rows per exact feasible grid configuration. Commissioned projects are active at opening; starts are commissioned at closing. Scenario identifiers join the two files. No outcomes in a project start year.
- Exact objective: cumulative invented additive output, tie broken by lower cost then lower start bitmask. Neither money nor output is calibrated. A terminal group floor is not an entitlement or policy.

| Profile | Sensitivity | Annual decisions |
|---|---|---|
| balanced | [Grid](grid-balanced.csv) | [Annual](annual-balanced.csv) |
| capital_limited | [Grid](grid-capital_limited.csv) | [Annual](annual-capital_limited.csv) |
| review_limited | [Grid](grid-review_limited.csv) | [Annual](annual-review_limited.csv) |
| installation_limited | [Grid](grid-installation_limited.csv) | [Annual](annual-installation_limited.csv) |
| recurrent_limited | [Grid](grid-recurrent_limited.csv) | [Annual](annual-recurrent_limited.csv) |

No patient data. These are deterministic generated artifacts, not independent observations or scenario probabilities. The profile names refer only to their invented capacity patterns.
