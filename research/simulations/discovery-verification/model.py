"""Synthetic research funnel; not empirical science performance or clinical guidance."""
from itertools import product
from math import isfinite
import csv
import sys


def probability(x):
    if isinstance(x, bool) or not isinstance(x, (int, float)) or not isfinite(x) or not 0 <= x <= 1:
        raise ValueError("Invalid probability")
    return x


def evaluate(candidates, capacity, validity, sensitivity, false_positive_rate):
    if any(type(x) is not int or x < 0 for x in (candidates,capacity)):
        raise ValueError("Nonnegative integer counts required")
    p,s,f=map(probability,(validity,sensitivity,false_positive_rate))
    n=min(candidates,capacity)
    v=n*p*s
    invalid=n*(1-p)*f
    total=v+invalid
    return dict(candidates=candidates,capacity=capacity,validity=p,sensitivity=s,
                false_positive_rate=f,inspected=n,uninspected=candidates-n,
                expected_valid=v,expected_invalid=invalid,
                accepted_validity=v/total if total else None)


def independent_null_probability(tests, alpha):
    if type(tests) is not int or tests < 0:
        raise ValueError("Nonnegative integer tests required")
    return 1-(1-probability(alpha))**tests


def grid():
    for args in product((100,500,1000,5000),(50,200,500),(.05,.1,.25,.5),
                        (.75,.9,.98),(.01,.05,.15)):
        yield evaluate(*args)


if __name__=="__main__":
    rows=list(grid())
    writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)
