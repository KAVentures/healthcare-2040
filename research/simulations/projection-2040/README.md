# Annual service projection laboratory, 2026–2040

A transparent fictional model of one homogeneous service and two abstract professional roles. Not a national projection, medical allocation rule, staffing recommendation, budget proposal or actual waiting-time model. See [WP019](../../working-papers/019-dynamic-affordability.md).

    python research/simulations/projection-2040/model.py
    python research/simulations/projection-2040/model.py --sensitivity
    python -m unittest discover -s research/simulations/projection-2040 -p 'test_*.py'

[Inputs](inputs.json) · [Results](RESULTS.md) · [Annual CSV](annual-results.csv) · [Sensitivity CSV](sensitivity.csv).

Each year: grow fictional eligible arrivals and physical slots; calculate effective work per episode from a ramp in adoption, success and removed eligible work, with review and usable release; compute capacity from paid FTE productive hours and physical slots; serve a fluid queue oldest-cohort-first solely for accounting (not a clinical priority policy); track closing backlog; pay actual staffed availability, available physical slots, variable completion costs and defined AI and transition costs; update workforce stock through exits and entrants. Fractions represent expected quantities. No abandonment, seasonal variation, acuity, queue priority, spillovers, disease heterogeneity or mortality process. All incident arrivals are modeled as available during the annual accounting period; no day-level waiting distribution can be inferred.

The modeled FTE necessary for new arrivals is a conditional resource requirement for those arrivals alone, not the paid stock, backlog-clearance requirement or forecast of professionals employed. No staff is automatically removed when work per episode falls. The cost ledger omits expenditure outside this fictional perimeter; the per-completed-use AI cost approximates costs of attempts associated with a completed episode and excludes unsuccessful precompletion contacts. Wage growth is real, not inflation. No discounting is applied to cumulative expenditure.

The same-year incident-cohort unfavorable outcome proxy is deliberately invented and assessed once per new cohort. It does not represent actual causal effects, clinical safety, QALYs or survival. Replace it with independently assessed outcomes or omit it in a real projection.

Scenarios are not probabilities; none has a real-world readiness date or clinical permission. They demonstrate complementary constraints and expenditure accounting. The prototype was written for research, with JavaScript scenario calculations and unexecuted Python tests. No empirical calibration or independent validation.
