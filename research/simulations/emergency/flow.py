"""Synthetic, uncalibrated emergency flow DES. Not a clinical decision tool."""
from dataclasses import dataclass, replace
from heapq import heappop, heappush
from itertools import count
from math import ceil, isfinite
from random import Random
from statistics import mean, stdev
import argparse
import json


@dataclass(frozen=True)
class Config:
    hours: float = 240.0
    warmup: float = 72.0
    arrival_rate: float = 3.0
    spaces: int = 12
    clinicians: int = 4
    beds: int = 18
    assessment_mean: float = 0.9
    admission_probability: float = 0.28
    stay_mean: float = 26.0
    priority_probability: float = 0.2
    assessment_multiplier: float = 1.0
    stay_multiplier: float = 1.0

    def validate(self):
        for field in ("hours", "assessment_mean", "stay_mean",
                      "assessment_multiplier", "stay_multiplier"):
            value = getattr(self, field)
            if not isfinite(value) or value <= 0:
                raise ValueError(f"{field} must be finite and positive")
        if not isfinite(self.warmup) or not 0 <= self.warmup < self.hours:
            raise ValueError("Warmup must be in [0,hours)")
        if not isfinite(self.arrival_rate) or self.arrival_rate < 0:
            raise ValueError("Arrival rate must be finite and nonnegative")
        for field in ("spaces", "clinicians", "beds"):
            value = getattr(self, field)
            if isinstance(value, bool) or not isinstance(value, int) or value < 1:
                raise ValueError(f"{field} must be a positive integer")
        for field in ("admission_probability", "priority_probability"):
            value = getattr(self, field)
            if not isfinite(value) or not 0 <= value <= 1:
                raise ValueError(f"{field} must be in [0,1]")


@dataclass(frozen=True)
class Episode:
    identifier: int
    arrival: float
    assessment_duration: float
    admitted: bool
    stay_duration: float
    priority: int


@dataclass
class State:
    episode: Episode
    location: str = "waiting"
    assessment_start: float = None
    assessment_end: float = None
    ed_exit: float = None
    ward_exit: float = None


def generate(config, seed):
    """Use exogenous draws shared across capacity/service multipliers."""
    config.validate()
    rng = Random(seed)
    time = 0.0
    episodes = []
    if config.arrival_rate == 0:
        return episodes
    while True:
        time += rng.expovariate(config.arrival_rate)
        if time >= config.hours:
            break
        episodes.append(Episode(len(episodes), time,
                                rng.expovariate(1 / config.assessment_mean),
                                rng.random() < config.admission_probability,
                                rng.expovariate(1 / config.stay_mean),
                                0 if rng.random() < config.priority_probability else 1))
    return episodes


def quantile(values, q):
    """Nearest-rank quantile; return None if no completed observations."""
    if not values:
        return None
    ordered = sorted(values)
    return ordered[max(0, ceil(q * len(ordered)) - 1)]


