"""Synthetic branch accounting. Not clinical triage or authorization software."""
from itertools import product
from math import isfinite
import csv
import sys


def number(x, name):
    if isinstance(x, bool) or not isinstance(x, (int, float)) or not isfinite(x) or x < 0:
        raise ValueError(f"{name}: finite nonnegative number required")
    return x


def probability(x, name):
    if number(x, name) > 1:
        raise ValueError(f"{name}: probability required")
    return x


def evaluate(N, a, p, q, u, H, r):
    number(N, "eligible")
    if N == 0:
        raise ValueError("Positive eligible cohort required")
    for x, name in ((a,"accepted fraction"),(p,"accepted risk"),(q,"served risk"),
                    (u,"unserved risk"),(r,"illustrative target")):
        probability(x,name)
    number(H,"response slots")
    accepted = N*a
    served = min(H,N*(1-a))
    unserved = max(0,N*(1-a)-served)
    rate = (accepted*p+served*q+unserved*u)/N
    req = max(0,(a*p+(1-a)*u-r)/(u-q)) if q<u else None
    return {"eligible":N,"accepted_fraction":a,"accepted_risk":p,"served_risk":q,
            "unserved_risk":u,"response_slots":H,"illustrative_target":r,
            "accepted":accepted,"served":served,"unserved":unserved,
            "all_case_risk":rate,"required_slots":None if req is None else req*N,
            "feasible_target":None if req is None else req<=1-a+1e-12 and req<=H/N+1e-12}


def grid():
    for a,p,q,u,H in product((.3,.5,.8,.95),(.005,.01,.02),(.02,.04),(.08,.15),
                             (1000,2000,5000,7000)):
        yield evaluate(10000,a,p,q,u,H,.03)


def delay_bounds(exposures, lower, upper):
    if not len(exposures)==len(lower)==len(upper):
        raise ValueError("Equal period counts required")
    for E,l,u in zip(exposures,lower,upper):
        number(E,"incremental exposure")
        if not isfinite(l) or not isfinite(u) or not -1<=l<=u<=1:
            raise ValueError("Ordered contrasts in [-1,1] required")
    return sum(E*l for E,l in zip(exposures,lower)),sum(E*u for E,u in zip(exposures,upper))


if __name__=="__main__":
    rows=list(grid())
    writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)
