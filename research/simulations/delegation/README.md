# Synthetic delegation architecture workload and budget

Research-only standard-library Python prototype. All inputs are synthetic; no validated clinical thresholds, model safety estimates or patient decisions. Execution testing remains pending.

    python research/simulations/delegation/model.py
    python -m unittest discover -s research/simulations/delegation -p 'test_*.py'

## Accounting

A fixed eligible population has an externally specified accepted fraction. Accepted cases consume checking and review work; deferred cases consume human assessment plus handoff work. Fixed programme hours and cost are added. The model calculates total required human hours and potential staffed shortfall, then adds a deliberately simple illustrative monetary valuation of all required hours plus technology cost.

Outcome probabilities are provided separately for accepted cases and timely or delayed deferred cases. They are hypothetical conditional endpoints with the same denominator. The weighted average uses the chain rule, not independence. The model does not infer a causal relation between required staff hours and the timely deferral fraction. A scenario that declares high timely escalation despite a staffing shortfall is an assumption needing investigation, not a verified feasible plan.

The feasible portfolio filter uses externally supplied evidence eligibility only. It does not use a numeric harm threshold, rank clinically unauthorized actions, or optimize clinical care. Even an externally marked eligible synthetic scenario is not clinically authorized.

## Example scenarios

Review-all, selective delegation with reliable fallback, selective delegation with poor fallback, cheaper checking, and high review burden. Compare hours, shortfall, cost, coverage and illustrative endpoint separately. A scenario can have less required labor but worse overall outcomes. No output measures physician replacement, health-system savings or acceptable clinical risk.

## Extensions

Use local time measurements, multiple professional roles, queue distributions, clinically meaningful patient outcomes, episode-level interactions, validated cost estimates and independent review. Explicitly model available escalation capacity and delays with empirical or calibrated queue models. This prototype is a bookkeeping example only.
