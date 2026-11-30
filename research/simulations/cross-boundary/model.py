"""Synthetic actor-level accounting. No patient decisions or authorization."""
from math import isfinite
import json


def finite(x, name):
    if not isfinite(x):
        raise ValueError(f"{name} must be finite")
    return x


def nonnegative(x, name):
    finite(x, name)
    if x < 0:
        raise ValueError(f"{name} must be nonnegative")
    return x


def fraction(x, name):
    if nonnegative(x, name) > 1:
        raise ValueError(f"{name} must be <= 1")
    return x


def transfer_interval(first_net, second_net):
    finite(first_net, "first net")
    finite(second_net, "second net")
    lower = max(0, -second_net)
    upper = first_net
    return (lower, upper) if upper >= lower else None


def after_transfer(first_net, second_net, transfer):
    finite(first_net, "first net")
    finite(second_net, "second net")
    nonnegative(transfer, "transfer")
    return {"first_net": first_net - transfer,
            "second_net": second_net + transfer,
            "joint_net": first_net + second_net}


def released_hours(episodes, adoption, success, gross_minutes,
                   review_minutes, fixed_hours):
    nonnegative(episodes, "episodes")
    fraction(adoption, "adoption")
    fraction(success, "success")
    nonnegative(gross_minutes, "gross minutes")
    nonnegative(review_minutes, "review minutes")
    nonnegative(fixed_hours, "fixed hours")
    return episodes * adoption * (success * gross_minutes - review_minutes) / 60 - fixed_hours


def allocation(net_hours, additional_care, paid_reduction, quality):
    finite(net_hours, "net hours")
    for x, label in ((additional_care, "additional care"),
                     (paid_reduction, "paid reduction"), (quality, "quality")):
        fraction(x, label)
    total = additional_care + paid_reduction + quality
    if total > 1 + 1e-12:
        raise ValueError("Released time cannot be allocated twice")
    available = max(net_hours, 0)
    return {"additional_care_hours": available * additional_care,
            "paid_reduction_hours": available * paid_reduction,
            "quality_hours": available * quality,
            "unassigned_hours": available * max(1-total, 0),
            "additional_work_hours": max(-net_hours, 0)}


def bound(demand, upstream, receiving):
    return min(nonnegative(demand, "demand"),
               nonnegative(upstream, "upstream"),
               nonnegative(receiving, "receiving"))


def main():
    scenarios = [
        ("joint_positive", 1200000, -700000),
        ("joint_negative", 400000, -700000),
        ("no_realized_first_cash", -200000, -700000),
        ("both_positive", 200000, 100000),
    ]
    rows = [{"scenario": name, "first_net": a, "second_net": b,
             "joint_net": a+b, "feasible_transfer_interval": transfer_interval(a,b)}
            for name,a,b in scenarios]
    hours = released_hours(10000, .8, .9, 12, 3, 100)
    print(json.dumps({
        "warning": "SYNTHETIC AND NOT VALIDATED",
        "transfers": rows,
        "example_transfer": after_transfer(1200000,-700000,900000),
        "net_released_hours": hours,
        "allocation": allocation(hours,.6,.1,.2),
        "capacity": {"baseline": bound(160,100,100),
                     "upstream_only": bound(160,140,100),
                     "combined": bound(160,140,130)}
    }, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
