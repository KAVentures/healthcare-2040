"""Synthetic probability illustrations for assurance research. Not clinical software."""
from dataclasses import dataclass, asdict, replace
from math import ceil, expm1, isfinite, log, log1p
import json


def prob(x, name):
    if not isfinite(x) or not 0 <= x <= 1:
        raise ValueError(f"{name} must be a probability")
    return x


@dataclass(frozen=True)
class Assurance:
    generator_failure: float
    detect_given_failure: float
    correct_given_detected_failure: float
    recover_given_missed_failure: float
    false_alarm_given_valid: float
    failure_given_false_alarm: float
    other_failure_given_no_branch_failure: float = 0.0

    def validate(self):
        for name, value in asdict(self).items():
            prob(value, name)


def residual(a):
    """Probability tree with explicitly conditional inputs."""
    a.validate()
    p = a.generator_failure
    detected_uncorrected = p * a.detect_given_failure * (
        1 - a.correct_given_detected_failure)
    missed_unrecovered = p * (1 - a.detect_given_failure) * (
        1 - a.recover_given_missed_failure)
    introduced = (1 - p) * a.false_alarm_given_valid * a.failure_given_false_alarm
    branch_failure = detected_uncorrected + missed_unrecovered + introduced
    other = (1 - branch_failure) * a.other_failure_given_no_branch_failure
    return {
        "detected_uncorrected": detected_uncorrected,
        "missed_unrecovered": missed_unrecovered,
        "false_alarm_failure": introduced,
        "other_failure": other,
        "total_failure": branch_failure + other,
    }


def coverage_risk(coverage, accepted_failure, deferred_failure):
    for name, value in (("coverage", coverage), ("accepted", accepted_failure),
                        ("deferred", deferred_failure)):
        prob(value, name)
    return coverage * accepted_failure + (1 - coverage) * deferred_failure


def deferred_risk(timely_fraction, timely_failure, late_failure):
    return coverage_risk(timely_fraction, timely_failure, late_failure)


def episode_union_bounds(probabilities):
    p = tuple(prob(x, "action failure") for x in probabilities)
    return (max(p, default=0), min(1, sum(p)))


def independent_episode_risk(probabilities):
    p = tuple(prob(x, "action failure") for x in probabilities)
    if 1 in p:
        return 1.0
    return -expm1(sum(log1p(-x) for x in p))


def latent_context_episode_risk(actions, degraded_probability,
                                normal_action_failure, degraded_action_failure):
    """Illustrative conditional independence within a shared latent state."""
    if isinstance(actions, bool) or not isinstance(actions, int) or actions < 0:
        raise ValueError("actions must be a nonnegative integer")
    w = prob(degraded_probability, "degraded probability")
    q0 = prob(normal_action_failure, "normal failure")
    q1 = prob(degraded_action_failure, "degraded failure")
    marginal = (1-w)*q0 + w*q1
    def conditional_risk(q):
        if actions == 0:
            return 0.0
        if q == 1:
            return 1.0
        return -expm1(actions * log1p(-q))
    clustered = (1-w)*conditional_risk(q0) + w*conditional_risk(q1)
    return {
        "marginal_action_failure": marginal,
        "episode_failure_latent_model": clustered,
        "episode_failure_independent_same_marginal": conditional_risk(marginal),
        "expected_failures_per_episode": actions*marginal,
    }


def zero_event_upper(n, alpha=.05):
    if isinstance(n, bool) or not isinstance(n, int) or n < 1:
        raise ValueError("n must be a positive integer")
    if not isfinite(alpha) or not 0 < alpha < 1:
        raise ValueError("alpha must be strictly between zero and one")
    return -expm1(log(alpha) / n)


def zero_event_sample_size(target, alpha=.05):
    if not isfinite(target) or not 0 < target < 1:
        raise ValueError("target must be strictly between zero and one")
    if not isfinite(alpha) or not 0 < alpha < 1:
        raise ValueError("alpha must be strictly between zero and one")
    n = max(1, ceil(log(alpha) / log1p(-target)))
    # Correct possible floating-point boundary effects.
    while zero_event_upper(n, alpha) > target:
        n += 1
    while n > 1 and zero_event_upper(n-1, alpha) <= target:
        n -= 1
    return n


def main():
    a = Assurance(.03, .8, .95, .4, .04, .005, .0002)
    scenarios = {
        "baseline_assumptions": a,
        "better_generator": replace(a, generator_failure=.01),
        "better_monitor": replace(a, detect_given_failure=.95),
        "common_mode_misses": replace(a, detect_given_failure=.3),
        "higher_false_alarm_harm": replace(a, failure_given_false_alarm=.05),
        "combined": replace(a, generator_failure=.01, detect_given_failure=.95,
                            correct_given_detected_failure=.98),
    }
    out = {
        "warning": "SYNTHETIC AND NOT CLINICALLY VALIDATED",
        "assurance": {k: {"inputs": asdict(v), "outputs": residual(v)}
                      for k,v in scenarios.items()},
        "coverage": [
            {"coverage": c,
             "reliable_fallback": coverage_risk(c, .001, .01),
             "poor_fallback": coverage_risk(c, .001, .05)}
            for c in (0, .2, .5, .8, 1)],
        "episode": {
            "independent_20_actions": independent_episode_risk([.001]*20),
            "bounds": episode_union_bounds([.001]*20),
            "latent_context": latent_context_episode_risk(20,.01,.0001,.0901),
        },
        "zero_event": {str(t): zero_event_sample_size(t)
                       for t in (.01,.001,.0001)},
    }
    print(json.dumps(out, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
