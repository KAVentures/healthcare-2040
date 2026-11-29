import unittest
from dataclasses import replace
from model import (Assurance, residual, coverage_risk, deferred_risk,
                   episode_union_bounds, independent_episode_risk,
                   latent_context_episode_risk, zero_event_upper,
                   zero_event_sample_size)


class AssuranceTests(unittest.TestCase):
    def setUp(self):
        self.a = Assurance(.03,.8,.95,.4,.04,.005,.0002)

    def test_components(self):
        r = residual(self.a)
        self.assertAlmostEqual(r["detected_uncorrected"], .03*.8*.05)
        self.assertAlmostEqual(r["missed_unrecovered"], .03*.2*.6)
        self.assertAlmostEqual(r["false_alarm_failure"], .97*.04*.005)
        self.assertAlmostEqual(r["total_failure"], sum(v for k,v in r.items()
                                                       if k != "total_failure"))

    def test_perfect_correction(self):
        a = Assurance(.1,1,1,0,0,0,0)
        self.assertEqual(residual(a)["total_failure"],0)

    def test_unchecked(self):
        a = Assurance(.2,0,0,0,0,0,0)
        self.assertEqual(residual(a)["total_failure"],.2)

    def test_monitor_harm(self):
        a = Assurance(0,0,0,0,.1,.2,0)
        self.assertAlmostEqual(residual(a)["total_failure"],.02)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            residual(replace(self.a, detect_given_failure=1.1))
        with self.assertRaises(ValueError):
            coverage_risk(-.1,.1,.1)

    def test_coverage(self):
        self.assertAlmostEqual(coverage_risk(.8,.001,.01),.0028)
        self.assertAlmostEqual(coverage_risk(.8,.001,.05),.0108)
        self.assertAlmostEqual(deferred_risk(.8,.01,.05),.018)

    def test_episode_bounds(self):
        low, high = episode_union_bounds([.001]*20)
        independent = independent_episode_risk([.001]*20)
        self.assertLessEqual(low,independent)
        self.assertLessEqual(independent,high)
        self.assertAlmostEqual(independent,1-.999**20)
        self.assertEqual(episode_union_bounds([]),(0,0))

    def test_episode_edges(self):
        self.assertEqual(independent_episode_risk([]),0)
        self.assertEqual(independent_episode_risk([0,1]),1)
        self.assertEqual(latent_context_episode_risk(0,.1,.1,1)[
            "episode_failure_latent_model"],0)

    def test_latent(self):
        out = latent_context_episode_risk(20,.01,.0001,.0901)
        self.assertAlmostEqual(out["marginal_action_failure"],.001)
        self.assertAlmostEqual(out["expected_failures_per_episode"],.02)
        self.assertLessEqual(out["episode_failure_latent_model"],
                             out["episode_failure_independent_same_marginal"])

    def test_zero_event(self):
        n = zero_event_sample_size(.0001)
        self.assertLessEqual(zero_event_upper(n),.0001)
        self.assertGreater(zero_event_upper(n-1),.0001)
        self.assertAlmostEqual(zero_event_upper(1),.95)

    def test_zero_event_invalid(self):
        for n in (0,-1,1.5,True):
            with self.assertRaises(ValueError):
                zero_event_upper(n)
        with self.assertRaises(ValueError):
            zero_event_sample_size(0)


if __name__ == "__main__":
    unittest.main()
