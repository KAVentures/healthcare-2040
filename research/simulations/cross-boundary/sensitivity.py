"""Synthetic financing sensitivity. No clinical advice or real expenditure estimates."""
from itertools import product
from math import isfinite
import csv
import sys
from model import transfer_interval


def scenarios(first_gross_values, first_cost_values, second_cost_values):
    """Gross benefits are explicitly assumed cash, not value of released capacity."""
    for benefit, own_cost, receiving_cost in product(
            first_gross_values, first_cost_values, second_cost_values):
        if any(not isfinite(x) or x < 0 for x in (benefit, own_cost, receiving_cost)):
            raise ValueError("Nonnegative finite assumed amounts required")
        a = benefit - own_cost
        b = -receiving_cost
        interval = transfer_interval(a, b)
        yield {
            "assumed_first_gross_cash_benefit": benefit,
            "first_incremental_cash_cost": own_cost,
            "second_incremental_cash_cost": receiving_cost,
            "first_net": a,
            "second_net": b,
            "joint_net": a + b,
            "feasible_nonnegative_transfer": interval is not None,
            "minimum_transfer": interval[0] if interval else None,
            "maximum_transfer": interval[1] if interval else None,
        }


def robust_interval(rows):
    """One unchanged transfer that works in every supplied scenario, or None."""
    rows = list(rows)
    if not rows:
        raise ValueError("At least one scenario required")
    if any(not r["feasible_nonnegative_transfer"] for r in rows):
        return None
    low = max(r["minimum_transfer"] for r in rows)
    high = min(r["maximum_transfer"] for r in rows)
    return (low, high) if low <= high else None


def example():
    return list(scenarios((600000, 1200000, 1800000),
                          (200000, 400000, 600000),
                          (300000, 600000, 900000)))


def main():
    rows = example()
    writer = csv.DictWriter(sys.stdout, fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)


if __name__ == "__main__":
    main()
