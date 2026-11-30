"""Synthetic outcome accounting; no patient decisions or causal inference."""
from dataclasses import dataclass
from math import isfinite
import json


def prob(x):
    if not isfinite(x) or not 0 <= x <= 1:
        raise ValueError("Probability must be in [0,1]")
    return x


@dataclass(frozen=True)
class Cohort:
    coverage: float
    completed_rate: float
    other_rate: float

    def rate(self):
        c,p,u = map(prob,(self.coverage,self.completed_rate,self.other_rate))
        return c*p+(1-c)*u


def compare(a,b):
    before,after = a.rate(),b.rate()
    return {"before":before,"after":after,"difference":after-before,
            "coverage_component":(b.coverage-a.coverage)*(a.completed_rate-a.other_rate),
            "completed_branch_component":b.coverage*(b.completed_rate-a.completed_rate),
            "other_branch_component":(1-b.coverage)*(b.other_rate-a.other_rate)}


def missing_bounds(measured_fraction, observed_rate):
    m,r = prob(measured_fraction),prob(observed_rate)
    return m*r,m*r+1-m


def main():
    a = Cohort(.6,.8,.4)
    examples = {"expanded":Cohort(.8,.78,.4),"unfavorable":Cohort(.8,.65,.3)}
    print(json.dumps({"warning":"Synthetic accounting; not clinical evidence",
                      "comparisons":{k:compare(a,b) for k,b in examples.items()},
                      "missing_example":missing_bounds(.7,.8)},indent=2,allow_nan=False))


if __name__=="__main__":
    main()
