import unittest
from math import isinf
from model import (CaseClass, Intervention, additional_episode_bound, apply_portfolio,
                   capacity_bound, enumerate_portfolios, example, mm1_wait_hours,
                   net_time_release)


class PortfolioTests(unittest.TestCase):
    def setUp(self):
        self.available, self.cases, self.choices = example()

    def test_baseline(self):
        result = capacity_bound(self.available, self.cases, 150)
        self.assertAlmostEqual(result.completion_bound, 80)
        self.assertEqual(result.binding, ("bed",))

    def test_nonbinding_improvement(self):
        cap, mix, cost = apply_portfolio(self.available, self.cases, self.choices[:1])
        self.assertAlmostEqual(capacity_bound(cap, mix, 150).completion_bound, 80)
        self.assertEqual(cost, 20)

    def test_bed_improvement(self):
        cap, mix, _ = apply_portfolio(self.available, self.cases, self.choices[2:3])
        self.assertAlmostEqual(capacity_bound(cap, mix, 150).completion_bound, 100)

    def test_demand_limited(self):
        self.assertEqual(capacity_bound(self.available, self.cases, 70).binding, ("demand",))

    def test_budget(self):
        rows = enumerate_portfolios(self.available, self.cases, 150, self.choices, 20)
        self.assertTrue(all(row["cost"] <= 20 for row in rows))
        self.assertTrue(any(row["portfolio"] == "baseline" for row in rows))

    def test_bad_mix(self):
        with self.assertRaises(ValueError):
            capacity_bound(self.available, [CaseClass("x", .9, {"bed": 1})], 100)

    def test_unknown_resource(self):
        with self.assertRaises(ValueError):
            capacity_bound(self.available, [CaseClass("x", 1, {"unknown": 1})], 100)

    def test_zero_resource(self):
        cap = dict(self.available, bed=0)
        self.assertEqual(capacity_bound(cap, self.cases, 100).completion_bound, 0)

    def test_duplicate_intervention(self):
        with self.assertRaises(ValueError):
            apply_portfolio(self.available, self.cases, [self.choices[0]] * 2)

    def test_time_release(self):
        result = net_time_release(100, .8, .9, 5, 1, .1, 10, 40)
        self.assertAlmostEqual(result["gross_minutes"], 360)
        self.assertAlmostEqual(result["net_minutes"], 160)

    def test_negative_net_time(self):
        self.assertEqual(net_time_release(10, 1, 0, 0, 1, 0, 0, 5)["net_minutes"], -15)

    def test_episode_bound(self):
        self.assertEqual(additional_episode_bound(160, .5, 20, 12, 3), 3)
        self.assertEqual(additional_episode_bound(-10, 1, 20, 12, 3), 0)

    def test_queue(self):
        self.assertAlmostEqual(mm1_wait_hours(9, 10), .9)
        self.assertAlmostEqual(mm1_wait_hours(9, 12), .25)
        self.assertTrue(isinf(mm1_wait_hours(10, 10)))


if __name__ == "__main__":
    unittest.main()
