"""Reproduce the 72-row synthetic planning sensitivity grid."""
import copy
import csv
from itertools import product
import json
from pathlib import Path
import sys
from model import evaluate


def grid(base):
    for release,capacity,local,wait in product((0,6,12,24),(6,12,24),(4,8,16),(False,True)):
        s=copy.deepcopy(base)
        s["name"]="grid"
        for n in s["nodes"]:
            if n["id"]=="model":
                n["release"]=release
            if wait and n["id"] in ("context","permissions","capacity","participation"):
                n["deps"].append("model")
            if n["id"]=="capacity":
                n["duration"]=capacity
            if n["id"]=="local":
                n["duration"]=local
        r=evaluate(s)
        yield {"model_release":release,"capacity_duration":capacity,
               "local_evaluation_duration":local,"wait_for_model":wait,
               "target_finish":r["target_finish"],"critical_path":">".join(r["critical_path"])}


if __name__=="__main__":
    data=json.loads(Path(__file__).with_name("scenarios.json").read_text())
    rows=list(grid(data["scenarios"][0]))
    writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)
