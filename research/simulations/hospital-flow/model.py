"""Fictional fluid hospital flow. No clinical priority, patient decision or real forecast."""
import argparse
import csv
from itertools import product
import json
from math import isfinite, isclose
from pathlib import Path
import sys


def number(x, name, lower=0, upper=None):
    if (isinstance(x, bool) or not isinstance(x, (int, float)) or not isfinite(x)
            or x < lower or (upper is not None and x > upper)):
        raise ValueError(f"Invalid {name}")
    return x


def positive_integer(x, name):
    if type(x) is not int or x < 1:
        raise ValueError(f"Invalid {name}")
    return x


def validate(c, s):
    positive_integer(c["days"], "days")
    b, i = c["baseline"], c["initial"]
    for k in ("waiting", "boarding", "ready_direct", "ready_community"):
        number(i[k], k)
    if not isinstance(i["active_due"], list):
        raise ValueError("Invalid active cohort list")
    for x in i["active_due"]:
        number(x, "initial cohort")
    for k in ("arrivals", "assessment", "ed_slot_units", "beds", "direct_discharge",
              "community_discharge", "weekend_arrival_multiplier", "weekend_direct_multiplier",
              "weekend_community_multiplier", "surge_multiplier"):
        number(b[k], k)
    for k in ("admission_fraction", "community_fraction"):
        number(b[k], k, 0, 1)
    positive_integer(b["stay_days"], "stay_days")
    for tag in ("surge", "outage"):
        start = positive_integer(b[tag+"_start"], tag+"_start")
        end = positive_integer(b[tag+"_end"], tag+"_end")
        if start > end:
            raise ValueError("Event start after end")
    for k in ("assessment_multiplier", "ed_slot_multiplier", "bed_multiplier",
              "direct_multiplier", "community_multiplier"):
        number(s[k], k)
    for k in ("outage_assessment_multiplier", "outage_community_multiplier"):
        number(s[k], k, 0, 1)
    if not isinstance(s["id"], str) or not s["id"]:
        raise ValueError("Invalid scenario identifier")


