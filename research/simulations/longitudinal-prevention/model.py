"""Fictional cohort accounting; no medical advice, clinical effect or national forecast."""
import argparse
import csv
import json
import sys
from itertools import product
from math import isfinite
from pathlib import Path


def finite(x, name, upper=None):
    if isinstance(x, bool) or not isinstance(x, (int, float)) or not isfinite(x) or x < 0 or (upper is not None and x > upper):
        raise ValueError(f"Invalid {name}")


def simulate(c, s):
    for k in ("annual_incidence", "death_disease_free", "death_disease"):
        finite(c[k], k, 1)
    for k in ("cohort", "annual_disease_cost", "annual_program_cost", "setup_cost", "discount"):
        finite(c[k], k)
    for k in ("reach", "retention", "relative_reduction", "waning"):
        finite(s[k], k, 1)
    if type(c["years"]) is not int or not 1 <= c["years"] <= 100 or c["cohort"] <= 0:
        raise ValueError("Invalid cohort or horizon")
    active = c["cohort"]*s["reach"]
    inactive = c["cohort"]-active
    disease = dead = inc = dfy = cost = 0
    rows = []
    for t in range(c["years"]):
        df = active+inactive
        dfy += df
        rr = s["relative_reduction"]*(1-s["waning"])**t
        a_inc = active*(1-c["death_disease_free"])*c["annual_incidence"]*(1-rr)
        i_inc = inactive*(1-c["death_disease_free"])*c["annual_incidence"]
        d = df*c["death_disease_free"]+disease*c["death_disease"]
        a_surv = active*(1-c["death_disease_free"])-a_inc
        i_surv = inactive*(1-c["death_disease_free"])-i_inc
        spending = active*c["annual_program_cost"]+disease*c["annual_disease_cost"]+(c["setup_cost"] if t == 0 else 0)
        cost += spending/(1+c["discount"])**t
        inc += a_inc+i_inc
        disease = disease*(1-c["death_disease"])+a_inc+i_inc
        dead += d
        active = a_surv*s["retention"]
        inactive = i_surv+a_surv*(1-s["retention"])
        rows.append(dict(scenario=s["id"],year=2027+t,active=active,inactive=inactive,
                         disease=disease,dead=dead,incident=a_inc+i_inc,cumulative_incidence=inc,
                         disease_free_person_years=dfy,annual_cost=spending,discounted_cost=cost))
    return rows


def sensitivity(c):
    for reach, retention, reduction, waning in product((.25,.5,.75,.9),(.6,.8,.95),(0,.15,.3,.45),(0,.1,.25)):
        r=simulate(c,dict(id="grid",reach=reach,retention=retention,relative_reduction=reduction,waning=waning))[-1]
        yield dict(reach=reach,retention=retention,relative_reduction=reduction,waning=waning,
                   incidence=r["cumulative_incidence"],disease_free_years=r["disease_free_person_years"],discounted_cost=r["discounted_cost"])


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
