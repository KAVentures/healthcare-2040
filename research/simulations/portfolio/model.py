"""Illustrative capacity and time-release models; never clinical guidance."""
from dataclasses import dataclass
from itertools import combinations
from math import isclose, isfinite
from typing import Dict, Iterable, Mapping, Tuple


def nonnegative(x, label):
    if not isfinite(x) or x < 0:
        raise ValueError(f"{label} must be finite and nonnegative")
    return x


def proportion(x, label):
    nonnegative(x, label)
    if x > 1:
        raise ValueError(f"{label} must be at most one")
    return x


@dataclass(frozen=True)
class CaseClass:
    name: str
    share: float
    hours: Mapping[str, float]


@dataclass(frozen=True)
class Intervention:
    name: str
    cost: float
    capacity_multipliers: Mapping[str, float]
    work_multipliers: Mapping[str, float]


@dataclass(frozen=True)
class CapacityResult:
    completion_bound: float
    binding: Tuple[str, ...]
    resource_bounds: Dict[str, float]


def capacity_bound(available, cases, demand):
    """Fixed-mix fluid upper bound. All values use one common period."""
    nonnegative(demand, "demand")
    if not available or not cases:
        raise ValueError("Resources and cases required")
    if not isclose(sum(c.share for c in cases), 1.0, abs_tol=1e-9):
        raise ValueError("Case shares must sum to one")
    for resource, hours in available.items():
        nonnegative(hours, resource)
    for case in cases:
        proportion(case.share, "case share")
        if set(case.hours) - set(available):
            raise ValueError("Unknown resource in case")
        for resource, amount in case.hours.items():
            nonnegative(amount, resource)
    bounds = {"demand": demand}
    if "demand" in available:
        raise ValueError("'demand' is a reserved resource name")
    for resource, hours in available.items():
        required = sum(c.share * c.hours.get(resource, 0) for c in cases)
        if required > 0:
            bounds[resource] = hours / required
    result = min(bounds.values())
    return CapacityResult(result, tuple(sorted(k for k, v in bounds.items()
                         if isclose(v, result, abs_tol=1e-9))), bounds)


def apply_portfolio(available, cases, interventions):
    """Multiplicative effects; interactions are not empirically identified."""
    capacity = dict(available)
    work = {resource: 1.0 for resource in available}
    total_cost = 0.0
    used = set()
    for item in interventions:
        if not item.name or item.name in used:
            raise ValueError("Intervention names must be distinct and nonempty")
        used.add(item.name)
        total_cost += nonnegative(item.cost, "cost")
        if (set(item.capacity_multipliers) | set(item.work_multipliers)) - set(available):
            raise ValueError("Unknown intervention resource")
        for resource, multiplier in item.capacity_multipliers.items():
            capacity[resource] *= nonnegative(multiplier, "capacity multiplier")
        for resource, multiplier in item.work_multipliers.items():
            work[resource] *= nonnegative(multiplier, "work multiplier")
    updated = [CaseClass(c.name, c.share, {r: v * work[r] for r, v in c.hours.items()})
               for c in cases]
    return capacity, updated, total_cost


def enumerate_portfolios(available, cases, demand, choices, budget):
    """Enumerate finite synthetic options subject to a budget; not optimization of care."""
    nonnegative(budget, "budget")
    baseline = capacity_bound(available, cases, demand).completion_bound
    choices = tuple(choices)
    if len(choices) > 16:
        raise ValueError("Exhaustive enumeration limited to 16 interventions")
    results = []
    for size in range(len(choices) + 1):
        for selected in combinations(choices, size):
            cap, mix, cost = apply_portfolio(available, cases, selected)
            if cost > budget:
                continue
            outcome = capacity_bound(cap, mix, demand)
            results.append({
                "portfolio": "+".join(i.name for i in selected) or "baseline",
                "cost": cost,
                "completion_bound": outcome.completion_bound,
                "increment": outcome.completion_bound - baseline,
                "binding": "|".join(outcome.binding),
            })
    return sorted(results, key=lambda x: (-x["completion_bound"], x["cost"], x["portfolio"]))


def net_time_release(eligible, adoption, success, saving_minutes, review_minutes,
                     corrections_per_use, correction_minutes, fixed_minutes):
    """Bookkeeping for a single role and period; negative net values allowed."""
    for label, amount in (
        ("eligible", eligible), ("saving", saving_minutes), ("review", review_minutes),
        ("corrections per use", corrections_per_use), ("correction minutes", correction_minutes),
        ("fixed minutes", fixed_minutes)):
        nonnegative(amount, label)
    proportion(adoption, "adoption")
    proportion(success, "success")
    used = eligible * adoption
    gross = used * success * saving_minutes
    review = used * review_minutes
    correction = used * corrections_per_use * correction_minutes
    return {"used_cases": used, "gross_minutes": gross, "review_minutes": review,
            "correction_minutes": correction, "fixed_minutes": fixed_minutes,
            "net_minutes": gross - review - correction - fixed_minutes}


def additional_episode_bound(net_minutes, care_fraction, minutes_per_episode,
                             unmet_demand, downstream_headroom):
    proportion(care_fraction, "care fraction")
    nonnegative(minutes_per_episode, "minutes per episode")
    if minutes_per_episode == 0:
        raise ValueError("Minutes per episode must be positive")
    nonnegative(unmet_demand, "unmet demand")
    nonnegative(downstream_headroom, "downstream headroom")
    if not isfinite(net_minutes):
        raise ValueError("Net time must be finite")
    return min(max(0.0, net_minutes) * care_fraction / minutes_per_episode,
               unmet_demand, downstream_headroom)


def mm1_wait_hours(arrivals, service):
    nonnegative(arrivals, "arrivals")
    nonnegative(service, "service")
    if service == 0:
        raise ValueError("Service rate must be positive")
    if arrivals >= service:
        return float("inf")
    return arrivals / (service * (service - arrivals))


def example():
    available = {"clinician": 80, "diagnostic": 60, "bed": 48}
    cases = [CaseClass("routine", .7, {"clinician": .5, "diagnostic": .25}),
             CaseClass("complex", .3, {"clinician": 1, "diagnostic": 1, "bed": 2})]
    choices = [
        Intervention("clinician-time", 20, {}, {"clinician": .8}),
        Intervention("diagnostic-time", 20, {}, {"diagnostic": .8}),
        Intervention("bed-hours", 30, {"bed": 1.25}, {}),
        Intervention("coordination", 20, {}, {"bed": .9}),
    ]
    return available, cases, choices


def main():
    available, cases, choices = example()
    print("SYNTHETIC SCENARIOS ONLY — no clinical or empirical predictions")
    for demand in (70, 100, 150):
        for budget in (20, 40, 60):
            print(f"demand={demand} budget={budget}")
            for result in enumerate_portfolios(available, cases, demand, choices, budget)[:5]:
                print(result)
    print("time release:", net_time_release(100, .8, .9, 5, 1, .1, 10, 40))
    print("queue example:", mm1_wait_hours(9, 10), mm1_wait_hours(9, 12))


if __name__ == "__main__":
    main()
