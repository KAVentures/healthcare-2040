"""Synthetic conditional error transitions; not clinical decision software."""
from itertools import product
from math import isfinite
import csv
import sys


def probability(x):
    if not isinstance(x, (int, float)) or isinstance(x, bool) or not isfinite(x) or not 0 <= x <= 1:
        raise ValueError("Probability required")
    return x


def final_error(initial, correction, introduced):
    e, a, b = map(probability, (initial, correction, introduced))
    return e*(1-a)+(1-e)*b


def trajectory(initial, correction, introduced, rounds):
    if type(rounds) is not int or rounds < 0:
        raise ValueError("Nonnegative integer rounds required")
    e, a, b = map(probability, (initial, correction, introduced))
    values = [e]
    for _ in range(rounds):
        e = final_error(e,a,b)
        values.append(e)
    return values


def threshold(correction, introduced):
    a,b = map(probability,(correction,introduced))
    return b/(a+b) if a+b else None


def grid():
    for e,a,b in product((.005,.01,.02,.05,.1,.2),(.2,.5,.8),(.001,.01,.03)):
        final = final_error(e,a,b)
        yield {"initial_error":e,"conditional_correction":a,
               "conditional_induced_error":b,"final_error":final,
               "net_error_reduction":e-final,"fixed_point":threshold(a,b),
               "error_after_5_reviews":trajectory(e,a,b,5)[-1]}


def main():
    rows=list(grid())
    writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)


if __name__=="__main__":
    main()
