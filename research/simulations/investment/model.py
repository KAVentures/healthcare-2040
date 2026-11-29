"""Synthetic small portfolio and sequencing examples. No clinical allocation."""
from dataclasses import dataclass
from functools import lru_cache
from itertools import combinations
from math import isfinite, isclose
import json


@dataclass(frozen=True)
class Project:
    name: str
    cost: float
    gains: tuple
    requires: tuple = ()
    earliest: int = 0


@dataclass(frozen=True)
class State:
    name: str
    capacities: tuple
    demand: float
    weight: float = 1.0


def nonnegative(x, label):
    if not isfinite(x) or x < 0:
        raise ValueError(f"{label} must be finite and nonnegative")
    return x


def validate(states, projects):
    if not states or not states[0].capacities:
        raise ValueError("Nonempty states and stages required")
    n = len(states[0].capacities)
    if len({s.name for s in states}) != len(states):
        raise ValueError("Duplicate state names")
    for s in states:
        if not s.name or len(s.capacities) != n:
            raise ValueError("Invalid state")
        for value in (*s.capacities, s.demand, s.weight):
            nonnegative(value, "state input")
    if not isclose(sum(s.weight for s in states),1.0,abs_tol=1e-9):
        raise ValueError("Scenario weights must sum to one")
    names = {p.name for p in projects}
    if len(names) != len(projects) or "" in names:
        raise ValueError("Project names must be distinct and nonempty")
    if len(projects) > 16:
        raise ValueError("Exact search limited to 16 projects")
    by_name = {p.name:p for p in projects}
    for p in projects:
        if nonnegative(p.cost,"cost") == 0:
            raise ValueError("Strictly positive cost required")
        if len(p.gains) != n:
            raise ValueError("Project gains do not match stage count")
        for value in p.gains:
            nonnegative(value,"gain")
        if type(p.earliest) is not int or p.earliest < 0:
            raise ValueError("Invalid earliest period")
        if not set(p.requires) <= names or p.name in p.requires:
            raise ValueError("Invalid prerequisite")
    visiting = set()
    seen = set()
    def visit(name):
        if name in visiting:
            raise ValueError("Cyclic prerequisites")
        if name in seen:
            return
        visiting.add(name)
        for required in by_name[name].requires:
            visit(required)
        visiting.remove(name)
        seen.add(name)
    for name in names:
        visit(name)


def capacity(state, selected):
    cap = [b + sum(p.gains[i] for p in selected)
           for i,b in enumerate(state.capacities)]
    return min(state.demand,*cap)


def subsets(items):
    for n in range(len(items)+1):
        yield from combinations(items,n)


def weighted(states, selected):
    return sum(s.weight*capacity(s,selected) for s in states)


def enumerate_static(states, projects, budget, period=0):
    states,projects = tuple(states),tuple(projects)
    validate(states,projects)
    nonnegative(budget,"budget")
    if type(period) is not int or period < 0:
        raise ValueError("Invalid period")
    results = []
    for subset in subsets(projects):
        names = {p.name for p in subset}
        cost = sum(p.cost for p in subset)
        if cost > budget or any(p.earliest > period or
                                not set(p.requires)<=names for p in subset):
            continue
        results.append({"portfolio":tuple(sorted(names)), "cost":cost,
                        "outcomes":{s.name:capacity(s,subset) for s in states},
                        "weighted_bound":weighted(states,subset),
                        "worst_bound":min(capacity(s,subset) for s in states)})
    best_by_state = {s.name:max(r["outcomes"][s.name] for r in results)
                     for s in states}
    for row in results:
        row["max_regret"] = max(best_by_state[s.name]-row["outcomes"][s.name]
                                for s in states)
    return sorted(results,key=lambda r:(-r["weighted_bound"],r["cost"],r["portfolio"]))


