"""Synthetic delegation workload accounting, not clinical decision software."""
from dataclasses import dataclass, asdict, replace
from math import isfinite
import json


def nonnegative(x, label):
    if not isfinite(x) or x < 0:
        raise ValueError(f"{label} must be finite and nonnegative")
    return x


def probability(x, label):
    if nonnegative(x, label) > 1:
        raise ValueError(f"{label} must be <= 1")
    return x


@dataclass(frozen=True)
class Architecture:
    name: str
    eligible_cases: float
    accepted_fraction: float
    accepted_human_hours: float
    deferred_human_hours: float
    deferred_handoff_hours: float
    fixed_human_hours: float
    staffed_hours: float
    resource_cost_per_hour: float
    model_cost_per_case: float
    accepted_checker_cost: float
    fixed_cost: float
    accepted_endpoint_probability: float
    timely_deferral_fraction: float
    timely_deferred_endpoint_probability: float
    late_deferred_endpoint_probability: float
    evidence_eligible_assumption: bool = False

    def validate(self):
        if not self.name or type(self.evidence_eligible_assumption) is not bool:
            raise ValueError("Name and boolean external eligibility required")
        for key, value in asdict(self).items():
            if key in ("name", "evidence_eligible_assumption"):
                continue
            if key in ("accepted_fraction", "accepted_endpoint_probability",
                       "timely_deferral_fraction", "timely_deferred_endpoint_probability",
                       "late_deferred_endpoint_probability"):
                probability(value, key)
            else:
                nonnegative(value, key)


def evaluate(a):
    a.validate()
    accepted = a.eligible_cases * a.accepted_fraction
    deferred = a.eligible_cases - accepted
    timely = deferred * a.timely_deferral_fraction
    late = deferred - timely
    hours = (accepted * a.accepted_human_hours +
             deferred * (a.deferred_human_hours + a.deferred_handoff_hours) +
             a.fixed_human_hours)
    resource_cost = hours * a.resource_cost_per_hour
    technology_cost = (a.eligible_cases * a.model_cost_per_case +
                       accepted * a.accepted_checker_cost + a.fixed_cost)
    expected_events = (accepted * a.accepted_endpoint_probability +
                       timely * a.timely_deferred_endpoint_probability +
                       late * a.late_deferred_endpoint_probability)
    return {
        "name": a.name,
        "eligible_cases": a.eligible_cases,
        "accepted": accepted,
        "deferred": deferred,
        "timely_deferred": timely,
        "late_deferred": late,
        "required_human_hours": hours,
        "staffed_shortfall_hours": max(hours - a.staffed_hours, 0),
        "resource_cost_assuming_all_required_work_supplied": resource_cost,
        "technology_cost": technology_cost,
        "total_resource_cost_in_scope": resource_cost + technology_cost,
        "expected_hypothetical_endpoint_events": expected_events,
        "hypothetical_endpoint_probability": (expected_events / a.eligible_cases
                                             if a.eligible_cases else None),
        "external_evidence_eligibility_assumption": a.evidence_eligible_assumption,
        "warning": "Not an empirical outcome, staffing recommendation or authorization.",
    }


def eligible_results(architectures):
    """Filter external synthetic status, never derive clinical eligibility."""
    return [evaluate(a) for a in architectures if a.evidence_eligible_assumption]


def example():
    return Architecture(
        name="selective_synthetic", eligible_cases=10000,
        accepted_fraction=.7, accepted_human_hours=.1,
        deferred_human_hours=.5, deferred_handoff_hours=.05,
        fixed_human_hours=100, staffed_hours=3000,
        resource_cost_per_hour=60, model_cost_per_case=1,
        accepted_checker_cost=.5, fixed_cost=20000,
        accepted_endpoint_probability=.002, timely_deferral_fraction=.95,
        timely_deferred_endpoint_probability=.005,
        late_deferred_endpoint_probability=.05)


def main():
    a = example()
    scenarios = [
        a,
        replace(a, name="review_all", accepted_fraction=0,
                deferred_handoff_hours=0, timely_deferral_fraction=1),
        replace(a, name="poor_fallback", timely_deferral_fraction=.5),
        replace(a, name="more_review", accepted_human_hours=.4),
        replace(a, name="lower_checker_price", accepted_checker_cost=.1),
        replace(a, name="more_staff", staffed_hours=4500),
    ]
    print(json.dumps({"warning": "SYNTHETIC AND NOT VALIDATED",
                      "scenarios": [{"assumptions": asdict(s), "results": evaluate(s)}
                                    for s in scenarios]}, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
