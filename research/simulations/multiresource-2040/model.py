"""Synthetic multi-resource transition accounting, not a clinical or staffing tool."""
import argparse
import csv
import json
from math import isfinite
from pathlib import Path
import sys


def finite(x, name):
    if not isinstance(x, (int, float)) or isinstance(x, bool) or not isfinite(x):
        raise ValueError(f"{name}: finite number required")
    return x


def nonnegative(x, name):
    if finite(x, name) < 0:
        raise ValueError(f"{name}: nonnegative required")
    return x


def positive(x, name):
    if nonnegative(x, name) == 0:
        raise ValueError(f"{name}: positive required")
    return x


def fraction(x, name):
    if nonnegative(x, name) > 1:
        raise ValueError(f"{name}: fraction required")
    return x


def validate(s):
    if not isinstance(s["name"], str) or not s["name"]:
        raise ValueError("Nonempty scenario name required")
    if type(s["start"]) is not int or type(s["end"]) is not int:
        raise ValueError("Integer years required")
    if not 1 <= s["end"] - s["start"] <= 100:
        raise ValueError("Horizon must be 1–100 years")
    for key in ("demand", "backlog", "extra_demand", "program_cost", "tech_cost",
                "discount", "physical_cost", "variable_cost"):
        nonnegative(s[key], key)
    positive(s["physical"], "physical")
    for key in ("demand_growth", "physical_growth"):
        if finite(s[key], key) <= -1:
            raise ValueError("Growth must be greater than -1")
    if [r["name"] for r in s["roles"]] != ["physician", "nursing"]:
        raise ValueError("Prototype requires physician and nursing roles in that order")
    for r in s["roles"]:
        for key in ("fte", "entry", "cost", "review"):
            nonnegative(r[key], key)
        for key in ("hours", "work"):
            positive(r[key], key)
        for key in ("exit", "exit_improvement", "reserve", "eligible", "adoption",
                    "success", "reduction", "allocation"):
            fraction(r[key], key)
        if r["exit_improvement"] > r["exit"]:
            raise ValueError("Exit improvement exceeds exit rate")
        if r["reserve"] >= 1:
            raise ValueError("Reserve must leave some productive hours")


def role_capacity(r, fte, ramp):
    a = r["adoption"] * ramp
    d = a * (r["success"] * r["eligible"] * r["reduction"] * r["work"] - r["review"])
    h = r["work"] - r["allocation"] * max(d, 0) + max(-d, 0)
    positive(h, "effective hours per episode")
    available = fte * r["hours"] * (1 - r["reserve"])
    return {"name": r["name"], "fte": fte, "net_release": d,
            "hours_per_episode": h, "available_hours": available,
            "capacity": available / h,
            "other_hours_per_completion": max(d, 0) * (1-r["allocation"])}


def simulate(s):
    validate(s)
    stocks = [r["fte"] for r in s["roles"]]
    backlog = s["backlog"]
    cumulative = discounted = 0.0
    for year in range(s["start"], s["end"] + 1):
        t = year - s["start"]
        ramp = t / (s["end"] - s["start"])
        arrivals = s["demand"] * (1+s["demand_growth"])**t * (1+s["extra_demand"]*ramp)
        physical = s["physical"] * (1+s["physical_growth"])**t
        roles = [role_capacity(r,n,ramp) for r,n in zip(s["roles"],stocks)]
        caps = [(r["name"],r["capacity"]) for r in roles] + [("physical",physical)]
        capacity = min(c for _,c in caps)
        completed = min(backlog + arrivals, capacity)
        closing = max(0.0, backlog + arrivals - completed)
        binding = "+".join(name for name,c in caps if abs(c-capacity)<1e-8)
        if backlog + arrivals < capacity - 1e-8:
            binding = "demand"
        cost = (sum(r["cost"]*n for r,n in zip(s["roles"],stocks))
                + physical*s["physical_cost"] + completed*s["variable_cost"]
                + completed*s["tech_cost"]*ramp + s["program_cost"]*ramp)
        cumulative += completed
        discounted += cost/(1+s["discount"])**t
        yield {"scenario":s["name"],"year":year,"arrivals":arrivals,
               "opening_backlog":backlog,"completions":completed,"closing_backlog":closing,
               "binding":binding,"physician_fte":stocks[0],"nursing_fte":stocks[1],
               "physician_capacity":roles[0]["capacity"],"nursing_capacity":roles[1]["capacity"],
               "physical_capacity":physical,
               "physician_effective_hours":roles[0]["hours_per_episode"],
               "nursing_effective_hours":roles[1]["hours_per_episode"],
               "annual_cost":cost,"cost_per_completion":cost/completed if completed else None,
               "cumulative_completions":cumulative,"discounted_cost":discounted}
        backlog = closing
        stocks = [n*(1-(r["exit"]-r["exit_improvement"]*ramp))+r["entry"]
                  for r,n in zip(s["roles"],stocks)]


def load(path):
    payload = json.loads(Path(path).read_text(encoding="utf-8"))
    scenarios = payload["scenarios"]
    if not scenarios or len({s["name"] for s in scenarios}) != len(scenarios):
        raise ValueError("Nonempty uniquely named scenarios required")
    return scenarios


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=Path(__file__).with_name("scenarios.json"))
    parser.add_argument("--terminal", action="store_true")
    args = parser.parse_args()
    rows = [r for s in load(args.input) for r in simulate(s)
            if not args.terminal or r["year"]==s["end"]]
    writer = csv.DictWriter(sys.stdout, fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)


if __name__ == "__main__":
    main()
