"""Synthetic scenario sensitivity and inverse capacity analysis.

No estimated probabilities, clinical decisions, or national forecasts.
"""
import argparse
import copy
import csv
from itertools import product
from pathlib import Path
import sys
from model import load, simulate, role_capacity, validate


def candidate(base, growth, review_multiplier, exit_improvement, extra_demand):
    s = copy.deepcopy(base)
    s["physical_growth"] = growth
    s["extra_demand"] = extra_demand
    for role in s["roles"]:
        role["review"] *= review_multiplier
        role["exit_improvement"] = exit_improvement
    validate(s)
    return s


def terminal(s):
    return list(simulate(s))[-1]


def relaxed_physical_backlog(s):
    """Keep initial physical slots; remove later physical bottleneck."""
    validate(s)
    stocks = [r["fte"] for r in s["roles"]]
    backlog = s["backlog"]
    for year in range(s["start"],s["end"]+1):
        t = year-s["start"]
        ramp = t/(s["end"]-s["start"])
        arrivals = s["demand"]*(1+s["demand_growth"])**t*(1+s["extra_demand"]*ramp)
        caps = [role_capacity(r,n,ramp)["capacity"] for r,n in zip(s["roles"],stocks)]
        if t==0:
            caps.append(s["physical"])
        backlog = max(0,backlog+arrivals-min(caps))
        stocks = [n*(1-(r["exit"]-r["exit_improvement"]*ramp))+r["entry"]
                  for r,n in zip(s["roles"],stocks)]
    return backlog


def grid(base):
    for d,m,r,g in product((0,.12),(1,3,6),(0,.006,.012),(.007,.02,.028,.04)):
        s = candidate(base,g,m,r,d)
        v = terminal(s)
        yield {"additional_demand":d,"review_multiplier":m,"exit_improvement":r,
               "physical_growth":g,"closing_backlog":v["closing_backlog"],
               "completions":v["completions"],"arrivals":v["arrivals"],
               "cumulative_completions":v["cumulative_completions"],
               "discounted_cost":v["discounted_cost"],"binding":v["binding"],
               "clears":v["closing_backlog"]<=1}


def inverse(base,m,r,d,upper=.1,tolerance=1):
    """Conditional minimum growth within [0, upper], not a policy prescription."""
    if upper<0 or tolerance<0:
        raise ValueError("Nonnegative bounds required")
    s = candidate(base,upper,m,r,d)
    ceiling = relaxed_physical_backlog(s)
    result = {"additional_demand":d,"review_multiplier":m,"exit_improvement":r,
              "role_only_backlog":ceiling,"minimum_growth":None,"status":""}
    def backlog(g):
        return terminal(candidate(base,g,m,r,d))["closing_backlog"]
    if backlog(0)<=tolerance:
        result.update(minimum_growth=0,status="already feasible at zero growth")
    elif ceiling>tolerance:
        result.update(status="role ceiling prevents clearance")
    elif backlog(upper)>tolerance:
        result.update(status="not feasible within search range")
    else:
        lo,hi = 0,upper
        for _ in range(45):
            mid = (lo+hi)/2
            if backlog(mid)<=tolerance:
                hi = mid
            else:
                lo = mid
        result.update(minimum_growth=hi,status="conditional threshold")
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inverse",action="store_true")
    args = parser.parse_args()
    base = next(s for s in load(Path(__file__).with_name("scenarios.json"))
                if s["name"]=="accelerated_joint")
    rows = (list(inverse(base,m,r,d) for d,m,r in product((0,.12),(1,3,6),(0,.006,.012)))
            if args.inverse else list(grid(base)))
    writer = csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)


if __name__=="__main__":
    main()
