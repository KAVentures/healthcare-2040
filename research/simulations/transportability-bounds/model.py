"""Synthetic conditional transport bounds. No clinical allocation or authorization."""
import argparse
import csv
import json
from itertools import product
from math import isfinite, isclose
from pathlib import Path
import sys


def finite_number(x):
    return not isinstance(x,bool) and isinstance(x,(int,float)) and isfinite(x)


def evaluate(data):
    strata=data["strata"]
    ids=[s["id"] for s in strata]
    if not ids or len(ids)!=len(set(ids)):
        raise ValueError("Nonempty unique stratum IDs required")
    if any(not finite_number(s["target_weight"]) or not 0<=s["target_weight"]<=1 for s in strata):
        raise ValueError("Weights must be finite probabilities")
    if not isclose(sum(s["target_weight"] for s in strata),1,rel_tol=0,abs_tol=1e-10):
        raise ValueError("Weights must sum to one")
    evidence=data.get("local_evidence",[])
    eids=[e["id"] for e in evidence]
    if len(set(eids))!=len(eids) or not set(eids)<=set(ids):
        raise ValueError("Local evidence must refer to unique known strata")
    by_id={e["id"]:e for e in evidence}
    for e in evidence:
        if not finite_number(e["lower"]) or not finite_number(e["upper"]) or not -1<=e["lower"]<=e["upper"]<=1:
            raise ValueError("Invalid local contrast interval")
    lo=hi=support=0
    rows=[]
    for s in strata:
        ident,w,source,delta=s["id"],s["target_weight"],s["source_effect"],s["deviation"]
        known=source is not None
        if known:
            if not finite_number(source) or not -1<=source<=1 or not finite_number(delta) or not 0<=delta<=2:
                raise ValueError("Invalid source contrast or deviation")
            l,u=max(-1,source-delta),min(1,source+delta)
            support+=w
        else:
            if delta is not None:
                raise ValueError("Unsupported stratum must not specify deviation")
            l,u=-1,1
        e=by_id.get(ident)
        if e is not None:
            l,u=max(l,e["lower"]),min(u,e["upper"])
            if l>u:
                return {"status":"inconsistent_assumptions","stratum":ident}
        lo+=w*l
        hi+=w*u
        rows.append({"id":ident,"weight":w,"lower":l,"upper":u,
                     "weighted_width":w*(u-l),"source_supported":known})
    return {"status":"bounded","lower":lo,"upper":hi,"width":hi-lo,
            "source_supported_weight":support,"strata":rows}


def grid():
    for m,delta,local in product((0,.05,.1,.2,.3,.4,.5),(0,.01,.02,.05,.1),(False,True)):
        data={"strata":[
            {"id":"A","target_weight":(1-m)*.625,"source_effect":.08,"deviation":delta},
            {"id":"B","target_weight":(1-m)*.375,"source_effect":.03,"deviation":delta},
            {"id":"C","target_weight":m,"source_effect":None,"deviation":None}],
            "local_evidence":[{"id":"C","lower":-.02,"upper":.04}] if local else []}
        r=evaluate(data)
        yield {"unsupported_target_weight":m,"allowed_deviation":delta,
               "local_range_for_C":local,"lower":r["lower"],"upper":r["upper"],"width":r["width"],
               "sign_identified":"positive" if r["lower"]>0 else "negative" if r["upper"]<0 else "unresolved"}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input",type=Path,default=Path(__file__).with_name("inputs.json"))
    parser.add_argument("--grid",action="store_true")
    args=parser.parse_args()
    if args.grid:
        rows=list(grid())
        writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    else:
        data=json.loads(args.input.read_text())
        print(json.dumps(evaluate(data),indent=2,allow_nan=False))


if __name__=="__main__":
    main()
