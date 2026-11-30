"""Synthetic robust portfolio enumeration; no clinical or procurement decisions."""
import argparse
from itertools import combinations
import json
from pathlib import Path
from math import isfinite


def validate(data):
    names=data["scenario_names"]
    options=data["options"]
    ids=[o["id"] for o in options]
    if not names or len(set(names)) != len(names):
        raise ValueError("Nonempty unique scenarios required")
    if len(set(ids)) != len(ids) or len(ids)>20:
        raise ValueError("Unique option IDs, at most 20")
    if any(not isinstance(i,str) or not i or "+" in i or i=="none" for i in ids):
        raise ValueError("Invalid option ID")
    def vector(v, nonnegative=False):
        if len(v)!=len(names) or any(
            isinstance(x,bool) or not isinstance(x,(int,float)) or not isfinite(x)
            or (nonnegative and x<0) for x in v):
            raise ValueError("Invalid scenario vector")
    for o in options:
        if o["status"] not in ("eligible_assumed","research_only","excluded"):
            raise ValueError("Unknown eligibility")
        if o["id"] in o["requires"] or not set(o["requires"])<=set(ids):
            raise ValueError("Invalid prerequisite")
        vector(o["cost"],True)
        vector(o["value"])
    for item in data["interactions"]:
        if not item["requires"] or not set(item["requires"])<=set(ids):
            raise ValueError("Invalid interaction")
        vector(item["value"])
    for group in data["exclusive"]:
        if len(group)<2 or len(set(group))!=len(group) or not set(group)<=set(ids):
            raise ValueError("Invalid exclusion")


def evaluate(data,budget):
    validate(data)
    if isinstance(budget,bool) or not isinstance(budget,(int,float)) or not isfinite(budget) or budget<0:
        raise ValueError("Finite nonnegative budget required")
    options=data["options"]
    n=len(data["scenario_names"])
    out=[]
    for k in range(len(options)+1):
        for chosen in combinations(options,k):
            ids={o["id"] for o in chosen}
            if any(o["status"]!="eligible_assumed" or not set(o["requires"])<=ids for o in chosen):
                continue
            if any(len(ids.intersection(g))>1 for g in data["exclusive"]):
                continue
            cost=[sum(o["cost"][i] for o in chosen) for i in range(n)]
            if any(c>budget for c in cost):
                continue
            value=[sum(o["value"][i] for o in chosen)+sum(
                x["value"][i] for x in data["interactions"] if set(x["requires"])<=ids
            ) for i in range(n)]
            out.append({"ids":"+".join(sorted(ids)) or "none","cost":cost,"value":value,
                        "worst_value":min(value),"worst_cost":max(cost)})
    best=[max(p["value"][i] for p in out) for i in range(n)]
    for p in out:
        p["regrets"]=[v-x for v,x in zip(best,p["value"])]
        p["worst_regret"]=max(p["regrets"])
    maximin=min(out,key=lambda p:(-p["worst_value"],p["worst_regret"],p["worst_cost"],p["ids"]))
    minimax=min(out,key=lambda p:(p["worst_regret"],-p["worst_value"],p["worst_cost"],p["ids"]))
    return {"budget":budget,"feasible":len(out),"scenario_best":best,
            "maximin":maximin,"minimax":minimax,"portfolios":sorted(out,key=lambda p:p["ids"])}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input",type=Path,default=Path(__file__).with_name("inputs.json"))
    parser.add_argument("--budget",type=float,nargs="+",default=[60,80,100,120,140])
    args=parser.parse_args()
    data=json.loads(args.input.read_text())
    print(json.dumps({"notice":"Synthetic, not clinical or procurement advice",
                      "results":[evaluate(data,b) for b in args.budget]},indent=2,allow_nan=False))


if __name__=="__main__":
    main()
