"""Illustrative incremental budget impact; no clinical or vendor-specific data."""
from dataclasses import dataclass, replace, asdict
from math import isfinite
import json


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
class Period:
    eligible: float
    adoption: float
    success: float
    minutes_saved: float
    review_minutes: float
    corrections_per_use: float
    correction_minutes: float
    fixed_staff_hours: float
    cash_fraction: float
    care_fraction: float
    cash_value_per_hour: float
    extra_work_cost_per_hour: float
    hours_per_additional_episode: float
    unmet_demand: float
    downstream_headroom: float
    fixed_cost: float
    cost_per_use: float
    downstream_cost_per_episode: float

    def validate(self):
        for key, value in asdict(self).items():
            nonnegative(value, key)
        for key in ("adoption", "success", "cash_fraction", "care_fraction"):
            fraction(getattr(self, key), key)
        if self.cash_fraction + self.care_fraction > 1 + 1e-12:
            raise ValueError("Cash and care time allocations cannot overlap")
        if self.hours_per_additional_episode <= 0:
            raise ValueError("Positive marginal care hours required")


def evaluate(p):
    p.validate()
    uses = p.eligible * p.adoption
    successful_uses = uses * p.success
    gross_hours = successful_uses * p.minutes_saved / 60
    review_hours = uses * p.review_minutes / 60
    correction_hours = uses * p.corrections_per_use * p.correction_minutes / 60
    net = gross_hours - review_hours - correction_hours - p.fixed_staff_hours
    available = max(net, 0)
    extra_hours = max(-net, 0)
    cash_hours = available * p.cash_fraction
    care_hours = available * p.care_fraction
    episode_bound = min(care_hours / p.hours_per_additional_episode,
                        p.unmet_demand, p.downstream_headroom)
    cash_savings = cash_hours * p.cash_value_per_hour
    extra_work_cost = extra_hours * p.extra_work_cost_per_hour
    variable_cost = uses * p.cost_per_use
    downstream_cost = episode_bound * p.downstream_cost_per_episode
    expenditure = p.fixed_cost + variable_cost + downstream_cost + extra_work_cost
    return {
        "uses": uses,
        "successful_uses": successful_uses,
        "gross_hours": gross_hours,
        "review_hours": review_hours,
        "correction_hours": correction_hours,
        "fixed_staff_hours": p.fixed_staff_hours,
        "net_hours": net,
        "cash_hours": cash_hours,
        "care_hours_planned": care_hours,
        "additional_episode_bound": episode_bound,
        "care_hours_realized_in_scenario": episode_bound * p.hours_per_additional_episode,
        "other_or_unrealized_hours": available - cash_hours -
                                     episode_bound * p.hours_per_additional_episode,
        "extra_staff_hours": extra_hours,
        "cash_savings": cash_savings,
        "fixed_cash_cost": p.fixed_cost,
        "variable_cash_cost": variable_cost,
        "downstream_cash_cost": downstream_cost,
        "extra_work_cost": extra_work_cost,
        "incremental_expenditure": expenditure,
        "incremental_budget_impact": expenditure - cash_savings,
    }


def project(periods, upfront_cost=0, exit_cost=0, discount_rate=0):
    """Positive cash impact is additional spending; upfront at time zero."""
    nonnegative(upfront_cost, "upfront cost")
    nonnegative(exit_cost, "exit cost")
    nonnegative(discount_rate, "discount rate")
    rows = [evaluate(p) for p in periods]
    if not rows:
        raise ValueError("At least one annual period required")
    total = upfront_cost + exit_cost + sum(r["incremental_budget_impact"] for r in rows)
    discounted = upfront_cost + sum(
        r["incremental_budget_impact"] / (1 + discount_rate) ** year
        for year, r in enumerate(rows, 1)
    ) + exit_cost / (1 + discount_rate) ** len(rows)
    return {
        "annual_periods": rows,
        "upfront_cost": upfront_cost,
        "exit_cost": exit_cost,
        "discount_rate": discount_rate,
        "undiscounted_incremental_budget_impact": total,
        "discounted_incremental_budget_impact": discounted,
        "total_additional_episode_bound": sum(r["additional_episode_bound"] for r in rows),
    }


def break_even_variable_cost(p):
    """Max nonnegative cost/use for zero annual impact, or None if infeasible.
    Excludes upfront, exit, health benefits and multi-year timing."""
    result = evaluate(replace(p, cost_per_use=0))
    if result["uses"] == 0:
        return None
    margin = result["cash_savings"] - result["incremental_expenditure"]
    return margin / result["uses"] if margin >= 0 else None


def example():
    return Period(eligible=10000, adoption=.8, success=.9, minutes_saved=8,
                  review_minutes=1, corrections_per_use=.1, correction_minutes=5,
                  fixed_staff_hours=60, cash_fraction=.2, care_fraction=.5,
                  cash_value_per_hour=60, extra_work_cost_per_hour=60,
                  hours_per_additional_episode=.5, unmet_demand=1200,
                  downstream_headroom=300, fixed_cost=20000, cost_per_use=.6,
                  downstream_cost_per_episode=15)


def main():
    base = example()
    scenarios = {
        "baseline_assumptions": base,
        "lower_adoption": replace(base, adoption=.4),
        "higher_review": replace(base, review_minutes=4),
        "lower_contract_cost": replace(base, fixed_cost=5000, cost_per_use=.2),
        "more_downstream_headroom": replace(base, downstream_headroom=900),
        "less_cash_more_care": replace(base, cash_fraction=0, care_fraction=.7),
        "higher_effect_lower_cost": replace(base, minutes_saved=12, fixed_cost=5000,
                                            cost_per_use=.2, review_minutes=.5),
    }
    out = {}
    for name, p in scenarios.items():
        out[name] = {
            "assumptions": asdict(p),
            "annual": evaluate(p),
            "break_even_cost_per_use": break_even_variable_cost(p),
            "three_year": project([replace(p, adoption=p.adoption / 2), p, p],
                                  upfront_cost=12000, exit_cost=3000,
                                  discount_rate=.03),
        }
    print(json.dumps({"warning": "SYNTHETIC AND NOT VALIDATED", "scenarios": out},
                     indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
