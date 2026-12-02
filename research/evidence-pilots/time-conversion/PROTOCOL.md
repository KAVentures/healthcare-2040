# Prospective time-conversion evaluation and local accounting

HC2040-06, HC2040-12, HC2040-20. Proposed research design, not clinical or staffing guidance. See the [bounded extraction](README.md) for the empirical basis and its limitations.

## Estimands

Define an eligible clinician-shift roster before assignment, including nonusers, part-time staff, leave and downtime. Define a distinct eligible patient episode roster, with repeated visits linked to one episode where possible and outside-system resolution flagged. Specify the service boundary and the dates at which outcomes become observable. Estimate intention-to-treat differences separately from descriptive adoption and per-protocol estimates; do not condition the primary analysis on adoption or completed notes. For patient outcomes, define inclusion and time zero without using future treatment information.

Compare ordinary practice, process simplification without AI, bounded AI drafting, and combined redesign, where a feasible design and local approvals permit. If randomization is infeasible, predefine a credible comparison, test assumptions and retain a noncausal interpretation when confounding cannot be addressed. Keep allocation and actual exposure distinct, including tool version, settings, failures, overrides and fallback.

## Measurement contract

| Domain | Unit / denominator | Capture | Failure mode |
|---|---|---|---|
| Documentation | active minutes per eligible shift | time observation plus EHR logs | passive windows and overlapping work |
| Review and rework | active minutes per role-shift | correction and review sample | unpaid work omitted |
| Direct patient care | minutes per eligible shift | independent time sampling | eye contact not equivalent to care quality |
| Other clinical work | active minutes by role | inbox, results, preparation | shifted to another role or day |
| After-hours work | minutes per rostered clinician-week | work log and survey | unpaid or remote work missed |
| Staff relief | validated instrument, eligible staff | prespecified survey and missingness | selective response |
| Access | eligible patients with completed appropriate episodes | referral-to-resolution ledger | extra visits counted as new episodes |
| Quality and safety | incidents and adjudicated errors per eligible exposure | blinded sampling, report and follow-up | low event counts, selective detection |
| Patient burden | time and expense per eligible episode | voluntary survey with accessibility | outside-system work and nonresponse |
| Economics | incremental realized expense per service-period | invoices, payroll, support, opportunity cost separately | nominal minutes valued as cash |
| Equity | each prespecified eligible subgroup | same denominators and missingness | pooled means mask subgroup harms |
| Downtime | disrupted periods per scheduled period | version and outage logs | fallback work hidden |

No minute may be allocated twice within one role-shift. Concurrent activity requires explicit mutually exclusive time-use rules or separate overlapping measures that are not added. Increases in time elsewhere may offset local savings; distinguish transfer from elimination. A minute of relief need not be monetized to count as a benefit. Measure actual payroll or contracted expenditure changes separately from economic opportunity cost, revenue and distribution across organizations.

## Analysis plan

Before enrollment: freeze intervention, endpoints, comparison, meaningful difference/equivalence margins (locally justified, not supplied here), multiplicity handling, horizon, missingness assumptions and analysis code. Assess contamination, spillovers, secular trends and seasonality; model clustering at allocation unit. Report uncertainty, missingness and outcome ascertainment. For exploratory mediation, define a causal diagram and assumptions, including mediator-outcome confounding; do not treat a ratio as mediation. Evaluate overtime, staff retention, safety, downstream queues, access and quality alongside volume. A service may improve staff wellbeing without changing throughput. Equity analyses require denominators and limits on disclosure. Stop and investigate adverse signals according to local governance; no universal numeric trigger is proposed.

## Local worksheet

For every comparison period record: owner; assignment; eligible shifts and patient episodes; actual exposure; version; paid/unpaid minutes by role; unobserved minutes; reviewer hours; completed and unresolved episodes; adverse outcomes; local non-AI comparator; marginal staffing and physical capacity; actual expenditure; patient expenses; missing-data reasons; change in backlog; independent reviewer disposition. Use pseudonymous local records; no real records belong in this repository. A blank is unknown, not zero. Publish aggregates only after privacy review.

## Decisions

Hold if denominator, version, fallback, patient choice or safety review is absent. Continue evaluation when estimates are imprecise and the local oversight body judges continuation permissible. Consider scale only when intended benefit and balancing outcomes support it under local authority, with capacity and cost verified. No universal approval or staffing decision follows from the synthetic accounting model.

The endpoint separation and comparator proposals are motivated by the four study families, not validated by them. [^hc-e003][^hc-e007][^hc-e037][^hc-e341]

## References

[^hc-e003]: https://doi.org/10.1001/jama.2026.2253 [E003](../../../evidence/SOURCES.md#e003).
[^hc-e007]: https://doi.org/10.1056/AIoa2501000 [E007](../../../evidence/SOURCES.md#e007).
[^hc-e037]: https://doi.org/10.1056/aioa2500945 [E037](../../../evidence/SOURCES.md#e037).
[^hc-e341]: https://doi.org/10.2196/85580 [E341](../../../evidence/SOURCES.md#e341).
