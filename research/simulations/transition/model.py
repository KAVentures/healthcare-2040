"""Synthetic annual stock-flow model. No clinical or national forecasts."""
from dataclasses import dataclass, asdict, replace
from math import isfinite
import argparse
import csv
import json
import sys


def nonnegative(x, label):
    if not isfinite(x) or x < 0:
        raise ValueError(f"{label} must be finite and nonnegative")
    return x


def fraction(x, label):
    nonnegative(x, label)
    if x > 1:
        raise ValueError(f"{label} must be <= 1")
    return x


@dataclass(frozen=True)
class Baseline:
    demand: float = 100000
    backlog: float = 5000
    staff_hours: float = 100000
    hours_per_episode: float = 1
    downstream_slots: float = 100000
    staff_cost_per_hour: float = 60
    downstream_cost_per_completion: float = 40

    def validate(self):
        for name, value in asdict(self).items():
            nonnegative(value, name)
        if self.hours_per_episode <= 0:
            raise ValueError("Positive work requirement required")


@dataclass(frozen=True)
class Scenario:
    name: str
    demand_growth: float = .02
    staff_growth: float = .01
    downstream_growth: float = .01
    eligible_share: float = .4
    terminal_adoption: float = 0
    terminal_success: float = 0
    terminal_time_reduction: float = 0
    terminal_review_hours_per_use: float = 0
    terminal_rework_hours_per_use: float = 0
    capacity_allocation: float = .7
    terminal_ai_cost_per_use: float = 0
    terminal_fixed_programme_cost: float = 0

    def validate(self):
        if not self.name:
            raise ValueError("Name required")
        for key in ("demand_growth", "staff_growth", "downstream_growth"):
            value = getattr(self, key)
            if not isfinite(value) or value <= -1:
                raise ValueError(f"{key} must be finite and greater than -1")
        for key in ("eligible_share", "terminal_adoption", "terminal_success",
                    "terminal_time_reduction", "capacity_allocation"):
            fraction(getattr(self, key), key)
        for key in ("terminal_review_hours_per_use", "terminal_rework_hours_per_use",
                    "terminal_ai_cost_per_use", "terminal_fixed_programme_cost"):
            nonnegative(getattr(self, key), key)


def annual(base, scenario, year, start, end, prior_backlog):
    base.validate()
    scenario.validate()
    nonnegative(prior_backlog, "prior backlog")
    if not start <= year <= end or end <= start:
        raise ValueError("Invalid horizon")
    t = year - start
    ramp = t / (end - start)
    arrivals = base.demand * (1 + scenario.demand_growth) ** t
    staff = base.staff_hours * (1 + scenario.staff_growth) ** t
    downstream = base.downstream_slots * (1 + scenario.downstream_growth) ** t
    adoption = scenario.terminal_adoption * ramp
    # Conditional performance per actual use is held at the scenario endpoint;
    # adoption ramps linearly. This is a simplification, not a capability forecast.
    gross = (adoption * scenario.terminal_success * base.hours_per_episode
             * scenario.eligible_share * scenario.terminal_time_reduction)
    review = adoption * scenario.terminal_review_hours_per_use
    rework = adoption * scenario.terminal_rework_hours_per_use
    net = gross - review - rework
    allocated = max(net, 0) * scenario.capacity_allocation
    effective_work = base.hours_per_episode - allocated + max(-net, 0)
    if effective_work <= 0:
        raise ValueError("Positive effective staff work required; revise assumptions")
    staff_capacity = staff / effective_work
    total_demand = arrivals + prior_backlog
    completed = min(total_demand, staff_capacity, downstream)
    backlog = total_demand - completed
    uses = completed * adoption
    staff_cost = staff * base.staff_cost_per_hour
    downstream_cost = completed * base.downstream_cost_per_completion
    ai_cost = uses * scenario.terminal_ai_cost_per_use
    programme_cost = ramp * scenario.terminal_fixed_programme_cost
    cost = staff_cost + downstream_cost + ai_cost + programme_cost
    return {
        "scenario": scenario.name,
        "year": year,
        "arrivals": arrivals,
        "opening_backlog": prior_backlog,
        "total_demand": total_demand,
        "staff_hours": staff,
        "downstream_slots": downstream,
        "adoption": adoption,
        "uses": uses,
        "gross_hours_saved_per_episode": gross,
        "review_hours_per_episode": review,
        "rework_hours_per_episode": rework,
        "net_hours_released_per_episode": net,
        "capacity_hours_allocated_per_episode": allocated,
        "effective_hours_per_episode": effective_work,
        "staff_capacity_bound": staff_capacity,
        "completed": completed,
        "closing_backlog": backlog,
        "noncapacity_released_hours": completed * max(net, 0) *
                                      (1 - scenario.capacity_allocation),
        "extra_work_hours": completed * max(-net, 0),
        "staff_cost": staff_cost,
        "downstream_cost": downstream_cost,
        "ai_cost": ai_cost,
        "programme_cost": programme_cost,
        "total_cost": cost,
        "cost_per_completion": cost / completed if completed else None,
    }


