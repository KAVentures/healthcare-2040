# Synthetic demand forecasting and reserve planning

Research-only generic service demand. All counts, costs, data delays, seasonal variation, structural shifts and capacity are invented. No epidemic, real population, pathogen or clinical scheduling model. No medical or public-health action threshold.

## Forecast evaluation

Five deterministic synthetic series represent stable seasonality, a structural shift, higher noise, a gradual change and a combination. Four simple conventional methods (recent value, seasonal value, four-period trend and arithmetic ensemble) produce point centers. Historical errors whose target values are observable by the decision cutoff give empirical residual quantiles; these are illustrative predictive intervals, not a validated uncertainty model. Nonnegative clipping can affect calibration. The method is deliberately simple; no LLM or AI model was evaluated.

Origins span the later portion of the series. A lag restricts observations to origin minus lag; future targets and unavailable residuals are excluded. All configured methods use the same origins within a given lag/horizon comparison. Weighted interval score uses the median and three central intervals with nominal coverages 50%, 80% and 95%, standard weights alpha/2 and median weight 1/2. Lower scores are better; coverage alone rewards excessively wide intervals. Compare scores with actual target, uncertainty, horizon and performance regime. The score is not a clinical outcome.

## Planning

An abstract fixed base resource and bounded reserve capacity are stipulated. Reserve is committed exactly lead periods before a target, using the median or upper forecast quantile, or fixed/zero reserve. Used and unused reserves and unmet work are tracked separately. Invented loss is four units per unmet demand unit plus one per committed reserve unit. This is not a valuation of health, a staffing recommendation, a clinical allocation rule or actual budget. No queues, urgency, substitution, patient outcomes, staff constraints, lead-time uncertainty or interperiod reserve commitments are represented. One-period homogeneous work is intentionally simplified.

240 forecast comparisons, 2824 selected detailed forecasts, 960 reserve comparisons and 336 selected detailed planning records. 43762 explicit JavaScript assertions executed, including future noninterference tests for every scenario, lag, horizon and method. Internal accounting checks run on planning rows. Node filesystem reproduction and empirical validation outstanding.

    node research/simulations/public-health-demand/cli.mjs summaries
    node research/simulations/public-health-demand/cli.mjs details
    node research/simulations/public-health-demand/cli.mjs plans
    node research/simulations/public-health-demand/cli.mjs planDetails
    node research/simulations/public-health-demand/test_model.mjs

See [forecast summary](forecast-summary.csv), [forecast details](forecast-details.csv), [planning summary](planning-summary.csv), [planning details](planning-details.csv). The selected detail subsets are explicitly defined in code. All data are synthetic.
