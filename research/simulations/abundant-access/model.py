"""Synthetic access and financing accounting; not clinical allocation software."""
import argparse
import json
from pathlib import Path
from math import isfinite


def number(x, name):
    if isinstance(x, bool) or not isinstance(x, (int,float)) or not isfinite(x) or x < 0:
        raise ValueError(f"{name}: finite nonnegative number required")
    return x


def fraction(x, name):
    if number(x,name)>1:
        raise ValueError(f"{name}: fraction required")
    return x


def evaluate(s):
    if not isinstance(s["name"],str) or not s["name"]:
        raise ValueError("Scenario name required")
    for k in ("fixed","availability","perStart","perHuman","slots"):
        number(s[k],k)
    groups=s["groups"]
    if not groups or len({g["name"] for g in groups})!=len(groups):
        raise ValueError("Nonempty unique groups required")
    details=[]
    for g in groups:
        n=number(g["n"],"eligible")
        a=fraction(g["uptake"],"uptake")
        d=fraction(g["completion"],"digital completion")
        for k in ("digitalFee","humanFee"):
            number(g[k],k)
        starts=n*a
        digital=starts*d
        details.append((g,starts,digital,n-digital))
    R=sum(r for _,_,_,r in details)
    M=min(s["slots"],R)
    S=sum(a for _,a,_,_ in details)
    D=sum(d for _,_,d,_ in details)
    N=sum(g["n"] for g,_,_,_ in details)
    rows=[]
    for g,a,d,r in details:
        h=M*r/R if R else 0
        rows.append({"name":g["name"],"eligible":g["n"],"starts":a,"digital":d,
                     "human_requests":r,"human_completed":h,"completed":d+h,
                     "completion_rate":(d+h)/g["n"] if g["n"] else None,
                     "minimum_completed":d+max(0,M-(R-r)),
                     "maximum_completed":d+min(r,M),
                     "receipts":a*g["digitalFee"]+h*g["humanFee"]})
    cost=s["fixed"]+s["availability"]+s["perStart"]*S+s["perHuman"]*M
    receipts=sum(g["receipts"] for g in rows)
    return {"name":s["name"],"eligible":N,"starts":S,"digital_completed":D,
            "human_requests":R,"human_completed":M,"completed":D+M,
            "unresolved":max(0,N-D-M),"cost":cost,"receipts":receipts,
            "external_funding":max(0,cost-receipts),"excess_receipts":max(0,receipts-cost),
            "cost_per_completion":cost/(D+M) if D+M else None,"groups":rows}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input",type=Path,default=Path(__file__).with_name("scenarios.json"))
    args=parser.parse_args()
    payload=json.loads(args.input.read_text(encoding="utf-8"))
    rows=[evaluate(s) for s in payload["scenarios"]]
    print(json.dumps({"warning":"Synthetic; not a forecast or clinical allocation rule",
                      "results":rows},indent=2,allow_nan=False))


if __name__=="__main__":
    main()