class Simulation:
    def __init__(self, config, episodes):
        config.validate()
        self.c = config
        self.events = []
        self.serial = count()
        self.states = {}
        self.entry = []
        self.assessment = []
        self.boarding = []
        self.ed_used = self.clinicians_used = self.ward_used = 0
        self.last = 0.0
        self.ed_integral = self.ward_integral = 0.0
        self.max_entry = self.max_boarding = 0
        self.interval_arrivals = self.interval_ed_exits = 0
        self.interval_ward_exits = 0
        seen = set()
        for e in episodes:
            if e.identifier in seen:
                raise ValueError("Duplicate episode identifier")
            seen.add(e.identifier)
            if (not isfinite(e.arrival) or not 0 <= e.arrival < config.hours or
                not isfinite(e.assessment_duration) or e.assessment_duration <= 0 or
                not isfinite(e.stay_duration) or e.stay_duration <= 0 or
                e.priority not in (0, 1)):
                raise ValueError("Invalid synthetic episode")
            self.push(e.arrival, "arrival", e)

    def push(self, time, kind, value):
        # Resource releases before new arrivals at identical timestamps.
        priority = {"ward_done": 0, "assessment_done": 1, "arrival": 2}[kind]
        heappush(self.events, (time, priority, next(self.serial), kind, value))

    def observed(self, t):
        return self.c.warmup <= t < self.c.hours

    def integrate(self, time):
        duration = max(0.0, min(time, self.c.hours) - max(self.last, self.c.warmup))
        self.ed_integral += duration * self.ed_used
        self.ward_integral += duration * self.ward_used
        self.last = time

    def exit_ed(self, state, time, location):
        self.ed_used -= 1
        state.ed_exit = time
        state.location = location
        if self.observed(time):
            self.interval_ed_exits += 1

    def fill(self, time):
        # Boarding patients get newly available staffed inpatient beds.
        while self.boarding and self.ward_used < self.c.beds:
            _, _, ident = heappop(self.boarding)
            state = self.states[ident]
            self.exit_ed(state, time, "ward")
            self.ward_used += 1
            self.push(time + state.episode.stay_duration * self.c.stay_multiplier,
                      "ward_done", ident)
        # Reuse newly freed ED spaces.
        while self.entry and self.ed_used < self.c.spaces:
            priority, arrival, ident = heappop(self.entry)
            state = self.states[ident]
            state.location = "assessment_queue"
            self.ed_used += 1
            heappush(self.assessment, (priority, arrival, ident))
        # Nonpreemptive assessment scheduling.
        while self.assessment and self.clinicians_used < self.c.clinicians:
            _, _, ident = heappop(self.assessment)
            state = self.states[ident]
            state.location = "assessment"
            state.assessment_start = time
            self.clinicians_used += 1
            self.push(time + state.episode.assessment_duration *
                      self.c.assessment_multiplier, "assessment_done", ident)
        if self.observed(time):
            self.max_entry = max(self.max_entry, len(self.entry))
            self.max_boarding = max(self.max_boarding, len(self.boarding))
        self.check_resources()

    def check_resources(self):
        assert 0 <= self.ed_used <= self.c.spaces
        assert 0 <= self.clinicians_used <= self.c.clinicians
        assert 0 <= self.ward_used <= self.c.beds
        assert self.ed_used == (len(self.assessment) + self.clinicians_used +
                                len(self.boarding))
        assert self.clinicians_used <= self.ed_used

    def run(self):
        while self.events and self.events[0][0] < self.c.hours:
            time, _, _, kind, value = heappop(self.events)
            self.integrate(time)
            if kind == "arrival":
                episode = value
                self.states[episode.identifier] = State(episode)
                heappush(self.entry, (episode.priority, episode.arrival,
                                      episode.identifier))
                if self.observed(time):
                    self.interval_arrivals += 1
            elif kind == "assessment_done":
                state = self.states[value]
                assert state.location == "assessment"
                self.clinicians_used -= 1
                state.assessment_end = time
                if state.episode.admitted:
                    state.location = "boarding"
                    heappush(self.boarding, (state.episode.priority, time, value))
                else:
                    self.exit_ed(state, time, "completed")
            elif kind == "ward_done":
                state = self.states[value]
                assert state.location == "ward"
                state.ward_exit = time
                state.location = "completed"
                self.ward_used -= 1
                if self.observed(time):
                    self.interval_ward_exits += 1
            self.fill(time)
        self.integrate(self.c.hours)
        return self.metrics()

    def metrics(self):
        cohort = [s for s in self.states.values() if self.observed(s.episode.arrival)]
        started = [s for s in cohort if s.assessment_start is not None]
        exited = [s for s in cohort if s.ed_exit is not None]
        transfers = [s for s in exited if s.episode.admitted]
        waits = [s.assessment_start - s.episode.arrival for s in started]
        ed_los = [s.ed_exit - s.episode.arrival for s in exited]
        board = [s.ed_exit - s.assessment_end for s in transfers]
        n = len(cohort)
        observation = self.c.hours - self.c.warmup
        return {
            "arrivals_interval": self.interval_arrivals,
            "ed_exits_interval": self.interval_ed_exits,
            "ward_exits_interval": self.interval_ward_exits,
            "cohort": n,
            "cohort_assessment_fraction": len(started) / n if n else None,
            "cohort_ed_exit_fraction": len(exited) / n if n else None,
            "outstanding_cohort": n - len(exited),
            "boarding_at_cutoff": len(self.boarding),
            "waiting_at_cutoff": len(self.entry),
            "assessment_wait_p90_started_hours": quantile(waits, .9),
            "ed_los_p90_exited_hours": quantile(ed_los, .9),
            "boarding_p90_transferred_hours": quantile(board, .9),
            "transferred_cohort": len(transfers),
            "ed_mean_occupancy": self.ed_integral / observation / self.c.spaces,
            "ward_mean_occupancy": self.ward_integral / observation / self.c.beds,
            "max_entry_queue": self.max_entry,
            "max_boarding_queue": self.max_boarding,
        }


def simulate(config, seed):
    return Simulation(config, generate(config, seed)).run()


def scenarios(base):
    return {
        "baseline": base,
        "faster_assessment": replace(base, assessment_multiplier=.8),
        "faster_discharge": replace(base, stay_multiplier=.9),
        "added_beds": replace(base, beds=base.beds + 2),
        "combined": replace(base, assessment_multiplier=.8, stay_multiplier=.9,
                            beds=base.beds + 2),
        "demand_surge": replace(base, arrival_rate=base.arrival_rate * 1.15),
    }


def summarize(values):
    clean = [v for v in values if v is not None]
    return {"n": len(clean),
            "mean": mean(clean) if clean else None,
            "sd": stdev(clean) if len(clean) >= 2 else None}


def experiment(base, replications, seed):
    if replications < 1:
        raise ValueError("Positive replication count required")
    settings = scenarios(base)
    rows = {name: [simulate(cfg, seed + i) for i in range(replications)]
            for name, cfg in settings.items()}
    keys = rows["baseline"][0].keys()
    report = {}
    for name, results in rows.items():
        stats = {k: summarize([r[k] for r in results]) for k in keys}
        paired = {}
        if name not in ("baseline", "demand_surge"):
            for k in keys:
                paired[k] = summarize([
                    a[k] - b[k] for a, b in zip(results, rows["baseline"])
                    if a[k] is not None and b[k] is not None])
        report[name] = {"metrics": stats, "paired_difference": paired}
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--replications", type=int, default=20)
    parser.add_argument("--seed", type=int, default=2040)
    args = parser.parse_args()
    base = Config()
    print(json.dumps({"warning": "SYNTHETIC AND UNVALIDATED",
                      "config": base.__dict__,
                      "seed": args.seed, "replications": args.replications,
                      "scenarios": experiment(base, args.replications, args.seed)},
                     indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