def project(base, scenario, start=2026, end=2040):
    base.validate()
    scenario.validate()
    if not isinstance(start, int) or not isinstance(end, int) or end <= start:
        raise ValueError("Integer horizon with end > start required")
    backlog = base.backlog
    rows = []
    for year in range(start, end + 1):
        row = annual(base, scenario, year, start, end, backlog)
        rows.append(row)
        backlog = row["closing_backlog"]
    return rows


def examples():
    reference = Scenario("reference")
    constrained = replace(reference, name="constrained", terminal_adoption=.35,
                          terminal_success=.75, terminal_time_reduction=.3,
                          terminal_review_hours_per_use=.04,
                          terminal_rework_hours_per_use=.02,
                          terminal_ai_cost_per_use=2,
                          terminal_fixed_programme_cost=200000)
    uneven = replace(reference, name="uneven", terminal_adoption=.8,
                     terminal_success=.9, terminal_time_reduction=.7,
                     terminal_review_hours_per_use=.03,
                     terminal_rework_hours_per_use=.01,
                     terminal_ai_cost_per_use=1,
                     terminal_fixed_programme_cost=250000)
    accelerated = replace(uneven, name="accelerated", downstream_growth=.025,
                          terminal_adoption=.95, terminal_success=.95,
                          terminal_time_reduction=.85,
                          terminal_review_hours_per_use=.015,
                          terminal_rework_hours_per_use=.005)
    return [reference, constrained, uneven, accelerated,
            replace(accelerated, name="demand_pressure", demand_growth=.035),
            replace(accelerated, name="high_oversight",
                    terminal_review_hours_per_use=.18,
                    terminal_rework_hours_per_use=.06)]


def compare(rows, reference_rows):
    if len(rows) != len(reference_rows):
        raise ValueError("Comparable horizons required")
    out = []
    for row, ref in zip(rows, reference_rows):
        if row["year"] != ref["year"]:
            raise ValueError("Comparable years required")
        out.append({
            "year": row["year"], "scenario": row["scenario"],
            "additional_completions": row["completed"] - ref["completed"],
            "backlog_difference": row["closing_backlog"] - ref["closing_backlog"],
            "incremental_cost": row["total_cost"] - ref["total_cost"],
        })
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--format", choices=("json", "csv"), default="json")
    args = parser.parse_args()
    base = Baseline()
    scenarios = examples()
    outputs = {s.name: project(base, s) for s in scenarios}
    if args.format == "csv":
        rows = [r for s in scenarios for r in outputs[s.name]]
        writer = csv.DictWriter(sys.stdout, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
        return
    print(json.dumps({
        "warning": "SYNTHETIC AND NOT VALIDATED",
        "baseline_assumptions": asdict(base),
        "scenario_assumptions": [asdict(s) for s in scenarios],
        "annual_outputs": outputs,
        "comparisons": {s.name: compare(outputs[s.name], outputs["reference"])
                        for s in scenarios},
    }, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
