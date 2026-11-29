"""Synthetic access accounting and missing-outcome bounds. No allocation."""
from dataclasses import dataclass, asdict
from math import isfinite, isclose
import json


def prob(x, label):
    if not isfinite(x) or not 0 <= x <= 1:
        raise ValueError(f"{label} must be a probability")
    return x


@dataclass(frozen=True)
class Group:
    name: str
    eligible: float
    reach: float
    completion_given_reach: float

    def validate(self):
        if not self.name or not isfinite(self.eligible) or self.eligible <= 0:
            raise ValueError("Nonempty name and positive eligible population required")
        prob(self.reach, "reach")
        prob(self.completion_given_reach, "conditional completion")


def evaluate(groups):
    groups=tuple(groups)
    if not groups or len({g.name for g in groups}) != len(groups):
        raise ValueError("Groups must be nonempty and uniquely named")
    for g in groups:
        g.validate()
    rows={}
    for g in groups:
        reached=g.eligible*g.reach
        completed=reached*g.completion_given_reach
        rows[g.name]={"eligible":g.eligible,"reached":reached,
                      "completed":completed,
                      "population_completion_rate":completed/g.eligible,
                      "reached_case_completion_rate":(
                          completed/reached if reached else None)}
    n=sum(r["eligible"] for r in rows.values())
    reached=sum(r["reached"] for r in rows.values())
    completed=sum(r["completed"] for r in rows.values())
    rates=[r["population_completion_rate"] for r in rows.values()]
    return {"groups":rows,"eligible":n,"reached":reached,"completed":completed,
            "population_completion_rate":completed/n,
            "reached_case_completion_rate":completed/reached if reached else None,
            "population_completion_range":max(rates)-min(rates)}


def standardized_rate(rates, weights):
    if not rates or set(rates)!=set(weights):
        raise ValueError("Common nonempty group set required")
    for v in rates.values():
        prob(v,"rate")
    for w in weights.values():
        prob(w,"weight")
    if not isclose(sum(weights.values()),1,rel_tol=0,abs_tol=1e-10):
        raise ValueError("Weights must sum to one")
    return sum(rates[g]*weights[g] for g in rates)


def missing_outcome_bounds(measured_fraction, rate_measured):
    m=prob(measured_fraction,"measured fraction")
    r=prob(rate_measured,"rate measured")
    return m*r,m*r+1-m


def difference_bounds(a,b):
    if len(a)!=2 or len(b)!=2:
        raise ValueError("Each interval requires two endpoints")
    for lo,hi in (a,b):
        prob(lo,"lower")
        prob(hi,"upper")
        if lo>hi:
            raise ValueError("Interval endpoints out of order")
    return a[0]-b[1],a[1]-b[0]


def cascade(probabilities):
    result=1.0
    for p in probabilities:
        result*=prob(p,"conditional stage probability")
    return result


def compare(old,new):
    a,b=evaluate(old),evaluate(new)
    if set(a["groups"])!=set(b["groups"]):
        raise ValueError("Same groups required")
    for g in a["groups"]:
        if a["groups"][g]["eligible"]!=b["groups"][g]["eligible"]:
            raise ValueError("Fixed eligible denominator required")
    return {"old":a,"new":b,
            "completion_rate_change":b["population_completion_rate"]-
                                     a["population_completion_rate"],
            "group_changes":{g:b["groups"][g]["population_completion_rate"]-
                               a["groups"][g]["population_completion_rate"]
                             for g in a["groups"]}}


def main():
    old=(Group("A",1000,.8,.75),)
    digital_only=(Group("A",1000,.6,.9),)
    old_rates={"A":.90,"B":.60}
    new_rates={"A":.91,"B":.61}
    result={"warning":"SYNTHETIC AND NOT VALIDATED",
            "access_counterexample":compare(old,digital_only),
            "composition_example":{
                "old_crude":standardized_rate(old_rates,{"A":.9,"B":.1}),
                "new_crude":standardized_rate(new_rates,{"A":.1,"B":.9}),
                "old_standardized":standardized_rate(old_rates,{"A":.5,"B":.5}),
                "new_standardized":standardized_rate(new_rates,{"A":.5,"B":.5})},
            "missing_outcome_bounds":missing_outcome_bounds(.7,.9),
            "difference_bounds":difference_bounds((.63,.93),(.5,.8))}
    print(json.dumps(result,indent=2,allow_nan=False))


if __name__=="__main__":
    main()
