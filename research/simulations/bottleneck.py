"""Illustrative deterministic capacity upper bound. No clinical data."""
from math import isfinite

BASELINE = {"intake": 140, "clinician": 110, "diagnostics": 90, "rooms": 100, "discharge": 130}


def capacity_bound(capacities, demand):
    if not capacities or not isfinite(demand) or demand < 0:
        raise ValueError("Nonempty capacities and finite nonnegative demand required")
    if any(not isfinite(v) or v < 0 for v in capacities.values()):
        raise ValueError("Finite nonnegative capacities required")
    return min(demand, *capacities.values())


def intervene(capacities, gains):
    if set(gains) - set(capacities):
        raise ValueError("Unknown stage")
    if any(not isfinite(g) or g < -1 for g in gains.values()):
        raise ValueError("Gain must be finite and at least -1")
    return {stage: value * (1 + gains.get(stage, 0)) for stage, value in capacities.items()}


def main():
    print("SYNTHETIC capacity upper bounds; episodes/day; not clinical predictions")
    print("demand,gain,baseline,clinician_only,diagnostics_only,diagnostics_and_rooms")
    for demand in (80, 100, 150):
        for gain in (0, 0.1, 0.2, 0.3):
            values = [capacity_bound(intervene(BASELINE, g), demand) for g in (
                {}, {"clinician": gain}, {"diagnostics": gain},
                {"diagnostics": gain, "rooms": gain})]
            print(f"{demand},{gain:.1f}," + ",".join(f"{x:.1f}" for x in values))


if __name__ == "__main__":
    main()
