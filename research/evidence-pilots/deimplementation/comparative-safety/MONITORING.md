# Planned looks, multiplicity and pause authority

This is a proposal for a statistical and clinical monitoring contract, not a clinical trial approval or an anytime-valid inferential method.

## Fixed family

Before data accrual list the primary comparisons, endpoints, confirmatory groups and planned decision looks. For a family of J claims, one conservative option is to allocate alpha/J to each one-sided comparison. The binomial comparison upper envelope divides that allocation between its two component limits.

The code's equal allocation is a simple union-bound demonstration. It is not an optimal group-sequential design. It does not account for unplanned additional looks, post-hoc subgroup selection, a revised hypothesis family, or repeated version changes.

## Distinguish decisions

| Decision | Evidence needed | Timing |
|---|---|---|
| Immediate clinical triage | Individual serious possible adverse event | As clinically appropriate, without waiting for analysis |
| Service pause | Broken context, unsafe restoration or credible safety signal | Independently of statistical significance |
| Scheduled inference | Frozen endpoint, roster, analysis and allocated error | Prespecified look |
| Expansion | Satisfied clinical, statistical, operational and governance gates | After independent decision |
| Restart | Corrected version, affected roster and verified recovery | New authorization and appropriate evaluation |

Operational safety monitoring is not constrained by statistical testing schedules. A missed safety signal cannot be excused by an unspent alpha allocation.

## Version control

Every planned look pins the package, configuration, local policy and data extract. A material change requires assessment of whether the estimand still makes sense and whether the confirmatory family must be redesigned. Do not pool incompatible versions merely to increase the denominator.

## Stop, pause, reopen

Document trigger, evidence, decision owner, affected cohort, actions, follow-up, and whether a previous conclusion is withdrawn. Distinguish withdrawal from evidence that the earlier version had no harm. Ensure restoration remains staffed after the intervention ends.

## Worked allocation

A fictional plan with 4 looks, 2 endpoints and 3 confirmatory groups has 24 claims. Equal allocation of family alpha=.05 gives .05/24 per comparison and .05/48 per arm component for a one-sided difference envelope. This arithmetic does not imply the plan is adequately powered.

## Statistical review

Approve the estimands, family, error allocation and confidence construction. Report planned and actual looks. If deviations occur, disclose them and distinguish exploratory results. Seek independent statistical review for sequential designs, futility rules and correlated outcomes. Never describe a naive fixed-sample interval checked repeatedly as anytime-valid.
