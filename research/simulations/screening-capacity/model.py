"""Synthetic test and confirmation accounting, not clinical decision software."""
from dataclasses import dataclass
from itertools import product
from math import isfinite
import csv
import sys


def probability(x, name):
    if not isfinite(x) or not 0 <= x <= 1:
        raise ValueError(f"{name} must be in [0,1]")
    return x


def nonnegative(x, name):
    if not isfinite(x) or x < 0:
        raise ValueError(f"{name} must be finite and nonnegative")
    return x


@dataclass(frozen=True)
class Scenario:
    eligible: float
    uptake: float
    prevalence: float
    sensitivity: float
    specificity: float
    confirmation_slots: float

    def evaluate(self):
        n = nonnegative(self.eligible,"eligible")
        a,p,s,c = [probability(x,k) for x,k in (
            (self.uptake,"uptake"),(self.prevalence,"prevalence"),
            (self.sensitivity,"sensitivity"),(self.specificity,"specificity"))]
        k = nonnegative(self.confirmation_slots,"confirmation_slots")
        tested = n*a
        tp = tested*p*s
        fn = tested*p*(1-s)
        fp = tested*(1-p)*(1-c)
        tn = tested*(1-p)*c
        positive = tp+fp
        served = min(k,positive)
        proportional = tp*served/positive if positive else 0
        return {"eligible":n,"uptake":a,"prevalence":p,"sensitivity":s,
                "specificity":c,"confirmation_slots":k,"tested":tested,
                "true_positive":tp,"false_positive":fp,"false_negative":fn,
                "true_negative":tn,"positive":positive,
                "ppv":tp/positive if positive else None,
                "served":served,"unresolved_positive":positive-served,
                "proportional_true_positive_served":proportional,
                "lower_true_positive_served":max(0,served-fp),
                "upper_true_positive_served":min(tp,served)}


def grid():
    for a,p,c,k in product((.25,.5,1),(.005,.01,.05),(.90,.95,.99),(1000,2000,5000)):
        yield Scenario(100000,a,p,.9,c,k).evaluate()


def main():
    rows=list(grid())
    writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)


if __name__=="__main__":
    main()
