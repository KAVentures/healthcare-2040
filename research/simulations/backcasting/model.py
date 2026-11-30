"""Synthetic precedence scheduling; no clinical or policy authorization."""
import json
from pathlib import Path
from math import isfinite


def nonnegative(x):
    if isinstance(x,bool) or not isinstance(x,(int,float)) or not isfinite(x) or x<0:
        raise ValueError("Finite nonnegative duration/release required")
    return x


def evaluate(s):
    nodes=s["nodes"]
    by_id={n["id"]:n for n in nodes}
    if len(by_id)!=len(nodes) or s["target"] not in by_id:
        raise ValueError("Duplicate node or unknown target")
    blocked=set(s.get("blocked",[]))
    if not blocked<=by_id.keys():
        raise ValueError("Unknown blocked node")
    for n in nodes:
        nonnegative(n["duration"])
        nonnegative(n["release"])
        if any(dep not in by_id for dep in n["deps"]):
            raise ValueError("Unknown prerequisite")
    done={}
    active=set()

    def visit(ident):
        if ident in done:
            return done[ident]
        if ident in active:
            raise ValueError("Cyclic dependencies")
        active.add(ident)
        n=by_id[ident]
        parents=[visit(dep) for dep in n["deps"]]
        if ident in blocked or any(p["finish"] is None for p in parents):
            result={"id":ident,"start":None,"finish":None,"path":[],"status":"blocked"}
        else:
            start=n["release"]
            path=[]
            for p in parents:
                if p["finish"]>start or (p["finish"]==start and not path):
                    start=p["finish"]
                    path=p["path"]
            result={"id":ident,"start":start,"finish":start+n["duration"],
                    "path":path+[ident],"status":"scheduled"}
        active.remove(ident)
        done[ident]=result
        return result

    for n in nodes:
        visit(n["id"])
    end=done[s["target"]]
    return {"name":s["name"],"target":s["target"],"target_finish":end["finish"],
            "critical_path":end["path"],"activities":list(done.values())}


if __name__=="__main__":
    data=json.loads(Path(__file__).with_name("scenarios.json").read_text())
    print(json.dumps({"warning":"Synthetic arithmetic","results":[evaluate(s) for s in data["scenarios"]]},
                     indent=2,allow_nan=False))
