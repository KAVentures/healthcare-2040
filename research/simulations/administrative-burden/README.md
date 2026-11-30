# Whole-perimeter administrative burden laboratory

Fictional per-period obligations and role-specific minutes, monetary units and capacity limits. Not a forecast, claims processor, coding assistant or financial recommendation. The same volume of appropriate obligations is assumed unless a scenario explicitly changes demand. Removal means elimination of an unnecessary administrative task across all six role categories, not cancellation of appropriate clinical care. Actual work must be measured to validate this strong assumption.

After removal, adoption applies to remaining obligations. Automation avoids a stipulated fraction of manual work, while review, expected exception work and fixed setup consume time. Review work can move from clinician to administration; the transfer is assumed minute-for-minute and not necessarily equivalent in real practice. Patient time is included in opportunity accounting but never institutional payroll. Positive paid minutes are multiplied by an explicitly assumed cash-realization fraction; added paid minutes are assumed paid at full rate. Technology fees and fixed technology costs are separate from setup labor. A provider-payer monetary transfer cancels in the combined institutional perimeter. These are deliberately stylized accounting assumptions. No actual cost parameters, clinical benefit, error rates or price estimates.

Capacity overload is the positive part of work minus a role's stipulated available minutes. Summing overload describes total overloaded role-minutes, not a staffing plan or waiting-time prediction. The model omits interacting queues, repeated exceptions, clinical severity, patient outcomes, variable staffing, timing of cash changes, and uncertainty in work measurement. It does not evaluate whether work can safely be removed.

Run from repository root:

    node research/simulations/administrative-burden/cli.mjs summary
    node research/simulations/administrative-burden/cli.mjs roles
    node research/simulations/administrative-burden/cli.mjs verify

Exact exported functions executed during preparation: 1744 explicit assertions and 16644 internal assertions across 876 cases. Node filesystem CLI and independent reproduction not executed. [Summary](summary.csv) · [Role accounting](roles.csv) · [Results](RESULTS.md) · [WP028](../../working-papers/028-administrative-burden.md).
