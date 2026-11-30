"""Fictional annual healthcare service model; not a staffing, medical or fiscal forecast."""
import argparse
import csv
import json
import sys
from itertools import product
from math import isfinite
from pathlib import Path


def finite(x, name, lower=0, upper=None):
    if isinstance(x, bool) or not isinstance(x, (int, float)) or not isfinite(x) or x < lower or (upper is not None and x > upper):
        raise ValueError(f"Invalid {name}")
    return x


def simulate(c, s):
    b = c["baseline"]
    start, end = c["start"], c["end"]
    if not isinstance(start, int) or not isinstance(end, int) or end <= start:
        raise ValueError("Invalid horizon")
    for k in ("annual_arrivals", "opening_backlog", "physical", "physical_fixed_per_slot",
              "variable_per_completion", "fixed_other"):
        finite(b[k], k)
    for k in ("timely_unfavorable", "not_timely_unfavorable"):
        finite(b[k], k, 0, 1)
    for k in ("adoption_end", "success_end", "removal_end", "usable"):
        finite(s[k], k, 0, 1)
    for k in ("demand_growth", "physical_growth", "wage_growth"):
        finite(s[k], k, -.99)
    for k in ("entrant_multiplier", "exit_multiplier", "transition_annual", "ai_fixed", "ai_variable"):
        finite(s[k], k)
    if set(b["roles"]) != {"clinical", "receiving"}:
        raise ValueError("This prototype defines exactly two fictional roles")
    for r in b["roles"].values():
        for k in ("fte", "hours", "work", "annual_cost", "entrant", "review"):
            finite(r[k], k)
        if r["hours"] <= 0 or r["work"] <= 0:
            raise ValueError("Positive hours and work required")
        for k in ("exit", "eligible_share"):
            finite(r[k], k, 0, 1)
        if r["exit"] * s["exit_multiplier"] > 1:
            raise ValueError("Exit probability above one")
    fte = {k: r["fte"] for k, r in b["roles"].items()}
    queue = [{"year": start-1, "n": b["opening_backlog"]}]
    cum = cost_cum = 0
    rows = []
    for year in range(start, end+1):
        t = year-start
        progress = t/(end-start)
        ad = s["adoption_end"]*progress
        success = s["success_end"]*progress
        removal = s["removal_end"]*progress
        arr = b["annual_arrivals"]*(1+s["demand_growth"])**t
        physical = b["physical"]*(1+s["physical_growth"])**t
        opening = sum(q["n"] for q in queue)
        queue.append({"year": year, "n": arr})
        caps, work, required = {"physical": physical}, {}, {}
        payroll = 0
        for k, r in b["roles"].items():
            net = ad*(success*r["eligible_share"]*removal*r["work"]-r["review"])
            work[k] = r["work"]-s["usable"]*max(0, net)+max(0,-net)
            if work[k] <= 0:
                raise ValueError("Nonpositive work per episode")
            caps[k] = fte[k]*r["hours"]/work[k]
            required[k] = arr*work[k]/r["hours"]
            payroll += fte[k]*r["annual_cost"]*(1+s["wage_growth"])**t
        capacity = min(caps.values())
        completed = min(opening+arr, capacity)
        left, timely, older_completed = completed, 0, 0
        for q in queue:
            take = min(q["n"], left)
            q["n"] -= take
            left -= take
            if q["year"] == year:
                timely += take
            else:
                older_completed += take
        queue = [q for q in queue if q["n"] > 1e-8]
        backlog = sum(q["n"] for q in queue)
        older_backlog = sum(q["n"] for q in queue if q["year"] < year)
        physical_cost = physical*b["physical_fixed_per_slot"]
        variable = completed*b["variable_per_completion"]
        ai_cost = s["ai_fixed"]*progress+s["ai_variable"]*ad*completed
        transition = s["transition_annual"] if 0<t<=5 else 0
        cost = payroll+physical_cost+variable+b["fixed_other"]+ai_cost+transition
        unfavorable = timely*b["timely_unfavorable"]+(arr-timely)*b["not_timely_unfavorable"]
        cum += completed
        cost_cum += cost
        rows.append(dict(year=year,scenario=s["id"],arrivals=arr,opening_backlog=opening,
            completed=completed,timely_incident=timely,older_completed=older_completed,
            closing_backlog=backlog,older_backlog=older_backlog,capacity=capacity,
            bottleneck=min(caps,key=lambda k:(caps[k],k)),clinical_fte=fte["clinical"],
            receiving_fte=fte["receiving"],clinical_fte_for_new_arrivals=required["clinical"],
            receiving_fte_for_new_arrivals=required["receiving"],clinical_work=work["clinical"],
            receiving_work=work["receiving"],adoption=ad,physical_slots=physical,payroll=payroll,
            physical_cost=physical_cost,variable_cost=variable,other_cost=b["fixed_other"],
            ai_cost=ai_cost,transition_cost=transition,total_cost=cost,
            cost_per_completion=cost/completed if completed else None,
            illustrative_incident_unfavorable=unfavorable,cumulative_completed=cum,
            cumulative_cost=cost_cum))
        for k,r in b["roles"].items():
            fte[k]=fte[k]*(1-r["exit"]*s["exit_multiplier"])+r["entrant"]*s["entrant_multiplier"]
    return rows


def sensitivity(c):
    base=next(s for s in c["scenarios"] if s["id"]=="rapid_integrated")
    for ad,usable,physical,demand in product((.3,.6,.9),(.4,.7,.9),(.005,.02,.045),(.01,.018,.035)):
        s=dict(base,adoption_end=ad,usable=usable,physical_growth=physical,demand_growth=demand)
        r=simulate(c,s)[-1]
        yield dict(adoption_end=ad,usable=usable,physical_growth=physical,demand_growth=demand,
                   completed=r["completed"],backlog=r["closing_backlog"],cost=r["total_cost"],
                   cost_per_completion=r["cost_per_completion"],clinical_fte_required=r["clinical_fte_for_new_arrivals"],
                   receiving_fte_required=r["receiving_fte_for_new_arrivals"],bottleneck=r["bottleneck"])


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input",type=Path,default=Path(__file__).with_name("inputs.json"))
    parser.add_argument("--sensitivity",action="store_true")
    args=parser.parse_args()
    c=json.loads(args.input.read_text())
    rows=list(sensitivity(c)) if args.sensitivity else [r for s in c["scenarios"] for r in simulate(c,s)]
    writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)


if __name__=="__main__":
    main()
