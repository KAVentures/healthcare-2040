# Sweden: baseline and evaluation data dictionary

Proposed local measurement companion. Do not interpret the source references as datasets already acquired or harmonized.

| Metric | Unit and denominator | Important limitations |
|---|---|---|
| Waiting-list snapshot | Patients/contacts waiting within defined duration over all waiting in scope | Not a probability of eventual timely treatment; reporting and exclusions |
| Completed-care wait | Elapsed time from specified request/referral to appropriate completed care | Include censored and unresolved cases, urgency and alternative routes |
| ED boarding | Time from locally defined decision to physical transfer | Preserve exact time origin and patient mix |
| Receiving capacity | Actual staffed slots or hours by service and period | Physical beds alone are insufficient |
| Transition completion | Eligible transitions with agreed verified completion | Administrative acknowledgment is not clinical outcome |
| Continuity | Locally meaningful relational and informational measures | Case mix and preferences; do not assume same metric across services |
| Task time | Observed paid/unpaid minutes by role and task | Capture review, correction, overhead and work transferred |
| Workforce | FTE and actual productive hours by role and site | Headcount and FTE differ; projection assumptions matter |
| Cost | SEK by year, perspective and resource/cash category | Net regional cost differs from SHA national expenditure |
| Patient access | Eligible population reached and appropriate completion | Include nonusers, travel, disability and language needs |
| Clinical outcomes | Prespecified service-specific endpoints and harms | Adequate follow-up, independent assessment and uncertainty |
| Resilience | Availability, actual fallback, unresolved work and recovery | Do not equate uptime with safe operation |

## Official starting points

- SCB national Health Accounts (E216): national expenditure functions and financing.
- SCB corrected regional accounts (E217): regional net costs by activity, nominal prices.
- Socialstyrelsen primary-care staffing projection announcement (E219): obtain actual report and methods before extracting profession-specific values.
- SKR waiting-list reporting and definitions (E220–E221): obtain dated local data and reporting completeness before comparisons.
- Socialstyrelsen reform explanation (E218): map duties to applicable primary legal text and local agreements.

Do not combine a national annual cost with a region's monthly activity denominator or estimate national savings by multiplying arbitrary automation fractions. Record dataset vintage, price year, geography, inclusion, transformations, and reproducibility. Publish only appropriately authorized aggregates.

## Minimum data contract

Specify episode ID pseudonymization in authorized systems, time origin and follow-up, status and provenance, definition version, allowed access, accountable steward, missingness and correction policy. Use synthetic fixtures in the public repository. Where linkage across institutions is not authorized, use a design based on approved aggregate or separately governed analysis rather than bypass restrictions.

## Review

Independent reviewers should examine denominator definitions, source extraction, local applicability, missing data, changes in coding and possible selection effects. The project has not acquired patient-level records or conducted a Swedish empirical evaluation.
