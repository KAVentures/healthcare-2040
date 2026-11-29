"""Synthetic bookkeeping, not clinical or health-economic decision software."""
from dataclasses import dataclass,asdict,replace
from math import isfinite
import json


def nonnegative(x,label):
    if not isfinite(x) or x<0:
        raise ValueError(f"{label} must be finite and nonnegative")
    return x


def fraction(x,label):
    if nonnegative(x,label)>1:
        raise ValueError(f"{label} must be <= 1")
    return x


@dataclass(frozen=True)
class Task:
    hours_per_episode: float
    eligible_share: float
    adoption: float
    success: float
    time_reduction: float
    review_hours_per_use: float
    capacity_allocation: float
    staffed_hours: float
    downstream_capacity: float
    demand: float

    def validate(self):
        for name,value in asdict(self).items():
            nonnegative(value,name)
        for name in ("eligible_share","adoption","success","time_reduction",
                     "capacity_allocation"):
            fraction(getattr(self,name),name)
        if self.hours_per_episode<=0:
            raise ValueError("Positive baseline work required")


def capacity(t):
    t.validate()
    h=t.hours_per_episode
    gross=t.adoption*t.success*t.eligible_share*t.time_reduction*h
    review=t.adoption*t.review_hours_per_use
    net=gross-review
    effective=h-t.capacity_allocation*max(net,0)+max(-net,0)
    if effective<=0:
        raise ValueError("Positive effective human work required in this model")
    baseline=min(t.staffed_hours/h,t.downstream_capacity,t.demand)
    bound=min(t.staffed_hours/effective,t.downstream_capacity,t.demand)
    return {"gross_saved_hours_per_episode":gross,
            "review_hours_per_episode":review,"net_hours_per_episode":net,
            "effective_hours_per_episode":effective,
            "unconstrained_staff_multiplier":h/effective,
            "baseline_completion_bound":baseline,"completion_bound":bound,
            "additional_completion_bound":bound-baseline,
            "other_positive_released_hours":bound*max(net,0)*(1-t.capacity_allocation)}


def expenditure(base_unit_cost,base_volume,unit_reduction,volume_growth,fixed):
    for label,value in (("unit cost",base_unit_cost),("volume",base_volume),
                        ("growth",volume_growth),("fixed",fixed)):
        nonnegative(value,label)
    fraction(unit_reduction,"unit reduction")
    if base_unit_cost<=0 or base_volume<=0 or unit_reduction>=1:
        raise ValueError("Positive baseline and nonzero retained unit cost required")
    baseline=base_unit_cost*base_volume
    new_unit=base_unit_cost*(1-unit_reduction)
    new_volume=base_volume*(1+volume_growth)
    after=new_unit*new_volume+fixed
    return {"baseline_variable_expenditure":baseline,
            "new_variable_expenditure":new_unit*new_volume,
            "incremental_fixed_expenditure":fixed,
            "new_total_expenditure_in_scope":after,
            "incremental_expenditure":after-baseline,
            "break_even_volume_growth":(unit_reduction-fixed/baseline)/(1-unit_reduction)}


def elasticity_example(retained_cost_and_price_fraction,elasticity):
    x=fraction(retained_cost_and_price_fraction,"retained fraction")
    nonnegative(elasticity,"elasticity")
    if not 0<x<1:
        raise ValueError("Require strictly positive reduction and retained price")
    volume=x**(-elasticity)
    return {"volume_ratio":volume,"variable_expenditure_ratio":x*volume}


def main():
    t=Task(1,.4,.8,.9,.7,.04,.7,100000,100000,140000)
    rows={"baseline_assumptions":t,"more_receiving_capacity":replace(t,downstream_capacity=130000),
          "high_review":replace(t,review_hours_per_use=.3),
          "high_technical_gain":replace(t,success=.98,time_reduction=.95,
                                        review_hours_per_use=.01,downstream_capacity=140000)}
    print(json.dumps({"warning":"SYNTHETIC AND NOT VALIDATED",
                      "capacity":{k:capacity(v) for k,v in rows.items()},
                      "spending":[expenditure(100,100000,.2,g,200000)
                                  for g in (0,.1,.2,.3,.5)],
                      "elasticity":[{"elasticity":e,**elasticity_example(.8,e)}
                                    for e in (0,.5,1,1.5,2)]},indent=2,allow_nan=False))


if __name__=="__main__":
    main()
