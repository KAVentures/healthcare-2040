"""Synthetic evidence retention arithmetic; not a clinical decision system."""
from itertools import product
from math import isfinite, prod
import csv
import sys


def probability(x):
    if isinstance(x, bool) or not isinstance(x, (int, float)) or not isfinite(x) or not 0 <= x <= 1:
        raise ValueError("Expected a finite probability")
    return x


def sequential_retention(*conditional):
    return prod(probability(x) for x in conditional)


def union_recall(a, b, overlap):
    a, b, overlap = map(probability, (a, b, overlap))
    if not max(0, a+b-1)-1e-12 <= overlap <= min(a,b)+1e-12:
        raise ValueError("Infeasible overlap")
    return min(1, max(0, a+b-overlap))


def sensitivity():
    for a,b,fraction,screening,extraction in product(
        (.4,.6,.8,.95),(.4,.6,.8,.95),(0,.5,1),(.8,.95,.99),(.8,.95)
    ):
        lo,hi=max(0,a+b-1),min(a,b)
        overlap=lo+fraction*(hi-lo)
        union=union_recall(a,b,overlap)
        yield dict(search_a=a,search_b=b,overlap_position=fraction,overlap=overlap,
            union=union,conditional_screening=screening,conditional_extraction=extraction,
            retention=sequential_retention(union,screening,extraction))


if __name__=="__main__":
    rows=list(sensitivity())
    writer=csv.DictWriter(sys.stdout,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)
