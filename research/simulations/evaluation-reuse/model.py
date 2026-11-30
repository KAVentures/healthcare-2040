"""Synthetic cost accounting only; no clinical decisions."""
from dataclasses import dataclass, asdict
from math import isfinite, floor
import json


def nonnegative(x, label):
    if not isfinite(x) or x < 0:
        raise ValueError(f"{label} must be finite and nonnegative")
    return x


@dataclass(frozen=True)
class Site:
    name: str
    local_work: float
    reuse_fraction: float
    adaptation: float

    def validate(self):
        if not self.name:
            raise ValueError("Site name required")
        nonnegative(self.local_work, "local work")
        nonnegative(self.adaptation, "adaptation")
        if not isfinite(self.reuse_fraction) or not 0 <= self.reuse_fraction <= 1:
            raise ValueError("Reuse fraction must be in [0,1]")


def compare(common_cost, coordination, sites):
    nonnegative(common_cost, "common cost")
    nonnegative(coordination, "coordination")
    sites = tuple(sites)
    if not sites or len({s.name for s in sites}) != len(sites):
        raise ValueError("Nonempty distinct site names required")
    for s in sites:
        s.validate()
    local = sum(s.local_work for s in sites)
    residual = sum((1-s.reuse_fraction)*common_cost for s in sites)
    adaptation = sum(s.adaptation for s in sites)
    separate = len(sites)*common_cost + local
    shared = common_cost + coordination + residual + adaptation + local
    return {
        "sites": len(sites),
        "separate_cost": separate,
        "shared_cost": shared,
        "common_package_cost": common_cost,
        "shared_coordination": coordination,
        "residual_common_work": residual,
        "adaptation": adaptation,
        "identical_local_work": local,
        "saving_if_equivalent_evidence": separate - shared,
        "warning": "Synthetic resource costs; no evidence or clinical authority inferred.",
    }


def minimum_sites_strict_saving(common, fixed, adaptation):
    for x, label in ((common, "common"), (fixed, "fixed"),
                     (adaptation, "adaptation")):
        nonnegative(x, label)
    if common <= adaptation:
        return None
    n = floor((fixed + common)/(common-adaptation)) + 1
    # Guard against floating point rounding near a strict integer boundary.
    while n*(common-adaptation) <= fixed+common:
        n += 1
    while n > 1 and (n-1)*(common-adaptation) > fixed+common:
        n -= 1
    return n


def main():
    scenarios = []
    for n in (1, 3, 5, 10, 20):
        for fraction in (.25, .5, .75, 1):
            sites = [Site(f"site-{i+1}", 15, fraction, 10)
                     for i in range(n)]
            scenarios.append({"reuse_fraction": fraction,
                              **compare(40,100,sites)})
    print(json.dumps({"warning":"SYNTHETIC AND NOT VALIDATED",
                      "minimum_full_transfer_sites":minimum_sites_strict_saving(40,100,10),
                      "scenarios":scenarios},indent=2,allow_nan=False))


if __name__=="__main__":
    main()