def greedy(states,projects,budget,period=0):
    states,projects=tuple(states),tuple(projects)
    validate(states,projects)
    nonnegative(budget,"budget")
    if type(period) is not int or period < 0:
        raise ValueError("Invalid period")
    chosen=[]
    remaining=budget
    while True:
        names={p.name for p in chosen}
        base=weighted(states,chosen)
        eligible=[]
        for p in projects:
            if (p.name in names or p.cost>remaining or p.earliest>period
                    or not set(p.requires)<=names):
                continue
            gain=weighted(states,chosen+[p])-base
            if gain>0:
                eligible.append((gain/p.cost,p.name,p))
        if not eligible:
            break
        _,_,p=min(eligible,key=lambda x:(-x[0],x[1]))
        chosen.append(p)
        remaining-=p.cost
    return {"portfolio":tuple(p.name for p in chosen),"cost":budget-remaining,
            "weighted_bound":weighted(states,chosen)}


def sequence(states, projects, budgets, discount=1.0):
    """Fixed scenarios, no adaptive observations; current-period activation."""
    states,projects,budgets=tuple(states),tuple(projects),tuple(budgets)
    validate(states,projects)
    if len(projects)>12 or not 1<=len(budgets)<=10:
        raise ValueError("Dynamic prototype limited to 12 projects and 10 periods")
    if not isfinite(discount) or not 0<discount<=1:
        raise ValueError("discount must be in (0,1]")
    for b in budgets:
        nonnegative(b,"period budget")
    lookup={p.name:p for p in projects}

    @lru_cache(maxsize=None)
    def solve(t, installed):
        if t==len(budgets):
            return 0.0,()
        names=set(installed)
        candidates=[p for p in projects if p.name not in names and
                    p.earliest<=t and set(p.requires)<=names]
        best=None
        for subset in subsets(candidates):
            cost=sum(p.cost for p in subset)
            if cost>budgets[t]:
                continue
            added=tuple(sorted(p.name for p in subset))
            updated=tuple(sorted(names|set(added)))
            outcome=weighted(states,[lookup[n] for n in updated])
            future,plan=solve(t+1,updated)
            value=outcome+discount*future
            row=(t,added,cost,outcome)
            candidate=(value,(row,)+plan)
            if (best is None or value>best[0]+1e-9 or
                (abs(value-best[0])<=1e-9 and
                 (sum(r[2] for r in candidate[1]),candidate[1])<
                 (sum(r[2] for r in best[1]),best[1]))):
                best=candidate
        return best
    value,plan=solve(0,())
    return {"discounted_bound":value,
            "periods":[{"period":t,"selected":names,"cost":cost,
                        "weighted_bound":outcome}
                       for t,names,cost,outcome in plan]}


def examples():
    states=(State("normal",(100,100),180,1.0),)
    projects=(Project("assessment",1,(60,0)),Project("downstream",1,(0,60)),
              Project("small",1,(1,1)))
    uncertainty=(State("assessment_limited",(80,100),160,.5),
                 State("downstream_limited",(100,80),160,.5))
    dynamic_states=(State("normal",(100,100),200,1.0),)
    dynamic_projects=(Project("shared_platform",1,(0,0)),
                      Project("enabled_pathway",1,(50,50),("shared_platform",)),
                      Project("small",1,(1,1)))
    return states,projects,uncertainty,dynamic_states,dynamic_projects


def main():
    s,p,u,ds,dp=examples()
    static=enumerate_static(s,p,2)
    uncertain=enumerate_static(u,p,2)
    print(json.dumps({"warning":"SYNTHETIC AND NOT VALIDATED",
                      "static":static,"greedy":greedy(s,p,2),
                      "uncertain_expected":uncertain[0],
                      "uncertain_maximin":max(uncertain,key=lambda r:r["worst_bound"]),
                      "uncertain_minimax_regret":min(uncertain,key=lambda r:r["max_regret"]),
                      "sequence":sequence(ds,dp,(1,1))},
                     indent=2,allow_nan=False))


if __name__=="__main__":
    main()
