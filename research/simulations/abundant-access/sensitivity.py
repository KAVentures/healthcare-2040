"""Reproduce synthetic access-financing sensitivity grid."""
import copy
import csv
import json
from itertools import product
from pathlib import Path
import sys
from model import evaluate


def grid(base):
    for uptake,completion,slots,variable in product((.25,.5,.75),(.5,.75,.9),(3000,5000,7000),(2,10,40)):
        s=copy.deepcopy(base)
        s["name"]="grid"
        s["groups"][1].update(uptake=uptake,completion=completion)
        s.update(slots=slots,availability=400000+50*(slots-3000),perStart=variable)
        r=evaluate(s)
        yield {"group_b_uptake":uptake,"group_b_digital_completion":completion,
               "human_slots":slots,"per_start_cost":variable,"completed":r["completed"],
               "unresolved":r["unresolved"],"group_a_rate":r["groups"][0]["completion_rate"],
               "group_b_rate":r["groups"][1]["completion_rate"],
               "external_funding":r["external_funding"],"cost_per_completion":r["cost_per_completion"]}


if __name__=="__main__":
    scenarios=json.loads(Path(__file__).with_name("scenarios.json").read_text())["scenarios"]
    base=next(s for s in scenarios if s["name"]=="supported_access")
    rows=list(grid(base))
    writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)
