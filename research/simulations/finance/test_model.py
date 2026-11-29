from dataclasses import replace
import unittest
from model import Period, evaluate, project, break_even_variable_cost, example


class FinanceTests(unittest.TestCase):
    def setUp(self):
        self.p = example()

    def test_bookkeeping(self):
        x = evaluate(self.p)
        self.assertAlmostEqual(x["gross_hours"], 960)
        self.assertAlmostEqual(x["review_hours"] + x["correction_hours"], 200)
        self.assertAlmostEqual(x["net_hours"], 700)
        self.assertAlmostEqual(x["cash_savings"], 8400)
        self.assertEqual(x["additional_episode_bound"], 300)
        self.assertAlmostEqual(x["incremental_budget_impact"], 20900)

    def test_no_double_allocation(self):
        with self.assertRaises(ValueError):
            evaluate(replace(self.p, cash_fraction=.7, care_fraction=.5))

    def test_no_use(self):
        x = evaluate(replace(self.p, adoption=0))
        self.assertEqual(x["uses"], 0)
        self.assertEqual(x["additional_episode_bound"], 0)
        self.assertEqual(x["extra_staff_hours"], 60)
        self.assertIsNone(break_even_variable_cost(replace(self.p, adoption=0)))

    def test_negative_net(self):
        x = evaluate(replace(self.p, minutes_saved=0))
        self.assertEqual(x["cash_savings"], 0)
        self.assertEqual(x["additional_episode_bound"], 0)
        self.assertGreater(x["extra_work_cost"], 0)

    def test_cash_vs_care(self):
        x = evaluate(replace(self.p, cash_fraction=0, care_fraction=1,
                             downstream_headroom=2000, unmet_demand=2000))
        self.assertEqual(x["cash_savings"], 0)
        self.assertAlmostEqual(x["additional_episode_bound"], 1400)

    def test_discount_zero(self):
        x = project([self.p, self.p], upfront_cost=100, exit_cost=50)
        self.assertAlmostEqual(x["discounted_incremental_budget_impact"],
                               x["undiscounted_incremental_budget_impact"])

    def test_break_even(self):
        p = replace(self.p, fixed_cost=0, downstream_cost_per_episode=0)
        unit = break_even_variable_cost(p)
        self.assertIsNotNone(unit)
        self.assertAlmostEqual(evaluate(replace(p, cost_per_use=unit))[
            "incremental_budget_impact"], 0)

    def test_no_demand(self):
        x = evaluate(replace(self.p, unmet_demand=0))
        self.assertEqual(x["additional_episode_bound"], 0)

    def test_invalid_inputs(self):
        for p in (replace(self.p, adoption=1.1),
                  replace(self.p, cost_per_use=-1),
                  replace(self.p, hours_per_additional_episode=0),
                  replace(self.p, minutes_saved=float("nan"))):
            with self.assertRaises(ValueError):
                evaluate(p)

    def test_no_periods(self):
        with self.assertRaises(ValueError):
            project([])


if __name__ == "__main__":
    unittest.main()