def simulate(c, s):
    validate(c, s)
    b, i = c["baseline"], c["initial"]
    waiting, boarding = i["waiting"], i["boarding"]
    rd, rc = i["ready_direct"], i["ready_community"]
    active = [(k+1, n) for k,n in enumerate(i["active_due"])]
    def total_active():
        return sum(n for _,n in active)
    initial = waiting+boarding+rd+rc+total_active()
    cum_arr = cum_exit = cum_assess = cum_admit = board_sum = wait_sum = 0
    rows = []
    for day in range(1,c["days"]+1):
        start = waiting+boarding+rd+rc+total_active()
        start_ward = rd+rc+total_active()
        weekend = (day-1)%7 >= 5
        surge = b["surge_start"] <= day <= b["surge_end"]
        outage = b["outage_start"] <= day <= b["outage_end"]
        arrivals = b["arrivals"]*(b["weekend_arrival_multiplier"] if weekend else 1)*(b["surge_multiplier"] if surge else 1)
        bedcap = b["beds"]*s["bed_multiplier"]
        waiting += arrivals
        mature = sum(n for due,n in active if due <= day)
        active = [(due,n) for due,n in active if due > day]
        rd += mature*(1-b["community_fraction"])
        rc += mature*b["community_fraction"]
        direct_cap = b["direct_discharge"]*s["direct_multiplier"]*(b["weekend_direct_multiplier"] if weekend else 1)
        community_cap = (b["community_discharge"]*s["community_multiplier"]
                         *(b["weekend_community_multiplier"] if weekend else 1)
                         *(s["outage_community_multiplier"] if outage else 1))
        direct, community = min(rd,direct_cap), min(rc,community_cap)
        rd -= direct
        rc -= community
        def free():
            return max(0,bedcap-total_active()-rd-rc)
        old_admit = min(boarding,free())
        boarding -= old_admit
        active.append((day+b["stay_days"],old_admit))
        slot_cap = b["ed_slot_units"]*s["ed_slot_multiplier"]
        assess_cap = b["assessment"]*s["assessment_multiplier"]*(s["outage_assessment_multiplier"] if outage else 1)
        assessed = min(waiting,assess_cap,max(0,slot_cap-boarding))
        waiting -= assessed
        need = assessed*b["admission_fraction"]
        ed_exit = assessed-need
        new_admit = min(need,free())
        active.append((day+b["stay_days"],new_admit))
        boarding += need-new_admit
        admitted = old_admit+new_admit
        exits = ed_exit+direct+community
        ward = total_active()+rd+rc
        total = waiting+boarding+ward
        cum_arr += arrivals
        cum_exit += exits
        cum_assess += assessed
        cum_admit += admitted
        board_sum += boarding
        wait_sum += waiting
        if not isclose(start+arrivals-exits,total,rel_tol=0,abs_tol=1e-7):
            raise ArithmeticError("Daily flow conservation failed")
        if not isclose(initial+cum_arr-cum_exit,total,rel_tol=0,abs_tol=1e-6):
            raise ArithmeticError("Cumulative flow conservation failed")
        # No eviction is modeled when initial occupancy exceeds a capacity limit.
        if ward > max(bedcap,start_ward)+1e-7 or min(waiting,boarding,rd,rc) < -1e-8:
            raise ArithmeticError("Capacity or nonnegativity failed")
        rows.append(dict(scenario=s["id"],day=day,weekend=weekend,surge=surge,outage=outage,
            arrivals=arrivals,assessment_capacity=assess_cap,ed_slot_units=slot_cap,
            staffed_beds=bedcap,direct_capacity=direct_cap,community_capacity=community_cap,
            assessed=assessed,ed_exits=ed_exit,matured=mature,admitted_old=old_admit,
            admitted_new=new_admit,direct_discharged=direct,community_discharged=community,
            waiting=waiting,boarding=boarding,ward_active=total_active(),
            ward_ready_direct=rd,ward_ready_community=rc,ward_occupancy=ward,system_stock=total,
            cumulative_arrivals=cum_arr,cumulative_exits=cum_exit,cumulative_assessed=cum_assess,
            cumulative_admitted=cum_admit,boarding_snapshot_sum=board_sum,waiting_snapshot_sum=wait_sum))
    return rows


def summarize(rows):
    z=rows[-1]
    return dict(scenario=z["scenario"],arrivals=z["cumulative_arrivals"],
        assessed=z["cumulative_assessed"],exits=z["cumulative_exits"],
        terminal_waiting=z["waiting"],terminal_boarding=z["boarding"],terminal_ward=z["ward_occupancy"],
        peak_boarding=max(r["boarding"] for r in rows),peak_waiting=max(r["waiting"] for r in rows),
        boarding_snapshot_sum=z["boarding_snapshot_sum"],waiting_snapshot_sum=z["waiting_snapshot_sum"],
        mean_ward_occupancy=sum(r["ward_occupancy"] for r in rows)/len(rows))


def sensitivity(c):
    base=next(s for s in c["scenarios"] if s["id"]=="integrated")
    for a,b,r,o in product((1,1.15,1.35,1.6),(1,1.15,1.3,1.5),(1,1.25,1.65,2),(.35,.8,1)):
        s=dict(base,id="grid",assessment_multiplier=a,bed_multiplier=b,community_multiplier=r,
               outage_assessment_multiplier=o,outage_community_multiplier=o)
        q=summarize(simulate(c,s))
        del q["scenario"]
        yield dict(assessment_multiplier=a,bed_multiplier=b,community_multiplier=r,
                   outage_assessment_multiplier=o,**q)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input",type=Path,default=Path(__file__).with_name("inputs.json"))
    parser.add_argument("--mode",choices=("daily","summary","sensitivity"),default="summary")
    args=parser.parse_args()
    c=json.loads(args.input.read_text(encoding="utf-8"))
    if args.mode=="sensitivity":
        rows=list(sensitivity(c))
    else:
        runs=[simulate(c,s) for s in c["scenarios"]]
        rows=[r for run in runs for r in run] if args.mode=="daily" else [summarize(run) for run in runs]
    writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)


if __name__=="__main__":
    main()
