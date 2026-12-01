# Daily hospital flow laboratory

A fictional aggregate service with ED assessment, boarding, ward occupation and two discharge channels. No patient-level priority, clinical triage, discharge criteria or actual hospital is modeled. All inputs are invented. The simulation demonstrates resource coupling, not a medical or staffing recommendation.

[Inputs](inputs.json) · [Daily records](daily.csv) · [Scenario summary](scenario-summary.csv) · [Sensitivity](sensitivity.csv) · [Results and limitations](RESULTS.md).

From the repository root:

    python research/simulations/hospital-flow/model.py --mode daily
    python research/simulations/hospital-flow/model.py --mode summary
    python research/simulations/hospital-flow/model.py --mode sensitivity
    python -m unittest discover -s research/simulations/hospital-flow -p 'test_*.py'

## Accounting sequence

The day starts with unresolved waiting, boarding and occupied wards. New arrivals enter waiting. Cohorts reaching a stipulated fixed stay duration move from active ward care into one of two fictional ready states. Direct and community-dependent discharge volumes are limited by their respective daily capacity. Existing boarders transfer within free staffed beds. Remaining boarders consume one abstract ED service-slot unit per day, limiting the day's assessment volume. The assumed fixed fraction of assessed episodes requiring admission either transfers to the ward or joins boarding. Other assessed episodes exit the modeled system. New admissions mature after the stipulated stay. No eviction is modeled if occupancy exceeds a limit.

This timing is a modeling convention. The ED slot parameter represents stylized daily assessment opportunity units after boarding, not a count of physical ED rooms or measured bed-hours. Fractions represent fluid expected quantities, not fractional patients. There is no clinical prioritization, observation-unit pathway, intraday arrival timing, abandonment, mortality, clinical readiness decision, recurrent visits, external elective admissions, acuity, endogenous demand or patient heterogeneity. Calendar days in the model are not waiting-time estimates. End-of-day stock sums are snapshot exposure proxies, not observed patient-days.

The eight scenarios compare individual resource changes, complementary investments, ordinary redesign, and a short disruption with and without a hypothetical fallback. Weekend and surge assumptions are identical except for stated resource changes. The sensitivity grid varies assessment, staffed beds, community capacity and disruption multipliers with other integrated assumptions fixed. No probabilities or actual benefits are inferred.

The JavaScript implementation used to prepare the CSVs checked daily and cumulative conservation on every generated trajectory. Python code and test definitions are supplied, including a comparison with the staged summary CSV, but have not been executed. Independent verification and real calibration are outstanding. See [WP023](../../working-papers/023-hospital-flow-conservation.md).

## Calibration preparation companion

The [hospital calibration dossier](../../../implementation/hospital-2040/calibration/README.md) provides a temporal holdout and missingness exercise plus a local data preparation worksheet. It does not fit the flow model to any actual hospital or validate the existing fictional parameters.
