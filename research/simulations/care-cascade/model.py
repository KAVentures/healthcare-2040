"""Illustrative expected-count pathway model; not a screening or allocation tool."""
from dataclasses import dataclass, asdict, replace
from math import isfinite
import json


@dataclass(frozen=True)
class Cascade:
    population: float
    prevalence: float
    access_with_condition: float
    access_without_condition: float
    usable_with_condition: float
    usable_without_condition: float
    sensitivity: float
    specificity: float
    referral_fraction: float
    confirmation_capacity: float
    action_fraction: float
    action_capacity: float

    def validate(self):
        for key, val in asdict(self).items():
            if not isfinite(val) or val < 0:
                raise ValueError(f"{key} must be finite and nonnegative")
            if key not in {"population", "confirmation_capacity",
                           "action_capacity"} and val > 1:
                raise ValueError(f"{key} must be <= 1")


def evaluate(c):
    c.validate()
    with_condition = c.population * c.prevalence
    without_condition = c.population - with_condition
    reached_condition = with_condition * c.access_with_condition
    reached_other = without_condition * c.access_without_condition
    tested_condition = reached_condition * c.usable_with_condition
    tested_other = reached_other * c.usable_without_condition
    true_positive = tested_condition * c.sensitivity
    false_negative = tested_condition - true_positive
    true_negative = tested_other * c.specificity
    false_positive = tested_other - true_negative
    demand_true = true_positive * c.referral_fraction
    demand_false = false_positive * c.referral_fraction
    demand = demand_true + demand_false
    confirmed = min(demand, c.confirmation_capacity)
    fraction_served = confirmed / demand if demand else 0
    confirmed_true = demand_true * fraction_served
    confirmed_false = demand_false * fraction_served
    action_demand = confirmed_true * c.action_fraction
    completed = min(action_demand, c.action_capacity)
    return {
        "population_with_condition": with_condition,
        "population_without_condition": without_condition,
        "reached": reached_condition + reached_other,
        "usable_tests": tested_condition + tested_other,
        "unusable_inputs": reached_condition + reached_other -
                           tested_condition - tested_other,
        "true_positive": true_positive,
        "false_negative_among_tested": false_negative,
        "true_negative": true_negative,
        "false_positive": false_positive,
        "confirmation_demand": demand,
        "confirmation_completed": confirmed,
        "confirmation_unserved": demand - confirmed,
        "confirmed_true_positive": confirmed_true,
        "confirmed_false_positive": confirmed_false,
        "appropriate_action_demand": action_demand,
        "appropriate_actions_completed": completed,
        "action_capacity_unserved": action_demand - completed,
        "condition_population_without_completed_action": with_condition - completed,
        "note": "Confirmation assumed perfect; proportional capacity allocation is illustrative only.",
    }


def example():
    return Cascade(10000, .1, .5, .5, .95, .95, .85, .95,
                   .8, 400, .9, 250)


def main():
    c = example()
    scenarios = {
        "baseline_assumptions": c,
        "better_access": replace(c, access_with_condition=.9,
                                 access_without_condition=.9),
        "higher_sensitivity": replace(c, sensitivity=.95),
        "higher_specificity": replace(c, specificity=.99),
        "receiving_capacity": replace(c, confirmation_capacity=800,
                                      action_capacity=500),
        "combined": replace(c, access_with_condition=.9,
                            access_without_condition=.9, sensitivity=.95,
                            specificity=.99, confirmation_capacity=800,
                            action_capacity=700),
    }
    print(json.dumps({"warning": "SYNTHETIC AND NOT CLINICALLY VALIDATED",
                      "scenarios": {k: {"inputs": asdict(v), "outputs": evaluate(v)}
                                    for k,v in scenarios.items()}},
                     indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
